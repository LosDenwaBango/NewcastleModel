{// ---------- Gateshead Civic Centre, D W Robson, 1978-87: four tiled squares round courtyards, tied to a taller middle one; brick in long bands under deep eaves, and a clock in a small white gable over each door
const c=[161.5,954],U=[.93124,-.3644],W=[.3644,.93124],P=(u,v)=>[c[0]+U[0]*u+W[0]*v,c[1]+U[1]*u+W[1]*v],p3=(u,v,y)=>v3(P(u,v),y),B=1,TL=6,E=70.3,R=73.1,lo=56.5;
// one wall, seen from outside, left to right: three bands of brick, three of glass
const wall=(a,b,g,e=E,n=3)=>{const F=front(a,b),L=F.L,f=(e-.35-g)/n;F.q(0,L,0,lo,e,B);for(let k=0;k<n;k++){const y=g+k*f+f*.42,h=f*.5;F.q(.5,L-.5,.06,y,y+h,22);F.box(.3,L-.3,0,.16,y-.14,y,45);near(()=>{const m=Math.max(1,Math.round((L-1)/1.55));for(let i=0;i<=m;i++){const x=.5+(L-1)*i/m;F.q(x-.05,x+.05,.1,y,y+h,i%3?33:45)}F.q(.5,L-.5,.1,y+h*.66,y+h*.66+.06,33)})}F.box(-.05,L+.05,0,.5,e-.34,e,24);return F};
const quad=(a,b,d,e)=>quad4(a,b,e,d,TL);
// a hipped ring of roof round a court: u0..u1, v0..v1 outside, c0..c1, d0..d1 the court
for(const[u0,u1,v0,v1,c0,c1,d0,d1,G]of[[-57,-10.6,-57.5,-12.5,-41.5,-28.5,-41,-30,[62.5,62.2]],[7,53,-57.5,-12.5,23.5,35.5,-41.5,-29.5,[62.6,61.6]],[-57,-10.6,7.5,53.5,-41,-28.5,23.5,35,[60.6,62.8]],[7,53,7.5,53.5,23.5,36,23.5,36.5,[60.6,62.7]]]){
const g=u=>v=>v<0?G[0]:G[1],gn=v0<0?62.5:59.4,gs=v0<0?59.6:62.8,gm=(gn+gs)/2;
wall(P(u1,v0),P(u0,v0),gn);wall(P(u0,v1),P(u1,v1),gs);wall(P(u0,v0),P(u0,v1),gm);wall(P(u1,v1),P(u1,v0),gm);
wall(P(c0,d0),P(c1,d0),gm);wall(P(c1,d1),P(c0,d1),gm);wall(P(c1,d0),P(c1,d1),gm);wall(P(c0,d1),P(c0,d0),gm);lid([[P(c0,d0),P(c1,d0),P(c1,d1),P(c0,d1)]],gm-.1,12);
const o=1.1,i=.6,q=(a,b,d,e)=>(a+b)/2,O=[[u0-o,v0-o],[u1+o,v0-o],[u1+o,v1+o],[u0-o,v1+o]],M=[[(u0+c0)/2,(v0+d0)/2],[(u1+c1)/2,(v0+d0)/2],[(u1+c1)/2,(v1+d1)/2],[(u0+c0)/2,(v1+d1)/2]],I=[[c0+i,d0+i],[c1-i,d0+i],[c1-i,d1-i],[c0+i,d1-i]];
for(let k=0;k<4;k++){const n=(k+1)%4,a=p3(...O[k],E),b=p3(...O[n],E),d=p3(...M[n],R),e=p3(...M[k],R),x=p3(...I[k],E),y=p3(...I[n],E);quad4(b,a,d,e,TL);quad4(x,y,e,d,TL)}
// ribs along the hips and ridge
near(()=>{const H=new Kit;for(let k=0;k<4;k++){const n=(k+1)%4,a=p3(...O[k],E+.05),m=p3(...M[k],R+.06),m2=p3(...M[n],R+.06);H.beam(V(...a),V(...m),.3,.16);H.beam(V(...m),V(...m2),.3,.16)}for(const h of H.g)put(h,42)})}
// solar panels on the slopes that face the sun
near(()=>{for(const[u0,u1,v1]of[[-50,-18,53.5],[14,46,53.5],[-38,-16,-12.5]]){const t=(a,f)=>p3(a,v1+1.1-9.2*f,E+(R-E)*f+.12);for(let a=u0;a<u1-2;a+=3.1)quad4(t(a,.22),t(a+2.9,.22),t(a,.7),t(a+2.9,.7),60)}});
// the middle: higher, its ridge a square round a sunk roof with a glass pyramid over the chamber
{const u0=-32,u1=28,v0=-30,v1=26,e=70.9,r=77.4,M=[[-16,-15],[11,-15],[11,11],[-16,11]],O=[[u0-1,v0-1],[u1+1,v0-1],[u1+1,v1+1],[u0-1,v1+1]],I=[[-9,-8.5],[5,-8.5],[5,4.5],[-9,4.5]];
wall(P(u1,v0),P(u0,v0),62.2,e);wall(P(u0,v1),P(u1,v1),62.6,e);wall(P(u0,v0),P(u0,v1),59.5,e,4);wall(P(u1,v1),P(u1,v0),59.5,e,4);
for(let k=0;k<4;k++){const n=(k+1)%4;quad4(p3(...O[n],e),p3(...O[k],e),p3(...M[n],r),p3(...M[k],r),TL);quad4(p3(...I[k],75.2),p3(...I[n],75.2),p3(...M[k],r),p3(...M[n],r),TL);sheer(P(...I[k]),P(...I[n]),73,75.2,B)}
lid([I.map(q=>P(...q))],74.4,9);{const q=[[-5,-5],[1,-5],[1,1],[-5,1]],t=p3(-2,-2,77.9);for(let k=0;k<4;k++)raw([...p3(...q[(k+1)%4],74.9),...p3(...q[k],74.9),...t],59);for(let k=0;k<4;k++)sheer(P(...q[(k+1)%4]),P(...q[k]),74.3,74.9,33)}
// the long rooflights
for(const[a,b]of[[-25.5,-21.5],[16.5,20.5]]){const h=a<0?u=>e+(r-e)*(u-u0+1)/(M[0][0]-u0+1):u=>e+(r-e)*(u1+1-u)/(u1+1-M[1][0]);quad4(p3(a,6,h(a)+.25),p3(b,6,h(b)+.25),p3(a,-9,h(a)+.25),p3(b,-9,h(b)+.25),23)}
// each door: three storeys of glass with tiled hoods between, and the white gable with its clock
for(const[a,b,g]of[[P(7,v0),P(-10.6,v0),62.2],[P(-10.6,v1),P(7,v1),62.7]]){const F=front(a,b),L=F.L,m=L/2,f=2.65;F.q(0,L,.08,g,e-.3,B);
for(let k=0;k<3;k++){const y=g+k*f;F.q(.2,L-.2,.12,y+(k?.75:.05),y+f-.35,22);near(()=>{for(let x=.2;x<=L-.1;x+=(L-.4)/12)F.q(x-.05,x+.05,.16,y+(k?.75:.05),y+f-.35,33)});if(k<2){const q=(x,o,h)=>v3(F.P(x,o),h);quad4(q(0,2.1,y+f-.25),q(L,2.1,y+f-.25),q(0,.1,y+f+.65),q(L,.1,y+f+.65),TL);F.box(0,L,1.95,2.15,y+f-.45,y+f-.23,45)}}
F.q(m-1.6,m+1.6,.2,g,g+2.3,24);near(()=>{F.q(m-1.5,m-.05,.24,g+.05,g+2.2,23);F.q(m+.05,m+1.5,.24,g+.05,g+2.2,23)});
{const y=e+.5,w=3.3,h=1.75,q=(x,o,z)=>v3(F.P(x,o),z);raw([...q(m-w,-.6,y),...q(m+w,-.6,y),...q(m,-.6,y+h)],33);quad4(q(m-w-.3,-.3,y-.1),q(m,-.3,y+h+.15),q(m-w-.3,-5.5,y-.1),q(m,-7,y+h+.15),TL);quad4(q(m,-.3,y+h+.15),q(m+w+.3,-.3,y-.1),q(m,-7,y+h+.15),q(m+w+.3,-5.5,y-.1),TL);F.box(m-w-.3,m+w+.3,-.65,-.2,y-.25,y,33);
near(()=>{const n=14,cy=y+.68,r=.56,C=(k,R)=>q(m+Math.cos(k*Math.PI*2/n)*R,-.5,cy+Math.sin(k*Math.PI*2/n)*R),C2=(k,R)=>q(m+Math.cos(k*Math.PI*2/n)*R,-.45,cy+Math.sin(k*Math.PI*2/n)*R);for(let k=0;k<n;k++){raw([...q(m,-.5,cy),...C(k,r+.1),...C(k+1,r+.1)],24);raw([...q(m,-.45,cy),...C2(k,r),...C2(k+1,r)],33)}F.q(m-.05,m+.05,-.4,cy,cy+.42,24);F.q(m-.02,m+.3,-.4,cy-.04,cy+.05,24)})}}}
// the two paved courts: pale slabs crossed by lines of red brick, and the paths that lead to them
const pave=(a,b,dy=.12)=>{for(let i=0;i<a.length-1;i++){const n=4;for(let k=0;k<n;k++){const t=(q,f)=>[q[0][0]+(q[1][0]-q[0][0])*f,q[0][1]+(q[1][1]-q[0][1])*f],L=[a[i],a[i+1]],M=[b[i],b[i+1]],A=P(...t(L,k/n)),B_=P(...t(M,k/n)),C_=P(...t(L,(k+1)/n)),D_=P(...t(M,(k+1)/n)),y=q=>gy(...q)+dy;quad4(v3(A,y(A)),v3(C_,y(C_)),v3(B_,y(B_)),v3(D_,y(D_)),13)}}};
const line=(a,b,w,s=42,dy=.2)=>{const A=P(...a),B_=P(...b),l=Math.hypot(B_[0]-A[0],B_[1]-A[1]),n=Math.ceil(l/5),d=[(B_[0]-A[0])/l,(B_[1]-A[1])/l],o=[-d[1]*w/2,d[0]*w/2],q=k=>[A[0]+(B_[0]-A[0])*k/n,A[1]+(B_[1]-A[1])*k/n];for(let k=0;k<n;k++){const a=q(k),b=q(k+1),ya=gy(...a)+dy,yb=gy(...b)+dy;quad4([a[0]+o[0],ya,a[1]+o[1]],[b[0]+o[0],yb,b[1]+o[1]],[a[0]-o[0],ya,a[1]-o[1]],[b[0]-o[0],yb,b[1]-o[1]],s)}};
pave([[-10.4,-30],[-10.4,-58],[-15,-74],[-11,-92]],[[6.8,-30],[6.8,-58],[8,-74],[-1,-92]]);pave([[6.8,26],[6.8,54],[9,66],[9,76]],[[-10.4,26],[-10.4,54],[-13,66],[-13,76]]);
near(()=>{for(const v of[-36,-43,-50,-57,-64])line([-10,v],[6.5,v],.5);for(const u of[-7,-1.8,3.4])line([u,-31],[u,-66],.5);for(const v of[32,39,46,53,60])line([-10,v],[6.5,v],.5);for(const u of[-7,-1.8,3.4])line([u,27],[u,64],.5)});
// paths round the outside, and the diagonal one up from High West Street
for(const q of[[[-62,-63],[-62,60]],[[58,-63],[58,58]],[[-62,-63],[-14,-63]],[[8,-63],[58,-63]],[[-62,59],[-13,62]],[[-6,-90],[-40,-104]],[[-4,-90],[30,-106]],[[58,-20],[74,-30]]])line(q[0],q[1],2.2,13,.14);
// planting either side of the court, benches, flagpole
for(const[a,b,d,e]of[[-10.2,-7.6,-56,-46],[4,6.6,-56,-46],[-10.2,-7.6,40,52],[4,6.6,40,52]]){const q=[P(a,d),P(b,d),P(b,e),P(a,e)],y=Math.max(...q.map(t=>gy(...t)))+.55;lid([q],y,12);for(let k=0;k<4;k++)sheer(q[(k+1)%4],q[k],y-1.3,y,42)}
near(()=>{const f=P(11.5,-66),y=gy(...f);taper(f[0],f[1],.11,.06,y-.3,y+9.5,33,6);const F=front([f[0],f[1]],[f[0]+2,f[1]+.5]);F.q(0,2,0,y+8,y+9.3,31);F.q(2,0,0,y+8,y+9.3,31);for(const[u,v]of[[-3,-40],[-3,-52],[-2,38],[-2,48]]){const p=P(u,v);box6(p[0],gy(...p)+.45,p[1],1.9,.16,.6,20);box6(p[0],gy(...p)+.2,p[1],1.5,.4,.4,46)}});
// the turning circle in front of the south door, with the tree on its island
{const q=P(-2,90),n=22,y=gy(...q)+.28,r=[];for(let k=0;k<n;k++){const t=-k/n*Math.PI*2;r.push(P(-2+Math.cos(t)*6.5,92+Math.sin(t)*13.5))}lid([r],y,12);for(let k=0;k<n;k++){const a=r[k],b=r[(k+1)%n];sheer(a,b,y-.8,y,46);sheer(b,a,y-.8,y,46)}}
}
