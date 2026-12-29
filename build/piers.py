import json,math,numpy as np
C=json.load(open('site/city.json'));pts=np.array([(q[i]+(q[i+3]-q[i])*t,q[i+1]+(q[i+4]-q[i+1])*t,q[i+2]+(q[i+5]-q[i+2])*t,e[3]/2,e[2]) for e in C['net'] for q in [e[5]] for i in range(0,len(q)-5,3) for t in np.arange(0,1,.12)])
bad=[]
def rect(n,cx,cz,rot,w,d,top):
    dx,dz=pts[:,0]-cx,pts[:,2]-cz;c,s=math.cos(rot),math.sin(rot);u=dx*c-dz*s;v=dx*s+dz*c      # inverse of three's rotation.y
    k=(abs(u)<w/2+1.1)&(abs(v)<d/2+1.1)&(pts[:,1]<top-2)
    if k.any(): bad.append((n,round(cx),round(cz),pts[k][:3].round(1).tolist()))
at=lambda a,b:((a*1.2603-1262.5)*.42849,(b*1.2603-1315)*.42849)
def frame(a,b): return (a[0]+b[0])/2,(a[1]+b[1])/2,-math.atan2(b[1]-a[1],b[0]-a[0]),math.hypot(b[0]-a[0],b[1]-a[1])
def on(n,f,u,v,w,d,top): x,z,r,_=f;rect(n,x+u*math.cos(r)+v*math.sin(r),z-u*math.sin(r)+v*math.cos(r),r,w,d,top)
h=frame(at(478,935),at(905,1535))
for k in range(-2,3): on('high %d'%k,h,-3+k*41.5,0,6,16,26)
for s in(-1,1):
    u=-3+s*(3*41.5+11)
    while abs(u)<h[3]/2-(40 if s<0 else 0): 0 and on('high small',h,u,0,2,11,32);u+=s*11
t=frame(at(850,770),at(1165,1335));t=(-.6,0,-math.atan2(1,.5864),0)
for s in(-1,1):
    for z in(-13.4,0,13.4): on('tyne tower',t,s*91,z,14,8,24)
    u=s*98+s*14
    while abs(u)<232:
        for z in(-6.5,6.5): 0 and on('tyne approach',t,u,z,2.2,2.2,23)
        u+=s*22
B=C['br'];r=frame(B['redheugh']['a'],B['redheugh']['b'])
for u in list(range(-250,int(r[3]/2-20))):
    if u in(21,181) or 0*((u+250)%62==0 and(u<-30 or u>240)): on('redheugh',r,u,0,6 if u in(21,181) else 3,9 if u in(21,181) else 7,33)
k=frame(B['edward']['a'],B['edward']['b'])
for u in(-65,33,135): on('edward',k,u,0,9,24,30)
on('edward ab',k,-k[3]/2+6,0,12,18,30);q=frame(B['metro']['a'],B['metro']['b'])
for u in(-146,-118,-90,-60,106,136,160): on('metro',q,u,0,4,9,24)
p=C['piers']
for i in range(0,len(p),4): w=3 if p[i+3]-p[i+2]>14 else 1.5;rect('pier',p[i],p[i+1],0,w-.8,w-.8,p[i+3])
p=C['legs']
for i in range(0,len(p),4): rect('leg',p[i],p[i+1],0,.5,.5,p[i+3])
for b in bad: print(b)
print(len(bad),'conflicts of piers with road centre lines')
