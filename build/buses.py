"""Bus corridors, routed along the model's own streets. Services and stops: bustimes.org, December 2026."""
import json,numpy as np,networkx as nx,math
C=json.load(open('site/city.json'));N=C['net']
g=nx.MultiGraph();pos={}
def nid(p):
    for k,q in pos.items():
        if math.hypot(q[0]-p[0],q[2]-p[2])<.6 and abs(q[1]-p[1])<6: return k
    pos[len(pos)]=tuple(p);return len(pos)-1
def add(a,b,pts,mw=0):
    L=sum(math.dist(p,q) for p,q in zip(pts,pts[1:]));g.add_edge(a,b,pts=pts,w=L*(1.25 if mw else 1),n=a)
for e in N:
    a=np.array(e[5]).reshape(-1,3).tolist();add(nid(a[0]),nid(a[-1]),a,e[2])
def near(x,z,y=None):
    return min(pos,key=lambda k:math.hypot(pos[k][0]-x,pos[k][2]-z)+(0 if y is None else abs(pos[k][1]-y)))
# short gaps the traced map leaves: join any loose ends that nearly touch, then the bus-only links
ks=list(pos)
for i in ks:
    if g.degree(i)>1: continue
    for j in ks:
        if i!=j and not g.has_edge(i,j):
            d=math.dist(pos[i],pos[j])
            if d<16 : add(i,j,[list(pos[i]),list(pos[j])])
def split(x,z):                                   # a stop part way along a street
    best=min(((u,v,k,i,math.hypot((p[0]+q[0])/2-x,(p[2]+q[2])/2-z)) for u,v,k,d in g.edges(keys=True,data=True) for i,(p,q) in enumerate(zip(d['pts'],d['pts'][1:]))),key=lambda t:t[4])
    u,v,k,i,_=best;P=g[u][v][k]['pts'];a=g[u][v][k]['n'];m=[(p+q)/2 for p,q in zip(P[i],P[i+1])];g.remove_edge(u,v,k);b=v if a==u else u;n=len(pos);pos[n]=tuple(m);add(a,n,P[:i+1]+[m]);add(n,b,[m]+P[i+1:]);return n
def link(*P,only=None):
    k=[near(*P[0]),near(*P[-1])];ya,yb=pos[k[0]][1],pos[k[1]][1];p=[list(pos[k[0]])]+[[x,ya+(yb-ya)*(i+1)/(len(P)-1),z] for i,(x,z) in enumerate(P[1:-1])]+[list(pos[k[1]])];add(k[0],k[1],p)
link((-475,-1094),(-430,-1101),(-380,-1103));link((-245,-1122),(-226,-1140),(-220,-1155))
link((-555,-455),(-575,-405));link((-715,-1063),(-690,-1042));link((150,-730),(165,-775));link((-893,-65),(-888,-112))
split(8,690);split(100,-1465) if 0 else None                      # Gateshead Interchange: in from West Central Route, round the south side, out by the roundabout
link((8,690),(27,690),(34,722),(52,733),(100,722),(150,711),(172,713))
_m=json.load(open('/home/claude/city3/meta.json'));_G=np.load('/home/claude/city3/G.npy',mmap_mode='r')
def g_(x,z,r=3):
    i,j=int(round(x/.4284906+_m['CX'])),int(round(z/.4284906+_m['CY']));j=min(max(j,r),_G.shape[0]-r-1);i=min(max(i,r),_G.shape[1]-r-1);return float(np.nanmedian(_G[j-r:j+r+1,i-r:i+r+1]))
def road(*P):                                      # a street the network leaves out, laid on the survey
    n=[]
    for p in(P[0],P[-1]):
        k=near(*p)
        if math.hypot(pos[k][0]-p[0],pos[k][2]-p[1])>15: k=max(pos)+1;pos[k]=(p[0],g_(*p),p[1])
        n.append(k)
    Q=[];[Q.extend([[a[0]+(b[0]-a[0])*t/6,a[1]+(b[1]-a[1])*t/6] for t in range(6)]) for a,b in zip(P,P[1:])];Q=[[x,g_(x,z),z] for x,z in Q[1:]];add(n[0],n[1],[list(pos[n[0]])]+Q+[list(pos[n[1]])])
