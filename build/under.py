"""Roads that go under the railway where the model had a blank wall: Elizabeth Street to South View West in Byker, and Coulthards Lane in Gateshead. Each gets a flat modern bridge (kind 4 in works.js), a level way through, concrete side walls, and, in Byker, a through road for the traffic."""
import json,cv2,numpy as np
from shapely.geometry import LineString,Point,box
from shapely.ops import unary_union
from bedfind import C,ground
X0,Z0,X1,Z1=C['ext'];R=lambda v:round(float(v),2);N=C['net'];m=json.load(open('/home/claude/city3/meta.json'));Gd=np.load('/home/claude/city3/G.npy',mmap_mode='r')
def g_(x,z,r=2): i,j=int(round(x/.4284906+m['CX'])),int(round(z/.4284906+m['CY']));return float(np.nanmedian(Gd[j-r:j+r+1,i-r:i+r+1]))
# name, rail, a point near the crossing, half width between the walls, headroom from rail to road, road line, road width, joins the net
J=[('Elizabeth Street','east',(1031,-1037),5.0,4.35,[(1036.0,-1014.1),(1036.4,-1022),(1035,-1031),(1030.5,-1038),(1026.6,-1044.5),(1025.8,-1050),(1029,-1056.5),(1036.5,-1062),(1048,-1067.5),(1064.3,-1074.6)],6.2,1),
('Coulthards Lane','hls',(557,347),3.4,4.1,[(536,355.5),(551,349.8),(560,345.5),(575,338),(590,329.5)],4.4,0)]
G=cv2.imread('site/ground.png').astype(float);G3=cv2.imread('site/ground3.png').astype(float);G2=cv2.imread('site/ground2.png').astype(float)
def lay(G,g,c):
    kx=G.shape[1]/(X1-X0);kz=G.shape[0]/(Z1-Z0);k=np.zeros(G.shape[:2],np.uint8)
    for u in(g.geoms if hasattr(g,'geoms') else [g]):
        if u.geom_type=='Polygon': cv2.fillPoly(k,[np.int32([[(x-X0)*kx*16,(z-Z0)*kz*16] for x,z in r.coords]) for r in [u.exterior,*u.interiors]],255,cv2.LINE_AA,4)
    k=(cv2.GaussianBlur(k,(0,0),.8)/255.)[...,None];return G*(1-k)+np.array(c,float)*k
