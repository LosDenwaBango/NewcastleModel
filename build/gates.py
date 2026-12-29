# the Gateshead bank: railway joins, and clearing the ground for the hand-drawn buildings in gates.js. Runs last, after roads.py
import json,math,numpy as np
C=json.load(open('city_pregates.json'))
R={r['n']:r for r in C['rails'] if r['n'] in('hlw','hls','hlc','kee')}
P={k:np.array(r['p'],float).reshape(-1,4) for k,r in R.items()}
sm=lambda t:t*t*(3-2*t)
# the line east off the High Level Bridge: no dip where it leaves the bridge
s=P['hls'];d=np.r_[0,np.cumsum(np.hypot(*np.diff(s[:,[0,2]],axis=0).T))];n=int(np.searchsorted(d,250));s[:n,1]=np.maximum(s[:n,1],33.86+(s[n,1]-33.86)*d[:n]/d[n])
# the line west starts on the bridge itself, a hair above its deck, and settles back
w=P['hlw'];k=14;w[:k,1]=np.maximum(w[:k,1],[34.06+(w[k,1]-34.06)*sm(i/k) for i in range(k)])
for q in P.values():                       # rails must never sink into the ballast
    y=np.maximum(q[:,1],np.where(q[:,3]>q[:,1]-1.2,q[:,3]+.38,-99))
    for _ in range(6): y[1:-1]=np.maximum(y[1:-1],(y[:-2]+y[2:])/2-.02)
    q[:,1]=y
# the single line: carried on at both ends until it runs into its neighbour
def side(Q,i,p):
    t=Q[min(i+1,len(Q)-1)]-Q[max(0,i-1)];l=math.hypot(t[0],t[2]);nx,nz=-t[2]/l,t[0]/l;return nx,nz,(p[0]-Q[i][0])*nx+(p[2]-Q[i][2])*nz
def merge(p,Q,step,reach):
    i=int(np.hypot(Q[:,0]-p[0],Q[:,2]-p[2]).argmin());o0=side(Q,i,p)[2];end=1.9*np.sign(o0);out=[]
    m=max(3,round(reach/np.median(np.hypot(*np.diff(Q[:,[0,2]],axis=0).T))))
    for a in range(1,m+1):
        j=i+step*a;nx,nz,_=side(Q,j,p);o=o0+(end-o0)*sm(a/m);t=a/m;out.append([Q[j][0]+nx*o,p[1]+(Q[j][1]+.03-p[1])*sm(t),Q[j][2]+nz*o,Q[j][3]])
    return np.array(out),i,o0
c=P['hlc']
A,i,o0=merge(c[0],P['hls'],1,72);L0=np.hypot(*np.diff(np.vstack([A[::-1],c[:1]])[:,[0,2]],axis=0).T).sum();print('east join',i,round(o0,1),A[-1].round(1).tolist())
B,i,o1=merge(c[-1],P['hlw'],1,55);print('west join',i,round(o1,1))
P['hlc']=np.vstack([A[::-1],c,B]);R['hlc']['o']=[[round(a+L0,1),round(b+L0,1),q] for a,b,q in R['hlc']['o']]
# arches carried on under the new length where there is height for them
z=1.1;new=[]
while z+9<L0-1: new.append([round(z,1),round(z+9,1),0]);z+=11.3
R['hlc']['o']=new+R['hlc']['o']
_k=P['kee'];_i=int(np.hypot(P['hlw'][:,0]-_k[-1][0],P['hlw'][:,2]-_k[-1][2]).argmin());_t=P['hlw'][_i-5][1]+.05
for a in range(24): _k[-1-a,1]=max(_t+(_k[-1-a,1]-_t)*sm(a/24),_k[-1-a,3]+.38)
B,i,o2=merge(_k[-1],P['hlw'],-1,45)
_o=side(P['hlw'],i,_k[-1])[2]
for a in range(len(B)):
    j=i-1-a;nx,nz,_=side(P['hlw'],j,_k[-1]);o=_o*(1-sm((a+1)/len(B)));B[a]=[P['hlw'][j][0]+nx*o,B[a][1]+.02,P['hlw'][j][2]+nz*o,P['hlw'][j][3]]
