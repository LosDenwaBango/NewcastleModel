"""New Bridge Street: the shop row, the blocks opposite, the Laing Art Gallery and St Dominic's; and trees and parked cars that stood in the wrong place."""
import json,math,numpy as np
from shapely.geometry import Point,Polygon,LineString,box
from shapely.strtree import STRtree
C=json.load(open('site/city.json'));_m=json.load(open('/home/claude/city3/meta.json'));_G=np.load('/home/claude/city3/G.npy',mmap_mode='r')
def g0(x,z,r=2):
    i,j=int(round(x/.4284906+_m['CX'])),int(round(z/.4284906+_m['CY']));return float(np.median(_G[j-r:j+r+1,i-r:i+r+1]))
def add(ring,hi,rc,kind,lo=None,roof=0):
    P=Polygon(ring);i=len(C['b']);lo=min(g0(*p) for p in ring)-1.5 if lo is None else lo
    C['b'].append([round(lo,1),round(hi,2),roof,round(P.area),[round(float(v),1) for p in ring for v in p]]);C['rc'].append(rc);C['kd'][str(i)]=kind;return i
def hide(*I):
    for i in I: C['b'][i][3]=-1
def gab(a,b,w,eave,ridge,rc,kind,hip=0,lo=None):                      # a gabled range along the line a-b
    a,b=np.array(a,float),np.array(b,float);L=np.hypot(*(b-a));d=(b-a)/L;n=np.array([-d[1],d[0]])*w/2;c=(a+b)/2
    ring=[tuple(a-n),tuple(b-n),tuple(b+n),tuple(a+n)];return add(ring,(eave+ridge)/2,rc,kind,lo,[round(float(c[0]),2),round(float(c[1]),2),round(float(L),2),w,round(math.atan2(d[1],d[0]),4),eave,ridge,hip])
# ---------- the south side: one terrace, house by house, not a box standing on a wider box
hide(791,792,793,794,795,2225,2226,1382,1758,1759)
add([(163.2,-697.2),(180,-697.7),(180,-686.8),(163.2,-687)],47,9,42);add([(180.1,-697.8),(196.4,-698.6),(196.4,-689.6),(180.1,-689.6)],45.2,9,45)
u=np.array([.99876,-.0498]);v=np.array([.0498,.99876]);s=0
for w,e,r,rc,k in((17,45.2,48,5,45),(15,45.5,48.2,7,42),(19,45.1,48,5,0),(16,45.4,48.1,5,2),(18,45,47.9,7,45),(10.6,45.3,48,5,42)):
    a=np.array([196.5,-698.7])+v*5.8+u*s;gab(a,a+u*(w-.05),11.6,e,r,rc,k);s+=w
o=np.array([196.5,-698.7])
add([tuple(o+u*s),tuple(o+u*112.6),tuple(o+u*112.6+v*8.6),tuple(o+u*s+v*8.6)],44.9,9,45)
add([(118.6,-702),(144.5,-700.8),(145,-680.6),(130.8,-680.8),(130.4,-686.6),(118.6,-686.8)],45.4,9,42)
# ---------- the blocks opposite, squared up from the map
add([(192.4,-743.9),(204,-744.5),(203,-729),(193.3,-728.9)],52.9,9,58);add([(204.1,-746.4),(233.9,-747.5),(240,-746.8),(240,-732.3),(204.1,-731)],55.8,8,58);add([(240.1,-746.8),(251.4,-746.7),(252.3,-733.1),(240.1,-732.5)],53,9,58)
add([(252.9,-747.1),(271,-748),(271,-732.7),(253.4,-731.9)],53,8,49);add([(271.1,-748),(285.2,-748.9),(286.3,-733.9),(271.1,-732.8)],50,9,49)
# ---------- the Laing: only the plain galleries at the back are blocks, the rest is drawn in nbs.js
r=Polygon(np.array(C['b'][597][4]).reshape(-1,2)).buffer(0).union(box(-203,-812,-199.2,-791)).intersection(box(-260,-840,-190,-791.6)).simplify(.3);r=max(r.geoms,key=lambda q:q.area) if r.geom_type!='Polygon' else r
hide(597,599,600);add(list(r.exterior.coords)[:-1],51.2,9,40,lo=C['b'][597][0])
# ---------- St Dominic's: the priory ranges round the court; the church itself is in nbs.js
hide(544,545,546,547,548,549)
gab((547.8,-718.6),(565,-671.2),8.8,43.2,47,5,39);gab((537,-717.4),(548.5,-721.4),6.4,43.2,46.4,5,39);gab((540,-679.6),(552.5,-674.6),7.6,41.8,44.6,5,39);add([(525.5,-719),(537,-722.6),(537,-720.6),(525.5,-717)],38.6,9,45)
# ---------- Gateshead Stadium Metro: the two tracks part round an island platform beside the St James Road bridge
import cv2
C0,DV,NV=np.array([1119,126.5+1000]),np.array([.791,.612]),np.array([-.612,.791])
def part(t):                                           # how far the tracks have opened out at a point along the platform
    q=min(1,max(0,(108-abs(t-37))/56));return q*q*(3-2*q)
