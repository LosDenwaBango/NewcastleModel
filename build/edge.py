"""Things that belong to the edge of the sheet: smooth ribbons and lines on the north road, and nothing left half over the cut."""
import json,numpy as np
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];M=10
net=lambda i:np.array(C['net'][i][5],float).reshape(-1,3)
def along(p,X,Z):                                        # nearest distance to a line, its height there, and which side
    D=np.full(X.shape,1e9);Y=np.zeros(X.shape);S=np.zeros(X.shape)
    for a,b in zip(p[:-1],p[1:]):
        d=b-a;L=d[0]**2+d[2]**2
        if L<1e-6: continue
        t=np.clip(((X-a[0])*d[0]+(Z-a[2])*d[2])/L,0,1);e=np.hypot(X-a[0]-t*d[0],Z-a[2]-t*d[2]);k=e<D;D[k]=e[k];Y[k]=(a[1]+t*d[1])[k];S[k]=np.sign(d[0]*(Z-a[2])-d[2]*(X-a[0]))[k]
    return D,Y,S
SR=np.vstack([net(852),net(1)[::-1]]);SR=SR[np.r_[True,np.hypot(*np.diff(SR[:,[0,2]],axis=0).T)>.01]];SL=net(2049);SL=SL[SL[:,2]<-1715]
def level(X,Z,H):                                        # Sandyford Road runs flat under the motorway; the north slip climbs evenly to its bridge
    H=H.copy();D,Y,_=along(SR,X,Z);k=(H>-900)&(D<26)&(X>-52)&(X<14);b=np.maximum(0,D-7.4)*.62
    H[k]=np.clip(H,Y-.12-b,Y-.12+b)[k]
    D,Y,_=along(SL,X,Z);f=np.clip((-1722-Z)/14,0,1);b=np.maximum(0,D-4.6);k=(H>-900)&(D<17)&(Z<-1722);up=Y-np.where(Z<-1752,.42,.2);T=np.clip(H,up-b*.55,up+b*.5);H[k]=(H*(1-f)+T*f)[k]
    return H
for c in C['cuts']:
    X,Z=np.meshgrid(c['x']+np.arange(c['nx'])*c['s'],c['z']+np.arange(c['nz'])*c['s'])
    if Z.min()>-1340: continue
    H=np.array(c['h'],float).reshape(c['nz'],c['nx'])/10;N=level(X,Z,H);k=abs(N-H)>.02;C_=c['h']
    for i in np.flatnonzero(k.ravel()): C_[i]=round(float(N.flat[i])*10,1)
    print('levelled',c['n'],int(k.sum()))
_p=C['piers']
for i in range(0,len(_p),4):
    if -60<_p[i]<20 and -1430<_p[i+1]<-1375: _p[i+2]=min(_p[i+2],37.5)
P=next(c for c in C['cuts'] if c['n']=='gnr');h=np.array(P['h'],float).reshape(P['nz'],P['nx'])/10
def g(x,z):
    a=min(P['nx']-1.001,max(0,(x-P['x'])/P['s']));b=min(P['nz']-1.001,max(0,(z-P['z'])/P['s']));i,j=int(a),int(b);u,v=a-i,b-j
    return float((h[j,i]*(1-u)+h[j,i+1]*u)*(1-v)+(h[j+1,i]*(1-u)+h[j+1,i+1]*u)*v)
inn=lambda x,z:P['x']+7<x<P['x']+P['nx']-8 and z<-1505
for l in C['lanes']:                                     # painted ribbons sit on the new ground
    p=l[2]
    for i in range(0,len(p),4):
        if p[i+3]==0 and inn(p[i],p[i+2]) and abs(g(p[i],p[i+2])-p[i+1])<2: p[i+1]=round(g(p[i],p[i+2])+.12,2)
for i,offs in((2048,((0,0),(-3.9,1),(3.9,1))),(2049,((0,0),(-3.9,1),(3.9,1))),(2051,((-2.6,1),(2.6,1))),(2060,((-2.6,1),(2.6,1)))):
    p=np.array(C['net'][i][5]).reshape(-1,3)[:,[0,2]];p=p[p[:,1]>-1754] if i==2049 else p;d=np.gradient(p,axis=0);n=np.c_[-d[:,1],d[:,0]]/np.maximum(1e-6,np.hypot(*d.T))[:,None]
    for o,solid in offs:
        run=[]
        for (x,z),m in zip(p,n):
            x,z=x+m[0]*o,z+m[1]*o
            if inn(x,z) and z<(-1530 if i==2051 else -1505): run+=[round(x,2),round(g(x,z)+.24,2),round(z,2)]
            elif len(run)>3: C['mw'].append([solid,.16,run]);run=[]
            else: run=[]
        if len(run)>3: C['mw'].append([solid,.16,run])
