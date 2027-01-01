"""Traces the semis of Rose Street and the estate behind it from the height survey into teams.json, which mill.py places. Run by hand."""
import json,cv2,numpy as np,sknw,math,networkx as nx
from skimage.morphology import skeletonize
from shapely.geometry import LineString,Point,Polygon,box
m=json.load(open('/home/claude/city3/meta.json'));s=.4284906
S=np.load('/home/claude/city3/S.npy',mmap_mode='r');G=np.load('/home/claude/city3/G.npy',mmap_mode='r')
x0,x1,z0,z1=-1300,-820,900,1333;a=lambda x:int(round(x/s+m['CX']));b=lambda z:int(round(z/s+m['CY']));sl=np.s_[b(z0):b(z1),a(x0):a(x1)]
g=np.nan_to_num(np.array(G[sl]));h=np.nan_to_num(np.array(S[sl]))-g
school=Polygon([(-1068,1068),(-975,1005),(-900,1085),(-985,1150)]);area=Polygon([(-1268,1222),(-1290,1262),(-1285,1290),(-1275,1333),(-900,1333),(-905,1215),(-935,1180),(-1000,1000),(-940,938),(-975,925),(-1030,985)])
M=((h>4.2)&(h<11.5)).astype(np.uint8);M=cv2.morphologyEx(M,cv2.MORPH_OPEN,np.ones((9,9),np.uint8))
k,l,st,_=cv2.connectedComponentsWithStats(M,connectivity=4);W=lambda u,v:(x0+u*s,z0+v*s)
C=json.load(open('site/city.json'));N=[LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]]) for e in C['net'] if len(e[5])>5];N=[q for q in N if q.distance(Point(-1100,1150))<350]
road=lambda p:min(q.distance(Point(p)) for q in N)
def row(A,B,w,kind,n=None,side=None,hr=None,tone=0):
    """put the front on the side nearer a road, left to right as you face it"""
    A,B=np.array(A,float),np.array(B,float);d=(B-A)/np.hypot(*(B-A));q=np.array([-d[1],d[0]]);c=(A+B)/2
    if (road(c+q*7)>road(c-q*7)) if side is None else (side<0): A,B=B,A;d=-d;q=-q
    F0,F1=A+q*w/2,B+q*w/2;L=np.hypot(*(B-A));mk=np.zeros(h.shape,np.uint8);P=[F0,F1,F1-q*w,F0-q*w];cv2.fillPoly(mk,[np.int32([((p[0]-x0)/s,(p[1]-z0)/s) for p in P])],1);v=h[mk>0]
    if len(v)<60: return None
    ring=cv2.dilate(mk,np.ones((15,15),np.uint8))-cv2.dilate(mk,np.ones((7,7),np.uint8));gr=float(np.median(g[(ring>0)&(h<1)])) if ((ring>0)&(h<1)).any() else float(np.median(g[mk>0]))
    r=hr or float(np.percentile(v,93));e=r-(2.9 if r>7.1 else 2.1 if r>5.6 else 1.5);return [round(float(t),1) for t in(*F0,*F1,w)]+[n if n else max(1,round(L/5.6)),round(gr,1),round(gr+e,1),round(gr+r,1),[],kind,tone]
