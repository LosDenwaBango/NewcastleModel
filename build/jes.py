"""The Jesmond Road interchange as it is: northbound on the top deck, southbound underneath, one flyover, and a footpath between the decks."""
import json,numpy as np,cv2
from shapely.geometry import LineString,Polygon,Point
from shapely.prepared import prep
C=json.load(open('site/city.json'));N=C['net'];S0=.4284906;m=json.load(open('/home/claude/city3/meta.json'));G=np.load('/home/claude/city3/G.npy',mmap_mode='r');SF_=np.load('/home/claude/city3/S.npy',mmap_mode='r')
X0,Z0,X1,Z1=C['ext'];st=C['st'];H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10;H0=H.copy();r2=lambda v:round(float(v),2)
def gs(x,z,r=1):
    i,j=int(round(x/S0+m['CX'])),int(round(z/S0+m['CY']));return float(np.nanmean(G[j-r:j+r+1,i-r:i+r+1]))
def rs(x,z,r=3):                                            # the surface itself, so a bridge counts as road
    i,j=int(round(x/S0+m['CX'])),int(round(z/S0+m['CY']));return float(np.nanmedian(SF_[j-r:j+r+1,i-r:i+r+1]))
def coarse(x,z):
    a=(x-X0)/st;b=(z-Z0)/st;i,j=int(a),int(b);u,v=a-i,b-j;return (H0[j,i]*(1-u)+H0[j,i+1]*u)*(1-v)+(H0[j+1,i]*(1-u)+H0[j+1,i+1]*u)*v
pts=lambda i:np.array(N[i][5]).reshape(-1,3)
flat=lambda P:[r2(v) for p in P for v in p]
for i,e in((2045,[998,1890]),(877,[1022,998]),(878,[999,1024]),(900,[1023,1024]),(2071,[1901,1023]),(2069,[1904,1898]),(2068,[1903,1901]),(2059,[1892,1893]),(2060,[1894,1895]),(2061,[1896,1892])): assert N[i][:2]==e,(i,N[i][:2])
def node(): C['nn']+=1;return C['nn']-1
from scipy.ndimage import gaussian_filter1d as gf
def even(P,d=4.,sg=3.):
    P=np.array(P,float);l=np.r_[0,np.cumsum(np.hypot(np.diff(P[:,0]),np.diff(P[:,2])))];n=max(3,int(l[-1]/d)+1);t=np.linspace(0,l[-1],n);Q=np.c_[[np.interp(t,l,P[:,k]) for k in range(3)]].T
    q=gf(Q,sg,axis=0,mode='nearest');w=np.minimum(1,np.minimum(np.arange(n),np.arange(n)[::-1])/6)[:,None];return Q*(1-w)+q*w
N[2045][5]=flat(even(pts(2045)))
nb=pts(2045);L=np.r_[0,np.cumsum(np.hypot(np.diff(nb[:,0]),np.diff(nb[:,2])))]
def at(t,o,y=None):                                      # a point t metres up the northbound deck and o metres to its right
    q=lambda t:np.array([np.interp(t,L,nb[:,0]),np.interp(t,L,nb[:,2])]);p=q(t);d=q(min(L[-1],t+4))-q(max(0,t-4));d/=np.hypot(*d);n=np.array([-d[1],d[0]]);n=n if n[0]>0 else -n;v=p+n*o;return [v[0],float(np.interp(t,L,nb[:,1])) if y is None else y,v[1]]
from scipy.ndimage import gaussian_filter1d as gf
def smooth(P,d=4.,s=1.6):
    P=np.array(P,float);l=np.r_[0,np.cumsum(np.hypot(np.diff(P[:,0]),np.diff(P[:,2])))];n=max(2,int(l[-1]/d)+1);t=np.linspace(0,l[-1],n);Q=np.c_[[np.interp(t,l,P[:,k]) for k in range(3)]].T
    q=gf(Q,s,axis=0,mode='nearest');w=np.minimum(1,np.minimum(np.arange(n),np.arange(n)[::-1])/3)[:,None];return Q*(1-w)+q*w
