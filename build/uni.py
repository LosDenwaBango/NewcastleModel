import json,numpy as np,cv2
C=json.load(open('site/city.json'));B=C['b']
def at(x,z,lo,hi):
    r=[]
    for i,b in enumerate(B):
        if b[3]==-1: continue
        q=np.float32(b[4]).reshape(-1,2);c=q.mean(0)
        if abs(c[0]-x)<9 and abs(c[1]-z)<9 and abs(b[0]-lo)<1.6 and abs(b[1]-hi)<1.6: r.append(i)
    assert r,(x,z,lo,hi);return r
import sys
hid=[6696,6719,6373,6379,6278,6279,6324,6184,6286,6287,6288,6330,6331,6260,6285,1542,1544]
want={6696:(56,66),6719:(59,68),6373:(52,73),6278:(49,58),6184:(48,65),6286:(52,56),6330:(53,65),6260:(51,65),6285:(63,69),1544:(73,92)}
for i,(a,b) in want.items(): assert round(B[i][0])==a and round(B[i][1])==b,(i,B[i][:2])
q=np.float32(B[1544][4]).reshape(-1,2);r=cv2.boxPoints(((float(q[:,0].mean()),float(q[:,1].mean())),(24,27),-42)) if 0 else cv2.boxPoints(cv2.minAreaRect(q))
B[1543][4]=[round(float(v),1) for v in r.reshape(-1)];B[1543][0]=46;B[1543][1]=92;C['rc'][1543]=9
for i in hid: B[i][3]=-1
kd={6185:4,6187:4,6186:4,6280:4,6397:63,6157:63,6148:63,6353:42,6327:42,6411:1,6421:1,6432:1,6221:1,6351:1,6223:42,6319:42,6428:47,6243:49,6426:47,6343:50,6431:42}
C['kd'].update({str(i):k for i,k in kd.items()})
for i in (6162,6163): C['rc'][i]=38
# treesx: none through the bridge deck, the new walls or the entrance
R=[[(-424,-1475),(-364,-1476),(-364,-1457),(-424,-1457)],[(-526,-1427),(-510,-1411),(-530,-1393),(-545,-1408)],[(-509,-1474),(-462,-1487),(-453,-1453),(-500,-1438)],[(-651,-1516),(-597,-1483),(-546,-1531),(-573,-1580),(-633,-1542)],[(-1018,-1546),(-1016,-1562),(-1005,-1570),(-988,-1563),(-986,-1546)],[(-762,-1541),(-754,-1555),(-701,-1528),(-720,-1490),(-740,-1499),(-729,-1523)],[(-364,-1450),(-357,-1479),(-322,-1492),(-287,-1485),(-280,-1469),(-343,-1422)]]
for key in('trees','trees0'):
    T=C.get(key)
    if not T or not isinstance(T[0],(int,float)) or len(T)%4: print(key,'left alone',len(T or[]));continue
    k=[t for q in range(0,len(T),4) for t in [T[q:q+4]] if not any(cv2.pointPolygonTest(np.float32(r),(float(t[0]),float(t[1])),True)>-1.5 for r in R)]
    print(key,'cut',len(T)//4-len(k));C[key]=[v for t in k for v in t]
for i in (3814,6667): assert round(B[i][0])==47;B[i][3]=-1
assert len(B)==7475;b0=list(B[6397]);B.append([62.3,72.6,b0[2],270,[-525.4,-1425.1,-512.6,-1411.4,-531.4,-1395,-542.8,-1407.4]]);C['rc'].append(C['rc'][6397]);C['kd']['7475']=63 #span
n=0 #jes
for i in range(6148,len(B)):
    b=B[i]
    if b[3]==-1: continue
    r=np.float32(b[4]).reshape(-1,2);c=r.mean(0);w=min(cv2.minAreaRect(r)[1])
    if c[0]>-60 and c[1]<-1380 and b[1]-b[0]<15 and w<34 and C['kd'].get(str(i)) in (48,49,50,58): C['kd'][str(i)]=[1,2,42,1][i%4];n+=1
print('to brick',n)
P=C['piers'];f=not isinstance(P[0],list);P=[P[i:i+4] for i in range(0,len(P),4)] if f else P;n=len(P);P=[p for p in P if min(abs(p[0]+11)+abs(p[1]+1400),abs(p[0]+2)+abs(p[1]+1386))>3];print('piers cut',n-len(P));C['piers']=[v for p in P for v in p] if f else P #piers
for i in (3572,2989,3285,707,6200,6201,6202,6203,6361,6362,6357,6358): B[i][3]=-1 #resp
for i in (3717,3916): C['kd'][str(i)]=50
for i in (6456,6231,6180): C['kd'][str(i)]=1
assert len(B[543][4])==28;B[543][4]=[-522.6,-1340.2,-528.9,-1339.8]+B[543][4][4:24]+[-540.0,-1302.5,-508.6,-1329.2,-509.4,-1331.6]
for key in('trees','trees0'):
    T=C.get(key)
    if T: C[key]=[v for i in range(0,len(T),4) if not(abs(T[i]+431)<16 and abs(T[i+1]+1183)<16 or (T[i]+371)**2+(T[i+1]+1237)**2<520) for v in T[i:i+4]]
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