P['kee']=np.vstack([_k,B]);print('works join',i,round(o2,1))
for k_,r in R.items(): r['p']=[round(float(v),2) for v in P[k_].ravel()]
# trains ride at the new heights
al=np.vstack([P['hls'],P['hlw']])
for t in C['tracks']:
    if t[0] in('c1','c2'):
        q=np.array(t[1],float).reshape(-1,3);S=P['hls']
        for a in q:
            e=np.hypot(S[:,0]-a[0],S[:,2]-a[2]);j=e.argmin()
            if e[j]<9 and a[2]>262: a[1]=S[j][1]
        t[1]=[round(float(v),2) for v in q.ravel()]
# fences stop short of any line of rails
al=np.vstack([np.c_[P[k][:,[0,2]],np.full(len(P[k]),R[k]['w']/2)] for k in P])
def dens(q,s):
    o=[q[0]]
    for a,b in zip(q,q[1:]):
        m=max(1,math.ceil(math.hypot(*(b-a))/s));o+=[a+(b-a)*i/m for i in range(1,m+1)]
    return np.array(o)
al2=np.vstack([np.c_[dens(P[k][:,[0,2]],2),] for k in P]);hw=np.concatenate([np.full(len(dens(P[k][:,[0,2]],2)),R[k]['w']/2) for k in P])
F=[];cut=0
for f in C['fence']:
    q=np.array(f[1:],float).reshape(-1,2)
    if f[0]!=1 or not((q[:,1]>220)&(q[:,1]<760)&(q[:,0]>-560)&(q[:,0]<260)).any(): F.append(f);continue
    q=dens(q,2);run=[]
    for p in list(q)+[None]:
        bad=p is None or (np.hypot(al2[:,0]-p[0],al2[:,1]-p[1])<hw+.35).any()
        if bad:
            if len(run)>4: F.append([1]+[round(float(v),1) for v in np.array(run[::2]+([run[-1]] if len(run)%2==0 else [])).ravel()])
            run=[];cut+=1
        else: run.append(p)
C['fence']=F;print('fence points cut',cut-1)
# two ragged places in the survey: the step under the viaduct, and a heap by the works
x0,z0=C['ext'][:2];st=C['st'];h=np.array(C['h'],float).reshape(C['nz'],C['nx']);from scipy import ndimage as nd
i0,i1,j0,j1=[round(v) for v in((-48-x0)/st,(34-x0)/st,(238-z0)/st,(292-z0)/st)];a=h[j0-4:j1+4,i0-4:i1+4];b=nd.gaussian_filter(a,1.5);m=nd.gaussian_filter(np.pad(np.ones((j1-j0,i1-i0)),4),1);h[j0-4:j1+4,i0-4:i1+4]=np.where(a>-500,a*(1-m)+b*m,a);C['h']=h.round().astype(int).ravel().tolist()
for f in C['cuts']:
    if f['x']==-155.07:
        g=np.array(f['h']).reshape(f['nz'],f['nx'])
        for j in range(f['nz']):
            for i in range(f['nx']):
                X=f['x']+i*f['s'];Z=f['z']+j*f['s']
                if X<-126 and 455<Z<482 and g[j,i]>340: g[j,i]=339
        f['h']=g.ravel().tolist()
# the edge of that sheet eases down to the lower ground beside it instead of ending in a ledge
low=np.array(C['h']).reshape(C['nz'],C['nx'])
def coarse(X,Z):
    u,v=(X-x0)/st,(Z-z0)/st;i,j=int(u),int(v);u-=i;v-=j;q=low[j:j+2,i:i+2].astype(float);return (q[0,0]*(1-u)+q[0,1]*u)*(1-v)+(q[1,0]*(1-u)+q[1,1]*u)*v
decks_=np.vstack([np.c_[dens(P[k][:,[0,2,1]],1.5)[:,:3],np.full(len(dens(P[k][:,[0,2,1]],1.5)),R[k]['w']/2+1.2)] for k in P])
def under(X,Z,v):
    d=np.hypot(decks_[:,0]-X,decks_[:,1]-Z);k=(d-decks_[:,3]).argmin();top=decks_[k,2]*10-4.5
    return min(v,top) if d[k]<decks_[k,3] and v<top+24 else v
