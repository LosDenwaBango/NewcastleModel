"""The better terraces, each fitted to the height survey: buff brick and white glazed brick with stone bays in Jesmond, Georgian brick over painted basements nearer town, stucco at Leazes Crescent. Also Jesmond Old Cemetery's walls, paths, trees and rows of stones. Drawn by terr.js."""
import json,cv2,numpy as np
from shapely.geometry import Point,Polygon,LineString,MultiPolygon
from shapely.strtree import STRtree
from shapely.prepared import prep
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext']
_m=json.load(open('/home/claude/city3/meta.json'));_G=np.load('/home/claude/city3/G.npy',mmap_mode='r');_S=np.load('/home/claude/city3/S.npy',mmap_mode='r')
def px(x,z): return int(round(x/.4284906+_m['CX'])),int(round(z/.4284906+_m['CY']))
def smp(A,x,z,r=1): i,j=px(x,z);return float(np.nanmedian(A[max(0,j-r):j+r+1,i-r:i+r+1]))
def one(x,z): i,j=px(x,z);return float(_S[min(max(j,0),_S.shape[0]-1),min(max(i,0),_S.shape[1]-1)])
R=lambda v,n=2:round(float(v),n)
# name, style, house width, frontage from left to right as you stand facing it
ROWS=[
('Osborne Road',0,8.6,[(136.5,-1804.5),(129.5,-1794),(123.3,-1780),(118.3,-1766.5),(113.3,-1751.5),(110,-1736.5),(108.8,-1721.5),(109,-1709),(112,-1696.5),(114.5,-1684),(117.5,-1671.5)]),
('Osborne Road corner',0,8.6,[(119,-1671.5),(147.5,-1688)]),
('Jesmond Road',5,8.4,[(152,-1691),(185.8,-1709)]),
('Osborne Terrace',1,11.2,[(115.8,-1616.5),(130.3,-1565),(157,-1470.5)]),
('Portland Terrace',2,8.2,[(239,-1488.7),(204.5,-1555),(163,-1634)]),
('Benton Terrace',3,6.6,[(223,-1568.7),(259.5,-1499.5)]),
('Benton Terrace end',3,6.6,[(259.5,-1499.5),(274.5,-1508.7)]),
('Hutton Terrace',3,6.2,[(261.5,-1579.5),(297,-1572.5)]),
('Hutton Terrace east',3,6.2,[(304.5,-1568.7),(322.5,-1565)]),
('Hutton Terrace south',3,6.2,[(299,-1555.5),(255.7,-1563)]),
('Percy Terrace',3,6.6,[(280.7,-1512.5),(302,-1523.7),(315.7,-1536),(322,-1549.5)]),
('Eslington Road west',2,8.4,[(-51,-1734),(-47.4,-1706)]),
('Eslington Road',2,8.4,[(-47.4,-1706),(-26.4,-1705.6),(-8.4,-1709),(7.6,-1716),(19.2,-1723.4)]),
('Eslington Road east',2,8.4,[(19.2,-1723.4),(14,-1744)]),
('Eslington Terrace',4,7.2,[(14,-1749.6),(9.2,-1807)]),
('Windsor Terrace',6,8,[(-206.3,-1514.3),(-330,-1529)]),
('Jesmond Road West, south',6,8.2,[(-212,-1443),(-303,-1391)]),
('Jesmond Road West, north',6,8.2,[(-300.6,-1421.4),(-228.6,-1465.7)]),
('Jesmond Road West, east',6,8.2,[(-160,-1475.7),(-196.3,-1454.3)]),
('Victoria Square',6,7.6,[(-79.7,-1401.4),(-130.6,-1490.9)]),
('St Thomas Crescent',7,7,[(-680,-1027),(-693.8,-1011.7),(-712.8,-1001.4),(-733.4,-997.6),(-754,-1000.3),(-773,-1008.3),(-790.3,-1019.7)]),
('St Thomas Square west',7,7,[(-775.5,-1086),(-791.4,-1037.6)]),
('St Thomas Square',7,7,[(-760,-1027),(-738.6,-1072)]),
('St Thomas Square east',7,7,[(-723,-1055),(-743,-1018.6)]),
('St Thomas Crescent north',7,7,[(-743,-1017),(-719.6,-1019.7),(-693.8,-1039)]),
('Leazes Crescent north',8,7.2,[(-804,-1023.8),(-829,-984)]),
('Leazes Crescent',8,7.2,[(-837,-979),(-868,-952)]),
('Leazes Crescent west',8,7.2,[(-868,-951),(-854,-920)]),
('Brandling Park north',7,7.4,[(-320.5,-1790.7),(-321,-1751.8)]),
('Brandling Park',7,7.4,[(-331.7,-1737.3),(-332.2,-1682.3)]),
('Ravensworth Terrace west',7,7,[(-1431.7,-368.4),(-1400.3,-359.4)]),
('Ravensworth Terrace',7,7,[(-1393.6,-359.4),(-1337.4,-344.9)]),
('Ravensworth Terrace east',7,7,[(-1332.3,-343.7),(-1240.4,-319.3)]),
('Winchester Terrace',7,7,[(-1451,-281),(-1440.5,-343)])]
ROWS+=[(a,b,c,[tuple(q) for q in d]) for a,b,c,d in json.load(open('heaton.json'))]     # traced by heaton.py
ROWS+=[(a,b,c,[tuple(q) for q in d]) for a,b,c,d in json.load(open('arthur_rows.json'))]     # traced by arthur_trace.py
ROWS+=[(a,b,c,[tuple(q) for q in d]) for a,b,c,d in json.load(open('gateshead_rows.json'))]     # traced by area_trace.py
ROWS+=[('Walker Terrace',13,13.4,[(99.5,765.5),(9,808)]),('Regent Terrace',12,7.4,[(57.5,862),(192.5,797.5)])]
LONG={'Jesmond Road West, south':1,'Ravensworth Terrace east':1,'Winchester Terrace':0}     # rows that ran off my survey picture: follow the roof to its end
def along(P,n):
    P=np.array(P,float);t=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];T=np.linspace(0,t[-1],n+1);return np.c_[np.interp(T,t,P[:,0]),np.interp(T,t,P[:,1])],t[-1]