road((778,-1270),(792,-1275),(892,-1325),(975,-1368),(1070,-1423),(1150,-1469),(1166,-1478),(1178,-1460),(1200,-1424),(1230,-1371),(1262,-1314),(1271,-1298))
road((-2208,-1293),(-2236,-1297));road((-2100,-1710),(-2145,-1762),(-2186,-1808));road((255,-1480),(190,-1462),(128,-1450));road((-1348,-899),(-1338,-895))
road((405,896),(411,908));road((420,935),(485,952),(538,982));road((538,982),(572,1000),(620,1028),(655,1055),(668,1080));road((68,884),(56,916));road((-212,985),(-238,1008),(-264,1038))
def joinall(x,z,r):
    k=[n for n in pos if math.hypot(pos[n][0]-x,pos[n][2]-z)<r];c=near(x,z)
    for n in k:
        if n!=c: add(c,n,[list(pos[c]),list(pos[n])])
joinall(-268,1042,18);joinall(256,-1479,16);joinall(540,982,22)
g=nx.MultiGraph(g.subgraph(max(nx.connected_components(g),key=len)));pos={k:pos[k] for k in g}
O=['north','spine','west','rvi','clare','coast','tyne','level','red','scots','quay','loop','hex']       # order across a shared street
HM,PC,BS,ND=(-505,-1118),(-587,-988),(-640,-905),(-718,-692);SM,JN,UN=(-430,-1101),(-345,-1103),(-265,-1116);JC,LA=(-275,-862),(-245,-745);ME=(-364,-701);DU,SR,NB=(-135,-835),(-40,-830),(90,-725);BY=(1271,-930)
MK,MW,GR,GS,NV,NW_,BL=(-308,-585),(-418,-550),(-588,-390),(-660,-222),(-705,-135),(-895,-65),(-1095,-57);NG=(-680,-450);PF=(-300,-503);RT=(-691,850)
SF=[UN,(-220,-1300),(-190,-1375),(-60,-1385)];JR=[(77,-1640),(250,-1730),(399,-1810)];GN=(-447,-1806)
WS=[(-119,-203),(-245,-420),PF,MK]                                                                   # off the Tyne Bridge and up Pilgrim Street
TB=[(210,305),(55,365),(32,391),(82,500),(8,690)];IN=(8,690);IX=(172,713)                              # Tyne Bridge, the bus road, West Central Route, the Interchange
HL=[(-328,-120),(-285,-58),(-66,280),(65,335),(32,391),(82,500),(8,690)]                              # High Level Bridge, then Wellington Street under the railway
HS=[IX,(206,797),(225,880)];HE=[IX,(208,715),(311,682),(352,672),(362,707),(405,896)]
R={'north':[[BS,HM,(-400,-1400),GN]],
'spine':[[GN,(-400,-1400),HM,JN,JC,LA,ME,MK,MW,GR,GS,NV,NW_,BL,(-1244,-59),(-1529,-14),(-1762,101),(-1982,203),(-2234,250)],[(-1529,-14),(-1596,-185),(-1792,-178),(-1959,-141),(-2234,-80)],[(-500,-1360),(-430,-1290)],[*JR[::-1],*SF[::-1],JN],[BL,(-1075,-325),(-1140,-326),(-1537,-428),(-2069,-586),(-2234,-640)],[(-1075,-325),(-828,-268),GS],[(1271,-1298),(778,-1270),(445,-1205),(350,-1340),(255,-1480),(128,-1450),(-60,-1385)]],
'west':[[(-2186,-1808),(-1875,-1459),(-1757,-1287),(-1365,-926),(-1187,-821),(-975,-630),ND,(-560,-680),ME,LA,JC,DU,NB,(430,-725),(590,-760),(1120,-910),BY],[(-1440,-1050),(-1618,-1109),(-1835,-1172),(-2236,-1297)],[(-1318,-866),(-1406,-836),(-1800,-850),(-2234,-839)]],
'rvi':[[(-1875,-1459),(-1841,-1593),(-1591,-1724),(-1464,-1773),(-1341,-1624),(-1177,-1443),(-805,-1052),(-790,-1103),(-690,-1042),PC,BS,ND,(-560,-680),ME,LA,JC,DU,NB,(150,-730),(165,-775),(190,-820),(275,-895),(430,-905),(445,-1205),(778,-1270),(1271,-1298)]],
'clare':[[(-500,-1360),(-430,-1290),HM,BS],[HM,JN,JC,LA,ME,(-558,-679)]],
'coast':[[BS,HM,JN,*SF,*JR]],
'tyne':[[(390,1332),(225,880),(206,797),*HS[:1],IN],[*TB[::-1],*WS[:]],[MK,(-190,-650),LA,JC,JN,HM,BS,ND,NG,GR,(-515,-350),(-400,-252),*HL],[(206,797),(68,884),(120,1100),(212,1330)]],
'level':[[*HE,(425,1000),(330,1055),(340,1160),(400,1195),(510,1250),(526,1312)],[(420,935),(538,982),(645,1087),(988,1171),(1220,1332)],[*TB[::-1],*WS,MW,GR,GS,(-590,-170),(-515,-185),(-400,-113),*HL,IX]],
'red':[[(-936,1333),(-640,1180),RT,(-1075,262),(-1095,200),BL,NW_,(-865,-215),(-835,-270),NG,ND,BS],[NG,GR,GS,NV,NW_],[IN,(-5,840),(-20,908),(-163,955),(-264,1038),(-310,1110),(-420,1332)]],
'scots':[[BY,(1120,-910),(590,-760),(430,-725),NB,DU,JC,LA,(-190,-650),MK,MW,GR,GS,NV,NW_,BL,(-1110,200),(-1219,289),(-1252,315),(-2235,560)]],
'quay':[[(77,-1640),*SF[::-1],JN,JC,LA,ME,MK,MW,(-384,-458),(-290,-322),(-120,-140),(-110,-85),(60,-105),(230,-190),(270,-275),(200,-325),(440,-410),(600,-450),(1267,-415)],[(77,-1640),(77,-1735),(60,-1808)]],
'loop':[[NV,GS,GR,MW,(-384,-458),(-290,-322),(-120,-140),(-110,-85),(-165,-35),(-50,130),(45,135),(190,125),(320,262),(290,335),(322,506),(352,672),(311,682),(208,715),IX,IN,(-5,840),(-20,908),(-163,955),(-264,1038),(-185,1150),(-142,1312)],[NV,NW_,BL,(-1095,200),(-1075,262),RT,(-640,1180),(-699,1171)]],
'hex':[[BS,ND,(-975,-630)]]}
def at(x,z):                                       # nearest point on any street, making a join there if need be
    k=near(x,z);d0=math.hypot(pos[k][0]-x,pos[k][2]-z)
    if d0<14: return k
    best=(1e9,)
    for u,v,kk,d in g.edges(keys=True,data=True):
        for i,(p,q) in enumerate(zip(d['pts'],d['pts'][1:])):
            vx,vz=q[0]-p[0],q[2]-p[2];t=min(1,max(0,((x-p[0])*vx+(z-p[2])*vz)/max(vx*vx+vz*vz,1e-9)));D=math.hypot(p[0]+vx*t-x,p[2]+vz*t-z)
            if D<best[0]: best=(D,u,v,kk,i,[p[j]+(q[j]-p[j])*t for j in range(3)])
    if best[0]>d0-6: return k
    _,u,v,kk,i,m=best;P=g[u][v][kk]['pts'];a=u if math.dist(pos[u],P[0])<math.dist(pos[v],P[0]) else v;b=v if a==u else u;g.remove_edge(u,v,kk);n=max(pos)+1;pos[n]=tuple(m);add(a,n,P[:i+1]+[m]);add(n,b,[m]+P[i+1:]);return n
