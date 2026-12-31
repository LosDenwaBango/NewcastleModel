"""Flyover decks that run together drawn as one piece: one surface, a wall round the outside only, and nothing across a carriageway."""
import json,numpy as np
from shapely.geometry import Point,Polygon,LineString,MultiPolygon,box
from shapely.ops import unary_union,triangulate
from shapely.prepared import prep
C=json.load(open('site/city.json'));R=lambda v,n=2:round(float(v),n);LN=C['lanes']
SEG=[]                                                          # stretches of road carried on a deck
for i,l in enumerate(LN):
    if l[1]: continue
    q=np.array(l[2],float).reshape(-1,4);n=len(q);s=None
    if l[0]>20 or not((q[:,2].min()<-1290 and -700<q[:,0].min() and q[:,0].max()<130) or (-200<q[:,0].min() and q[:,0].max()<-40 and q[:,2].max()<-380 and q[:,2].min()>-600) or (l[0]>7 and -700<q[:,0].min() and q[:,0].max()<-560 and q[:,2].min()>840)): continue
    on=[(q[k,3]==2 or q[k+1,3]==2) for k in range(n-1)]
    for k in range(n):
        if k<n-1 and on[k]:
            if s is None: s=k
        elif s is not None: SEG.append([i,s,k]);s=None
# carry each deck a little way on over the solid ground, so two roads that part just off its end do not leave a hole between them; and take out single dips
for l in LN:
    if l[1]: continue
    q=np.array(l[2],float).reshape(-1,4)
    for k in range(1,len(q)-1):
        m_=(q[k-1,1]+q[k+1,1])/2
        if -60<q[k,0]<60 and -1460<q[k,2]<-1290 and .25<abs(q[k,1]-m_)<1.2 and abs(q[k-1,1]-q[k+1,1])<1: l[2][k*4+1]=R(m_)
for g_ in SEG:
    i,a,b=g_;q=np.array(LN[i][2],float).reshape(-1,4)
    if q[a,2]<-1290 or q[b,2]<-1290:
        for _ in range(12):
            if a>0 and np.hypot(q[a-1,0]-q[g_[1],0],q[a-1,2]-q[g_[1],2])<11: a-=1
            if b<len(q)-1 and np.hypot(q[b+1,0]-q[g_[2],0],q[b+1,2]-q[g_[2],2])<11: b+=1
        g_[1],g_[2]=a,b
# the roundabout leg over the motorway at Manors
i28=next(i for i,l in enumerate(LN) if l[1] and abs(l[2][0]+180)<.2 and abs(l[2][2]+447.6)<.2);q=np.array(LN[i28][2]).reshape(-1,4)
k=[j for j in range(len(q)-1) if q[j,3]==2 or q[j+1,3]==2 or (q[j,0]>-135 and -428<q[j,2]<-385 and q[j+1,2]<-382)];SEG.append([i28,min(k),max(k)+1])
P=[np.array(LN[i][2],float).reshape(-1,4)[a:b+1] for i,a,b in SEG];W=[LN[i][0] for i,_,_ in SEG];LS=[LineString(p[:,[0,2]]) for p in P];T=[np.r_[0,np.cumsum(np.hypot(np.diff(p[:,0]),np.diff(p[:,2])))] for p in P]
def yat(i,x,z): p=Point(x,z);return LS[i].distance(p),float(np.interp(LS[i].project(p),T[i],P[i][:,1]))
par=list(range(len(P)))
def root(a):
    while par[a]!=a: a=par[a]
    return a
for a in range(len(P)):
    for b in range(a):
        far=max(P[a][:,0].max(),P[b][:,0].max())<-600;A=LS[a].buffer(W[a]/2+(4 if far else .6),cap_style=2).intersection(LS[b].buffer(W[b]/2+(6 if far else 1.4),cap_style=2))
        if A.area>1:
            c=A.representative_point();
            if abs(yat(a,c.x,c.y)[1]-yat(b,c.x,c.y)[1])<2.4: par[root(a)]=root(b)