def tz(x,z): r=np.array([x,z])-C0;return float(r@DV),float(r@NV)
for t in C['tracks']:
    if t[0]!='gs2': continue
    P=np.array(t[1]).reshape(-1,3);s=np.r_[0,np.cumsum(np.hypot(np.diff(P[:,0]),np.diff(P[:,2])))];S_=np.linspace(0,s[-1],int(s[-1]/4)+1);o=[]
    for v in S_:
        x,y,z=(float(np.interp(v,s,P[:,k])) for k in range(3));a_,b_=tz(x,z);w=part(a_);m=C0+DV*a_+NV*(b_+(-3.9-b_)*w) if w>0 and abs(b_)<40 else (x,z);o+=[round(float(m[0]),2),round(y,2),round(float(m[1]),2)]
    t[1]=o;GS2=o
GS1=next(t[1] for t in C['tracks'] if t[0]=='gs1')
bed=next(r for r in C['rails'] if r['n']=='gst');i=C['rails'].index(bed)
def ribbon(p,name): return dict(bk=0,w=5.4,t=2,n=name,o=[],p=[v for k in range(0,len(p),3) for v in(p[k],round(p[k+1]-.02*(name=='gsb'),2),p[k+2],round(p[k+1],1))])
C['rails'][i:i+1]=[ribbon(GS1,'gst'),ribbon(GS2,'gsb')]
H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10;sx=(C['ext'][2]-C['ext'][0])/(C['nx']-1);L1=LineString([(GS1[k],GS1[k+2]) for k in range(0,len(GS1),3)]);Lg=LineString([(GS2[k],GS2[k+2]) for k in range(0,len(GS2),3)]);yy=float(np.median(GS2[1::3][-60:]))
for j in range(C['nz']):
    zc=C['ext'][1]+j*sx
    if not 1040<zc<1240: continue
    for i_ in range(C['nx']):
        xc=C['ext'][0]+i_*sx
        if 1040<xc<1262 and (Lg.distance(Point(xc,zc))<7.5 or L1.distance(Point(xc,zc))<5.4) and H[j,i_]>36.2: H[j,i_]=36.2
C['h']=(H*10).round().astype(int).ravel().tolist()
hide(next(k for k,b in enumerate(C['b']) if b[3]>0 and abs(b[4][0]-1125.5)<.1 and abs(b[4][1]-1139.9)<.1))
at=lambda t,o: tuple(C0+DV*t+NV*o)
STN=[Polygon([at(-3,-6.5),at(80,-6.5),at(80,11),at(-3,11)]),Polygon([at(1,0),at(16,0),at(16,30),at(-8,30)]),LineString([(GS2[k],GS2[k+2]) for k in range(0,len(GS2),3)]).buffer(3.4)]
Gd=cv2.imread('site/ground.png');X0,Z0,X1,Z1=C['ext'];qq=lambda R:np.int32([[(x-X0)*Gd.shape[1]/(X1-X0)*16,(z-Z0)*Gd.shape[0]/(Z1-Z0)*16] for x,z in R])
for R,c in(([at(-12,-8),at(120,-8),at(120,6),at(-12,6)],(0,0,0)),([at(2,14.5),at(15,14.5),at(17,21),at(12,29),at(2,31),at(-5,27),at(-4,17)],(255,0,0))):
    m=np.zeros(Gd.shape[:2],np.uint8);cv2.fillPoly(m,[qq(R)],255,cv2.LINE_AA,4);w=(m/255.)[...,None];Gd=(Gd*(1-w)+np.array(c,float)*w).round().astype(np.uint8)
