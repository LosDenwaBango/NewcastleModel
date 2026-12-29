"""Roads that stopped short, doubled back or ran at the wrong level: City Road by the Keelmen's Hospital, St James Road at Gateshead Stadium, the Glasshouse Bridge, the roads over and under each other by Askew Road, and west-end streets drawn through houses."""
import json,cv2,numpy as np
from shapely.geometry import Point,Polygon,LineString,box
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];st=(X1-X0)/(C['nx']-1);H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10;N=C['net']
_m=json.load(open('/home/claude/city3/meta.json'));_G=np.load('/home/claude/city3/G.npy',mmap_mode='r');_S=np.load('/home/claude/city3/S.npy',mmap_mode='r')
def smp(A,x,z,r=2):
    i,j=int(round(x/.4284906+_m['CX'])),int(round(z/.4284906+_m['CY']));return float(np.nanmedian(A[j-r:j+r+1,i-r:i+r+1]))
R=lambda v,n=2:round(float(v),n)
def dist(P): return np.r_[0,np.cumsum(np.hypot(np.diff(P[:,0]),np.diff(P[:,-1])))]
def line(P,step=5,ease=True):                      # [x,z] or [x,y,z] points -> an even run of x,y,z
    P=np.array(P,float);t=dist(P);n=max(1,int(np.ceil(t[-1]/step)));T=np.linspace(0,t[-1],n+1)
    if ease and len(P)>2:
        from scipy.interpolate import PchipInterpolator as I;Q=np.c_[tuple(I(t,P[:,k])(T) for k in range(P.shape[1]))]
    else: Q=np.c_[tuple(np.interp(T,t,P[:,k]) for k in range(P.shape[1]))]
    return Q
def edge(i,a,b,one,w,k,P,step=5):
    q=line(P,step);e=[a,b,one,w,k,[R(v) for p in q for v in p]]
    if i is None: N.append(e);return len(N)-1
    OLD.append((np.array(N[i][5]).reshape(-1,3)[:,[0,2]],N[i][3]));N[i]=e;return i
def pts(i): return np.array(N[i][5]).reshape(-1,3)
OLD=[];NEW=[];DROP=set();new=lambda: (C.__setitem__('nn',C['nn']+1),C['nn']-1)[1]
def drop(*I):
    for i in I: OLD.append((pts(i)[:,[0,2]],N[i][3]));DROP.add(i)
