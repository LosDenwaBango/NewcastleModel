"""The ground round 55 Degrees North: the sunken plaza inside the roundabout, its retaining walls, and the three pedestrian subways
(Holy Jesus Hospital, Bank House, and Cuthbert House to Bridge House). The old Pilgrim Street subway has been filled in and is left out.
Walls, steps and tunnels are drawn by swan.js from the lists made here."""
import json,cv2,numpy as np
from shapely.geometry import Point,Polygon,LineString
from shapely.ops import unary_union
from shapely.prepared import prep
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];st=(X1-X0)/(C['nx']-1);H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10
_m=json.load(open('/home/claude/city3/meta.json'));_G=np.load('/home/claude/city3/G.npy',mmap_mode='r')
def smp(x,z,r=2):
    i,j=int(round(x/.4284906+_m['CX'])),int(round(z/.4284906+_m['CY']));return float(np.nanmedian(_G[j-r:j+r+1,i-r:i+r+1]))
R=lambda v,n=2:round(float(v),n)
def bil(h,a,b):
    i,j=int(a),int(b);u,v=a-i,b-j;q=h[j:j+2,i:i+2];return float((q[0,0]*(1-u)+q[0,1]*u)*(1-v)+(q[1,0]*(1-u)+q[1,1]*u)*v) if q.min()>-50 else None
coarse=lambda x,z:bil(H,(x-X0)/st,(z-Z0)/st)
CT=next(c for c in C['cuts'] if c['n']=='cut');cH=np.array(CT['h'],float).reshape(CT['nz'],CT['nx'])/10
def cur(x,z):
    a,b=(x-CT['x'])/CT['s'],(z-CT['z'])/CT['s']
    if 0<=a<CT['nx']-1 and 0<=b<CT['nz']-1:
        v=bil(cH,a,b)
        if v is not None: return v
    return coarse(x,z)
u_=lambda a,b:(np.array(b,float)-a)/np.hypot(*(np.array(b,float)-a))
# ---------- pieces of sunken floor: four corners a,b (one end) c,d (the other), a height at each end; steps or a slope; what stands on each side
P=[];PORT=[]
def piece(A,B,wa,wb,ya,yb,steps=0,edges=(0,1,0,1)):               # along A to B; edges: end A, right side, end B, left side
    A,B=np.array(A,float),np.array(B,float);d=u_(A,B);n=np.array([-d[1],d[0]]);P.append(dict(r=[A-n*wa/2,A+n*wa/2,B+n*wb/2,B-n*wb/2],y=[ya,ya,yb,yb],st=steps,e=edges,A=A,B=B,ya=ya,yb=yb))
