"""The bottom of Byker Bank: the road bridge over the Ouseburn made whole, and room cleared for the west end of the Byker Wall. Drawn by byker.js."""
import json,numpy as np
from shapely.geometry import Point,Polygon,LineString
from shapely.prepared import prep
C=json.load(open('site/city.json'));N=C['net'];R=lambda v,n=2:round(float(v),n)
O=np.array([970.,-572.]);d=np.array([.651,-.759]);n=np.array([.759,.651]);TY=[(4,6.35),(8,6.08),(12,5.9),(18,5.75),(28,5.68),(44,5.7),(56,5.8),(64,5.86),(70,6.0),(76,6.35),(80,6.62),(84,6.95)]
yy=lambda t:float(np.interp(t,[a for a,_ in TY],[b for _,b in TY]))
C['decks']=[k for k in C['decks'] if not(abs(k['x']-985.81)<1 and abs(k['z']+618.26)<1)]
p=C['piers'];C['piers']=[v for i in range(0,len(p),4) if not(abs(p[i]-992.3)<.5 and abs(p[i+1]+599.8)<.5) for v in p[i:i+4]]
def lay(i,a,b):                                    # carriageway down the middle of the bridge
    q=np.array(N[i][5]).reshape(-1,3);k=len(q)
    for j,t in enumerate(np.linspace(a,b,k)):
        if (j==0 and a in KEEP) or (j==k-1 and b in KEEP): continue
        c=O+d*t+n*3.4;q[j]=[c[0],yy(t)+.06,c[1]]
    N[i][5]=[R(v) for v in q.ravel()]
KEEP=(82,8);lay(1102,66,82);lay(254,66,40);lay(1001,40,9)
q=np.array(N[255][5]).reshape(-1,3);c=O+d*9+n*3.4;q[0]=[c[0],yy(9)+.06,c[1]];N[255][5]=[R(v) for v in q.ravel()]
C['byk']={'o':[970,-572],'d':d.tolist(),'n':n.tolist(),'ty':TY}
A=np.array([1156.2,-717.2]);B=np.array([1224,-781]);u=(B-A)/np.hypot(*(B-A));w=np.array([u[1],-u[0]]);S1=Polygon([tuple(A-w*6.5-u),tuple(B-w*6.5),tuple(B+w*7.5),tuple(A+w*7.5-u)])
S2=LineString([(1228,-783.5),(1231.8,-788.5),(1236,-792.8),(1241.5,-796.3),(1248,-798.6),(1255,-799),(1262,-797.8),(1267,-795),(1273,-791)]).buffer(6.2,cap_style=2)
W=S1.union(S2);gone=[]
for i,b in enumerate(C['b']):
    if b[3]<0: continue
    P=Polygon(np.array(b[4],float).reshape(-1,2)).buffer(0)
    if P.is_empty or not P.intersects(W): continue
    f=P.intersection(W).area/P.area;print('wall',i,b[:2],b[3],round(f,2))
    if f>.4: b[3]=-1;gone.append(i);W=W.union(P)
for i,b in enumerate(C['b']):                      # the low houses behind are homes, not shops
    x,z=np.array(b[4],float).reshape(-1,2).mean(0)
    if x>1160 and -790<z<-560 and b[1]-b[0]<12: C['kd'][str(i)]=[1,2,1,1][i%4]
G=prep(W.buffer(1.5));Y=prep(Polygon([tuple(O+d*t+n*o) for t,o in((4,-6),(84,-6),(84,13),(4,13))]));C['eave']=[e for e in C['eave'] if not G.contains(Point((e[0]+e[2])/2,(e[1]+e[3])/2))]
for key,m,ix,iz in(('trees',4,0,1),('trees0',4,0,1),('parked',4,0,2),('folk',3,0,2)):
    A_=C[key];C[key]=[v for i in range(0,len(A_),m) if not(G.contains(Point(A_[i+ix],A_[i+iz])) or Y.contains(Point(A_[i+ix],A_[i+iz]))) for v in A_[i:i+m]]
# ---------- Gateshead: West Street outside the Metro is for people, Jackson Street runs through, and stubs that only cluttered the junctions go
import cv2
from shapely.ops import unary_union
_m=json.load(open('/home/claude/city3/meta.json'));_G=np.load('/home/claude/city3/G.npy',mmap_mode='r');X0,Z0,X1,Z1=C['ext']
def g_(x,z,r=3):
    i,j=int(round(x/.4284906+_m['CX'])),int(round(z/.4284906+_m['CY']));return float(np.nanmedian(_G[j-r:j+r+1,i-r:i+r+1]))
