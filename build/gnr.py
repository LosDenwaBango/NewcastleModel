"""The Great North Road trench by the Robinson Library: upright walls from the 1 m survey, laid as a fine patch over the coarse ground."""
import json,numpy as np
C=json.load(open('site/city.json'));S0=.4284906;m=json.load(open('/home/claude/city3/meta.json'));G=np.load('/home/claude/city3/G.npy',mmap_mode='r')
X0,Z0=C['ext'][:2];st=C['st'];H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10;H0=H.copy()
WL=[(-1616,-438.4),(-1608,-437),(-1600,-435.3),(-1592,-434.7),(-1584,-433.7),(-1572,-432),(-1560,-431),(-1550,-430),(-1540,-428.5),(-1530,-427.4),(-1520,-426.2),(-1510,-425),(-1500,-423.4),(-1490,-421.2),(-1480,-419),(-1470,-417.4),(-1460,-416),(-1450,-414.2),(-1440,-412.4),(-1430,-411.4),(-1420,-410.7),(-1400,-410.6),(-1390,-411.2),(-1380,-412.4),(-1370,-413.8),(-1360,-416),(-1350,-418),(-1340,-420)]
EL=[(-1516,-377.8),(-1510,-377),(-1500,-375.8),(-1490,-374.7),(-1480,-372.9),(-1470,-370.4),(-1460,-368.6),(-1450,-368.2),(-1440,-368),(-1430,-368.2),(-1420,-368.9),(-1410,-369.8),(-1400,-371.5),(-1390,-373.4),(-1380,-375.7),(-1370,-378.5),(-1360,-381.8),(-1350,-385.2),(-1340,-388.2),(-1330,-391),(-1322,-393.2)]
IL=[(-1606,-396.8),(-1600,-396.9),(-1592,-396.4),(-1584,-395.6),(-1572,-394),(-1560,-391.6),(-1550,-390.6),(-1540,-389.4),(-1530,-388.3),(-1520,-387.2),(-1510,-385.9),(-1500,-384.5),(-1490,-383),(-1480,-381.5),(-1470,-380.1),(-1460,-379),(-1452,-378.4)]
LL=[(-1366,-478.6),(-1358,-474.6),(-1350,-471.2),(-1343,-469),(-1335,-464.6),(-1328,-460),(-1320,-455),(-1313,-450),(-1306,-444.6)]
ML=[(-1628,-426),(-1616,-426.2),(-1608,-425.7),(-1600,-424.7),(-1592,-423.7),(-1584,-422.7),(-1576,-421.8),(-1568,-421),(-1560,-419.6),(-1552,-418.7),(-1544,-417.8),(-1532,-416.8)]
f=lambda L:(lambda z:np.interp(z,[a for a,_ in L],[b for _,b in L]))
fw,fe,fi,fl,fm=f(WL),f(EL),f(IL),f(LL),f(ML)
def g1(x,z):
    a=x/S0+m['CX'];b=z/S0+m['CY'];i,j=int(a),int(b);u,v=a-i,b-j;q=np.array(G[j:j+2,i:i+2],float);return float((q[0,0]*(1-u)+q[0,1]*u)*(1-v)+(q[1,0]*(1-u)+q[1,1]*u)*v)
def gs(x,z,r=.9): return np.mean([g1(x+a,z+b) for a,b in((0,0),(r,0),(-r,0),(0,r),(0,-r))])
STEP=[(-446.9,-1301.2),(-443.2,-1298.6),(-439.6,-1303.6),(-443.4,-1306.3)]
def ins(P,x,z):
    c=False
    for (a,b),(d,e) in zip(P,P[1:]+P[:1]):
        if (b>z)!=(e>z) and x<(d-a)*(z-b)/(e-b)+a: c=not c
    return c
