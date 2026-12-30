"""Finds the brick terraces of Heaton (north of the railway in the east) by looking out from each street to the first wall in the height survey. Writes heaton.json, which terr.py builds."""
import json,numpy as np
C=json.load(open('site/city.json'));m=json.load(open('/home/claude/city3/meta.json'));G=np.load('/home/claude/city3/G.npy',mmap_mode='r');S=np.load('/home/claude/city3/S.npy',mmap_mode='r');s0=.4284906
def hh(x,z):
    i,j=int(round(x/s0+m['CX'])),int(round(z/s0+m['CY']))
    if not(1<=i<S.shape[1]-1 and 1<=j<S.shape[0]-1): return 0
    return float(np.nanmedian(S[j-1:j+2,i-1:i+2])-G[j,i])
HEAT=lambda x,z:x>770 and x<1270 and z<-1085 and z>-1508
SAND=lambda x,z:445<x<905 and -1745<z<-1385 and not(655<x<800 and z<-1702) and not(700<x<905 and z<-1722) and not(560<x<900 and z>-1425)      # Sandyford, across the Ouseburn
BOX=lambda x,z:HEAT(x,z) or SAND(x,z)
hits=[]
EX=[[(655,-1400),(605,-1452)],[(975,-1368),(1165,-1478)],[(938,-1420),(1113,-1110)],[(952,-1437),(1038,-1490)],[(1193,-1506),(1275,-1360)],[(1226,-1520),(1290,-1404)],[(925,-1428),(944,-1432),(958,-1450),(968,-1474)],[(1138,-1398),(1180,-1424)]]
for p in [np.array(e[5],float).reshape(-1,3)[:,[0,2]] for e in C['net']]+[np.array(e,float) for e in EX]:
    for a,b in zip(p,p[1:]):
        L=np.hypot(*(b-a))
        if L<1.5: continue
        u=(b-a)/L
        for t in np.arange(.5,L,1.):
            q=a+u*t
            if not BOX(*q): continue
            for s in(1,-1):
                n=np.array([-u[1],u[0]])*s
                for o in np.arange(3.5,15,.4):
                    if hh(*(q+n*o))>4.2 and hh(*(q+n*(o+2.5)))>5: f=q+n*o;hits.append((f[0],f[1],np.arctan2(u[1],u[0]),n[0],n[1]));break
H=np.array(hits);print(len(H),'wall points')
# grow rows: walk points of like facing that stay on a line
used=np.zeros(len(H),bool);rows=[]
from scipy.spatial import cKDTree
T=cKDTree(H[:,:2])
for i in range(len(H)):
    if used[i]: continue
    n=H[i,3:5];grp=[i];st=[i];used[i]=True
    while st:
        k=st.pop()
        for j in T.query_ball_point(H[k,:2],3.2):
            if used[j] or H[j,3:5]@H[k,3:5]<.97: continue
            d=H[j,:2]-H[k,:2]
            if abs(d@H[k,3:5])>.95: continue
            used[j]=True;grp.append(j);st.append(j)
    P=H[grp];nn=P[:,3:5].mean(0);nn/=np.hypot(*nn);tt=np.array([-nn[1],nn[0]]);a=P[:,:2]@tt
    if a.max()-a.min()<14: continue
    o=np.argsort(a);P=P[o];a=a[o];A,B=a[0],a[-1];b=P[:,:2]@nn;k=max(1,round((B-A)/55));Q=[]
    fit=np.polyfit(a,b,min(k,3)) if k>1 else np.polyfit(a,b,1);res=b-np.polyval(fit,a);fit=np.polyfit(a[abs(res)<.8],b[abs(res)<.8],len(fit)-1)
    for t in np.linspace(A-.6,B+.6,k+1): Q.append(tt*t+nn*np.polyval(fit,t))
    # n points from the street to the wall; facing the house, left is to the ... of n
    f=nn;right=np.array([-f[1],f[0]]);Q=np.array(Q)
    if (Q[-1]-Q[0])@right<0: Q=Q[::-1]
    rows.append(Q)
# drop short stubs that lie behind or across a longer row, and doubles
rows.sort(key=lambda Q:-np.hypot(*(Q[-1]-Q[0])));keep=[]
from shapely.geometry import LineString,Polygon
def slab(Q): r=[q for q in Q];d=Q[-1]-Q[0];d/=np.hypot(*d);n=np.array([-d[1],d[0]]);return Polygon([*map(tuple,Q),*[tuple(q+n*8) for q in Q[::-1]]]).buffer(0)
for Q in rows:
    s=slab(Q);hit=sum(s.intersection(k).area for _,k in keep)/s.area
    if hit>.25: continue
    c=Q.mean(0)
    if abs(c[0]-891)<9 and abs(c[1]+1181)<9: continue
    keep.append((Q,s))
R=[]
for n,(Q,s) in enumerate(sorted(keep,key=lambda k:k[0][0][1])):
    L=float(np.hypot(*(Q[-1]-Q[0])));R.append([('Heaton %d' if Q[0][0]>905 or Q[0][1]>-1385 else 'Sandyford %d')%n,9+(n*7)%3,5.6,[[round(float(v),1) for v in q] for q in Q]]);print(n,round(L),R[-1][3][0],R[-1][3][-1])
R=[r for r in R if not(540<r[3][0][0]<580 and -1436<r[3][0][1]<-1388)]+[['Sandyford, Helmsley Road',10,5.6,[[543.2,-1390.8],[598.5,-1458.5]]]]
R+=[['Stratford Grove',9,5.6,[[1058,-1467],[958,-1410]]],['Stratford Grove east',10,5.6,[[1090,-1488],[1064,-1473]]],['Stratford Grove Terrace',10,5.6,[[915,-1423],[929,-1434.5],[938,-1452],[942,-1466]]]]
json.dump(R,open('heaton.json','w'));print(sum(np.hypot(*(np.array(r[3][-1])-r[3][0])) for r in R),'m')
import cv2
A=cv2.imread('/home/claude/lowry/n1.png');h,w=A.shape[:2];W=w//3;k=W/520;pan=A[:,:W].copy()
for r in R:
    P=np.array(r[3],float);q=np.int32((P-[440,-1810])*k);cv2.polylines(pan,[q],False,(0,255,255),2);cv2.circle(pan,tuple(int(v) for v in q[0]),4,(0,0,255),-1)
    d=P[-1]-P[0];d/=np.hypot(*d);n=np.array([-d[1],d[0]]);c=P.mean(0);cv2.line(pan,tuple(int(v) for v in (c-[440,-1810])*k),tuple(int(v) for v in (c+n*7-[440,-1810])*k),(0,255,0),2)
cv2.imwrite('n2.png',cv2.resize(pan,None,fx=1.5,fy=1.5))