def port(c,d,w,y,h,L,wide,rail=24,end=1,art=0): d=np.array(d,float);d/=np.hypot(*d);PORT.append(dict(c=np.array(c,float),d=d,w=w,y=y,h=h,L=L,W=wide,k=rail,end=end,art=art))
# Bank House: under the north arm of the roundabout, then a broad flight of steps
T0,T1=np.array([-200.6,-432.2]),np.array([-206.4,-443.9]);dN=u_(T0,T1);LN=float(np.hypot(*(T1-T0)));w=4.4
port(T0,dN,w,27.95,2.25,LN,4.6,end=0,art=2);port(T1,-dN,w,27.95,2.25,LN,4.6,end=0)
s0=T1+dN*1.8;s1=np.array([-217.2,-468.0]);dS=u_(s0,s1)
piece(T1,s0,4.6,4.6,27.95,27.95);piece(s0,s0+dS*5.2,4.6,4.6,27.95,30.55,1);piece(s0+dS*5.2,s0+dS*10.6,4.6,4.6,30.55,30.6);piece(s0+dS*10.6,s0+dS*15.8,4.6,4.6,30.6,33.2,1)
# Holy Jesus Hospital: from the west end of its yard, under the road, and up two flights beside the building
O=np.array([-117.3,-387.3]);U=np.array([.9363,-.3512]);V=np.array([.3512,.9363]);YF=22.98
E0=O+U*1.62+V*2.35;W0=E0-U*15.6
port(E0,-U,3.7,YF,2.25,15.6,4.6,end=0);port(W0,U,3.0,YF,2.25,15.6,3.0,end=0)
piece(W0,W0-U*.7,3,3,YF,YF);piece(W0-U*.7,W0-U*3.5,3,3,YF,24.75,1);piece(W0-U*3.5,W0-U*5.3,3,3,24.75,24.75,0,(0,2,1,1))
bd=u_((-134.2,-374.8),(-141.7,-408.7));q=W0-U*4.35-V*1.5;piece(q+bd*.0,q+bd*6.9,2.1,2.1,24.75,28.45,1,(2,1,0,1))
# its branch under City Road to the foot of Cuthbert House
B0=np.array([-110.1,-373.7]);dB=np.array([-.581,-.814]);port(B0,dB,3.4,23.05,2.2,8,4.4)
# Cuthbert House to Bridge House, under the motorway: a ramp and steps at the east end, a small court, ramp and steps at the west
A,B=np.array([-119.2,-309.0]),np.array([-130.4,-296.0]);d=u_(A,B);n=np.array([-d[1],d[0]])
piece(A,B,4,4,22.5,21.6);port(B,d,3.6,21.6,2.3,6,4,61,1,1)
c=np.array([-182.4,-282.2]);dr=u_((-186.9,-278.4),(-170.2,-249.3));port(c+np.array([dr[1],-dr[0]])*-2.0+0*c if False else c+np.array([-dr[1],dr[0]])*-1.75,np.array([dr[1],-dr[0]]),3.4,21.7,2.3,6,3.6,61,1,1)
piece(c-dr*2.2,c+dr*2.2,3.5,3.5,21.7,21.7,0,(0,1,0,2));piece(c+dr*2.2,c+dr*30,3.5,3.5,21.7,25.2);k=u_((-183.5,-284.1),(-179.6,-294.4));piece(c-dr*2.0,c-dr*2.0+k*8.4,3.3,3,21.7,26.0,1)
# ---------- the plaza and its walls
ring=Polygon(np.array(next(l for l in C['lanes'] if l[1]==1 and abs(l[2][0]+180)<1.5 and abs(l[2][2]+447.6)<1)[2]).reshape(-1,4)[:,[0,2]]);RL=np.array(next(l for l in C['lanes'] if l[1]==1 and abs(l[2][0]+180)<1.5)[2]).reshape(-1,4);RL=np.vstack([RL,RL[:1]]);RLL=LineString(RL[:,[0,2]]);RT=np.r_[0,np.cumsum(np.hypot(np.diff(RL[:,0]),np.diff(RL[:,2])))]
pN=np.array([-dN[1],dN[0]]);jw,je=[tuple(T0+s*pN*2.3) for s in(1,-1)]
if jw[0]>je[0]: jw,je=je,jw
WEST=[jw,(-201.7,-426),(-200.7,-420),(-200.7,-412),(-202.2,-405),(-204.4,-397),(-205.2,-390),(-205.2,-383),(-203.4,-377.4),(-200.6,-373)]
EAST=[je,(-194.6,-435.6)]
low=Polygon(WEST+[(-196,-368),(-176,-362),(-176,-420),(-189.8,-418),EAST[1],je])
CW=[(-119.6,-357.5),(-117.2,-363.5),(-114.7,-368.6),(-112.4,-372.06),(-107.8,-375.34),(-100,-377.5),(-92.2,-380.4)]
CL=Polygon(CW+[(-90,-372),(-97,-366.5),(-104,-364.5),(-106.5,-361.5),(-113.5,-357)])
BF=1.02;low_=low.buffer(BF);CL_=CL.buffer(BF);PG=[(Polygon(p['r']).buffer(BF,join_style=2),p) for p in P]
def floor(p,x,z):
    t=np.clip(((np.array([x,z])-p['A'])@u_(p['A'],p['B']))/np.hypot(*(p['B']-p['A'])),0,1);return p['ya']+(p['yb']-p['ya'])*t
