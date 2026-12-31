import json,numpy as np,sys
from collections import defaultdict
C=json.load(open('site/city.json'));R=np.load('/tmp/rc.npy');o=np.lexsort((R[:,2],R[:,1],R[:,0]));R=R[o];P=[]
key=np.flatnonzero(np.r_[True,(np.diff(R[:,0])!=0)|(np.diff(R[:,1])!=0),True])
for a,b in zip(key[:-1],key[1:]):
    r=R[a:b];h=r[:,6]
    if b-a<6: continue
    for k in range(b-a):
        w=h[max(0,k-9):k+10];w=w[w>-50];med=np.median(w) if len(w) else 0
        st=abs(h[k]-h[k-1]) if k and h[k]>-50 and h[k-1]>-50 else 0
        v=9 if h[k]<-50 else max(st/.45,abs(h[k]-med)/.6)
        if v>1: P.append((r[k,3],r[k,5],v,r[k,0],h[k],med,r[k,4]))
P=np.array(P);np.save('/tmp/rough.npy',P)
# group
from scipy.spatial import cKDTree
from scipy.sparse.csgraph import connected_components
t=cKDTree(P[:,:2]);n,l=connected_components(t.sparse_distance_matrix(t,14))
print('rough samples',len(P),'places',n);g=[P[l==i] for i in range(n)];g=[v for v in g if len(v)>1];g.sort(key=lambda v:-v[:,2].sum())
for v in g[:int(sys.argv[1])]:
    ed=sorted(set(v[:,3].astype(int)));h=v[:,4];print(v[:,:2].mean(0).round().astype(int).tolist(),'n',len(v),'size',np.ptp(v[:,:2],axis=0).round().astype(int).tolist(),'worst',round(v[:,2].max(),1),'h',round(h.min(),1),round(h.max(),1),ed[:5],[C['net'][e][4] for e in ed[:5]],round(v[:,6].mean()))
print(len(g))