from scipy.ndimage import gaussian_filter1d as _gf
NR={}                                                    # every road at ground level north of the bridge: smooth along, level across
for i in(2048,2049,2051,2052,2060,2100,2377,2386,2425,2570,2571,2152):
    e=C['net'][i];p=np.array(e[5]).reshape(-1,3);L=np.r_[0,np.cumsum(np.hypot(*np.diff(p[:,[0,2]],axis=0).T))];n=max(3,int(L[-1]/2)+1);t=np.linspace(0,L[-1],n);x=np.interp(t,L,p[:,0]);z=np.interp(t,L,p[:,2])
    k=(x>-499)&(x<-343)&(z<-1500)&(z>-1808.5)
    if k.sum()<4: continue
    x,z=x[k],z[k];y=_gf(np.array([gs(a,b,1.2) for a,b in zip(x,z)]),7 if e[4]==1 else 4,mode='nearest');NR[i]=(x,z,y,e[3]/2)
_sl=lambda z:float(np.interp(z,NR[2051][1][::-1],NR[2051][2][::-1])) if NR[2051][1][0]>NR[2051][1][-1] else float(np.interp(z,NR[2051][1],NR[2051][2]))
def zone_(x,z):
    q=0
    for L,k in((WL,fw),(ML,fm),(IL,fi)):
        if L[0][0]<=z<=L[-1][0]: q+=1 if x>k(z) else 0
        else: q+=.01
    return q
def level(x,z,v):                                        # lay the roads into the ground
    if z>-1504: return v
    f=min(1,(-1504-z)/14);w=0;h=0;q=zone_(x,z);B=9
    for a,b,y,hw in NR.values():
        d=np.hypot(a-x,b-z);i=int(d.argmin());D=d[i]
        if D<hw+4.2 and D<B+hw and zone_(a[i],b[i])==q:
            g=1 if D<hw+1 else (hw+4.2-D)/3.2;g=g*g*(3-2*g);w+=g*g;h+=g*g*y[i]
    if w==0: return v
    t=min(1,w)*f;return v*(1-t)+h/w*t
def bank(x,z,v):                                         # where the ledge wall ends the ground falls away gently under the bridges
    if not(-1668<z<-1628.5 and -446<x<-418): return v
    a=np.interp(z,[-1668,-1645,-1629],[-444,-441,-436]);t=np.clip((x-a)/(-420.5-a),0,1);k=min(1,(z+1668)/10,(x+446)/3);return v*(1-k)+k*(gs(a-1,z)*(1-t)+gs(-420,z)*t)
def side(x,z):                                           # survey height, taken clear of any wall
    if ins(STEP,x,z): return gs(-446.5,-1297)
    if -442<x<-424.5 and -1305<z<-1296: return gs(x,-1305.4) if z<-1301.4 else gs(x,-1295.8)
    if -1456<=z<=-1322 and 0<x-fe(z)<6.4: return gs(fe(z)+3,z)      # the ramp is level from side to side
    if LL[0][0]<=z<=LL[-1][0] and x<-440:
        w=fl(z)
        if x<=w: return gs(min(x,w-2.4),z)
        return min(gs(max(x,w+2.6),z),51.1 if z>-1353 else 99)
    if ML[0][0]<=z<=ML[-1][0] and (z<WL[0][0] and x>-438 or z>=WL[0][0] and x>fw(z)) and x<=fm(z): return _sl(z)   # the slip road's ledge
    if ML[0][0]<=z<=ML[-1][0] and fm(z)<x<fm(z)+2.6: return gs(fm(z)+2.6,z)
    if WL[0][0]<=z<=WL[-1][0]:
        w=fw(z)
        if x<=w: return gs(min(x,w-3),z)
        if x<w+3.4: return gs(w+3.4,z)
    if IL[0][0]<=z<=IL[-1][0]:
        w=fi(z);e=fe(max(z,EL[0][0]))
        if w-3<x<=w: return gs(w-3,z)
        if w<x<e: 
            c=(w+e)/2 if z>=EL[0][0] else w+3.2;return gs(max(min(x,max(c,e-3.6)),min(c,w+2.8)),z)
    if EL[0][0]<=z<=EL[-1][0]:
        w=fe(z)
        if x>=w: return gs(max(x,w+3),z)
        if x>w-3.4: return gs(w-3.4,z)
    return gs(x,z)