out=[];foot=[]
RS=LineString([(-1262,1244),(-1180,1167),(-1062,1052),(-1000,992),(-930,930)])
for i in range(1,k):
    if st[i,4]<160: continue
    mm=(l==i).astype(np.uint8);cs,_=cv2.findContours(mm,0,2);c=max(cs,key=cv2.contourArea);(cx,cy),(rw,rh),t=cv2.minAreaRect(c);X,Z=W(cx,cy)
    if not area.contains(Point(X,Z)) or school.contains(Point(X,Z)): continue
    foot.append([round(float(v),1) for p in cv2.approxPolyDP(c,2,True)[:,0] for v in W(*p)])
    if rw<rh: rw,rh,t=rh,rw,t+90
    u=np.array([math.cos(math.radians(t)),math.sin(math.radians(t))]);ctr=np.array([X,Z]);L,w=rw*s+.6,rh*s+.6
    if abs((X+1260)*.687+(Z-1225)*.727)<16 and X>-1270 and st[i,4]<1100:        # the street's own row: square to the road
        D_=RS.interpolate(RS.project(Point(X,Z))+20),RS.interpolate(RS.project(Point(X,Z))-20);u=np.array([D_[0].x-D_[1].x,D_[0].y-D_[1].y]);u/=np.hypot(*u);ys,xs=np.where(mm);P=np.c_[x0+xs*s,z0+ys*s];q=np.array([-u[1],u[0]]);t_,v_=(P-ctr)@u,(P-ctr)@q
        a0,a1,b0,b1=np.percentile(t_,2)-.5,np.percentile(t_,98)+.5,np.percentile(v_,2)-.5,np.percentile(v_,98)+.5;c_=ctr+u*(a0+a1)/2+q*(b0+b1)/2;r=row(c_-u*(a1-a0)/2,c_+u*(a1-a0)/2,b1-b0,2,2)
        if r: out.append(r)
        continue
    hr=float(np.percentile(h[mm>0],90));tone=1+i%3
    if st[i,4]>.78*rw*rh and w<13.5:
        r=row(ctr-u*L/2,ctr+u*L/2,w,2 if L<16 and hr>6 else 0,2 if L<16 else None,hr=hr,tone=tone)
        if r: out.append(r)
        continue
    sk=skeletonize(mm>0);dist=cv2.distanceTransform(mm,cv2.DIST_L2,5);g_=sknw.build_sknw(sk.astype(np.uint16));wd=min(max(float(np.percentile(dist[sk],70))*2*s+.5,7.5),10)
    best=max(((p_,nx.path_weight(g_,p_,'weight')) for a_,d_ in nx.all_pairs_dijkstra_path(g_) for p_ in d_.values() if len(p_)>1),key=lambda t:t[1],default=None)
    if not best: continue
    P=[]
    for a_,b_ in zip(best[0],best[0][1:]):
        e=g_[a_][b_]['pts'];o=g_.nodes[a_]['o'];e=e if len(e)==0 or np.hypot(*(e[0]-o))<np.hypot(*(e[-1]-o)) else e[::-1];P+=[o,*e]
    P.append(g_.nodes[best[0][-1]]['o']);q=LineString(np.array(P)[:,::-1]).simplify(5);q=[np.array(W(*t_)) for t_ in q.coords]
    k_=[i_ for i_ in range(len(q)) if i_ in(0,len(q)-1) or min(np.hypot(*(q[i_]-q[i_-1])),9)>=6];q=[q[i_] for i_ in k_]
    vote=0
    for A,B in zip(q,q[1:]):
        d=(B-A)/np.hypot(*(B-A));n_=np.array([-d[1],d[0]]);c_=(A+B)/2;vote+=np.sign(road(c_-n_*7)-road(c_+n_*7))*np.hypot(*(B-A))
    for j in range(len(q)-1):
        A,B=q[j],q[j+1];L=np.hypot(*(B-A));d=(B-A)/L
        bend=lambda v,w_:math.tan(math.acos(np.clip(v@w_/np.hypot(*v)/np.hypot(*w_),-1,1))/2)*wd/2
        A=A-d*(wd/2-.3 if j==0 else min(wd/2,bend(q[j]-q[j-1],q[j+1]-q[j])+.05));B=B+d*(wd/2-.3 if j==len(q)-2 else min(wd/2,bend(q[j+1]-q[j],q[j+2]-q[j+1])+.05))
        r=row(A,B,wd,0,side=1 if vote>=0 else -1,hr=hr,tone=tone)
        if r: out.append(r)
# the single-storey runs between them
M2=((h>2.3)&(h<=4.4)).astype(np.uint8);M2[cv2.dilate(M,np.ones((7,7),np.uint8))>0]=0;M2=cv2.morphologyEx(M2,cv2.MORPH_OPEN,np.ones((9,9),np.uint8));k,l,st,_=cv2.connectedComponentsWithStats(M2)
for i in range(1,k):
    if st[i,4]<220: continue
    cs,_=cv2.findContours((l==i).astype(np.uint8),0,2);c=max(cs,key=cv2.contourArea);(cx,cy),(rw,rh),t=cv2.minAreaRect(c);X,Z=W(cx,cy)
    if not area.contains(Point(X,Z)) or school.contains(Point(X,Z)) or st[i,4]<.6*rw*rh: continue
    if rw<rh: rw,rh,t=rh,rw,t+90
    u=np.array([math.cos(math.radians(t)),math.sin(math.radians(t))]);r=row(np.array([X,Z])-u*(rw*s/2+1),np.array([X,Z])+u*(rw*s/2+1),rh*s+1,0,hr=max(3.9,float(np.percentile(h[l==i],92))),tone=1+i%3)
    if r: out.append(r);foot.append([round(float(v),1) for p in c[:,0] for v in W(*p)])
json.dump({'rows':out,'foot':foot},open('teams.json','w'),separators=(',',':'));print('rows',len(out),'semis',sum(r[-2]==2 for r in out),'footprints',len(foot))
im=cv2.applyColorMap((np.clip(h/13,0,1)*255).astype(np.uint8),cv2.COLORMAP_TURBO);im=cv2.resize(im,None,fx=1.7,fy=1.7);kk=1.7/s
for r in out:
    A,B=np.array(r[0:2]),np.array(r[2:4]);d=(B-A)/np.hypot(*(B-A));q=np.array([d[1],-d[0]])*r[4];P=np.int32([((p[0]-x0)*kk,(p[1]-z0)*kk) for p in(A,B,B+q,A+q)]);cv2.polylines(im,[P],True,(255,255,255),2);cv2.line(im,tuple(map(int,P[0])),tuple(map(int,P[1])),(255,0,255),3)
cv2.imwrite('/tmp/a1.png',im)