D_={687,699,701,971,716,757,1135,764,1137,660,657,632};L_=lambda e:LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]])
# ---------- the Redheugh Bridge as surveyed: metres along the old straight line, metres to its north-east side; it bends into Scotswood Road
RO=[(7,-8.4),(14,-6.1),(24,-3.1),(36,0),(48,2.9),(60,4.9),(72,6),(84,6.7),(108,6.7),(168,6.3),(264,5.5),(360,4.2),(456,3.1),(552,2.2),(640,1.3),(702.06,0)];C['br']['redheugh']['o']=RO
a_,b_=np.array(C['br']['redheugh']['a']),np.array(C['br']['redheugh']['b']);l_=np.hypot(*(b_-a_));dd=(b_-a_)/l_;nn_=np.array([dd[1],-dd[0]])
for i,e in enumerate(N):
    q=np.array(e[5],float).reshape(-1,3);f0,f1=q[0,[0,2]],q[-1,[0,2]]
    if np.hypot(*(f0-[-1068.7,284.8]))<2 and np.hypot(*(f1-[-962.8,431.8]))<2: D_.add(i);print('stray road beside the Redheugh Bridge gone',i)
    if np.hypot(*(f1-b_))<3 and l_-60<np.hypot(*np.diff(q[:,[0,2]],axis=0).T).sum()<l_+30:
        for k in range(1,len(q)-1):
            t=float((q[k,[0,2]]-a_)@dd);o=np.interp(t,[v[0] for v in RO],[v[1] for v in RO]);c=a_+dd*t+nn_*o;q[k,0],q[k,2]=c
        e[5]=[R(v) for v in q.ravel()];print('Redheugh traffic moved onto the deck',i)
gone=unary_union([L_(N[i]).buffer(N[i][3]/2+4) for i in D_]);kept=unary_union([L_(e).buffer(e[3]/2+3) for i,e in enumerate(N) if i not in D_ and L_(e).distance(gone)<30]);wipe=gone.difference(kept)
WS=LineString([(118.5,474),(124,496),(131,523),(138,552),(144,577),(152,600),(160.6,626),(162.3,653),(168,673),(170.6,690),(171.3,703)]);pave=WS.buffer(6.2,cap_style=2)
G_=cv2.imread('site/ground.png');q_=lambda P:[np.int32([[(x-X0)*G_.shape[1]/(X1-X0)*16,(z-Z0)*G_.shape[0]/(Z1-Z0)*16] for x,z in P.exterior.coords])]
for g,c in((wipe,(0,0,0)),(pave,(255,0,0))):
    for P in(g.geoms if hasattr(g,'geoms') else [g]): cv2.fillPoly(G_,q_(P),c,cv2.LINE_AA,4)
cv2.imwrite('site/ground.png',G_)
a=np.array(N[730][5]).reshape(-1,3)[0];b=np.array(N[1710][5]).reshape(-1,3)[-1];J=[(228,709),(250,702.5),(280,693.5)];N.append([N[730][0],N[1710][1],0,7,3,[R(v) for p in [a,*[(x,g_(x,z)+.05,z) for x,z in J],b] for v in p]])
def node(x,z): return min(((e[s],p) for e in N for s,p in((0,e[5][:3]),(1,e[5][-3:]))),key=lambda t:np.hypot(t[1][0]-x,t[1][2]-z))
BR=[(-1187,-821),(-1215,-833),(-1240,-843),(-1265,-851),(-1288,-857)];(na,pa),(nb_,pb)=node(*BR[0]),node(*BR[-1]);print('barrack',pa,pb);N.append([na,nb_,0,12.5,2,[R(v) for p in [pa,*[(x,g_(x,z)+.05,z) for x,z in BR[1:-1]],pb] for v in p]])
keep=[i for i in range(len(N)) if i not in D_];mp={i:k for k,i in enumerate(keep)};C['net']=[N[i] for i in keep];C['bo']=[mp[i] for i in C['bo'] if i in mp]
rng=np.random.default_rng(5);C['parked']=[v for i in range(0,len(C['parked']),4) if not pave.contains(Point(C['parked'][i],C['parked'][i+2])) for v in C['parked'][i:i+4]]
for t in rng.uniform(8,WS.length-4,34):
    q=WS.interpolate(t);x,z=q.x+rng.uniform(-3.4,3.4),q.y;C['folk']+=[R(x,1),R(g_(x,z),1),R(z,1)]
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