near=lambda l,x,z: abs(l[2][0]-x)<.2 and abs(l[2][2]-z)<.2
# ---------- City Road: the upper road, the lower road below its wall, and the link that joins them
up=[(77,16.7,-371.4),(100,16.5,-366.5),(120,16.4,-361),(140,16.4,-353.5),(160,16.5,-346),(180,16.5,-339.3),(192,16.6,-335.6),(205,16.6,-336.4),(215,16.6,-339.6),(230,16.6,-345),(245,16.4,-353.6),(260,16.2,-362.6),(275,16.3,-370),(285,16.7,-374.6)]
lk=[(285,16.7,-374.6),(276,16,-368.6),(268,15.2,-362),(260,14.4,-355),(250,13.4,-347.4),(240,12.3,-340),(232,11.5,-333.6)]
lk2=[(232,11.5,-333.6),(223,10.7,-326),(214,10.3,-319.6)]
lk3=[(232,11.5,-333.6),(233.6,10.7,-326),(236,10,-318),(241,9.1,-309)]
lo=[(214,10.3,-319.6),(200,10.9,-322.6),(180,11.8,-328),(160,12.7,-334.5),(140,13.7,-341.5),(120,14.7,-349),(105,15.4,-355.4),(91,16,-362.4),(77,16.7,-371.4)]
mm=[(214,10.3,-319.6),(228,9.6,-314.4),(241,9.1,-309)];mm2=[(241,9.1,-309),(255,8,-302.6),(268.6,6.8,-293)]
J,K,Q=new(),new(),new()
V=pts(337);V=V[V[:,0]>290][::-1]
edge(359,425,J,1,7.7,3,up);edge(337,J,398,0,7.7,3,np.r_[[(285,16.7,-374.6)],V]);edge(369,J,K,1,7.7,3,lk);edge(1336,K,451,1,6.4,3,lk2);edge(370,K,Q,1,6,3,lk3);edge(373,451,425,1,8.2,3,lo);edge(384,451,Q,0,8.2,3,mm);k=edge(None,Q,456,0,8.2,3,mm2)
edge(1110,951,383,0,7.5,4,[(367.7,14.85,-391),(382,15.6,-397),(396,16.2,-403),(410,16.4,-410),(424,16.6,-419.6),(437,17.2,-435.7)])
edge(338,951,427,0,7.5,4,[(367.7,14.85,-391),(352,13.7,-384),(340,13,-378.4),(329,12.2,-371.5),(319.7,11.4,-363.8)]);edge(1056,427,437,0,7.5,4,[(319.7,11.4,-363.8),(310,10.6,-354.8),(302,9.9,-346),(296.6,9.4,-338.5)])
edge(368,437,450,0,7.5,4,[(296.6,9.4,-338.5),(291.8,8.7,-330),(287.7,7.9,-320.3)])
# Garth Heads runs on to Jubilee Road; Causey Bank runs on down to its steps
JJ=new();g=pts(1107);edge(1107,366,JJ,0,5.2,0,[tuple(g[0]),(262.6,24.3,-456.6)]);a=edge(None,JJ,378,0,5.2,0,[(262.6,24.3,-456.6),tuple(g[-1])])
b=edge(None,1576,JJ,0,4.8,0,[(222.7,24.4,-417.7),(230,24.3,-424),(240,24.2,-432),(250,24.2,-441),(262.6,24.3,-456.6)])
edge(1380,1278,426,0,5.2,0,[(171,23.9,-377.3),(174.4,23.5,-371),(179.4,22.6,-364),(184.4,21.8,-357.6),(188.6,21.2,-352.6)])
CITY=[359,337,369,1336,370,373,384,k,1110,1107,a,b,1380,1559,2021,1278 if 0 else 336,338,1056,368,382,383,385,386,324,318,341]
# ---------- St James Road: up its own bank, over the railway, and down to the metro station
sj=[(1148.7,38.6,1056.8),(1146,39.3,1065.1),(1143.5,39.9,1072.8),(1141,40.7,1080.6),(1138.6,41.3,1088.2),(1136.4,41.6,1093.6),(1132.4,42,1101.2)]
br=[(1132.4,42,1101.2),(1125.9,42.15,1108.3),(1119.1,42.15,1115),(1113.3,42,1121.6),(1108.8,41.8,1125.6)]
edge(2464,2111,2314,0,4.8,0,sj,3);edge(2406,2314,2132,0,4.8,0,br,4);drop(2263)
p=N[2238][5]
for i in range(0,len(p),3):
    if p[i]>1040 and p[i+2]>1085: p[i+1]=R(smp(_S,p[i],p[i+2],3))