T_=[0,15,30,50,70,90,110,130,150,160,170,185,200,215,230,250,280,300,320,340,360,372];Y_=[46.3,46,45.6,45.2,44.8,44.4,44,43.8,43.9,44.1,44.4,45.8,46.9,47.6,48.2,48.9,49.5,49.9,50.4,50.8,51.2,51.4]
sy=lambda t:float(np.interp(t,T_,Y_));so=lambda t:float(np.interp(t,[0,100,130,190,215,300,372],[0,0,3.2,4.4,3.6,3,3]))
# southbound: in from the park and the west, under the deck, and out to meet the old lower road beyond Sandyford Road
J,K,E_=node(),node(),node()
jp=at(L[-1]-6,3,51.4);sp=at(206,so(206),sy(206))
a=pts(2060);N[2060][1]=J;N[2060][5]=flat(np.vstack([a,smooth([a[-1],[-340,51.7,-1645],jp],3)[1:]]))
w=pts(2061);W=w[w[:,0]<-462].tolist()+[[-449,57,-1676.6],[-438,58,-1674.8],[-427,57.8,-1672.4],[-416,57,-1669.6],[-404,56,-1665.6],[-393,55,-1661],[-383,54.2,-1656.6],[-372,53.4,-1651.8],[-360,52.6,-1646.4],[-348,51.9,-1641.2],jp];N[2061][1]=J;N[2061][5]=flat(smooth(W,4,1.2))
N[2058]=[J,K,1,7.2,1,flat(smooth([jp]+[at(t,so(t),sy(t)) for t in range(350,210,-8)]+[sp]))]
old=pts(878);keep=old[old[:,2]>-1296];u8=pts(877)
low=[[x,float(np.interp(z,[-1411,-1380,-1360,-1340,-1310,-1296],[46.3,46,45.3,44.7,43.9,43.5])),z] for x,_,z in u8[::-1] if -1405<z<-1322]
low.append([11.5,43.8,-1309])
sb=[sp]+[at(t,so(t),sy(t)) for t in range(198,2,-8)]+low;N[878]=[K,1024,1,7.2,1,flat(np.vstack([smooth(sb),keep]))]
# its slip down to Jesmond Road
s_=[sp,at(196,6,46.6),at(186,8.6,45.9),at(176,11.6,45.1),at(166,14.4,44.6),at(156,17,44.3),at(146,19.2,44),at(134,21.4,43.5),at(122,23.6,43)];c=pts(2069)
N[2066]=[K,1904,1,5.4,1,flat(smooth(s_+[c[0].tolist()]))]
# northbound's slip: off the deck, down between the roads, under the flyover and up to Jesmond Road
q_=[pts(877)[0].tolist(),[8,50.1,-1324],[3.5,50.2,-1341],[-2.5,49.9,-1359],[-10,49.2,-1377],[-18,48.1,-1395],[-26,46.9,-1411],at(10,11,46.1),at(20,10.8,45.6),at(30,11,45),at(40,11.4,44.2),at(50,11.6,43.4),at(60,12.2,42.8),at(70,14,42.3),at(80,17.6,42),at(90,22,41.9),at(98,27,42),[-81.5,42.2,-1503],[-78,42.4,-1516.5],[-69,42.7,-1527],[-55.5,43.4,-1538.5],[-42,44.2,-1550],[-26,45.1,-1564.6],c[-1].tolist()]
N[2070]=[1022,1898,1,5.4,1,flat(smooth(q_,4,1.4))]
# Jesmond Road to the north: over the flyover, along the right of the deck, and away to the Great North Road
f=pts(2068)[::-1];f=[p for p in f.tolist() if p[0]>-100];b=pts(2059);cut=[i for i in range(len(b)) if b[i][0]>-425.5 and b[i][2]<-1697][0];b=np.vstack([b[1:cut+1],[p for p in b[cut+1:] if p[2]<-1703 and p[0]<-428]])
F=f+[at(t,o) for t,o in((112,13),(122,12.4),(134,11),(146,9.6),(158,8.4),(172,7.8),(190,7.5),(215,7.4),(245,7.4),(280,7.4),(315,7.4),(345,7.2),(366,7))]
N[2068]=[1901,E_,1,5.4,1,flat(smooth(F))];e_=N[2068][5][-3:];N[2059]=[E_,1893,1,5.4,1,flat(np.vstack([smooth([e_]+b[:4].tolist(),4,1)[:-1],b[3:]]))]
a=pts(900)
for p in a:
    if p[2]<-1366: p[1]=np.interp(p[2],[-1411,-1395,-1376,-1366],[46.6,46.6,46.1,45.8])
