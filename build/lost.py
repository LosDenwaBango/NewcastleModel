"""Streets that were never on the map: Askew Road's bus-only stretch to the Tyne Bridge junction, the Centrelink busway, Pipewellgate, Hanover Street, back lanes, service roads and so on. Their lines are kept in lost.json. They are painted on the ground; only Askew Road also carries traffic (buses)."""
import json,cv2,numpy as np
from shapely.geometry import LineString,Point,box
from shapely.ops import unary_union
from shapely import STRtree
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];L=json.load(open('lost.json'))
_m=json.load(open('/home/claude/city3/meta.json'));_G=np.load('/home/claude/city3/G.npy',mmap_mode='r')
def g_(x,z,r=3):
    i,j=int(round(x/.4284906+_m['CX'])),int(round(z/.4284906+_m['CY']));return float(np.nanmedian(_G[j-r:j+r+1,i-r:i+r+1]))
NL=[(LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]]),e[3]) for e in C['net'] if len(e[5])>5]
near=unary_union([l.buffer(w/2+2.4) for l,w in NL])
old=box(425,700,515,1175)                              # the closed flyover's own approaches are there already
P=[]
for w,p in L['traced']:
    l=LineString(p)
    if l.intersection(old).length>40 and abs(p[0][1]-p[-1][1])>60: continue
    d=l.difference(near)
    for q in(d.geoms if hasattr(d,'geoms') else [d]):
        if q.length>9: P.append((q,w,True))
P+=[(LineString(p),w,False) for w,p,n in L['named']]
# carry each end on to the road it meets
T=STRtree([l for l,w in NL]);R=[]
for l,w,t in P:
    c=list(l.coords)
    for e in(0,-1):
        q=Point(c[e]);k=NL[T.nearest(q)]
        if .3<q.distance(k[0])<k[1]/2+5:
            s=k[0].interpolate(k[0].project(q));c.insert(0,(s.x,s.y)) if e==0 else c.append((s.x,s.y))
    R.append((LineString(c),w))
G=cv2.imread('site/ground.png');kx=G.shape[1]/(X1-X0);kz=G.shape[0]/(Z1-Z0);S=4;m=np.zeros(G.shape[:2],np.uint8)
for l,w in R:                                          # a street that loops back on itself keeps the hole in its middle
    u=l.buffer(w/2);cv2.fillPoly(m,[np.int32([[(x-X0)*kx*16,(z-Z0)*kz*16] for x,z in r.coords]) for r in [u.exterior,*u.interiors]],255,cv2.LINE_AA,4)
t=(m/255.)[...,None];cv2.imwrite('site/ground.png',(G*(1-t)+np.array([0,0,255.])*t).round().astype(np.uint8))
# nothing left standing in them
A=unary_union([l.buffer(w/2+.9) for l,w in R]);from shapely import points,contains;from shapely.prepared import prep
B=STRtree([l.buffer(w/2+.9) for l,w in R]);hit=lambda x,z:len(B.query(Point(x,z),predicate='within'))>0
n={}
for k,s in(('trees',4),('trees0',4),('parked',4)):
    if k in C: a=C[k];b=[a[i:i+s] for i in range(0,len(a),s)];c=[q for q in b if not hit(q[0],q[2] if k=='parked' else q[1])];n[k]=len(b)-len(c);C[k]=[v for q in c for v in q]
# Askew Road
p=next(o[1] for o in L['named'] if o[2].startswith('Askew'));l=LineString(p);N=C['net']
end=lambda n,f:next((e[5][1] if e[0]==n else e[5][-2]) for e in N if n in e[:2] and np.hypot((e[5][0] if e[0]==n else e[5][-3])-f[0],(e[5][2] if e[0]==n else e[5][-1])-f[1])<1)
K=int(l.length//5);Q=[l.interpolate(i/K,normalized=True) for i in range(K+1)];y=np.array([g_(q.x,q.y) for q in Q]);y0=end(704,p[0]);y1=end(673,p[-1])
o=np.convolve(np.pad(y,3,'edge'),np.ones(7)/7,'valid')+.05;u=np.linspace(0,l.length,K+1);f=np.clip(u/18,0,1);o=y0*(1-f)+o*f;f=np.clip((l.length-u)/18,0,1);o=y1*(1-f)+o*f
N.append([704,673,0,8.6,2,[round(float(v),2) for q,h in zip(Q,o) for v in(q.x,h,q.y)]]);C['bo'].append(len(N)-1)
json.dump(C,open('site/city.json','w'),separators=(',',':'));print('streets',len(R),round(sum(l.length for l,w in R)),'m; cleared',n,'askew',o.round(1).tolist())