p[-3:]=[1108.8,41.8,1125.6]
C['lanes']=[l for l in C['lanes'] if not(near(l,1103.16,1131.7) or near(l,1097.69,1118.03) or near(l,1137.11,1092.75))]
def deck(P,w,flag=2,step=4): C['lanes'].append([w,0,[v for q in line(P,step,False) for v in(R(q[0]),R(q[1]-.02),R(q[2]),flag)]])
deck([(1134,41.9,1098.4),(1125.9,42.15,1108.3),(1119.1,42.15,1115),(1112.4,41.95,1122),(1108.8,41.8,1125.6),(1105.4,41.55,1129.4),(1102.4,41.35,1132)],8.6)
C['b'][7149][3]=-1
# ---------- Askew Road: Cuthbert Street crosses over the Redheugh Bridge road, it does not meet it; and the wide deck over the railway
o=pts(2294);edge(2294,2194,2195,0,5.6,0,[*map(tuple,o[:-1]),(-680.5,40.6,1209.7)]);o=pts(2319)
edge(2319,2195,2229,0,5.7,0,[(-680.5,40.6,1209.7),(-671,41.5,1217.6),(-664,42.2,1224.6),(-658,42.7,1230.2),tuple(o[-1])])
a_,b_=pts(2318),pts(2433);U=new()
edge(2318,U,2248,0,12.5,2,[(-677,34,1210.4),(-690,33.9,1215.4),(-702,33.9,1220.6),(-715,34,1226),(-730,34.4,1232.6),(-746,34.8,1238.6),(-762,35.1,1243.8),(-777.8,34.9,1248.7)])
edge(2433,2190,U,0,12.5,2,[(-640.7,35.6,1191.7),(-650,35.2,1195.4),(-660,34.7,1200.6),(-668,34.3,1205.4),(-677,34,1210.4)])
drop(2331,2352,2418,2419,2566,2587)
C['lanes']=[l for l in C['lanes'] if not any(near(l,*q) for q in((-691.28,1197.29),(-680.55,1209.73),(-764.04,1241.88),(-674.98,1209.73),(-783.06,1233.75),(-770.33,1255.14),(-777.81,1248.72),(-800.52,1258.14),(-667.5,1203.1)))]
deck([(-690.4,39.7,1198),(-680.5,40.6,1209.7),(-671,41.5,1217.6),(-662.4,42.3,1226)],7.6)
deck([(-761,35.2,1245.2),(-767,35.15,1247),(-778,34.95,1250.4),(-790,34.7,1254.2),(-801,34.45,1257.6),(-809,34.2,1260.2),(-818,33.75,1263)],27)
# ---------- the Glasshouse Bridge, whole; and the levels either side
for i in(1370,1073,335,333):
    p=N[i][5]
    for q in range(0,len(p),3): p[q+1]=R(np.interp(p[q],[1022,1040,1060,1075,1090,1105,1120,1140,1160,1175,1188],[11.73,11.5,11.8,12,12.2,12.5,12.8,13.2,13.5,13.9,14.2]))
C['decks']=[d for d in C['decks'] if not(1115<d['x']<1125 and -430<d['z']<-425)]
deck([(1074,11.98,-417),(1090,12.2,-416.8),(1105,12.5,-416.5),(1120,12.8,-416.4),(1140,13.2,-416.4),(1160,13.5,-416.2),(1168,13.7,-416.2)],13.4)
for x in(1092,1119,1141):
    for z in(-421,-412): C['piers']+=[x,z,min(R(smp(_G,x,z)),2.5)-2,12]
# ---------- Stoddart Street comes off the railway bridge at the level of Shieldfield, not above it
sy=lambda z: float(np.interp(z,[-809,-795,-782,-777,-770,-764,-757,-744],[36.35,36.2,35.4,35,34.6,34.4,34.3,34.1]))
for i in(165,1062):
    p=N[i][5]
    for q in range(0,len(p),3): p[q+1]=R(sy(p[q+2]))
p=C['rails'][20]['p']
if abs(p[0]-588.4)<.2 or abs(p[-4]-588.4)<.2:
    for q in range(0,len(p),4): p[q+1]=R(sy(p[q+2]))
