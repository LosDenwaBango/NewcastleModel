"""Arthur's Hill rebuilt from the height survey (traced by arthur_trace.py): estate rows drawn as houses by mill.js, flats as whole blocks, shopfronts where the terraces end on Stanhope Street and Fenham Road (arthur.js)."""
import json,numpy as np
from shapely.geometry import Polygon,LineString,Point
from shapely.ops import unary_union
from shapely.strtree import STRtree
C=json.load(open('site/city.json'));T=json.load(open('arthur.json'));R=json.load(open('arthur_rows.json'))
zone=[Polygon(np.array(f).reshape(-1,2)).buffer(0) for f in T['foot']]
for q in R:
    P=np.array(q[3],float)
    for A,B in zip(P,P[1:]): d=(B-A)/np.hypot(*(B-A));n=np.array([d[1],-d[0]]);zone.append(Polygon([A,B,B+n*13,A+n*13]))
Z=unary_union(zone);hide=[]
for i,b in enumerate(C['b']):
    if b[3]==-1: continue
    p=Polygon(np.array(b[4]).reshape(-1,2)).buffer(0)
    if p.area and p.intersects(Z) and p.intersection(Z).area>min(2.5,.12*p.area): hide.append(i);b[3]=-1;b[2]=0;C['kd'].pop(str(i),None)
hp=Z.buffer(1.5);n=len(C['eave']);C['eave']=[e for e in C['eave'] if not hp.contains(Point((e[0]+e[2])/2,(e[1]+e[3])/2))]
C['semi']+=T['rows']
for q in T['big']:
    A=Polygon(np.array(q['p']).reshape(-1,2)).area;rf=0;top=q['t']
    if 'r' in q and q['k']-q['g']<24: top=min(top,q['k']-2.4);rf=[*q['r'],round(top,1),q['k'],0]
    C['b'].append([round(q['g']-1.5,1),top,rf,int(A),q['p']]);C['rc'].append(45 if rf else 9);C['kd'][str(len(C['b'])-1)]=49 if q['t']-q['g']>25 else 58
# the ends that are shops
ST=[LineString([(-2240,-836),(-2140,-852),(-1975,-866),(-1900,-862)]),LineString([(-2240,-1078),(-1960,-1062)])];E=[]
for t in C['terr']:
    if not t['n'].startswith("Arthur's"): continue
    for u,a,b in((t['u'][0],(6,7),(0,1)),(t['u'][-1],(2,3),(4,5))):
        A,B=[u[a[0]],u[a[1]]],[u[b[0]],u[b[1]]];m=Point((A[0]+B[0])/2,(A[1]+B[1])/2)
        if min(s.distance(m) for s in ST)<15: E.append([*A,*B,u[8]])
C['shopend']=E
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False);print('arthur: hidden',len(hide),'old roofs',n-len(C['eave']),'flats',len(T['big']),'shop ends',len(E))