def normals(Q):
    d=np.diff(Q,axis=0);d/=np.hypot(d[:,0],d[:,1])[:,None];v=np.vstack([d[:1],d[:-1]+d[1:],d[-1:]]);v/=np.hypot(v[:,0],v[:,1])[:,None];return np.c_[-v[:,1],v[:,0]]
def fit(P):
    """slide each corner in or out until the wall sits on the step in the survey"""
    P=np.array(P,float)
    for _ in range(2):
        N=normals(P);out=P.copy()
        for i in range(len(P)):
            best=(-1e9,0)
            for o in np.arange(-4,4.1,.5):
                s=[]
                for j in(i-1,i+1):
                    if 0<=j<len(P):
                        for f in(.06,.2,.35,.5):
                            q=P[i]+(P[j]-P[i])*f+N[i]*o;s.append(np.clip(one(*(q-N[i]*1.1))-one(*(q+N[i]*1.1)),-3,9))
                v=np.mean(s)-abs(o)*.06
                if v>best[0]: best=(v,o)
            out[i]=P[i]+N[i]*best[1]
        P=out
    return P
OUT=[];BAND=[];OFF=[]
for name,st,w,P in ROWS:
    P=fit(P)
    if name in LONG:
        e=LONG[name];p,q=(P[-1],P[-2]) if e else (P[0],P[1]);u=(p-q)/np.hypot(*(p-q));nn=normals(P)[0];ref=np.median([one(*(p-u*k-nn*3)) for k in range(2,14)]);t=0;bad=0
        while t<110 and bad<4:
            t+=1;h=np.median([one(*(p+u*t-nn*d)) for d in(2,3,4)]);bad=bad+1 if h<ref-2.6 or h>ref+4 else 0
        t-=bad;P=np.vstack([P,p+u*t]) if e else np.vstack([p+u*t,P]);P=np.array([P[0],P[-1]]);print('  followed',name,t,'m')
    _,L=along(P,1);n=max(2,round(L/w));Q,_=along(P,n);N=normals(Q);prof=np.arange(.4,16,.5);U=[];rows=[]
    for i in range(n):
        s=[[one(*((Q[i]*(1-f)+Q[i+1]*f)-(N[i]*(1-f)+N[i+1]*f)*d)) for d in prof] for f in(.2,.35,.5,.65,.8)];rows.append(np.median(s,axis=0))
    pr=np.median(rows,axis=0);k=int(np.argmax(pr[4:15]))+4;rd=prof[k];D=float(np.clip(2*rd,7.6,12.5));E=[];K=[];g=[]
    for i in range(n):
        m=(Q[i]+Q[i+1])/2;nn=N[i]+N[i+1];nn/=np.hypot(*nn);g.append(min(smp(_G,*(m+nn*2.5),3),smp(_G,*(m+nn*4.5),3)));E.append(np.percentile([one(*(Q[i]*(1-f)+Q[i+1]*f-nn*d)) for f in(.2,.35,.5,.65,.8) for d in(.6,1.1)],55));K.append(np.percentile(rows[i][max(0,k-2):k+3],70))
    md=lambda a:[float(np.median(a[max(0,i-1):i+2])) for i in range(n)]
    E,K,g=md(E),md(K),md(g)
    for i in range(n):
        e=E[i]-.35;r=max(K[i],e+1.6);r=min(r,e+D*.42);a,b=Q[i],Q[i+1];a2,b2=a-N[i]*D,b-N[i+1]*D
        # the back offshoot, if the survey shows one
        side=i%2;c=(a2*(.72 if side==0 else .28)+b2*(.28 if side==0 else .72));nn=N[i]+N[i+1];nn/=np.hypot(*nn);l=0;hs=[]
        for d in np.arange(.8,9,.8):
            h=one(*(c-nn*d))
            if h<g[i]+2.6: break
            l=d;hs.append(h)
        o=[R(l),R(min(np.median(hs),e))] if l>1.5 else [0,0]
        U.append([R(v) for v in(*a,*b,*b2,*a2,g[i]-.02,e,r,*o)])
    OUT.append({'n':name,'s':st,'u':U});band=Polygon([*map(tuple,Q),*[tuple(q) for q in(Q-N*D)[::-1]]]).buffer(0);BAND.append(band)
    off=band.union(Polygon([*map(tuple,Q-N*(D-.5)),*[tuple(q) for q in(Q-N*(D+7))[::-1]]]).buffer(0));OFF.append(off)
    print('%-26s %2d houses  deep %.1f  ground %.1f  eaves %.1f  ridge %.1f'%(name,n,D,np.median(g),np.median([u[9] for u in U]),np.median([u[10] for u in U])))