deck([(588.2,35.18,-780),(590.2,34.95,-775),(592.6,34.62,-768.6)],9.4)
# ---------- smaller ones: a gap in a road on Gateshead's old goods yard; a road split in two in Jesmond; a step by the Argyle Street bridge; the motorway slips
a_=pts(694);b_=pts(695);gy_=lambda x: float(np.interp(x,[862,960],[39.2,34.4]))
edge(694,791,967,0,5.2,0,[(x,min(y,gy_(x)) if x>862 else y,z) for x,y,z in a_]);edge(695,967,800,0,5.2,0,[(906.5,gy_(906.5),600.5),(916,gy_(916),602.4),(926,gy_(926),607.6)]+[(x,gy_(x) if x<960 else y,z) for x,y,z in b_ if x>932])
jl=[(28.6,49.35,-1767.4),(30.4,49.25,-1758),(31.8,49.1,-1750),(32.9,48.9,-1743)];edge(2093,1930,1931,0,4.8,0,jl);edge(2376,1930,1931,0,4.8,0,jl)
p=N[2378][5]
for q in range(0,len(p),3): p[q+1]=R(smp(_G,p[q],p[q+2],3)) if q else 48.9
edge(264,949,323,0,5.2,0,[(156.2,35.1,-579.6),(157.2,34.4,-573),(158,33.6,-566.8)]);N[262][5][-2]=33.6;N[262][5][-5]=33.4;N[268][5][1]=33.6
N[2052][5][-2]=55.5
# ---------- west-end streets, moved off the houses and on to their own line
def shift(i,f):
    q=pts(i);edge(i,*N[i][:5],[(x+f(x,z)[0],y,z+f(x,z)[1]) for x,y,z in q],9)
shift(1213,lambda x,z:(float(np.interp(z,[-1066.5,-1010,-985,-930,-890,-861.9],[0,3,9,8,3,0])),0))
shift(1200,lambda x,z:(float(np.interp(z,[-1261,-1250,-1200,-1150],[-2.6,-3.2,-2.4,0])),0))
shift(1218,lambda x,z:(0,float(np.interp(x,[-1982,-1965,-1928.8],[-2.5,-4.6,-4.2]))));shift(1273,lambda x,z:(0,float(np.interp(x,[-1928.8,-1900,-1883.2],[-4.2,-2.9,-2.2]))))
for i,e in enumerate(N):                                     # whatever met those roads still meets them
    for n_,s_ in((1171,(-1928.8,-765.3)),(1127,(-1883.2,-760.8)),(1126,(-1982.1,-766.7)),(1113,(-2096.3,-1261.1))):
        if i in(1218,1273,1200): continue
        for side,at in((0,0),(1,-3)):
            if e[side]==n_: OLD.append((pts(i)[:,[0,2]],e[3]));e[5][at],e[5][len(e[5])+at+2 if at else 2]=s_;CHG=True
P_=pts(1252);T_=P_[P_[:,2]>-330]
edge(1565,1584,1585,0,4.8,0,[(-1502.4,73.93,-391.5),(-1499.5,73.6,-378),(-1496,73,-364),(-1494,72.5,-353.6)]);edge(1578,1585,1250,0,4.8,0,[(-1494,72.5,-353.6),(-1495.6,71.6,-342),(-1498.2,70.5,-328),*map(tuple,T_[1:])])
edge(1252,1152,1608,0,4.8,0,[(-1539,74.66,-387.3),(-1531,74.4,-375),(-1521,73.9,-360),(-1513.6,73.2,-349),(-1511.4,72.7,-341),(-1514.5,72.2,-333)])
WEST=[1213,1200,1218,1273,1252,1565,1578]
# ---------- the ground: fine patches where there are walls and banks, the coarse sheet elsewhere
def coarse(x,z):
    a,b=(x-X0)/st,(z-Z0)/st;i,j=int(a),int(b);u,v=a-i,b-j;return float((H[j,i]*(1-u)+H[j,i+1]*u)*(1-v)+(H[j+1,i]*(1-u)+H[j+1,i+1]*u)*v)
def grade(i,half,fade,lo_=None,hi_=None):                     # lay the coarse ground to a road
    P=pts(i);L=LineString(P[:,[0,2]]);t=dist(P);x0,z0,x1,z1=L.buffer(half+fade).bounds
    for j in range(max(0,int((z0-Z0)/st)),min(C['nz'],int((z1-Z0)/st)+2)):
        for q in range(max(0,int((x0-X0)/st)),min(C['nx'],int((x1-X0)/st)+2)):
            x,z=X0+q*st,Z0+j*st;p=Point(x,z);d=L.distance(p)
            if d>half+fade or (lo_ and x<lo_) or (hi_ and x>hi_): continue
            w=min(1,(half+fade-d)/fade);H[j,q]=H[j,q]*(1-w)+(np.interp(L.project(p),t,P[:,1])-.04)*w
