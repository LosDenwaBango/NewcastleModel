"""Adds the newer ground round the old map: the Town Moor and the streets about it (moor.json), and later parts in the same form. The old sheet stays as it was; heights, paint, roads, houses and trees are carried on from its edge. Parts that are still only a sketch are left as holes."""
import json,cv2,numpy as np,math
from shapely.geometry import Polygon,box,Point
from shapely.ops import unary_union
C=json.load(open('site/city.json'));st=C['st'];X0,Z0,X1,Z1=C['ext'];nx,nz=C['nx'],C['nz'];PARTS=[json.load(open(n+'.json'))|{'n':n} for n in('moor','byk2')]
K,KZ=PARTS[0]['K'];cut=[]
for p in PARTS:
    for q in p['cut']:
        if q not in cut: cut.append(q)
lo=lambda v,o:math.floor((v-o)/st)-2;ia=min(0,min(lo(q[0],X0) for q in cut));ja=min(0,min(lo(q[1],Z0) for q in cut));ib=max(nx-1,max(math.ceil((q[2]-X0)/st)+2 for q in cut if q[2]>X1) if any(q[2]>X1 for q in cut) else 0);jb=nz-1
NX,NZ=ib-ia+1,jb-ja+1;f=json.load(open('fill.json'));F=np.array(f['h'],np.float32).reshape(f['nz'],f['nx']);gx=X0+(np.arange(NX)+ia)*st;gz=Z0+(np.arange(NZ)+ja)*st
MX,MZ=np.meshgrid((gx-f['x'])/f['st'],(gz-f['z'])/f['st']);h=cv2.remap(F,MX.astype(np.float32),MZ.astype(np.float32),1,borderMode=cv2.BORDER_REPLICATE);h=np.round(h/5)*5
for p in PARTS:
    a=np.array(p['h'],np.float32).reshape(p['nz'],p['nx']);i0,j0=p['x']-ia,p['z']-ja;use=np.zeros((NZ,NX),bool)
    for q in p['cut']: use|=((gx>q[0]-13)&(gx<q[2]+13))[None]&((gz>q[1]-13)&(gz<q[3]+13))[:,None]
    u0,v0=max(0,i0),max(0,j0);u1,v1=min(NX,i0+p['nx']),min(NZ,j0+p['nz']);s=np.s_[v0:v1,u0:u1];t=a[v0-j0:v1-j0,u0-i0:u1-i0];h[s]=np.where(use[s],t,h[s])
h[-ja:-ja+nz,-ia:-ia+nx]=np.array(C['h'],np.float32).reshape(nz,nx)
ext=[round(X0+ia*st,4),round(Z0+ja*st,4),X1 if ib==nx-1 else round(X0+ib*st,4),Z1];C['h']=[int(v) for v in h.ravel()];C['nx'],C['nz'],C['ext']=NX,NZ,ext
# paint: one sheet over the whole, the old one laid on last
W,H=round((ext[2]-ext[0])*K),round((ext[3]-ext[1])*KZ)
for k,n in enumerate(('ground','ground2','ground3')):
    o=cv2.imread(f'site/{n}.png');S=np.zeros((H,W,3),np.uint8)
    for p in PARTS:
        g=cv2.imread(p['n']+'_ground.png');t=g.shape[0]//3;g=g[t*k:t*(k+1)];T=np.float32([[1,0,(X0+p['x']*st-ext[0])*K],[0,1,(Z0+p['z']*st-ext[1])*KZ]]);w=cv2.warpAffine(g,T,(W,H),flags=1);m=cv2.warpAffine(np.full(g.shape[:2],255,np.uint8),T,(W,H),flags=0)>0;S[m]=w[m]
    T=np.float32([[1,0,(X0-ext[0])*K],[0,1,(Z0-ext[1])*KZ]]);w=cv2.warpAffine(o,T,(W,H),flags=1);m=np.full(o.shape[:2],255,np.uint8);e=round(8*K);L,R_=X0+5,X1-5
    if ja<0: m[:e]=0
    if any(q[0]<X0 for q in cut): m[:round(330*KZ),:e]=0
    if ib>nx-1: m[:round(1500*KZ),-e:]=0
    m=cv2.warpAffine(m,T,(W,H),flags=0)>0;S[m]=w[m];cv2.imwrite(f'site/{n}.png',S)