C['under']=[]
for nm,rn,at,H,head,way,w,join in J:
    r=min((r for r in C['rails'] if r['n']==rn),key=lambda r:np.hypot(*(np.array(r['p']).reshape(-1,4)[:,[0,2]]-at).T).min())
    q=np.array(r['p'],float).reshape(-1,4);rl=LineString(q[:,[0,2]]);s=np.r_[0,np.cumsum(np.hypot(*np.diff(q[:,[0,2]],axis=0).T))]
    # round the corners of the road a little
    L=LineString(way);t=np.arange(0,L.length+.01,1.5);P=np.array([L.interpolate(a).coords[0] for a in t]);K=np.ones(5)/5
    for _ in(0,1): P[2:-2]=np.c_[np.convolve(P[:,0],K,'valid'),np.convolve(P[:,1],K,'valid')]
    if join: P=np.vstack([P,way[-1]])
    L=LineString(P);c=L.intersection(rl);cs=rl.project(c);d0=L.project(c);ry=float(np.interp(cs,s,q[:,1]))
    a,b=[np.array(L.interpolate(d0+k).coords[0]) for k in(-4,4)];rd=(b-a)/np.hypot(*(b-a));a,b=[np.array(rl.interpolate(cs+k).coords[0]) for k in(-4,4)];td=(b-a)/np.hypot(*(b-a));sn=abs(rd[0]*td[1]-rd[1]*td[0]);half=H/sn
    t=np.array([L.project(Point(p)) for p in P]);low=ry-head;y=np.array([g_(*p) for p in P]);W=r['w']/2
    away=np.maximum(0,abs(t-d0)-W-2);k=away<=0;y[k]=low;y=np.where(k,low,np.clip(y,low-away*.02,low+away*.115))
    for _ in range(3): y[1:-1]=np.where(k[1:-1],low,(y[:-2]+y[1:-1]*2+y[2:])/4)
    if join: y[0],y[-1]=30.4,34.3;y[1]=(y[0]+y[2])/2;y[-2]=(y[-1]+y[-3])/2
    r['o']=sorted([v for v in r['o'] if v[1]<cs-half or v[0]>cs+half]+[[R(cs-half),R(cs+half),4]])
    for i in range(len(q)):
        if abs(s[i]-cs)<half+6: r['p'][i*4+3]=R(low)
    print(nm,'at',R(cs),'opening',R(2*half),'road',R(low),'rail',R(ry),'climb',np.abs(np.diff(y)/np.maximum(np.diff(t),.1)).max().round(3))
    # side walls, before the ground is touched
    nn=np.array([-rd[1],rd[0]]);ws=[]
    for e in(-1,1):
        for o in(-1,1):
            row=[]
            for u in np.arange(0,17,2.):
                f=d0+e*(W/sn+u);p=np.array(L.interpolate(f).coords[0]);v=np.array(L.interpolate(min(L.length,f+.5)).coords[0])-np.array(L.interpolate(max(0,f-.5)).coords[0]);v/=np.hypot(*v);n=np.array([-v[1],v[0]])*o
                yr=float(np.interp(f,t,y));top=max(float(ground(*[np.array([z]) for z in p+n*(H+1.2+j)])[0]) for j in(0,1.2,2.4));row.append([R(p[0]+n[0]*H),R(p[1]+n[1]*H),R(yr),R(min(max(top,yr),ry-.3)),R(p[0]+n[0]*(H+3.4)),R(p[1]+n[1]*(H+3.4)),R(ground(*[np.array([z]) for z in p+n*(H+3.4)])[0])])
                if u and row[-1][3]-yr<.8: break
            row[-1][3]=R(row[-1][2]-.2)
            row[0][3]=R(ry-.3);ws.append([o*e,row])
    C['under'].append(ws)
    # level the way through, in every sheet of ground
    T=np.c_[P,y];n=0
    for cc in C['cuts']:
        X,Z=np.meshgrid(cc['x']+np.arange(cc['nx'])*cc['s'],cc['z']+np.arange(cc['nz'])*cc['s']);X,Z=X.ravel(),Z.ravel();x0,z0=P.min(0)-14;x1,z1=P.max(0)+14
        for i in np.flatnonzero((X>x0)&(X<x1)&(Z>z0)&(Z<z1)):
            h=cc['h'][i]/10
            if h<-900: continue
            f=L.project(Point(X[i],Z[i]));dd=L.distance(Point(X[i],Z[i]));yr=float(np.interp(f,t,y))-.1;inn=abs(f-d0)<W/sn+17 and dd<H+3.0
            if (dd<w/2+1.4 or inn) and (join or abs(f-d0)<W/sn+17): nh=yr if dd<w/2+1.4 or abs(f-d0)<W/sn+1 else min(h,yr)
            elif join and dd<w/2+9 and not inn and abs(f-d0)>W/sn+6: b_=(dd-w/2-1.4)*.5;nh=np.clip(h,yr-b_,yr+b_)
            else: continue
            if not join: wg=np.clip((W/sn+17-abs(f-d0))/7,0,1);nh=nh*wg+h*(1-wg)
            if abs(nh-h)>.02: cc['h'][i]=round(float(nh)*10,1);n+=1
    print(' ground points set',n)
    if join: G=lay(G,box(1012,-1082,1066,-1016).intersection(L.buffer(11)),(0,0,0))
    G=lay(G,L.buffer(w/2,cap_style=1),(0,0,255));G3=lay(G3,L.buffer(H),(0,0,0));G2=lay(G2,L.buffer(H),(0,0,0))
    for k_,mm,ix,iz in(('trees',4,0,1),('trees0',4,0,1),('parked',4,0,2),('folk',3,0,2)):
        a=C[k_];C[k_]=[v for i in range(0,len(a),mm) if L.distance(Point(a[i+ix],a[i+iz]))>H+1.8 for v in a[i:i+mm]]
    if join:
        def node(x,z): return min(((e[j],p) for e in N for j,p in((0,e[5][:3]),(1,e[5][-3:]))),key=lambda t:np.hypot(t[1][0]-x,t[1][2]-z))
        (na,pa),(nb,pb)=node(*P[0]),node(*P[-1]);print(' joins',na,pa,nb,pb);k=list(range(0,len(P),3));k=k if k[-1]==len(P)-1 else k+[len(P)-1]
        N.append([na,nb,0,w,0,[R(v) for i in k for v in((P[i][0],y[i],P[i][1]) if 0<i<len(P)-1 else pa if i==0 else pb)]])
for f,g in(('ground',G),('ground2',G2),('ground3',G3)): cv2.imwrite(f'site/{f}.png',g.round().clip(0,255).astype(np.uint8))
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