for i in(694,695): grade(i,8,14)
grade(2238,6,5,1040,1096)
grade(1062,9,5);grade(1370,9.5,4);grade(1073,9.5,3,None,1073);grade(2093,3,3,None,35);grade(2378,3,3,None,35);grade(262,5,5,150,175);grade(268,6,4);grade(2433,10,4,None,-668)
for j in range(C['nz']):                                       # the railway cutting north of Jesmond station: its floor lies under the rails
    for i in range(C['nx']):
        x,z=X0+i*st,Z0+j*st
        if 39.5<x<64 and z<-1716 and H[j,i]>41.6: H[j,i]=min(H[j,i],float(np.interp(z,[-1810,-1788,-1764,-1740],[43.3,42.9,42.5,41.6])))
patches=[]
def patch(name,x0,z0,x1,z1,s,base,bank=False):
    nx,nz=int((x1-x0)/s)+1,int((z1-z0)/s)+1;h=np.full((nz,nx),-9999.)
    for j in range(nz):
        for i in range(nx):
            x,z=x0+i*s,z0+j*s;v=base(x,z);e=min(x-x0,x0+(nx-1)*s-x,z-z0,z0+(nz-1)*s-z)/8
            if e<1: e=e*e*(3-2*e);v=(coarse(x,z)+.1)*(1-e)+v*e
            h[j,i]=v
    C['cuts'].append({'n':name,'x':x0,'z':z0,'s':s,'ux':1.0,'uz':0.0,'nx':nx,'nz':nz,'g':45.0,'h':np.round(h*10).astype(int).ravel().tolist(),'sn':[]});patches.append((x0,z0,s,h))
def at(x,z):
    for x0,z0,s,h in patches:
        a,b=(x-x0)/s,(z-z0)/s;i,j=int(a),int(b)
        if a>=0 and b>=0 and i<h.shape[1]-1 and j<h.shape[0]-1:
            u,v=a-i,b-j;q=h[j:j+2,i:i+2];return float((q[0,0]*(1-u)+q[0,1]*u)*(1-v)+(q[1,0]*(1-u)+q[1,1]*u)*v)
    return None
# City Road: which side of a wall a spot is on decides which road it belongs to
W1=[(97,-361.6),(105,-359.9),(120,-354),(140,-346.9),(160,-340),(180,-333.2),(190,-329.6),(197,-328.4),(205,-329),(215,-332.2),(230,-338.4),(245,-347.6),(256,-355.6),(264,-361.4),(270,-365.6)]
W2=[(316,-376.4),(322,-379.2),(332,-384.2),(345,-390.4),(357,-396),(370,-402),(382,-407.2),(392,-411.8)]
W3=[(188,-353),(180.6,-359.6)]
Wl=[LineString(W1),LineString(W2)]
def sideof(l,x,z):
    p=Point(x,z);t=l.project(p);a,b=l.interpolate(max(0,t-.4)),l.interpolate(min(l.length,t+.4));return (b.x-a.x)*(z-a.y)-(b.y-a.y)*(x-a.x),l.distance(p),t     # negative: north, the high side