N[900][5]=flat(a)
# Sandyford Road runs beneath the lot, and joins up again under the label it was cut by
a=pts(12)[0 if N[12][0]==13 else -1];b=pts(1);b8=b[-1];N[862]=[13,8,0,12.5,0,flat(smooth([a,[-36,38.8,-1395],[-18,39.4,-1402.5],b8],4,1))]
e=pts(2509)[-1];s46=[46.5,43.2,-1419];SF=node();N[861]=[1,SF,0,10,0,flat(smooth([b[0],[39,42.6,-1416.2],s46],4,1))]
N.append([SF,2305,0,10,0,flat(smooth([s46,[58,44,-1424],[72,45,-1430],[84,45.3,-1434.6],e],4,1))])
a=pts(2184)[-1];N.append([2057,SF,0,5.1,0,flat([a,[46.8,43.9,-1430],s46])])
# Jesmond Road and Osborne Road, where labels had cut them
g=lambda p:pts(p)
N.append([2297,1900,1,7.6,1,flat(smooth([g(2384)[-1],[96,46.7,-1624.6],[80,46.9,-1618],[66,47,-1611.6],g(2064)[0]],4,1))])
N.append([2297,1998,0,7,0,flat([g(2384)[-1],[106.6,46.3,-1616],[107.4,46.1,-1603],[108.6,45.9,-1592],g(2141)[0]])])
o_=[[x,gs(x,z),z] for x,z in((105.6,-1660),(103,-1674),(100.4,-1690),(97.6,-1706),(94.6,-1722),(91.4,-1738),(87.6,-1754),(82.6,-1769.6))];N.append([2296,1924,0,9,0,flat(smooth([g(2383)[0]]+o_,5,1))])
o_=[[x,gs(x,z),z] for x,z in((82.6,-1769.6),(79.6,-1785),(77.6,-1800),(77,-1808))];N.append([1924,node(),0,9,0,flat(o_)])
# the five scraps that were cycle paths or misread slips give their places to the new roads
assert not set((2065,2067,2134,2130,2167))&set(C['bo'])
new=[len(N)-6]+[2065,2067,2134,2130,2167]
for i in new[1:]: N[i]=N.pop()
# ---------- the crossroads: two carriageways of Jesmond Road, with Osborne Road and Osborne Terrace across them
def road(P,d=4,sg=1.2):
    Q=smooth([[x,0,z] for x,z in P],d,sg);y=np.array([rs(x,z) for x,_,z in Q]);Q[:,1]=gf(y,2.,mode='nearest');return flat(Q)
ap=pts(2063)[:,[0,2]].tolist();XE,XW,OR=1965,2297,2296
N[2063][5]=road([p for p in ap if p[0]<84]+[(97,-1641)]);N[2063][1]=XE
N[2475]=[XE,1941,1,7.2,2,road([(97,-1641),(108,-1648.6),(120,-1655),(135,-1661.6),(148,-1665.4),(158,-1663.7)])]
N[2117]=[1941,XW,1,7.2,2,road([(158,-1663.7),(146,-1656.4),(130,-1648),(116,-1640),(103,-1628)])]
i=[i for i in new if N[i][:2]==[2297,1900]][0];N[i][5]=road([(103,-1628),(90,-1622),(75,-1615.6),(62,-1610)]+pts(2064)[:1,[0,2]].tolist());wbx=i
N[2064][5]=road(pts(2064)[:,[0,2]].tolist())
N[2384]=[XE,XW,0,10,2,road([(97,-1641),(100,-1634.5),(103,-1628)])]
i=[i for i in new if N[i][:2]==[2297,1998]][0];N[i]=[XW,1998,0,9,2,road([(103,-1628),(105,-1618),(106.4,-1604),(108.4,-1592),(109.6,-1583.6)])];N[2141][3]=8
i=[i for i in new if N[i][:2]==[2296,1924]][0];N[i]=[XE,1924,0,10,2,road([(97,-1641),(94.6,-1652),(93.6,-1665),(93,-1680),(91.6,-1700),(89,-1725),(85.4,-1750),(82.6,-1769.6)],4,2.)];orn=i
N[2383]=list(N[orn]);N[2572]=list(N[orn])
# ---------- Sandyford Road over the same railway, to its roundabout
rw,rn,re_=node(),node(),node();RC=(134,-1449);ang=lambda a,r=8.2:(RC[0]+r*np.cos(np.radians(a)),RC[1]+r*np.sin(np.radians(a)))
arc=lambda a,b:road([ang(t) for t in np.linspace(a,b,7)],2,.6)
sa=[(46.5,-1419),(58,-1426.5),(75,-1433.6),(92,-1438.4),(108,-1441.6),(119,-1444.6),ang(170)]
N[2595]=[SF,rw,0,12.5,2,road(sa)];N[2187]=[rw,rn,1,7,2,arc(170,275)];N[2188]=[rn,re_,1,7,2,arc(275,350)];N[2189]=[re_,rw,1,7,2,arc(-10,170)]
o_=pts(2141)[:,[0,2]].tolist();N[2141][1]=rn;N[2141][5]=road([p for p in o_ if p[1]<-1464]+[ang(275)])
e_=pts(2394)[:,[0,2]].tolist();N[2394][1]=re_;N[2394][3]=9;N[2394][5]=road([p for p in e_ if p[0]>150]+[ang(-10)])
for i,j in((2395,2595),(2509,2595),(2510,2595),(2511,2394),(2512,2394)): N[i]=list(N[j])
CR=sorted({2063,2475,2117,2064,2384,2595,2187,2188,2189,2141,2394}|set(new))
# ---------- the two railways: the Metro stays in its tunnel until the portal north of the station
rl=lambda P,sg:even([[x,0,z] for x,z in P],4,sg)
JM=rl([(33.4,-1672),(39.9,-1706),(42.6,-1722),(45,-1740),(45.6,-1756),(45.4,-1775),(45,-1795),(44.6,-1812)],2.);ST=rl([(110.5,-1411),(111,-1423),(109.2,-1436),(107,-1449),(105.6,-1459),(103.6,-1471),(101.8,-1483),(99.8,-1495),(97.4,-1507),(95.6,-1519),(93.6,-1531),(91.8,-1543),(89.6,-1555),(87.4,-1567),(85.1,-1579),(83,-1591),(80.8,-1603),(78.2,-1618),(75.4,-1635),(73,-1651),(71,-1663),(69,-1675),(66.7,-1687),(64.7,-1699),(62.4,-1711),(59.4,-1729),(56,-1747),(53.4,-1765),(51.8,-1785),(50.8,-1812)],1.5)
def level(Q):
    z=np.array([-1812,-1795,-1783,-1771,-1759,-1747,-1735,-1723,-1711,-1699,-1687,-1675,-1663,-1651,-1639,-1591,-1543,-1507,-1483,-1459,-1423,-1411]);y=np.array([43.7,43.5,43.3,43.1,42.8,42.4,42.1,41.9,41.8,42.3,42.1,41.9,41.7,41.5,41.5,41.3,41.2,41.1,40.9,40.7,40.3,40.0]);Q[:,1]=np.interp(Q[:,2],z,y)+.05
