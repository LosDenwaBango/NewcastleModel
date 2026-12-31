"""The Gateshead end of the Redheugh Bridge. The curve from the High Level Bridge had been traced up on the bank, 15-20 m east of where it runs; it goes back down into the cutting beside the main line. The ground returns to the survey, whose cutting and embankments are clean. The two carriageways over the railway take the same height, so deck.py can draw them as one bridge."""
import json,numpy as np
from shapely.geometry import LineString,Point
C=json.load(open('site/city.json'));R=lambda v,n=2:round(float(v),n);m=json.load(open('/home/claude/city3/meta.json'));Gd=np.load('/home/claude/city3/G.npy',mmap_mode='r');s0=.4284906
def g_(x,z,r=1): i,j=int(round(x/s0+m['CX'])),int(round(z/s0+m['CY']));return float(np.nanmedian(Gd[j-r:j+r+1,i-r:i+r+1]))
# ---------- the railway
kes=min((r for r in C['rails'] if r['n']=='kes'),key=lambda r:np.hypot(*(np.array(r['p']).reshape(-1,4)[:,[0,2]]-(-652,924)).T).min());kq=np.array(kes['p'],float).reshape(-1,4);kl=LineString(kq[:,[0,2]]);kt=np.r_[0,np.cumsum(np.hypot(*np.diff(kq[:,[0,2]],axis=0).T))]
r=next(r for r in C['rails'] if r['n']=='hlw');q=np.array(r['p'],float).reshape(-1,4);i0=next(i for i in range(len(q)) if q[i,2]>655 and q[i,0]<-380)
way=[tuple(q[i0,[0,2]]),(-423,680),(-442,692),(-462,705),(-476,716),(-492,729.5),(-504,740),(-516,751),(-532,768),(-544,784),(-556,802),(-567,820),(-577,836),(-588,853),(-609,882),(-625,906),(-647,940),(-667,969),(-688,1002),(-706,1034),(-718,1064)]
for _ in range(3): way=[way[0]]+[p for a,b in zip(way[:-1],way[1:]) for p in((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))]+[way[-1]]
old=LineString(q[i0:,[0,2]]);L=LineString(way);n=int(L.length/5);P=np.array([L.interpolate(k/n,normalized=True).coords[0] for k in range(1,n+1)]);g=np.array([g_(*p,4) for p in P]);y=g+.35
for k in range(len(P)):
    if P[k,1]>800: y[k]=max(g[k]+.1,np.interp(kl.project(Point(P[k])),kt,kq[:,1])+.04)
y=np.r_[np.full(6,q[i0,1]),y,np.full(6,y[-1])]
for _ in range(30): y[1:-1]=(y[:-2]+y[1:-1]*2+y[2:])/4;y[:6]=q[i0,1]
y=y[6:-6];r['p']=[R(v) for v in q[:i0+1].ravel()]+[R(v) for p,a in zip(P,y) for v in(p[0],a,p[1],min(a,a-.05))]
new=LineString(np.vstack([q[max(0,i0-3):i0+1,[0,2]],P]));print('railway moved over',R(L.length),'m; furthest',R(max(old.distance(Point(p)) for p in P),1),'m; height',y[::12].round(1).tolist())
F=[]
for f in C['fence']:
    p=np.array(f[1:]).reshape(-1,2);keep=[not(a[1]>655 and -735<a[0]<-400 and (old.distance(Point(a))<14 or new.distance(Point(a))<9)) or (a[0]<-650 and kl.project(Point(a))>0 and a[0]<np.interp(a[1],kq[::-1,2] if kq[0,2]>kq[-1,2] else kq[:,2],kq[::-1,0] if kq[0,2]>kq[-1,2] else kq[:,0])-9) for a in p];run=[]
    for a,k in list(zip(p,keep))+[(None,False)]:
        if k: run+=[float(a[0]),float(a[1])]
        else:
            if len(run)>=4: F.append([f[0]]+run)
            run=[]