box=decks_[:,0].min()-9,decks_[:,0].max()+9,decks_[:,1].min()-9,decks_[:,1].max()+9
for f in C['cuts']:
    g=np.array(f['h'],float).reshape(f['nz'],f['nx']);ch_=False
    if f['x']==-155.07:
        ok_=np.pad(g>-900,1);d=nd.distance_transform_edt(ok_)[1:-1,1:-1]
        for j in range(int((292-f['z'])/f['s'])):
            for i in range(f['nx']):
                X=f['x']+i*f['s'];Z=f['z']+j*f['s']
                if X>-82 and g[j,i]>-900 and d[j,i]<8: t=sm(max(0,(d[j,i]-1)/7));g[j,i]=(coarse(X,Z)+1)*(1-t)+g[j,i]*t
        ch_=True
    if f['n']=='bank' and f['z']>150:
        for j in range(f['nz']):
            for i in range(f['nx']):
                if g[j,i]>-900:
                    X=f['x']+i*f['s'];Z=f['z']+j*f['s']
                    if box[0]<X<box[1] and box[2]<Z<box[3]: g[j,i]=under(X,Z,g[j,i])
        ch_=True
    if ch_: f['h']=g.round().astype(int).ravel().tolist()
low=low.astype(float)
for j in range(int((220-z0)/st),C['nz']):
    for i in range(int((-560-x0)/st),int((262-x0)/st)):
        if low[j,i]>-90: low[j,i]=under(x0+i*st,z0+j*st,low[j,i])
