"""The Town Moor and the streets round it, put together by hand-run from the survey heights and the picture traced by moor_roads.py: python3 moor_build.py. Writes moor.json and moor_ground.png, which extend.py adds to the map. Map data © OpenStreetMap contributors; heights from the Environment Agency survey."""
import json,math,pickle,sys,cv2,numpy as np,sknw,networkx as nx
from skimage.morphology import skeletonize
from shapely.geometry import LineString,Point,Polygon,box,MultiLineString
from shapely.ops import unary_union,substring
from shapely.strtree import STRtree
from shapely.prepared import prep
NAME=sys.argv[1] if len(sys.argv)>1 else 'moor';cfg=__import__('cfg_'+NAME)
O=f'/home/claude/city5/{NAME}/';m=json.load(open(O+'meta.json'));s=.4284906;u=2*s
G=np.load(O+'G.npy',mmap_mode='r');S=np.load(O+'S.npy',mmap_mode='r');H,W=G.shape
C=json.load(open(cfg.BASE));st=C['st'];OX0,OZ0,OX1,OZ1=C['ext'];r1=lambda v:round(float(v),1);r2=lambda v:round(float(v),2);rng=np.random.default_rng(5)
REG=unary_union([box(*q) for q in cfg.CUT]);OLD=unary_union([box(*q) for q in cfg.HAVE]);NEW=REG.difference(OLD);print('new ground',round(NEW.area/1e6,2),'km2')
def at(A,x,z,r=2): i,j=int(round(x/s+m['CX'])),int(round(z/s+m['CY']));i=min(W-r-1,max(r,i));j=min(H-r-1,max(r,j));return float(np.median(A[j-r:j+r+1,i-r:i+r+1]))
# ---------- heights, on the model's own 6 m lattice carried on
ia,ib=math.ceil((m['CX']*-s+6-OX0)/st),math.floor(((W-m['CX'])*s-6-OX0)/st);ja,jb=math.ceil((-m['CY']*s+6-OZ0)/st),math.floor(((H-m['CY'])*s-6-OZ0)/st)
gx=OX0+np.arange(ia,ib+1)*st;gz=OZ0+np.arange(ja,jb+1)*st;GS=cv2.blur(np.array(G,np.float32),(7,7));hg=np.array([[GS[min(H-1,max(0,int(round(z/s+m['CY'])))),min(W-1,max(0,int(round(x/s+m['CX']))))] for x in gx] for z in gz])
LINES=[]                                     # railways and sunken roads: the ground is cut to their own level along them
for L0 in getattr(cfg,'CARVE',[]):
    l=LineString(L0['p']);t=np.arange(0,l.length+.1,4);P=np.array([l.interpolate(v).coords[0] for v in t]);y=np.array([float(np.median(np.array(G[max(0,int(z/s+m['CY'])-2):int(z/s+m['CY'])+3,max(0,int(x/s+m['CX'])-2):int(x/s+m['CX'])+3]))) for x,z in P])
    for a,b in L0.get('level',[]):
        i=(P[:,0]>=a)&(P[:,0]<=b);k_=np.where(~i)[0];y[i]=np.interp(np.where(i)[0],k_,y[k_])
    for x0,x1,v0,v1 in L0.get('fix',[]): i=(P[:,0]>=x0)&(P[:,0]<=x1)&(P[:,1]>L0.get('z',(-1e9,))[0]);y[i]=np.interp(t[i],[t[i][0],t[i][-1]],[v0 if v0 is not None else y[i][0],v1 if v1 is not None else y[i][-1]])
    k_=np.hanning(13)[1:-1];k_/=k_.sum();y=np.convolve(np.pad(y,5,'edge'),k_,'valid');LINES.append((L0,l,t,P,y))
    if L0.get('hw'):
        for j,i in np.argwhere(np.ones(hg.shape,bool)&(gx[None]>P[:,0].min()-15)&(gx[None]<P[:,0].max()+15)&(gz[:,None]>P[:,1].min()-15)&(gz[:,None]<P[:,1].max()+15)):
            p_=Point(gx[i],gz[j]);d=l.distance(p_)
            if d<L0['hw'] and any(a<=gx[i]<=b for a,b in L0.get('x',[(-1e9,1e9)])) and not('z' in L0 and gx[i]>1700 and gz[j]>L0['z'][0]): hg[j,i]=float(np.interp(l.project(p_),t,y))-L0.get('dip',0)
def grd(x,z):
    a=min(len(gx)-1.001,max(0,(x-gx[0])/st));b=min(len(gz)-1.001,max(0,(z-gz[0])/st));i,j=int(a),int(b);p,q=a-i,b-j;return (hg[j,i]*(1-p)+hg[j,i+1]*p)*(1-q)+(hg[j+1,i]*(1-p)+hg[j+1,i+1]*p)*q
# ---------- roads
T=pickle.load(open(O+'net.pkl','rb'));L_=pickle.load(open(O+'land.pkl','rb'));WID=cfg.WID
E=[]                                          # points, width, one way, kind, height source
er=unary_union([p if p.geom_type!='LineString' else p for p in cfg.ERASE])
for a,b,w,k,p in T['E']:
    l=LineString(p)
    if l.intersects(er): l=l.difference(er)
    for q in(l.geoms if hasattr(l,'geoms') else [l]):
        if q.geom_type=='LineString' and q.length>4: E.append([[tuple(c) for c in q.coords],WID(w,k),0,k,0])