def open_(x,z,wells=True):                                    # the lie of the land before anything is dug
    v=cur(x,z);q=Point(x,z)
    if x<-176 and z<-365:
        g=smp(x,z);d=RLL.distance(q);y=float(np.interp(RLL.project(q),RT,RL[:,1]));f=np.clip((d-5.5)/7,0,1);v=y*(1-f)+max(g,y-.4 if ring.contains(q) else g)*f if d<12.5 else g
        if ring.contains(q): v=max(v,min(y,28.5+max(0,(-372-z)*.12)))
        if z>-372: v=cur(x,z)
        d=TOP.distance(q)
        if d<9: k=min(1,(9-d)/5);k=k*k*(3-2*k);v=v*(1-k)+33.2*k
    return v
TOP=LineString([s0+dS*17,s0+dS*20]);YARD=Polygon([O+U*t+V*o for t,o in((1.65,-.6),(1.65,4.5),(7,5.1),(9,5.1),(9,-.6))]).buffer(1.02)
def base(x,z):
    q=Point(x,z)
    v=[floor(p,x,z)-(.55 if p['st'] else .12) for g,p in PG if g.contains(q)]
    if v: return min(v)
    if low_.contains(q): 
        t=max(0,1-np.hypot(x-T0[0],z-T0[1])/16);return 28.42*(1-t)+27.9*t
    if YARD.contains(q): return min(cur(x,z),22.95)
    if CL_.contains(q): return min(cur(x,z),23.05)
    return open_(x,z)
def hole(x,z):                                                # nothing across a tunnel mouth
    for p in PORT:
        v=np.array([x,z])-p['c'];a=v@p['d'];b=abs(v@np.array([-p['d'][1],p['d'][0]]))
        if .02<a<2.2 and b<p['w']/2+.3: return True
    return False
patches=[]
def patch(x0,z0,x1,z1,s,fade=5):
    nx,nz=int((x1-x0)/s)+1,int((z1-z0)/s)+1;h=np.full((nz,nx),-9999.)
    for j in range(nz):
        for i in range(nx):
            x,z=x0+i*s,z0+j*s
            if hole(x,z): continue
            v=base(x,z);e=min(x-x0,x0+(nx-1)*s-x,z-z0,z0+(nz-1)*s-z)/fade
            if e<1: e=max(0,e);e=e*e*(3-2*e);c_=cur(x,z);v=(c_+.09)*(1-e)+v*e if c_ is not None else v
            h[j,i]=v
    patches.append((x0,z0,s,h));C['cuts'].append({'n':'swan','x':x0,'z':z0,'s':s,'ux':1.0,'uz':0.0,'nx':nx,'nz':nz,'g':28.0,'h':np.where(h>-999,np.round(h*10),-99999).astype(int).ravel().tolist(),'sn':[]})
    for j in range(CT['nz']):                                 # take the older sheet away from under it
        for i in range(CT['nx']):
            x,z=CT['x']+i*CT['s'],CT['z']+j*CT['s']
            if x0+2<x<x0+(nx-1)*s-2 and z0+2<z<z0+(nz-1)*s-2: CT['h'][j*CT['nx']+i]=-99999
    for j in range(C['nz']):                                  # and the coarse one well below
        for i in range(C['nx']):
            x,z=X0+i*st,Z0+j*st;a,b=int(np.floor((x-x0-st)/s)),int(np.ceil((x-x0+st)/s));c,d=int(np.floor((z-z0-st)/s)),int(np.ceil((z-z0+st)/s))
            if a>=0 and c>=0 and b<nx and d<nz: q=h[c:d+1,a:b+1];H[j,i]=min(H[j,i],q[q>-999].min()-1.6)
