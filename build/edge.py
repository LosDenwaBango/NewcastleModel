"""Things that belong to the edge of the sheet: smooth ribbons and lines on the north road, and nothing left half over the cut."""
import json,numpy as np
C=json.load(open('site/city.json'));X0,Z0,X1,Z1=C['ext'];M=10
P=next(c for c in C['cuts'] if c['n']=='gnr');h=np.array(P['h'],float).reshape(P['nz'],P['nx'])/10
def g(x,z):
    a=min(P['nx']-1.001,max(0,(x-P['x'])/P['s']));b=min(P['nz']-1.001,max(0,(z-P['z'])/P['s']));i,j=int(a),int(b);u,v=a-i,b-j
    return float((h[j,i]*(1-u)+h[j,i+1]*u)*(1-v)+(h[j+1,i]*(1-u)+h[j+1,i+1]*u)*v)
inn=lambda x,z:P['x']+7<x<P['x']+P['nx']-8 and z<-1505
for l in C['lanes']:                                     # painted ribbons sit on the new ground
    p=l[2]
    for i in range(0,len(p),4):
        if p[i+3]==0 and inn(p[i],p[i+2]) and abs(g(p[i],p[i+2])-p[i+1])<2: p[i+1]=round(g(p[i],p[i+2])+.12,2)
for i,offs in((2048,((0,0),(-3.9,1),(3.9,1))),(2049,((0,0),(-3.9,1),(3.9,1))),(2051,((-2.6,1),(2.6,1))),(2060,((-2.6,1),(2.6,1)))):
    p=np.array(C['net'][i][5]).reshape(-1,3)[:,[0,2]];d=np.gradient(p,axis=0);n=np.c_[-d[:,1],d[:,0]]/np.maximum(1e-6,np.hypot(*d.T))[:,None]
    for o,solid in offs:
        run=[]
        for (x,z),m in zip(p,n):
            x,z=x+m[0]*o,z+m[1]*o
            if inn(x,z) and z<(-1530 if i==2051 else -1505): run+=[round(x,2),round(g(x,z)+.24,2),round(z,2)]
            elif len(run)>3: C['mw'].append([solid,.16,run]);run=[]
            else: run=[]
        if len(run)>3: C['mw'].append([solid,.16,run])
import cv2                                               # tarmac where the roads really run, not grass
G=cv2.imread('site/ground.png');kx=G.shape[1]/(X1-X0);kz=G.shape[0]/(Z1-Z0);m=np.zeros(G.shape[:2],np.uint8);q=lambda Q:np.int32([[(x-X0)*kx*16,(z-Z0)*kz*16] for x,z in Q])
W=np.array(C['gnr']['w']).reshape(-1,4);E=np.array(C['gnr']['m']).reshape(-1,4);W=W[W[:,1]<-1524];E=E[E[:,1]>-1622]
cv2.fillPoly(m,[q([(a+.4,b) for a,b in W[:,:2]]+[(a+.6,b) for a,b in E[::-1,:2]])],255,cv2.LINE_AA,4)
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9)))
for i,w in((2048,9.6),(2049,9.6),(2060,6.6)):
    p=np.array(C['net'][i][5]).reshape(-1,3);p=p[p[:,2]<-1500];cv2.polylines(m,[q(p[:,[0,2]])],False,255,int(round(w*kx)),cv2.LINE_AA,4)
t=(m/255.)[...,None];cv2.imwrite('site/ground.png',(G*(1-t)+np.array([0,0,255.])*t).round().astype(np.uint8))
def far(x,z): return min(x-X0,X1-x,z-Z0,Z1-z)-M          # metres inside the cut
for key,n,ix,iz,r in(('trees',4,0,1,lambda t:t[3]*.5+.6),('trees0',4,0,1,lambda t:t[3]*.5+.6),('parked',4,0,2,lambda t:2.6),('folk',3,0,2,lambda t:.8)):
    A=C[key];o=[];c=0
    for i in range(0,len(A),n):
        t=A[i:i+n]
        if far(t[ix],t[iz])<r(t): c+=1
        else: o+=t
    C[key]=o;print(key,'taken off the cut',c)
json.dump(C,open('site/city.json','w'),separators=(',',':'),ensure_ascii=False)
