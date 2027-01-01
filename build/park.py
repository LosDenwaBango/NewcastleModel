"""Trees on the planted bank at the Barrack Road corner of St James' Park (the steps and walls are drawn by park.js)."""
import json
C=json.load(open('site/city.json'))
for x,z,y,h in((-1036,-723,57,7.5),(-1034,-717,56.4,6.5),(-1030.5,-711.5,55.8,7),(-1032.6,-726,57.2,6),(-1027.5,-708,55.2,5.5)): C['trees']+=[x,z,y,h]
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
# ---------- the drop at the foot of the Barrack Road steps, which the ground grid had smeared into a slope: let the ground down in front of the flight and hold it up behind
import numpy as np
C=json.load(open('site/city.json'));X0,Z0=C['ext'][:2];st=C['st'];o=np.array([-1045.2,-732.3]);d=np.array([.871,-.492]);q=np.array([.492,.871]);n=0
for c in [None,*C['cuts']]:
    if c is None: X,Z=np.meshgrid(X0+np.arange(C['nx'])*st,Z0+np.arange(C['nz'])*st);h=C['h'];s=st
    else: X,Z=np.meshgrid(c['x']+np.arange(c['nx'])*c['s'],c['z']+np.arange(c['nz'])*c['s']);h=c['h'];s=c['s']
    X=X.ravel();Z=Z.ravel()
    for k in np.flatnonzero(np.hypot(X+1043,Z+733)<16):
        if h[k]<-900: continue
        u=np.array([X[k],Z[k]])-o;a=u@d;w=abs(u@q)
        if w<4.2+s*.75 and -6<a<5.2: v=min(h[k]/10,55.25)
        elif w<5 and 5.2<=a<8: v=min(h[k]/10,57.9)
        else: continue
        if v<h[k]/10-.03: h[k]=int(np.floor(v*10)) if c is None else round(v*10,1);n+=1
print('ground let down at the Barrack Road steps',n)
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
