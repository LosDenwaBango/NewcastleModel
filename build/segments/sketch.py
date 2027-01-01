"""The rough surround: land, river and plain blocks straight from the laser survey, uncoloured, and the dashed line that marks where the careful map stops."""
import numpy as np,cv2,os
from PIL import Image
from scipy import ndimage as nd
Image.MAX_IMAGE_PIXELS=None
LD='/home/claude/lidar/';E0,N0=425312.9,563772.8
PAPER,BLOCK,ROOF,WATER,LINE=25,8,26,15,31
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
def build(cut,land,margin=2000,st=24.,T=420.):
    """cut: the border x0,z0,x1,z1; land(x,z): heights of the careful model along it. Returns triangles (n,3,12) for each square."""
    DT,DS=whole('dtm'),whole('dsm');x0,z0,x1,z1=cut;sx0,sz0,sx1,sz1=x0-margin,z0-margin,x1+margin,z1+margin
    col=lambda x:np.clip((E0+np.asarray(x)-420000),0,9999);row=lambda z:np.clip(570000-(N0-np.asarray(z)),0,9999)
    r0,r1,c0,c1=int(row(sz0)),int(row(sz1)),int(col(sx0)),int(col(sx1));D=DT[r0:r1,c0:c1].copy();S=DS[r0:r1,c0:c1].copy();X=lambda c:c+c0+420000-E0+.5;Z=lambda r:N0-570000+(r+r0)+.5
    bad=np.isnan(D);print('survey missing beyond the border',round(bad.mean()*100,2),'%')
    if bad.any(): D=D[tuple(nd.distance_transform_edt(bad,return_distances=False,return_indices=True))]
    S=np.where(np.isnan(S),D,S);sm=cv2.blur(D,(9,9))
    low=(sm<2.2).astype(np.uint8);low=cv2.morphologyEx(low,cv2.MORPH_OPEN,np.ones((15,15),np.uint8));lb,n=nd.label(low);sz=nd.sum(low,lb,range(1,n+1));river=np.isin(lb,[i+1 for i in range(n) if sz[i]>60000]);print('river',round(river.sum()/1e4),'ha; level',round(float(np.median(D[river])),2))
    tri=[]
    def add(P,slot,N=None):
        P=np.asarray(P,float).reshape(-1,3,3);a=np.zeros((len(P),3,12));a[:,:,:3]=P
        if N is None: n=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9);a[:,:,3:6]=n[:,None]
        else: a[:,:,3:6]=N
        a[:,:,11]=slot;tri.append(a)
    # land and water, on a grid that meets the border exactly
    ax=lambda a,b,c,d:np.r_[np.arange(b-st,a,-st)[::-1],b,np.arange(b+st,c-st/2,st),c,np.arange(c+st,d,st)]
    gx,gz=ax(sx0,x0,x1,sx1),ax(sz0,z0,z1,sz1);GX,GZ=np.meshgrid(gx,gz)
    ci=np.clip((GX-X(0)).round().astype(int),0,D.shape[1]-1);ri=np.clip((GZ-Z(0)).round().astype(int),0,D.shape[0]-1);H=sm[ri,ci]-.35;rv=cv2.blur(river.astype(np.float32),(13,13))[ri,ci]>.5;H=np.where(rv,-3.,np.maximum(H,.5))
    rim=((abs(GX-x0)<.1)|(abs(GX-x1)<.1))&(GZ>=z0-.1)&(GZ<=z1+.1)|((abs(GZ-z0)<.1)|(abs(GZ-z1)<.1))&(GX>=x0-.1)&(GX<=x1+.1)
    for r,c in np.argwhere(rim): H[r,c]=max(land(GX[r,c],GZ[r,c]),-3) if not rv[r,c] else -3
    gy,gxg=np.gradient(H,gz,gx);NN=np.dstack([-gxg,np.ones_like(H),-gy]);NN/=np.linalg.norm(NN,axis=2,keepdims=True);V=np.dstack([GX,H,GZ])
    cx,cz=(gx[1:]+gx[:-1])/2,(gz[1:]+gz[:-1])/2;CX,CZ=np.meshgrid(cx,cz);out=~((CX>x0)&(CX<x1)&(CZ>z0)&(CZ<z1))
    a,b,c,d=[(slice(i,i-1 or None),slice(j,j-1 or None)) for i,j in((0,0),(1,0),(0,1),(1,1))]
    q=lambda A:np.stack([np.stack([A[a][out],A[b][out],A[c][out]],1),np.stack([A[c][out],A[b][out],A[d][out]],1)],1).reshape(-1,3,3)
    add(q(V),PAPER,q(NN));lo=np.minimum.reduce([H[a],H[b],H[c],H[d]])<0;keep=out;out=out&lo;W=np.dstack([GX,np.zeros_like(H)-.02,GZ]);add(q(W),WATER);out=keep
    # blocks: whatever stands up with a smooth top; rough tops are trees and are left out
    h=S-D;rough=cv2.blur(abs(S-cv2.medianBlur(S,5)),(5,5));B=((h>2.6)&(rough<.42)).astype(np.uint8);B=cv2.morphologyEx(B,cv2.MORPH_OPEN,np.ones((3,3),np.uint8));B=cv2.morphologyEx(B,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8));B=cv2.morphologyEx(B,cv2.MORPH_OPEN,np.ones((4,4),np.uint8));B[river]=0
    a0,b0,a1,b1=[int(round(v)) for v in(x0-X(0)-1,z0-Z(0)-1,x1-X(0)+1,z1-Z(0)+1)];B[b0:b1,a0:a1]=0
    n,lab,stt,_=cv2.connectedComponentsWithStats(B,connectivity=4);nb=0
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
        lo=float(np.percentile(g,10))-1.2;hi=float(np.median(g)+np.percentile(t,70));L=len(p);T_=[]
        for e in range(L): (ax_,az),(bx,bz)=p[e],p[(e+1)%L];T_+=[[ax_,lo,az],[ax_,hi,az],[bx,lo,bz],[bx,lo,bz],[ax_,hi,az],[bx,hi,bz]]
        add(T_,BLOCK);add([[p[v][0],hi,p[v][1]] for t_ in earcut(p) for v in t_[::-1]],ROOF,np.array([0,1.,0]));nb+=1
    print('blocks',nb)
    # the border: a dark red dashed line on the ground, just outside the careful map
    def hgt(x,z): return max(land(x,z),0)+.7
    for (ax_,az),(bx,bz),(ox,oz) in(((x0,z0),(x1,z0),(0,-1)),((x1,z0),(x1,z1),(1,0)),((x1,z1),(x0,z1),(0,1)),((x0,z1),(x0,z0),(-1,0))):
        L=np.hypot(bx-ax_,bz-az);u=((bx-ax_)/L,(bz-az)/L);t=0.
        while t<L:
            for k in range(3):
                s,e=t+k*8,min(L,t+k*8+8)
                if s>=L: break
                P=[(ax_+u[0]*s,az+u[1]*s),(ax_+u[0]*e,az+u[1]*e)];Y=[hgt(*v) for v in P];Q=[[P[0][0]+ox*w,Y[0],P[0][1]+oz*w] for w in(-3,3)]+[[P[1][0]+ox*w,Y[1],P[1][1]+oz*w] for w in(-3,3)];add([Q[0],Q[1],Q[2],Q[2],Q[1],Q[3]],LINE,np.array([0,1.,0]))
            t+=36
    A=np.concatenate(tri);k=np.floor(A[:,:,[0,2]].mean(1)/T).astype(int);print('sketch triangles',len(A));return {(int(i),int(j)):A[(k==[i,j]).all(1)] for i,j in np.unique(k,axis=0)}
