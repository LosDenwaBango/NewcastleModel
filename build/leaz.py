"""Castle Leazes student village, laid out from the university's published site plan, and room for the Keelmen's Hospital."""
import json,numpy as np,cv2
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];H=np.array(C['h'],float).reshape(C['nz'],C['nx'])/10;st=(X1-X0)/(C['nx']-1)
def g(x,z):
    a,b=(x-X0)/st,(z-Z0)/st;i,j=int(a),int(b);u,v=a-i,b-j;return float((H[j,i]*(1-u)+H[j,i+1]*u)*(1-v)+(H[j+1,i]*(1-u)+H[j+1,i+1]*u)*v)
P=lambda px,py:(-1360+(px-784)*.468,-1381+(py-574)*.468)                       # the plan lines up with the map on the paths across the moor
N={k:P(*v) for k,v in dict(A=(395,462),B=(367,492),C=(435,553),D=(515,622),E=(586,685),F=(487,495),G=(447,462),H=(517,520),I=(580,542),J=(556,518),K=(602,572),L=(652,612),M=(622,590),N=(492,410),O=(560,342),P=(524,326),Q=(530,442),R=(634,402),S=(704,462),T=(597,442),U=(644,527),V=(606,494),W=(684,552)).items()}
# storeys: the plans say four to nine; which wing has how many is read by eye from the published views
W=[('AB',4,2),('BC',6,58),('CD',7,58),('DE',8,45),('CF',6,45),('FG',5,58),('FH',7,2),('DI',7,58),('IJ',6,45),('IK',9,2),('EL',7,58),('LM',6,2),('NO',5,58),('OP',4,45),('NQ',5,2),('OR',6,58),('RS',7,45),('RT',6,2),('SU',8,58),('UV',7,45),('UW',9,2)]
hw=6.6;out=[];rings=[]
for n,(k,f,s) in enumerate(W):
    a,b=np.array(N[k[0]]),np.array(N[k[1]]);d=(b-a)/np.hypot(*(b-a));m=np.array([-d[1],d[0]]);w=hw-.05*(n%3);a=a-d*(hw-.3);b=b+d*(hw-.3)
    r=[a-m*w,b-m*w,b+m*w,a+m*w];ar=sum(r[i][0]*r[(i+1)%4][1]-r[(i+1)%4][0]*r[i][1] for i in range(4))
    q=[-525.4,-1425.1,-512.6,-1411.4,-531.4,-1395,-542.8,-1407.4];sg=sum(q[2*i]*q[(2*i+3)%8]-q[(2*i+2)%8]*q[2*i+1] for i in range(4))
    if ar*sg<0: r=r[::-1]
    lo=min(g(*p) for p in r);c=(a+b)/2;hi=g(*c)+f*3.05+1.2+.06*(n%5);i=len(C['b']);area=float(abs(ar)/2)
    C['b'].append([round(lo-.3,1),round(hi,2),0,round(area),[round(float(v),1) for p in r for v in p]]);C['rc'].append(8 if n%2 else 9);C['kd'][str(i)]=s
    rings.append(np.float32(r));out.append([round(float(v),2) for v in(*a,*b)]+[round(hi,2),f,round(w,2)])
for i in(1074,1075): C['b'][i][3]=-1
# ---------- ground: lawns, the loop road and paved courts
G=cv2.imread('site/ground.png');T=cv2.imread('site/ground3.png');kx=G.shape[1]/(X1-X0);kz=G.shape[0]/(Z1-Z0)
q=lambda Q,I=G:np.int32([[(x-X0)*I.shape[1]/(X1-X0)*16,(z-Z0)*I.shape[0]/(Z1-Z0)*16] for x,z in Q])
site=[P(*p) for p in[(222,392),(262,352),(300,385),(360,412),(430,392),(468,330),(520,285),(585,325),(655,345),(715,380),(742,440),(740,500),(717,570),(692,640),(640,722),(600,768),(540,715),(440,612),(330,505)]]
loop=[P(*p) for p in[(205,372),(245,415),(300,440),(345,506),(430,590),(500,662),(560,712),(610,712),(662,672),(702,590),(727,510),(735,440),(700,385),(645,355),(590,348),(528,290),(486,360),(456,408),(400,440),(300,440)]]
def paint(c,polys=(),line=None,w=0,I=G):
    m=np.zeros(I.shape[:2],np.uint8)
    for p in polys: cv2.fillPoly(m,[q(p,I)],255,cv2.LINE_AA,4)
    if line: cv2.polylines(m,[q(line,I)],False,255,int(round(w*kx)),cv2.LINE_AA,4)
    t=(m/255.)[...,None];I[:]=(I*(1-t)+np.array(c,float)*t).round().astype(np.uint8)
paint((0,255,0),[site]);paint((0,0,0),[site],I=T)
paint((0,0,0),[[P(*p) for p in Q] for Q in[[(440,440),(500,452),(545,415),(600,470),(640,560),(700,570),(690,605),(640,590),(605,600),(560,510),(500,480)],[(590,350),(640,380),(610,400),(560,360)]]]);paint((0,0,0),line=[P(473,440),P(474,440)],w=20)
paint((0,0,255),line=loop,w=5)
cv2.imwrite('site/ground.png',G);cv2.imwrite('site/ground3.png',T)
# ---------- trees, people
LP=np.array(loop)
def seg(p):
    m=9e9
    for a,b in zip(LP[:-1],LP[1:]): t=np.clip(np.dot(p-a,b-a)/np.dot(b-a,b-a),0,1);m=min(m,np.hypot(*(p-a-(b-a)*t)))
    return m
def ok(x,z,b,r): return all(cv2.pointPolygonTest(q_,(float(x),float(z)),True)<-b for q_ in rings) and seg(np.array([x,z]))>r
S=np.float32(site);ins=lambda x,z:cv2.pointPolygonTest(S,(float(x),float(z)),False)>0
for key in('trees','trees0'):
    A=C[key];o=[]
    for i in range(0,len(A),4):
        t=A[i:i+4]
        if -1640<t[0]<-1360 and -1540<t[1]<-1270 and not ok(t[0],t[1],2.6,4): continue
        o+=t
    print(key,'cleared',(len(A)-len(o))//4);C[key]=o
new=[(420,505),(440,520),(500,565),(515,550),(590,600),(610,620),(560,460),(530,492),(560,400),(575,420),(650,460),(640,440),(665,400),(690,415),(600,545),(630,558),(668,575),(555,640),(470,525),(540,380),(720,520),(718,545),(700,625),(676,655),(650,695),(520,690),(480,655),(400,580),(320,470),(330,455)]
rng=np.random.default_rng(3);k=0
for p in new:
    x,z=P(*p)
    if ok(x,z,2.2,3.4): h=float(rng.uniform(4.5,8.5));C['trees']+=[round(x,1),round(z,1),round(g(x,z),1),round(h,1)];k+=1
print('trees planted',k)
fk=[]
for p in[(470,470),(520,470),(560,470),(600,480),(625,560),(680,575),(660,590),(570,440),(505,470),(610,520)]:
    for j in range(3):
        x,z=P(p[0]+rng.uniform(-9,9),p[1]+rng.uniform(-9,9))
        if ok(x,z,1.5,3): fk+=[round(x,1),round(g(x,z)+.1,2),round(z,1)]
C['folk']=C['folk']+fk
A=C['parked'];C['parked']=[v for i in range(0,len(A),4) if ok(A[i],A[i+2],3,0) for v in A[i:i+4]]
C['leaz']={'w':out,'hub':P(473,440)}
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
