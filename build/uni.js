// ---------- Newcastle University north of Claremont Road and across the Great North Road
{const area=r=>r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-q[0]*p[1]},0),turn=r=>{const c=cw(r);return c};
// a whole building from its outline: rows of sashes, arches or shops below, a cornice, and a slate roof drawn in to the middle
const house=(r0,top,o={})=>{const r=turn(r0),s=o.s??0,t=o.t??40,g0=Math.min(...r.map(p=>gy(...p))),n=o.n??3,c0=mid(r);r.forEach((a,i)=>{const b=r[(i+1)%r.length],F=front(a,b),L=F.L,g=F.g,H=top-g,gh=o.gh??4.4,fl=(H-gh-.9)/(n-1);F.q(0,L,0,g0-1.5,top,s);F.q(0,L,.06,g0-1.4,g+.6,21);
const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],shop=o.shop&&o.shop(m,F);if(L>2.4){const c=Math.max(1,Math.round(L/(o.pitch??3)));if(shop)shopf(F,.3,L-.3,.05,[24,16,31,22][i%4],{hang:0});
for(let k=0;k<c;k++){const x=L*(k+.5)/c,w=Math.min(1.25,L/c-.9),d=k==(c>>1)&&!shop&&L>7;if(!shop){if(o.arch){arch(F,x,g+(d?0:1),w+.8,gh-2.6-(d?-1:0),.05,t);arch(F,x,g+(d?0:1.1),w+.4,gh-2.7-(d?-1:0),.09,d?24:22);if(!d)near(()=>{F.q(x-.05,x+.05,.13,g+1.1,g+gh-.7,33);F.q(x-w/2-.2,x+w/2+.2,.13,g+2.2,g+2.3,33)})}else if(d)F.q(x-.65,x+.65,.06,g,g+2.7,24);else sash(F,x,g+1,w,2,0,o.fr??33)}
for(let j=0;j<n-1;j++){const y=g+gh+.6+j*fl,h=Math.min(2.3,fl-1.3);if(o.round&&j==n-2){arch(F,x,y,w+.35,h-w/2+.1,.05,t);arch(F,x,y+.05,w,h-w/2,.09,22);near(()=>F.q(x-.05,x+.05,.13,y,y+h,33))}else sash(F,x,y,w,h,0,o.fr??33);if(o.ped&&j==0)near(()=>F.box(x-w/2-.35,x+w/2+.35,0,.4,y+h+.2,y+h+.45,t))}}
if(o.pil)for(let k=0;k<=c;k++){const x=L*k/c;F.box(Math.max(0,x-.3),Math.min(L,x+.3),0,.25,g+gh,top-.5,t)}}
F.box(-.05,L+.05,0,.22,g+gh-.15,g+gh+.2,t);F.box(-.25,L+.25,-.3,.55,top-.5,top,t);F.box(-.1,L+.1,-.35,.12,top,top+(o.par??.7),s)});
const y=top+.15,k=o.in??.5,rh=o.rh??3.2,I=r.map(p=>[p[0]+(c0[0]-p[0])*.05,p[1]+(c0[1]-p[1])*.05]),J=r.map(p=>[p[0]+(c0[0]-p[0])*k,p[1]+(c0[1]-p[1])*k]);if(o.flat)lid([r],top,o.flat);else{I.forEach((p,i)=>{const j=(i+1)%r.length;quad4(v3(p,y),v3(I[j],y),v3(J[i],y+rh),v3(J[j],y+rh),o.rs??5)});lid([J],y+rh,o.rs??5)}
for(const[a,b]of o.chim??[]){const x=r0[a],q=[x[0]+(c0[0]-x[0])*b,x[1]+(c0[1]-x[1])*b];box6(q[0],top,q[1],1.3,rh+2.2,1.3,o.cs??s);box6(q[0],top+rh+2.2,q[1],1.7,.3,1.7,t);near(()=>{for(const e of[-.35,.35])taper(q[0]+e,q[1],.2,.17,top+rh+2.5,top+rh+3.3,58,6)})}};
{// The Central, 1854: a flattened wedge of coursed stone in the fork of Half Moon Lane
const r=[[79.6,286.8],[96.6,286.6],[107.3,271.6],[104.2,269]];house(r,36.6,{n:3,s:66,t:40,pitch:2.7,arch:1,gh:4.6,round:0,ped:1,rh:2.2,in:.55,chim:[[1,.35],[3,.45],[0,.45]],cs:41});
const F=front([96.6,286.6],[107.3,271.6]),w=width('THE CENTRAL',1);F.q(F.L/2-w/2-.4,F.L/2+w/2+.4,.3,F.g+4.75,F.g+6.05,24);words(F.at(.36),F.L/2-w/2,F.g+4.9,1,32,'THE CENTRAL')}
const beam=(a,b,w,s)=>put(new Kit().beam(V(...a),V(...b),w).g[0],s);
const ringF=(r0,top,s,fn,roof=8,par=.7)=>{const r=turn(r0),g0=Math.min(...r.map(p=>gy(...p)));r.forEach((a,i)=>{const F=front(a,r[(i+1)%r.length]);F.q(0,F.L,0,g0-1.5,top,s);if(par)F.box(0,F.L,-.35,.08,top-par*.2,top+par,s);fn&&fn(F,i,g0)});lid([r],top,roof);return r};
const tri=(a,b,c,s)=>raw([...a,...b,...c],s);
// Stephenson Building: a glass prow to the roundabout under a big timber eave, folded diamond cladding down Claremont Road
{const R=[[-650,-1516],[-597,-1484.5],[-547,-1531],[-573,-1579],[-632,-1541]],top=73.6,y0=gy(-650,-1516),H=top-y0,W=5.6,D=5.2;
R.forEach((a,i)=>{const F=front(a,R[(i+1)%5]),L=F.L,g=Math.min(F.g,gy(...F.P(L/2,1)));F.q(0,L,0,g-2,top,i==2?17:48);const n=5;
if(i!=2)for(let k=1;k<n;k++){F.box(0,L,0,.18,g+(top-g)*k/n-.35,g+(top-g)*k/n+.35,33)}near(()=>{const m=Math.round(L/3);if(i!=2)for(let k=0;k<=m;k++)F.q(L*k/m-.06,L*k/m+.06,.2,g,top,47)});
if(i==2)for(let f=0;f<5;f++)for(let k=0,m=Math.round(L/5);k<m;k++)F.q(L*k/m+.7,L*(k+1)/m-.7,.06,g+1+f*(top-g-1)/5,g+3.4+f*(top-g-1)/5,22);
if(i<2){const cut=x=>i?g+4.6:Math.max(g+4.6,top-.5-(x-5)/(L*.5)*(H-5));for(let j=0;j*D/2<top-g;j++)for(let k=-1;k<L/W+1;k++){const cx=(k+(j%2)/2)*W,cy=top-j*D/2;if(cy<cut(cx)+D/2.6||cx-W/2>L-.2||cx+W/2<.2)continue;const X=x=>Math.max(0,Math.min(L,x)),P=(x,y,o)=>v3(F.P(X(x),o),Math.min(top,y)),h=hash(k*7.3+i,j*3.1),l=P(cx-W/2,cy,.15),r=P(cx+W/2,cy,.15),t=P(cx,cy+D/2,.15),b=P(cx,cy-D/2,.15),m=P(cx,cy,h<.16?.15:.75),c=[[3,17],[17,45],[40,17],[3,45]][h*4|0];if(h<.13){tri(l,m,t,22);tri(l,b,m,c[1]);tri(t,m,r,22);tri(m,b,r,c[0])}else{tri(l,m,t,c[0]);tri(l,b,m,c[1]);tri(t,m,r,c[0]);tri(m,b,r,c[1])}}}});
// roof slab reaching out over the prow
const o=[[-657,-1517.5],[-596.5,-1481.5],[-544.5,-1531],[-572.5,-1582],[-636,-1547]];o.forEach((a,i)=>sheer(a,o[(i+1)%5],top,top+.9,20));lid([o],top+.02,20);lid([o],top+.9,8);
const u=[.86,.51],v=[.51,-.86],P=(a,b)=>[-611+u[0]*a+v[0]*b,-1529+u[1]*a+v[1]*b];for(let k=0;k<6;k++)for(let j=0;j<4;j++){const a=2+k*6.2,b=2+j*7,q=[P(a,b),P(a+4.8,b),P(a+4.8,b+6),P(a,b+6)],y=top+.9;sheer(q[0],q[1],y,y+.4,3);quad4(v3(q[0],y+.4),v3(q[1],y+.4),v3(q[3],y+2.4),v3(q[2],y+2.4),23);sheer(q[2],q[3],y,y+2.4,3)}
for(let j=0;j<3;j++){const a=-19,b=-9+j*6.5,q=[P(a,b),P(a+15,b),P(a+15,b+5),P(a,b+5)];lid([q],top+1.3,52)}
for(const[a,b,w,h]of[[-17,18,7,2.6],[-6,27,5,2.2],[-8,14,5,1.8]]){const p=P(a,b);box6(p[0],top+.9,p[1],w,h,5,43)}
for(const t of[.12,.34]){const p=[-650*(1-t)-632*t-3.2,-1516*(1-t)-1541*t-2];taper(p[0],p[1],.35,.35,gy(...p)-1,top,3)}}
// the two Ridley Buildings: a grey concrete grid over a dark ground floor
const grid=(r0,top,n,fr,o={})=>{const r=ringF(r0,top,47,(F,i,g0)=>{const L=F.L,b=g0+3.2,f=(top-b)/n,m=Math.max(1,Math.round(L/3.1));for(let k=0;k<=n;k++)F.box(0,L,0,.75,b+k*f-.28,b+k*f+.3,fr);for(let k=0;k<n;k++){F.q(0,L,.12,b+k*f+.3,b+k*f+1.05,o.sp??fr);F.q(0,L,.12,b+k*f+1.05,b+(k+1)*f-.28,22);for(let c=0;c<m;c++){const h=hash(F.P(c)[0]+k*5,c+k*2.7);if(h<.42)F.q(L*c/m+.25,L*(c+.5)/m,.2,b+(k+1)*f-.35-h*3.2,b+(k+1)*f-.28,33)}}for(let c=0;c<=m;c++)F.box(Math.max(0,L*c/m-.16),Math.min(L,L*c/m+.16),0,.7,b,top,fr);for(let c=0;c<m;c+=2)F.q(L*c/m+.6,L*(c+1)/m-.2,.08,F.g+.6,b-.6,23)},8,.5);return r};
grid([[-754,-1553],[-760,-1541],[-727,-1524.5],[-738,-1500],[-721,-1492.5],[-703,-1527]],73,5,4);box6(-742,73,-1540.5,11,3.4,8,43);taper(-729,-1531,1.1,1,73,81,47,10);box6(-721,73,-1511,8,1.6,5,43);
grid([[-801,-1552],[-807,-1540],[-755,-1512.5],[-748,-1527]],73,6,33,{sp:3});box6(-764,73,-1522,8,2.8,7,3);box6(-786,73,-1538,14,1.2,5,8);
// Robinson Library: dark brick, tall slit windows in pairs, thin stone shelves between the floors, white roof
ringF([[-356.4,-1475.6],[-362.5,-1447.8],[-350.4,-1427.8],[-343.8,-1429],[-337.6,-1424.8],[-309.4,-1442.4],[-309,-1451.6],[-280.8,-1468.4],[-286.4,-1480.8],[-315.7,-1489.6],[-329,-1485],[-336,-1488.4]],65,2,(F,i,g0)=>{const L=F.L,g=g0;if(L<7)return;const f=(65-g-3.6)/3,m=2*Math.floor((L-2)/3.4);for(let k=0;k<3;k++){const y=g+3.6+k*f;for(let c=0;c<m;c++){const x=1.2+(L-2.4)*((c>>1)+.5)/(m/2)+(c%2?.68:-.68);F.q(x-.44,x+.44,.05,y+.35,y+f-.75,24);F.q(x-.32,x+.32,.09,y+.5,y+f-.85,hash(c>>1,k+i)<.22?32:22)}F.box(.5,L-.5,.05,.4,y+f-.72,y+f-.5,4)}for(let c=0;c<m;c+=2){const x=1.4+(L-2.8)*(c+.5)/m;F.q(x-.7,x+1.6,.05,F.g+.8,F.g+2.9,22)}
const m_=F.P(L/2);if(L>18&&m_[0]<-340&&m_[1]<-1480){const s='PHILIP ROBINSON LIBRARY',w=width(s,.95),e=L-3.2;F.q(e-12,e,.12,F.g-.2,F.g+3.1,24);for(let x=e-11.4;x<e-.6;x+=1.5)F.q(x,x+1.25,.16,F.g,F.g+2.9,22);F.box(e-13,e+.9,.1,1.5,F.g+3.1,F.g+4.2,2,8);F.box(e-13,e-12.1,.1,1.4,F.g-.5,F.g+3.2,2);words(F.at(1.56),e-12.7,F.g+3.35,.62,33,s);F.box(3,6.4,.1,.3,60.6,63.6,33);F.q(3.4,6,.34,61,63.2,61)}},3,.8);
// Devonshire Building: a steel ribbed curve on the south, turquoise end wall with portholes, silver and terracotta behind
{const C0=[-482,-1462.5],u=[.961,-.276],v=[.276,.961],P=(a,b)=>[C0[0]+u[0]*a+v[0]*b,C0[1]+u[1]*a+v[1]*b],g=Math.min(...[[-21,-13],[21,-13],[21,13],[-21,13]].map(q=>gy(...P(...q)))),T=79.5,A=22,N=10,cv=(t,o=0)=>{const w=t*Math.PI/2;return[-6+Math.sin(w)*(18+o),g+2+Math.cos(w)*(T-g-2+o)]};
const slot=k=>k%4==3?22:48;for(let k=0;k<N;k++){const[b0,y0]=cv(k/N),[b1,y1]=cv((k+1)/N);quad4(v3(P(-A,b1),y1),v3(P(A,b1),y1),v3(P(-A,b0),y0),v3(P(A,b0),y0),k<2?59:slot(k))}
for(const s of[-1,1]){const w=(b,y)=>v3(P(s*A,b),y);for(let k=0;k<N;k++){const[b0,y0]=cv(k/N),[b1,y1]=cv((k+1)/N),q=[w(b0,g-1),w(b1,g-1),w(b0,y0),w(b1,y1)];s>0?quad4(q[1],q[0],q[3],q[2],22):quad4(q[0],q[1],q[2],q[3],48)}}
const bx=(a0,a1,b0,b1,y0,y1,s,t=8)=>{const q=[P(a0,b1),P(a1,b1),P(a1,b0),P(a0,b0)];q.forEach((p,i)=>sheer(p,q[(i+1)%4],y0,y1,s));lid([q],y1,t)};
bx(-A,A,-12.5,-5.9,g-1.5,T-1.5,59);bx(-A-.3,A+.3,-12.8,-5.6,g-1.5,g+4.6,42);bx(A-.5,A+2.6,-5.6,1.6,g-1.5,T+.8,48);bx(A-.5,A+1.6,-12.9,-5.6,g+4.6,T-3,59);
{const F=front(P(A+2.6,1.6),P(A+2.6,-5.6)),L=F.L;for(let k=0;k<5;k++){const y=g+5.6+k*4.4,pts=n=>[...Array(12)].map((_,i)=>[L/2+Math.cos(i/12*6.283)*n,y+Math.sin(i/12*6.283)*n]);for(const[n,o,s]of[[1.05,.05,33],[.78,.09,22]]){const p=pts(n);for(let i=0;i<12;i++){const a=p[i],b=p[(i+1)%12];tri(v3(F.P(L/2,o),y),v3(F.P(a[0],o),a[1]),v3(F.P(b[0],o),b[1]),s)}}}F.q(L/2-1.6,L/2+1.6,.06,F.g,F.g+3,22)}
{const F=front(P(A,-12.6),P(-A,-12.6));for(let k=0;k<6;k++)for(let i=0;i<11;i++)F.q(i*4+.7,i*4+3.3,.4,g+1+k*3.9,g+2.7+k*3.9,22)}
for(let a=-A;a<=A;a+=A/5.5)for(let k=0;k<N;k++){const[b0,y0]=cv(k/N,1.5),[b1,y1]=cv((k+1)/N,1.5),p=P(a,b0),q=P(a,b1);beam([p[0],y0,p[1]],[q[0],y1,q[1]],.42,3)}
near(()=>{for(let k=1;k<=N;k++){const[b0,y0]=cv(k/N,1.4),p=P(-A,b0),q=P(A,b0);beam([p[0],y0,p[1]],[q[0],y0,q[1]],.16,59)}});
for(let k=0;k<3;k++){const p=P(-14+k*13,-9.4);box6(p[0],T-1.5,p[1],4,2.2,4,43)}}
// Medical School entrance: a pale lecture theatre propped on splayed columns, blue glass round its top
{const R=turn([[-1015,-1558],[-1005,-1566],[-993,-1561],[-991,-1548],[-1015,-1548]]),c=mid(R),g=gy(...c),k=(p,f)=>[c[0]+(p[0]-c[0])*f,c[1]+(p[1]-c[1])*f];R.forEach((a,i)=>{const b=R[(i+1)%5];quad4(v3(k(a,.55),g+4.6),v3(k(b,.55),g+4.6),v3(k(a,1.02),g+9.6),v3(k(b,1.02),g+9.6),44);sheer(k(a,1.02),k(b,1.02),g+9.6,g+14.6,48);const F=front(k(a,1.02),k(b,1.02));near(()=>{for(let x=0;x<F.L;x+=2)F.q(x-.05,x+.05,.06,g+9.6,g+14.6,33)});F.box(0,F.L,-.1,.3,g+14.5,g+15.2,33)});lid([R.map(p=>k(p,1.02))],g+14.9,3);lid([R.map(p=>k(p,.55))],g+4.6,44);
for(const[x,z]of[[-1009,-1560],[-1003,-1562],[-998,-1557]])for(const[a,b]of[[-2.6,-1],[0,-2.4],[2.6,-.8]])beam([x,g-.5,z],[x+a,g+8.4,z+b],.5,59);crowd(-1003,-1572,4,8)}
// the cream cancer research block, long blue-green window bands and an undercut end
{const top=69,B=[[-914,-1503],[-880,-1492],[-874.5,-1511],[-909,-1522]],E=[[-880,-1492],[-871,-1489],[-865.5,-1508],[-874.5,-1511]],g=gy(-895,-1507),f=(top-g-1)/3;ringF(B,top,44,(F,i)=>{const L=F.L;for(let k=0;k<3;k++){const m=Math.round(L/5.5);F.q(1,L,.05,g+1.5+k*f+1,g+k*f+f+.6,47);for(let c=0;c<m;c++)F.q(1+(L-1)*c/m+.12,1+(L-1)*(c+1)/m-.12,.09,g+2.6+k*f,g+k*f+f+.5,[48,22,38,48][hash(c+i,k)*4|0])}},8,.5);
const e=turn(E),y=g+4.5;e.forEach((a,i)=>{const b=e[(i+1)%4],F=front(a,b);const lo=p=>p[0]>-873?y+2.4:y;quad4(v3(a,lo(a)),v3(b,lo(b)),v3(a,top),v3(b,top),44);for(let k=1;k<3;k++)F.q(0,F.L,.06,g+2.6+k*f,g+k*f+f+.5,k%2?52:22);if(i==0||1)F.q(0,F.L,.03,top-.4,top+.5,44)});lid([e],top,8);raw([...v3(E[0],y),...v3(E[1],y+2.4),...v3(E[2],y+2.4),...v3(E[0],y),...v3(E[2],y+2.4),...v3(E[3],y)],44)}
// King George VI Building: 1930s brick, stone dressings
house([[-545,-1505],[-577,-1475],[-571,-1469],[-558,-1477],[-524,-1438],[-516,-1447],[-547,-1482],[-537,-1498]],64.5,{s:1,t:40,n:4});
// the Great North Museum's metal vault behind the old building
{const A0=[-483,-1430],A1=[-449,-1441],B0=[-478,-1414],B1=[-443,-1425],y=61,r=5,N=8,m=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];for(let i=0;i<N;i++){const t=k=>(1-Math.cos(k/N*Math.PI))/2,h=k=>y+Math.sin(k/N*Math.PI)*r,a=t(i),b=t(i+1);quad4(v3(m(B0,A0,a),h(i)),v3(m(B1,A1,a),h(i)),v3(m(B0,A0,b),h(i+1)),v3(m(B1,A1,b),h(i+1)),59);for(const[p,q,f]of[[B0,A0,0],[B1,A1,1]]){const w=[v3(m(p,q,a),h(i)),v3(m(p,q,b),h(i+1)),v3(m(p,q,.5),y)];f?tri(w[0],w[1],w[2],48):tri(w[1],w[0],w[2],48)}}
[[B0,B1],[B1,A1],[A1,A0],[A0,B0]].forEach(([a,b])=>sheer(a,b,y-4,y+.05,4))}
// Hadrian Bridge: a covered concrete box with portholes, on legs across the Great North Road
{const a=[-421.5,-1458.5],b=[-366.3,-1459.5],F=front(a,b),L=F.L,W=15,Y=53.4,T=56.7,R=.95,n=6,G=6.4,x0=(L-G*(n-1))/2;
const face=(o,sg)=>{const p=(x,y,d=0)=>v3(F.P(x,o+sg*d),y),t=(A,B,C,s)=>sg>0?tri(A,B,C,s):tri(B,A,C,s),q=(xa,xb,ya,yb,s,d=0)=>{t(p(xa,ya,d),p(xb,ya,d),p(xb,yb,d),s);t(p(xa,ya,d),p(xb,yb,d),p(xa,yb,d),s)};
q(0,L,Y-1.3,T,4);const yc=(Y+T)/2+.1;for(let k=0;k<n;k++){const x=x0+k*G,c=(r,i)=>[x+Math.cos(i/16*6.2832)*r,yc+Math.sin(i/16*6.2832)*r];for(const[r,d,m]of[[R+.28,.05,47],[R,.09,24]])for(let i=0;i<16;i++){const u=c(r,i),v=c(r,i+1);t(p(x,yc,d),p(u[0],u[1],d),p(v[0],v[1],d),m)}for(let i=8;i<16;i++){const u=c(R*.8,i),v=c(R*.8,i+1);t(p(x,yc,.12),p(u[0],u[1],.12),p(v[0],v[1],.12),22)}}
near(()=>{for(let x=1.2;x<L;x+=1.2){if(Math.abs(((x-x0+G/2)%G+G)%G-G/2)<R+.5)continue;q(x-.04,x+.04,Y-1.2,T-.25,43,.04)}});q(0,L,T-.35,T+.35,43,.14);q(0,L,Y-1.35,Y-1.05,43,.14)};
face(0,1);face(-W,-1);lid([turn([F.P(0,0),F.P(L,0),F.P(L,-W),F.P(0,-W)])],T,9);lid([turn([F.P(0,0),F.P(L,0),F.P(L,-W),F.P(0,-W)])],Y-1.3,4);
// open ends: dark brick passage behind a concrete frame
for(const[p,q]of[[F.P(0,-W),F.P(0,0)],[F.P(L,0),F.P(L,-W)]]){const E=front(p,q),M=E.L;E.q(0,M,.0,Y-2,T+.35,4);E.q(1.6,M-1.6,.06,Y,T-.7,24);for(let k=1;k<5;k++)E.q(1.6+(M-3.2)*k/5-.2,1.6+(M-3.2)*k/5+.2,.1,Y,T-.7,2)}
// legs clear of the carriageways, and moss on the roof
for(const x of[-399.5,-395.2,-382.1,-370.8])for(const o of[-1.6,-W/2,-W+1.6]){const u=x-a[0],c=F.P(u,o);box6(c[0],gy(...c)-1,c[1],1.1,Y-1.3-gy(...c)+1,1.8,4)}
for(const[u,o,w,d]of[[6,-5,11,2.6],[34,-4.6,8,2.4],[9,-11.6,13,3],[37,-11.4,12,2.8],[27,-11,5,2]]){const m=[];for(let i=0;i<9;i++){const t=i/9*6.2832,r=.75+.35*hash(u+i,o);m.push(F.P(u+w/2+Math.cos(t)*w/2*r,o+Math.sin(t)*d/2*r))}lid([turn(m)],T+.06,12)}
crowd(-428,-1466,3.4,8)}
// the Claremont block carries on over Claremont Road: three brown floors above, and under them a set-back floor of plain concrete with an open walkway round it
{const R=[[-526.2,-1425.9],[-511.8,-1410.6],[-530.8,-1394.4],[-543.4,-1408]],p=[.685,.728],k=(q,o)=>[q[0]+p[0]*o,q[1]+p[1]*o],Rk=[k(R[0],2.5),k(R[1],-2.5),k(R[2],-2.5),k(R[3],2.5)],y0=56.7,y1=57.5,y2=62.3;
const tr=turn(R),ti=turn(Rk);tr.forEach((q,i)=>{const F=front(q,tr[(i+1)%4]);F.box(-.1,F.L+.1,-.6,.2,y0,y1,4);F.box(0,F.L,-.6,.1,y2-.7,y2+.05,4)});lid([tr],y1,8);lid([tr],y0+.05,43);lid([tr],y2-.65,43);
ti.forEach((q,i)=>{const F=front(q,ti[(i+1)%4]);F.q(0,F.L,0,y1,y2-.6,4);near(()=>{for(let x=1.4;x<F.L;x+=1.4)F.q(x-.04,x+.04,.05,y1,y2-.6,43)});for(let x=3;x<F.L-3;x+=5.2)F.q(x,x+2.6,.06,y1+2.4,y1+3.5,24)});
for(const[a,b]of[[tr.find(q=>q==R[1]),R[2]],[R[3],R[0]]]){const F=front(a,b);if(F.L>1){F.box(0,F.L,-.18,.12,y1,y1+1.15,4);F.box(0,F.L,-.25,.2,y1+1.12,y1+1.3,43);for(let x=2.2;x<F.L;x+=5)F.box(x-.3,x+.3,-.55,.02,y1,y2-.6,43)}}
for(const t of[.2,.8])for(const o of[3.2,10.3,17.4]){const a=k([R[0][0]+(R[3][0]-R[0][0])*t,R[0][1]+(R[3][1]-R[0][1])*t],o);if(o<17)for(let q=0;q<1;q++);const g=gy(...a);box6(a[0],g-1,a[1],t<.5?1.5:1.5,y0-g+1,1.5,4)}
for(let i=0;i<6;i++){const t=.1+.8*hash(i,21),e=i%2?k(R[0],1.2):k(R[1],-1.2),h=i%2?k(R[3],1.2):k(R[2],-1.2);D.folk.push(e[0]+(h[0]-e[0])*t,y1,e[1]+(h[1]-e[1])*t)}}
crowd(-664,-1512,4,7);crowd(-440,-1462,4,8)}
