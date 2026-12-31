"""Skinnerburn Road, west of the Redheugh Bridge: the bank beside it is held up by a tall wall, which the 6 m ground grid had smeared into a slope. The wall is built from the surveyed heights with the bank laid behind it (drawn in fuel.js), and trees stand where the survey found canopy. Also clears the ground off the railway curve east of the bridge."""
import json,cv2,numpy as np
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union
from shapely.prepared import prep
import bedfind
from bedfind import C,ground
R=lambda v,n=2:round(float(v),n);X0,Z0,X1,Z1=C['ext'];st=C['st'];N=C['net'];m=json.load(open('/home/claude/city3/meta.json'));s0=.4284906
Gd=np.load('/home/claude/city3/G.npy',mmap_mode='r');Sf=np.load('/home/claude/city3/S.npy',mmap_mode='r')
def at(A,x,z,r=1,f=np.nanmedian): i,j=int(round(x/s0+m['CX'])),int(round(z/s0+m['CY']));return float(f(A[j-r:j+r+1,i-r:i+r+1]))
old=lambda x,z:float(ground(np.array([float(x)]),np.array([float(z)]))[0])
def sheets():
    for c in [None,*C['cuts']]:
        if c is None: X,Z=np.meshgrid(X0+np.arange(C['nx'])*st,Z0+np.arange(C['nz'])*st);h=C['h'];s=st
        else: X,Z=np.meshgrid(c['x']+np.arange(c['nx'])*c['s'],c['z']+np.arange(c['nz'])*c['s']);h=c['h'];s=c['s']
        yield X.ravel(),Z.ravel(),h,s,c is None
# ---------- a stray road drawn along the Metro line
N=C['net'];D_=[i for i,e in enumerate(N) if len(e[5])>5 and abs(np.array(e[5][::3]).mean()-950)<4 and abs(np.array(e[5][2::3]).mean()-1019)<4];stray=[LineString(np.array(N[i][5]).reshape(-1,3)[:,[0,2]]) for i in D_];print('road on the Metro line',D_)
kp=[i for i in range(len(N)) if i not in D_];mp={i:k for k,i in enumerate(kp)};C['net']=N=[N[i] for i in kp];C['bo']=[mp[i] for i in C['bo'] if i in mp]
# ---------- a mouth for the Metro where it comes up near Gateshead Stadium, and track running back into it
mu=np.array([.956,.293]);mo=np.array([803.,973.75]);my=34.07;bore=[mo-mu*5*k for k in range(10)]
C['tun'].append(dict(w=9.5,m=[803.0,my,973.75,.956,.293],top=39.,b=[R(v,1 if j!=1 else 2) for p in bore for j,v in enumerate((p[0],my,p[1]))],s=1))
for t_ in C['tracks']:
    if t_[0] in('gs1','gs2'): p0=np.array([t_[1][0],t_[1][2]]);t_[1][:0]=[v for k in range(9,0,-1) for v in(R(p0[0]-mu[0]*6*k),t_[1][1],R(p0[1]-mu[1]*6*k))]
# ---------- ground kept off the tracks
n=0
for nm,back in(('hlw',10.2),('kes2',16.5),('gst',5.4),('gsb',5.4)):
    r=next(r for r in C['rails'] if r['n']==nm);q=np.array(r['p'],float).reshape(-1,4);q=q[(q[:,2]>560)];l=LineString(q[:,[0,2]]);t=np.r_[0,np.cumsum(np.hypot(*np.diff(q[:,[0,2]],axis=0).T))];hw=back/2+.1
    for X,Z,h,s,base in sheets():
        for k in np.flatnonzero((X>q[:,0].min()-18)&(X<q[:,0].max()+18)&(Z>q[:,2].min()-18)&(Z<q[:,2].max()+18)):
            v=h[k]/10
            if v<-90: continue
            p=Point(X[k],Z[k]);d=l.distance(p)
            if d<hw+9:
                a=l.project(p)
                if a<1 or a>l.length-1: continue
                y=float(np.interp(a,t,q[:,1]));lim=y-.3+max(0,d-hw-(s*.9 if base else .6))*(.8 if nm=='hlw' else 1.3)
                if v>lim and v<y+(99 if nm!='kes2' else 7.4): h[k]=int(np.floor(lim*10)) if base else R(lim*10,1);n+=1
