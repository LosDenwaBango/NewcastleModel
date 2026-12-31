"""Make the ground, the roads and the bridges agree. The ground is a 6 m grid, the road its own smooth line and a bridge its own deck; where they meet this gives the road a level bed with sloping shoulders, laid over ground that sags and cut into ground that humps. Places come from bed.json (see bedfind.py)."""
import json,numpy as np
from scipy.spatial import cKDTree
from scipy.sparse.csgraph import connected_components
from bedfind import ground,C
B=json.load(open('bed.json'));P=[];SK=json.load(open('bedskip.json'))                    # looked at and better left as they were
B=[b for b in B if not any(abs(b[1][i]-x)<4 and abs(b[1][i+2]-z)<4 for x,z in SK for i in range(0,len(b[1]),3))]
if not B: raise SystemExit(0)
for n,(w,p,fl) in enumerate(B):
    q=np.array(p).reshape(-1,3);d=np.r_[0,np.cumsum(np.hypot(*np.diff(q[:,[0,2]],axis=0).T))];t=np.arange(0,d[-1]+.01,.75);P+=[(np.interp(a,d,q[:,0]),np.interp(a,d,q[:,1]),np.interp(a,d,q[:,2]),w/2+1.0,n,max(fl[0]*max(0,1-a/7),fl[1]*max(0,1-(d[-1]-a)/7))) for a in t]
P=np.array(P);T=cKDTree(P[:,[0,2]]);_,lab=connected_components(T.sparse_distance_matrix(T,9))
RL=[];
for r in C['rails']:
    if r['n'] not in('over','bykroad'): q=np.array(r['p'],float).reshape(-1,4);RL+=[(x,y,z,r['w']/2+.6) for x,y,z in q[:,:3]]
for tr in C['tracks']: q=np.array(tr[1],float).reshape(-1,3);RL+=[(x,y,z,3.2) for x,y,z in q]
for e in C['net']: q=np.array(e[5],float).reshape(-1,3);RL+=[(x,y,z,e[3]/2+1) for x,y,z in q]
RL=np.array(RL);RT=cKDTree(RL[:,[0,2]])
G_=ground(RL[:,0],RL[:,2]);OP=RL[G_<RL[:,1]+1.6];OT=cKDTree(OP[:,[0,2]]);side=np.zeros(len(P),bool)                  # a lower road or line running alongside: that needs a wall or its own slope, not a bank
for a_,v in enumerate(OT.query_ball_point(P[:,[0,2]],13)):
    if v: side[a_]=(OP[v][:,1]<P[a_,1]-1.3).any()
drop=[n for n in range(len(B)) if side[P[:,4]==n].mean()>.6];print('left alone, road alongside:',len(drop));P=P[~np.isin(P[:,4],drop)]
T=cKDTree(P[:,[0,2]]);_,lab=connected_components(T.sparse_distance_matrix(T,9))
def bed(X,Z,TT,PP,reach=16):                           # level of the bed and how far outside it, blended between strips that share a junction
    d,i=TT.query(np.c_[X,Z],k=min(8,len(PP)),distance_upper_bound=reach);d=np.atleast_2d(d.T).T;i=np.atleast_2d(i.T).T;ok=np.isfinite(d);i=np.where(ok,i,0);o=np.where(ok,np.maximum(0,d-PP[i,3]),99);m=o.min(1);near=(o<m[:,None]+1.2)&ok
    w=near/(d*d+.4);y=(w*PP[i,1]).sum(1)/np.maximum(w.sum(1),1e-9);return y,m,ok.any(1)
EN=json.load(open('ends.json'));EP=np.array([(*v,w/2+.9) for w,p in EN for v in np.array(p).reshape(-1,3)]);ET=cKDTree(EP[:,[0,2]])
import cv2                                             # tarmac runs on under the end of every bridge, and the earth stays below the deck
Gd=cv2.imread('site/ground.png');_x0,_z0,_x1,_z1=C['ext'];kx=Gd.shape[1]/(_x1-_x0);kz=Gd.shape[0]/(_z1-_z0);m_=np.zeros(Gd.shape[:2],np.uint8)
for w,p in EN: q=np.array(p).reshape(-1,3);cv2.polylines(m_,[np.int32([[(x-_x0)*kx*16,(z-_z0)*kz*16] for x,z in q[:,[0,2]]])],False,255,int(round((w+1.2)*kx)),cv2.LINE_AA,4)
m_=(cv2.GaussianBlur(m_,(0,0),.7)/255.)[...,None];cv2.imwrite('site/ground.png',(Gd*(1-m_)+np.array([0,0,255.])*m_).round().astype(np.uint8))
cut=0                                                  # take the tops off humps, in every sheet of ground
def shave(X,Z,H,cell):
    global cut
    y,o,ok=bed(X,Z,T,P);lim=y-.12+np.maximum(0,o-cell*.75)*.7;k=ok&(H>lim)&(H<y+3.2)&(o<12);H=np.where(k,lim,H)
    y,o,ok=bed(X,Z,ET,EP);lim=y-.12+np.maximum(0,o-cell*.6)*.7;k2=ok&(H>lim)&(H<y+2.2)&(o<cell+2);cut+=int((k|k2).sum());return np.where(k2,lim,H),k|k2