level(JM);level(ST);JM[JM[:,2]>-1705,1]=41.75
C['rails']=[r for r in C['rails'] if r['n'] not in('jes','stock2')]
for n,Q,w,t in(('jes',JM[JM[:,2]<-1704],8.4,2),('stock2',ST,5.5,1)): C['rails'].append({'bk':0,'w':w,'t':t,'n':n,'o':[],'p':[r2(v) for x,y,z in Q for v in(x,y,z,y)]})
def side(Q,o):
    d=np.gradient(Q[:,[0,2]],axis=0);d/=np.hypot(*d.T)[:,None];return np.c_[Q[:,0]-d[:,1]*o,Q[:,1],Q[:,2]+d[:,0]*o]
T={t[0]:t for t in C['tracks']};T['jn1'][1]=flat(side(JM,1.9));T['jn2'][1]=flat(side(JM,-1.9))
_ease=lambda x,z:float(np.interp(z,[-1411,-1406.1,-1401.2,-1396.3,-1391.4,-1386.5,-1381.5,-1376.6],[110.5,110.85,111.45,112.35,113.5,114.8,116.15,117.45])) if -1411<z<-1376 else x
for _q,_n in [(T['stock'][1],3)]+[(r['p'],4) for r in C['rails'] if r['n']=='stock']:
    for _i in range(0,len(_q),_n): _q[_i]=round(_ease(_q[_i],_q[_i+2]),2)
k=[i for i in range(0,len(T['stock'][1]),3) if T['stock'][1][i+2]>-1409];assert k==list(range(0,len(k)*3,3));T['stock'][1]=T['stock'][1][:len(k)*3]+flat(ST)
for i in(6510,6517,6643): C['b'][i][3]=-1
STN=Polygon([(18.2,-1678.4),(24.1,-1677),(22.1,-1668.6),(33.4,-1665.4),(35.7,-1673),(42.1,-1672),(35.2,-1647),(11.3,-1653.2)])
# upright walls: line, a point on the high side, bridge face or not, the railway through it and half the opening
WL=[([(65,-1631),(70.9,-1634),(82.5,-1640.7),(87.5,-1643.5)],(75,-1620),1,ST,3.4),([(67.6,-1597),(87.4,-1605.4)],(75,-1612),1,ST,3.4),
([(67.6,-1597),(60,-1591.5),(56,-1585),(58.6,-1560),(62,-1530),(65.6,-1500),(66.6,-1490)],(40,-1560),0,None,0),([(87.4,-1605.4),(88.6,-1599),(93,-1581),(101,-1563),(106.4,-1545),(110.6,-1528),(113.2,-1500),(114.6,-1480),(115.6,-1466),(114.6,-1455)],(125,-1560),0,None,0),
([(35.2,-1709.4),(53.4,-1705.2)],(42,-1695),1,JM,4.5),([(35.2,-1709.4),(38,-1725),(40.2,-1740),(41,-1752),(41,-1758)],(20,-1735),0,None,0),
([(97,-1452.2),(114.6,-1455)],(106,-1440),1,ST,3.4),([(97.4,-1426.4),(120.7,-1430.4)],(108,-1440),1,ST,3.4)]
WP=[]
for ln,hp,br,rl_,hw in WL:
    l=LineString(ln);n=max(2,int(l.length/2)+1);q=np.array([l.interpolate(t).coords[0] for t in np.linspace(0,l.length,n)]);d=np.gradient(q,axis=0);d/=np.hypot(*d.T)[:,None];nn_=np.c_[-d[:,1],d[:,0]];k=np.argmin(np.hypot(*(q-np.array(hp)).T))
    if (np.array(hp)-q[k])@nn_[k]<0: nn_=-nn_
    WP.append((l,q,nn_,br))
