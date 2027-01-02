"""Roads, paths and kinds of ground for the added parts of the map, read from the OpenStreetMap picture frames.py laid out (© OpenStreetMap contributors). Run by hand: python3 moor_roads.py moor|heaton; writes net.pkl and ground classes beside the picture."""
import cv2,json,math,sys,pickle,numpy as np,sknw
from skimage.morphology import skeletonize
from shapely.geometry import LineString
k=sys.argv[1];O=f'/home/claude/city5/{k}/';m=json.load(open(O+'meta.json'));s=.4284906;u=s*2
I=cv2.imread(O+'osm.png')[...,::-1];I=cv2.resize(I,(I.shape[1]//2,I.shape[0]//2),interpolation=cv2.INTER_AREA).astype(np.int16);H,W=I.shape[:2]
near=lambda c,q:(np.abs(I-np.array(c,np.int16)).max(2)<=q);el=lambda n:cv2.getStructuringElement(2,(n,n));mo=lambda a,o,n:cv2.morphologyEx(a.astype(np.uint8),o,el(n))
TR=near((249,178,156),20)|near((232,146,162),20);PR=near((252,214,164),18);SE=near((247,250,191),16);WH=(I.min(2)>=249)
big=mo(TR|PR|SE,cv2.MORPH_OPEN,3);w=mo(WH,cv2.MORPH_OPEN,3);r=big|w
dark=cv2.dilate((((I.max(2)<175))|((I.max(2)-I.min(2)>70)&(I.min(2)<150))).astype(np.uint8),np.ones((5,5),np.uint8))
L=61;f=np.zeros_like(r)                       # close the gaps where names and arrows lie along a road
for t in np.arange(0,180,5):
    K=np.zeros((L,L),np.uint8);c=L//2;dx,dy=math.cos(math.radians(t))*c,math.sin(math.radians(t))*c;cv2.line(K,(round(c-dx),round(c-dy)),(round(c+dx),round(c+dy)),1,1);f|=cv2.morphologyEx(r,cv2.MORPH_CLOSE,K)
bld=mo(near((217,208,201),7)|near((197,185,175),7)|near((196,182,171),6),cv2.MORPH_OPEN,3)
r=r|(f&dark&(1-cv2.dilate(bld,np.ones((3,3),np.uint8))));r=mo(r,cv2.MORPH_CLOSE,3);r=mo(r,cv2.MORPH_OPEN,4);r=(cv2.GaussianBlur(r.astype(np.float32),(0,0),1.2)>.5).astype(np.uint8)
n,l,st,_=cv2.connectedComponentsWithStats(1-r)
for i in range(1,n):
    if st[i,4]*u*u<60 : r[l==i]=1
n,l,st,_=cv2.connectedComponentsWithStats(r);r[np.isin(l,[i for i in range(1,n) if max(st[i,2],st[i,3])*u<30])]=0
wd=cv2.distanceTransform(r,cv2.DIST_L2,5)*2*u;g=sknw.build_sknw(skeletonize(r>0).astype(np.uint16),multi=True);P=lambda p:(p[1]*u-m['CX']*s,p[0]*u-m['CY']*s)
import networkx as nx
ch=True
while ch:                                     # whiskers
    ch=False
    for a,b,q in list(g.edges(keys=True)):
        if a!=b and min(g.degree(a),g.degree(b))==1 and g[a][b][q]['weight']*u<max(13,.9*float(np.median(wd[g[a][b][q]['pts'][:,0],g[a][b][q]['pts'][:,1]])+1) if len(g[a][b][q]['pts']) else 13) and max(g.degree(a),g.degree(b))>1: g.remove_edge(a,b,q);ch=True
    for v in list(g.nodes):
        if g.degree(v)==0: g.remove_node(v)
    for v in list(g.nodes):                   # join through points where only two roads meet
        if g.degree(v)==2:
            e=list(g.edges(v,keys=True))
            if len(e)==2 and e[0][1]!=v and e[1][1]!=v:
                x,y=e[0][1],e[1][1];A=g[v][x][e[0][2]]['pts'];B=g[v][y][e[1][2]]['pts'];o=g.nodes[v]['o']
                if len(A) and np.hypot(*(A[0]-o))<np.hypot(*(A[-1]-o)): A=A[::-1]
                if len(B) and np.hypot(*(B[-1]-o))<np.hypot(*(B[0]-o)): B=B[::-1]
                wt=g[v][x][e[0][2]]['weight']+g[v][y][e[1][2]]['weight'];g.remove_node(v);g.add_edge(x,y,pts=np.vstack([A.reshape(-1,2),o[None].astype(int),B.reshape(-1,2)]).astype(int),weight=wt) if x!=y or wt*u>60 else None;ch=True
cls=np.where(TR,1,np.where(PR,2,np.where(SE,4,0)));E=[]
for a,b,q in g.edges(keys=True):
    p=g[a][b][q]['pts'];oa,ob=g.nodes[a]['o'],g.nodes[b]['o']
    if len(p) and np.hypot(*(p[0]-oa))>np.hypot(*(p[-1]-oa)) and a!=b: p=p[::-1]
    c=cls[p[:,0],p[:,1]] if len(p) else np.zeros(1,int);c=c[c>0];kd=int(np.bincount(c).argmax()) if len(p) and len(c)>.3*len(p) else 0
    w_=float(np.percentile(wd[p[:,0],p[:,1]],45)) if len(p) else 6;pts=[P(oa)]+[P(t) for t in p[2:-2]]+[P(ob)];ln=LineString(pts).simplify(1.0)
    E.append([int(a),int(b),round(w_,1),kd,[(round(x,1),round(z,1)) for x,z in ln.coords]])
pickle.dump(dict(E=E,mask=r),open(O+'net.pkl','wb'));print('roads',len(E),round(sum(LineString(e[4]).length for e in E)/1000,1),'km')
# paths: red dots and blue dashes
red=((I[...,0]-I[...,1]>45)&(I[...,0]>215)&(I[...,0]-I[...,2]>30)&~TR&~PR);blu=(I[...,2]-I[...,0]>90)&(I[...,2]-I[...,1]>70)
def path(a,n_,least):
    a=a&(r==0);b=np.zeros((H,W),np.uint8)
    for t in np.arange(0,180,7.5):
        K=np.zeros((n_,n_),np.uint8);c=n_//2;dx,dy=math.cos(math.radians(t))*c,math.sin(math.radians(t))*c;cv2.line(K,(round(c-dx),round(c-dy)),(round(c+dx),round(c+dy)),1,1);b|=cv2.morphologyEx(a.astype(np.uint8),cv2.MORPH_CLOSE,K)
    b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8));G=sknw.build_sknw(skeletonize(b>0).astype(np.uint16));o=[]
    n,l,st,_=cv2.connectedComponentsWithStats(b)
    for x,y,e in G.edges(data=True):
        q=e['pts'];i=l[q[len(q)//2][0],q[len(q)//2][1]] if len(q) else 0
        if i and max(st[i,2],st[i,3])*u>least and e['weight']*u>7:
            ln=LineString([P(G.nodes[x]['o'])]+[P(t) for t in q]+[P(G.nodes[y]['o'])]) if np.hypot(*(q[0]-G.nodes[x]['o']))<=np.hypot(*(q[-1]-G.nodes[x]['o'])) else LineString([P(G.nodes[y]['o'])]+[P(t) for t in q]+[P(G.nodes[x]['o'])])
            o.append([(round(a_,1),round(b_,1)) for a_,b_ in ln.simplify(1.2).coords])
    return o
R_,B_=path(red,9,40),path(blu,13,60);print('paths',len(R_),round(sum(LineString(q).length for q in R_)/1000,1),len(B_),round(sum(LineString(q).length for q in B_)/1000,1))
# ground: 1 grass, 2 wood, 3 allotment, 4 water, 5 town, 6 car park, 7 sand, 8 pitch, 9 marsh, 10 school/yard, 11 railway land, 0 other
C=np.zeros((H,W),np.uint8)
for i,cs in((1,[((205,235,176),9),((200,250,204),9),((222,246,192),9),((199,233,172),12),((223,252,226),9),((189,219,154),12),((207,237,165),9),((170,203,175),9)]),(2,[((173,209,158),9),((157,202,138),8)]),(3,[((201,225,191),8),((193,217,183),8)]),(4,[((170,211,223),8)]),(5,[((224,223,223),4),((242,239,233),5),((255,214,209),9),((255,223,217),6),((235,219,232),9),((199,199,180),8),((217,208,201),7)]),(6,[((238,238,238),2)]),(7,[((245,233,198),9)]),(8,[((170,224,203),9),((136,224,190),9),((138,226,192),10)]),(10,[((255,255,229),5)])):
    for c,q in cs: C[near(c,q)]=i
M_=(C==0)|cv2.dilate(dark,np.ones((3,3),np.uint8))>0;M_=(C==0)
from scipy import ndimage as nd
C=C[tuple(nd.distance_transform_edt(M_,return_distances=False,return_indices=True))];C=cv2.medianBlur(C,5);print({i:round((C==i).sum()*u*u/1e4,1) for i in range(12)})
pickle.dump(dict(red=R_,blue=B_,cls=C,bld=bld),open(O+'land.pkl','wb'))
v=np.array([(255,255,255),(160,200,140),(90,140,90),(140,160,110),(150,190,220),(225,220,210),(200,200,210),(240,220,150),(120,210,180),(1,1,1),(250,250,210),(1,1,1)],np.uint8)[C];v[bld>0]=(170,120,100);v=v[...,::-1].copy();Q=lambda p:np.int32([((x/s+m['CX'])/2*2,(z/s+m['CY'])/2*2) for x,z in p])
v=cv2.resize(v,None,fx=2,fy=2,interpolation=0)
for e in E: cv2.polylines(v,[Q(e[4])],False,(60,60,60),max(2,int(e[2]/s)));
for e in E:
    cv2.polylines(v,[Q(e[4])],False,(0,0,255),3)
    for t in(0,-1): cv2.circle(v,tuple(map(int,Q([e[4][t]])[0])),7,(0,255,255),-1)
for q in R_: cv2.polylines(v,[Q(q)],False,(0,90,255),3)
for q in B_: cv2.polylines(v,[Q(q)],False,(255,0,0),3)
cv2.imwrite('/tmp/r0.png',v);cv2.imwrite('/tmp/r1.jpg',cv2.resize(v,None,fx=.28,fy=.28,interpolation=3))
