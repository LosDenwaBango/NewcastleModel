"""Petrol stations, and the drive-throughs (KFC in Byker, McDonald's by Gateshead Stadium) and Morrisons. Seven filling stations are on the map; each gets a pale forecourt instead of a patch of road, a canopy on slim posts, pumps, a shop and a price sign (drawn by fuel.js). Canopies and shops are placed from the surveyed roof heights. The BP on Shields Road had roads invented across its forecourt; those go."""
import json,cv2,numpy as np
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
from bedfind import ground,C
X0,Z0,X1,Z1=C['ext'];N=C['net'];R=lambda v:round(float(v),2);L_=lambda e:LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]]);gd=lambda x,z:float(ground(np.array([float(x)]),np.array([float(z)]))[0])
def rect(cx,cz,l,w,ux,uz):
    n=np.hypot(ux,uz);u=np.array([ux,uz])/n;v=np.array([-u[1],u[0]]);c=np.array([cx,cz]);return [c+u*a*l/2+v*b*w/2 for a,b in((-1,-1),(1,-1),(1,1),(-1,1))]
# name, livery [main, trim, sign], canopy, shop, wash or None (each cx,cz,length,width,direction), price sign, forecourt outline
S=[('BP',[16,76,16],(1201.5,-899,13.5,15,.997,-.05),(1221.5,-899.5,11,12,.997,-.05),(1204,-883.5,8.5,5,.997,.05),(1228.5,-911.5),[(1172,-905),(1188,-908),(1212,-911),(1229,-914),(1231,-905),(1228,-892),(1219,-884),(1206,-878.5),(1190,-880.5),(1174,-886),(1168,-896)]),
('Morrisons',[76,16,76],(1221.5,-961,22,14,.992,-.12),(1217,-976,10,11,.992,-.12),None,(1236,-947.5),[(1207.5,-984),(1225,-987),(1231,-972),(1236,-950),(1212,-948.5),(1208.5,-962)]),
('Gulf',[62,61,62],(471.3,-1008.5,19,8.5,.19,.98),(462.8,-1009,21,7.5,.19,.98),None,(476.5,-994.5),[(457.5,-1023),(467,-1025),(474.5,-1016),(480,-996),(479,-991),(464,-990)]),
('Esso',[61,62,61],(-1281.5,-823.5,17,15,.92,.39),(-1296.5,-836.5,12,12.5,.92,.39),None,(-1277,-840),[(-1306,-846),(-1287,-847),(-1258,-834.5),(-1268,-805),(-1276,-804),(-1298,-829)]),
('Shell',[76,62,76],(-657.5,1092,24,9.5,-.24,.97),(-663,1110,12.5,10,.97,.24),None,(-676,1085),[(-672,1084),(-664,1077),(-650,1077),(-644,1090),(-647,1108),(-655,1118),(-672,1117),(-681,1106)]),
('Jet',[76,61,76],(1105.5,662.5,22,23,.77,.64),(1119,673.5,10,11,.77,.64),None,(1088.5,670),[(1084,661),(1103,641),(1130,664),(1118,684),(1108,684)]),
('Shell',[76,62,76],(-2221.5,598,22,8.5,.998,-.03),(-2219.5,607,16,7,.998,-.03),(-2189,602,13,6.5,.98,.2),(-2203,588.5),[(-2236,589),(-2200,588),(-2178,590),(-2178,609),(-2236,611)])]
hide=[3443,2250,3695,3796,3185,3515,3557,4684,4913,5322,3141,3936,3418,1968,3359,3593,3154,3135,3846,3855,2798,555,556,2234]
FO=[Polygon(s[6]) for s in S]
for i in hide:
    b=C['b'][i];q=np.array(b[4]).reshape(-1,2).mean(0);assert min(f.distance(Point(q)) for f in FO)<12 or i in(2798,555,556,2234),(i,q);b[3]=-1;b[2]=0;C['kd'].pop(str(i),None)