u=[];ln=new
for a in np.arange(45,ln.length-20,4.):
    p,b=np.array(ln.interpolate(a).coords[0]),np.array(ln.interpolate(a+1).coords[0]);d=b-p;nrm=np.array([-d[1],d[0]]);nrm*=np.sign(nrm[0]);e=p+nrm*6.4
    if p[1]<1070 and all(LineString(np.array(v[5]).reshape(-1,3)[:,[0,2]]).distance(Point(e))>v[3]/2+1.5 for v in C['net'] if len(v[5])>5 and abs(v[5][0]-e[0])<400 and abs(v[5][2]-e[1])<400): u+=[R(e[0],1),R(e[1],1)]
    else:
        if len(u)>=4: F.append([1]+u)
        u=[]
if len(u)>=4: F.append([1]+u);C['fence']=F
# ---------- the ground, straight from the survey
D=[(np.array(C['net'][i][5],float).reshape(-1,3),C['net'][i][3]) for i in range(len(C['net'])) if (lambda p:((p[:,0]>-740)&(p[:,0]<-540)&(p[:,2]>840)&(p[:,2]<1080)).any())(np.array(C['net'][i][5]).reshape(-1,3))]
B=[]
for e in C['net']:
    p=np.array(e[5],float).reshape(-1,3)
    if ((p[:,0]>-760)&(p[:,0]<-500)&(p[:,2]>830)&(p[:,2]<1100)).any() and len(p)>1: B.append((e,p,LineString(p[:,[0,2]]),np.r_[0,np.cumsum(np.hypot(*np.diff(p[:,[0,2]],axis=0).T))]))
# both carriageways of the A189 at one height
up=lambda q0:abs(q0[0]+683)<3 and abs(q0[2]-859)<3
A=next(b for b in B if up(b[1][0]) and b[1][-1,2]>1150 and b[0][3]>7);T0=next(b for b in B if up(b[1][-1])==False and abs(b[1][-1,0]+690)<3 and abs(b[1][-1,2]-855)<4 and b[1][0,2]>1150 and b[0][3]>7)
yA=lambda x,z:float(np.interp(A[2].project(Point(x,z)),A[3],A[1][:,1]))
def level(p):                                            # follow the southbound height, easing out at both ends
    for k in range(len(p)):
        w=np.clip((p[k,2]-862)/14,0,1)*np.clip((1150-p[k,2])/20,0,1);p[k,1]=p[k,1]*(1-w)+yA(p[k,0],p[k,2])*w
    return p
b4=T0[1][:,1].copy();level(T0[1]);T0[0][5]=[R(v) for v in T0[1].ravel()];print('northbound carriageway raised by up to',R((T0[1][:,1]-b4).max()),'m')
cc=next(c for c in C['cuts'] if c['n']=='bank' and abs(c['x']+792)<2);X,Z=np.meshgrid(cc['x']+np.arange(cc['nx'])*cc['s'],cc['z']+np.arange(cc['nz'])*cc['s']);X,Z=X.ravel(),Z.ravel()
for k in range(0,len(cc['sn']),3): X[cc['sn'][k]],Z[cc['sn'][k]]=cc['sn'][k+1],cc['sn'][k+2]
# one unbroken sheet round the junction: the gaps in it left seams across the grass
X0,Z0=C['ext'][:2];st=C['st'];Hc=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10
def coarse(x,z):
    a,b=(x-X0)/st,(z-Z0)/st;i,j=int(a),int(b);u,v=a-i,b-j;return float((Hc[j,i]*(1-u)+Hc[j,i+1]*u)*(1-v)+(Hc[j+1,i]*(1-u)+Hc[j+1,i+1]*u)*v)
box_=lambda x,z:-745<x<-500 and 846<z<1062
hole=np.zeros(len(X),bool)
for k in range(len(X)):
    if cc['h'][k]/10<-90 and box_(X[k],Z[k]): hole[k]=True;cc['h'][k]=round(coarse(X[k],Z[k])*10,1)