print('ground cleared off the tracks at',n,'points')
# ---------- tunnel tops: the ground carried over the mouth from what lies round it, in place of a loose slab
TU=C['tun'];sm=next(t_ for t_ in TU if t_.get('s'));t0,t1=[t_ for t_ in TU if abs(t_['m'][0]+749)<8 and t_['m'][2]>1100]
t0,t1=sorted((t0,t1),key=lambda t_:-t_['m'][2]);mk=lambda t_:np.array(t_['m'])[[0,2]];wipe=[]
RD=prep(unary_union([LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]]).buffer(e[3]/2+2.6) for e in N if len(e[5])>5 and np.hypot(e[5][0]+749,e[5][2]-1145)<90 and e[5][1]<37]))
def carry(t_,line,sv):                                       # line: from the mouth back over the bore
    y=t_['m'][1];hw=t_['w']/2+(2.4 if sv else 7);ln=LineString(line);Lb=ln.length;fr=lambda d:(lambda p,q:(p,(q-p)/np.hypot(*(q-p))))(np.array(ln.interpolate(max(0,min(d,Lb-.5))).coords[0]),np.array(ln.interpolate(min(Lb,max(0,min(d,Lb-.5))+.5)).coords[0]))
    def P(a,d): p,g=fr(d);return p+g*(d-max(0,min(d,Lb-.5)))+np.array([-g[1],g[0]])*a
    src=lambda p:at(Gd,*p,2) if sv else max(at(Gd,*p,2),old(*p));dd=np.arange(1,Lb,2.)
    pts=[P(s_*(hw+k),d) for s_ in(-1,1) for d in dd for k in((.3,1.5) if sv else(-4,-2,.3,1.5))]+([P(a,Lb+k) for a in np.linspace(-hw,hw,9) for k in(.8,3)] if sv else []);SR=[(p,src(p)) for p in pts]
    if not sv:
        body=ln.buffer(hw,cap_style=2);SR+=[(np.array([q[0],q[2]]),q[1]) for e in N if len(e[5])>5 for a_ in [np.array(e[5]).reshape(-1,3)] if np.hypot(a_[:,0]+749,a_[:,2]-1145).min()<40 for q in [a_[0]+(a_[1]-a_[0])*0]+[a_[i]+(a_[i+1]-a_[i])*f for i in range(len(a_)-1) for f in(0,.25,.5,.75)] if body.contains(Point(q[0],q[2]))]
    SR=[(p,v) for p,v in SR if v>y+5.2];Q=np.array([p for p,_ in SR]);V=np.array([v for _,v in SR])
    def top_(p): w=1/(((Q-p)**2).sum(1)+.5)**2.2;return float((w*V).sum()/w.sum())
    if not sv:                                               # one smooth surface through the road heights and the sound part of the survey
        from scipy.interpolate import RBFInterpolator
        K=[(q[0],q[2],q[1]) for e in N if len(e[5])>5 for a_ in [np.array(e[5]).reshape(-1,3)] if np.hypot(a_[:,0]+749,a_[:,2]-1145).min()<45 for i in range(len(a_)-1) for f in(0,.34,.67) for q in [a_[i]+(a_[i+1]-a_[i])*f] if np.hypot(q[0]+749,q[2]-1145)<60]
        K+=[(X_,Z_,at(Gd,X_,Z_,3)) for X_ in np.arange(-805,-694,5.) for Z_ in np.arange(1090,1201,5.) if ln.distance(Point(X_,Z_))>17 and at(Gd,X_,Z_)>31]
        K=np.array(sorted({(round(a_,1),round(b_,1)):c_ for a_,b_,c_ in K}.items()),dtype=object);K=np.array([(*k_,v_) for k_,v_ in K],float);F=RBFInterpolator(K[:,:2],K[:,2],kernel='linear',smoothing=6,neighbors=60)
        memo={}
        def top_(p):
            k_=(round(float(p[0]),2),round(float(p[1]),2))
            if k_ not in memo: memo[k_]=float(F(np.array([k_]))[0])
            return memo[k_]
    A=np.linspace(-hw,hw,11 if sv else 15);DD=np.linspace(0,Lb,int(round(Lb/2))+1);gr=[[[R(P(a,d)[0]),R(top_(P(a,d))+.05),R(P(a,d)[1])] for a in A] for d in DD]
    poly=Polygon([P(a,0) for a in A]+[P(hw,d) for d in DD]+[P(a,Lb) for a in A[::-1]]+[P(-hw,d) for d in DD[::-1]]).buffer(0);wipe.append(poly.buffer(1.2))
    x,z=line[0];inner=ln.buffer(t_['w']/2+1.5,cap_style=2);wide=ln.buffer(t_['w']/2+2.3,cap_style=2);core=poly if sv else poly.buffer(-3.2)
    for X,Z,h,s,base in sheets():
        for k in np.flatnonzero((X>poly.bounds[0]-22)&(X<poly.bounds[2]+22)&(Z>poly.bounds[1]-22)&(Z<poly.bounds[3]+22)):
            v=h[k]/10
            if v<-90: continue
            p=np.array([X[k],Z[k]]);q=Point(p);g=fr(0)[1];ah=(p-line[0])@g
            if poly.contains(q):
                d=ln.project(q);nv=min(v,top_(p)-.4) if core.contains(q) or not .2<ln.project(q)<Lb-.2 else top_(p)-.12
                if d<(8 if base else 9) and (wide if base else inner).contains(q) or not sv and (lambda e_:e_<8 and inner.contains(q))(Lb-d): nv=min(nv,y-.35)
            elif sv and ah>=0 and q.distance(poly)<14: nv=at(Gd,*p,2)
            elif not sv and q.distance(poly)<14 and (v>y+5.2 or RD.contains(q) or ah>.2 and (p-line[-1])@fr(Lb)[1]<-.2):
                dq=q.distance(poly);w=min(1,(14-dq)/6);nv=v+w*(top_(p)-v) if not base else min(v,top_(p)-.7) if dq<5 else v
            else: continue
            if abs(nv-v)>.02: h[k]=int(np.floor(nv*10)) if base else R(nv*10,1)
    return gr