def ends(): return [(E[i][0][t],i,t) for i in range(len(E)) for t in(0,-1)]
def deg():
    d={}
    for p,i,t in ends(): d.setdefault((round(p[0]),round(p[1])),[]).append((i,t))
    return d
# a street broken by its own name on the map: loose ends that face one another are joined
def heading(i,t):
    p=np.array(E[i][0],float);p=p if t==-1 else p[::-1];l=LineString(p);a=np.array(l.interpolate(max(0,l.length-14)).coords[0]);v=p[-1]-a;return p[-1],v/max(1e-6,np.hypot(*v))
for rnd in range(3):
    d=deg();lo=[v[0] for v in d.values() if len(v)==1];H_=[heading(*q) for q in lo];cand=[]
    for a in range(len(lo)):
        for b in range(a+1,len(lo)):
            if lo[a][0]==lo[b][0] and len(E[lo[a][0]][0])<3: continue
            v=H_[b][0]-H_[a][0];g=np.hypot(*v)
            if g>110 or g<.5: continue
            v=v/g;c1,c2=v@H_[a][1],-(v@H_[b][1])
            if (c1>.86 and c2>.86) or (g<16 and c1>.5 and c2>.5): cand.append((g*(3-c1-c2),a,b))
    used=set();n=0
    for g,a,b in sorted(cand):
        if a in used or b in used: continue
        l=LineString([H_[a][0],H_[b][0]])
        if l.intersection(er).length>6: continue          # across ground drawn by hand instead
        if any(LineString(E[i][0]).intersects(l) for i in range(len(E)) if i not in(lo[a][0],lo[b][0])) and l.length>20: continue
        used|={a,b};i=lo[a][0];E.append([[tuple(H_[a][0]),tuple(H_[b][0])],min(E[i][1],E[lo[b][0]][1]),0,E[i][3],0]);n+=1
    # a loose end pointing straight at a road not far off reaches it
    d=deg()
    for v in [v[0] for v in d.values() if len(v)==1]:
        p,h_=heading(*v);ray=LineString([p+h_*1,p+h_*26]);best=None
        for i in range(len(E)):
            if i==v[0]: continue
            q=ray.intersection(LineString(E[i][0]))
            if not q.is_empty: c=np.array(q.coords[0] if q.geom_type in('Point','LineString') else q.geoms[0].coords[0]);g=np.hypot(*(c-p));best=(g,i,c) if best is None or g<best[0] else best
        if best and not NEW.boundary.distance(Point(p))<4 and LineString([p,best[2]]).intersection(er).length<6:
            _,i,c=best;l=LineString(E[i][0]);a=l.project(Point(c));E.append([[tuple(p),tuple(c)],E[v[0]][1],0,E[v[0]][3],0])
            if 2<a<l.length-2: q=E[i];x,y=substring(l,0,a),substring(l,a,l.length);E[i]=[[*list(x.coords)[:-1],tuple(c)],*q[1:]];E.append([[tuple(c),*list(y.coords)[1:]],*q[1:]])
    print('joined',n)
def tie(p,r):                                 # the nearest junction, or a new one in the nearest road
    p=tuple(map(float,p));best=min(((math.hypot(q[0]-p[0],q[1]-p[1]),q) for q,_,_ in ends()),default=(1e9,0))
    if best[0]<r: return tuple(best[1])
    b=min((LineString(E[i][0]).distance(Point(p)),i) for i in range(len(E)))
    if b[0]<r:
        i=b[1];l=LineString(E[i][0]);a=l.project(Point(p));c=l.interpolate(a).coords[0];q=E[i];x,y=substring(l,0,a),substring(l,a,l.length);E[i]=[[*list(x.coords)[:-1],c],*q[1:]];E.append([[c,*list(y.coords)[1:]],*q[1:]]);return c
    return p
old=[(tuple(np.array(e[5]).reshape(-1,3)[t][[0,2]]),e[0] if t==0 else e[1]) for e in C['net'] if len(e[5])>5 for t in(0,-1)]
for pts,w,one,k,f,ra,rb in cfg.HAND:
    a=tie(pts[0],ra) if ra else tuple(map(float,pts[0]));b=tie(pts[-1],rb) if rb else tuple(map(float,pts[-1]));P=np.array([a,*pts[1:-1],b],float)
    E.append([[tuple(q) for q in P],w,one,k,f])
