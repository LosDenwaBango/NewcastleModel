{// ---------- Manors Metro: a red-brick forecourt in the hollow, steps down from New Bridge Street, a low wall and the yellow M at the top
const T_=[72.6,-701.5],B_=[67.4,-683.6],y0=35.75,y1=31.55,F=front(T_,B_),L=F.L,n=26;
for(let i=0;i<n;i++){const y=y0-(y0-y1)*(i+1)/n;F.box(L*i/n,L*(i+1)/n,-1.7,1.7,y-2.6,y,i==12||i==13?43:40)}
for(const s of[-1.85,1.85]){const k=(x,d)=>v3(F.P(x,s),y0-(y0-y1)*x/L+d);quad4(k(0,-3),k(L,-3),k(0,1),k(L,1),2);quad4(v3(F.P(0,s-.18),y0+1),v3(F.P(L,s-.18),y1+1),v3(F.P(0,s+.18),y0+1),v3(F.P(L,s+.18),y1+1),40);near(()=>{quad4(k(0,1.6),k(L,1.6),k(0,1.68),k(L,1.68),24);for(let x=.5;x<L;x+=2)quad4(k(x-.04,.9),k(x+.04,.9),k(x-.04,1.65),k(x+.04,1.65),24)})}
const C_=[[47,-683],[66,-682.6],[69.2,-682],[62.4,-657],[47,-655]];for(let i=0;i<9;i++)for(let j=0;j<11;j++){const p=(u,v)=>{const a=47+(1-v)*0,b=69.2-6.8*v;const x=a+(b-a)*u,z=-682.6+27*v;return[x,gy(x,z)+.14,z]};quad4(p(i/9,j/11),p(i/9,(j+1)/11),p((i+1)/9,j/11),p((i+1)/9,(j+1)/11),63)}
const x=76,z=-706.5,y=gy(x,z);box6(x,y-.3,z,.22,4,.22,24);box6(x,y+3.6,z,1.5,1.5,1.5,32);
crowd(56,-668,7,8);crowd(70,-707,3,3);for(const[a,b]of[[50,-660],[50,-676]])D.trees.push(a,b,gy(a,b),4.5)
{// the spiral stair in Oxford Street, at the far end of the motorway footbridge
const c=[-121,-729.9],y1=44.92,g=gy(c[0],c[1])-.1,n=46,T_=2.02*6.2832,r0=.55,r1=3.45,p=(a,r,y)=>[c[0]+Math.cos(a)*r,y,c[1]+Math.sin(a)*r];taper(c[0],c[1],.6,.6,g-1,y1+1.1,21,10);
for(let i=0;i<n;i++){const a=-T_*i/n+.18,b=-T_*(i+1)/n+.18,y=y1-(y1-g)*(i+1)/n,h=(y1-g)/n;quad4(p(a,r0,y),p(b,r0,y),p(a,r1,y),p(b,r1,y),43);quad4(p(a,r0,y),p(a,r1,y),p(a,r0,y+h),p(a,r1,y+h),9);quad4(p(a,r0,y-.35),p(b,r0,y-.35),p(a,r1,y-.35),p(b,r1,y-.35),4);if(i>1&&i<n-2){quad4(p(a,r1,y-.4),p(b,r1,y-.4-h),p(a,r1,y+1.25),p(b,r1,y+1.25-h),4);quad4(p(a,r1-.16,y-.4),p(b,r1-.16,y-.4-h),p(a,r1-.16,y+1.25),p(b,r1-.16,y+1.25-h),4);quad4(p(a,r1-.16,y+1.25),p(b,r1-.16,y+1.25-h),p(a,r1,y+1.25),p(b,r1,y+1.25-h),21)}}}

{// the landing of the motorway footbridge on the bank by Manors
const a=30.2,b=40.5,n=-716.4,s=-709,y=35.9,q=[[a,n],[b,n],[b,s],[a,s]],lo=30;lid([q],y,13);for(let i=0;i<4;i++)sheer(q[i],q[(i+1)%4],i==1?y-1.2:lo,y,21);
const wall=(x,z,X,Z)=>{const l=Math.hypot(X-x,Z-z);box6((x+X)/2,y-.05,(z+Z)/2,Math.abs(X-x)+.35,1.05,Math.abs(Z-z)+.35,21);box6((x+X)/2,y+1,(z+Z)/2,Math.abs(X-x)+.5,.16,Math.abs(Z-z)+.5,40)};wall(a+.1,s-.1,b,s-.1);wall(a+.1,s-.1,a+.1,-711.8);wall(a+.1,-715.1,a+.1,n)}
}
