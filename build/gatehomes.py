"""Gateshead's terraces and estates from the height survey (area_trace.py gateshead), and the ground cleared for the Civic Centre, which civic.js draws."""
import json,numpy as np
from shapely.geometry import Polygon,Point
from shapely.ops import unary_union
C=json.load(open('site/city.json'));T=json.load(open('gateshead.json'));zone=[Polygon(np.array(f).reshape(-1,2)).buffer(0) for f in T['foot']]
for t in C['terr']:
    if t['n'].startswith('Gateshead') or t['n'] in('Walker Terrace','Regent Terrace'):
        for u in t['u']: zone.append(Polygon(np.array(u[:8]).reshape(-1,2)).buffer(.3))
c=np.array([161.5,954.]);U=np.array([.93124,-.3644]);V=np.array([.3644,.93124]);W=lambda u,v:tuple(c+U*u+V*v)
civ=Polygon([W(-60,-60),W(56,-60),W(56,57),W(-60,57)]);Z=unary_union(zone+[civ]);hide=[]
for i,b in enumerate(C['b']):
    if b[3]==-1: continue
    p=Polygon(np.array(b[4]).reshape(-1,2)).buffer(0)
    if p.area and p.intersects(Z) and p.intersection(Z).area>min(2.5,.12*p.area): hide.append(i);b[3]=-1;b[2]=0;C['kd'].pop(str(i),None)
hp=Z.buffer(1.5);n=len(C['eave']);C['eave']=[e for e in C['eave'] if not hp.contains(Point((e[0]+e[2])/2,(e[1]+e[3])/2))]
C['semi']+=T['rows']
for q in T['big']:
    rf=0;top=q['t']
    if 'r' in q: top=min(top,q['k']-2.4);rf=[*q['r'],round(top,1),q['k'],0]
    C['b'].append([round(q['g']-1.5,1),top,rf,int(Polygon(np.array(q['p']).reshape(-1,2)).area),q['p']]);C['rc'].append(45 if rf else 9);C['kd'][str(len(C['b'])-1)]=58
# trees: none inside the building; one on the axis of the south door, in the turning circle; birches by the flagpole on the north side
clear=unary_union([civ,Polygon([W(-12,-100),W(8,-100),W(8,-56),W(-12,-56)]),Polygon([W(-13,55),W(9,55),W(9,80),W(-13,80)])]);t=C['trees'];o=[]
for k in range(0,len(t),4):
    if not clear.contains(Point(t[k],t[k+1])): o+=t[k:k+4]
for u,v,y,h in((-2,87,62.9,9.5),(-5,99,63,7),(2.5,103,63,6),(13,-72,62.1,7.5),(-21,-78,61.6,7),(18,-30,58.8,6),(44,-2,58.8,7),(-48,-2,58.8,6)): x,z=W(u,v);o+=[round(x,1),round(z,1),y,h]
C['trees']=o
from shapely.prepared import prep
ho=prep(unary_union(zone).buffer(-.5));t=C['trees'];C['trees']=[v for k in range(0,len(t),4) if t[k+1]<700 or not ho.contains(Point(t[k],t[k+1])) for v in t[k:k+4]]
no=prep(unary_union([civ,Polygon([W(-14,54),W(10,54),W(10,80),W(-14,80)]),Polygon([W(-10,77),W(6,77),W(6,107),W(-10,107)])]))
for key,n in(('parked',4),('folk',3)):
    t=C[key];C[key]=[v for k in range(0,len(t),n) if not no.contains(Point(t[k],t[k+2])) for v in t[k:k+n]]
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False);print('gatehomes: hidden',len(hide),'rows',len(T['rows']))