for P_ in [p for ps in R.values() for p in ps]:
    for q_ in P_: at(*q_)
E={}        # (u,v,key) -> lines on it
for L,ps in R.items():
    for P in ps:
        for a,b in zip(P,P[1:]):
            u,v=near(*a),near(*b)
            if u==v: continue
            try: q=nx.shortest_path(g,u,v,'w')
            except nx.NetworkXNoPath: print('NO PATH',L,a,b,pos[u],pos[v]);continue
            l=nx.path_weight(nx.Graph(g),q,'w') if 0 else sum(min(d['w'] for d in g[x][y].values()) for x,y in zip(q,q[1:]));s=math.dist((pos[u][0],pos[u][2]),(pos[v][0],pos[v][2]))
            off=max(math.hypot(pos[u][0]-a[0],pos[u][2]-a[1]),math.hypot(pos[v][0]-b[0],pos[v][2]-b[1]))
            if l>1.45*s+25 or off>28: print('look',L,a,b,'len %.0f straight %.0f snap %.0f'%(l,s,off))
            for x,y in zip(q,q[1:]):
                k=min(g[x][y],key=lambda k:g[x][y][k]['w']);E.setdefault((min(x,y),max(x,y),k),set()).add(L)
GAP=3.6
def geo(x,y,k):
    d=g[x][y][k];p=np.array(d['pts'],float)
    if math.dist(p[0],pos[x])>math.dist(p[-1],pos[x]): p=p[::-1]
    s=np.r_[0,np.cumsum(np.hypot(*np.diff(p[:,[0,2]],axis=0).T))];n=max(2,int(s[-1]/6)+1);t=np.linspace(0,s[-1],n);return np.c_[[np.interp(t,s,p[:,i]) for i in range(3)]].T