B1=Polygon([(50,-1624),(65,-1631),(70.9,-1634),(82.5,-1640.7),(100,-1650),(100,-1612),(87.4,-1605.4),(67.6,-1597),(50,-1590)]);B2=Polygon([(88,-1452),(97,-1452.2),(114.6,-1455),(122,-1456),(122,-1431),(97.4,-1426.4),(88,-1424)])
p1,p2=prep(B1),prep(B2)
def under(x,z):                                           # the survey, with the bridges put back and the subway steps closed
    q=Point(x,z)
    if p1.covers(q): return min(47.3,max(46.2,rs(x,z,5)))
    if p2.covers(q): return min(46.4,max(44.9,rs(x,z,5)))
    v=gs(x,z)
    if 40<x<56 and -1662<z<-1630: v=max(v,47.4)
    for Q in(ST,JM):
        k=np.hypot(Q[:,0]-x,Q[:,2]-z).argmin()
        if (Q is ST or z<-1706) and np.hypot(Q[k,0]-x,Q[k,2]-z)<(3.6 if Q is ST else 5): v=min(v,Q[k,1]-.4)
    return v
def side_(x,z):
    best=None
    for l,q,nn_,br in WP:
        d=np.hypot(q[:,0]-x,q[:,1]-z);k=d.argmin()
        if d[k]<5 and (best is None or d[k]<best[0]): best=(d[k],(np.array([x,z])-q[k])@nn_[k],q[k],nn_[k])
    if best is None: return under(x,z)
    d,o,q,nv=best
    if o>4: return under(x,z)
    if o>=1.75: return under(*(q+nv*4.2))
    return under(*(np.array([x,z])-nv*(o+max(2.4,-o))))
# ---------- the ground, from the survey, cut to the roads that run at its level
PJ=Polygon([(-352,-1660),(-336,-1658),(-250,-1622),(-160,-1578),(-62,-1580),(-20,-1602),(-9,-1612),(-10,-1756),(172,-1756),(176,-1415.6),(44,-1415.6),(30,-1428),(34,-1480),(46,-1500),(46,-1562),(28,-1576),(-24,-1520),(-32,-1492),(-16,-1444),(-8,-1415.6),(-84,-1415.6),(-140,-1482),(-222,-1548),(-352,-1622)])
s=1.5;xa,zb=-354.,-1415.19;nx=int(531/s)+1;nz=int(342/s)+1;za=zb-(nz-1)*s
gr=[2058,878,2066,2070,2069,2071,2060,2068]+CR;pp=[]
def dens(i):
    p=pts(i);o=[]
    for a,b in zip(p,p[1:]):
        k=max(1,int(np.hypot(b[0]-a[0],b[2]-a[2])/1.));o+=[a+(b-a)*t/k for t in range(k)]
    return np.array(o+[p[-1]])
for i in gr:
    q=dens(i);g_=np.array([gs(x,z) for x,_,z in q]);k=((q[:,1]-g_<1.5)|(q[:,0]>40)&(i in CR))&(q[:,2]<-1418) if i not in(2068,) else q[:,1]-g_<1.
    pp.append(np.c_[q[k],np.full(k.sum(),N[i][3]/2)])
R=np.vstack(pp);P=np.full((nz,nx),-99999.);edge=PJ.boundary;inp=prep(PJ)
for j in range(nz):
    z=za+j*s
    for i in range(nx):
        x=xa+i*s;q=Point(x,z)
        if not inp.covers(q) and q.distance(PJ)>.8: continue
        v=side_(x,z) if x>-12 else gs(x,z);d=np.hypot(R[:,0]-x,R[:,2]-z)-R[:,3]-.9;k=d<14
        if k.any() and not(x>40 and any(l.distance(q)<4.6 and l.distance(q)<d.min()+2.2 for l,_,_,_ in WP)):
            y,dd=R[k,1]-.06,np.maximum(0,d[k]);hi=(y+dd*1.1).min();lo=(y-dd*.8).max();v=min(max(v,lo),hi) if hi>=lo else hi
        e=edge.distance(q)/5
        if e<1.9 and x<-12 and z<-1424 and not(k.any() and d.min()<4): v=max(v,coarse(x,z)+.08)
        if e<1 and z<-1424 and not any(l.distance(q)<7 for l,_,_,_ in WP): c_=coarse(x,z)+.05;t=e*e*(3-2*e);v=c_*(1-t)+v*t
        P[j,i]=v
hq=np.where(P>-999,np.round(P*10),-99999).astype(int)
C['cuts']=[c for c in C['cuts'] if c['n']!='jes']+[{'n':'jes','x':xa,'z':round(za,2),'s':s,'ux':1.0,'uz':0.0,'nx':nx,'nz':nz,'g':45.0,'h':hq.ravel().tolist(),'sn':[]}]
inn=prep(PJ.buffer(-7));n_=0
for j in range(C['nz']):
    for i in range(C['nx']):
        x,z=X0+i*st,Z0+j*st
        if xa<x<178 and za<z<zb-2 and inn.contains(Point(x,z)):
            a,b=int(max(0,(z-za)/s-5)),int((z-za)/s+6);c_,d_=int(max(0,(x-xa)/s-5)),int((x-xa)/s+6);q=P[a:b,c_:d_];H[j,i]=min(H[j,i],q[q>-999].min()-1.4);n_+=1