def smooth(P,r):
    l=LineString(P);n=max(2,int(l.length/2));p=np.array([l.interpolate(k/n,normalized=True).coords[0] for k in range(n+1)]);R=min(r,n//3)
    if R<1: return p
    pp=np.vstack([2*p[0]-p[R:0:-1],p,2*p[-1]-p[-2:-R-2:-1]]);k=np.hanning(2*R+3)[1:-1];k/=k.sum();q=np.stack([np.convolve(pp[:,i],k,'valid') for i in(0,1)],1);q[0]=p[0];q[-1]=p[-1];return q
# kept to the new ground, and met with the roads already there along the old edge
seam=box(OX0,OZ0+1.5,OX1,OZ1-1.5) if cfg.SEAM is None else cfg.SEAM;area=unary_union([NEW.union(REG.difference(seam)).buffer(6).difference(seam),*cfg.REACH]);out=[]
for p,w,one,k,f in E:
    l=LineString(smooth(p,7 if w>7.5 else 4)).intersection(area)
    for q in(l.geoms if hasattr(l,'geoms') else [l]):
        if q.geom_type=='LineString' and q.length>5: out.append([np.array(q.coords),w,one,k,f])
nodes=[];NN=C['nn'];net=[];seen=set();miss=[]
def node(p):
    for q,i in nodes:
        if math.hypot(q[0]-p[0],q[1]-p[1])<2.2: return i,None
    b=min((math.hypot(q[0]-p[0],q[1]-p[1]),i,q) for q,i in old)
    if b[0]<(cfg.SEAMR if abs(p[1]-OZ0)<3 or abs(p[0]-OX1)<3 else cfg.MEET): seen.add(b[1]);return b[1],b[2]
    nodes.append((tuple(p),NN+len(nodes)));return nodes[-1][1],None
yo={}
for e in C['net']:
    if len(e[5])>5: yo[e[0]]=e[5][1];yo[e[1]]=e[5][-2]
for p,w,one,k,f in out:
    (a,qa),(b,qb)=node(p[0]),node(p[-1])
    if a==b and LineString(p).length<30: continue
    if qa is not None: p[0]=qa
    if qb is not None: p[-1]=qb
    l=LineString(p);n=max(2,int(l.length/6)+1);c=np.array([l.interpolate(t,normalized=True).coords[0] for t in np.linspace(0,1,n)]);y=np.array([at(S,*q,1) if f==1 else grd(*q) for q in c]);y=np.convolve(np.pad(y,1,'edge'),[.25,.5,.25],'valid') if n>3 else y
    for t,i in((0,a),(-1,b)):
        if i in yo: y[t]=yo[i]
    net.append([a,b,one,w,k,[v for q,h in zip(c,y) for v in(r1(q[0]),r2(h),r1(q[1]))]])
print('net',len(net),round(sum(LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]]).length for e in net)/1000,1),'km; met the old roads at',len(seen))
# ---------- ground paint, on the same scale as the old sheets
K=4095/(OX1-OX0);KZ=3668/(OZ1-OZ0);px=s
Q=lambda P,sh=4:np.int32([[((x/px+m['CX'])*16),((z/px+m['CY'])*16)] for x,z in P])
RN=np.zeros((H,W),np.uint8)
def line(M,P,w,v=1): cv2.polylines(M,[Q(P)],False,v,max(1,int(round(w/px))),cv2.LINE_8,4)
for e in net:
    if e[4]!=-1: line(RN,np.array(e[5]).reshape(-1,3)[:,[0,2]] if e[3] else [],e[3])
for p,r in cfg.DISC: cv2.circle(RN,tuple(map(int,Q([p])[0])),int(r/px*16),1,-1,cv2.LINE_8,4)
for P in cfg.UNROAD: cv2.fillPoly(RN,[Q(P)],0,cv2.LINE_8,4)
for w,P in cfg.DRIVE: line(RN,P,w)
up=lambda M:cv2.resize(M.astype(np.uint8),(W,H),interpolation=0)
cls=up(L_['cls']);bm=up(cv2.morphologyEx(L_['bld'].astype(np.uint8),cv2.MORPH_CLOSE,np.ones((2,2),np.uint8)))
grass=np.isin(cls,[1,2,7,8]).astype(np.uint8);sand=(cls==7).astype(np.uint8);sand=cv2.dilate(sand,np.ones((5,5),np.uint8));pond=cv2.morphologyEx((cls==4).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((25,25),np.uint8));rough=np.isin(cls,[3]).astype(np.uint8)
for M_,lim in((pond,900),(rough,1500)):
    k,l,stt,_=cv2.connectedComponentsWithStats(M_);M_[np.isin(l,[i for i in range(1,k) if stt[i,4]*px*px<lim])]=0