RD=[(i,LineString(pts(i)[:,[0,2]]),dist(pts(i)),pts(i)[:,1],N[i][3]) for i in CITY]
HI={359,337,324};LOW={369,1336,370,373,384,k};LCR={338,1110,1056,368}
def citybase(x,z,walls=True):
    p=Point(x,z);s1,d1,t1=sideof(Wl[0],x,z);s2,d2,t2=sideof(Wl[1],x,z);ban=set()
    if d1<16 and .1<t1<Wl[0].length-.1: ban|=LOW if (s1<0 and d1>2.1) else HI
    if d2<16 and .1<t2<Wl[1].length-.1: ban|=LCR if (s2<0 and d2>2.1) else HI
    v=smp(_G,x,z,3)
    if not walls: ban=set();d1=d2=99
    if d1<9 and .1<t1<Wl[0].length-.1 or d2<9 and .1<t2<Wl[1].length-.1: v=None
    B=[]
    for i,L,t,y,w in RD:
        if i in ban: continue
        d=L.distance(p)-w/2
        if d<11 or v is None and d<20: B.append((max(0,d),float(np.interp(L.project(p),t,y))-.04))
    if not B: return smp(_G,x,z,3)
    B.sort();d0=B[0][0];w=np.array([1/(.15+b[0]-d0+b[0]*.2)**2 for b in B]);y=float((w*np.array([b[1] for b in B])).sum()/w.sum())
    if v is None: return y
    f=min(1,max(0,(d0-2.6)/6));f=f*f*(3-2*f);return y*(1-f)+v*f
KH=Polygon([(237,-356.7),(270.5,-381),(242,-418.5),(208.5,-394.2)]).buffer(1)
def city(x,z): 
    v=citybase(x,z);p=Point(x,z)
    for l in Wl:                                             # a wall dies away into its bank
        t=l.project(p);f=min(t,l.length-t)/11
        if l.distance(p)<16 and f<1: f=max(0,f);v=v*f+citybase(x,z,False)*(1-f)
    d=KH.distance(Point(x,z))
    if d<15 and v>22.55: f=min(1,max(0,(d-6.5)/8.5));v=22.55*(1-f)+v*f
    return v
patch('city',80,-452,448,-288,1.6,city)
SJ=LineString([(x,z) for x,y,z in sj[:-1]]+[(1133.6,1099)]);sy_=np.array(sj);stt=dist(sy_);trk=[LineString([(t[1][i],t[1][i+2]) for i in range(0,len(t[1]),3)]) for t in C['tracks']]
W38=LineString(pts(2238)[:,[0,2]]);w38=dist(pts(2238))
def james(x,z):
    p=Point(x,z);v=smp(_G,x,z,2);c_=coarse(x,z);v=min(v,c_+.05) if any(t.distance(p)<9 for t in trk) else v;d=SJ.distance(p);t=SJ.project(p);o=v
    y=float(np.interp(t,stt,sy_[:,1]))-.05
    side=(1.15 if t<SJ.length-1 else 2.6)
    v=max(v,y-max(0,d-(5 if t<SJ.length-1 else 1.2))/1.5*side) if d<16 else v
    if d<4.6 and t<SJ.length-1: v=y
    d=W38.distance(p)
    if d<4.4 and x>1040: v=float(np.interp(W38.project(p),w38,pts(2238)[:,1]))-.05
    m=min(t_.distance(p) for t_ in trk)
    return min(v,36.2) if m<4.9 else min(v,36.2+(m-4.9)*2.6) if m<8 else v
patch('stj',1086,1046,1214,1206,1.5,james)
for x0,z0,s,h in patches:
    n=0
    for j in range(C['nz']):
        for i in range(C['nx']):
            x,z=X0+i*st,Z0+j*st;a,b=int(np.floor((x-x0-st)/s)),int(np.ceil((x-x0+st)/s));c,d=int(np.floor((z-z0-st)/s)),int(np.ceil((z-z0+st)/s))
            if a>=0 and c>=0 and b<h.shape[1] and d<h.shape[0]: H[j,i]=min(H[j,i],h[c:d+1,a:b+1].min()-.6);n+=1
    print('patch',h.shape,'coarse lowered',n)
f=next(f for f in C['cuts'] if f['n']=='jes')                  # close the ragged seam along that patch's north edge
for i in range(f['nx']):
    x=f['x']+i*f['s']
    if 0<x<72:
        c_=[f['h'][j*f['nx']+i] for j in range(6)];g_=next((v for v in c_ if v>-900),None)
        if g_ is not None:
            for j in range(4):
                if c_[j]<-900: f['h'][j*f['nx']+i]=g_
            if x<38.5: 
                for j in range(6): f['h'][j*f['nx']+i]=max(f['h'][j*f['nx']+i],490)