hp=unary_union([Polygon(np.array(C['b'][i][4]).reshape(-1,2)).buffer(1.2) for i in hide]);n=len(C['eave']);C['eave']=[e for e in C['eave'] if not hp.contains(Point((e[0]+e[2])/2,(e[1]+e[3])/2))];print('old roofs gone',n-len(C['eave']))
# ---------- the roads round the BP
D=[i for i in range(len(N)) if (lambda q:FO[0].buffer(1).intersection(q).length>.55*q.length and q.length>3)(L_(N[i]))];D+=[i for i,e in enumerate(N) if i not in D and np.hypot(e[5][0]-1208.5,e[5][2]+891.6)<2]
print('roads across the BP forecourt',D,[N[i][:2] for i in D])
way=[(1170.3,-908.6),(1184,-912.4),(1197.5,-915),(1210,-917.4),(1222,-920.8),(1232.7,-925.4)];wl=LineString(way)
def near_end(x,z): return min(((e[s],p) for i,e in enumerate(N) if i not in D for s,p in((0,e[5][:3]),(1,e[5][-3:]))),key=lambda t:np.hypot(t[1][0]-x,t[1][2]-z))
D+=[i for i,e in enumerate(N) if i not in D and L_(e).length>3 and max(wl.distance(Point(p)) for p in L_(e).coords)<9 and 1168<L_(e).centroid.x<1236 and L_(e).centroid.y<-908]
D+=[i for i,e in enumerate(N) if i not in D and np.hypot(L_(e).centroid.x-1231,L_(e).centroid.y+915)<4]
print('Shields Road relaid instead of',D)
gone=unary_union([L_(N[i]).buffer(N[i][3]/2+5) for i in D]);(na,pa),(nb,pb)=near_end(*way[0]),near_end(*way[-1]);print(pa,pb)
N.append([na,nb,0,8.2,0,[R(v) for k,(x,z) in enumerate(way) for v in(pa if k==0 else pb if k==len(way)-1 else (x,pa[1]+(pb[1]-pa[1])*wl.project(Point(x,z))/wl.length,z))]])
keep=[i for i in range(len(N)) if i not in D];mp={i:k for k,i in enumerate(keep)};C['net']=N=[N[i] for i in keep];C['bo']=[mp[i] for i in C['bo'] if i in mp]
# ---------- paint
G=cv2.imread('site/ground.png').astype(float);G3=cv2.imread('site/ground3.png').astype(float);G2=cv2.imread('site/ground2.png').astype(float)
def lay(G,g,c,soft=.8):
    kx=G.shape[1]/(X1-X0);kz=G.shape[0]/(Z1-Z0);k=np.zeros(G.shape[:2],np.uint8);q=lambda r:np.int32([[(x-X0)*kx*16,(z-Z0)*kz*16] for x,z in r.coords])
    for u in(g.geoms if hasattr(g,'geoms') else [g]):
        if u.geom_type=='Polygon' and u.area>.2: cv2.fillPoly(k,[q(r) for r in [u.exterior,*u.interiors]],255,cv2.LINE_AA,4)
    k=(cv2.GaussianBlur(k,(0,0),soft)/255.)[...,None];return G*(1-k)+np.array(c,float)*k
roads=unary_union([L_(e).buffer(e[3]/2+.6) for e in N if L_(e).distance(unary_union(FO))<60 or L_(e).distance(gone)<30])
G=lay(G,unary_union([gone,FO[0].buffer(9)]).difference(roads),(0,0,0));G=lay(G,wl.buffer(5),(0,0,255))
KF=Polygon([(1239,-886),(1271.5,-890),(1271.5,-848),(1237,-846),(1234,-862)]).difference(roads);G=lay(G,KF,(0,0,0));G3=lay(G3,KF,(255,0,0));G2=lay(G2,KF,(0,0,0))
# McDonald's on Shearlegs Road: car park, drive-through lane round the back, patio at the south-west end
mc=[1157.7,676.3,25.5,12.7,-.69,.725];mr=unary_union([L_(e).buffer(e[3]/2+.6) for e in N if L_(e).distance(Point(1157,676))<60]);MB=Polygon(rect(*mc))
MC=Polygon([(1140,665),(1151,655),(1161,654.5),(1174,667),(1175,674),(1153,698),(1137,684)]).difference(mr);G=lay(G,MC,(0,0,0));G3=lay(G3,MC,(255,0,0));G2=lay(G2,MC,(0,0,0))
pa_=Polygon(rect(1157.7-.69*17,676.3+.725*17,8,14,-.69,.725)).difference(mr);G=lay(G,pa_,(255,0,0));G3=lay(G3,pa_,(0,0,0))
for f,s in zip(FO,S): G=lay(G,f.difference(roads),(0,0,0));G3=lay(G3,f.difference(roads),(255,0,0));G2=lay(G2,f,(0,0,0));k=Polygon(rect(s[2][0],s[2][1],s[2][2]+2,s[2][3]+2,*s[2][4:]));G=lay(G,k,(255,0,0));G3=lay(G3,k,(0,0,0))      # worn tarmac, and pale concrete under the canopy
LI=[((1229,-912),(1226,-921)),((1180,-905),(1179,-912)),((476,-1019),(480,-1022)),((478,-993),(484,-990)),((-1262,-835),(-1258,-842)),((-2199,592),(-2199,577)),((1099,680),(1094,688)),((1245,-884),(1236,-889))]      # ways in and out
G=lay(G,unary_union([LineString(l).buffer(2.8,cap_style=2) for l in LI]),(0,0,255))
G=lay(G,Polygon([(648,1112),(668,1108),(676,1124),(660,1138),(648,1128)]).difference(unary_union([L_(e).buffer(e[3]/2+1.5) for e in N if L_(e).distance(Point(660,1124))<40])),(0,255,0))      # a road-coloured patch in the park on Sunderland Road
for f,g in(('ground',G),('ground2',G2),('ground3',G3)): cv2.imwrite(f'site/{f}.png',g.round().clip(0,255).astype(np.uint8))
# ---------- clear the plots, and park some cars
al=unary_union([*FO,KF,MC,MB.buffer(1),pa_,Polygon(np.array(C['b'][555][4]).reshape(-1,2)).buffer(1.5)]).buffer(.6);n={}
for k,m,ix,iz in(('trees',4,0,1),('trees0',4,0,1),('parked',4,0,2),('folk',3,0,2)):
    a=C[k];b=[a[i:i+m] for i in range(0,len(a),m)];c=[t for t in b if not al.contains(Point(t[ix],t[iz]))];n[k]=len(b)-len(c);C[k]=[v for t in c for v in t]