cv2.imwrite('site/ground.png',Gd);C['folk']=[v for k in range(0,len(C['folk']),3) if not STN[0].covers(Point(C['folk'][k],C['folk'][k+2])) for v in C['folk'][k:k+3]]
C['parked']=[v for k in range(0,len(C['parked']),4) if not any(s.covers(Point(C['parked'][k],C['parked'][k+2])) for s in STN) for v in C['parked'][k:k+4]]
# roof trims kept from the outlines replaced here
Zo=[box(-245,-812,-190,-740),Polygon([(494,-718),(530,-724),(576,-672),(560,-664),(506,-664)]),box(160,-708,312,-672),box(190,-750,288,-726),box(116,-704,147,-678),box(-24,-584,34,-540)]
k=len(C['eave']);C['eave']=[e for e in C['eave'] if not any(q.covers(Point((e[0]+e[2])/2,(e[1]+e[3])/2)) for q in Zo)];print('old roof trims removed',k-len(C['eave']))
# ---------- trees that cut into walls, and those on the city side of the motorway footbridge
polys=[Polygon(np.array(b[4]).reshape(-1,2)).buffer(0) for b in C['b'] if b[3]>=0]+[Polygon([(-195,-754),(-196.5,-792),(-227,-792),(-222,-747),(-205,-747)]),Polygon([(497,-711),(515,-717),(540,-672),(520,-664),(506,-675)])]
T=STRtree(polys);feet=[LineString([(f[i],f[i+2]) for i in range(0,len(f),3)]) for f in C['foot']];FT=STRtree(feet);tracks=[LineString([(t[1][i],t[1][i+2]) for i in range(0,len(t[1]),3)]) for t in C['tracks']];TT=STRtree(tracks)
near=lambda tree,L,p,r: any(L[i].distance(p)<r for i in tree.query(p.buffer(r)))
for key in('trees','trees0'):
    A=C[key];o=[];n=0
    for i in range(0,len(A),4):
        x,z,y,h=A[i:i+4];p=Point(x,z);w=min(5.2,1.3+h*.27)
        if (-136<x<-64 and -815<z<-698) or any(s.distance(p)<w*.7 for s in STN) or near(T,polys,p,w*.5) or near(FT,feet,p,1.6+w*.45) or near(TT,tracks,p,2.2): n+=1
        else: o+=A[i:i+4]
    C[key]=o;print(key,'trees taken away',n,'left',len(o)//4)
# ---------- parked cars: none on a railway, none on a steep bank
RL=[LineString([(r['p'][i],r['p'][i+2]) for i in range(0,len(r['p']),4)]) for r in C['rails']];A=C['parked'];o=[];n=[0,0]
for i in range(0,len(A),4):
    x,y,z,a=A[i:i+4];p=Point(x,z);q=[g0(x+dx,z+dz,1) for dx,dz in((-3,0),(3,0),(0,-3),(0,3))]
    if any(t.distance(p)<4.2 and abs(y-min(zip([math.hypot(T_[1][k]-x,T_[1][k+2]-z) for k in range(0,len(T_[1]),3)],T_[1][1::3]))[1])<4 for t,T_ in zip(tracks,C['tracks'])): n[0]+=1
    elif max(q)-min(q)>1.7: n[1]+=1
    else: o+=A[i:i+4]
C['parked']=o;print('cars off the railway',n[0],'off banks',n[1],'left',len(o)//4)
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
