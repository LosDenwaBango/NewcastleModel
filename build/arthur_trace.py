"""Arthur's Hill from the height survey, run by hand. The map draws every house there as its own small numbered box, which the tracing had shredded. Long terraces go to arthur_rows.json (built by terr.py with Heaton's); estate rows and blocks of flats go to arthur.json (placed by arthur.py)."""
import json,cv2,numpy as np,sknw,math,re,networkx as nx
from skimage.morphology import skeletonize
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
m=json.load(open('/home/claude/city3/meta.json'));s=.4284906
S=np.load('/home/claude/city3/S.npy',mmap_mode='r');G=np.load('/home/claude/city3/G.npy',mmap_mode='r');C=json.load(open('/home/claude/old76/site/city.json'))     # the model as it was before this was added
TZ=unary_union([Polygon([(-2236,-1306),(-1948,-1212),(-1952,-845),(-2236,-845)]),box(-2236,-850,-2098,-718),box(-2100,-850,-1972,-778),box(-2150,-745,-2098,-700),box(-2236,-732,-2130,-610),box(-1996,-768,-1882,-562)])
AREA=Polygon([(-2236,-1306),(-1948,-1212),(-1790,-1180),(-1715,-1252),(-1470,-1095),(-1400,-1010),(-1400,-560),(-1560,-470),(-1900,-520),(-2040,-575),(-2236,-625)])
# ---- the long terraces: Heaton's tracer, pointed here
src=open('heaton.py').read();src=src[src.index('def hh('):src.index('import cv2\nA=cv2')]
src=src.replace("BOX=lambda x,z:HEAT(x,z) or SAND(x,z)","BOX=lambda x,z:TZ.buffer(16).contains(Point(x,z))")
src=re.sub(r"EX=\[.*\]\n","EX=[[(-2236.9+o,-1300),(-2236.9+o+k*680,-620)] for o,k in []]\n",src)
src=re.sub(r"R\+=\[\['Stratford.*\n","",src);src=re.sub(r"R=\[r for r in R if not\(540.*\n","",src)
src=src.replace("('Heaton %d' if Q[0][0]>905 or Q[0][1]>-1385 else 'Sandyford %d')%n,9+(n*7)%3","\"Arthur's Hill %d\"%n,9+(n*7)%3").replace("open('heaton.json','w')","open('/tmp/ar.json','w')").replace("print(n,round(L),R[-1][3][0],R[-1][3][-1])","0")
ns=dict(C=C,m=m,G=G,S=S,s0=s,np=np,json=json,TZ=TZ,Point=Point);exec(src,ns)
R=[r for r in ns['R'] if TZ.buffer(3).contains(Point(*np.mean(r[3],axis=0)))];json.dump(R,open('arthur_rows.json','w'));print('terrace rows',len(R))
# ---- the rest
x0,x1,z0,z1=-2238,-1390,-1310,-460;a=lambda x:int(round(x/s+m['CX']));b=lambda z:int(round(z/s+m['CY']));sl=np.s_[b(z0):b(z1),a(x0):a(x1)]
g=np.nan_to_num(np.array(G[sl]));h=np.nan_to_num(np.array(S[sl]))-g;W=lambda u,v:(x0+u*s,z0+v*s)
N=[LineString(np.array(e[5]).reshape(-1,3)[:,[0,2]]) for e in C['net'] if len(e[5])>5];N=[q for q in N if q.distance(Point(-1750,-850))<560]
road=lambda p:min(q.distance(Point(p)) for q in N)
ol=[(i,Polygon(np.array(q[4]).reshape(-1,2)).buffer(0)) for i,q in enumerate(C['b']) if q[3]!=-1];ol=[(i,p) for i,p in ol if p.area>0 and AREA.buffer(20).intersects(p)]
def row(A,B,w,kind,n=None,side=None,hr=None,tone=0):
    A,B=np.array(A,float),np.array(B,float);d=(B-A)/np.hypot(*(B-A));q=np.array([-d[1],d[0]]);c=(A+B)/2
    if (road(c+q*7)>road(c-q*7)) if side is None else side<0: A,B=B,A;d=-d;q=-q
    F0,F1=A+q*w/2,B+q*w/2;L=np.hypot(*(B-A));mk=np.zeros(h.shape,np.uint8);P=[F0,F1,F1-q*w,F0-q*w];cv2.fillPoly(mk,[np.int32([((p[0]-x0)/s,(p[1]-z0)/s) for p in P])],1);v=h[mk>0]
    if len(v)<60: return None
    ring=cv2.dilate(mk,np.ones((15,15),np.uint8))-cv2.dilate(mk,np.ones((7,7),np.uint8));o=(ring>0)&(h<1);gr=float(np.median(g[o])) if o.any() else float(np.median(g[mk>0]))
    r=hr or float(np.percentile(v,93));e=r-(2.9 if r>7.1 else 2.1 if r>5.6 else 1.5)
    return [round(float(t),1) for t in(*F0,*F1,w)]+[n if n else max(1,round(L/5.6)),round(gr,1),round(gr+e,1),round(gr+r,1),[],kind,tone]