# roads, houses, trees, cars, people
hide=0
N0=C['nn']
for p in PARTS:
    sh=C['nn']-N0
    for q in p['net']:
        for k in(0,1): q[k]+=sh if q[k]>=N0 else 0
    C['net']+=p['net'];C['nn']=max(C['nn'],max(max(e[:2]) for e in p['net'])+1);Z=unary_union([Polygon(np.array(q).reshape(-1,2)).buffer(0) for q in p['hide'] if len(q)>6])
    for i,b in enumerate(C['b']):
        if b[3]==-1 or Z.is_empty: continue
        g=Polygon(np.array(b[4]).reshape(-1,2)).buffer(0)
        if g.area and g.intersection(Z).area>.3*g.area: hide+=1;b[3]=-1;b[2]=0;C['kd'].pop(str(i),None);C['eave']=[e for e in C['eave'] if not g.buffer(1).contains(Point((e[0]+e[2])/2,(e[1]+e[3])/2))]
    C['semi']+=p['rows']
    for a,t,r,ring,kd,*rc in p['blocks']:
        rf=0
        if r and len(r)>5: rf=[*r[:5],t,max(r[5],t+1.4),0]
        elif r: e=t-.5;rf=[*r[:4],r[4],round(e,1),round(e+min(4,1+r[3]*.25),1),0];t=rf[5]
        C['b'].append([a,t,rf,int(Polygon(np.array(ring).reshape(-1,2)).area),ring]);C['rc'].append(rc[0] if rc else 45 if rf else 9);C['kd'][str(len(C['b'])-1)]=kd
    for w in p.get('wall',[]): C.setdefault('wallb',[]).append(w)
    C.setdefault('spans',[]).extend(p.get('spans',[]))
    for R in p.get('rail',[]):                # railways carried on from the old edge
        o=next(r for r in C['rails'] if r['n']==R['rail'] and r['p'][-4]>X1-9);k0=sum(math.hypot(o['p'][i+4]-o['p'][i],o['p'][i+6]-o['p'][i+2]) for i in range(0,len(o['p'])-4,4));part=R['parts'][0];o['p']+=part[4*3:]
        for a,b,k in R.get('open',[]): o['o'].append([round(k0+a,1),round(k0+b,1),k])
        for t in R['parts'][1:]: C['rails'].append(dict(bk=0,w=o['w'],t=o['t'],n=R['rail']+'2',o=[],p=t))
        for n,v in R['tracks']:
            T=next(t for t in C['tracks'] if t[0]==n)[1];i=3*int(np.argmax(T[::3]));del T[i+3:];T+=v[3*3:]          # anything after the edge was a stray
        C['tun']+=R.get('tun',[]);C['piers']+=R.get('piers',[])
    C['trees']+=p['trees'];C['parked']+=p['parked'];C['folk']+=p['folk'];C.setdefault('huts',[]).extend(p['huts']);C.setdefault('pins',[]).extend(p['pins'])
# the outline: rectangles that make up the careful map, and each straight piece of its edge
U=unary_union([box(*q) for q in cut]);P=list(U.exterior.coords);E=[]
for (ax,az),(bx,bz) in zip(P,P[1:]):
    zc=abs(az-bz)<1e-6;c=az if zc else ax;lo_,hi=sorted((ax,bx) if zc else (az,bz))
    if hi-lo_<.1: continue
    mid=(lo_+hi)/2;neg=U.contains(Point(mid,c+1) if zc else Point(c+1,mid));E.append([int(zc),round(c,2),round(lo_,2),round(hi,2),int(neg)])
C['cut']=cut;C['edge']=E;C['rim']=[[round(x,2),round(z,2)] for x,z in P[:-1]]
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False);print('extend: ext',ext,NX,NZ,'paint',W,H,'sliced houses replaced',hide,'edges',len(E))