# take away what stood there: whole blocks that are mostly this row, the overlapping part of any others
from shapely.ops import unary_union
band=unary_union(BAND);full=unary_union(OFF);hid=cut=0;gone=[]
for i,b in enumerate(C['b']):
    if b[3]<0: continue
    p=Polygon(np.array(b[4],float).reshape(-1,2))
    if not p.is_valid: p=p.buffer(0)
    if not p.intersects(full): continue
    a=p.intersection(band).area/max(p.area,1);f=p.intersection(full).area/max(p.area,1)
    if a>.3 or f>.62: b[3]=-1;hid+=1;gone.append(p)
    elif a>.02:
        q=p.difference(band.buffer(.3));q=max(q.geoms,key=lambda g:g.area) if isinstance(q,MultiPolygon) else q
        gone.append(p.intersection(band))
        if q.area<18: b[3]=-1;hid+=1
        else: nr=[[R(x,1),R(z,1)] for x,z in list(q.simplify(.4).exterior.coords)[:-1]];b[4]=nr if isinstance(b[4][0],list) else [v for t in nr for v in t];b[2]=0;b[3]=int(q.area);cut+=1
print('old blocks hidden',hid,'trimmed',cut)
GZ=prep(unary_union(gone).buffer(1.2));C['eave']=[e for e in C['eave'] if not GZ.contains(Point((e[0]+e[2])/2,(e[1]+e[3])/2))]
C['terr']=OUT
for i,b in enumerate(C['b']):                                   # whatever is left among the Heaton streets is brick too, not sheds
    if b[3]<0: continue
    x,z=np.array(b[4],float).reshape(-1,2).mean(0)
    if (445<x<905 and -1745<z<-1385 and not(655<x<800 and z<-1690) and b[1]-b[0]<14) or 760<x and -1560<z<-1085 and not(905<x<1040 and -1235<z<-1130) and not(880<x<915 and -1195<z<-1160): C['kd'][str(i)]=[1,2,1,82][i%4]
# ---------- Jesmond Old Cemetery
W=[(268.6,-1727.6),(300,-1744.6),(340,-1767),(378.6,-1788.4)],[(406.5,-1801.5),(418,-1808.6)],[(536,-1808.6),(505,-1742.6),(486.5,-1705.5),(483.4,-1698.6)],[(478,-1685.6),(470,-1667.5),(452.8,-1637),(440.6,-1622),(410.9,-1603),(356.7,-1567.3),(312,-1648),(268.6,-1727.6)]
GR=Polygon([(268.6,-1727.6),(390,-1794),(418,-1808.6),(536,-1808.6),(505,-1742.6),(480,-1692),(470,-1667.5),(452.8,-1637),(440.6,-1622),(410.9,-1603),(356.7,-1567.3)]);IN=GR.buffer(-3.5)
def wall(P):
    Q,L=along(P,max(1,round(LineString(P).length/3.5)));return [[R(x),R(z),R(smp(_G,x,z,2))] for x,z in Q]