C['h']=(H*10).round().astype(int).ravel().tolist();print('junction patch',nx,nz,int((P>-999).sum()),'coarse lowered',n_)
def mg(x,z):
    j,i=round((z-za)/s),round((x-xa)/s)
    if 0<=i<nx and 0<=j<nz and P[j,i]>-999: return P[j,i]
    return coarse(x,z)
def low_(x,z): return mg(x,z) if z<zb else gs(x,z)
# ---------- decks: slab and parapet wherever a road stands clear of the ground
def near(l,P): p=np.array(l[2]).reshape(-1,4)[0];return np.hypot(p[0]-P[0],p[2]-P[1])<1.5
LN=C['lanes'];z0=len(LN);first=[LN[1],LN[14]]
assert abs(first[0][2][0]+31)<.1 and abs(first[1][2][0]+20)<.1
for l,i,za_ in((first[0],878,-1296),(first[1],900,-1366)):
    p=np.array(l[2]).reshape(-1,4);q=[[x,y+.05,z,2 if y-low_(x,z)>1.5 else 0] for x,y,z in pts(i) if z<=za_];l[2]=[r2(v) for t in q+p[p[:,2]>za_].tolist() for v in t]
gone=[l for l in LN if near(l,(-453.29,-1677.19)) or near(l,(-365.4,-1653.3)) or near(l,(-124.4,-1513.4)) or near(l,(-164.6,-1551)) or near(l,(-24.35,-1422.76))];assert len(gone)==5,len(gone)
LN=[l for l in LN if l not in gone]
top=[l for l in LN if near(l,(-41.5,-1411)) and l[2][-4]<-500];jr=[l for l in LN if near(l,(65.37,-1623.66))];assert len(top)==1 and len(jr)==1;LN=[l for l in LN if l not in top+jr]
rest=[p for p in np.array(top[0][2]).reshape(-1,4).tolist() if p[0]<nb[-1][0]-3]
def lane(P,w,fl=None): LN.append([w,0,[r2(v) for x,y,z in P for v in(x,y+.05,z,(2 if y-low_(x,z)>1.5 else 0) if fl is None else fl)]])
for i in(2061,2058,2066,2070,2069,2068,2059,2071,2060): lane(pts(i),N[i][3])
lane([at(t,0) for t in np.arange(0,109,4)],8.2,2);lane([at(t,3.7) for t in np.arange(104,L[-1]-3,4)],15.6,2)
x_=at(L[-1]-7,0);LN.append([7.2,0,[r2(v) for p in [[x_[0],x_[1]+.05,x_[2],2]]+rest for v in p]])
f_=pts(2068);cutx=at(170,8)[0];n=0
for l in LN:
    if l[0]==5.4 and near(l,f_[0][[0,2]]) and l[2][-4]<-300:
        q=np.array(l[2]).reshape(-1,4);q=q[q[:,0]>cutx];q[q[:,0]<at(116,12)[0],1]-=.05;l[2]=[r2(v) for v in q.ravel()];n+=1
assert n==1
# painted lines: [solid, width, points]
MW=[];mk=lambda so_,P,w=.17:MW.append([so_,w,[r2(v) for p in P for v in(p[0],p[1]+.24,p[2])]])
R_=lambda a,b,o,d=3:[at(t,o) for t in np.arange(a,b,d)]
for o in(-3.7,11.1): mk(1,R_(112 if o>0 else 0,L[-1]-4,o),.2)
mk(1,R_(0,112,3.7),.2);mk(0,R_(112,L[-1]-4,3.7),.17);mk(0,R_(112,L[-1]-4,0),.17);mk(0,R_(112,L[-1]-4,7.4),.17)
def off(P,o):
    P=np.array(P);d=np.gradient(P[:,[0,2]],axis=0);d/=np.maximum(1e-6,np.hypot(*d.T))[:,None];return np.c_[P[:,0]-d[:,1]*o,P[:,1],P[:,2]+d[:,0]*o]
for i,w in((2058,3.3),(878,3.3),(2066,2.4),(2070,2.4),(2071,2.4),(2060,2.4),(2061,3.3)):
    for o in(-w,w): mk(1,off(pts(i)[2:-2],o))
q=pts(2068);q=q[q[:,0]>at(108,12)[0]]
for o in(-2.4,2.4): mk(1,off(q[2:],o))
for i in(2063,2475,2117,2064,wbx):
    for o in(-3.3,3.3): mk(1,off(pts(i)[3:-4] if i!=wbx else pts(i)[3:],o),.14)
