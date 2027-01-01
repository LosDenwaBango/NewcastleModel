"""Two places at the western edge, drawn by mill.js. The shell of the Elswick Lead Works pipe mill on Skinnerburn Road (HER 4901), which the map had as flats; and the ordinary houses of Cormorant Drive and Dunston Promenade, laid out from the height survey, with the brick terraces of Colliery Road behind."""
import json,numpy as np
from shapely.geometry import Polygon,Point,box
from shapely.ops import unary_union
C=json.load(open('site/city.json'));hide=[]
Q=lambda b:np.array(b[4]).reshape(-1,2)
TM=json.load(open('teams.json'));tf=unary_union([Polygon(np.array(f).reshape(-1,2)).buffer(0) for f in TM['foot']])
est=unary_union([box(-2240,1060,-2037,1202),box(-2240,1202,-2180,1240),box(-2240,1268,-2166,1333)])
for i,b in enumerate(C['b']):
    c=Q(b).mean(0)
    if np.hypot(*(c-[-1075,682]))<8 or est.contains(Point(c)): hide.append(i)
    elif Polygon(Q(b)).buffer(0).intersects(tf) and Polygon(Q(b)).buffer(0).intersection(tf).area>6: hide.append(i)
    elif -2170<c[0]<-2040 and 1200<c[1]<1333 and C['kd'].get(str(i)) in(44,58): C['kd'][str(i)]=45
assert any(np.hypot(*(Q(C['b'][i]).mean(0)-[-1075,682]))<8 for i in hide) and len(hide)>30
hp=unary_union([Polygon(Q(C['b'][i])).buffer(1.2) for i in hide])
for i in hide: b=C['b'][i];b[3]=-1;b[2]=0;C['kd'].pop(str(i),None)
n=len(C['eave']);C['eave']=[e for e in C['eave'] if not hp.contains(Point((e[0]+e[2])/2,(e[1]+e[3])/2))]
for s in C['skin']:                              # no stone wall where the mill itself holds up the bank
    if -1091.6<s[1][0]<-1051: s[0][1]=1
# [front left, front right, depth, houses, ground, eaves, ridge, cross gables (house numbers), kind: 0 houses, 1 hipped block of flats]
H=[[-2222.8,1157.6,-2211.6,1157.6,10,2,3.4,8.1,10.7,[],0],[-2210.2,1157.3,-2170.4,1157.3,9.6,8,3.4,7.7,10.4,[0,2,4,6],0],[-2170.2,1157.3,-2159,1157.3,9.8,2,3.4,8,10.8,[],0],
[-2156,1159,-2142.2,1159,13,0,3.4,11.6,14.7,[],1],[-2138.6,1156.8,-2121.4,1156.8,9.6,3,3.3,7.9,10.3,[],0],[-2121.2,1156.8,-2081.4,1156.8,9.4,8,3.3,7.6,10.1,[1,3,5,7],0],[-2077,1156.8,-2065.4,1156.8,9.4,2,3.3,7.7,10.2,[],0],
[-2057.5,1154.8,-2040.5,1160.4,9.5,0,3.4,13,16,[],1],[-2053.2,1168.7,-2046.2,1157,7.6,0,3.4,12.8,15.6,[],1],[-2068.6,1188.4,-2059.6,1168.8,8,4,3.4,8,10.6,[1],0],
[-2124,1187,-2165.4,1187,8.8,8,3.4,8.2,10.6,[0,7],0],[-2073.6,1193.6,-2112,1178.6,8.4,7,3.4,8.2,10.7,[3],0],
[-2186.8,1186,-2186.8,1177.2,8.6,2,3.4,8.3,10.9,[],0],[-2186.8,1202,-2186.8,1189,8.6,3,3.5,8.3,10.9,[],0],[-2186.8,1218,-2186.8,1204.8,8.6,3,3.6,8.4,11,[],0],[-2184.8,1237.4,-2184.8,1224.6,12.4,0,4.1,12.2,15.4,[],1],
[-2221,1212.4,-2232,1212,9.4,2,3.6,8.4,11,[],0],[-2209.4,1214,-2219.2,1213.4,8.4,2,3.6,8.4,10.8,[],0],[-2232.6,1186.6,-2232.6,1176,5.2,2,3.6,8.4,10.8,[],0],[-2232.8,1200.4,-2232.8,1189.4,5,2,3.6,8.4,10.8,[],0],
[-2237.4,1105,-2223.6,1105,13,0,3.3,10.6,13.4,[],1],[-2236,1153.4,-2223,1158.6,9.4,0,3.4,11.3,14,[],1]]
C['semi']=H+TM['rows']
def terr(name,a,b,dep,n,g,e,r,ol,oh):
    a,b=np.array(a,float),np.array(b,float);d=(b-a)/np.hypot(*(b-a));k=np.array([d[1],-d[0]])*dep;u=[]
    for i in range(n):
        p,q=a+(b-a)*i/n,a+(b-a)*(i+1)/n;u.append([round(float(v),2) for v in(*p,*q,*(q+k),*(p+k),g,e,r,ol,oh)])
    C['terr'].append(dict(n=name,s=9,u=u))
terr('Collingwood Terrace',(-2174.5,1279.6),(-2237.5,1274),9.6,13,4.9,10.9,14,4.5,8.5)
terr('Beresford Street',(-2232,1313),(-2207.4,1314.2),9.6,5,4.6,10,13.6,3.6,8);terr('Beresford Street east',(-2205,1317),(-2181.6,1318.4),9.4,5,4.5,9.6,12.5,0,0)
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False);print('mill: hidden',len(hide),'old roofs',n-len(C['eave']))