def true(x,z):                                           # under the footbridge the survey is muddled: read it from either side
    a,b=-1482.,-1450.
    if a<z<b:
        t=(z-a)/(b-a);L=[fw,fe] ;k=fw if x<-394 else fe if x>-374.6 else fi
        dx=lambda q:float(k(q)-k(z));return side(x+dx(a),a)*(1-t)+side(x+dx(b),b)*t
    return side(x,z)
def coarse(x,z):
    a=(x-X0)/st;b=(z-Z0)/st;i,j=int(a),int(b);u,v=a-i,b-j;return (H0[j,i]*(1-u)+H0[j,i+1]*u)*(1-v)+(H0[j+1,i]*(1-u)+H0[j+1,i+1]*u)*v
s=1.0;xa,xb,za,zb=-500.,-342.,-1808.,-1286.;nx=int((xb-xa)/s)+1;nz=int((zb-za)/s)+1;P=np.zeros((nz,nx))
for j in range(nz):
    z=za+j*s
    for i in range(nx):
        x=xa+i*s
        xx=x
        v=level(xx,z,bank(xx,z,true(xx,z)));d=min((x-xa)/7,(xb-x)/7,(zb-z)/16)
        if d<1: t=max(0,d);t=t*t*(3-2*t);c=coarse(x,z)+.05;v=c*(1-t)+v*t
        P[j,i]=v