paths=[[(394.5,-1783),(402,-1765),(415,-1745),(425,-1722),(437,-1708),(455,-1698),(478.5,-1691)],[(402,-1765),(372,-1752),(340,-1742),(312,-1722),(306,-1700),(330,-1655),(356,-1604),(372,-1588)],[(425,-1722),(396,-1700),(384,-1662),(392,-1625),(410,-1612)],[(330,-1655),(384,-1662),(430,-1655),(455,-1660)]]
PB=unary_union([LineString(p).buffer(2) for p in paths]);LODGE=Polygon([(372,-1782),(404,-1806),(414,-1790),(384,-1766)]).union(Point(469,-1708).buffer(8)).union(Point(480,-1692).buffer(9))
GATE=Polygon([(366,-1786),(398,-1808),(420,-1800),(384,-1768)]);rng=np.random.default_rng(7);keep=[];n=0;tr=C['trees'];o=[]
for i in range(0,len(tr),4):
    p=Point(tr[i],tr[i+1])
    if GR.contains(p):
        rim=GR.exterior.distance(p)
        if LODGE.contains(p) or PB.contains(p) or rim<2 or rng.random()>(.42 if rim<16 else .24): n+=1;continue
        keep.append(p)
    o+=tr[i:i+4]
o=[v_ for i in range(0,len(o),4) if not GATE.contains(Point(o[i],o[i+1])) for v_ in o[i:i+4]];C['trees']=o;C['trees0']=[v_ for i in range(0,len(C['trees0']),4) if not GATE.contains(Point(C['trees0'][i],C['trees0'][i+1])) for v_ in C['trees0'][i:i+4]];print('cemetery trees kept',len(keep),'taken out',n)
TB=unary_union([p.buffer(1.4) for p in keep]) if keep else Point(0,0);OPEN=Polygon([(392,-1640),(420,-1662),(462,-1668),(438,-1622),(408,-1606)])
free=prep(IN.difference(PB).difference(LODGE).difference(TB));d=np.array([.875,-.484]);v=np.array([.484,.875]);O=np.array([400.,-1690.]);ST=[]
for a in np.arange(-160,160,3.1):                              # rows of stones, with gaps, leaning rows and the odd grand one
    for b in np.arange(-150,170,1.75):
        q=O+d*(b+rng.normal(0,.16))+v*(a+.8*np.sin(b*.05+a)+rng.normal(0,.14))
        if not free.contains(Point(*q)): continue
        dens=.5+.42*np.sin(q[0]*.043+1.3)*np.sin(q[1]*.051)
        if OPEN.contains(Point(*q)): dens*=.12
        if rng.random()>dens*.62: continue
        k=rng.random();kind=0 if k<.66 else 1 if k<.82 else 2 if k<.9 else 3 if k<.97 else 4
        ST.append([R(q[0]),R(q[1]),R(smp(_G,*q,1)),kind,R(rng.uniform(.75,1.3)),R(rng.normal(0,.13))])
C['cem']={'w':[wall(p) for p in W],'s':ST,'gate':[392.6,-1786.7],'south':[480.7,-1692.1]};print('stones',len(ST))
for i in(6575,6576,6586,6630):
    C['b'][i][3]=-1;p=Polygon(np.array(C['b'][i][4],float).reshape(-1,2)).buffer(1.5);C['eave']=[e for e in C['eave'] if not p.contains(Point((e[0]+e[2])/2,(e[1]+e[3])/2))]
fo=C['folk'];C['folk']=[v_ for i in range(0,len(fo),3) if not GR.contains(Point(fo[i],fo[i+2])) or PB.contains(Point(fo[i],fo[i+2])) for v_ in fo[i:i+3]]
# ---------- paint and tidy
G=cv2.imread('site/ground.png');k=G.shape[1]/(X1-X0);qq=lambda T,l:np.int32([[(x-X0)*T.shape[1]/(X1-X0)*16,(z-Z0)*T.shape[0]/(Z1-Z0)*16] for x,z in l])
for i,p in enumerate(paths): cv2.polylines(G,[qq(G,p)],False,(255,0,0),max(2,int(round((4.4 if i==0 else 2.6)*k))),cv2.LINE_AA,4)
cv2.fillPoly(G,[qq(G,[(383,-1794),(402,-1806),(400,-1800),(386,-1791)])],(255,0,0),cv2.LINE_AA,4);cv2.imwrite('site/ground.png',G)
BP=prep(band.buffer(1.6))
for key,m,ix,iz in(('trees',4,0,1),('trees0',4,0,1),('parked',4,0,2),('folk',3,0,2)):
    A=C[key];C[key]=[v_ for i in range(0,len(A),m) if not BP.contains(Point(A[i+ix],A[i+iz])) for v_ in A[i:i+m]]
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