patch(-234,-486,-177,-362,.72);patch(-143,-393,-89.5,-354,.7,4);patch(-141,-315,-107,-287,.7,4);patch(-197,-302,-170.5,-249,.7,3)
def deep(x,z,r,y):
    for j in range(C['nz']):
        for i in range(C['nx']):
            if np.hypot(X0+i*st-x,Z0+j*st-z)<r: H[j,i]=min(H[j,i],y)
for p in PORT: deep(*(p['c']+p['d']*2),8.5,p['y']-1.5)
# ---------- walls: x, z, top of the ground behind, foot; which way is out; railing colour
WALL=[]
def wall(L,out,foot,rail=24,cap=.3,top=None,step=2.0,strip=1):
    L=LineString(L);n=max(1,int(np.ceil(L.length/step)));o=[]
    for t in np.linspace(0,L.length,n+1):
        q=L.interpolate(t);a,b=L.interpolate(max(0,t-.5)),L.interpolate(min(L.length,t+.5));d=np.array([b.x-a.x,b.y-a.y]);d/=np.hypot(*d);nv=np.array([d[1],-d[0]])*out
        hi=max(open_(q.x+nv[0]*k,q.y+nv[1]*k) for k in(1.2,1.7)) if top is None else top;f=foot(q.x,q.y) if callable(foot) else foot;o.append([R(q.x),R(q.y),R(max(hi,f+.02)),R(f),R(nv[0]),R(nv[1])])
    WALL.append([rail,cap,strip,o])
def sgn(L,side):                                              # +1 when "out" is away from the given spot
    a,b=np.array(L[0],float),np.array(L[1],float);d=u_(a,b);m=(a+b)/2;return 1 if np.array([d[1],-d[0]])@(m-np.array(side,float))>0 else -1
for p in P:
    m=np.mean(p['r'],0);rl=61 if m[1]>-330 else 24
    for k,f in enumerate(p['e']):
        if f!=1: continue
        a,b=p['r'][k],p['r'][(k+1)%4];others=[Polygon(q['r']) for q in P if q is not p]
        L=LineString([a,b]);
        for g in others: L=L.difference(g.buffer(.12))
        for l in(L.geoms if hasattr(L,'geoms') else [L]):
            if l.length>.5: c_=[tuple(v) for v in l.coords];wall(c_,sgn(c_,m),lambda x,z,p=p:floor(p,x,z),rl,.22,step=1.6)
wall(WEST,sgn(WEST[3:5],(-190,-408)),lambda x,z:base(x+.9,z),24,.3);wall(EAST,sgn(EAST,(-194,-428)),28,24,.3)
for seg in(CW[:4],CW[4:]): wall(seg,sgn(seg[-2:] if seg is not CW[4:] else seg[:2],(-103,-369)),23.05,24,.3)
# the low wall round the rest of the plaza, broken where people cross
rim=ring.buffer(-6.4,join_style=1).exterior;pts=[p for p in rim.coords];a=rim.project(Point(-197,-359));b=rim.project(Point(-134.6,-367.5))
def arc(a,b): 
    s=(b-a)%rim.length;fw=s<rim.length/2;s=s if fw else rim.length-s;return [(lambda q:(q.x,q.y))(rim.interpolate((a+t if fw else a-t)%rim.length)) for t in np.linspace(0,s,int(s/2.5)+2)]
