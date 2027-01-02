"""The rough surround: land, river and plain blocks straight from the laser survey, uncoloured, and the dashed line that marks where the careful map stops."""
import numpy as np,cv2,os
from PIL import Image
from scipy import ndimage as nd
Image.MAX_IMAGE_PIXELS=None
LD='/home/claude/lidar/';E0,N0=425312.9,563772.8
PAPER,BLOCK,ROOF,WATER,LINE,ROAD=25,8,26,15,31,9
def quarter(kind,q):
    for p in(f'dsm_{q}/NZ26{q}_LZ_DSM_1m.tif',) if kind=='dsm' else(f'dtm_{q}/NZ26{q}_DTM_1m.tif',f'raw_{q}/NZ26{q}_DTM_1m.tif'):
        if os.path.exists(LD+p): a=np.array(Image.open(LD+p),np.float32);a[(a<-50)|(a>500)]=np.nan;return a
def whole(kind): return np.vstack([np.hstack([quarter(kind,'nw'),quarter(kind,'ne')]),np.hstack([quarter(kind,'sw'),quarter(kind,'se')])])      # E 420-430 km, N 570-560 km
def earcut(P):                               # P counter-clockwise (n,2)
    idx=list(range(len(P)));out=[];area=lambda a,b,c:(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);guard=0
    while len(idx)>3 and guard<400:
        guard+=1
        for k in range(len(idx)):
            i,j,l=idx[k-1],idx[k],idx[(k+1)%len(idx)];a,b,c=P[i],P[j],P[l]
            if area(a,b,c)<=1e-9: continue
            if any(area(a,b,P[m])>=0 and area(b,c,P[m])>=0 and area(c,a,P[m])>=0 for m in idx if m not in(i,j,l)): continue
            out.append((i,j,l));idx.pop(k);break
        else: break
    if len(idx)>=3: out+= [(idx[0],idx[k],idx[k+1]) for k in range(1,len(idx)-1)]
    return out