G={}
for a in range(len(P)): G.setdefault(root(a),[]).append(a)
NET=[(LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]]),np.array(e[5]).reshape(-1,3),e[3]) for e in C['net'] if len(e[5])>5 and LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]]).length>1]
OUT=[];ALL=[]
for g in G.values():
    U=unary_union([LS[a].buffer(W[a]/2+.6,cap_style=2,join_style=1,resolution=4) for a in g]);cl=5 if max(P[a][:,0].max() for a in g)<-600 else 1.5;U=U.buffer(cl,resolution=4).buffer(-cl,resolution=4).buffer(0).simplify(.06)
    bx=box(-48,-1442,12,-1392);near_=[LS[a].buffer(W[a]/2+.6,cap_style=2).intersection(bx) for a in g if LS[a].intersects(bx) and P[a][(abs(P[a][:,2]+1417)<25)][:,1].max(initial=0)<48.9]      # the two slips over Sandyford Road, level where they meet
    if near_: U=U.union(unary_union(near_).buffer(3.2).buffer(-3.2)).buffer(0)
    if isinstance(U,MultiPolygon): U=unary_union([q for q in U.geoms if q.area>20])
    def Y(x,z):
        D=sorted(yat(a,x,z)+(W[a],) for a in g);d0=D[0][0];D=[(max(0,d-w/2+1.6),y) for d,y,w in D if d<16];D=[t for t in D if abs(t[1]-min(D)[1])<4.6];          # only roads on this level
        if not D: return yat(min(g,key=lambda a:LS[a].distance(Point(x,z))),x,z)[1]
        w=np.array([1/(.12+d)**2.6 for d,_ in D]);return float((w*np.array([y for _,y in D])).sum()/w.sum())
    memo={};UP=prep(U)
    def YY(x,z):
        k=(round(x,2),round(z,2))
        if k not in memo:                                   # evened out over a few metres, so the surface has no facets
            v=[Y(*k)];wt=[1.]
            for r,ww in((2.4,1),(4.8,.7)):
                for a in(0,.785,1.571,2.356):
                    dx,dz=r*np.cos(a),r*np.sin(a);A_,B_=Point(x+dx,z+dz),Point(x-dx,z-dz)
                    if UP.contains(A_) and UP.contains(B_):
                        ya,yb=Y(A_.x,A_.y),Y(B_.x,B_.y)
                        if max(abs(ya-v[0]),abs(yb-v[0]))<3.5: v.append((ya+yb)/2);wt.append(ww*2)
            memo[k]=float(np.average(v,weights=wt))
        return memo[k]
    tri=[];polys=list(U.geoms) if isinstance(U,MultiPolygon) else [U];s=3.2
    for pg in polys:
        pp=prep(pg);x0,z0,x1,z1=pg.bounds
        for x in np.arange(np.floor(x0/s)*s,x1,s):
            for z in np.arange(np.floor(z0/s)*s,z1,s):
                b=box(x,z,x+s,z+s)
                if not pp.intersects(b): continue
                if pp.contains(b): ts=[[(x,z),(x,z+s),(x+s,z)],[(x+s,z),(x,z+s),(x+s,z+s)]]
                else:
                    c=pg.intersection(b);ts=[]
                    for q in ([c] if c.geom_type=='Polygon' else [k for k in getattr(c,'geoms',[]) if k.geom_type=='Polygon']):
                        if q.area>.01: ts+=[list(t.exterior.coords)[:3] for t in triangulate(q) if q.buffer(.01).contains(t.representative_point()) and t.area>.004]
                for t in ts:
                    a=(t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[2][0]-t[0][0])*(t[1][1]-t[0][1]);t=t if a<0 else t[::-1];tri+=[R(v) for x_,z_ in t for v in(x_,YY(x_,z_),z_)]
    # the wall: everywhere round the rim except where a road drives on or off
    rim=[]
    for pg in polys:
        for ring in [pg.exterior,*pg.interiors]:
            c=np.array(ring.coords);L=ring.length;n=max(8,int(L/1.6));t=np.unique(np.r_[np.linspace(0,L,n),[ring.project(Point(p)) for p in c[:-1]]]);t=t[np.r_[True,np.diff(t)>.05]];Q=[ring.interpolate(v) for v in t];cw=ring.is_ccw;run=[]
            hole=ring is not pg.exterior;inn=[]
            for u,v in zip(Q[:-1],Q[1:]):
                mx,mz=(u.x+v.x)/2,(u.y+v.y)/2;d=np.array([v.x-u.x,v.y-u.y]);d/=np.hypot(*d);y=YY(mx,mz);open_=False
                for l,p,w in NET:
                    m=Point(mx,mz)
                    if l.distance(m)<w/2+.5:
                        a=l.project(m);f,h=l.interpolate(max(0,a-1)),l.interpolate(min(l.length,a+1));e=np.array([h.x-f.x,h.y-f.y]);e/=max(1e-6,np.hypot(*e));ly=float(np.interp(a,np.r_[0,np.cumsum(np.hypot(np.diff(p[:,0]),np.diff(p[:,2])))],p[:,1]))
                        if abs(ly-y)<1.9 and (abs(e@d)<.8 or l.distance(m)<w/2-.6): open_=True;break
                if open_:
                    n_=np.array([-d[1],d[0]]);n_=-n_ if UP.contains(Point(mx+n_[0]*.3,mz+n_[1]*.3)) else n_      # a sloping lip down into the ground, so no slit shows under the end
                    u0,v0=np.array([u.x,u.y])-d*.5,np.array([v.x,v.y])+d*.5;yu,yv=YY(u.x,u.y),YY(v.x,v.y);u1,v1=u0+n_*1.1,v0+n_*1.1
                    for t in () if not(mz<-1700 or (mx>-25 and -1390<mz<-1345)) else ([(*u0,yu),(*v0,yv),(*u1,yu-1.5)],[(*v0,yv),(*v1,yv-1.5),(*u1,yu-1.5)]):
                        a_=(t[1][0]-t[0][0])*(t[2][1]-t[0][1])-(t[2][0]-t[0][0])*(t[1][1]-t[0][1]);t=t if a_<0 else t[::-1];tri+=[R(k_) for x_,z_,y_ in t for k_ in(x_,y_-.13,z_)]
                    if len(run)>1: rim.append(run)
                    run=[]
                else:
                    if not run: run=[(u.x,u.y)]
                    run.append((v.x,v.y))
            if len(run)>1: rim.append(run)
    pU=prep(U.buffer(-.05));W_=[]
    for r in rim:
        if LineString(r).length<10: continue
        a,b=np.array(r[len(r)//2-1]),np.array(r[len(r)//2]);d=(b-a)/np.hypot(*(b-a));m=(a+b)/2;sg=1 if pU.contains(Point(*(m+np.array([-d[1],d[0]])*.3))) else -1       # which side the road is on
        W_.append([sg,[R(v) for x,z in r for v in(x,YY(x,z),z)]])
    OUT.append({'t':tri,'w':W_});ALL.append((U,[float(np.min([p[:,1].min() for p in [P[a] for a in g]])),0]));print('deck of',len(g),'roads: area',round(U.area),'triangles',len(tri)//9,'walls',len(W_),'pieces',len(polys))
C['mdk']=OUT
from shapely.ops import nearest_points                          # a support belongs under its deck, not beside it
p_=C['piers'];p_=C['piers']=[v for k in range(0,len(p_),4) if not(abs(p_[k]+39.5)<.6 and abs(p_[k+1]+1420.3)<.6) for v in p_[k:k+4]]     # one stood in the open beside the road
for k in range(0,len(p_),4):
    m=Point(p_[k],p_[k+1])
    for U,_ in ALL:
        I=U.buffer(-1.0)
        if 0<I.distance(m)<2.6: c=nearest_points(I,m)[0];print('support moved in',[R(v,1) for v in(m.x,m.y,c.x,c.y)]);p_[k],p_[k+1]=R(c.x),R(c.y);break
for (i,a,b) in SEG:
    for k in range(a,b+1): LN[i][2][k*4+3]=3
# edge lines stop where one carriageway runs into another
IN=[(prep(U.buffer(-1.5)),U) for U,_ in ALL];MW=[]
for so,w,p in C['mw']:
    if not so: MW.append([so,w,p]);continue
    q=np.array(p).reshape(-1,3);run=[]
    for v in q:
        hit=any(I.contains(Point(v[0],v[2])) for I,_ in IN)
        if hit: 
            if len(run)>1: MW.append([so,w,[R(x) for t in run for x in t]])
            run=[]
        else: run.append(v)
    if len(run)>1: MW.append([so,w,[R(x) for t in run for x in t]])
C['mw']=MW
# the ground comes up to meet the slip where it lands
f=next(c for c in C['cuts'] if c['n']=='cut')
for l in LN:
    q=np.array(l[2]).reshape(-1,4)
    for k in range(len(q)-1):
        if q[k,3]!=0 or q[k+1,3]!=0 or not(-24<q[k,0]<12 and -1378<q[k,2]<-1352) or l[1] or q[k,1]>47.5: continue
        for t in np.linspace(0,1,6):
            x,y,z=(q[k]+(q[k+1]-q[k])*t)[:3];w=l[0]/2+.9;a,b=int((x-f['x'])/f['s']),int((z-f['z'])/f['s'])
            for j in range(b-6,b+8):
                for i in range(a-6,a+8):
                    n=j*f['nx']+i;d=np.hypot(f['x']+i*f['s']-x,f['z']+j*f['s']-z)
                    if d<w+3 and f['h'][n]>-9000: f['h'][n]=max(f['h'][n],round((y-.2-max(0,d-w)*.8)*10,1))
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
