"""Packs the finished model into small files, one set for each 420 m square, so that a visitor fetches only what is near.
Levels: B buildings in full, R the same without small pieces, N close ground and detail, F distant ground, G ground paint. core.* is what every visit needs."""
import json,gzip,os,shutil,collections,numpy as np,cv2
H=os.path.dirname(os.path.abspath(__file__));RAW=H+'/raw/';OUT=H+'/out/';T=420.
shutil.rmtree(OUT,ignore_errors=True);os.makedirs(OUT+'t')
C=json.load(open(H+'/site/city.json'));X0,Z0,X1,Z1=C['ext'];I=json.load(open(RAW+'index.json'));sm=json.load(open(RAW+'small.json'))
def enc(a):                                  # whole numbers: difference from the one before, then byte by byte, so that they squeeze well
    a=np.asarray(a,np.int64);a=a.reshape(len(a),-1);x=np.diff(a,axis=0,prepend=np.zeros((1,a.shape[1]),np.int64));assert abs(x).max(initial=0)<2**31
    x=((x<<1)^(x>>63)).astype(np.uint32).T.ravel();return x.view(np.uint8).reshape(-1,4).T.tobytes()
def pack(path,head,parts):
    h=json.dumps(head,separators=(',',':')).encode();h+=b' '*(-len(h)%4);raw=len(h).to_bytes(4,'little')+h+b''.join(parts);z=gzip.compress(raw,9,mtime=0);open(OUT+path,'wb').write(z);return len(z)
def load(e):
    b=np.fromfile(RAW+e['f'],np.uint8);o=0;r=[]
    for c,ty,k in((e['n'],'f4',3),(e['n'],'f4',2),(e['n'],'f4',1),(e['m'],'u4',1),(e['n'],'i2',4),(e['n'],'i2',2),(e['n'],'u1',1)):
        s=c*k*np.dtype(ty).itemsize;r.append(b[o:o+s].view(ty).reshape(-1,k));o+=s
    P,Ce,S,X,N,Q,L=r
    return dict(v=np.hstack([P,N[:,:3]/32767.,Ce,Q,S,L]).astype(np.float64),x=X.reshape(-1,3).astype(np.int64))      # columns: xyz, normal, cell, count, seed, slot
def clip(tri,ax,c):                          # cut triangles (n,3,12) along one line; both sides get the same new corners
    d=tri[:,:,ax]-c;lo=d.min(1);hi=d.max(1);L=[tri[hi<=1e-9]];Rr=[tri[(lo>=-1e-9)&(hi>1e-9)]];M=tri[(lo<-1e-9)&(hi>1e-9)]
    for t in M:
        for keep,out in((lambda q:q<=0,L),(lambda q:q>=0,Rr)):
            p=[]
            for i in range(3):
                a,b=t[i],t[(i+1)%3];da,db=a[ax]-c,b[ax]-c
                if keep(da): p.append(a)
                if da*db<0:
                    u,w=(a,b) if tuple(a[:3])<tuple(b[:3]) else (b,a);f=(c-u[ax])/(w[ax]-u[ax]);q=u+(w-u)*f;q[ax]=c;q[6:]=a[6:];p.append(q)
            for i in range(1,len(p)-1): out.append(np.array([[p[0],p[i],p[i+1]]]))
    return np.concatenate(L),np.concatenate(Rr)
def weld(tri):
    v=tri.reshape(-1,12);k=np.round(v*[400,400,400,127,127,127,256,256,1,1,1e5,1]).astype(np.int64);_,first,inv=np.unique(k,axis=0,return_index=True,return_inverse=True);inv=inv.ravel()
    o=np.argsort(first);r=np.empty(len(o),np.int64);r[o]=np.arange(len(o));return v[first[o]],r[inv].reshape(-1,3)
def parts(v,x):
    x=x[(x[:,0]!=x[:,1])&(x[:,1]!=x[:,2])&(x[:,0]!=x[:,2])]
    return [enc(np.round(v[:,:3]*400)),enc(np.round(v[:,3:6]*127)),enc(np.round(v[:,6:8]*256)),enc(v[:,8:10]),enc(np.round(v[:,10:11]*65536)),enc(v[:,11:12]),enc(x.reshape(-1,1))],len(v),x.size
def cutup(tri):
    todo=[tri]
    for ax in(0,2):
        nxt=[]
        for t in todo:
            a=int(np.floor(t[:,:,ax].min()/T))+1
            while len(t) and a*T<t[:,:,ax].max(): l,t=clip(t,ax,a*T);nxt.append(l);a+=1
            nxt.append(t)
        todo=[t for t in nxt if len(t)]
    return todo
