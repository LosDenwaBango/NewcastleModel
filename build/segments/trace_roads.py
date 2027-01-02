"""Traces the roads of the surrounding city from six ordinary OpenStreetMap views (© OpenStreetMap contributors) into sketch_roads.json. Run by hand; needs the views."""
import cv2,json,math,glob,sys,numpy as np,sknw
from skimage.morphology import skeletonize
from shapely.geometry import LineString,Point
m=json.load(open('/home/claude/city3/meta.json'));n=256*2**18*.8;s0=.4284906
D='/tmp/claude-tool-results/55fdb3d4-62a5-589c-860c-0b5930122064/'
V=[('xdfir2',-2400,-2700),('dk4jdb',1500,-2700),('6udoaa',-2400,-240),('4di5x0',1500,-240),('yjf5kq',-2400,2220),('ej72vn',1500,2220),('ryrsli',-2400,-5160),('acfv7n',1500,-5160)]
U=1.6;X0,Z0,X1,Z1=-4300,-5100,3330,3400;W,H=int((X1-X0)/U),int((Z1-Z0)/U);M=np.full((H,W,3),255,np.uint8);got=np.zeros((H,W),np.uint8)
assert 1
px=156543.034*math.cos(math.radians(54.97))/2**15/.8*1.0
for k,x,z in V:
    p=glob.glob(D+f'*{k}*');im=cv2.imread(p[0]);h,w=im.shape[:2];sc=w/1910 if w<1900 else 1
    ok=np.ones((h,w),np.uint8);ok[:46]=0;ok[:86,:282]=0;ok[46:335,1486:]=0;ok[770:,1168:]=0;ok[750:,:80]=0;ok[:,-4:]=0
    T=np.float32([[px/U,0,(x-X0)/U-(w/2)*px/U],[0,px/U,(z-Z0)/U-((44+h)/2)*px/U]]);I=cv2.warpAffine(im,T,(W,H),flags=cv2.INTER_CUBIC);K=cv2.warpAffine(ok,T,(W,H),flags=0)
    q=(K>0)&(got==0)
    if got.any():                         # nudge on to the views already laid
        r=(K>0)&(got>0);ys,xs=np.where(r)
        if len(ys)>5000:
            a,b,c,d=ys.min(),ys.max(),xs.min(),xs.max();A=cv2.cvtColor(I[a:b,c:d],6).astype(np.float32);B=cv2.cvtColor(M[a:b,c:d],6).astype(np.float32);R=r[a:b,c:d];A[~R]=0;B[~R]=0;(dx,dy),_=cv2.phaseCorrelate(A,B,cv2.createHanningWindow(A.shape[::-1],cv2.CV_32F));print(k,'nudge',round(dx,1),round(dy,1))
            if abs(dx)+abs(dy)<14: T[:,2]+=[dx,dy];I=cv2.warpAffine(im,T,(W,H),flags=cv2.INTER_CUBIC);K=cv2.warpAffine(ok,T,(W,H),flags=0);q=(K>0)&(got==0)
    M[q]=I[q];got[q]=1
cv2.imwrite('/tmp/sur.png',M);print('covered',round(got.mean()*100,1),'%',w,h)
# how well does it sit on the careful map? compare with that map's own picture
I=M[...,::-1].astype(np.int16);near=lambda c,q:(np.abs(I-np.array(c,np.int16)).max(2)<=q)
big=(near((232,146,162),26)|near((249,178,156),22)|near((252,214,164),22)).astype(np.uint8);yel=near((247,250,191),20).astype(np.uint8);wht=(I.min(2)>=244).astype(np.uint8)
el=lambda k:cv2.getStructuringElement(2,(k,k));wht=cv2.morphologyEx(wht,cv2.MORPH_OPEN,el(3));r=big|yel|wht
dark=((I.max(2)<165)).astype(np.uint8);dark=cv2.dilate(dark,np.ones((3,3),np.uint8))
f=np.zeros_like(r);L=31                    # bridge the names written along the roads
for t in np.arange(0,180,10):
    K=np.zeros((L,L),np.uint8);c=L//2;dx,dy=math.cos(math.radians(t))*c,math.sin(math.radians(t))*c;cv2.line(K,(round(c-dx),round(c-dy)),(round(c+dx),round(c+dy)),1,1);f|=cv2.morphologyEx(r,cv2.MORPH_CLOSE,K)
r=r|(f&dark);r=cv2.morphologyEx(r,cv2.MORPH_CLOSE,el(3));r=cv2.morphologyEx(r,cv2.MORPH_OPEN,el(3))
k,l,st,_=cv2.connectedComponentsWithStats(1-r)
bd=cv2.dilate(big|yel,np.ones((5,5),np.uint8))
for i in range(1,k):
    if st[i,4]<40: r[l==i]=1
    elif st[i,4]<420 and max(st[i,2],st[i,3])<42:      # a name or number plate lying on a main road
        x,y,w_,h_=st[i,:4];a=l[max(0,y-2):y+h_+2,max(0,x-2):x+w_+2]==i;e=cv2.dilate(a.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)&~a
        if bd[max(0,y-2):y+h_+2,max(0,x-2):x+w_+2][e].mean()>.7: r[max(0,y-2):y+h_+2,max(0,x-2):x+w_+2][a]=1