C['h']=low.round().astype(int).ravel().tolist()
# a footbridge that never was: the survey had caught the edge of the viaduct
C['decks']=[f for f in C['decks'] if not(f['x']==-51.99 and f['z']==242.15)]
for key in('legs','piers'):
    L=C[key];o=[]
    for i in range(0,len(L)-3,4):
        if not(-54<L[i]<2 and 240<L[i+1]<280): o+=L[i:i+4]
    print(key,(len(L)-len(o))//4);C[key]=o
# blocks now drawn by hand
hid=[*range(22,44),1586,1587,1588,502,503,504,505,1271,1272,1273,2768,2332,2333,1261,1262,1263,1264,2663,2664,2419,2420,3283,3284,3326,3822,3170,3663,601,1830,1831,1832]
C['trin']={'low':C['b'][22][4],'pod':C['b'][24][4]};ed=set()
for i in hid:
    for r in C['b'][i][4:]:
        q=[(r[k],r[k+1]) for k in range(0,len(r),2)]
        for a,b in zip(q,q[1:]+q[:1]): ed|={(a,b),(b,a)}
    C['b'][i][3]=-1
n=len(C['eave']);C['eave']=[e for e in C['eave'] if ((e[0],e[1]),(e[2],e[3])) not in ed];print('stray eaves',n-len(C['eave']))
C['kd'].update({'584':48,'585':50,'601':49,'2079':1,'2080':1,'1723':2,'2037':42,'2038':42})
for k in('1',): pass
# the Tyne Bridge approach: cars keep to the middle of the deck, then run level on a walled bank to Half Moon Lane
A_=np.array([-.6,0.]);U_=np.array([.5058,.8626]);END=A_+U_*232.2;J_=np.array([141.3,235.3])
drop={i for i,e in enumerate(C['net']) if set(e[:2]) in({599,612},{612,617})};assert len(drop)==2
for e in C['net']:
    if set(e[:2])=={996,617}:
        p=np.array(e[5],float).reshape(-1,3)
        for q in p:
            if q[2]>-110:
                g_=A_+U_*((q[[0,2]]-A_)@U_);w_=sm(min(1,(q[2]+110)/110));q[0]+=(g_[0]-q[0])*w_;q[2]+=(g_[1]-q[2])*w_
        p[-1]=[END[0],26.75,END[1]];e[5]=p.round(2).ravel().tolist()
    if set(e[:2])=={617,637}: e[5]=[round(float(v),2) for t in np.linspace(0,1,9) for v in(END[0]+(J_[0]-END[0])*t,26.75-.45*t,END[1]+(J_[1]-END[1])*t)]
new=[];mp={}
for i,e in enumerate(C['net']):
    if i not in drop: mp[i]=len(new);new.append(e)
C['net']=new;C['bo']=[mp[i] for i in C['bo'] if i in mp]
S_=END-U_*9;line=[S_,END,J_]
def ramp(X,Z,v,w=8.9):
    s=0
    for a,b,y0,y1 in((S_,END,25.9,26.15),(END-U_*.6,J_,26.78,26.25)):
        d=b-a;l=np.hypot(*d);t=((X-a[0])*d[0]+(Z-a[1])*d[1])/l/l
        if -.001<=t<=1.001 and abs((X-a[0])*d[1]-(Z-a[1])*d[0])/l<w: return max(v,(y0+(y1-y0)*t)*10)
    return v
for f in C['cuts']:
    if f['x']==63.33:
        g=np.array(f['h'],float).reshape(f['nz'],f['nx'])
        for j in range(f['nz']):
            for i in range(f['nx']):
                if g[j,i]>-900: g[j,i]=ramp(f['x']+i*f['s'],f['z']+j*f['s'],g[j,i])
        f['h']=g.round().astype(int).ravel().tolist()
low=np.array(C['h'],float).reshape(C['nz'],C['nx'])
for j in range(int((170-z0)/st),int((245-z0)/st)):
    for i in range(int((85-x0)/st),int((160-x0)/st)):
        if low[j,i]>-90: low[j,i]=max(low[j,i],ramp(x0+i*st,z0+j*st,-999,7.5)-6)
C['h']=low.round().astype(int).ravel().tolist()
# one wide girder span over the road, on both lines
for n,a,b in(('hls',216,242.5),('hlc',75.5,102.5)):
    r=R[n];r['o']=sorted([o for o in r['o'] if o[1]<a-1 or o[0]>b+1]+[[a,b,1]])
# Trinity Square is a deck: the bare-earth survey had stripped it away, so the open ground there takes its height from the surface survey
_m=json.load(open('/home/claude/city2/meta.json'));_S=np.load('/home/claude/city2/S.npy',mmap_mode='r');s0=.4284906
px_=lambda x:int(x/s0+_m['CX']);pz_=lambda z:int(z/s0+_m['CY'])
def lo_(x,z,r=2.2): return float(np.percentile(_S[pz_(z-r):pz_(z+r)+1,px_(x-r):px_(x+r)+1],12))
H_=np.array(C['h'],float).reshape(C['nz'],C['nx']);BX=(150,345,558,702);I0,I1,J0,J1=int((BX[0]-x0)/st)+1,int((BX[1]-x0)/st),int((BX[2]-z0)/st)+1,int((BX[3]-z0)/st)
V=np.array([[lo_(x0+i*st,z0+j*st) for i in range(I0,I1+1)] for j in range(J0,J1+1)]);old_=H_[J0:J1+1,I0:I1+1]/10
STEP=[(312.5,561.4),(321.2,558.4),(324.6,570.8),(304.4,571.4)]
def inq(x,z,Q,pad=0):
    import cv2
    return cv2.pointPolygonTest(np.float32(Q).reshape(-1,1,2),(float(x),float(z)),True)>-pad
XX,ZZ=np.meshgrid([x0+i*st for i in range(I0,I1+1)],[z0+j*st for j in range(J0,J1+1)])
shut=(V>52.2)|(V-old_>9);ix=nd.distance_transform_edt(shut,return_indices=True)[1];V=V[tuple(ix)]
# under the buildings the step down happens well back from the High Street fronts
xf=np.interp(ZZ,[540,557,605,640,665,704],[316,320.5,330,338,343.5,349]);V=np.where((shut&(XX>xf-13))|((XX>xf-7)&(XX<xf+3)&((ZZ<612)|(ZZ>624))&(ZZ<664)),old_,V);V=np.where((XX>300)&(ZZ<575)&(XX<326),41.3,V)
for (a,b),_ in np.ndenumerate(V):
    if inq(XX[a,b],ZZ[a,b],STEP,1.2): V[a,b]=41.3
n_=np.where(V-old_>.35,V,old_);H_[J0:J1+1,I0:I1+1]=n_*10;C['h']=H_.round().astype(int).ravel().tolist();low=H_
gh=lambda X,Z:coarse(X,Z)/10
inb=lambda X,Z:BX[0]<X<BX[1] and BX[2]<Z<BX[3]
T_=[]
for i in range(0,len(C['trees']),4):
    x,z,y,r_=C['trees'][i:i+4]
    if inq(x,z,STEP,3) or inq(x,z,np.array(C['b'][601][4]).reshape(-1,2),r_*.7) or (inb(x,z) and lo_(x,z,1.2)>54): continue
    T_+=[x,z,round(max(y,gh(x,z)),1) if inb(x,z) else y,r_]
print('trees off the steps',(len(C['trees'])-len(T_))//4);C['trees']=T_
for k_,n in(('folk',3),('parked',4)):
    L=C[k_]
    for i in range(0,len(L)-n+1,n):
        if inb(L[i],L[i+2]) and gh(L[i],L[i+2])>L[i+1]+.3: L[i+1]=round(gh(L[i],L[i+2])+.1,2)
for e in C['net']:
    for i in range(0,len(e[5]),3):
        X,Y,Z=e[5][i:i+3]
        if inb(X,Z) and gh(X,Z)>Y+.25: e[5][i+1]=round(gh(X,Z),2)
C['kd'].update({'1021':1,'1770':2,'1756':45})
# ---------- Gateshead at large: the flyover is gone, the roundabout below it goes all the way round ----------
C['decks']=[f for f in C['decks'] if not(440<f['x']+f['nx']*f['s']/2<515 and 600<f['z']+f['nz']*f['s']/2<740)]
for key in('legs','piers'):
    L=C[key];C[key]=[v for i in range(0,len(L)-3,4) if not(436<L[i]<516 and 600<L[i+1]<760) for v in L[i:i+4]]
def nodeat(X,Z):
    o=[]
    for e in C['net']:
        o+=[(math.hypot(e[5][0]-X,e[5][2]-Z),e[0],e[5][0],e[5][2]),(math.hypot(e[5][-3]-X,e[5][-1]-Z),e[1],e[5][-3],e[5][-1])]
    return min(o)
def road(P_,w=7.7,k=0):
    a_=nodeat(*P_[0]);b_=nodeat(*P_[-1]);print('join',[round(v,1) for v in a_],[round(v,1) for v in b_]);q=[(a_[2],a_[3])]+P_[1:-1]+[(b_[2],b_[3])]
    q=dens(np.array(q,float),4);q[1:-1]=nd.gaussian_filter1d(q,1.6,axis=0,mode='nearest')[1:-1]
    C['net'].append([a_[1],b_[1],0,w,k,[round(float(v),2) for x,z in q for v in(x,gh(x,z),z)]]);return [tuple(v) for v in q]
RD=[(road([(467,716),(476,722),(487,723),(498,714),(506,700)]),9),(road([(448,652),(450,642),(460,634),(475,632)]),9),(road([(395,625),(396.5,640),(395,655)],5.2),6)]
# the lane that stopped short of the junction by the Interchange road
i_=[i for i,e in enumerate(C['net']) if math.hypot(e[5][0]-335,e[5][2]-272)<8 or math.hypot(e[5][-3]-335,e[5][-1]-272)<8]
nb=nodeat(319,263)
for i in sorted(i_,reverse=True):
    e=C['net'][i];q=np.array(e[5]).reshape(-1,3);L=np.hypot(*np.diff(q[:,[0,2]],axis=0).T).sum()
    if L<22: C['net'].pop(i);C['bo']=[b-(b>i) for b in C['bo'] if b!=i];continue
    if math.hypot(q[0][0]-335,q[0][2]-272)<8: q=q[::-1];e[0],e[1]=e[1],e[0]
    q=q[q[:,2]>292];e[1]=nb[1];q=np.vstack([q,[[325,gh(325,283),283],[321.5,gh(321,273),273],[nb[2],gh(nb[2],nb[3]),nb[3]]]]);e[5]=[round(float(v),2) for v in q.ravel()];RD.append(([(v[0],v[2]) for v in q],8));print('lane joined')
# what each building really is: sheds, concrete, stone, brick
KD={56:'0 1 2 3 4 5 6 268 274 276 405 532 328 567 838 841 1270 949 950 1146 1166 1390 1276 965 1160 1106 1191 1208 1139 986 1487 1613',49:'411 856 1814 1675 1723',4:'836 837 1229',50:'139 1055 1616',48:'1745 883 1581',52:'2125 631',58:'679 711 537 1026 1292',42:'367 368 1081',1:'657 658 1841 1954',0:'1122 1123'}
KD[49]=KD[49].replace(' 1723','')
for k_,v in KD.items():
    for i in v.split(): C['kd'][i]=k_
# concrete slabs and towers, squared up from the survey
import cv2
def ring_(i): return np.float32(C['b'][i][4]).reshape(-1,2)
SL=[];gone=set()
def sink(i):
    r=ring_(i);top=C['b'][i][1]
    for j,b in enumerate(C['b']):
        if b[3]==-1 or j==i: continue
        c=np.float32(b[4]).reshape(-1,2).mean(0)
        if cv2.pointPolygonTest(r.reshape(-1,1,2),(float(c[0]),float(c[1])),True)>-2 and b[0]>C['b'][i][0]+2: top=max(top,b[1]);gone.add(j)
    gone.add(i);return top
by=lambda X,Z:min((math.hypot(*(ring_(i).mean(0)-[X,Z])),i) for i,b in enumerate(C['b']) if b[3]!=-1 and b[0]<60)[1]
for i,t_ in((1443,0),(1650,0),(1700,1),(1707,1),(by(18,505),1),(by(-3,547),1),(1907,1),(1930,1),(1933,1),(2270,1),(1187,0),(1207,0)):
    if i in gone: continue
    base=C['b'][i][0];r=ring_(i);top=sink(i);(cx,cz),(w_,h_),an=cv2.minAreaRect(r);an=math.radians(an)
    if h_>w_: w_,h_,an=h_,w_,an+math.pi/2
    f_=math.sqrt(max(.6,cv2.contourArea(r)/(w_*h_)));SL.append([round(cx,1),round(cz,1),round(w_*(f_+1)/2,1),round(h_*(f_ if f_>.8 else .86),1),round(an,3),round(base,1),round(top,1),t_]);print('slab',i,SL[-1],round(f_*f_,2))
gone|={1488,2162,3107}
for sl in SL:
    if math.hypot(sl[0]-18.9,sl[1]-506.9)<2: sl[:5]=[24,512,42,17.5,1.19]
    if math.hypot(sl[0]+4.3,sl[1]-549.4)<2: sl[:7]=[2.5,554,42,17.5,1.19,40,74.5]
# survey fragments of the same towers, poking out beside the slab
for sl in SL:
    c_,s_=math.cos(sl[4]),math.sin(sl[4])
    for j,b in enumerate(C['b']):
        if b[3]==-1 or j in gone or cv2.contourArea(ring_(j))>420: continue
        q=ring_(j)-[sl[0],sl[1]];u_=np.abs(q[:,0]*c_+q[:,1]*s_);v_=np.abs(-q[:,0]*s_+q[:,1]*c_)
        if ((u_<sl[2]/2+3)&(v_<sl[3]/2+3)).any() and b[1]>sl[5]+4: gone.add(j);print('fragment',j,round(b[1]-b[0]),q.mean(0).round())
C['slabs']=SL
for i in gone:
    for r in C['b'][i][4:]:
        q=[(r[k],r[k+1]) for k in range(0,len(r),2)]
        for a,b in zip(q,q[1:]+q[:1]): ed|={(a,b),(b,a)}
    C['b'][i][3]=-1
C['eave']=[e for e in C['eave'] if ((e[0],e[1]),(e[2],e[3])) not in ed]
# trees where the photo and the survey both show them
_A=cv2.imread('greens.png')>0  # where it is green (two strengths) and dark, read once from an aerial photograph
_G=np.load('/home/claude/city2/G.npy',mmap_mode='r')
bx=(-520,1262,95,900);hgt=(np.array(_S[pz_(bx[2]):pz_(bx[3]),px_(bx[0]):px_(bx[1])])-np.array(_G[pz_(bx[2]):pz_(bx[3]),px_(bx[0]):px_(bx[1])])).astype(np.float32)
gr=cv2.GaussianBlur(_A[...,1].astype(np.float32),(0,0),4)>.7;gr&=_A[...,2]&(hgt<24);gr=cv2.erode(gr.astype(np.uint8),np.ones((7,7)));stp=np.zeros_like(gr)
for i,b in enumerate(C['b']):
    if b[3]!=-1: cv2.fillPoly(stp,[np.int32([[(x-bx[0])/s0,(z-bx[2])/s0] for x,z in ring_(i)])],1)
for sl in SL: cv2.circle(stp,(int((sl[0]-bx[0])/s0),int((sl[1]-bx[2])/s0)),int((sl[2]*.55+3)/s0),1,-1)
for e in C['net']: cv2.polylines(stp,[np.int32([[(x-bx[0])/s0,(z-bx[2])/s0] for x,z in np.array(e[5]).reshape(-1,3)[:,[0,2]]])],False,1,int((e[3]+3)/s0))
for r_ in C['rails']+[]:
    q=np.array(r_['p']).reshape(-1,4);cv2.polylines(stp,[np.int32([[(x-bx[0])/s0,(z-bx[2])/s0] for x,z in q[:,[0,2]]])],False,1,int((r_['w']+4)/s0))
GV=(cv2.GaussianBlur(_A[...,0].astype(np.float32),(0,0),5)>.55)&(cv2.dilate(stp,np.ones((5,5)))==0)
gr[cv2.dilate(stp,np.ones((7,7)))>0]=0
rng=np.random.default_rng(5);cand=np.argwhere(gr>0);rng.shuffle(cand);pts_=[(C['trees'][i],C['trees'][i+1]) for i in range(0,len(C['trees']),4)];cell={}
def free__(x,z,d):
    for u in range(int(x//d)-1,int(x//d)+2):
        for v in range(int(z//d)-1,int(z//d)+2):
            if any((x-p)**2+(z-q)**2<d*d for p,q in cell.get((u,v),())): return False
    return True
dd=10.5
for p in pts_: cell.setdefault((int(p[0]//dd),int(p[1]//dd)),[]).append(p)
nT=0
for a,b in cand[:400000:3]:
    x=bx[0]+b*s0;z=bx[2]+a*s0
    if nT>=760: break
    if not free__(x,z,dd): continue
    cell.setdefault((int(x//dd),int(z//dd)),[]).append((x,z));C['trees']+=[round(x,1),round(z,1),round(gh(x,z)-.1,1),round(float(rng.uniform(5,8.5)),1)];nT+=1
print('trees added',nT)
def clear(x,z,r):
    for sl in SL:
        c_,s_=math.cos(sl[4]),math.sin(sl[4]);u_=abs((x-sl[0])*c_+(z-sl[1])*s_);v_=abs(-(x-sl[0])*s_+(z-sl[1])*c_)
        if u_<sl[2]/2+r and v_<sl[3]/2+r: return False
    return True
t_=[C['trees'][i:i+4] for i in range(0,len(C['trees'])-3,4)];k_=[t for t in t_ if clear(t[0],t[1],min(7,t[3]*.55)+1.5)];print('trees off towers',len(t_)-len(k_));C['trees']=[v for t in k_ for v in t]
# fuller car parks
PK=[C['parked'][i:i+4] for i in range(0,len(C['parked'])-3,4)];n0=len(PK);print('parked sample',PK[:2])
for Q_,ang,occ in(([(593,239),(708,183),(767,264),(674,298)],.945,.8),([(372,226),(462,216),(470,262),(400,272)],.2,.7),([(472,296),(515,290),(522,360),(485,366)],1.4,.7),([(294,768),(345,760),(352,838),(300,846)],1.35,.72),([(-52,340),(-8,340),(-8,372),(-52,372)],1.57,.75),([(1012,-105),(1050,-118),(1062,-70),(1025,-60)],1.2,.7)):
    c=np.mean(Q_,axis=0);u=np.array([math.cos(ang),math.sin(ang)]);v=np.array([-u[1],u[0]])
    for m_ in range(-9,10):
        for side_ in(0,5.1):
            for t in np.arange(-70,70,2.75):
                X,Z=c+u*t+v*(m_*16.6+side_)
                if not inq(X,Z,Q_) or rng.random()>occ or any((X-p[0])**2+(Z-p[2])**2<6.3 for p in PK): continue
                PK.append([round(float(X),1),round(gh(X,Z)+.05,2),round(float(Z),1),round(ang+math.pi/2+(math.pi if rng.random()<.4 else 0),2)])
C['parked']=[v for p in PK for v in p];print('cars added',len(PK)-n0)
# and the road under it as wide as it should be
import cv2
g=cv2.imread('ground_pregates.png');X0,Z0,X1,Z1=C['ext'];kx=g.shape[1]/(X1-X0);kz=g.shape[0]/(Z1-Z0);m=np.zeros(g.shape[:2],np.uint8);Q=lambda L:np.int32([[(x-X0)*kx*16,(z-Z0)*kz*16] for x,z in L])
cv2.polylines(m,[Q([(152,250),(160,259.5),(181,281),(199,299)])],False,255,round(15*kx),cv2.LINE_AA,4);cv2.polylines(m,[Q([S_,END,J_])],False,255,round(15.4*kx),cv2.LINE_AA,4);m=(cv2.GaussianBlur(m,(0,0),1.2)/255.)[...,None]
for q_,w_ in RD: cv2.polylines(m0:=np.zeros(g.shape[:2],np.uint8),[Q(q_)],False,255,max(2,round(w_*kx)),cv2.LINE_AA,4);k0=(cv2.GaussianBlur(m0,(0,0),.8)/255.)[...,None];g=g*(1-k0)+np.array([0,0,255.])*k0
# grass wherever the photo is green and the drawing had left bare paper
_h=cv2.warpAffine(GV.astype(np.float32),np.float32([[s0*(Q([(1,0)])[0][0][0]-Q([(0,0)])[0][0][0] if 0 else kx),0,0],[0,s0*kx,0]]),(1,1)) if 0 else None
_q=np.float32(Q([(bx[0],bx[2]),(bx[1],bx[2]),(bx[0],bx[3])])).reshape(-1,2)/16;_p=np.float32([(0,0),(GV.shape[1],0),(0,GV.shape[0])])
gm=cv2.warpAffine(GV.astype(np.float32),cv2.getAffineTransform(_p,_q),(g.shape[1],g.shape[0]),flags=cv2.INTER_AREA);bare=(g.max(2)<60);gm=(cv2.GaussianBlur(gm*bare,(0,0),1.)*bare)[...,None];g=g*(1-gm)+np.array([0,255.,0])*gm;print('greened',round(float(gm.sum())/kx/kx),'sq m')
# the dual carriageway up from the roundabout, and its island put back to grass where the flyover stood
m0=np.zeros(g.shape[:2],np.uint8);cv2.polylines(m0,[Q([(421,470),(424,505),(437,538),(452,580),(463,612)])],False,255,round(14.5*kx),cv2.LINE_AA,4);k0=(cv2.GaussianBlur(m0,(0,0),.8)/255.)[...,None];g=g*(1-k0)+np.array([0,0,255.])*k0
# paving: the square, the lanes off it and the High Street pavements
op=np.zeros(g.shape[:2],np.float32);zx=np.arange(int((158-X0)*kx),int((345-X0)*kx));zz=np.arange(int((560-Z0)*kz),int((690-Z0)*kz))
q_=np.array([[_S[pz_(Z0+b/kz),px_(X0+a/kx)] for a in zx] for b in zz]);op[zz[0]:zz[-1]+1,zx[0]:zx[-1]+1]=q_<51.8;op=cv2.dilate(cv2.morphologyEx(op,cv2.MORPH_CLOSE,np.ones((7,7))),np.ones((5,5)))
hs=np.zeros(g.shape[:2],np.uint8);cv2.polylines(hs,[Q([(296,455),(320,507),(326,540),(330,556),(341,610),(352,672),(357,704)])],False,1,round(21*kx),cv2.LINE_8,4)
# Eldon Place, Claremont Road and the forecourt round the teahouse
cv2.fillPoly(hs,[Q([(-430,-1262),(-442,-1245),(-456,-1250),(-477,-1277),(-489,-1299),(-476,-1313),(-465,-1306),(-452,-1290),(-441,-1277)])],1,cv2.LINE_8,4)
op=cv2.GaussianBlur(np.maximum(op,hs.astype(np.float32)),(0,0),1.1);op=(op*(1-np.clip(g[...,2]/140.,0,1)))[...,None];g=g*(1-op)+np.array([255.,0,0])*op
cv2.imwrite('site/ground.png',(g*(1-m)+np.array([0,0,255.])*m).round().astype(np.uint8))
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