buck=collections.defaultdict(list)
for e in I:
    d=load(e);w=e['w'] or 'B'
    if e['x'] is None:                       # pieces kept outside the usual list: filed by where each of their corners lies
        tri=d['v'][d['x']];ks=np.floor(tri[:,:,[0,2]].mean(1)/T).astype(int);print('odd piece',len(tri),np.unique(ks,axis=0).tolist())
        for k in np.unique(ks,axis=0): buck[(*k,w,3 if e['kind']==0 else e['kind'],e['edge'])].append(tri[(ks==k).all(1)])
        continue
    key=(int(np.floor(e['x']/T)),int(np.floor(e['z']/T)))
    if e['kind']==1 or w!='B' and e['kind']!=0:
        tri=d['v'][d['x']];big=e['kind']==1
        if big:                              # ground is cut exactly on the square, so each square needs only its own paint
            todo=[tri]
            for ax in(0,2):
                nxt=[]
                for t in todo:
                    a=int(np.floor(t[:,:,ax].min()/T))+1
                    while len(t) and a*T<t[:,:,ax].max(): l,t=clip(t,ax,a*T);nxt.append(l);a+=1
                    nxt.append(t)
                todo=[t for t in nxt if len(t)]
            for t in todo:
                c=t.mean(1);ks=np.floor(c[:,[0,2]]/T).astype(int)
                for k in np.unique(ks,axis=0): buck[(*k,w,1,e['edge'])].append(t[(ks==k).all(1)])
            continue
    tri=d['v'][d['x']];wide=(tri[:,:,[0,2]].max(1)-tri[:,:,[0,2]].min(1)).max(1)>300
    for t in(cutup(tri[wide]) if wide.any() else []):        # the river is one great sheet: each square gets its own part
        c=t.mean(1);ks=np.floor(c[:,[0,2]]/T).astype(int)
        for k in np.unique(ks,axis=0): buck[(*k,w,e['kind'],e['edge'])].append(t[(ks==k).all(1)])
    if (~wide).any(): buck[(*key,w,e['kind'],e['edge'])].append(tri[~wide])
files=collections.defaultdict(list);ntri=collections.Counter()
def add(k,tri):
    i,j,w,kd,ed=k
    if not len(tri): return
    v,x=weld(tri);p,n,m=parts(v,x);files[(i,j,w)].append(([kd,ed,n,m,*[int(np.floor(q)) for q in v[:,:3].min(0)],*[int(np.ceil(q)) for q in v[:,:3].max(0)]],p));ntri[w]+=m//3
for k,l in buck.items():
    tri=np.concatenate(l);add(k,tri)
    if k[2]=='B':                            # from a distance: leave out everything small
        s=np.linalg.norm(tri[:,[1,2,0],:3]-tri[:,:,:3],axis=2).max(1);add((k[0],k[1],'R',k[3],k[4]),tri[(s>6)|(k[3]==1)])
import sketch
ld=np.fromfile(RAW+'land.f4','f4').reshape(sm['HH'],sm['HW']);at_=lambda x,z:float(ld[min(sm['HH']-1,max(0,round((z-Z0)/4))),min(sm['HW']-1,max(0,round((x-X0)/4)))])
for (i,j),t in sketch.build(C['cut'],C['edge'],at_,sm['net']).items(): add((i,j,'S',3,0),t)
man=collections.defaultdict(dict);size=collections.Counter()
for (i,j,w),l in files.items():
    n=pack(f't/{i}_{j}_{w}.bin',[q[0] for q in l],[b for q in l for b in q[1]]);man[f'{i}_{j}'][w]=n;size[w]+=n
# ---------- ground paint: a small picture of the whole, and a sharp piece for every square
G=[cv2.imread(f'{H}/site/{n}.png') for n in('ground','ground2','ground3')];h,w=G[0].shape[:2];kx=w/(X1-X0);kz=h/(Z1-Z0);PAD=10
for n,g in zip(('a','b','c'),G): cv2.imwrite(f'{OUT}over_{n}.webp',cv2.resize(g,(w//4,h//4),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,82]);size['over']+=os.path.getsize(f'{OUT}over_{n}.webp')
from PIL import Image
import io
for k in [q for q in man if 'F' in man[q] or 'N' in man[q]]:
    i,j=map(int,k.split('_'));a=max(0,int((i*T-X0)*kx)-PAD);b=min(w,int(np.ceil(((i+1)*T-X0)*kx))+PAD);c=max(0,int((j*T-Z0)*kz)-PAD);d=min(h,int(np.ceil(((j+1)*T-Z0)*kz))+PAD)
    if b-a<4 or d-c<4: continue
    im=[]
    for g,st_ in zip(G,(36,36,17)): g=(np.round(g[c:d,a:b]/float(st_))*st_).clip(0,255).astype(np.uint8);f=io.BytesIO();Image.fromarray(g[:,:,::-1]).save(f,'webp',lossless=True,quality=80,method=5);im.append(f.getvalue())
    hd=json.dumps({'box':[X0+a/kx,Z0+c/kz,(b-a)/kx,(d-c)/kz],'n':[len(q) for q in im]}).encode();hd+=b' '*(-len(hd)%4);q=len(hd).to_bytes(4,'little')+hd+b''.join(im);open(f'{OUT}t/{k}_G.bin','wb').write(q);man[k]['G']=len(q);size['G']+=len(q)
# ---------- what every visit needs
core={k:C[k] for k in('cut','edge','mstairs','ext','nx','nz','st','folk','parked','bo','net','nn','tracks','hid','br')};core.update(chim=[[round(a,2) for a in c] for c in sm['chim']],stands=sm['stands'],topcars=sm['topcars'],HW=sm['HW'],HH=sm['HH'],T=T,man=man)
core['F']=sm['F'];core.update({k:sm[k] for k in('folk','parked','net','tracks','hid','bo','nn') if sm.get(k) is not None})
grid=lambda a,n:enc(np.round(a.reshape(-1,n)*10).astype(np.int64).T)     # each column follows on from its neighbour
land=np.fromfile(RAW+'land.f4','f4').reshape(sm['HH'],sm['HW']);roofs=np.fromfile(RAW+'roofs.f4','f4').reshape(sm['HH'],sm['HW'])
size['core']=pack('core.bin',core,[enc(np.array(C['h']).reshape(C['nz'],C['nx'])),enc(np.round(land*20)),enc(np.round(roofs*5))])
print('triangles',dict(ntri));print({k:round(v/1e6,2) for k,v in size.items()},'squares',len(man))
