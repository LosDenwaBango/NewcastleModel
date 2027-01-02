"""Street names for the Street names button, from text read off the OpenStreetMap picture (street_ocr.json, made once by hand) matched to the road each lies on. Writes streets.json, which make.py puts in the page. © OpenStreetMap contributors."""
import json,re,numpy as np,collections,difflib,sys
from shapely.geometry import LineString,Point
from shapely.strtree import STRtree
O=json.load(open('street_ocr.json'));C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext']
SUF='Street|Road|Lane|Place|Terrace|Crescent|Avenue|Row|Square|Way|Close|Gardens|Grove|Court|Drive|Bank|Chare|Walk|Side|Quayside|Wynd|Market|Boulevard|Bypass|Motorway|Hill|Parade|Gate|Garth|Green|Link|View|Mews|Villas|East|West|North|South|Bridge|Broadway|Stairs|Steps|Yard|Pass|Edge'
ODD={'Highbury','Westfield','Oaklands','Woodlands','Moorfield','Groat Market','Cloth Market','Bigg Market','Side','Quayside','Broad Chare','Haymarket','Gallowgate','Newgate','Sandhill','Sandgate','Close','The Close','Percy Street','Swinburne Street','Oakwellgate','Hillgate','Pipewellgate','Felling Bypass','Central Motorway East','Windmill Hills','Fossway','Askew Road','Askew Road West','Tower Street','Cowgate','Melbourne Street','Coast Road','Bottle Bank','Akenside Hill','Lort Burn','Great North Road','Dog Bank','Pudding Chare','Plummer Chare','Mosley Street','Monument Mall','Old Eldon Square','New Mills','Foundry Lane','Cut Bank','Byker Bank'}
T=[];
for t,c,x,z,a,_ in O:
    t=t.replace("’","'").strip(' .,-');t=re.sub(r'(?<=[a-z])(?=[A-Z])',' ',t);t=re.sub(r'\s+',' ',t).replace("St. ","St ")
    if c<.8 or len(t)<4 or re.search(r'\d|[^A-Za-z\' ]',t) or not(t in ODD or re.search(r'(^|[\w\'] )('+SUF+')$',t)) or not(X0+5<x<X1-5 and Z0+5<z<Z1-5): continue
    if t!=t.title().replace("'S","'s") and not re.match(r'^([A-Z][a-z\']+ ?(of |the |and )?)+$',t): continue
    if t=='Park Road' and x>1262 and z<0: continue                       # the end of Heaton Park Road
    if not any(q[0]+5<x<q[2]-5 and q[1]+5<z<q[3]-5 for q in C.get('cut',[[X0,Z0,X1,Z1]])): continue
    T.append([t,c,x,z,a])
n=collections.Counter(t[0] for t in T)
def canon(t,x,z):
    b=max((k for k in n if n[k]>=n[t] and k.split()[-1]==t.split()[-1] and abs(len(k)-len(t))<3),key=lambda k:(n[k] if difflib.SequenceMatcher(None,k,t).ratio()>.9 else 0),default=t);return b if difflib.SequenceMatcher(None,b,t).ratio()>.9 and n[b]>2*n[t] and any(q[0]==b and np.hypot(q[2]-x,q[3]-z)<60 for q in T) else t
E=[e for e in C['net'] if len(e[5])>5];G=[LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]]) for e in E];tr=STRtree(G)
import cv2
M=cv2.imread('/home/claude/city4/mosaic.png')[...,::-1].astype(int);m=json.load(open('/home/claude/city3/meta.json'))
def colour(x,z,u):
    c=[]
    for t in np.arange(-34,35,2.):
        for o in(-2.5,0,2.5):
            i,j=int((x+u[0]*t-u[1]*o)/.4284906+m['CX']),int((z+u[1]*t+u[0]*o)/.4284906+m['CY'])
            if 0<=j<M.shape[0] and 0<=i<M.shape[1]: c.append(M[j,i])
    if not c: k=E[tr.nearest(Point(x,z))][4];return float(k in(1,2,3)),float(k==4)          # beyond that picture: the kind of road already worked out
    c=np.array(c);f=lambda q,d:float((abs(c-q).max(1)<d).mean());return max(f((232,146,162),20),f((249,178,156),20),f((252,214,164),20)),f((247,250,191),16)
B=collections.defaultdict(list)
for t,c,x,z,a in T:
    if t=='Close' and not(-720<x<-180 and 20<z<260) or t=='Side' and not(-420<x<-150 and -220<z<20): continue      # the riverside streets of those names, not the ends of others
    t=canon(t,x,z);p=Point(x,z);best=None
    for i in tr.query(p.buffer(16)):
        d=G[i].distance(p);s=G[i].project(p);q0,q1=G[i].interpolate(max(0,s-4)),G[i].interpolate(min(G[i].length,s+4));u=np.array([q1.x-q0.x,q1.y-q0.y]);l=np.hypot(*u)
        if l<1: continue
        u/=l;da=abs((np.degrees(np.arctan2(u[1],u[0]))-a+90)%180-90)
        if d<15 and da<24 and (best is None or d+da*.3<best[0]): best=(d+da*.3,G[i].interpolate(s),u)
    if best: x,z,u=best[1].x,best[1].y,best[2];ok=True
    else: u=np.array([np.cos(np.radians(a)),np.sin(np.radians(a))]);ok=False
    B[t].append([c+(.2 if ok else 0),x,z,u,ok])
out=[]
for t,L in sorted(B.items()):
    L.sort(key=lambda q:-q[0]);K=[]
    if any(q[4] for q in L): L=[q for q in L if q[4]]
    for q in L:
        if any(np.hypot(q[1]-k[1],q[2]-k[2])<130 for k in K): continue
        K.append(q)
    if sum(1 for _ in L)<2 and not L[0][4] : continue
    k=2
    big,yel=zip(*[colour(q[1],q[2],q[3]) for q in K]);k=0 if np.median(big)>.28 else 1 if np.median(yel)>.28 or np.median(big)>.12 else 2
    out.append([t,k]+[round(float(v)) for q in K for v in(q[1],q[2],np.degrees(np.arctan2(q[3][1],q[3][0])))])
FIX=json.load(open('street_fix.json')) if len(sys.argv)<2 else {}
res=[]
for o in out:
    f=FIX.get(o[0],o[0])
    if f is None: continue
    if isinstance(f,list): o[1]=f[1];f=f[0]
    w=next((r for r in res if r[0]==f),None)
    if w:
        for i in range(2,len(o),3):
            if all(np.hypot(o[i]-w[j],o[i+1]-w[j+1])>130 for j in range(2,len(w),3)): w+=o[i:i+3]
        w[1]=min(w[1],o[1])
    else: o[0]=f;res.append(o)
    if isinstance(FIX.get(f),list): next(r for r in res if r[0]==f)[1]=FIX[f][1]
json.dump(res,open('streets.json','w'),separators=(',',':'),ensure_ascii=False);print('streets',len(res),'labels',sum((len(o)-2)//3 for o in res),'big',sum(o[1]==0 for o in res),'mid',sum(o[1]==1 for o in res))