grass[(cls==3)&(rough==0)]=1;grass[(cls==4)&(pond==0)]=1
town=np.isin(cls,[5,10]).astype(np.uint8);yard=cv2.morphologyEx(cv2.morphologyEx(np.isin(cls,[6]).astype(np.uint8),cv2.MORPH_CLOSE,cv2.getStructuringElement(2,(27,27))),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(17,17)));town[yard>0]=0
dr=cv2.distanceTransform(1-RN,cv2.DIST_L2,5)*px;db=cv2.distanceTransform(1-bm,cv2.DIST_L2,5)*px
gz_=np.zeros((H,W),np.uint8)
for q in cfg.GARDENS: cv2.fillPoly(gz_,[Q(q)],1,cv2.LINE_8,4)
gard=((cls==5)&(dr>cfg.GARD)&(db>1.6)&(gz_>0)).astype(np.uint8);gard=cv2.morphologyEx(gard,cv2.MORPH_OPEN,cv2.getStructuringElement(2,(11,11)));grass|=gard
verge=((dr<30)&(cls==5)&(db>25)&(cv2.blur(np.isin(cls,[1,2]).astype(np.float32),(141,141))>.35)).astype(np.uint8);grass|=verge          # the strips beside the moor roads are grass, not pavement
pave=np.zeros((H,W),np.uint8)
for w,P in cfg.PATHS: line(pave,smooth(P,8),w)
for w,P in getattr(cfg,'PAVEL',[]): line(pave,P,w)
for q in cfg.PAVED: cv2.fillPoly(pave,[Q(q)],1,cv2.LINE_8,4)
for w,P in cfg.MID: line(RN,P,w,0);line(grass,P,w)
grass[(sand>0)|(pond>0)|(RN>0)|(pave>0)]=0;pave[RN>0]=0
bare=((grass==0)&(RN==0)&(pave==0)&(bm==0)&(pond==0)&(sand==0)&(rough==0)).astype(np.uint8);k,l,stt,_=cv2.connectedComponentsWithStats(bare,connectivity=4);hit=set(np.unique(l[(dr<1.5)|(db<1.5)]));sm=np.array([i for i in range(1,k) if stt[i,4]*px*px<1800 and i not in hit and stt[i,4]*px*px>0]);grass[np.isin(l,sm)]=1          # scraps left by lettering on the map
def sdf(M,t): a=cv2.distanceTransform(M,cv2.DIST_L2,5)*px;b=cv2.distanceTransform(1-M,cv2.DIST_L2,5)*px;return 127.5*(1+np.clip(a-b,-t,t)/t)
gr2=cv2.medianBlur(grass,5);bad=(bm>0)|(grass>0)
TW,TH=round((gx[-1]-gx[0])*K),round((gz[-1]-gz[0])*KZ);A_=np.float32([[1/K/px,0,gx[0]/px+m['CX']],[0,1/KZ/px,gz[0]/px+m['CY']]])
half=lambda M:cv2.warpAffine(M.astype(np.float32),A_,(TW,TH),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP)
g1=np.dstack([half(sdf(RN,4)),half(sdf(gr2,2)),half(sdf(pave,2))]);g1[half(pond)>.5]=(0,255,255)
g3=np.dstack([half(sdf(z*(~bad),5)) for z in(town,rough,yard)])
ao=np.clip(255*np.exp(-db/3.2),0,255);g2=np.dstack([half(sdf(np.zeros_like(RN),4)),half(sdf(np.zeros_like(RN),4)),np.round(half(ao)/8)*8])
cv2.imwrite(NAME+'_ground.png',np.vstack([g1,g2,g3]).round().clip(0,255).astype(np.uint8)[...,::-1]);print('paint',TW,TH)
# ---------- houses: footprints from the picture, heights from the survey
h=np.array(S)-np.array(G);NP=prep(REG.buffer(-1));NQ=prep(NEW.buffer(1));oldb=[Polygon(np.array(b[4]).reshape(-1,2)).buffer(0) for b in C['b'] if b[3]!=-1];oldb=[p for p in oldb if p.area and p.intersects(NEW.buffer(30))]
LN=[LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]]) for e in net];RT=STRtree(LN);road=lambda p:LN[RT.nearest(Point(p))].distance(Point(p));WW=lambda x,y:(x*s-m['CX']*s,y*s-m['CY']*s)
B=cv2.morphologyEx(bm,cv2.MORPH_OPEN,np.ones((6,6),np.uint8));k,l,stt,_=cv2.connectedComponentsWithStats(B,connectivity=4)
rows=[];blocks=[];foot=[];hide=[];wall=[];gone=0;thin=0
def row(A,B_,w,kind,n,side,hr,tone,gr):
    A,B_=np.array(A,float),np.array(B_,float);d=(B_-A)/np.hypot(*(B_-A));q=np.array([-d[1],d[0]]);c=(A+B_)/2
    if (road(c+q*9)>road(c-q*9)) if side is None else side<0: A,B_=B_,A;d=-d;q=-q
    F0,F1=A+q*w/2,B_+q*w/2;e=hr-(2.9 if hr>7.1 else 2.1 if hr>5.6 else 1.5);rows.append([r1(t) for t in(*F0,*F1,w)]+[n,r1(gr),r1(gr+e),r1(gr+hr),[],kind,tone])
