"""Find where a road and the ground disagree: every end of every bridge, and every step or hump roadcheck.py/rough.py found. Writes bed.json: strips [width, [x,y,z,...]] for bed.py to level.
Run by hand after a build: dump.py, roadcheck.py, rough.py, bedfind.py, then build again."""
import json,numpy as np
from scipy.spatial import cKDTree
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];st=C['st'];H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10
def bil(H,a,b):
    i,j=a.astype(int),b.astype(int);u,v=a-i,b-j;return (H[j,i]*(1-u)+H[j,i+1]*u)*(1-v)+(H[j+1,i]*(1-u)+H[j+1,i+1]*u)*v
def ground(x,z):
    a=np.clip((x-X0)/st,0,C['nx']-1.01);b=np.clip((z-Z0)/st,0,C['nz']-1.01);g=bil(H,a,b)
    for c in C['cuts']:
        a=(x-c['x'])/c['s'];b=(z-c['z'])/c['s'];k=(a>=0)&(b>=0)&(a<c['nx']-1.01)&(b<c['nz']-1.01)
        if not k.any(): continue
        h=np.array(c['h'],float).reshape(c['nz'],c['nx'])/10;h[h<-90]=-1e5;g[k]=np.maximum(g[k],bil(h,a[k],b[k]))
    return g
if __name__=='__main__':
    R=np.load('/tmp/rc.npy');rg=np.load('/tmp/rough.npy');T=cKDTree(rg[:,:2]);out=[];ends=[];nb=nr=0
    for i in np.unique(R[:,0]).astype(int):
        e=C['net'][i];r=R[R[:,0]==i];m=r[r[:,1]==0];m=m[np.argsort(m[:,2])];w=e[3]
        if len(m)<5: continue
        t,x,y,z,top=m[:,2],m[:,3],m[:,4],m[:,5],m[:,6];g=ground(x,z)-y;L=r[r[:,1]<0];Q=r[r[:,1]>0];L=L[np.argsort(L[:,2])];Q=Q[np.argsort(Q[:,2])]
        side=np.minimum(np.interp(t,L[:,2],ground(L[:,3],L[:,5])-L[:,4]),np.interp(t,Q[:,2],ground(Q[:,3],Q[:,5])-Q[:,4])) if len(L)>1 and len(Q)>1 else g
        deck=(abs(top)<1.3)&(g<-1.1);gap=(g<-1.1)&~deck&(g>-7)&(top<-1.1);land=(g>-1.1)&(g<2.4);want=np.zeros(len(t),bool);dk=np.full(len(t),np.nan)
        for k in range(1,len(t)):
            if deck[k]!=deck[k-1]:
                a=k if deck[k-1] else k-1;d=k-1 if deck[k-1] else k;on=abs(t-t[a])<20;on&=~deck|(abs(t-t[a])<2.6);want|=on;dk[d]=top[d];nb+=1
                u=(t-t[a])*(1 if a>d else -1);s=np.flatnonzero((u>-7)&(u<13)&((u>=0)|(g>-1.7)));far=s[np.argmax(u[s])]
                if len(s)>3 and not((-560<x[a]<30 and z[a]<-1440) or (-130<x[a]<60 and z[a]<-1330) or (-250<x[a]<-80 and -500<z[a]<-240)):
                    dv=float(np.median(top[[q for q in s if deck[q]] or [d]]));gv=float(np.clip(g[far],-.6,.5)) if land[far] else dv;ends.append([w,[round(float(v),2) for q in s for v in(x[q],y[q]+(dv-.06 if u[q]<5 else dv-.06+(gv+.12-dv+.06)*(u[q]-5)/8),z[q])]])
        near=np.array([len(v)>0 for v in T.query_ball_point(np.c_[x,z],2.5)])&land
        for k in np.flatnonzero(near):
            if (rg[T.query_ball_point([x[k],z[k]],2.5)][:,3]==i).any(): want|=(abs(t-t[k])<11)&land;nr+=1
        for q in np.flatnonzero(gap): want|=(abs(t-t[q])<9)&~deck      # a road crossing a hollow with nothing under it
        want&=(g>-7)&(g<2.4)&~(((x>-560)&(x<30)&(z<-1440))|((x>-705)&(x<-590)&(z>852)&(z<1075))|((x>-130)&(x<60)&(z<-1330))|((x>-250)&(x<-80)&(z>-500)&(z<-240)));k=0      # the north interchange and Swan House are shaped by hand
        while k<len(t):
            if not want[k]: k+=1;continue
            j=k
            while j+1<len(t) and want[j+1]: j+=1
            if j-k>=3:
                o=[(q,dk[q]-.16) for q in range(k,j+1) if dk[q]==dk[q]]
                for q in(k,j):                                    # the ends of the strip start from the ground as it is
                    if not any(abs(t[q]-t[p])<3 for p,_ in o): o.append((q,float(np.clip(g[q],-.5,.6)) if land[q] else 0.))
                o.sort();off=np.interp(np.arange(k,j+1),[p for p,_ in o],[v for _,v in o])
                bad=np.maximum(abs(g[k:j+1]-off),abs(side[k:j+1]-off)).max()
                if bad>.35: out.append([w,[round(float(v),2) for q in range(k,j+1) for v in(x[q],y[q]+off[q-k],z[q])],[int(not any(abs(t[q]-t[p])<3 for p in range(len(t)) if dk[p]==dk[p])) for q in(k,j)]])
            k=j+1
    old=json.load(open('bed.json')) if __import__('os').path.exists('bed.json') and '-a' in __import__('sys').argv else []
    json.dump(old+out,open('bed.json','w'),separators=(',',':'));json.dump(ends,open('ends.json','w'),separators=(',',':'));print('bridge ends',nb,'strips to level',len(out),'metres',round(sum(len(p)//3*1.5 for _,p,_f in out)))