for j in range(C['nz']):
    z=Z0+j*st
    if -1775<z<-1755: i=round((35.4-X0)/st);H[j,i]=max(H[j,i],49.3)
CV=np.zeros(H.shape,bool);LO=np.full(H.shape,1e9)
for f in C['cuts']:                                            # nowhere may the coarse sheet show through a fine one
    h=np.array(f['h'],float).reshape(f['nz'],f['nx'])/10;s=f['s']
    if f['ux']!=1: continue
    for j in range(max(0,int((f['z']-Z0)/st)),min(C['nz'],int((f['z']+f['nz']*s-Z0)/st)+1)):
        for i in range(max(0,int((f['x']-X0)/st)),min(C['nx'],int((f['x']+f['nx']*s-X0)/st)+1)):
            x,z=X0+i*st,Z0+j*st;a,b=int(np.floor((x-f['x']-st)/s)),int(np.ceil((x-f['x']+st)/s));c,d=int(np.floor((z-f['z']-st)/s)),int(np.ceil((z-f['z']+st)/s))
            if a>=0 and c>=0 and b<f['nx'] and d<f['nz']:
                q=h[c:d+1,a:b+1]
                if q.min()>-50: CV[j,i]=True;LO[j,i]=min(LO[j,i],q.min())
                if q.min()>-50 and H[j,i]>q.min()-1: H[j,i]=q.min()-1.4;HL=globals().get('HL',0)+1
IN=cv2.erode(CV.astype(np.uint8),np.ones((3,3)))>0;H=np.where(IN,np.minimum(H,LO-3.2),H)     # well inside a patch, deep enough that the smoothed sheet cannot swell through
print('coarse kept under',globals().get('HL',0))
C['h']=(H*10).round().astype(int).ravel().tolist()
for w_ in C['jcx']['walls']:                                   # the strip behind each wall sits just proud of the ground it covers
    for i in range(2,len(w_[1]),6): w_[1][i]=R(w_[1][i]+.05)
    if len(w_)>5 and w_[5]: w_[5]=[R(v+.05) for v in w_[5]]
for l,op in zip(Wl,(None,None)):
    n=int(l.length/2.5)+1;o=[];oh=[]
    for t in np.linspace(.3,l.length-.3,n):
        q=l.interpolate(t);a,b=l.interpolate(max(0,t-1)),l.interpolate(min(l.length,t+1));d=np.array([b.x-a.x,b.y-a.y]);d/=np.hypot(*d);nv=np.array([d[1],-d[0]])
        g=lambda k: at(q.x+nv[0]*k,q.y+nv[1]*k)
        lo_=g(-1.2);hi_=max(g(3.9),g(3),lo_+.05)+.07;o+=[R(q.x),R(q.y),R(hi_),R(lo_),R(nv[0]),R(nv[1])];oh.append(R(max(g(5),g(4),g(5.8))+.08))
    C['jcx']['walls'].append([0,o,op,21,1,oh]);print('wall',round(l.length),'max',max(o[2::6][i]-o[3::6][i] for i in range(n)))
# ---------- drop the dead pieces, keep the numbers of the rest in step
keep=[i for i in range(len(N)) if i not in DROP];mp={i:n for n,i in enumerate(keep)};C['net']=[N[i] for i in keep];C['bo']=[mp[i] for i in C['bo']]
# ---------- paint
G=cv2.imread('site/ground.png').astype(float);kx=G.shape[1]/(X1-X0);kz=G.shape[0]/(Z1-Z0);qq=lambda L:np.int32([[(x-X0)*kx*16,(z-Z0)*kz*16] for x,z in L])
def mask(fn):
    m=np.zeros(G.shape[:2],np.uint8);fn(m);return cv2.GaussianBlur(m,(0,0),1.1)/255.
def strokes(LS,ex):
    def f(m):
        for l,w in LS: cv2.polylines(m,[qq(l)],False,255,int(round((w+ex)*kx)),cv2.LINE_AA,4)
    return f
