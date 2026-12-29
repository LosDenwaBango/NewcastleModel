"""St James' Boulevard as the dual carriageway it is: two one-way roads of two lanes, a planted median, trees either side."""
import json,numpy as np,cv2,random
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];st=C['st'];nx=C['nx'];H=np.array(C['h'],float).reshape(C['nz'],nx)/10
def mg(x,z):
    a=(x-X0)/st;b=(z-Z0)/st;i=int(a);j=int(b);u=a-i;v=b-j;y=(H[j,i]*(1-u)+H[j,i+1]*u)*(1-v)+(H[j+1,i]*(1-u)+H[j+1,i+1]*u)*v
    for f in C['cuts']:
        a=round((x-f['x'])/f['s']);b=round((z-f['z'])/f['s'])
        if 0<=a<f['nx'] and 0<=b<f['nz'] and f['h'][b*f['nx']+a]>-500: y=f['h'][b*f['nx']+a]/(f.get('q') or 10)
    return y
T=[(-600,-989,-976),(-585,-998,-984.5),(-570,-1008,-994),(-555,-1017,-1003),(-540,-1025.6,-1011.6),(-525,-1032.5,-1018.8),(-510,-1038.3,-1024.6),(-495,-1044,-1031),(-480,-1049,-1037),(-465,-1052.4,-1040.7),(-450,-1055,-1043.2),(-435,-1057.4,-1045.4),(-420,-1060,-1048),(-405,-1062.4,-1050.5),(-390,-1064.7,-1053),(-375,-1066.8,-1055.2),(-360,-1068.5,-1057),(-345,-1070,-1058.4),(-330,-1071.5,-1060),(-315,-1073.1,-1061.4),(-300,-1074.6,-1063),(-285,-1076.3,-1064.7),(-270,-1078,-1066.3),(-240,-1081,-1069.4),(-210,-1084.3,-1072.8),(-180,-1087.4,-1076),(-150,-1090.8,-1079.2),(-120,-1094.2,-1082.7),(-90,-1097.5,-1086.1),(-75,-1099.2,-1087.4),(-45,-1102,-1090),(-30,-1103.9,-1092),(-15,-1106.2,-1094.5),(0,-1109.2,-1097.2),(15,-1112.5,-1100.5),(30,-1115.7,-1103.5),(45,-1118.9,-1107.8),(60,-1122.3,-1113),(75,-1125.5,-1117),(90,-1128.3,-1120.4),(105,-1131.2,-1123.4),(120,-1133.6,-1125.8),(135,-1136.2,-1128.4),(150,-1138.4,-1130.6),(165,-1140.9,-1133)]
T=np.array(T,float);N0=(-975.8,-631.1);S0_=(-1139.3,193.1)
zz=np.arange(-600,165.1,5.);W=np.c_[np.interp(zz,T[:,0],T[:,1]),zz];E=np.c_[np.interp(zz,T[:,0],T[:,2]),zz]
def sm(P):
    for _ in range(3): P[1:-1,0]=(P[:-2,0]+2*P[1:-1,0]+P[2:,0])/4
    return P
W,E=sm(W),sm(E);end=lambda P:np.vstack([[N0],[(P[0]+np.array(N0))/2+[(-1.5 if P is W else 1.5),0]],P,[S0_]])
Wf,Ef=end(W),end(E);at=lambda P,z:(float(np.interp(z,P[:,1],P[:,0])),float(z))
net=C['net'];n0=C['nn'];ids=[256,257,280,290,300,304,381,439,448,1375,1381]
for i,z0 in((257,-631.1),(381,-322.6),(448,-57.5)): assert abs(net[i][5][2]-z0)<.2 and net[i][3]==12.5,(i,net[i])
new=[];nn=[n0]
def node(): nn[0]+=1;return nn[0]-1
def edge(a,b,one,w,k,Q): return [a,b,one,w,k,[v for x,z in Q for v in(round(float(x),1),round(mg(x,z),2),round(float(z),1))]]
# junctions down each side: (z, node)
nW={-631.1:308,193.1:614,-328:448};nE={-631.1:308,193.1:614,-331:444}
nW[-471]=node();nW[-369]=node();nW[-57.5]=node();nE[-463]=node();nE[-57.5]=node()
nW[-463]=node()
def chain(P,J,north):
    o=[];z=sorted(J)
    for a,b in zip(z,z[1:]):
        Q=[at(P,a) if a>-631 else N0]+[tuple(p) for p in P if a+2<p[1]<b-2]+[at(P,b) if b<193 else S0_]
        o.append(edge(J[b],J[a],1,7.3,3,Q[::-1]) if north else edge(J[a],J[b],1,7.3,3,Q))
    return o
new+=chain(Wf,nW,True)+chain(Ef,nE,False)
def end_(i,old,nd,xz):
    e=net[i];p=[e[5][k:k+3] for k in range(0,len(e[5]),3)];y=mg(*xz)
    k=0 if e[0]==old else -1;assert old in e[:2],(i,old,e[:2])
    e[0 if k==0 else 1]=nd;q=[round(xz[0],1),round(y,2),round(xz[1],1)]
    d=lambda r:np.hypot(r[0]-xz[0],r[2]-xz[1])
    while len(p)>2 and (d(p[k])<1.5 or d(p[1 if k==0 else -2])<d(p[k])): p.pop(k)
    p=[q]+p[1:] if k==0 and len(p)>1 and d(p[0])<9 else p[:-1]+[q] if k==-1 and d(p[-1])<9 else ([q]+p if k==0 else p+[q]);e[5]=[v for r in p for v in r]
