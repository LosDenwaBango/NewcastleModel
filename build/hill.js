{// ---------- Manors Metro: a red-brick forecourt in the hollow, steps down from New Bridge Street, a low wall and the yellow M at the top
const T_=[72.6,-701.5],B_=[67.4,-683.6],y0=35.75,y1=31.55,F=front(T_,B_),L=F.L,n=26;
for(let i=0;i<n;i++){const y=y0-(y0-y1)*(i+1)/n;F.box(L*i/n,L*(i+1)/n,-1.7,1.7,y-2.6,y,i==12||i==13?43:40)}
for(const s of[-1.85,1.85]){const k=(x,d)=>v3(F.P(x,s),y0-(y0-y1)*x/L+d);quad4(k(0,-3),k(L,-3),k(0,1),k(L,1),2);quad4(v3(F.P(0,s-.18),y0+1),v3(F.P(L,s-.18),y1+1),v3(F.P(0,s+.18),y0+1),v3(F.P(L,s+.18),y1+1),40);near(()=>{quad4(k(0,1.6),k(L,1.6),k(0,1.68),k(L,1.68),24);for(let x=.5;x<L;x+=2)quad4(k(x-.04,.9),k(x+.04,.9),k(x-.04,1.65),k(x+.04,1.65),24)})}
const C_=[[47,-683],[66,-682.6],[69.2,-682],[62.4,-657],[47,-655]];for(let i=0;i<9;i++)for(let j=0;j<11;j++){const p=(u,v)=>{const a=47+(1-v)*0,b=69.2-6.8*v;const x=a+(b-a)*u,z=-682.6+27*v;return[x,gy(x,z)+.14,z]};quad4(p(i/9,j/11),p(i/9,(j+1)/11),p((i+1)/9,j/11),p((i+1)/9,(j+1)/11),63)}
const x=76,z=-706.5,y=gy(x,z);box6(x,y-.3,z,.22,4,.22,24);box6(x,y+3.6,z,1.5,1.5,1.5,32);
crowd(56,-668,7,8);crowd(70,-707,3,3);for(const[a,b]of[[50,-660],[50,-676]])D.trees.push(a,b,gy(a,b),4.5)}