sm['s']=carry(sm,[tuple(mo-mu*k) for k in(0,6,13,21)],1);sm['top']=R(max(q[1] for q in sm['s'][0]),1)
bl=[tuple(np.array(t0['b']).reshape(-1,3)[i][[0,2]]) for i in range(len(t0['b'])//3)]+[tuple(mk(t1))];gr=carry(t0,bl,0);t0['s'],t1['s']=gr,[]
t0['top']=R(max(q[1] for q in gr[0]),1);t1['top']=R(max(q[1] for q in gr[-1]),1);print('tunnel tops',sm['top'],t0['top'],t1['top'])
wipe=unary_union(wipe);lines=unary_union([LineString(np.array(r['p']).reshape(-1,4)[:,[0,2]]).buffer(r['w']/2+.6) for r in C['rails'] if r['n'] in('hlw','kes2','gst','gsb','hls2')]);bad=prep(unary_union([wipe,lines]))
for k_,w in(('trees',4),('trees0',4),('parked',4),('folk',3)):
    v=C[k_];o=[v[i:i+w] for i in range(0,len(v),w)];q=[a for a in o if not bad.contains(Point(a[0],a[2] if k_ in('parked','folk') else a[1]))];C[k_]=[c for a in q for c in a];print(k_,'cleared off the line',len(o)-len(q))
bedfind.H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10
# ---------- the wall
P=[]
def key(a): return (round(a[0]),round(a[1]))
E=[np.array(e[5],float).reshape(-1,3) for e in N if abs(e[3]-7.7)<.05 and (lambda p:p[:,0].max()<-925 and p[:,0].min()>-1490 and p[:,2].min()>590 and p[:,2].max()<800)(np.array(e[5]).reshape(-1,3))]
E=[e if e[0,0]>e[-1,0] else e[::-1] for e in E];E.sort(key=lambda e:-e[0,0]);P=np.vstack(E);P=P[np.r_[True,np.hypot(*np.diff(P[:,[0,2]],axis=0).T)>.05]]
L=LineString(P[:,[0,2]]);T=np.r_[0,np.cumsum(np.hypot(*np.diff(P[:,[0,2]],axis=0).T))];print('road',len(E),'pieces',R(L.length),'m',P[0].round(),P[-1].round())
Bd=[Polygon(np.array(b[4]).reshape(-1,2)).buffer(0) for b in C['b'] if b[3]!=-1 and -1510<b[4][0]<-900 and 500<b[4][1]<870 and len(b[4])>5];BU=unary_union(Bd)
off=[5.5,7,9,11.5,14.5,18,22,26];D=np.arange(14,L.length-9,3.);rows=[];top=[]
for d in D:
    p=np.array(L.interpolate(d).coords[0]);u=np.array(L.interpolate(min(L.length,d+3)).coords[0])-np.array(L.interpolate(max(0,d-3)).coords[0]);u/=np.hypot(*u);nn=np.array([-u[1],u[0]]);nn=nn if nn[1]<0 else -nn
    ry=float(np.interp(d,T,P[:,1]));k=7 if -1300<p[0]<-1165 else 10.5;top.append(max(ry+2.6,at(Gd,*(p+nn*k),3)));rows.append([p,nn,ry])
top=np.array(top);K=np.ones(5)/5;top=np.convolve(np.pad(top,2,mode='edge'),K,'valid')
e=np.minimum(np.arange(len(D)),np.arange(len(D))[::-1])*3.;ryv=np.array([r_[2] for r_ in rows]);top=ryv+(top-ryv)*np.clip((e+2)/10,.15,1)
W=[]
for (p,nn,ry),tp in zip(rows,top):
    y=[];pts=[p+nn*o for o in off]
    for j,(o,a) in enumerate(zip(off,pts)):
        g=old(*a);w=np.clip((26-o)/12,0,1);v=max(g+.12,tp+(o-5.5)*.12*w if o<14 else -99,at(Gd,*a,2)) if o<25 else g-.4;y.append(v)
    y[0]=tp;W.append([[R(ry-.6),0 if not BU.intersects(LineString([p+nn*4.4,p+nn*7.5])) else 1]]+[[R(a[0]),R(v),R(a[1])] for a,v in zip(pts,y)])
print('wall',len(W)*3,'m; height above road',R((top-ryv).min(),1),'to',R((top-ryv).max(),1),'behind buildings',sum(w[0][1] for w in W)*3,'m')
C['skin']=W;n=0;dl=D[0]-3;dh=D[-1]+3
for X,Z,h,s,base in sheets():
    for k in np.flatnonzero((X>-1500)&(X<-915)&(Z>560)&(Z<800)):
        v=h[k]/10
        if v<-90: continue
        p=Point(X[k],Z[k]);d=L.distance(p)
        if d>25: continue
        a=L.project(p)
        if not dl<a<dh: continue
        c=np.array(L.interpolate(a).coords[0]);i=int(np.clip(round((a-D[0])/3),0,len(D)-1))
        if (np.array([X[k],Z[k]])-c)@rows[i][1]<0: continue
        ry=float(np.interp(a,T,P[:,1]))
        nh=min(v,ry+.05) if d<5.5+s*.75 else min(v,float(np.interp(d,off,[w[1] for w in W[i][1:]]))-.5)
        if nh<v-.02: h[k]=int(np.floor(nh*10)) if base else R(nh*10,1);n+=1
print('ground let down behind the wall at',n)
# ---------- paint the bank
G=cv2.imread('site/ground.png').astype(float);G3=cv2.imread('site/ground3.png').astype(float);G2=cv2.imread('site/ground2.png').astype(float)
def lay(G,g,c):
    kx=G.shape[1]/(X1-X0);kz=G.shape[0]/(Z1-Z0);k=np.zeros(G.shape[:2],np.uint8)
    for u in(g.geoms if hasattr(g,'geoms') else [g]):
        if u.geom_type=='Polygon': cv2.fillPoly(k,[np.int32([[(x-X0)*kx*16,(z-Z0)*kz*16] for x,z in r.coords]) for r in [u.exterior,*u.interiors]],255,cv2.LINE_AA,4)
    k=(cv2.GaussianBlur(k,(0,0),1)/255.)[...,None];return G*(1-k)+np.array(c,float)*k
bank=Polygon([w[1][::2] for w in W]+[w[-1][::2] for w in W[::-1]]).buffer(0).difference(BU.buffer(2))
G=lay(G,bank,(0,255,0));G3=lay(G3,bank,(0,0,0));G2=lay(G2,bank,(0,0,0));foot=Polygon([tuple(p+nn*3.9) for p,nn,_ in rows]+[tuple(p+nn*6) for p,nn,_ in rows[::-1]]).buffer(0);G=lay(G,foot,(255,0,0))
sr=unary_union([l.buffer(6) for l in stray]);G=lay(G,sr,(0,0,0));bal=unary_union([LineString(np.array(r['p']).reshape(-1,4)[:,[0,2]]).buffer(r['w']/2+1.6) for r in C['rails'] if r['n'] in('kes2','gst','gsb')]).difference(wipe).difference(unary_union([LineString(np.array(e_[5]).reshape(-1,3)[:,[0,2]]).buffer(e_[3]/2+2) for e_ in N if len(e_[5])>5 and e_[5][2]>900]));G=lay(G,bal,(0,0,0));G2=lay(G2,bal,(0,0,255))
for f,g in(('ground',G),('ground2',G2),('ground3',G3)): cv2.imwrite(f'site/{f}.png',g.round().clip(0,255).astype(np.uint8))
# ---------- trees where the survey has canopy
area=Polygon([(-925,520),(-1010,520),(-1080,548),(-1290,590),(-1330,690),(-1300,770),(-1480,745),(-1480,850),(-1280,835),(-1100,755),(-920,612)])
rd=unary_union([LineString(np.array(e_[5]).reshape(-1,3)[:,[0,2]]).buffer(e_[3]/2+1.8) for e_ in N if -1520<e_[5][0]<-880 and 500<e_[5][2]<880 and len(e_[5])>5]);no=prep(unary_union([rd,BU.buffer(3),foot.buffer(1.2)]));bedfind.H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10
t_=[C['trees'][i:i+4] for i in range(0,len(C['trees']),4)];pa=prep(area);keep=[a for a in t_ if not pa.contains(Point(a[0],a[1]))];print('trees there before',len(t_)-len(keep))
rng=np.random.default_rng(7);cand=[]
for z in np.arange(520,850,2.):
    for x in np.arange(-1480,-920,2.):
        a=(x+rng.uniform(-1,1),z+rng.uniform(-1,1))
        if not pa.contains(Point(a)) or no.contains(Point(a)): continue
        h=at(Sf,*a,2,np.nanmax)-at(Gd,*a,2)
        if h>2.6 and at(Gd,*a)>1.6: cand.append((h+rng.uniform(0,3),a,h))
cand.sort(key=lambda c:-c[0]);got=[]
def ys(a):
    d=L.distance(Point(a));k=L.project(Point(a));i=int(np.clip(round((k-D[0])/3),0,len(D)-1));c=np.array(L.interpolate(k).coords[0])
    return max(old(*a),float(np.interp(d,off,[w[1] for w in W[i][1:]]))) if d<25 and dl<k<dh and (np.array(a)-c)@rows[i][1]>0 else old(*a)
def put(a,h,gap):
    if all((a[0]-b[0])**2+(a[1]-b[1])**2>gap*gap for b in got): got.append((a[0],a[1],ys(a),float(np.clip(h,4.5,12))));return 1
for _,a,h in cand:
    d=L.distance(Point(a))
    if len(got)<430: put(a,h,6.2 if d<32 else 9.5)
n0=len(got)
for (p,nn,ry) in rows[::2]:                                  # keep the belt on the bank and along the river unbroken
    for o in(9.5,17,-9):
        a=tuple(p+nn*o+rng.uniform(-1.2,1.2,2))
        if not no.contains(Point(a)) and at(Gd,*a)>1.6 and old(*a)>1.4: put(a,rng.uniform(5.5,9),6.5)
C['trees']=[v for a in keep for v in a]+[R(v) for a in got for v in(a[0],a[1],a[2],a[3])];print('trees now',len(got),'of which filled in',len(got)-n0)
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