end_(375,448,448,at(Wf,-328));end_(378,444,444,at(Ef,-331))
end_(2032,1279,nW[-471],at(Wf,-471));end_(2003,1273,nW[-369],at(Wf,-369));end_(1873,360,nE[-463],at(Ef,-463))
end_(445,525,nW[-57.5],at(Wf,-57.5));end_(447,525,nE[-57.5],at(Ef,-57.5))
net[377]=edge(444,448,0,7.7,3,[at(Ef,-331),at(Wf,-328)])
new.append(edge(nW[-57.5],nE[-57.5],0,7.7,3,[at(Wf,-57.5),at(Ef,-57.5)]));new.append(edge(nW[-463],nE[-463],0,6,3,[at(Wf,-463),at(Ef,-463)]))
gone=[257,280,290,300,304,381,439,448,1375,1381]
for i,e in zip(gone,new): net[i]=e
net+=new[len(gone):];assert len(new)>=len(gone);C['nn']=nn[0]
assert not set(C['bo'])&set(gone)
U={n for e in net for n in e[:2]};assert max(U)<C['nn']
GAP=[-463,-329.5,-57.5]
C['boul']={'w':[round(float(v),1) for v in Wf[2:-1].ravel()],'e':[round(float(v),1) for v in Ef[2:-1].ravel()],'gap':GAP}
# clear the carriageways, plant the verges
Wd=np.array([at(Wf,z) for z in np.arange(-631,193,1.)]);Ed=np.array([at(Ef,z) for z in np.arange(-631,193,1.)])
def dist(x,z): return min(np.hypot(Wd[:,0]-x,Wd[:,1]-z).min(),np.hypot(Ed[:,0]-x,Ed[:,1]-z).min())
near=lambda x,z:-1165<x<-950 and -650<z<215
for key,n,ix,iz,r in(('trees',4,0,1,6.2),('trees0',4,0,1,6.2),('parked',4,0,2,6.5),('folk',3,0,2,4.6)):
    A=C[key];k=[A[i:i+n] for i in range(0,len(A),n)];q=[t for t in k if not(near(t[ix],t[iz]) and dist(t[ix],t[iz])<r)];print(key,'cleared',len(k)-len(q));C[key]=[v for t in q for v in t]
bl=[np.float32(b[4]).reshape(-1,1,2) for b in C['b'] if b[3]!=-1 and near(b[4][0],b[4][1])]
side=[np.array(e[5]).reshape(-1,3)[:,[0,2]] for e in net if near(e[5][0],e[5][2])]
dens=np.vstack([np.c_[np.interp(np.linspace(0,1,40),np.linspace(0,1,len(s)),s[:,0]),np.interp(np.linspace(0,1,40),np.linspace(0,1,len(s)),s[:,1])] for s in side])
random.seed(4);have=[(t[0],t[1]) for t in (C['trees'][i:i+4] for i in range(0,len(C['trees']),4)) if near(t[0],t[1])];add=[]
def tree(x,z,h,m=6.4):
    if any(abs(z-g)<13 for g in GAP) or np.hypot(dens[:,0]-x,dens[:,1]-z).min()<m or any(np.hypot(a-x,b-z)<6 for a,b in have) or any(cv2.pointPolygonTest(b,(float(x),float(z)),True)>-2.4 for b in bl): return
    have.append((x,z));add.append([round(x,1),round(z,1),round(mg(x,z),1),round(h,1)])
for z in np.arange(-560,170,8.5):
    for P,s in((Wf,-1),(Ef,1)):
        x=at(P,z)[0]
        if -285<z<-85 or random.random()<.62: tree(x+s*(7.4+random.random()*.5),z+random.random()*1.4,6+random.random()*2.2)
    a,b=at(Wf,z)[0],at(Ef,z)[0]
    if b-a>11 and (z<-500 or -285<z<-85) and round(z/8.5)%2==0: tree((a+b)/2,z,5.4+random.random(),5.2)
C['trees']+=[v for t in add for v in t];print('trees planted',len(add))
C['boul']['x']=[]
for g,s in((-329.5,1),(-329.5,-1),(-57.5,1),(-57.5,-1)):
    for P in(Wf,Ef):
        z=g+s*8.5;x,_=at(P,z);d=np.array(at(P,z+2))-np.array(at(P,z-2));d/=np.hypot(*d);C['boul']['x']+=[round(x,1),round(z,1),round(float(d[0]),3),round(float(d[1]),3),1 if P is Wf else -1,s]
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
# repaint: old road off, two carriageways and the streets that meet them on
g=cv2.imread('site/ground.png').astype(np.float32);kx=g.shape[1]/(X1-X0);kz=g.shape[0]/(Z1-Z0);Q=lambda L:np.int32([[(x-X0)*kx*16,(z-Z0)*kz*16] for x,z in L])
def line(L,w,flag=cv2.LINE_AA): m=np.zeros(g.shape[:2],np.uint8);cv2.polylines(m,[Q(L)],False,255,max(1,round(w*kx)),flag,4);return m
z1=np.maximum(line(W[2:],20),line(E[2:],20));z1=(cv2.GaussianBlur(z1,(0,0),1)/255.)
road=np.maximum(line(Wf,7.9),line(Ef,7.9))
for e in net:
    p=np.array(e[5]).reshape(-1,3)[:,[0,2]]
    if near(*p[0]) or near(*p[-1]): road=np.maximum(road,line(p,e[3]+.4))
road=cv2.GaussianBlur(road,(0,0),.8).astype(np.float32)
g[...,2]=g[...,2]*(1-z1)+road*z1;g[...,2]=np.maximum(g[...,2],np.maximum(line(Wf,7.9),line(Ef,7.9)))
a=(road/255.)*np.maximum(z1,0);g[...,1]*=(1-a);g[...,0]*=(1-a)
cv2.imwrite('site/ground.png',g.round().clip(0,255).astype(np.uint8))