print('cleared',n)
def park(x,z,ux,uz): C['parked'].extend([R(x),R(gd(x,z)),R(z),R(np.arctan2(ux,uz))])
F=[]
for j,(nm,col,ca,sh,wa,sg,fo) in enumerate(S):
    d=np.array(ca[4:]);d/=np.hypot(*d);v=np.array([-d[1],d[0]]);L,W=ca[2],ca[3]
    q=rect(*ca);y=float(np.median([gd(*p) for p in [*q,ca[:2]]]))
    rows=[0] if W<11 else [-W*.23,W*.23];K=2 if L<20 else 3;pu=[]
    for o in rows:
        for k in range(K): p=np.array(ca[:2])+d*(k-(K-1)/2)*L/K+v*o;pu.append([R(p[0]),R(gd(*p)),R(p[1])])
    for i,(k,s_) in enumerate(((0,1),(K-1,-1),(K-1,1))):
        o=rows[0 if s_<0 else -1];p=np.array(ca[:2])+d*(k-(K-1)/2)*L/K+v*(o+s_*2.25)
        if i<2 or j%2==0: park(*p,*d)
    F.append({'n':nm,'c':col,'ca':[R(t) for t in ca],'y':R(y),'pu':pu,'sh':[R(t) for t in sh],'sy':R(np.median([gd(*p) for p in rect(*sh)])),'wa':[R(t) for t in wa]+[R(gd(*wa[:2]))] if wa else 0,'sg':[R(sg[0]),R(gd(*sg)),R(sg[1])],'sd':[R(d[0]),R(d[1])]})
u=np.array([.985,.09]);u/=np.hypot(*u);w=np.array([-u[1],u[0]]);bay=[]
for k in range(8):
    p=np.array([1249.,-880.5])+u*k*2.7;bay.append([R(p[0]),R(gd(*p)),R(p[1])])
    if k in(0,1,3,4,6): park(*(p+u*1.35),*w)
kf=[1261,-858.5,17,11.5,.995,.09]
mu_=np.array([-.69,.725]);mu_/=np.hypot(*mu_);mn=np.array([-mu_[1],mu_[0]]);mb=[]
for k in range(-4,4):
    p=np.array(mc[:2])+mn*9.3+mu_*k*2.7;mb.append([R(p[0]),R(gd(*p)),R(p[1])])
    if k in(-4,-2,-1,2): park(*(p+mu_*1.35),*mn)
M=np.array(C['b'][555][4]).reshape(-1,2);C['fuel']={'st':F,'dt':[{'k':[*kf,R(np.median([gd(*p) for p in rect(*kf)]))],'h':4.3,'to':[1258,-888.5],'c':[62,33],'w':52,'b':67,'t':[62,33],'bay':bay,'bd':[R(t) for t in (*u,*w)],'ks':[1240.5,R(gd(1240.5,-873)),-873]},
 {'k':[*mc,R(np.median([gd(*p) for p in rect(*mc)]))],'h':5.2,'to':[1126,709],'c':[16,76],'w':65,'b':67,'hv':[.72,.69],'t':[16,76],'bay':mb,'bd':[R(t) for t in (*mu_,*mn)],'ks':[1141.5,R(gd(1141.5,705.5)),705.5]}],'mor':{'p':[[R(a),R(b)] for a,b in M],'y':R(np.median([gd(*p) for p in M]))}}
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