CL=Polygon([(84,-378),(100,-374),(150,-356),(196,-341.5),(212,-344),(236,-354.5),(268,-373),(300,-388),(340,-405),(372,-418),(372,-396),(345,-383),(318,-364),(300,-346),(291,-318),(283,-297),(262,-287),(240,-302),(212,-312),(170,-324),(130,-338),(84,-356)])
def wipe(m): strokes(OLD,3)(m);cv2.fillPoly(m,[qq(CL.exterior.coords)],255,cv2.LINE_AA,4)
w=mask(wipe)[...,None];rdonly=(G[...,2:3]>G[...,0:1])|(np.abs(G).sum(2,keepdims=True)<1);G=G*(1-w)
low=[((-677,1210.4),)]
B=unary=None
from shapely.ops import unary_union
zone=unary_union([LineString(l).buffer(w_/2+5) for l,w_ in OLD]+[CL.buffer(4)]);L2=[]
under={U}
for i,e in enumerate(C['net']):
    l=np.array(e[5]).reshape(-1,3)[:,[0,2]]
    if len(l)>1 and LineString(l).intersects(zone): L2.append((l,e[3] if e[4]!=1 else e[3]))
def ped(L): return strokes([(l,w_) for l,w_ in L],4.6)
near_=[(np.array(C['net'][mp[i]][5]).reshape(-1,3)[:,[0,2]],C['net'][mp[i]][3]) for i in [q for q in CITY if q not in(318,341)]+WEST+[2464,694,695]]
w=mask(ped(near_))[...,None]*(np.abs(G).sum(2,keepdims=True)<60);G=G*(1-w)+np.array([255,0,0.])*w
w=mask(strokes(L2,.5))[...,None];G=G*(1-w)+np.array([0,0,255.])*w
cv2.imwrite('site/ground.png',G.clip(0,255).round().astype(np.uint8));print('repainted',len(L2),'roads')
for f_,c_ in(('site/ground2.png',(0,0,0)),('site/ground3.png',(0,0,255))):
    T=cv2.imread(f_);cv2.fillPoly(T,[np.int32([[(x-X0)*T.shape[1]/(X1-X0)*16,(z-Z0)*T.shape[0]/(Z1-Z0)*16] for x,z in LineString([(1146,1062),(1141,1080),(1135,1096)]).buffer(13 if f_[-5]=='2' else 7).exterior.coords])],c_,cv2.LINE_AA,4);cv2.imwrite(f_,T)
C['zeb']=[v for i in range(0,len(C['zeb']),6) if not(abs(C['zeb'][i]-211.5)<.1 and abs(C['zeb'][i+2]+321.6)<.1) for v in C['zeb'][i:i+6]]
# ---------- trees, cars and people off the new roads and on to the new ground
RB=unary_union([LineString(l).buffer(w_/2+1.4) for l,w_ in near_]+[LineString(pts_).buffer(3.6) for pts_ in(SJ.coords,)]+[LineString(np.array(l[2]).reshape(-1,4)[:,[0,2]]).buffer(l[0]/2) for l in C['lanes'][-5:]]+[l.buffer(2) for l in Wl])
from shapely.prepared import prep
RP=prep(RB)
for key,n,ix,iz,iy in(('trees',4,0,1,2),('trees0',4,0,1,2),('parked',4,0,2,1),('folk',3,0,2,1)):
    A=C[key];o=[];c_=0
    for i in range(0,len(A),n):
        t=A[i:i+n]
        if key!='folk' and RP.covers(Point(t[ix],t[iz])) and (key!='parked' or not any(LineString(l).buffer(w_/2+1.2).covers(Point(t[ix],t[iz])) and w_<5.6 and False for l,w_ in near_)): c_+=1;continue
        y=at(t[ix],t[iz])
        if y is not None: t[iy]=R(y)
        o+=t
    C[key]=o;print(key,'moved off',c_)
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