print('gaps closed',int(hole.sum()))
RL=[(kl,kq[:,1],kt,8.4)]+[(new,None,None,4.9)];nt=np.r_[0,np.cumsum(np.hypot(*np.diff(np.array(new.coords),axis=0).T))];ny=np.r_[q[max(0,i0-3):i0+1,1],y];n=0
from scipy.ndimage import distance_transform_edt,minimum_filter
H0=np.array(cc['h'],float).reshape(cc['nz'],cc['nx'])/10;DE=distance_transform_edt(np.pad(H0>-90,1))[1:-1,1:-1]*cc['s'];W_=np.zeros(H0.shape);T_=H0.copy()          # DE: how far from the edge of this sheet of ground, where it must keep meeting the next one
for k in range(len(X)):
    x,z=X[k],Z[k];h=cc['h'][k]/10
    if h<-90 or not(-745<x<-430 and 700<z<1075): continue
    dn=new.distance(Point(x,z));w=min(1,(x+745)/12,(1075-z)/12,(z-700)/12,(DE.flat[k]-3)/9)
    if hole[k] or box_(x,z): w=min(1,max(0,(DE.flat[k]-3)/9))
    if x>-560: w=min(w,max(0,1-(min(dn,old.distance(Point(x,z)))-16)/12))
    if w<=0: continue
    t=g_(x,z,2)
    for l,yy,s,hw in RL:                                 # clear of the track bed
        d=l.distance(Point(x,z))
        if d<hw+6:
            ry=float(np.interp(l.project(Point(x,z)),s if s is not None else nt,yy if yy is not None else ny));t=min(t,ry-.3+max(0,d-hw)*1.7);t=max(t,ry-.45) if d<hw+1.2 and t>ry-2 else t
    for e,p,l,s in B:
        d=l.distance(Point(x,z));H=e[3]/2+1.5
        if d<H+6:
            ry=float(np.interp(l.project(Point(x,z)),s,p[:,1]))-.12
            if abs(t-ry)<1.7 or (d<H and 0<t-ry<4): b_=max(0,d-H)*.45;t=float(np.clip(t,ry-b_,ry+b_))
    T_.flat[k]=h*(1-w)+t*w;W_.flat[k]=w
ok=H0>-90;sl=1.5*cc['s']                             # banks beside the tracks stand no steeper than about 1.5 in 1; only the track bed itself pulls the ground down
Xg,Zg=X.reshape(H0.shape),Z.reshape(H0.shape);src=np.zeros(H0.shape,bool)
for j,i in zip(*np.where(ok&(W_>.5))):
    if min(kl.distance(Point(Xg[j,i],Zg[j,i]))-8.4,new.distance(Point(Xg[j,i],Zg[j,i]))-4.9)<1.5: src[j,i]=True
E_=np.where(src,T_,1e6)
for _ in range(6):
    M_=E_.copy()
    for a,b in((0,1),(1,0),(1,1),(1,-1)):
        for g_s in(1,-1): M_=np.minimum(M_,np.roll(np.roll(E_,a*g_s,0),b*g_s,1)+sl*np.hypot(a,b))
    E_=M_
E_=np.minimum(T_,E_);ws=np.clip(W_*1.5-.25,0,1);E_=T_+(E_-T_)*ws
for k in np.flatnonzero(W_.ravel()>0):
    if abs(E_.flat[k]-H0.flat[k])>.02: cc['h'][k]=round(float(E_.flat[k])*10,1);n+=1
HH=np.array(cc['h'],float).reshape(H0.shape)/10
for k in np.flatnonzero(hole|((DE.ravel()<14)&(HH.ravel()>-90))):
    if not box_(X[k],Z[k]): continue
    c0=coarse(X[k],Z[k]);d=DE.flat[k]
    if d<=cc['s']*1.1 and hole[k]: cc['h'][k]=round((c0-.3)*10,1)
    elif d<13 and hole[k]: cc['h'][k]=round(max(cc['h'][k]/10,c0+.07)*10,1)
HV=np.array(cc['h'],float).reshape(H0.shape)/10>-90;m_=0
for j in range(C['nz']):
    z=Z0+j*st
    if not 840<z<1070: continue
    for i in range(C['nx']):
        x=X0+i*st
        if box_(x,z):
            a,b=int((x-cc['x'])/cc['s']),int((z-cc['z'])/cc['s']);q_=5
            if HV[b-q_:b+q_+2,a-q_:a+q_+2].all(): C['h'][j*C['nx']+i]-=25;m_+=1