for i in range(1,k):
    x,y,w_,h_,ar=stt[i];a_=ar*s*s
    if a_<26: continue
    X,Z=WW(x+w_/2,y+h_/2)
    bx=(*WW(x,y),*WW(x+w_,y+h_));over=cfg.OVER(*bx)        # one that the old edge of the map had sliced through
    if not over and(not NP.contains(Point(X,Z)) or not NQ.contains(Point(X,Z))) or any(q.contains(Point(X,Z)) for q in cfg.SKIP): continue
    x0,y0,x1_,y1_=max(0,x-12),max(0,y-12),min(W,x+w_+12),min(H,y+h_+12);mm=(l[y0:y1_,x0:x1_]==i).astype(np.uint8);hh=h[y0:y1_,x0:x1_];g_=G[y0:y1_,x0:x1_];v=hh[mm>0]
    if np.percentile(v,80)<2.2: thin+=1;continue
    cs=max(cv2.findContours(mm,0,2)[0],key=cv2.contourArea);poly=Polygon([WW(p[0][0]+x0,p[0][1]+y0) for p in cs]).buffer(0)
    if over: hide.append([r1(c) for p in poly.buffer(.5).exterior.simplify(1).coords for c in p] if poly.geom_type=='Polygon' else [])
    elif sum(q.intersection(poly).area for q in oldb if q.intersects(poly))>.25*poly.area: gone+=1;continue
    gr=float(np.median(g_[(cv2.dilate(mm,np.ones((9,9),np.uint8))>0)&(mm==0)]));good=v[v>2];hr=float(np.percentile(good,94));md=float(np.median(good))
    (cx,cy),(rw,rh),t=cv2.minAreaRect(cs)
    if rw<rh: rw,rh,t=rh,rw,t+90
    un=np.array([math.cos(math.radians(t)),math.sin(math.radians(t))]);L,w=rw*s+.4,rh*s+.4;ctr=np.array(WW(cx+x0,cy+y0));dist=cv2.distanceTransform(cv2.copyMakeBorder(mm,1,1,1,1,0),cv2.DIST_L2,5)[1:-1,1:-1];wmax=dist.max()*2*s;tone=1+(i*7)%3 if cfg.TONE(X,Z) is None else cfg.TONE(X,Z);full=ar>.74*rw*rh
    sp=cfg.SHOPS(X,Z,a_) if hasattr(cfg,'SHOPS') else None
    if sp is not None and hr<15: continue        # laid out as parades of shops below
    if hasattr(cfg,'WALL') and cfg.WALL(X,Z) and hr>5.5:
        p=cv2.approxPolyDP(cs,1.8,True)[:,0];wall.append([r1(gr),r1(gr+md),[r1(c) for q in p for c in WW(q[0]+x0,q[1]+y0)]]);foot.append(wall[-1][2]);continue
    foot.append([r1(c) for p in cv2.approxPolyDP(cs,1.5,True)[:,0] for c in WW(p[0]+x0,p[1]+y0)])
    if hr<3.1 and a_<60: blocks.append([gr,gr+md,0,foot[-1],56]);continue
    if full and w<13.5 and hr<12.5 and hr>3.4:
        n=1 if L<11.5 else 2 if L<19.5 else max(2,round(L/6.1))
        if L<1.35*w and road(ctr+un*L/2)<road(ctr+np.array([-un[1],un[0]])*w/2) and road(ctr+un*L/2)<road(ctr-np.array([-un[1],un[0]])*w/2) or L<1.35*w and road(ctr-un*L/2)<min(road(ctr+np.array([-un[1],un[0]])*w/2),road(ctr-np.array([-un[1],un[0]])*w/2)): un=np.array([-un[1],un[0]]);L,w=w,L
        row(ctr-un*L/2,ctr+un*L/2,min(w,10.5) if L<20 else w,2 if n<3 and hr>5.4 else 0,n,None,hr,tone,gr);continue
    if ar>.55*rw*rh and 13.5<=w<29 and L>24 and hr<14.5 and hr>5 and cfg.PAIR(X,Z):      # two terraces back to back with their yards between
        q=np.array([-un[1],un[0]])
        for sd in(1,-1): c=ctr+q*sd*(w/2-4.3);row(c-un*L/2,c+un*L/2,8.4,0,max(2,round(L/5.3)),sd,hr,tone,gr)
        continue
    if wmax<13 and hr<12.5 and hr>3.4:       # an L, a T or a bent terrace: ranges laid along its middle
        sk=skeletonize(mm>0);g=sknw.build_sknw(sk.astype(np.uint16));wd=min(max(float(np.percentile(dist[sk],70))*2*s+.3,5),10.5);ok=0
        if g.number_of_edges():
            best=max(((p_,nx.path_weight(g,p_,'weight')) for a,d in nx.all_pairs_dijkstra_path(g) for p_ in d.values() if len(p_)>1),key=lambda q:q[1],default=None)
            if best and best[1]*s>5:
                P=[]
                for a,b in zip(best[0],best[0][1:]): e=g[a][b]['pts'];o=g.nodes[a]['o'];e=e if len(e)==0 or np.hypot(*(e[0]-o))<np.hypot(*(e[-1]-o)) else e[::-1];P+=[o,*e]
                P.append(g.nodes[best[0][-1]]['o']);q=[np.array(WW(c[1]+x0,c[0]+y0)) for c in LineString(np.array(P)).simplify(5).coords];q=[q[j] for j in range(len(q)) if j in(0,len(q)-1) or np.hypot(*(q[j]-q[j-1]))>=6];vote=sum(np.sign(road((A+D)/2-np.array([-(D-A)[1],(D-A)[0]])/np.hypot(*(D-A))*9)-road((A+D)/2+np.array([-(D-A)[1],(D-A)[0]])/np.hypot(*(D-A))*9))*np.hypot(*(D-A)) for A,D in zip(q,q[1:]))
                for j in range(len(q)-1):
                    A,D=q[j],q[j+1];L=np.hypot(*(D-A));d=(D-A)/L;bend=lambda v1,v2:math.tan(math.acos(np.clip(v1@v2/np.hypot(*v1)/np.hypot(*v2),-1,1))/2)*wd/2
                    A=A-d*(wd/2-.3 if j==0 else min(wd/2,bend(q[j]-q[j-1],q[j+1]-q[j])+.05));D=D+d*(wd/2-.3 if j==len(q)-2 else min(wd/2,bend(q[j+1]-q[j],q[j+2]-q[j+1])+.05));L=np.hypot(*(D-A));row(A,D,wd,0,max(1,round(L/6.1)),1 if vote>=0 else -1,hr,tone,gr);ok=1
        if ok: continue
    p=cv2.approxPolyDP(cs,2.4,True)[:,0];ring=[r1(c) for q in p for c in WW(q[0]+x0,q[1]+y0)]
    if len(ring)<8: continue
    blocks.append([gr,gr+(md if hr<14 else float(np.percentile(good,70))),[ctr[0],ctr[1],L,w,math.radians(t)] if full and w<22 and hr<15 and hr-md>.8 else 0,ring,cfg.KD(X,Z,hr,a_)])