X0,Z0=C['ext'][:2];st=C['st'];X,Z=np.meshgrid(X0+np.arange(C['nx'])*st,Z0+np.arange(C['nz'])*st);H=np.array(C['h'],float)/10
G0=lambda x,z:ground(x,z)
n_,k=shave(X.ravel(),Z.ravel(),H,st);new=[]
for i in np.flatnonzero(k): C['h'][i]=int(np.floor(n_[i]*10))
for c in C['cuts']:
    X,Z=np.meshgrid(c['x']+np.arange(c['nx'])*c['s'],c['z']+np.arange(c['nz'])*c['s']);h=np.array(c['h'],float)/10;n_,k=shave(X.ravel(),Z.ravel(),h,c['s']);sn=set(c['sn'][::3])
    for i in np.flatnonzero(k&(h>-900)): c['h'][i]=round(float(n_[i])*10,1)
def covered(x,z):
    m=np.zeros(x.shape,bool)
    for c in C['cuts']:
        a=np.round((x-c['x'])/c['s']).astype(int);b=np.round((z-c['z'])/c['s']).astype(int);k=(a>=0)&(b>=0)&(a<c['nx'])&(b<c['nz']);m[k]|=np.array(c['h'],float)[b[k]*c['nx']+a[k]]>-9000
    return m
def fill(X,Z,H,cell):                                  # lift the ground itself where it sags; no seam to see
    y,o,ok=bed(X,Z,T,P);b=y-.1-np.maximum(0,o-cell*.35)*.6;d,i=RT.query(np.c_[X,Z],k=8);low=np.where((d<RL[i,3]+cell*.9)&(RL[i,1]<y[:,None]-1.3),RL[i,1]-.3,1e9).min(1);b=np.where(o>.4,np.minimum(b,low),b)
    k=ok&(b>H+.04)&(H>-900)&(o<9)&(H>y-6.5)&~((low<1e8)&(H<y-1.5));return np.where(k,b,H),k
X,Z=np.meshgrid(X0+np.arange(C['nx'])*st,Z0+np.arange(C['nz'])*st);X,Z=X.ravel(),Z.ravel();H=np.array(C['h'],float)/10;n_,k=fill(X,Z,H,st);J=np.flatnonzero(k);hid=np.zeros(len(J),bool)
for a_ in(-1,0,1):
    for b_ in(-1,0,1): hid|=covered(X[J]+a_*st*.9,Z[J]+b_*st*.9)
for i in J[~hid]: C['h'][i]=int(round(n_[i]*10))
print('ground lifted at',int((~hid).sum()),'coarse points')
for c in C['cuts']:
    X,Z=np.meshgrid(c['x']+np.arange(c['nx'])*c['s'],c['z']+np.arange(c['nz'])*c['s']);h=np.array(c['h'],float)/10;n_,k=fill(X.ravel(),Z.ravel(),h,c['s'])
    for i in np.flatnonzero(k): c['h'][i]=round(float(n_[i])*10,1)
import importlib,bedfind;bedfind.C=C;bedfind.H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10
tot=0;s=1.5
for l in range(lab.max()+1):                           # and lay an embankment wherever the ground falls short
    Q=P[lab==l];TT=cKDTree(Q[:,[0,2]]);x0,z0=np.floor(Q[:,0].min()-14),np.floor(Q[:,2].min()-14);nx,nz=int((Q[:,0].max()+14-x0)/s)+1,int((Q[:,2].max()+14-z0)/s)+1
    if nx*nz>60000: print('large patch',nx,nz)
    X,Z=np.meshgrid(x0+np.arange(nx)*s,z0+np.arange(nz)*s);X,Z=X.ravel(),Z.ravel();y,o,ok=bed(X,Z,TT,Q);b=y-.05-o*.62-.7*Q[np.minimum(TT.query(np.c_[X,Z])[1],len(Q)-1),5]**1.5;g=bedfind.ground(X,Z)
    d,i=RT.query(np.c_[X,Z],k=8);low=np.where((d<RL[i,3]+.4)&(RL[i,1]<y[:,None]-1.3)&(g[:,None]<RL[i,1]+1.6),RL[i,1]-.4,1e9).min(1);b=np.where(o>.4,np.minimum(b,low),b)      # never spill on to a line or road below
    show=(ok&(b>g+.16)).reshape(nz,nx);keep=show.copy()
    for _ in range(2): keep=keep|np.roll(keep,1,0)|np.roll(keep,-1,0)|np.roll(keep,1,1)|np.roll(keep,-1,1)
    keep&=ok.reshape(nz,nx);h=np.where(keep.ravel(),np.round(b*10,1),-99999)
    if show.sum()<4 or (b-g)[show.ravel()].max()<.45: continue
    js,is_=np.nonzero(keep);j0,j1,i0,i1=js.min(),js.max()+1,is_.min(),is_.max()+1;h=h.reshape(nz,nx)[j0:j1,i0:i1];tot+=int(show.sum())
    if min(h.shape)<2: continue
    C['cuts'].append({'n':'bed','x':round(float(x0+i0*s),2),'z':round(float(z0+j0*s),2),'s':s,'ux':1.0,'uz':0.0,'nx':int(i1-i0),'nz':int(j1-j0),'g':30.0,'h':[int(v) if v<-9000 else round(float(v),1) for v in h.ravel()],'sn':[]})
print('beds',sum(c['n']=='bed' for c in C['cuts']),'nodes raised',tot,'shaved',cut);json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