def offs(x,y,k,L):
    p=geo(x,y,k);S=[l for l in O if l in E[(min(x,y),max(x,y),k)]];o=(S.index(L)-(len(S)-1)/2)*GAP
    v=p[-1]-p[0];o*=1 if v[2]-.45*v[0]>0 else -1
    d=np.gradient(p,axis=0);n=np.c_[-d[:,2],d[:,0]];n/=np.maximum(np.hypot(*n.T),1e-6)[:,None];p[:,0]+=n[:,0]*o;p[:,2]+=n[:,1]*o;return p
out=[]
for L in O:
    es=[e for e in E if L in E[e]];h=nx.MultiGraph();h.add_edges_from((a,b,k) for a,b,k in es);T=[]
    G={(a,b,k):offs(a,b,k,L) for a,b,k in es};nodep={n:np.mean([G[(min(n,m),max(n,m),k)][0 if n<m else -1] for _,m,k in h.edges(n,keys=True)],0) for n in h}
    done=set()
    def walk(n,m,k):
        c=[n];path=[]
        while True:
            e=(min(n,m),max(n,m),k)
            if e in done: break
            done.add(e);p=G[e] if n<m else G[e][::-1];p=p.copy();q=max(1,min(len(p)//2,3))
            for i in range(q): w=1-i/q;p[i]+=w*(nodep[n]-p[0]*1) if 0 else 0
            p[0]=nodep[n];p[-1]=nodep[m];path+=p.tolist() if not path else p[1:].tolist();n=m
            if h.degree(n)!=2: break
            nxts=[(b,kk) for _,b,kk in h.edges(n,keys=True) if (min(n,b),max(n,b),kk) not in done]
            if not nxts: break
            m,k=nxts[0]
        return path
    for n in sorted(h,key=lambda n:h.degree(n)==2):
        for _,m,k in list(h.edges(n,keys=True)):
            if (min(n,m),max(n,m),k) not in done: T.append(walk(n,m,k))
    TT=[]
    for p in T:
        p=np.array(p)
        if len(p)<2: continue
        for _ in range(3): 
            if len(p)>2: p[1:-1]=(p[:-2]+2*p[1:-1]+p[2:])/4
        def rdp(q,e=.35):
            if len(q)<3: return q
            a,b=q[0],q[-1];t=np.clip(((q-a)@(b-a))/max((b-a)@(b-a),1e-9),0,1);d=np.linalg.norm(q-(a+t[:,None]*(b-a)),axis=1);i=int(d.argmax())
            return np.array([a,b]) if d[i]<e else np.r_[rdp(q[:i+1],e)[:-1],rdp(q[i:],e)]
        p=rdp(p);TT.append([round(float(v),1) for q in p for v in(q[0],q[1]+1.6,q[2])])
    out.append([L,TT]);print(L,len(TT),'pieces',sum(len(t)//3 for t in TT))
# ---------- under a railway, a flyover or a building the line stops at one side and starts again at the other, so it reads as going through
from shapely.geometry import Polygon as Pg,LineString as Ls,Point as Pt
from shapely import STRtree
over=[]                                            # (shape, height of the underside)
def strip(P,w):
    for a,b in zip(P,P[1:]):
        if math.hypot(a[0]-b[0],a[2]-b[2])>.3: over.append((Ls([(a[0],a[2]),(b[0],b[2])]).buffer(w,cap_style=2),(a[1]+b[1])/2-1))
for t in C['rails']: strip([t['p'][i:i+3] for i in range(0,len(t['p']),4)],t['w']/2+2)
for t in [q[1] for q in C['tracks']]+[q[1] for q in C['btrack']]: strip([t[i:i+3] for i in range(0,len(t),3)],4)
for e in N: strip(np.array(e[5]).reshape(-1,3).tolist(),e[3]/2+1)
for b in C['b']:
    if b[3]>0:
        p=Pg(np.array(b[4],float).reshape(-1,2)).buffer(0)
        if not p.is_empty: over.append((p.buffer(-2),999))       # a building across the road, such as MEA House
TR=STRtree([o[0] for o in over]);gaps=0
def hidden(p):
    for i in TR.query(Pt(p[0],p[2]),predicate='within'):
        y=over[i][1]
        if y>p[1]-1.6+3.2: return True
    return False
for L,T in out:
    NT=[]
    for t in T:
        P=[t[i:i+3] for i in range(0,len(t),3)];Q=[P[0]]
        for a,b in zip(P,P[1:]):
            n=max(1,int(math.dist(a,b)/1.5));Q+=[[a[j]+(b[j]-a[j])*k/n for j in range(3)]+([1] if k==n else []) for k in range(1,n+1)]
        H=[hidden(q) for q in Q];i=0
        while i<len(H):                            # long stretches, like the High Level Bridge's lower deck, stay drawn
            if H[i]:
                j=i
                while j<len(H) and H[j]: j+=1
                if sum(math.dist(Q[k][:3],Q[k+1][:3]) for k in range(i,j-1))>70: H[i:j]=[Q[k][2]>236 and Q[k][0]<-20 for k in range(i,j)]          # but not where it comes off the bridge and under the Gateshead viaduct
                else: gaps+=1;print('under',L,[round(v) for v in Q[(i+j)//2][:3]],j-i)
                i=j
            else: i+=1
        cur=[]
        for k,(q,h) in enumerate(zip(Q,H)):
            if h:
                if len(cur)>1: NT.append(cur)
                cur=[]
            elif not cur or len(q)==4 or k==len(Q)-1 or H[k+1]: cur.append(q[:3])
        if len(cur)>1: NT.append(cur)
    T[:]=[[round(float(v),1) for q in c for v in q] for c in NT]
print('goes under',gaps)
json.dump(out,open('bus.json','w'),separators=(',',':'));print(len(json.dumps(out)),'bytes; most lines on one street',max(len(v) for v in E.values()))

import sys;sys.path.insert(0,'/tmp')
if '-p' in sys.argv:
    import cv2,pic
    x0,x1,z0,z1,k=map(float,sys.argv[2:7]);a=lambda x:int(x/pic.s0+pic.m['CX']);b=lambda z:int(z/pic.s0+pic.m['CY']);im=cv2.resize(pic.M[b(z0):b(z1),a(x0):a(x1)],(int((x1-x0)*k),int((z1-z0)*k)));im=(im*.6+100).clip(0,255).astype('uint8')
    Q=lambda p:np.int32([[(u[0]-x0)*k,(u[2]-z0)*k] for u in p])
    for u,v,d in g.edges(data=True): cv2.polylines(im,[Q(d['pts'])],False,(90,90,90),1)
    col=dict(north=(168,111,47),spine=(46,59,194),west=(154,79,122),rvi=(143,88,199),clare=(149,143,31),coast=(30,138,224),tyne=(120,60,40),level=(52,90,138),red=(87,138,47),scots=(42,143,138),quay=(27,180,242),loop=(160,60,200),hex=(120,120,120))
    for L,T in out:
        for t in T: cv2.polylines(im,[Q([t[i:i+3] for i in range(0,len(t),3)])],False,col[L],3)
    for v in range(int(x0//100)*100,int(x1),100): cv2.putText(im,str(v),(int((v-x0)*k),12),0,.42,(0,0,255),1);cv2.line(im,(int((v-x0)*k),0),(int((v-x0)*k),4000),(220,180,220),1)
    for v in range(int(z0//100)*100,int(z1),100): cv2.putText(im,str(v),(0,int((v-z0)*k)),0,.42,(0,0,255),1);cv2.line(im,(0,int((v-z0)*k)),(4000,int((v-z0)*k)),(220,180,220),1)
    cv2.imwrite(sys.argv[7],im)