# ---------- the high streets: parades of shops set out along the road wherever the survey shows a front standing
if hasattr(cfg,'PARADE'):
    done=unary_union([Polygon(np.array(f).reshape(-1,2)).buffer(0) for f in foot if len(f)>7]);net_=unary_union([q.buffer(3.2) for q in LN]);hs=cv2.blur(np.where(h>25,0,h).astype(np.float32),(3,3));HH=lambda p:float(hs[min(H-1,max(0,int(p[1]/s+m['CY']))),min(W-1,max(0,int(p[0]/s+m['CX'])))]);ns=0
    for P in cfg.PARADE:
        l=LineString(P)
        for sd in(1,-1):
            run_=[]
            def flush():
                global ns
                if run_:
                    t0,t1=run_[0][0]-3.2,run_[-1][0]+3.2;a,b=np.array(l.interpolate(max(0,t0)).coords[0]),np.array(l.interpolate(t1).coords[0]);U=(b-a)/np.hypot(*(b-a));V=np.array([-U[1],U[0]])*sd;f0=float(np.median([q[1] for q in run_]));D_=min(11.,max(7.,float(np.median([q[2] for q in run_]))));hr=float(np.median([q[3] for q in run_]));L=np.hypot(*(b-a));c=(a+b)/2+V*(f0+D_/2);R=[r1(v) for e_,d_ in((0,0),(1,0),(1,1),(0,1)) for v in a+U*L*e_+V*(f0+D_*d_)];gr=grd(*((a+b)/2+V*(f0-1)));e=max(5.4,hr-1.9);z=int(abs(a[0]*.37+a[1]*.11))
                    blocks.append([gr,gr+e,[c[0],c[1],L,D_,math.atan2(U[1],U[0]),gr+max(hr,e+1.8)],R,[42,42,2,42,44,42][z%6],[7,5,7,9][z%4]]);foot.append(R);ns+=len(run_)
                run_.clear()
            for t in np.arange(4,l.length-4,6.4):
                a=np.array(l.interpolate(t).coords[0]);b=np.array(l.interpolate(t+1).coords[0]);V=np.array([-(b-a)[1],(b-a)[0]])*sd;U=b-a;col=[float(np.median([HH(a+V*v+U*q) for q in(-2.4,0,2.4)])) for v in range(5,36)];f=next((i for i in range(20) if min(col[i:i+4])>3.4),None)
                if f is None: flush();continue
                d=next((i for i in range(f,len(col)) if col[i]<3),len(col))-f;v=float(np.median(col[f:f+min(d,9)]));fr=f+5-.3;c=a+V*(fr+4);box_=Polygon([a+V*fr-U*3,a+V*fr+U*3,a+V*(fr+7)+U*3,a+V*(fr+7)-U*3])
                if d<5 or v>14 or box_.intersection(done).area>8 or box_.intersection(net_).area>3 or not NP.contains(Point(*c)) or not NQ.contains(Point(*c)): flush();continue
                if run_ and (abs(run_[-1][1]-fr)>1.6 or abs(run_[-1][3]-v-1)>1.5 or len(run_)>3): flush()
                run_.append((t,fr,d,v+1))
            flush();done=unary_union([done]+[Polygon(np.array(f).reshape(-1,2)).buffer(0) for f in foot[-60:] if len(f)==8])
    print('shop units',ns)