C['mw']=MW
for l in LN:                                              # no scraps of parapet: close short gaps, drop short runs
    q=l[2];k=[q[j] for j in range(3,len(q),4)];x_=[(q[j],q[j+2]) for j in range(0,len(q),4)]
    if l[1] or not any(-460<a<60 and -1700<b<-1340 for a,b in x_): continue
    for val,oth,mx in((0,2,8),(2,0,3)):
        a=0
        while a<len(k):
            b=a
            while b<len(k) and k[b]==k[a]: b+=1
            if k[a]==val and b-a<=mx and a>0 and b<len(k): k[a:b]=[oth]*(b-a)
            a=b
    for j,v in enumerate(k): q[j*4+3]=v
C['lanes']=LN
# ---------- piers and cross-beams under the decks
O=C['piers'];O=[O[i:i+4] for i in range(0,len(O),4)];zone=Polygon([(-450,-1690),(-340,-1668),(-150,-1570),(-20,-1605),(30,-1605),(-30,-1510),(-10,-1412),(12,-1300),(-10,-1300),(-60,-1412),(-140,-1500),(-345,-1610)]);n=len(O);O=[p for p in O if not zone.contains(Point(p[0],p[1]))];print('old piers out',n-len(O))
roads=[(i,LineString(pts(i)[:,[0,2]]),N[i][3]/2) for i in range(len(N)) if len(N[i][5])>5 and Polygon([(-460,-1700),(60,-1700),(60,-1280),(-460,-1280)]).intersects(LineString(pts(i)[:,[0,2]]))]
def clear(x,z,top):
    for i,l,h in roads:
        s_=l.project(Point(x,z))
        if l.distance(Point(x,z))<h+1.15:
            p=pts(i);ll=np.r_[0,np.cumsum(np.hypot(np.diff(p[:,0]),np.diff(p[:,2])))]
            if np.interp(s_,ll,p[:,1])<top-2: return False
    return not PATH.buffer(3.2).contains(Point(x,z))
PATH=LineString([(-192,-1504),(-175,-1510),(-167,-1515),(-159,-1523.7),(-143.3,-1546),(-135,-1553.5),(-122,-1557)])
beams=[];np_=0;n=len(O);O=[p for p in O if not(-470<p[0]<60 and -1700<p[1]<-1300) or clear(p[0],p[1],p[3]+1.1)];print('old piers in a road',n-len(O))
def pier(x,z,top):
    global np_
    if clear(x,z,top): O.append([r2(x),r2(z),r2(low_(x,z)),r2(top-1.1)]);np_+=1;return True
for t in np.arange(8,362,17):
    wide=t>112;a=at(t,-4.9 if t<118 else -4.4);b=at(t,10.6 if wide else 4.9)
    l=pier(a[0],a[2],a[1]);r=pier(b[0],b[2],a[1]) 
    if not r and t>112:
        for o in(12,13.5,9): 
            b=at(t,o)
            if pier(b[0],b[2],a[1]): r=True;break
    if l and r: beams.append([r2(v) for v in(a[0],a[2],b[0],b[2],a[1]-1.2)])
for i in(2068,2070,2061,2059):
    p=pts(i);l=LineString(p[:,[0,2]]);ll=np.r_[0,np.cumsum(np.hypot(np.diff(p[:,0]),np.diff(p[:,2])))]
    for t in np.arange(10,l.length-6,17):
        q=l.interpolate(t);y=float(np.interp(t,ll,p[:,1]))
        if y-low_(q.x,q.y)>3 and not(i==2068 and q.x<-108): pier(q.x,q.y,y)
C['piers']=[v for p in O for v in p];print('piers',np_,'beams',len(beams))
gt=[at(205,-5.2),at(205,13.2)];C['jes']={'beams':beams,'gantry':[r2(v) for p in gt for v in p],'lamps':[r2(v) for t in range(20,360,34) for v in at(t,-4.6)]}
wj=[]
for (l,q,nn_,br),(ln,hp,_,rl_,hw) in zip(WP,WL):
    R=[]
    for p,nv in zip(q,nn_): R+=[r2(p[0]),r2(p[1]),r2(under(*(p+nv*4.2))),r2(under(*(p-nv*2.4))),r2(nv[0]),r2(nv[1])]
    o=None
    if rl_ is not None:
        c=l.intersection(LineString(rl_[:,[0,2]]));assert not c.is_empty;o=[r2(c.x),r2(c.y),r2(rl_[np.hypot(rl_[:,0]-c.x,rl_[:,2]-c.y).argmin(),1]),hw]
    wj.append([br,R,o])