print('ground points from the survey',n,'; old ground let down beneath',m_)
# ---------- where each road leaves the ground, and a stone abutment there
HV_=np.array(cc['h'],float).reshape(H0.shape)/10
def gr(x,z):
    a,b=(x-cc['x'])/cc['s'],(z-cc['z'])/cc['s'];i,j=int(a),int(b)
    if min(cc['h'][j*cc['nx']+i],cc['h'][j*cc['nx']+i+1],cc['h'][(j+1)*cc['nx']+i],cc['h'][(j+1)*cc['nx']+i+1])<-900: return g_(x,z,2)
    u,v=a-i,b-j;return float((HV_[j,i]*(1-u)+HV_[j,i+1]*u)*(1-v)+(HV_[j+1,i]*(1-u)+HV_[j+1,i+1]*u)*v)
AB=[]
for l in C['lanes']:
    p=np.array(l[2],float).reshape(-1,4)
    if l[1] or l[0]>8 or not(-700<p[:,0].min() and p[:,0].max()<-555 and p[:,2].min()>840 and p[:,2].max()>930): continue
    if l[0]>7 and p[0,2]>1150: level(p)
    if len(p)<22: continue
    f=[(2 if gr(a[0],a[2])<a[1]-1.0 else 0) if a[2]<1075 else a[3] for a in p];p[:,3]=[2 if any(v==2 for v in f[max(0,k-1):k+2]) else 0 for k in range(len(f))];l[2]=[R(v) if j%4<3 else int(v) for j,v in enumerate(p.ravel())]
    for k in range(1,len(p)):
        if f[k]!=f[k-1] and p[k,2]<1040:
            e=1 if f[k]==2 else -1;c=p[k] if e==1 else p[k-1];d=(p[k]-p[k-1])[[0,2]]*e;d/=np.hypot(*d);c=c[[0,2]]+d*.6;nn=np.array([-d[1],d[0]]);hw=l[0]/2+(1.3 if l[0]>7 else .7);lo=min(gr(*(c+d*5)),gr(*(c+d*9)))
            AB.append([R(c[0]+nn[0]*hw),R(c[1]+nn[1]*hw),R(c[0]-nn[0]*hw),R(c[1]-nn[1]*hw),R(lo-1),R(p[k,1]-.75),R(-d[0]*7),R(-d[1]*7)])
C['abut']=AB;print('abutments',len(AB))
# ---------- supports: under the deck, clear of the tracks
p_=[C['piers'][i:i+4] for i in range(0,len(C['piers']),4)];o=[]
for a in p_:
    if -690<a[0]<-590 and 880<a[1]<985:
        if kl.distance(Point(a[:2]))<9.5 or new.distance(Point(a[:2]))<6: continue
        a=[a[0],a[1],R(g_(a[0],a[1],2)-.6),a[3]]
        if min(A[2].distance(Point(a[:2])),T0[2].distance(Point(a[:2])))<3: a[3]=R(yA(a[0],a[1])-1.1)
        if a[3]-a[2]<2: continue
    o+=a
print('supports',len(p_),'->',len(o)//4);C['piers']=o
for k_,mm,ix,iz in(('trees',4,0,1),('trees0',4,0,1),('parked',4,0,2),('folk',3,0,2)):
    a=C[k_];C[k_]=[v for i in range(0,len(a),mm) if new.distance(Point(a[i+ix],a[i+iz]))>7.5 for v in a[i:i+mm]]
bar=[]
for d in np.arange(A[2].project(Point(-668,882)),A[2].project(Point(-627,1163)),4.):
    p=np.array(A[2].interpolate(d).coords[0]);e=np.array(T0[2].interpolate(T0[2].project(Point(p))).coords[0]);c=(p+e)/2;bar+=[R(c[0]),R(yA(*c)),R(c[1])]
C['redg']=bar;json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
