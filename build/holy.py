"""The Holy Jesus Hospital, City Road: its sunken yard, the bank and wall up to the road, and the car park behind. The buildings themselves are in holy.js."""
import json,cv2,numpy as np
from shapely.geometry import Point,Polygon,LineString
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];st=(X1-X0)/(C['nx']-1);H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10
_m=json.load(open('/home/claude/city3/meta.json'));_G=np.load('/home/claude/city3/G.npy',mmap_mode='r')
def smp(x,z,r=3):
    i,j=int(round(x/.4284906+_m['CX'])),int(round(z/.4284906+_m['CY']));return float(np.nanmedian(_G[j-r:j+r+1,i-r:i+r+1]))
R=lambda v,n=2:round(float(v),n)
O=np.array([-117.3,-387.3]);U=np.array([.9363,-.3512]);V=np.array([.3512,.9363]);L=55.5        # along the front, and out from it
P=lambda t,o:tuple(O+U*t+V*o)
def loc(x,z): d=np.array([x,z])-O;return d@U,d@V
for i in(2297,3244): C['b'][i][3]=-1
C['eave']=[e for e in C['eave'] if not(-126<e[0]<-60 and -412<e[1]<-385)]
C['kd']['393']=49                                                # the Manors multi-storey is a concrete car park, not a row of shops
# City Road climbs from the railway bridge to the roundabout
CR=[(-54.5,23.4,-400.9),(-66.5,23.9,-396.8),(-78.5,24.7,-392.7),(-90.5,25.4,-388.6),(-102.5,26.2,-384.5),(-114.5,27.2,-380.4)]
e=C['net'][340][5]
for i in range(0,len(e),3):
    k_=1.4*min(1,max(0,min(np.hypot(e[i]+54.5,e[i+2]+400.9),np.hypot(e[i]+114.5,e[i+2]+380.4))/12));e[i+1]=R(np.interp(e[i],[p[0] for p in CR[::-1]],[p[1] for p in CR[::-1]]));e[i]=R(e[i]+V[0]*k_);e[i+2]=R(e[i+2]+V[1]*k_)
CR=[(a,b,c) for a,b,c in np.array(e).reshape(-1,3)[::1 if e[0]>-80 else -1].tolist()]
if C['net'][1266][0]==952: C['net'][1266][5][1]=23.4
RD=[(LineString([(a,c) for a,b,c in CR]),np.array(CR))]
q=np.array(C['net'][357][5]).reshape(-1,3);RD.append((LineString(q[:,[0,2]]),q));q=np.array([(-129.7,28.1,-399.4),(-127,27.8,-392.4),(-125.5,27.6,-383.3),(-126.5,27.4,-374.9),(-128.2,27.3,-370.9)]);RD.append((LineString(q[:,[0,2]]),q))
def road(x,z):
    p=Point(x,z);d,y=min((l.distance(p),float(np.interp(l.project(p),np.r_[0,np.cumsum(np.hypot(np.diff(a[:,0]),np.diff(a[:,2])))],a[:,1]))) for l,a in RD);return d,y
W=[(1.5,.05),(1.7,4.6),(7,5.3),(20,6.5),(30,6.5),(36,5.2),(44,4)]            # the wall between yard and street
wo=lambda t:float(np.interp(t,[a for a,b in W[1:]],[b for a,b in W[1:]]))
LANE=LineString([(-57.5,-401.5),(-59.6,-410),(-63.6,-418),(-69,-424.6),(-76,-429.5)])
def level(x,z):
    t,o=loc(x,z);d,y=road(x,z);g=smp(x,z)
    if t<(1 if o<1 else -.4) and o>-14.2: return y if d<9 else 27.9 if o<2 else y+(g-y)*min(1,(d-9)/6)
    if o>1 or t>L-1:
        k=min(1,max(0,(t-42)/7));w=wo(min(t,44));yard=22.95+.35*min(1,max(0,(t-46)/8))
        if t<44: hi=o>w+3.5;v=y if hi else yard
        else: v=yard+(y-yard)*min(1,max(0,(o-.8)/6)) if o>0 else yard
        if v==y and d>6.4: v=y+(g-y)*min(1,(d-6.4)/6)
        if o<-2 and t>L: v=g if LANE.distance(Point(x,z))>3 else max(g,23.2)
        if d<5.6: v=y
        return v
    if o>-15: return 22.95 if t>11 or o>-7 else 22.6
    return g