C['jcx']={'walls':wj,'rb':[RC[0],RC[1],r2(rs(*RC))]}
# ---------- trees, people and cars back on the ground
al=prep(LineString([(0,0),(1,0)]).buffer(.1));from shapely.ops import unary_union
al=prep(unary_union([l.buffer(h+2) for i,l,h in roads]+[LineString([at(t,3)[::2] for t in range(0,372,6)]).buffer(11),PATH.buffer(3.6),STN.buffer(4),LineString(JM[JM[:,2]<-1700][:,[0,2]]).buffer(5.5),LineString(ST[:,[0,2]]).buffer(4.5),Polygon([(4,-1652),(38,-1644),(50,-1622),(20,-1612),(6,-1626)])]+[l.buffer(2.6) for l,_,_,_ in WP]+[LineString(pts(i)[:,[0,2]]).buffer(N[i][3]/2+1.6) for i in CR]));pj=prep(PJ)
for key,n,ix,iz,iy in(('trees',4,0,1,2),('trees0',4,0,1,2),('parked',4,0,2,1),('folk',3,0,2,1)):
    A=C[key];o=[];c_=0
    for t in(A[i:i+n] for i in range(0,len(A),n)):
        q=Point(t[ix],t[iz])
        if -470<q.x<180 and -1700<q.y<-1400 and al.contains(q): c_+=1;continue
        if key[:5]=='trees' and 0<q.x<70 and -1705<q.y<-1600 and int(q.x*7+q.y*3)%3: c_+=1;continue
        if pj.contains(q): t=list(t);t[iy]=round(float(mg(q.x,q.y)),1)
        o+=t
    C[key]=o;print(key,'cleared',c_)
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
# ---------- paint: grass between the roads, then the roads
g=cv2.imread('site/ground.png');kx=g.shape[1]/(X1-X0);kz=g.shape[0]/(Z1-Z0);px=lambda Q:np.int32([[((x-X0)*kx)*8,((z-Z0)*kz)*8] for x,z in Q])
gm=np.zeros(g.shape[:2],np.uint8);A_=Polygon([(-350,-1652),(-250,-1608),(-150,-1551),(-128,-1536),(-60,-1571),(-12,-1592),(20,-1608),(58,-1622),(62,-1600),(26,-1580),(-30,-1518),(-40,-1490),(-26,-1448),(-14,-1418),(-60,-1418),(-120,-1488),(-190,-1545),(-345,-1624)]);cv2.fillPoly(gm,[px(A_.exterior.coords)],255,cv2.LINE_AA,3)
def lay(mask,col):
    global g;a=(cv2.GaussianBlur(mask,(0,0),.8)/255.)[...,None];g=(g*(1-a)+np.array(col,float)*a).round().astype(np.uint8)
lay(gm,(0,255,0))
def area(col,*P):
    k=np.zeros_like(gm)
    for Q in P: cv2.fillPoly(k,[px(Q)],255,cv2.LINE_AA,3)
    lay(k,col)
area((0,255,0),[(-476,-1809),(-412,-1809),(-346,-1660),(-330,-1642),(-374,-1624),(-392,-1590),(-436,-1590),(-428,-1628),(-450,-1655),(-476,-1662)])
area((0,0,0),[(24,-1612),(66,-1632),(90,-1646),(84,-1690),(76,-1730),(68,-1809),(104,-1809),(106,-1670),(150,-1682),(166,-1664),(150,-1648),(116,-1628),(116,-1590),(124,-1540),(130,-1462),(150,-1464),(176,-1466),(176,-1440),(140,-1436),(120,-1432),(40,-1412),(36,-1424),(60,-1440),(98,-1452),(122,-1456),(112,-1500),(108,-1560),(98,-1596),(88,-1606),(60,-1598),(30,-1590)])
area((0,255,0),[(43,-1702),(52,-1702),(60,-1700),(66,-1662),(71,-1637),(66,-1634),(54,-1640),(50,-1660)],[(72,-1700),(80,-1700),(84,-1660),(84,-1645),(80,-1643)],[(8,-1640),(30,-1636),(50,-1626),(24,-1615),(10,-1622)],[(58,-1809),(60,-1740),(68,-1702),(78,-1702),(74,-1760),(68,-1809)]);
for Q,r in(([(-363,-1624),(-376,-1614),(-385,-1600)],9),([(-55,-1509),(-72,-1490)],11),([(3,-1603),(-7,-1595),(-25,-1583)],8)):
    k=np.zeros_like(gm);cv2.polylines(k,[px(Q)],False,255,int(r*kx),cv2.LINE_AA,3);lay(k,(0,0,0))
rm=np.zeros_like(gm)
for i in(2058,878,2066,2070,2069,2071,2060,862,861,2046,2048,2049,2062,2054,*CR):
    q=dens(i);k=[p for p in q if (p[1]-low_(p[0],p[2])<1.6 or i in CR and p[0]>40) and not(i==878 and p[2]>-1300)]
    if len(k)>1:
        br=[0]+[a+1 for a in range(len(k)-1) if np.hypot(k[a+1][0]-k[a][0],k[a+1][2]-k[a][2])>3]+[len(k)]
        for a,b in zip(br,br[1:]):
            if b-a>1: cv2.polylines(rm,[px([(p[0],p[2]) for p in k[a:b]])],False,255,max(2,int(round((N[i][3]+.6)*kx))),cv2.LINE_AA,3)
lay(rm,(0,0,255));cv2.imwrite('site/ground.png',g)