# the two grid points either side of a wall are pinned to its foot and its top
sn=[]
for L,k,hi in((WL,fw,-1),(EL,fe,1),(IL,fi,1),(LL,fl,1),(ML,fm,-1)):
    J=[j for j in range(nz) if L[0][0]<=za+j*s<=L[-1][0]];pin={}
    for j in J:
        w=float(k(za+j*s));i=int((w-xa)//s);pin[j]=[(i,w,-1),(i+1,w,1)]
    for j in J[:-1]:                                     # where the wall crosses into the next column, pin one point more
        a,b=pin[j][0][0],pin[j+1][0][0]
        if b>a: pin[j+1].append((b-1,pin[j+1][0][1],-1));pin[j].append((a+2,pin[j][0][1],1))
        elif b<a: pin[j].append((a-1,pin[j][0][1],-1));pin[j+1].append((b+2,pin[j+1][0][1],1))
    for j in J:
        z=za+j*s
        for i,w,q in pin[j]:
            up=q==hi;v=level(w+q*.6,z,true(w+q*.6,z));P[j,i]=max(P[j,i],v) if up else min(P[j,i],v);sn+=[int(j*nx+i),round(w+(hi*.2 if up else -hi*.02),2),round(z,1)]
hq=(P*10).round().astype(int)
C['cuts']=[c for c in C['cuts'] if c['n']!='gnr']+[{'n':'gnr','x':xa,'z':za,'s':s,'ux':1.0,'uz':0.0,'nx':nx,'nz':nz,'g':45.0,'h':hq.ravel().tolist(),'sn':sn}]
low=0
for j in range(C['nz']):
    z=Z0+j*st
    if not z<zb-7: continue
    for i in range(C['nx']):
        x=X0+i*st
        if xa+6.5<x<xb-6.5:
            a,b=int(max(0,z-za-7)),int(z-za+8);c,d=int(max(0,x-xa-7)),int(x-xa+8);H[j,i]=min(H[j,i],P[a:b,c:d].min()-1.2);low+=1
C['h']=(H*10).round().astype(int).ravel().tolist();print('patch',nx,nz,'coarse lowered',low)
def mg(x,z): return P[min(nz-1,max(0,round((z-za)/s))),min(nx-1,max(0,round((x-xa)/s)))]
inn=lambda x,z:xa+1<x<xb-1 and za+1<z<zb-1
def hug(x,z): return min([abs(x-k(z)) for L,k in((WL,fw),(EL,fe),(IL,fi),(LL,fl),(ML,fm)) if L[0][0]-2<z<L[-1][0]+2]+[99])
near=[np.array(e[5]).reshape(-1,3) for e in C['net'] if inn(e[5][0],e[5][2]) or inn(e[5][-3],e[5][-1])]
rd=np.vstack([np.c_[p[:,0],p[:,2]] for p in near])
PZ=[(-367.5,-1448),(-371.5,-1480),(-374,-1498),(-352,-1497),(-338,-1490),(-356.4,-1475.6),(-362.6,-1447.7)]
import cv2;pz=lambda x,z:cv2.pointPolygonTest(np.float32(PZ),(float(x),float(z)),False)>0
for key,n,ix,iz,iy in(('trees',4,0,1,2),('trees0',4,0,1,2),('parked',4,0,2,1),('folk',3,0,2,1)):
    A=C[key];o=[];cut=0
    for t in(A[i:i+n] for i in range(0,len(A),n)):
        x,z=t[ix],t[iz]
        if inn(x,z):
            east=fe(z)<x<fe(z)+6.2 and EL[2][0]<z<-1330
            if hug(x,z)<(2.6 if n==4 else 1.6) or (key.startswith('trees') and (np.hypot(rd[:,0]-x,rd[:,1]-z).min()<5.2 or east or pz(x,z))): cut+=1;continue
            t=list(t);t[iy]=round(float(mg(x,z)),1)
        o+=t
    C[key]=o;print(key,'moved off the walls',cut)
for _i,e in enumerate(C['net']):                         # roads take the sharper levels
    for q in range(0,len(e[5]),3):
        x,_,z=e[5][q:q+3]
        if z<-1590 and _i not in NR: continue
        if inn(x,z) and hug(x,z)>1.2 and abs(mg(x,z)-e[5][q+1])<2.5: e[5][q+1]=round(float(mg(x,z)),2)
def wl(L,k,o,zs): return [v for z in zs for v in(round(float(k(z)),2),round(float(z),1),round(float(mg(k(z)+o,z)),2),round(float(mg(k(z)-o,z)),2))]
C['gnr']={'m':wl(ML,fm,-2,np.arange(-1628,-1531,4)),'w':wl(WL,fw,-3,np.arange(-1616,-1339,4)),'e':wl(EL,fe,3,np.arange(-1516,-1321,4)),'i':wl(IL,fi,2.4,np.arange(-1604,-1451,4)),'l':wl(LL,fl,2.4,np.arange(-1366,-1305,4)),'low':round(float(gs(-446.5,-1297)),2)}
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)

# old shadows baked into the paint of the carriageways come off
g=cv2.imread('site/ground.png');t=cv2.imread('old45/ground3.png');X1,Z1=C['ext'][2:];kx=g.shape[1]/(X1-X0);kz=g.shape[0]/(Z1-Z0)
z=np.zeros(g.shape[:2],np.uint8);cv2.fillPoly(z,[np.int32([[(x-X0)*kx,(q-Z0)*kz] for x,q in((-452,-1760),(-385,-1760),(-372,-1500),(-364,-1440),(-392,-1318),(-432,-1318),(-410,-1440),(-436,-1590))])],1)
k=(z>0)&(cv2.erode(g[...,2],np.ones((3,3)))>150);md=np.median(t[k],0);print('smears',int(k.sum()),md);kk=cv2.GaussianBlur(k.astype(np.float32),(0,0),1.2)[...,None];cv2.imwrite('site/ground3.png',(t*(1-kk)+md*kk).round().astype(np.uint8))