def build(cut,edges,land,net,outer=(-4300,-5050,3330,3323),st=24.,T=420.):
    """cut: the rectangles that make up the careful map, edges: the straight pieces of its outline (1 across or 0 down, where, from, to, 1 if the map lies on the greater side); land(x,z): its heights. Returns triangles (n,3,12) for each square."""
    import sys;sys.path.insert(0,'/home/claude/lowry');import frames
    from shapely.geometry import LineString,Point,Polygon,box
    from shapely.ops import unary_union
    from shapely.prepared import prep
    sx0,sz0,sx1,sz1=outer;inner=unary_union([box(*q) for q in cut]).simplify(.01);pin=prep(inner);X=lambda c:c+sx0;Z=lambda r:r+sz0;raw={}
    for k in('dtm','dsm'): w=whole(k);raw[k]=frames.lay(np.where(np.isnan(w),-99,w).astype(np.float32),sx0,sz0,sx1,sz1,1.);del w
    D,S=[np.where(raw[k]<-50,np.nan,raw[k]) for k in('dtm','dsm')];del raw
    bad=np.isnan(D);print('survey missing beyond the border',round(bad.mean()*100,2),'%')
    if bad.any(): D=D[tuple(nd.distance_transform_edt(bad,return_distances=False,return_indices=True))]
    S=np.where(np.isnan(S),D,S);sm=cv2.blur(D,(9,9))
    low=(sm<-.2).astype(np.uint8);low=cv2.morphologyEx(low,cv2.MORPH_OPEN,np.ones((15,15),np.uint8));lb,n=nd.label(low);sz=nd.sum(low,lb,range(1,n+1));river=np.isin(lb,[i+1 for i in range(n) if sz[i]>60000]);print('river',round(river.sum()/1e4),'ha; level',round(float(np.median(D[river])),2))
    tri=[]
    def add(P,slot,N=None):
        P=np.asarray(P,float).reshape(-1,3,3);a=np.zeros((len(P),3,12));a[:,:,:3]=P
        if N is None: n=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9);a[:,:,3:6]=n[:,None]
        else: a[:,:,3:6]=N
        a[:,:,11]=slot;tri.append(a)
    # land and water, on a grid that meets the border exactly
    def ax(a,d,v):
        v=sorted({a,d,*v});o=[a]
        for p,q in zip(v,v[1:]): n=max(1,round((q-p)/st));o+=[p+(q-p)*i/n for i in range(1,n+1)]
        return np.array(o)
    gx,gz=ax(sx0,sx1,[e[1] for e in edges if not e[0]]),ax(sz0,sz1,[e[1] for e in edges if e[0]]);GX,GZ=np.meshgrid(gx,gz)
    ci=np.clip((GX-X(0)).round().astype(int),0,D.shape[1]-1);ri=np.clip((GZ-Z(0)).round().astype(int),0,D.shape[0]-1);H=sm[ri,ci]-.3;rv=cv2.blur(river.astype(np.float32),(13,13))[ri,ci]>.5;H=np.where(rv,-3.,np.maximum(H,.5))
    rim=np.zeros(GX.shape,bool)
    for a_,c_,lo_,hi_,_ in edges: rim|=(abs((GZ if a_ else GX)-c_)<.1)&((GX if a_ else GZ)>=lo_-.1)&((GX if a_ else GZ)<=hi_+.1)
    for r,c in np.argwhere(rim): H[r,c]=max(land(GX[r,c],GZ[r,c]),-3) if not rv[r,c] else -3
    gy,gxg=np.gradient(H,gz,gx);NN=np.dstack([-gxg,np.ones_like(H),-gy]);NN/=np.linalg.norm(NN,axis=2,keepdims=True);V=np.dstack([GX,H,GZ])
    cx,cz=(gx[1:]+gx[:-1])/2,(gz[1:]+gz[:-1])/2;CX,CZ=np.meshgrid(cx,cz);inn=np.zeros(CX.shape,bool)
    for q in cut: inn|=(CX>q[0])&(CX<q[2])&(CZ>q[1])&(CZ<q[3])
    out=~inn
    a,b,c,d=[(slice(i,i-1 or None),slice(j,j-1 or None)) for i,j in((0,0),(1,0),(0,1),(1,1))]
    q=lambda A:np.stack([np.stack([A[a][out],A[b][out],A[c][out]],1),np.stack([A[c][out],A[b][out],A[d][out]],1)],1).reshape(-1,3,3)
    add(q(V),PAPER,q(NN));lo=np.minimum.reduce([H[a],H[b],H[c],H[d]])<0;keep=out;out=out&lo;W=np.dstack([GX,np.zeros_like(H)-.02,GZ]);add(q(W),WATER);out=keep
    # roads, traced from the map: laid just over the land, straight across water, and joined to the careful map's roads where those meet the border
    import json
    from shapely.strtree import STRtree
    frame=box(sx0+30,sz0+30,sx1-30,sz1-30).difference(inner);R_=[]
    for w,p in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'sketch_roads.json'))):
        g=LineString(np.array(p).reshape(-1,2)).intersection(frame)
        for l in (g.geoms if hasattr(g,'geoms') else [g]):
            if l.geom_type=='LineString' and l.length>2: R_.append([w,l])
    tree=STRtree([l for _,l in R_]);joined=0;ring=inner.exterior;meet=[]
    for e in net:
        q=np.array(e[5]).reshape(-1,3)
        if len(q)<2: continue
        for a_,b_ in((q[0],q[min(2,len(q)-1)]),(q[-1],q[max(-3,-len(q))])):
            d=ring.distance(Point(a_[0],a_[2]))
            if d>14: continue
            u=np.array([a_[0]-b_[0],a_[2]-b_[2]]);u/=max(1e-6,np.hypot(*u));P=Point(a_[0],a_[2]);near=[(R_[i][1].distance(P),i) for i in tree.query(P.buffer(60))];best=None
            for dd,i in near:
                l=R_[i][1]
                for t in np.linspace(0,l.length,max(2,int(l.length/4))):
                    c=np.array(l.interpolate(t).coords[0]);v=c-[a_[0],a_[2]];L=np.hypot(*v)
                    if 1<L<60 and v@u/L>.55 and (best is None or L-20*(v@u/L)<best[0]): best=(L-20*(v@u/L),c,R_[i][0])
            if best: meet.append([max(e[3],best[2]*.8),LineString([(a_[0],a_[2]),tuple(best[1])])]);joined+=1
            elif not pin.contains(Point(a_[0]+u[0]*30,a_[2]+u[1]*30)): meet.append([e[3],LineString([(a_[0],a_[2]),(a_[0]+u[0]*45,a_[2]+u[1]*45)])])
    meet=[[w,g] for w,l in meet for g in [l.difference(inner.buffer(-1,join_style=2))] if g.geom_type=='LineString' and g.length>1]
    print('roads beyond the border',len(R_),'pieces',round(sum(l.length for _,l in R_)/1000),'km; joined at the border',joined,'of',len(meet));R_+=meet
    def hh(x,z):                             # the height of the land as drawn
        i=int(np.clip(np.searchsorted(gx,x)-1,0,len(gx)-2));j=int(np.clip(np.searchsorted(gz,z)-1,0,len(gz)-2));fx=(x-gx[i])/(gx[i+1]-gx[i]);fz=(z-gz[j])/(gz[j+1]-gz[j]);a,b,c,d=H[j,i],H[j+1,i],H[j,i+1],H[j+1,i+1]
        return a+(b-a)*fz+(c-a)*fx if fx+fz<=1 else d+(c-d)*(1-fz)+(b-d)*(1-fx)
    wet=lambda x,z:hh(x,z)<.5
    UP=np.array([0,1.,0]);Q=[]
    for w,l in R_:
        n=max(1,int(np.ceil(l.length/9)));ts=np.unique(np.r_[np.linspace(0,l.length,n+1),[l.project(Point(c)) for c in l.coords]]);p=np.array([l.interpolate(t).coords[0] for t in ts])
        if len(p)<2: continue
        t=np.gradient(p,axis=0);t/=np.maximum(np.hypot(*t.T)[:,None],1e-6);nn=np.column_stack([-t[:,1],t[:,0]]);y=np.array([max(hh(*c),hh(*(c+o*w/2)),hh(*(c-o*w/2))) for c,o in zip(p,nn)])+.55
        W_=np.array([wet(*c) for c in p])
        if W_.all(): continue
        if W_.any(): y[W_]=np.maximum(np.interp(ts[W_],ts[~W_],y[~W_]),6)
        A_,B_=p+nn*w/2,p-nn*w/2
        for i in range(len(p)-1):
            a,b,c,d=[A_[i][0],y[i],A_[i][1]],[B_[i][0],y[i],B_[i][1]],[A_[i+1][0],y[i+1],A_[i+1][1]],[B_[i+1][0],y[i+1],B_[i+1][1]];Q+=[a,b,c,c,b,d]
        for c,yy in((p[0],y[0]),(p[-1],y[-1])):
            k_=[[c[0]+w/2*np.cos(v),yy-.02,c[1]+w/2*np.sin(v)] for v in np.linspace(0,2*np.pi,7)[:-1]];Q+=[v for i in range(1,5) for v in(k_[0],k_[i],k_[i+1])]
    Q=np.array(Q).reshape(-1,3,3);f=np.cross(Q[:,1]-Q[:,0],Q[:,2]-Q[:,0])[:,1]<0;Q[f]=Q[f][:,::-1];add(Q,ROAD,UP)
    # blocks: whatever stands up with a smooth top; rough tops are trees and are left out
    h=S-D;rough=cv2.blur(abs(S-cv2.medianBlur(S,5)),(5,5));B=((h>2.6)&(rough<.42)).astype(np.uint8);B=cv2.morphologyEx(B,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));B=cv2.morphologyEx(B,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8));B=cv2.morphologyEx(B,cv2.MORPH_OPEN,np.ones((4,4),np.uint8));B[river]=0
    for q in cut: a0,b0,a1,b1=[max(0,int(round(v))) for v in(q[0]-sx0-1,q[1]-sz0-1,q[2]-sx0+1,q[3]-sz0+1)];B[b0:b1,a0:a1]=0
    n,lab,stt,_=cv2.connectedComponentsWithStats(B,connectivity=4);nb=0;gone=0;MR=[l for w,l in R_ if w>=9]+[l for _,l in meet];MT=STRtree(MR)
    for i in range(1,n):
        x,y,w,k,A=stt[i]
        if A<38: continue
        m=(lab[y:y+k,x:x+w]==i);t=h[y:y+k,x:x+w][m];g=D[y:y+k,x:x+w][m];M=cv2.copyMakeBorder(m.astype(np.uint8),1,1,1,1,cv2.BORDER_CONSTANT);cs,_=cv2.findContours(M,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);cn=max(cs,key=cv2.contourArea)
        (px,py),(rw,rh),_=R=cv2.minAreaRect(cn)
        if min(rw,rh)<3.2: continue
        p=cv2.boxPoints(R) if A>.66*(rw+1)*(rh+1) else cv2.approxPolyDP(cn,2.2,True)[:,0].astype(float)
        if len(p)<3: continue
        p=np.column_stack([X(p[:,0]+x-1),Z(p[:,1]+y-1)]);s=np.sum(p[:,0]*np.roll(p[:,1],-1)-np.roll(p[:,0],-1)*p[:,1])
        if s<0: p=p[::-1]
        if abs(s)<60: continue
        f=Polygon(p).buffer(0)
        if any(MR[q].intersection(f).length>4 for q in MT.query(f)): gone+=1;continue       # a flyover or gantry, not a building
        lo=float(np.percentile(g,10))-1.2;hi=float(np.median(g)+np.percentile(t,70));L=len(p);T_=[]
        for e in range(L): (ax_,az),(bx,bz)=p[e],p[(e+1)%L];T_+=[[ax_,lo,az],[ax_,hi,az],[bx,lo,bz],[bx,lo,bz],[ax_,hi,az],[bx,hi,bz]]
        add(T_,BLOCK);add([[p[v][0],hi,p[v][1]] for t_ in earcut(p) for v in t_[::-1]],ROOF,np.array([0,1.,0]));nb+=1
    print('blocks',nb,'taken off the roads',gone)
    # the border: a dark red dashed line on the ground, just outside the careful map
    def hgt(x,z): return max(land(x,z),0)+.7
    for (ax_,az),(bx,bz),(ox,oz) in [(((lo_,c_),(hi_,c_),(0,-1 if g_ else 1)) if a_ else ((c_,lo_),(c_,hi_),(-1 if g_ else 1,0))) for a_,c_,lo_,hi_,g_ in edges]:
        L=np.hypot(bx-ax_,bz-az);u=((bx-ax_)/L,(bz-az)/L);t=0.
        while t<L:
            for k in range(3):
                s,e=t+k*8,min(L,t+k*8+8)
                if s>=L: break
                P=[(ax_+u[0]*s,az+u[1]*s),(ax_+u[0]*e,az+u[1]*e)];Y=[hgt(*v) for v in P];Q=[[P[0][0]+ox*w,Y[0],P[0][1]+oz*w] for w in(-3,3)]+[[P[1][0]+ox*w,Y[1],P[1][1]+oz*w] for w in(-3,3)];add([Q[0],Q[1],Q[2],Q[2],Q[1],Q[3]],LINE,np.array([0,1.,0]))
            t+=36
    A=np.concatenate(tri);k=np.floor(A[:,:,[0,2]].mean(1)/T).astype(int);print('sketch triangles',len(A));return {(int(i),int(j)):A[(k==[i,j]).all(1)] for i,j in np.unique(k,axis=0)}
