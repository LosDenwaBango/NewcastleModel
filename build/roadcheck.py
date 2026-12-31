"""Drive every road over the surfaces that are really drawn (from dump.py) and list bumps, gaps and steps. Used as the last check before publishing."""
import json,numpy as np,sys
from collections import defaultdict
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];T=np.load('/tmp/tri.npy').astype(float)
S=[]
for i,e in enumerate(C['net']):
    p=np.array(e[5],float).reshape(-1,3);d=np.r_[0,np.cumsum(np.hypot(np.diff(p[:,0]),np.diff(p[:,2])))]
    if d[-1]<1: continue
    t=np.linspace(0,d[-1],max(2,int(d[-1]/1.5)+1));q=np.c_[[np.interp(t,d,p[:,k]) for k in range(3)]].T;g=np.gradient(q[:,[0,2]],axis=0);g/=np.maximum(1e-6,np.hypot(*g.T))[:,None]
    for o in(-.36,0,.36):
        for k in range(len(q)): S.append((i,o,t[k],q[k,0]-g[k,1]*o*e[3],q[k,1],q[k,2]+g[k,0]*o*e[3]))
S=np.array(S);S=S[(S[:,3]>X0+4)&(S[:,3]<X1-4)&(S[:,5]>Z0+4)&(S[:,5]<Z1-4)]
c=6.;W=int((X1-X0)/c)+2;cell=((S[:,5]-Z0)//c).astype(int)*W+((S[:,3]-X0)//c).astype(int);o=np.argsort(cell);S=S[o];cell=cell[o]
top=np.full(len(S),-1e9);near=np.full(len(S),1e9);occ=set(cell.tolist())
lo=T.min(1);hi=T.max(1);a0=((lo[:,0]-X0)//c).astype(int);a1=((hi[:,0]-X0)//c).astype(int);b0=((lo[:,2]-Z0)//c).astype(int);b1=((hi[:,2]-Z0)//c).astype(int)
idx=defaultdict(list)
for n in np.flatnonzero((a1>=0)&(b1>=0)&((a1-a0)*(b1-b0)<4000)):
    for j in range(b0[n],b1[n]+1):
        for i in range(a0[n],a1[n]+1):
            if j*W+i in occ: idx[j*W+i].append(n)
u,st=np.unique(cell,return_index=True);st=np.r_[st,len(cell)]
for k,cc in enumerate(u):
    ns=idx.get(cc)
    if not ns: continue
    t=T[ns];s=S[st[k]:st[k+1]];x=s[:,3][:,None];z=s[:,5][:,None];A,B,D=t[:,0],t[:,1],t[:,2]
    den=(B[:,2]-D[:,2])*(A[:,0]-D[:,0])+(D[:,0]-B[:,0])*(A[:,2]-D[:,2]);den=np.where(abs(den)<1e-9,1e-9,den)
    l1=((B[:,2]-D[:,2])*(x-D[:,0])+(D[:,0]-B[:,0])*(z-D[:,2]))/den;l2=((D[:,2]-A[:,2])*(x-D[:,0])+(A[:,0]-D[:,0])*(z-D[:,2]))/den;l3=1-l1-l2
    y=l1*A[:,1]+l2*B[:,1]+l3*D[:,1];ok=(l1>-1e-4)&(l2>-1e-4)&(l3>-1e-4);r=y-s[:,4][:,None]
    top[st[k]:st[k+1]]=np.where(ok&(r<1.9)&(r>-6),r,-1e9).max(1)
np.save('/tmp/rc.npy',np.c_[S,top])
bad=(top>.4)|(top<-.55);G=defaultdict(list)
for s,t in zip(S[bad],top[bad]): G[(int(s[3]//30),int(s[5]//30))].append((*s,t))
print('road samples',len(S),'out by more than 40-55cm:',int(bad.sum()),'in',len(G),'places')
R=sorted(G.values(),key=lambda v:-len(v))
for v in R[:int(sys.argv[1]) if len(sys.argv)>1 else 60]:
    v=np.array(v);h=v[:,6];print(len(v),'at',v[:,[3,5]].mean(0).round().astype(int).tolist(),'over',round(h.max(),1),'under',round(h[h>-50].min() if (h>-50).any() else -99,1),'none',int((h<-50).sum()),'edges',sorted(set(v[:,0].astype(int)))[:6],'k',sorted({C['net'][int(i)][4] for i in v[:,0]}))
# a road painted under a railway where no opening is listed would run into a blank wall
import cv2
G_=cv2.imread('site/ground.png');kx=G_.shape[1]/(X1-X0);kz=G_.shape[0]/(Z1-Z0);w_=[]
for r in C['rails']:
    q=np.array(r['p'],float).reshape(-1,4);s=np.r_[0,np.cumsum(np.hypot(np.diff(q[:,0]),np.diff(q[:,2])))]
    if r['n'] in('over','bykroad','cx','cw') or r['bk']: continue
    for i in range(1,len(q)-1):
        x,z=q[i,0],q[i,2]
        if X0<x<X1 and Z0<z<Z1 and G_[int((z-Z0)*kz),int((x-X0)*kx),2]>150 and q[i,1]-q[i,3]>2 and not any(o[0]-4<s[i]<o[1]+4 for o in r['o']): w_.append((r['n'],round(x),round(z)))
print('roads into a railway wall:',w_)
