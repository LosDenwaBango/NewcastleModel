"""The Cooperage, 32-34 Close, at the foot of the Long Stairs, and the white house beside it: the plain outlines go, and coop.js draws both."""
import json,numpy as np
from shapely.geometry import Polygon,Point
from shapely.ops import unary_union
C=json.load(open('site/city.json'));hide=[2936,3429,3034]
for i in hide:
    b=C['b'][i];q=np.array(b[4]).reshape(-1,2).mean(0);assert np.hypot(*(q-[-290,11]))<16 and b[3]!=-1,(i,q);b[3]=-1;b[2]=0;C['kd'].pop(str(i),None)
hp=unary_union([Polygon(np.array(C['b'][i][4]).reshape(-1,2)).buffer(1.2) for i in hide]);n=len(C['eave']);C['eave']=[e for e in C['eave'] if not hp.contains(Point((e[0]+e[2])/2,(e[1]+e[3])/2))];print('old roofs gone',n-len(C['eave']))
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
