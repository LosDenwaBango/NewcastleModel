"""Upright walls where the smoothed ground had turned them into slopes: the motorway beside Northumbria University, and the hollow round Manors Metro."""
import json,numpy as np
from shapely.geometry import LineString,Point,Polygon
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10;st=(X1-X0)/(C['nx']-1)
S0=.4284906;m=json.load(open('/home/claude/city3/meta.json'));G=np.load('/home/claude/city3/G.npy',mmap_mode='r')
def gs(x,z,r=2):
    i,j=int(round(x/S0+m['CX'])),int(round(z/S0+m['CY']));return float(np.median(G[j-r:j+r+1,i-r:i+r+1]))
def coarse(x,z):
    a,b=(x-X0)/st,(z-Z0)/st;i,j=int(a),int(b);u,v=a-i,b-j;return float((H[j,i]*(1-u)+H[j,i+1]*u)*(1-v)+(H[j+1,i]*(1-u)+H[j+1,i+1]*u)*v)
c=next(c for c in C['cuts'] if c['n']=='cut');s=c['s'];nx,nz=c['nx'],c['nz'];h=np.array(c['h'],float).reshape(nz,nx)/10;old=h>-50
# the slip road from New Bridge Street down to the motorway runs along the top of one long wall; the wall's edge and the road's levels are read from the surface survey
CREST=[(80,-714.2),(55,-716),(40,-717.3),(33,-717),(26,-718.2),(20,-718.9),(13.9,-719.2),(9,-719.5),(4.5,-719.4),(.2,-718.7),(-3.8,-717.2),(-7.7,-715.2),(-10.8,-712.9),(-13.2,-711),(-15.3,-708.8),(-16.9,-706.5),(-18.6,-703.6),(-20.2,-700.6),(-21.2,-697),(-22.2,-693.1),(-22.9,-690),(-25.5,-682),(-29,-660),(-32,-644)]
SY=[37.8,37.7,37.6,37.45,37.2,36.95,36.7,36.45,36.2,36,35.8,35.62,35.44,35.22,35,34.8,34.6,34.45,34.35,34.4]
_e=C['net'][888][5]
for i in range(len(_e)//3): _e[i*3+1]=SY[min(i,len(SY)-1)]
_l=next(l[2] for l in C['lanes'] if len(l[2])>8 and abs(l[2][0]-20.9)<.1 and abs(l[2][2]+723.6)<.1)
for i in range(0,len(_l),4): _l[i+1]=round(float(np.interp(-_l[i],-np.array(_e[::3]),_e[1::3]))-.4,2)
_l=next(l[2] for l in C['lanes'] if abs(l[2][0]-90)<.1 and abs(l[2][2]+717.5)<.1)
for i in range(0,len(_l),4):
    if _l[i]<36: _l[i+1]=round(_l[i+1]-(36-_l[i])*.03,2)
SP=np.array(_e).reshape(-1,3);SL=LineString(SP[:,[0,2]]);ST=np.r_[0,np.cumsum(np.hypot(np.diff(SP[:,0]),np.diff(SP[:,2])))];CL=LineString(CREST)
# Camden Street runs along the top of the motorway's east wall; the bare-ground survey had smeared it down on to the carriageway
CAM=[(26.6,-957),(27.6,-966),(28.2,-975),(28.9,-983),(31.3,-991),(32.9,-1000),(35.7,-1009),(37.5,-1019),(40,-1029),(43.2,-1039),(46.2,-1049),(49.4,-1059),(52.1,-1069),(55.7,-1079),(59.7,-1089),(63.4,-1099),(65.5,-1109),(67.6,-1118)]
CR=[(44,-1037,45.8,40.9),(42,-1031,44.2,41.1),(41,-1025,42.8,41.2),(40,-1019,41.5,41.2),(39,-1013,40.1,41.2),(37,-1007,38.8,41.2),(36,-1001,37.4,41.1),(35,-994,36,40.7),(34,-988,35,40),(32,-981,33.8,39),(31,-975,32.7,38.2),(30,-968,31.6,37.4),(28,-962,30.6,36.8),(27,-955,29.6,36.4)]
_z=np.array([-c[1] for c in CR],float);_x=np.array([c[2] for c in CR]);_y=np.array([c[3] for c in CR])
for e in(1045,117):
    q=C['net'][e][5]
    for k in range(0,len(q),3):
        if -1037.6<q[k+2]<-954: q[k]=round(float(np.interp(-q[k+2],_z[::-1],_x[::-1])),1);q[k+1]=round(float(np.interp(-q[k+2],_z[::-1],_y[::-1])),2)
q=C['net'][99][5];q[-3],q[-2]=45.8,40.9
CP=np.array([v for e in(99,1045,117) for v in C['net'][e][5]]).reshape(-1,3);CP=CP[(CP[:,2]<-954)];CS=LineString(CP[:,[0,2]]);CT=np.r_[0,np.cumsum(np.hypot(np.diff(CP[:,0]),np.diff(CP[:,2])))];CW=LineString(CAM)
LZ=[955,960,970,980,990,1000,1010,1020,1030,1040,1050,1060,1070,1080,1090,1100,1110,1125];LY=[35.9,36,36.2,36.5,36.9,37,37.2,37.4,37.5,37.6,37.7,37.8,38,38.1,38.2,38.4,38.5,38.8]
def camden(x,z):
    if not(-1119<z<-956 and 18<x<82): return None
    p=Point(x,z);D=CW.distance(p)
    if D>13: return None
    t=CW.project(p);a,b=CW.interpolate(max(0,t-.3)),CW.interpolate(min(CW.length,t+.3))
    if (b.x-a.x)*(z-a.y)-(b.y-a.y)*(x-a.x)<0 and D<8.5: return float(np.interp(-z,LZ,LY))
    if (b.x-a.x)*(z-a.y)-(b.y-a.y)*(x-a.x)<0: return None
    d=CS.distance(p)
    if d>7.3 and D>3.7: return None
    y=float(np.interp(CS.project(p),CT,CP[:,1]));w=min(1,max(0,(d-3.2)/4));return y*(1-w)+gs(x,z)*w
def level(x,z):
    k=camden(x,z)
    if k is not None: return k
    # known levels beside the slip road and on the landing of the station footbridge; None anywhere else
    p=Point(x,z);t=CL.project(p);a,b=CL.interpolate(max(0,t-.3)),CL.interpolate(min(CL.length,t+.3));o=(b.x-a.x)*(z-a.y)-(b.y-a.y)*(x-a.x)
    if x<78 and o<0:
        if x>32.3 and z<-711 and CL.distance(p)<8: return 35.8+max(0,x-44)*.012
        if z<-688 and CL.distance(p)<9 and x<30.3: return 31.45
        return None
    d=SL.distance(p)
    if d>7.5 or z>-689.5: return None
    y=float(np.interp(SL.project(p),ST,SP[:,1]));w=min(1,max(0,(d-4)/3.5));return y*(1-w)+gs(x,z)*w
# line, a point on the high side, colour, drawn or only cut, an opening through it: x, z, floor, half width
W=[([(-5.7,-966),(3,-993),(12.9,-1022),(17,-1039),(24.5,-1059)],(-5,-1030),4,1,None),
([(18,-1003),(22.4,-1017),(28,-1036),(33.5,-1047.5),(37.6,-1058.6),(41.9,-1074.8),(48,-1093),(52.9,-1110),(56.2,-1126),(56,-1132),(54.2,-1140)],(30,-1080),4,1,None),
(CAM,(75,-1050),4,1,None),
(CREST,(45,-722),21,1,(15,-719.1,31.3,6)),

([(6.5,-747),(13.5,-736.9),(19.4,-730.1),(25,-727.7),(36,-726.4)],(8,-728),21,1,(14.6,-735.6,31.9,4.5)),
([(52,-688.9),(60,-686.9),(64.9,-685.7)],(58,-700),2,1,None),([(70.3,-684.5),(98.0,-677.3)],(80,-700),2,1,None),([(98.0,-677.3),(90.7,-649.4)],(112,-660),2,1,None)]
STATION=Polygon([(70.1,-684.4),(97.8,-677),(90.4,-649.6),(62.8,-657)]);COURT=Polygon([(46,-684),(69.5,-683),(62.3,-656),(46,-654)])
L=[]
for ln,hp,col,dr,op in W:
    l=LineString(ln);n=max(2,int(l.length/2.5)+1);q=np.array([l.interpolate(t).coords[0] for t in np.linspace(0,l.length,n)]);d=np.gradient(q,axis=0);d/=np.hypot(*d.T)[:,None];nv=np.c_[-d[:,1],d[:,0]];k=np.hypot(*(q-np.array(hp)).T).argmin()
    if (np.array(hp)-q[k])@nv[k]<0: nv=-nv
    L.append((l,q,nv,col,dr,op))
STEP=LineString([(72.6,-701.5),(67.4,-683.6)])
NB=np.array(C['net'][876][5]).reshape(-1,3)
def base(x,z):
    p=Point(x,z);k=level(x,z)
    if k is not None: return k
    if STEP.distance(p)<3.1 and z<-683.4: return min(gs(x,z),35.75-4.25*STEP.project(p)/STEP.length-.75)
    if STATION.buffer(-1).covers(p): return 31.3
    v=gs(x,z)
    if -1146<z<-1064:
        k=np.hypot(NB[:,0]-x,NB[:,2]-z);i=k.argmin()
        if k[i]<(9 if x>NB[i,0] else 6.2): return max(v,float(NB[i,1])-.06)
    if COURT.covers(p): v=31.4+max(0,(x-46))*.012
    return v
def cutv(x,z):
    best=None
    for l,q,nv,*_ in L:
        p=Point(x,z);D=l.distance(p)
        if D>6.8 or (best and D>best[0]): continue
        t=l.project(p)
        if (t<.05 or t>l.length-.05) and D>1.2: continue
        k=np.hypot(q[:,0]-x,q[:,1]-z).argmin();f=l.interpolate(t);o=(np.array([x,z])-np.array([f.x,f.y]))@nv[k];best=(D,o,np.array([f.x,f.y]),nv[k])
    if best is None: return None
    D,o,f,n=best
    return base(x,z) if abs(o)>=(3.6 if o>0 else 2.7) else base(*(f+n*3.6)) if o>1.95 else base(*(f-n*2.7))
M=Polygon([(18,-713),(60,-712),(84,-711),(100,-716),(141,-708),(141,-640),(100,-618),(62,-600),(18,-606)])
new=0;ch=0
for j in range(nz):
    z=c['z']+j*s
    if not -1146<z<-590: continue
    for i in range(nx):
        x=c['x']+i*s
        if not -45<x<146: continue
        p=Point(x,z);ins=M.covers(p) or (-2<x<40 and -727<z<-712) or (38<x<84 and -727.5<z<-713)
        v=cutv(x,z)
        if v is None:
            k=level(x,z)
            if k is not None or 38<x<84 and -727.5<z<-713 and not old[j,i]: v=gs(x,z) if k is None else k;ins=True
            elif old[j,i] or not ins: continue
            else: v=base(x,z)
        elif not old[j,i] and not ins and not any(l.distance(p)<4.6 for l,*_ in L): continue
        if not old[j,i]:
            new+=1;e=M.boundary.distance(p)/6
            if e<1 and x>30 and z>-700 and level(x,z) is None and cutv(x,z) is None: e=e*e*(3-2*e);v=(coarse(x,z)+.05)*(1-e)+v*e
        else: ch+=1
        h[j,i]=v
c['sn']=[v for i in range(0,len(c['sn']),3) if not any(l.distance(Point(c['sn'][i+1],c['sn'][i+2]))<4.5 for l,*_ in L) for v in c['sn'][i:i+3]]
for j in range(nz):                                      # a flap of the slip road's ground had spilled over the wall on to the motorway
    for i in range(nx):
        x,z=c['x']+i*s,c['z']+j*s
        if -42<x<-34.9 and -704<z<-689 and h[j,i]>32.2: h[j,i]=32.2
c['h']=np.where(h>-50,np.round(h*10),-99999).astype(int).ravel().tolist()
n=0
for j in range(C['nz']):
    for i in range(C['nx']):
        x,z=X0+i*st,Z0+j*st
        if -45<x<140 and -1140<z<-600:
            a,b=int((z-c['z']-st)/s),int((z-c['z']+st)/s)+2;e,f=int(max(0,(x-c['x']-st)/s)),int((x-c['x']+st)/s)+2;q=h[a:b,e:f]
            if (q>-50).all() and H[j,i]>q.min()-1.2: H[j,i]=q.min()-1.4;n+=1
C['h']=(H*10).round().astype(int).ravel().tolist();print('ground cells new',new,'changed',ch,'coarse lowered',n)
def lev(x,z):
    a,b=(x-c['x'])/s,(z-c['z'])/s;i,j=int(a),int(b);u,v=a-i,b-j;q=h[j:j+2,i:i+2]
    return float((q[0,0]*(1-u)+q[0,1]*u)*(1-v)+(q[1,0]*(1-u)+q[1,1]*u)*v) if (q>-50).all() else None
R=lambda v:round(float(v),2)
for l,q,nv,col,dr,op in L:
    if dr: C['jcx']['walls'].append([0,[R(v) for p,n in zip(q,nv) for v in(p[0],p[1],max(base(*(p+n*3.6)),base(*(p-n*2.7))+.05),base(*(p-n*2.7)),n[0],n[1])],list(op) if op else None,col,1,[R(max(base(*(p+n*5.3)),base(*(p+n*4.2)))+.05) for p,n in zip(q,nv)]])
for key,k,ix,iz,iy in(('trees',4,0,1,2),('trees0',4,0,1,2),('parked',4,0,2,1),('folk',3,0,2,1)):
    A=C[key];o=[]
    for i in range(0,len(A),k):
        t=A[i:i+k]
        if -45<t[ix]<140 and -1140<t[iz]<-600:
            if STATION.buffer(3).covers(Point(t[ix],t[iz])) or any(l.distance(Point(t[ix],t[iz]))<2.2 for l,*_ in L): continue
            y=lev(t[ix],t[iz])
            if y is not None and abs(y-t[iy])<9: t[iy]=R(y)
        o+=t
    C[key]=o
# the footbridge by Northumbria University runs on into a long ramp at each end
F=C['foot'];k=next(i for i,f in enumerate(F) if abs(f[0]-22.2)<.1 and abs(f[2]+1061.5)<.1)
def run(P):
    P=np.array(P,float);t=np.r_[0,np.cumsum(np.hypot(np.diff(P[:,0]),np.diff(P[:,2])))];T=np.linspace(0,t[-1],int(t[-1]/3.5)+1);return [R(v) for a in T for v in(np.interp(a,t,P[:,0]),np.interp(a,t,P[:,1]),np.interp(a,t,P[:,2]))]
F.append(run([(21.4,46.9,-1062.4),(17.6,45.3,-1052),(13.4,43.7,-1042),(9,lev(9,-1031.5)+.15,-1031.5)]))
F.append(run([(49.3,45.88,-1053.8),(53.6,44.9,-1066),(58,43.4,-1079),(62.6,42.2,-1091),(65.6,lev(65.6,-1099)+.12,-1099)]))
C['metro'][0]=31.35
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