import cv2                                               # tarmac where the roads really run, not grass
G=cv2.imread('site/ground.png');kx=G.shape[1]/(X1-X0);kz=G.shape[0]/(Z1-Z0);m=np.zeros(G.shape[:2],np.uint8);q=lambda Q:np.int32([[(x-X0)*kx*16,(z-Z0)*kz*16] for x,z in Q])
W=np.array(C['gnr']['w']).reshape(-1,4);E=np.array(C['gnr']['m']).reshape(-1,4);W=W[W[:,1]<-1524];E=E[E[:,1]>-1622]
cv2.fillPoly(m,[q([(a+.4,b) for a,b in W[:,:2]]+[(a+.6,b) for a,b in E[::-1,:2]])],255,cv2.LINE_AA,4)
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9)))
for i,w in((2048,9.6),(2049,9.6),(2060,6.6)):
    p=np.array(C['net'][i][5]).reshape(-1,3);p=p[p[:,2]<-1500];cv2.polylines(m,[q(p[:,[0,2]])],False,255,int(round(w*kx)),cv2.LINE_AA,4)
from shapely.geometry import LineString,Polygon,box
from shapely.ops import unary_union
ln=lambda i:LineString(net(i)[:,[0,2]])
def lay(G,g,c):
    k=np.zeros(G.shape[:2],np.uint8)
    for u in(g.geoms if hasattr(g,'geoms') else [g]):
        if u.geom_type=='Polygon' and u.area>.2:
            cv2.fillPoly(k,[q(u.exterior.coords)],255,cv2.LINE_AA,4)
            for r in u.interiors: cv2.fillPoly(k,[q(r.coords)],0,cv2.LINE_AA,4)
    k=(cv2.GaussianBlur(k,(0,0),.8)/255.)[...,None];return G*(1-k)+np.array(c,float)*k
t=(m/255.)[...,None];G=G*(1-t)+np.array([0,0,255.])*t
G=lay(G,unary_union([box(-428,-1766,-411,-1722),box(-496,Z0,-459,-1759)]),(0,255,0))                 # a loop that was never there, and a road left lying beside the bridge
G=lay(G,unary_union([ln(2035).intersection(box(-460,Z0,-400,-1690)).buffer(5),ln(2036).intersection(box(-460,Z0,-400,-1700)).buffer(5)]),(0,0,255))
sr=LineString(SR[:,[0,2]]);keep=sr.buffer(6.9)            # Sandyford Road under the motorway: only its own tarmac
G=lay(G,unary_union([ln(868).buffer(7).intersection(box(-70,-1417,10,-1370)),ln(890).buffer(7).intersection(box(-70,-1417,10,-1381)),ln(2058).buffer(7).intersection(box(-70,-1417,10,-1378)),ln(2057).buffer(6).intersection(box(-70,-1417,10,-1366)),ln(867).buffer(6).intersection(box(-70,-1417,10,-1377)),box(-62,-1417,-8,-1409)]).difference(keep),(0,0,0))
G=lay(G,sr.intersection(box(-60,-1430,12,-1380)).buffer(6.6,cap_style=2),(0,0,255))
cv2.imwrite('site/ground.png',G.round().clip(0,255).astype(np.uint8))
def far(x,z): return min(x-X0,X1-x,z-Z0,Z1-z)-M          # metres inside the cut
for key,n,ix,iz,r in(('trees',4,0,1,lambda t:t[3]*.5+.6),('trees0',4,0,1,lambda t:t[3]*.5+.6),('parked',4,0,2,lambda t:2.6),('folk',3,0,2,lambda t:.8)):
    A=C[key];o=[];c=0
    for i in range(0,len(A),n):
        t=A[i:i+n]
        if far(t[ix],t[iz])<r(t): c+=1
        else: o+=t
    C[key]=o;print(key,'taken off the cut',c)
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