M=((h>4.2)&(h<130)).astype(np.uint8);t_=np.zeros_like(M)
for q in R:
    P=np.array(q[3],float)
    for A,B in zip(P,P[1:]):
        d=(B-A)/np.hypot(*(B-A));n_=np.array([d[1],-d[0]]);cv2.fillPoly(t_,[np.int32([((x-x0)/s,(z-z0)/s) for x,z in(A-d*3-n_*2,B+d*3-n_*2,B+d*3+n_*19,A-d*3+n_*19)])],1)
M[t_>0]=0
zig=np.zeros_like(M);zig[int((-765-z0)/s):int((-690-z0)/s),int((-1893-x0)/s):int((-1768-x0)/s)]=1;Z_=cv2.morphologyEx(M*zig,cv2.MORPH_OPEN,np.ones((6,6),np.uint8))
M=cv2.morphologyEx(M*(1-zig),cv2.MORPH_OPEN,np.ones((9,9),np.uint8))|Z_;k,l,st,_=cv2.connectedComponentsWithStats(M,connectivity=4)
out=[];foot=[];big=[];keep=[]
for i in range(1,k):
    if st[i,4]<160: continue
    full=(l==i).astype(np.uint8);X,Z=W(st[i,0]+st[i,2]/2,st[i,1]+st[i,3]/2)
    if TZ.contains(Point(X,Z)) and st[i,4]<1700 and (cv2.dilate(full,np.ones((9,9),np.uint8))&t_).any(): continue
    ys,xs=np.where(full);ctr_=np.array(W(xs.mean(),ys.mean()))
    if not AREA.contains(Point(*ctr_)) or box(-1530,-775,-1400,-690).contains(Point(*ctr_)) or np.hypot(*(ctr_-[-1424,-655]))<16: continue
    v=h[full>0]
    rough=np.abs(h-cv2.medianBlur(h.astype(np.float32),5))[full>0].mean()
    if np.median(v)<20 and rough>.35: continue                                                   # trees
    # tall slabs first, then whatever is left of the shape
    parts=[]
    T=cv2.morphologyEx(((h>12)&(full>0)).astype(np.uint8),cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
    if T.sum()>250:
        T=cv2.dilate(T,np.ones((5,5),np.uint8))&full;n_,lb=cv2.connectedComponents(T);parts+=[(lb==q,True) for q in range(1,n_)]
        rest=cv2.morphologyEx(full&(1-T),cv2.MORPH_OPEN,np.ones((9,9),np.uint8));n_,lb=cv2.connectedComponents(rest);parts+=[(lb==q,False) for q in range(1,n_) if (lb==q).sum()>250]
    else: parts=[(full>0,False)]
    for mk_,tall in parts:
        mm=mk_.astype(np.uint8);ar=mm.sum()
        if ar<160: continue
        c=max(cv2.findContours(mm,0,2)[0],key=cv2.contourArea);(cx,cy),(rw,rh),t=cv2.minAreaRect(c)
        if rw<rh: rw,rh,t=rh,rw,t+90
        poly=Polygon([W(*p) for p in c[:,0]]).buffer(0);cov=[(i_,p.intersection(poly).area) for i_,p in ol if p.intersects(poly)];cov=[c_ for c_ in cov if c_[1]>4]
        dist=cv2.distanceTransform(mm,cv2.DIST_L2,5);wmax=dist.max()*2*s;ctr=np.array(W(cx,cy));u=np.array([math.cos(math.radians(t)),math.sin(math.radians(t))]);L,w=rw*s+.6,rh*s+.6
        hr=float(np.percentile(h[mk_],90));tone=1+i%3
        if not tall and wmax>14.5 or (tall and cov and max(c_[1] for c_ in cov)>.86*poly.area): keep.append((ctr.round().tolist(),round(wmax,1),round(hr,1),len(cov)));continue
        foot.append([round(float(q),1) for p in cv2.approxPolyDP(c,1.5,True)[:,0] for q in W(*p)])
        if tall or hr>10.6:                                                   # flats
            gr=float(np.percentile(g[mk_],12));ring=(cv2.dilate(mm,np.ones((13,13),np.uint8))-cv2.dilate(mm,np.ones((5,5),np.uint8)))>0;o=ring&(h<1);gr=float(np.median(g[o])) if o.any() else gr
            if ar>.74*rw*rh and rw>1.7*rh: big.append(dict(p=[round(float(q),1) for a_,b_ in((-1,-1),(1,-1),(1,1),(-1,1)) for q in ctr+u*a_*L/2+np.array([-u[1],u[0]])*b_*w/2],g=round(gr,1),t=round(gr+float(np.percentile(h[mk_],60)),1),r=[round(float(q),3) for q in(ctr[0],ctr[1],L,w,math.radians(t))],k=round(gr+float(np.percentile(h[mk_],93)),1)))
            else: big.append(dict(p=[round(float(q),1) for p in cv2.approxPolyDP(c,3.2,True)[:,0] for q in W(*p)],g=round(gr,1),t=round(gr+float(np.median(h[mk_])),1)))
            continue
        if ar>.78*rw*rh and w<13.5:
            r=row(ctr-u*L/2,ctr+u*L/2,w,2 if L<12.5 and hr>6 else 0,2 if L<12.5 else None,hr=hr,tone=tone)
            if r: out.append(r)
            continue
        sk=skeletonize(mm>0);g_=sknw.build_sknw(sk.astype(np.uint16))
        if not g_.number_of_edges(): continue
        wd=min(max(float(np.percentile(dist[sk],70))*2*s+.5,6),10.5)
        best=max(((p_,nx.path_weight(g_,p_,'weight')) for a_,d_ in nx.all_pairs_dijkstra_path(g_) for p_ in d_.values() if len(p_)>1),key=lambda q:q[1])
        used={frozenset(e) for e in zip(best[0],best[0][1:])};paths=[(best[0],False)]+[([a_,b_],True) for a_,b_,e in g_.edges(data=True) if frozenset((a_,b_)) not in used and e['weight']*s>wd/2+7 and a_!=b_]
        for path,twig in paths:
            P=[]
            for a_,b_ in zip(path,path[1:]):
                e=g_[a_][b_]['pts'];o=g_.nodes[a_]['o'];e=e if len(e)==0 or np.hypot(*(e[0]-o))<np.hypot(*(e[-1]-o)) else e[::-1];P+=[o,*e]
            P.append(g_.nodes[path[-1]]['o']);q=[np.array(W(*t2)) for t2 in LineString(np.array(P)[:,::-1]).simplify(5).coords];q=[q[j] for j in range(len(q)) if j in(0,len(q)-1) or np.hypot(*(q[j]-q[j-1]))>=6]
            vote=0
            for A,B in zip(q,q[1:]):
                d=(B-A)/np.hypot(*(B-A));n_=np.array([-d[1],d[0]]);c_=(A+B)/2;vote+=np.sign(road(c_-n_*7)-road(c_+n_*7))*np.hypot(*(B-A))
            for j in range(len(q)-1):
                A,B=q[j],q[j+1];L=np.hypot(*(B-A));d=(B-A)/L;bend=lambda v,w_:math.tan(math.acos(np.clip(v@w_/np.hypot(*v)/np.hypot(*w_),-1,1))/2)*wd/2
                A=A-d*(wd/2-.3 if j==0 else min(wd/2,bend(q[j]-q[j-1],q[j+1]-q[j])+.05));B=B+d*(wd/2-.3 if j==len(q)-2 else min(wd/2,bend(q[j+1]-q[j],q[j+2]-q[j+1])+.05))
                r=row(A,B,wd,0,side=1 if vote>=0 else -1,hr=hr,tone=tone)
                if r: out.append(r)
# Avison Street, finished 2020, newer than the survey: five pairs of Tyneside flats, then five bungalows
gv=lambda x,z:float(g[int((z-z0)/s),int((x-x0)/s)])
for zA,zB,n,e,r in((-747,-782.5,5,5.2,8.2),(-694,-740,5,2.6,5.4)):
    gr=round((gv(-1638,zA)+gv(-1638,zB))/2,1);out.append([-1633.3,zA,-1633.3,zB,9.2 if n==5 and e>4 else 7.2,n,gr,round(gr+e,1),round(gr+r,1),[],0,2]);foot.append([-1643,zB,-1633,zB,-1633,zA,-1643,zA])
json.dump(dict(rows=out,big=big,foot=foot),open('arthur.json','w'),separators=(',',':'));print('rows',len(out),'flats',len(big),'kept',len(keep));print(keep)
im=cv2.applyColorMap((np.clip(h/16,0,1)*255).astype(np.uint8),cv2.COLORMAP_TURBO);im=cv2.resize(im,None,fx=.95,fy=.95);kk=.95/s
for r in out:
    A,B=np.array(r[0:2]),np.array(r[2:4]);d=(B-A)/np.hypot(*(B-A));q=np.array([d[1],-d[0]])*r[4];P=np.int32([((p[0]-x0)*kk,(p[1]-z0)*kk) for p in(A,B,B+q,A+q)]);cv2.polylines(im,[P],True,(255,255,255),1);cv2.line(im,tuple(map(int,P[0])),tuple(map(int,P[1])),(255,0,255),2)
for q in big: cv2.polylines(im,[np.int32((np.array(q['p']).reshape(-1,2)-[x0,z0])*kk)],True,(0,255,255),2)
for r in R: cv2.polylines(im,[np.int32((np.array(r[3])-[x0,z0])*kk)],False,(255,0,255),2)
cv2.imwrite('/tmp/a1.png',im)