k,l,st,_=cv2.connectedComponentsWithStats(r);r[np.isin(l,[i for i in range(1,k) if max(st[i,2],st[i,3])<45])]=0
G=sknw.build_sknw(skeletonize(r>0).astype(np.uint16));
bw0=cv2.dilate(big|yel,el(5))
for _ in range(2):
    for a,b in list(G.edges()):
        q=G[a][b]['pts'];bg=len(q)>0 and bw0[q[:,0],q[:,1]].mean()>.5
        if G[a][b]['weight']<(30 if bg else 14) and (G.degree(a)==1 or G.degree(b)==1): G.remove_edge(a,b)
from shapely.ops import linemerge,nearest_points
from shapely.strtree import STRtree
bw=cv2.dilate(big,el(5));yw=cv2.dilate(yel,el(5));cls={12:[],9:[],6.5:[]}
for a,b,e in G.edges(data=True):
    q=e['pts'];p=np.vstack([G.nodes[a]['o'],q,G.nodes[b]['o']])[:,::-1].astype(float)
    B=bw[q[:,0],q[:,1]].mean() if len(q) else 0;Y=yw[q[:,0],q[:,1]].mean() if len(q) else 0;cls[12 if B>.5 else 9 if Y>.5 else 6.5].append(LineString(p))
L=[]
for w,ls in cls.items():                     # one run from junction to junction, then smoothed
    g=linemerge(ls) if len(ls)>1 else ls[0]
    for l in(g.geoms if hasattr(g,'geoms') else [g]):
        n=max(2,int(l.length/2));p=np.array([l.interpolate(k/n,True).coords[0] for k in range(n+1)]);R=min(9 if w>7 else 5,n//3)
        if R>0:
            pp=np.vstack([2*p[0]-p[R:0:-1],p,2*p[-1]-p[-2:-R-2:-1]]);k=np.hanning(2*R+3)[1:-1];k/=k.sum();p=np.stack([np.convolve(pp[:,i],k,'valid') for i in(0,1)],1)
        L.append([w,p])
# loose ends: carried on to another loose end facing them, or to the road straight ahead
def loose():
    c={}
    for i,(w,p) in enumerate(L):
        for e in(0,-1): c.setdefault(tuple(np.round(p[e]).astype(int)),[]).append((i,e))
    o=[]
    for v in c.values():
        if len(v)==1:
            i,e=v[0];p=L[i][1]
            if len(p)<5: continue
            a=p[e];b=p[min(len(p)-1,7)] if e==0 else p[max(-len(p),-8)];u=a-b;o.append((i,a,u/max(1e-6,np.hypot(*u))))
    return o
E_=loose();cand=[];T_=STRtree([Point(a) for _,a,_ in E_])
for i,(a,o,u) in enumerate(E_):
    for j in T_.query(Point(o).buffer(75)):
        if j<=i: continue
        b,p,v_=E_[j];d=p-o;D_=np.hypot(*d)
        if D_<1 or a==b: continue
        c1,c2=(d/D_)@u,-(d/D_)@v_;main=L[a][0]>7 and L[b][0]>7;lim=(.55 if D_<62 else .97) if main else .97 if D_>40 else .86
        if c1>lim and c2>lim: cand.append((D_*(3-c1-c2)*(.5 if main else 1),i,j))
used=set();nj=0
for _,i,j in sorted(cand):
    if i in used or j in used: continue
    used|={i,j};L.append([max(L[E_[i][0]][0],L[E_[j][0]][0]) if L[E_[i][0]][0]==L[E_[j][0]][0] else 6.5,np.array([E_[i][1],E_[j][1]])]);nj+=1
LS=[LineString(p) for _,p in L];T_=STRtree(LS);nt=0
for i,(a,o,u) in enumerate(E_):
    if i in used: continue
    ray=LineString([o+u*1.5,o+u*(26 if L[a][0]<7 else 45)]);h=[(Point(o).distance(ray.intersection(LS[k])),k) for k in T_.query(ray) if k!=a and ray.intersects(LS[k])]
    if h:
        D_,k=min(h);L.append([L[a][0],np.array([o,o+u*D_])]);nt+=1
print('gaps joined',nj,'ends carried to the road ahead',nt)
# scraps joined to nothing
LS=[LineString(p) for _,p in L];T_=STRtree(LS);out=[]
for i,(w,p) in enumerate(L):
    l=LS[i]
    if l.length<28 and sum(1 for k in T_.query(l.buffer(1.5)) if k!=i and LS[k].distance(l)<1.5)==0: continue
    l=LineString(p*U+[X0,Z0]).simplify(1.2);out.append([w,[round(v,1) for c in l.coords for v in c]])
json.dump(out,open('sketch_roads.json','w'));print('pieces',len(out),'km',round(sum(LineString(np.array(o[1]).reshape(-1,2)).length for o in out)/1000))
v=M.copy();C=json.load(open('site/city.json'))
for w_,p in out: cv2.polylines(v,[np.int32((np.array(p).reshape(-1,2)-[X0,Z0])/U)],False,(200,0,200) if w_>7 else (255,60,0),2)
for e in C['net']:
    p=np.array(e[5]).reshape(-1,3)
    if len(p)>1: cv2.polylines(v,[np.int32((p[:,[0,2]]-[X0,Z0])/U)],False,(0,0,230),1)
cv2.imwrite('/tmp/tr.jpg',cv2.resize(v,None,fx=.42,fy=.42,interpolation=3));cv2.imwrite('/tmp/tr2.jpg',v[700:1500,1000:2600])