S_=arc(a,b);wall(S_,sgn(S_[8:10],(-165,-390)),lambda x,z:min(cur(x,z),27.2)-.2,0,.55,top=28.42,strip=0)
# Bank House plaza: the wall that holds up the green
BP=[(-243.5,-433.2),(-236.5,-430.4),(-229.5,-429.4),(-223,-431.2),(-217,-435.2),(-211.4,-440.4)];wall(BP,1,lambda x,z:cur(x,z)-.3,0,.9,top=None,strip=0)
C['swan']={'p':[[[R(v) for c_,y in zip(p['r'],p['y']) for v in(*c_,y)],p['st']] for p in P],'t':[[R(v) for v in(*p['c'],*p['d'],p['w'],p['y'],p['h'],p['L'],p['W'],max(open_(*(p['c']+p['d']*t)) for t in(1.2,2.2)))]+[p['k'],p['end'],p['art']] for p in PORT],'w':WALL}
C['h']=(H*10).round().astype(int).ravel().tolist()
# ---------- paint
G=cv2.imread('site/ground.png');T=cv2.imread('site/ground2.png');qq=lambda A,l:np.int32([[(x-X0)*A.shape[1]/(X1-X0)*16,(z-Z0)*A.shape[0]/(Z1-Z0)*16] for x,z in l])
for g in[Polygon(p['r']).buffer(.8) for p in P]+[CL.buffer(.5)]: cv2.fillPoly(G,[qq(G,g.exterior.coords)],(0,0,0),cv2.LINE_AA,4)
for g in[Polygon(p['r']).buffer(7) for p in P if p['r'][0][1]>-300]: cv2.fillPoly(T,[qq(T,g.exterior.coords)],(0,0,0),cv2.LINE_AA,4)
cv2.fillPoly(T,[qq(T,[(-204,-306),(-172,-310),(-160,-280),(-176,-240),(-206,-250)]),qq(T,[(-140,-322),(-112,-322),(-108,-286),(-136,-284)])],(0,0,0),cv2.LINE_AA,4)
cv2.imwrite('site/ground2.png',T)
cv2.fillPoly(G,[qq(G,[(-204.4,-428.6),(-208.6,-427.2),(-211.6,-419.5),(-212.2,-409),(-204.4,-406.6),(-203,-412),(-203,-420)])],(0,255,0),cv2.LINE_AA,4)
for i in(923,924,925,926,927,928,929): p=np.array(C['net'][i][5]).reshape(-1,3);cv2.polylines(G,[qq(G,p[:,[0,2]])],False,(0,0,255),int(round(7.4*G.shape[1]/(X1-X0))),cv2.LINE_AA,4)
cv2.imwrite('site/ground.png',G)
BL=unary_union([Polygon(p['r']).buffer(1.6) for p in P]+[LineString(WEST).buffer(1.3),LineString(CW).buffer(1.3)])
for key,m,iz in(('trees',4,1),('trees0',4,1),('parked',4,2),('folk',3,2)):
    a=C[key];C[key]=[v for i in range(0,len(a),m) if not BL.contains(Point(a[i],a[i+iz])) for v in a[i:i+m]]
f=C['folk']                                                   # people on the plaza stand on the plaza
for i in range(0,len(f),3):
    if low.contains(Point(f[i],f[i+2])): f[i+1]=R(base(f[i],f[i+2])+.05)
LIP=[]
for p in P:                                                   # where a flight or slope comes out on to the pavement
    if p['e'][2]==0 and not any(q is not p and g.contains(Point(*(p['B']+u_(p['A'],p['B'])*1.1))) for g,q in PG) and p['yb']>p['ya']:
        d=u_(p['A'],p['B']);e=[p['r'][3],p['r'][2],p['r'][2]+d*2.4,p['r'][3]+d*2.4];n_=np.array([-d[1],d[0]]);e=[e[0]-n_*1.6,e[1]+n_*1.6,e[2]+n_*1.6,e[3]-n_*1.6];LIP.append([R(v) for q,y in zip(e,[p['yb']]*2+[open_(*e[2])+.06,open_(*e[3])+.06]) for v in(*q,y)]);print('lip',LIP[-1][2::3])
C['swan']['l']=LIP
for x,z in((-207.5,-418),(-208.5,-411.5)): C['trees']+=[x,z,R(open_(x,z)),4.6]
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False);print('swan: walls',len(WALL),'pieces',len(P),'portals',[t[9]-t[5] for t in C['swan']['t']])
