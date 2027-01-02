{// ---------- Byker out to Chillingham Road: the two Metro stations, and the Byker Wall where it faces the bypass
for(const[x,z,ux,uz,y,L]of[[1645,-898.2,.964,-.266,43.05,90],[2192.5,-1677,.887,-.462,36.1,90]]){const nx=-uz,nz=ux,P=(t,o,h)=>v3([x+ux*t+nx*o,z+uz*t+nz*o],y+h);
for(const s of[-1,1]){const a=s*3.45,b=s*7.2,T=-L/2,E=L/2,w=(p,q,lo,hi,c)=>{quad4([p[0],lo,p[2]],[q[0],lo,q[2]],[p[0],hi,p[2]],[q[0],hi,q[2]],c);quad4([q[0],lo,q[2]],[p[0],lo,p[2]],[q[0],hi,q[2]],[p[0],hi,p[2]],c)},f=(o,O,h,c)=>{const q=[P(T,o,h),P(T,O,h),P(E,o,h),P(E,O,h)];s>0?quad4(...q,c):quad4(q[1],q[0],q[3],q[2],c)};
f(a,b,.95,13);f(a+s*.45,a+s*.7,.97,32);w(P(T,a,0),P(E,a,0),y-.6,y+.95,21);w(P(T,b,0),P(E,b,0),y-2,y+1.1,21);w(P(T,a,0),P(T,b,0),y-1,y+.95,21);w(P(E,a,0),P(E,b,0),y-1,y+.95,21);
// shelters in the system's cream and black, with a flat roof, and a rail along the back
for(const t of[-20,18]){const c=(m,o,h)=>P(t+m,a+s*(1.3+o),h);w(c(-7,2,0),c(7,2,0),y+.95,y+3.2,22);for(const m of[-7,7])w(c(m,.3,0),c(m,2,0),y+.95,y+3.2,22);const H=new Kit;H.beam(V(...P(t-7.8,a+s*2.2,3.35)),V(...P(t+7.8,a+s*2.2,3.35)),3.2,.3);for(const g of H.g)put(g,33);near(()=>w(c(-7.02,2.02,0),c(7.02,2.02,0),y+2.7,y+3,32))}
near(()=>{const H=new Kit;for(const h of[1.5,2])H.beam(V(...P(T,b,h)),V(...P(E,b,h)),.07,.07);for(let t=T;t<=E;t+=3)H.beam(V(...P(t,b,.9)),V(...P(t,b,2)),.07,.07);for(const g of H.g)put(g,24)});
crowd&&crowd(...(()=>{const p=P(s*12,a+s*1.7,0);return[p[0],p[2],9,s>0?5:4]})())}}
msign(1663,-919);msign(2205,-1661);
// footbridge at the end of the Chillingham Road platforms, and the path that crosses the two lines west of it
for(const[a,b,h]of[[[2215,-1700],[2226,-1680],43.2]]){const H=new Kit,L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L*1.1,(b[0]-a[0])/L*1.1];H.beam(V(a[0],h,a[1]),V(b[0],h,b[1]),2.3,.5);for(const s of[-1,1])for(const k of[.6,1.3])H.beam(V(a[0]+n[0]*s,h+k,a[1]+n[1]*s),V(b[0]+n[0]*s,h+k,b[1]+n[1]*s),.1,.1);for(const g of H.g)put(g,59);for(const p of[a,b])box6(p[0],gy(...p)-1,p[1],1.2,h-gy(...p)+.9,1.2,4)}
// the Wall: patterned brick and few windows to the road, painted timber balconies to the sun
const hz=(a,b)=>{const s=Math.sin(a*12.9+b*78.2)*43758.5;return s-Math.floor(s)},BR=[1,74,79,2,81,45],TB=[59,16,31,32,77,60];
for(const[g,t,r]of D.wallb){let A=0;const n=r.length/2;for(let i=0;i<n;i++){const j=(i+1)%n;A+=r[i*2]*r[j*2+1]-r[j*2]*r[i*2+1]}const R=Array.from({length:n},(_,i)=>[r[i*2],r[i*2+1]]);if(A<0)R.reverse();// clockwise seen from above, so each front faces out
lid([R],t,9);const fl=Math.max(1,Math.round((t-g)/2.7)),f=(t-g)/fl;
for(let i=0;i<n;i++){const F=front(R[(i+1)%n],R[i]),L=F.L;if(L<.6)continue;const o=F.P(0,1),q=F.P(0,0),south=(o[1]-q[1])>.25,m=Math.max(1,Math.round(L/6));
for(let k=0;k<m;k++){const x0=k*L/m,x1=x0+L/m,h=hz(R[i][0]+k*3.1,R[i][1]),c=BR[h*6|0],c2=BR[(h*6+1+hz(k,h)*3|0)%6],s1=g+f*Math.ceil(fl*(.25+.5*hz(h,3)));F.q(x0,x1,0,g-2,s1,c);if(s1<t)F.q(x0,x1,0,s1,t+.5,c2);else F.q(x0,x1,0,t-.01,t+.5,c2);
for(let j=0;j<fl;j++){const y=g+j*f,z=hz(x0+j*7.7,h);if(south){if(j&&z<.72){const col=TB[(h*6+j)%6|0];F.box(x0+.5,x1-.5,0,1.5,y-.15,y,20);F.box(x0+.5,x1-.5,1.42,1.5,y,y+1,col)}F.q(x0+.9,x1-.9,.04,y+.3,y+2.15,j%2?22:33);near(()=>F.q((x0+x1)/2-.5,(x0+x1)/2+.5,.07,y+.05,y+2.1,TB[(z*6)|0]))}
else if(z<.62&&x1-x0>2.4){const w=.35+.3*hz(z,j);F.q((x0+x1)/2-w-.9,(x0+x1)/2+w-.9,.04,y+1.1,y+2,22);if(z<.3)F.q((x0+x1)/2+.9-w,(x0+x1)/2+.9+w,.04,y+1.1,y+2,22)}}}
F.box(0,L,0,.25,t+.45,t+.65,TB[hz(R[i][0],1)*3|0])}}}