f=next(c for c in C['cuts'] if c['n']=='cut');h=f['h'];n=0
def coarse(x,z):
    a,b=(x-X0)/st,(z-Z0)/st;i,j=int(a),int(b);u,v=a-i,b-j;return float((H[j,i]*(1-u)+H[j,i+1]*u)*(1-v)+(H[j+1,i]*(1-u)+H[j+1,i+1]*u)*v)
new={}
for j in range(f['nz']):
    z=f['z']+j*f['s']
    if not -427<z<-364: continue
    for i in range(f['nx']):
        x=f['x']+i*f['s'];t,o=loc(x,z)
        if not(-126<x<-50) or (x<-118 and o<-14): continue
        old=h[j*f['nx']+i];v=level(x,z);e_=min(1,max(0,min(x+126,-50-x,z+427,-364-z)/7));e_=e_*e_*(3-2*e_)
        b=old/10 if old>-900 else coarse(x,z)+.1
        if x<-116 and o>-14: e_=1 if z<-372 else e_
        new[j*f['nx']+i]=int(round((b*(1-e_)+v*e_)*10));n+=1
for k,v in new.items(): h[k]=v
C['holy']={'w':[[R(P(t,o)[0]),R(P(t,o)[1]),R(road(*P(t,o+2))[1]+.05 if o>4 else 27.6)] for t0,o0,t1,o1 in[(*W[i],*W[i+1]) for i in range(len(W)-1)] for t,o in[(t0+(t1-t0)*k/4,o0+(o1-o0)*k/4) for k in range(4)]]+[[R(P(*W[-1])[0]),R(P(*W[-1])[1]),R(road(*P(44,6))[1]+.05)]]}
# paint: the yard flagged, the lane up beside the tower, nothing left of the old blocks' shadows
G=cv2.imread('site/ground.png');k=G.shape[1]/(X1-X0);qq=lambda T,l:np.int32([[(x-X0)*T.shape[1]/(X1-X0)*16,(z-Z0)*T.shape[0]/(Z1-Z0)*16] for x,z in l])
yard=[P(0,-7),P(.2,4.6),P(7,5.3),P(20,6.5),P(30,6.5),P(36,5.2),P(44,4),P(56,3),P(56,0),P(L,-6),P(L,0),P(0,0)]
cv2.fillPoly(G,[qq(G,[P(0,-1),P(.2,4.6),P(7,5.3),P(20,6.5),P(30,6.5),P(36,5.2),P(44,4),P(56,3.4),P(57,-1)])],(255,0,0),cv2.LINE_AA,4)
cv2.polylines(G,[qq(G,LANE.coords)],False,(255,0,0),int(round(7.4*k)),cv2.LINE_AA,4);cv2.polylines(G,[qq(G,LANE.coords)],False,(0,0,255),int(round(4.6*k)),cv2.LINE_AA,4)
cv2.polylines(G,[qq(G,[(a,c) for a,b,c in CR])],False,(0,0,255),int(round(7.7*k)),cv2.LINE_AA,4)
cv2.imwrite('site/ground.png',G)
T=cv2.imread('site/ground2.png');cv2.fillPoly(T,[qq(T,[P(-3,8),P(60,8),P(60,-16),P(-3,-18)])],(0,0,0),cv2.LINE_AA,4);cv2.imwrite('site/ground2.png',T)
# trees and cars: off the building, the wall and the lane; the big tree by the pavement and the ones in the car park put in
BL=Polygon([P(-2,8.5),P(58,8.5),P(58,-14.5),P(-2,-15)]);LB=LANE.buffer(3.4)
for key,m,ix,iz in(('trees',4,0,1),('trees0',4,0,1),('parked',4,0,2),('folk',3,0,2)):
    A=C[key];o=[]
    for i in range(0,len(A),m):
        p=Point(A[i+ix],A[i+iz])
        if BL.covers(p) or LB.covers(p): continue
        o+=A[i:i+m]
    C[key]=o
for x,z,y,s in((*P(37.5,8),24.7,5.6),(*P(31.5,8.7),25.1,4.6),(-103,-411,23.3,7),(-96,-419,23.8,8),(-111,-420,23.3,6)): C['trees']+=[R(x),R(z),R(y),s]
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False);print('hospital ground',n)
