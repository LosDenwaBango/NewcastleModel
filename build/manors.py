"""Round Manors station: the student block by the platform, the path to the footbridge, the yards behind New Bridge Street, and level ground round the Keelmen's Hospital."""
import json,numpy as np,cv2
from shapely.geometry import Point,Polygon,LineString
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];nx,nz=C['nx'],C['nz'];st=(X1-X0)/(nx-1);H=np.array(C['h'],float).reshape(nz,nx)/10
def add(ring,lo,hi,roof,kind=None):
    i=len(C['b']);ar=abs(Polygon(ring).area);C['b'].append([lo,hi,0,round(ar),[round(float(v),1) for p in ring for v in p]]);C['rc'].append(roof)
    if kind is not None: C['kd'][str(i)]=kind
# the student block: outline from the map, rust brick
for i in(1346,2583,2584): C['b'][i][3]=-1
iq=[(-22,-576),(-14,-582),(-7,-579),(0,-566),(12,-574),(14,-579),(22,-576),(33,-556),(22,-547),(17,-552),(-5,-541)]
add(iq,29.4,51.9,8,58);C['kd']['1347']=50
# back wings and yards behind the New Bridge Street row, heights from the laser survey
for r,hi,rc,k in[([(180.2,-697),(190.5,-697.6),(190.5,-690.2),(180.2,-690)],45.2,9,45),([(196,-687.3),(202.4,-687.3),(202.4,-683.6),(196,-683.6)],44.4,5,45),([(202.4,-687),(211,-687),(211,-675),(202.4,-675)],48.4,9,1),([(211.1,-687),(225.4,-687),(225.4,-677.6),(211.1,-677.6)],45.4,5,45),([(225.5,-687),(241,-687.4),(241,-681),(225.5,-678.2)],40.6,8,1),([(241.1,-689),(254.5,-688.2),(254.5,-684),(241.1,-682)],44.3,5,45),([(211.1,-677.5),(225.4,-677.5),(225.4,-674.8),(211.1,-674.8)],42,9,1)]: add(r,35.6,hi,rc,k)
# the hospital stands on a level shelf; the lane behind is held back from its windows
K=Polygon([(237,-356.7),(270.5,-381),(242,-418.5),(208.5,-394.2)]);n=0
front=LineString([(237,-356.7),(270.5,-381)])
for j in range(nz):
    for i in range(nx):
        x,z=X0+i*st,Z0+j*st
        if 190<x<290 and -440<z<-340:
            d=K.distance(Point(x,z))
            if d<16 and H[j,i]>22.55:
                t=min(1,max(0,(d-7.5)/8.5));v=22.55*(1-t)+H[j,i]*t
                if v<H[j,i]-.04: H[j,i]=v;n+=1
C['h']=(H*10).round().astype(int).ravel().tolist();print('shelf cells',n)
# footpaths to the station bridge
G=cv2.imread('site/ground.png');kx=G.shape[1]/(X1-X0);kz=G.shape[0]/(Z1-Z0)
P=[[(54,-566.5),(48.5,-567),(43,-569),(37.5,-573.5),(33.5,-579)],[(48.5,-567),(41,-561.5),(34.5,-552.8),(24,-543.4),(10,-536.6),(-3,-536.4),(-12,-546),(-20,-560),(-27,-577)]]
m=np.zeros(G.shape[:2],np.uint8)
for l in P: cv2.polylines(m,[np.int32([[(x-X0)*kx*16,(z-Z0)*kz*16] for x,z in l])],False,255,int(round(1.7*kx)),cv2.LINE_AA,4)
t=(m/255.)[...,None];cv2.imwrite('site/ground.png',(G*(1-t)+np.array([255,0,0.])*t).round().astype(np.uint8))
B=[Polygon(np.array(b[4]).reshape(-1,2)).buffer(1.6) for b in C['b'][-8:]]+[LineString(l).buffer(2.4) for l in P]
for key,k,ix,iz in(('trees',4,0,1),('trees0',4,0,1),('parked',4,0,2)):
    A=C[key];o=[]
    for i in range(0,len(A),k):
        q=Point(A[i+ix],A[i+iz])
        if not any(b.covers(q) for b in B): o+=A[i:i+k]
    print(key,'cleared',(len(A)-len(o))//k);C[key]=o
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