for a,b,c,d,w,n,k_,t in cfg.EXTRA: g=grd((a+c)/2,(b+d)/2);rows.append([a,b,c,d,w,n,r1(g),r1(g+4.9),r1(g+7.2),[],k_,t]);foot.append([a,b,c,d,c,d-w,a,b-w])
print('rows',len(rows),'blocks',len(blocks),'already there',gone,'nothing standing',thin)
FZ=unary_union([Polygon(np.array(f).reshape(-1,2)).buffer(.3) for f in foot if len(f)>7]);
# ---------- trees: points that stand up in the survey and are not on a roof; woods filled in
e_=np.where((bm>0)|(cv2.dilate(bm,np.ones((7,7),np.uint8))>0),0,h);e_=np.where((e_>2.6)&(e_<24),e_,0).astype(np.float32);blob=cv2.blur((e_>0).astype(np.float32),(9,9));mx=cv2.dilate(e_,np.ones((15,15),np.uint8));ys,xs=np.where((e_>0)&(e_>=mx-.01)&(blob>.06));pts=[]
for y,x in zip(ys,xs): X,Z=WW(x,y);pts.append((X,Z,min(15,max(6,e_[y,x]*1.15))))
wd_=up((L_['cls']==2).astype(np.uint8))
for z in np.arange(-m['CY']*s,(H-m['CY'])*s,8.2):
    for x in np.arange(-m['CX']*s,(W-m['CX'])*s,8.2):
        X,Z=x+rng.uniform(-3,3),z+rng.uniform(-3,3);i,j=int(X/s+m['CX']),int(Z/s+m['CY'])
        if 0<=i<W and 0<=j<H and wd_[j,i] and rng.random()<.8: pts.append((X,Z,rng.uniform(8,13)))
for P,gap in cfg.AVENUE:
    l=LineString(P)
    for t in np.arange(0,l.length,gap): c=l.interpolate(t);pts.append((c.x+rng.uniform(-.6,.6),c.y+rng.uniform(-.6,.6),rng.uniform(8,11)))
for x,z in cfg.TREES: pts.append((x,z,9))
cell={};trees=[];FP=prep(FZ.buffer(1.2));NOT=[prep(q) for q in cfg.NOTREE]
for X,Z,t in pts:
    i,j=int(X/s+m['CX']),int(Z/s+m['CY'])
    if not(0<=i<W and 0<=j<H) or not NP.contains(Point(X,Z)) or not NQ.contains(Point(X,Z)) or dr[j,i]<1.6 or pond[j,i] or pave[j,i] or yard[j,i] or FP.contains(Point(X,Z)) or any(q.contains(Point(X,Z)) for q in NOT): continue
    c=(int(X//5.5),int(Z//5.5))
    if any(math.hypot(q[0]-X,q[1]-Z)<5.4 for a in(-1,0,1) for b in(-1,0,1) for q in cell.get((c[0]+a,c[1]+b),[])): continue
    cell.setdefault(c,[]).append((X,Z));trees+=[r1(X),r1(Z),r1(grd(X,Z)),r1(t)]
print('trees',len(trees)//4)
# ---------- cars at the kerb in the residential streets, and in the car parks; people on the paths
parked=[];folk=[]
for e in net:
    if e[4] or e[3]<5: continue
    l=LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]])
    if l.length<40: continue
    for t in np.arange(14,l.length-14,7.5):
        if rng.random()>.3: continue
        a,b=np.array(l.interpolate(t).coords[0]),np.array(l.interpolate(t+1).coords[0]);d=b-a;sd=1 if rng.random()<.5 else -1;c=a+np.array([-d[1],d[0]])*sd*(e[3]/2-.9)
        if NP.contains(Point(*c)) and town[int(c[1]/s+m['CY']),int(c[0]/s+m['CX'])]: parked+=[r1(c[0]),r1(grd(*c)),r1(c[1]),r2(math.atan2(*d)+(0 if sd>0 else math.pi))]
n_=len(parked)//4;zp=cv2.erode(up((L_['cls']==6).astype(np.uint8))&(1-RN)&(1-(db<2).astype(np.uint8)),np.ones((7,7),np.uint8));k,l,stt,_=cv2.connectedComponentsWithStats(zp)
for i in range(1,k):
    if stt[i,4]*s*s<220: continue
    ys,xs=np.where(l==i);(cx,cy),(a_,b_),an=cv2.minAreaRect(np.c_[xs,ys].astype(np.float32))
    if a_<b_: a_,b_,an=b_,a_,an+90
    th=math.radians(an);U=np.array([math.cos(th),math.sin(th)]);V=np.array([-U[1],U[0]]);rw=0;w_=-b_/2+3.2/s
    while w_<b_/2-2/s:
        for t in np.arange(-a_/2+2/s,a_/2-2/s,2.7/s):
            q=np.array([cx,cy])+U*t+V*w_
            if rng.random()<.45 or not all(0<=int(p[0])<W and 0<=int(p[1])<H and l[int(p[1]),int(p[0])]==i for p in [q+U*a*1.2/s+V*b*2.4/s for a in(-1,1) for b in(-1,1)]): continue
            X,Z=WW(*q)
            if NP.contains(Point(X,Z)) and NQ.contains(Point(X,Z)): parked+=[r1(X),r1(grd(X,Z)),r1(Z),r2(math.atan2(V[0],V[1])+(math.pi if rng.random()<.5 else 0))]
        rw+=1;w_+=(5.2 if rw%2 else 11)/s
print('parked',n_,'+',len(parked)//4-n_)
for w,P in cfg.PATHS:
    l=LineString(P)
    for t in np.arange(8,l.length,cfg.FOLK):
        if rng.random()<.6: c=l.interpolate(min(l.length,t+rng.uniform(-9,9)));x,z=c.x+rng.uniform(-.8,.8),c.y+rng.uniform(-.8,.8);folk+=[r1(x),r2(grd(x,z)+.03),r1(z)] if NP.contains(Point(x,z)) and NQ.contains(Point(x,z)) else []
huts=[];al=up((L_['cls']==3).astype(np.uint8))
for z in np.arange(-m['CY']*s,(H-m['CY'])*s,13):
    for x in np.arange(-m['CX']*s,(W-m['CX'])*s,11):
        X,Z=x+rng.uniform(-3,3),z+rng.uniform(-3,3);i,j=int(X/s+m['CX']),int(Z/s+m['CY'])
        if 8<i<W-8 and 8<j<H-8 and al[j-8:j+9,i-8:i+9].all() and rng.random()<.55 and NP.contains(Point(X,Z)) and NQ.contains(Point(X,Z)) and not any(q.contains(Point(X,Z)) for q in cfg.NOHUT): huts+=[r1(X),r1(grd(X,Z)),r1(Z)]
print('huts',len(huts)//3)
pins=[];k,l,stt,cc=cv2.connectedComponentsWithStats(cv2.morphologyEx((L_['cls']==8).astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5),np.uint8)))
for i in range(1,k):
    X,Z=cc[i][0]*u-m['CX']*s,cc[i][1]*u-m['CY']*s
    if 60<stt[i,4]*u*u<1100 and cfg.GOLF(X,Z): pins+=[r1(X),r1(grd(X,Z)),r1(Z)]
print('pins',len(pins)//3)
def spot(x,z): return float(np.median(np.array(S[int(z/s+m['CY'])-2:int(z/s+m['CY'])+3,int(x/s+m['CX'])-2:int(x/s+m['CX'])+3])))
spans=[[*map(float,a),r2(spot(*a)),*map(float,b),r2(spot(*b)),w,W_] for a,b,w,W_ in getattr(cfg,'SPANS',[])];print('spans',spans)
rail=[]
for L0,l,t,P,y in LINES:
    if 'rail' in L0:
        d=np.gradient(P,axis=0);d/=np.hypot(*d.T)[:,None];rail.append(dict(rail=L0['rail'],tracks=[[n,[v for p,q,h in zip(P,d,y) for v in(r1(p[0]-q[1]*o),r2(h+L0['up']),r1(p[1]+q[0]*o))]] for n,o in L0.get('tracks',[])],parts=[[v for p,h in zip(P,y) if a<=(p[0] if ax=='x' else p[1])<=b for v in(r1(p[0]),r2(h+L0['up']),r1(p[1]),r2(grd(*p)))] for ax,a,b in L0.get('show',[('x',-1e9,1e9)])],**{k:v for k,v in L0.items() if k in('open','tun','piers','append')}))
for P,o,gap in getattr(cfg,'CROWD',[]):
    l=LineString(P)
    for t in np.arange(0,l.length,gap):
        if rng.random()<.7: a,b=np.array(l.interpolate(t).coords[0]),np.array(l.interpolate(t+1).coords[0]);d=b-a;q=a+np.array([-d[1],d[0]])*(o+rng.uniform(-1,1))*(1 if rng.random()<.5 else -1);folk+=[r1(q[0]),r2(grd(*q)+.03),r1(q[1])] if dr[int(q[1]/s+m['CY']),int(q[0]/s+m['CX'])]>.8 and not bm[int(q[1]/s+m['CY']),int(q[0]/s+m['CX'])] else []
json.dump(dict(rail=rail,spans=spans,wall=wall,pins=pins,huts=huts,hide=hide,x=ia,z=ja,nx=len(gx),nz=len(gz),h=[int(round(v*10)) for v in hg.ravel()],cut=cfg.CUT,net=net,nn=len(nodes),rows=rows,blocks=[[r1(a-1),r1(b),[round(float(c),3) if j==4 else r1(c) for j,c in enumerate(r)] if r else 0,p,*kd] for a,b,r,p,*kd in blocks],trees=trees,parked=parked,folk=folk,K=[K,KZ]),open(NAME+'.json','w'),separators=(',',':'))
v=(cv2.imread(O+'osm.png')*.45+130).astype(np.uint8);v[RN>0]=(110,110,110);v[grass>0]=(150,200,160);v[pave>0]=(235,240,245);v[rough>0]=(120,180,170)
for r in rows:
    A,D=np.array(r[0:2]),np.array(r[2:4]);d=(D-A)/max(.1,np.hypot(*(D-A)));q=np.array([d[1],-d[0]])*r[4];cv2.fillPoly(v,[Q([A,D,D+q,A+q])],(70,80,170),cv2.LINE_8,4);cv2.line(v,*[tuple(map(int,Q([p])[0]//16)) for p in(A,D)],(0,0,0),2)
for b in blocks: cv2.fillPoly(v,[Q(np.array(b[3]).reshape(-1,2))],(200,120,60),cv2.LINE_8,4)
for e in net: cv2.polylines(v,[Q(np.array(e[5]).reshape(-1,3)[:,[0,2]])],False,(0,0,255),2,cv2.LINE_8,4)
for k in range(0,len(trees),4): cv2.circle(v,tuple(map(int,Q([trees[k:k+2]])[0]//16)),5,(40,110,40),-1)
cv2.imwrite('/tmp/r0.png',v);cv2.imwrite('/tmp/r1.jpg',cv2.resize(v,None,fx=.28,fy=.28,interpolation=3))
