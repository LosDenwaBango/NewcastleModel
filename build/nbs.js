{// ---------- St Dominic's, 1869-73: a tall narrow nave of squared sandstone, steep slates, a wheel window to the street and a round apse
const A=[514.4,-713.6],d=[.3475,.9377],n=[-.9377,.3475],P=(t,o)=>[A[0]+d[0]*t+n[0]*o,A[1]+d[1]*t+n[1]*o],g=34.2,S=21,tri=(a,b,c,s)=>raw([...a,...b,...c],s);
const slope=(t0,t1,o0,y0,o1,y1,s=5)=>quad4(v3(P(t0,o0),y0),v3(P(t1,o0),y0),v3(P(t0,o1),y1),v3(P(t1,o1),y1),s);
// a lancet: pointed, with a pale stone surround
const lan=(F,x,y,w,h,o=0,s=22,m=1)=>{const t=(e,k,sl)=>{F.q(x-w/2-e,x+w/2+e,o+k,y-e*.6,y+h,sl);tri(v3(F.P(x-w/2-e,o+k),y+h),v3(F.P(x+w/2+e,o+k),y+h),v3(F.P(x,o+k),y+h+w*.95+e*1.5),sl)};if(m)t(.22,.05,40);t(0,.09,s)};
const E=49.4,R=57,W=5,N0=-1.3,N1=45;
// nave walls and roof
for(const s of[-1,1]){const F=s>0?front(P(N0,W),P(N1,W)):front(P(N1,-W),P(N0,-W)),X=t=>s>0?t-N0:N1-t;F.q(0,F.L,0,g,E,S);F.box(-.1,F.L+.1,-.1,.35,E-.35,E+.05,40);slope(N0-.2,N1,s*(W+.4),E-.15,0,R);
for(let i=0;i<7;i++){const t=2.4+i*4.6;for(const k of[-1.05,0,1.05])lan(F,X(t+k),46,.62,k?1.7:2.1,0);F.box(X(t+2.3)-.3,X(t+2.3)+.3,0,.55,g,E-.5,S)}
// aisles
const w=W+4.3,a0=1.2,a1=33.6,G=s>0?front(P(a0,w),P(a1,w)):front(P(a1,-w),P(a0,-w)),Y=t=>s>0?t-a0:a1-t;G.q(0,G.L,0,g,41.6,S);G.box(-.1,G.L+.1,-.1,.3,41.35,41.75,40);slope(a0-.1,a1+.1,s*(w+.35),41.55,s*W,45.4);for(const t of[a0,a1]){quad4(v3(P(t,s*W),g),v3(P(t,s*w),g),v3(P(t,s*W),45.4),v3(P(t,s*w),41.6),S)}
for(let i=0;i<7;i++){const t=2.9+i*4.6;for(const k of s<0?[0]:[-.75,.75])if(t+k<a1-.6)lan(G,Y(t+k),37.6,.7,1.9);if(i<6)G.box(Y(t+2.3)-.35,Y(t+2.3)+.35,0,.8,g,40.6,S)}
// the cross wing
const c=37.6,h=3.7,k=11,e=50.6,r=55.2,ga=front(...(s>0?[P(c-h,k),P(c+h,k)]:[P(c+h,-k),P(c-h,-k)]));ga.q(0,ga.L,0,g,e,S);tri(v3(ga.P(0,0),e),v3(ga.P(ga.L,0),e),v3(ga.P(ga.L/2,0),r),S);for(const q of[-1,1]){sheer(P(c+q*h,s*W),P(c+q*h,s*k),g,e,S);quad4(v3(P(c+q*(h+.35),s*1),e-.3),v3(P(c+q*(h+.35),s*(k+.3)),e-.3),v3(P(c,s*1),r+.1),v3(P(c,s*(k+.3)),r+.1),5)}for(const x of[-1.3,0,1.3])lan(ga,ga.L/2+x,43.4,.8,x?3.4:4.4);F.box(0,.01,0,.01,g,g+.1,S)}
// the street front
{const F=front(P(N0,-W),P(N0,W)),L=F.L,m=L/2,tp=(x,y)=>v3(F.P(x,0),y);F.q(0,L,0,g,E,S);tri(tp(0,E),tp(L,E),tp(m,R),S);for(const s of[-1,1]){quad4(v3(F.P(m+s*(m+.35),.35),E-.1),v3(F.P(m,.35),R+.45),v3(F.P(m+s*(m+.35),-.5),E-.1),v3(F.P(m,-.5),R+.45),40);quad4(v3(F.P(m+s*(m+.35),.35),E-.55),v3(F.P(m,.35),R),v3(F.P(m+s*(m+.35),.35),E-.1),v3(F.P(m,.35),R+.45),40)}
const p=F.P(m,-.1);box6(p[0],R+.3,p[1],.2,1.9,.2,40);const q=front(F.P(0,-.1),F.P(L,-.1));q.box(m-.55,m+.55,-.1,.1,R+1.35,R+1.6,40);
const cy=48.4,disc=(r,o,s,k=22)=>{for(let i=0;i<k;i++){const a=i/k*6.2832,b=(i+1)/k*6.2832,z=t=>v3(F.P(m+Math.cos(t)*r,o),cy+Math.sin(t)*r);tri(z(a),z(b),v3(F.P(m,o),cy),s)}};disc(3.05,.06,40);disc(2.7,.1,22);disc(.85,.2,40);disc(.5,.24,22,12);
for(let i=0;i<12;i++){const a=i/12*6.2832,z=(t,r)=>v3(F.P(m+Math.cos(t)*r,.16),cy+Math.sin(t)*r);quad4(z(a-.09,.8),z(a+.09,.8),z(a-.035,2.72),z(a+.035,2.72),40);near(()=>{const b=a+.2618;for(let j=0;j<6;j++){const u=j/6*6.2832,w=(j+1)/6*6.2832,y=t=>v3(F.P(m+Math.cos(b)*2.28+Math.cos(t)*.36,.18),cy+Math.sin(b)*2.28+Math.sin(t)*.36);quad4(y(u),y(w),v3(F.P(m+Math.cos(b)*2.28+Math.cos(u)*.48,.18),cy+Math.sin(b)*2.28+Math.sin(u)*.48),v3(F.P(m+Math.cos(b)*2.28+Math.cos(w)*.48,.18),cy+Math.sin(b)*2.28+Math.sin(w)*.48),40)}})}
for(let i=0;i<7;i++)if(i!=3)lan(F,m+(i-3)*1.2,41.6,.72,1.8,0,45);F.box(m-.75,m+.75,0,.5,41.2,44.2,40);tri(v3(F.P(m-.95,.5),44.1),v3(F.P(m+.95,.5),44.1),v3(F.P(m,.5),45.3),40);F.q(m-.4,m+.4,.55,41.6,43.8,45);F.box(m-.2,m+.2,.55,.75,41.7,43.2,40);F.box(0,L,0,.18,45.45,45.7,40);
for(const[x,w,t]of[[.1,.9,51.2],[L-.2,1.35,53.4]]){F.box(x-w,x+w,-1.6,.75,g,t-2.2,S);const a=F.P(x,-.4);taper(a[0],a[1],w*1.15,.05,t-2.2,t+1,x<1?S:5,8);F.box(x-.4,x+.4,.75,.85,46,47.8,40)}
// the later porch
F.box(m-4.2,m+4.2,0,2.8,g,39.7,46);F.box(m-4.35,m+4.35,0,2.95,39.7,40,40);F.q(m-1.2,m+1.2,2.86,35.6,38.4,20);F.q(m-.05,m+.05,2.9,35.6,38.4,24);for(const x of[-3,-2.1,2.1,3])F.q(m+x-.25,m+x+.25,2.86,36.6,38.6,22)}
// apse, nine high lancets, and the low walk round it
{const N=9,arc=(r,i)=>{const a=-Math.PI/2+i/N*Math.PI;return P(N1+Math.cos(a)*r*.92,-Math.sin(a)*r)},top=v3(P(N1-.5,0),R);for(let i=0;i<N;i++){const a=arc(W,i),b=arc(W,i+1),F=front(b,a);F.q(0,F.L,0,g,E,S);lan(F,F.L/2,44.4,.62,3);tri(v3(arc(W+.4,i),E-.1),v3(arc(W+.4,i+1),E-.1),top,5);const c=arc(W+2.9,i),e=arc(W+2.9,i+1);sheer(c,e,g,40.3,S);quad4(v3(c,40.3),v3(e,40.3),v3(a,42.2),v3(b,42.2),5)}}
// vestries on the west side
{const q=[P(42,9),P(42,17.5),P(49,17.5),P(49,9)];for(let i=0;i<4;i++)sheer(q[i],q[(i+1)%4],g,42.4,S);lid([q],42.4,9)}
// the gate tower: arch below, blind arcade, a hipped cap with four little gables; a wing joins it to the church
{const c=[502.4,-707.2],h=2.9,q=(a,b)=>[c[0]+d[0]*a+n[0]*b,c[1]+d[1]*a+n[1]*b],y=47.2,K=[[-h,-h],[-h,h],[h,h],[h,-h]].map(p=>q(...p));
for(let i=0;i<4;i++){const F=front(K[i],K[(i+1)%4]),L=F.L;F.q(0,L,0,g,y,S);F.box(-.15,L+.15,-.1,.25,y-.3,y+.1,40);F.box(-.05,L+.05,0,.15,43.1,43.35,40);for(let k=0;k<4;k++)lan(F,L*(k+.5)/4,43.8,.7,1.7,0,45);for(const x of[.3,L-.3])F.box(x-.4,x+.4,0,.35,g,42.6,S);tri(v3(F.P(-.3,.3),y),v3(F.P(L+.3,.3),y),v3(q(0,0),51.4),5);tri(v3(F.P(L/2-.8,.2),y+.5),v3(F.P(L/2+.8,.2),y+.5),v3(F.P(L/2,.2),y+2.1),40);tri(v3(F.P(L/2-.8,.2),y+.5),v3(F.P(L/2,.2),y+2.1),v3(F.P(L/2,-1.6),y+2),5);tri(v3(F.P(L/2+.8,.2),y+.5),v3(F.P(L/2,.2),y+2.1),v3(F.P(L/2,-1.6),y+2),5);
if(i==0){lan(F,L/2,35.4,2.9,2.7,0,24);lan(F,L/2,41,.6,1,0,45)}}
const w=[P(1.2,W+4.3),P(7.4,W+4.3),q(h,-h),q(-h,-h)];for(let i=0;i<4;i++)sheer(w[i],w[(i+1)%4],g,43.4,S);lid([w],43.4,5)}}
{// ---------- the Laing Art Gallery, 1904: pale ashlar, a rusticated ground floor, Ionic pavilions, and the domed tower on the corner
const S=0,T=40,y0=38.6,C_=54.2,H=55.9,tri=(a,b,c,s)=>raw([...a,...b,...c],s);
const arc=(F,x,y,w,h,o,s)=>{F.q(x-w/2,x+w/2,o,y,y+h,s);for(let i=0;i<8;i++){const a=i/8*Math.PI,b=(i+1)/8*Math.PI,p=t=>v3(F.P(x+Math.cos(t)*w/2,o),y+h+Math.sin(t)*w/2);tri(p(a),p(b),v3(F.P(x,o),y+h),s)}};
const rust=(F,x0,x1,o,y1)=>{for(let y=40.3;y<y1;y+=.95)F.box(x0,x1,o-.1,o+.16,y,y+.8,S)};
const ion=(F,x,o)=>{const p=F.P(x,o);taper(p[0],p[1],.42,.36,46.8,52.6,T,10);F.box(x-.6,x+.6,o-.5,o+.5,46.3,46.8,T);F.box(x-.62,x+.62,o-.5,o+.5,52.6,53.1,T)};
const ring=[[-195,-761],[-196.4,-791.6],[-226.4,-791.6],[-222.9,-761]];for(let i=0;i<4;i++)sheer(ring[i],ring[(i+1)%4],y0,H-.6,S);lid([ring],54.9,9);
for(let i=0;i<4;i++){const a=ring[i],b=ring[(i+1)%4],F=front(...(i==0?[a,b]:[a,b]));F.box(0,F.L,-.45,.05,H-1.2,H,T)}
// roof lights running round the galleries
for(const[a,b,w]of[[[-199.6,-764.5],[-200.6,-788.5],4.4],[[-220,-764.5],[-222.6,-788.5],4.4],[[-203,-763.9],[-217.6,-763.9],3.6],[[-204,-788.8],[-219,-788.8],3.6]]){const F=front(a,b),L=F.L;for(const s of[-1,1])quad4(v3(F.P(0,s*w/2),54.9),v3(F.P(L,s*w/2),54.9),v3(F.P(0,0),57),v3(F.P(L,0),57),35);for(const x of[0,L])tri(v3(F.P(x,-w/2),54.9),v3(F.P(x,w/2),54.9),v3(F.P(x,0),57),43);near(()=>{for(let x=1.5;x<L;x+=1.5)for(const s of[-1,1])quad4(v3(F.P(x-.06,s*w/2),55),v3(F.P(x+.06,s*w/2),55),v3(F.P(x-.06,0),57.08),v3(F.P(x+.06,0),57.08),43)})}
// Higham Place: five bays
{const F=front(ring[0],ring[1]),L=F.L,m=L/2;rust(F,0,L,.05,45.6);F.box(-.05,L+.05,0,.45,45.7,46.3,T);F.box(-.1,L+.1,0,.35,53.1,53.7,T);F.box(-.2,L+.2,0,1,C_,C_+.5,T);near(()=>{for(let x=.4;x<L;x+=.8)F.box(x-.15,x+.15,.1,.85,C_-.3,C_,T)});
for(const[c,blind]of[[3.9,1],[L-3.9,0]]){F.box(c-3.5,c+3.5,0,.35,46.3,53.7,S);for(const x of[-2.9,2.9])ion(F,c+x,.75);F.box(c-3.6,c+3.6,0,1.3,53.1,C_,T);F.box(c-3.7,c+3.7,0,1.6,C_,C_+.55,T);arc(F,c,41.4,2.1,2,.24,T);arc(F,c,41.6,1.7,1.7,.28,22);for(const[x,w]of[[-1.45,.75],[0,1.5],[1.45,.75]]){F.q(c+x-w/2-.15,c+x+w/2+.15,.4,47.6,51.4,T);F.q(c+x-w/2,c+x+w/2,.44,47.8,51.2,blind?S:22)}F.box(c-2.3,c+2.3,.35,.75,51.5,51.85,T)}
for(const x of[m-5.4,m+5.4]){arc(F,x,41.4,2.1,2,.24,T);arc(F,x,41.6,1.7,1.7,.28,22);F.box(x-.9,x+.9,0,.4,48,51,T);F.q(x-.55,x+.55,.45,48.4,50.6,S)}
// the great doorway: twisted columns, a broken pediment and the city arms
for(const s of[-1,1])for(const k of[2,2.8]){const p=F.P(m+s*k,.8);taper(p[0],p[1],.33,.3,40.6,45.4,T,8);F.box(m+s*k-.4,m+s*k+.4,.4,1.2,45.4,45.9,T)}arc(F,m,40.2,2.9,3,.3,T);arc(F,m,40.2,2.4,3,.36,24);near(()=>{for(let i=-2;i<=2;i++)F.q(m+i*.45-.04,m+i*.45+.04,.42,40.2,43.4,16)});F.box(m-3.4,m+3.4,0,1.4,45.9,46.4,T);for(const s of[-1,1]){quad4(v3(F.P(m+s*3.5,1.4),46.4),v3(F.P(m+s*1,1.4),48.2),v3(F.P(m+s*3.5,0),46.4),v3(F.P(m+s*1,0),48.2),T);tri(v3(F.P(m+s*3.5,1.4),46.4),v3(F.P(m+s*1,1.4),46.4),v3(F.P(m+s*1,1.4),48.2),T)}F.box(m-.7,m+.7,0,.9,46.4,49,T);F.box(m-1.2,m+1.2,0,.35,49.9,52.5,T);F.q(m-.55,m+.55,.4,50.2,52.1,31);for(let i=0;i<4;i++)F.box(m-2-i*.2,m+2+i*.2,.2,1.5+i*.4,38.8,40.5-i*.2,T)}
// the tower
{const Q=[[-202.6,-754.4],[-194.7,-754.4],[-195,-761.6],[-202.9,-761.6]].map(p=>p),c=[-198.8,-758],yt=61.6;for(let i=0;i<4;i++){const F=front(Q[i],Q[(i+1)%4]),L=F.L,m=L/2;F.q(0,L,0,y0,yt,S);if(i<2)rust(F,0,L,.02,45.6);F.box(-.1,L+.1,0,.4,45.7,46.3,T);F.box(-.2,L+.2,0,.9,C_,C_+.5,T);for(const x of[.55,L-.55])F.box(x-.5,x+.5,0,.3,54.7,yt-.6,T);
F.box(m-2.2,m+2.2,0,.3,55.2,58.6,T);for(const x of[-1.25,0,1.25]){F.q(m+x-.48,m+x+.48,.36,55.7,58.1,22)}F.box(.9,L-.9,0,.28,59,60.7,T);near(()=>{for(const x of[-2.1,-.0,2.1]){F.box(m+x-.25,m+x+.25,.28,.55,59.1,60.2,S);F.box(m+x-.14,m+x+.14,.28,.55,60.2,60.55,S)}for(const s of[-1,1])quad4(v3(F.P(m,.5),59.7),v3(F.P(m+s*1.1,.42),60.5),v3(F.P(m,.5),60.1),v3(F.P(m+s*1.1,.42),60.65),S)});F.box(-.3,L+.3,0,.75,yt-.6,yt,T)}lid([Q],yt,T);
for(const p of Q){const x=p[0]+(c[0]-p[0])*.12,z=p[1]+(c[1]-p[1])*.12;box6(x,yt,z,.9,1.3,.9,T);taper(x,z,.5,.05,yt+1.3,yt+2.2,T,6)}
taper(c[0],c[1],3.2,3.1,yt,yt+.9,T,8);taper(c[0],c[1],2,2,yt+.9,yt+4.4,24,8);for(let i=0;i<8;i++){const a=(i+.5)/8*6.2832,x=c[0]+Math.cos(a)*2.75,z=c[1]+Math.sin(a)*2.75;taper(x,z,.32,.28,yt+.9,yt+4.4,T,8)}for(let i=0;i<4;i++){const a=i*Math.PI/2,F=front([c[0]+Math.cos(a)*2.2-Math.sin(a)*1,c[1]+Math.sin(a)*2.2+Math.cos(a)*1],[c[0]+Math.cos(a)*2.2+Math.sin(a)*1,c[1]+Math.sin(a)*2.2-Math.cos(a)*1]);for(const x of[.15,F.L-.15])F.box(x-.18,x+.18,-.3,.5,yt+.9,yt+3.7,T);F.box(-.1,F.L+.1,-.3,.7,yt+3.7,yt+4.3,T);tri(v3(F.P(-.2,.7),yt+4.3),v3(F.P(F.L+.2,.7),yt+4.3),v3(F.P(F.L/2,.7),yt+5.2),T)}
taper(c[0],c[1],3.35,3.35,yt+4.4,yt+4.95,T,16);const n=16,M=6,s=(i,j)=>{const a=i/n*6.2832,b=j/M*Math.PI/2,r=Math.cos(b)*2.95;return[c[0]+Math.cos(a)*r,yt+4.95+Math.sin(b)*3.4,c[1]+Math.sin(a)*r]};for(let i=0;i<n;i++)for(let j=0;j<M;j++)quad4(s(i,j),s(i+1,j),s(i,j+1),s(i+1,j+1),T);taper(c[0],c[1],.55,.45,yt+8.2,yt+8.9,T,8);taper(c[0],c[1],.1,.42,yt+8.9,yt+9.3,S,8);taper(c[0],c[1],.42,.1,yt+9.3,yt+9.8,S,8)}
// the newer way in from the Blue Carpet: plain stone and a curved glass front
{const q=[[-203.4,-761],[-203.8,-753.4],[-206.6,-752.2],[-208,-748.6],[-210.6,-747.2],[-213.4,-747.8],[-215.6,-750],[-216.8,-753.2],[-221.2,-754.6],[-221.8,-761]],h=52.4;for(let i=0;i<9;i++){const g=i>1&&i<7,F=front(q[i+1],q[i]);if(g){F.q(0,F.L,0,y0,50.6,22);F.box(0,F.L,-.2,.12,50.6,h,T);F.box(0,F.L,0,.1,45,45.35,43);near(()=>{for(const x of[.05,F.L/2,F.L-.05])F.box(x-.07,x+.07,0,.14,39.6,50.6,43);for(const y of[42.4,47.8])F.q(0,F.L,.08,y,y+.12,43)})}else{F.q(0,F.L,0,y0,h,S);F.box(0,F.L,0,.15,h-.5,h,T)}}lid([q],h-.2,9);const F=front(q[4],q[3]);F.q(F.L/2-.9,F.L/2+.9,.12,39.6,42.3,24)}
crowd(-206,-738,6,7)}
{// ---------- Gateshead Stadium Metro: a glass and steel ticket hall over the track, stairs and a long ramp down to the island platform
const C0=[1119,1126.5],d=[.791,.612],n=[-.612,.791],P=(t,o)=>[C0[0]+d[0]*t+n[0]*o,C0[1]+d[1]*t+n[1]*o],F=front(P(0,0),P(76,0)),y=37.78,f=41.45;
// F runs along the platform; its outward side (+o) faces the town
const sg=(()=>{const a=F.P(0,1),b=P(0,1);return Math.hypot(a[0]-b[0],a[1]-b[1])<1?1:-1})(),B=(t0,t1,o0,o1,y0,y1,s)=>F.box(t0,t1,Math.min(o0*sg,o1*sg),Math.max(o0*sg,o1*sg),y0,y1,s),pt=(t,o,h)=>v3(P(t,o),h);
const w=[[-2,1.2,2.2],[2,-1.9,5.6],[72,-1.9,5.6],[76,.8,3]];for(let i=0;i<3;i++){const[a,a0,a1]=w[i],[b,b0,b1]=w[i+1];quad4(pt(a,a0,y),pt(a,a1,y),pt(b,b0,y),pt(b,b1,y),43);for(const[u,v,q]of[[a0,b0,1],[a1,b1,-1]]){sheer(P(a,u),P(b,v),35.6,y,21);quad4(pt(a,u+q*.55,y+.03),pt(a,u+q*.75,y+.03),pt(b,v+q*.55,y+.03),pt(b,v+q*.75,y+.03),33)}}
for(const[t,o0,o1]of[[-2,1.2,2.2],[76,.8,3]])sheer(P(t,o0),P(t,o1),35.6,y,21);
// the ticket hall
const t0=4.2,t1=13.4,o0=2.4,o1=15.4;B(t0,t1,o0,o1,f-.45,f,43);B(t0,t1,o0,o1,f+3.1,f+4.1,31);B(t0+.2,t1-.2,o0+.2,o1-.2,f+4.1,f+4.3,9);B(t0-.3,t1+.3,o0-.3,o1+.6,f+3.9,f+4.15,24);B(t0+.25,t1-.25,o0+.25,o1-.25,f,f+3.1,22);
const K=[P(t0,o0),P(t1,o0),P(t1,o1),P(t0,o1)];for(const p of[...K,P((t0+t1)/2,o1),P((t0+t1)/2,o0)])box6(p[0],f-.1,p[1],.4,3.3,.4,31);near(()=>{for(let o=o0+1.6;o<o1;o+=1.6)for(const t of[t0+.18,t1-.18]){const p=P(t,o);box6(p[0],f,p[1],.14,3.1,.14,33)}for(let t=t0+1.5;t<t1;t+=1.5)for(const o of[o0+.18,o1-.18]){const p=P(t,o);box6(p[0],f,p[1],.14,3.1,.14,33)}B(t0+.1,t1-.1,o0+.1,o1-.1,f+1,f+1.12,33)});
B((t0+t1)/2-1.6,(t0+t1)/2+1.6,o1-.4,o1+.1,f,f+2.6,24);B((t0+t1)/2-2.2,(t0+t1)/2+2.2,o1+.55,o1+.7,f+3.15,f+3.85,33);B((t0+t1)/2-1.8,(t0+t1)/2-1.1,o1+.7,o1+.78,f+3.25,f+3.75,32);
for(const[t,o]of[[t0+.6,4.6],[t1-.6,4.6],[t0+.6,11.6],[t1-.6,11.6]]){const p=P(t,o);box6(p[0],35.8,p[1],.8,f-36.2,.8,43)}
// landing, stairs one way and ramp the other
const rail_=(a,ya,b,yb,o)=>{for(const h of[1.05,.6])quad4(pt(a,o,ya+h),pt(b,o,yb+h),pt(a,o,ya+h+.09),pt(b,o,yb+h+.09),32);near(()=>{const m=Math.ceil(Math.abs(b-a)/2);for(let i=0;i<=m;i++){const q=P(a+(b-a)*i/m,o);box6(q[0],ya+(yb-ya)*i/m,q[1],.09,1.15,.09,32)}})};
B(9.4,14.4,-.4,2.4,f-.35,f,43);for(const t of[9.8,14]){const p=P(t,1);box6(p[0],y-.2,p[1],.45,f-y,.45,43)}rail_(9.4,f,14.4,f,-.4);
{const m=11,L=7.4;for(let i=0;i<m;i++){const h=f-(f-y)*(i+1)/m,a=9.4-L*i/m,b=9.4-L*(i+1)/m;B(b,a,-.4,1.8,Math.max(y-.1,h-.5),h,40)}for(const o of[-.4,1.8])rail_(9.4,f,2,y,o)}
{const a=14.4,b=57;for(const[o,s]of[[-.1,1],[2.3,1]])sheer(P(a,o),P(b,o),y-.05,y,43);quad4(pt(a,-.1,f),pt(a,2.3,f),pt(b,-.1,y+.04),pt(b,2.3,y+.04),43);for(const o of[-.1,2.3]){quad4(pt(a,o,f-.4),pt(b,o,y-.1),pt(a,o,f),pt(b,o,y+.04),4);rail_(a,f,b,y,o)}for(let t=18;t<42;t+=6){const p=P(t,1.1);box6(p[0],y-.1,p[1],.4,(f-y)*(1-(t-a)/(b-a))-.25,.4,43)}}
// shelter, lamps, signs, seats
B(60,69,.3,3.6,y+2.7,y+2.95,24);for(const t of[60.4,64.5,68.6]){const p=P(t,1.9);box6(p[0],y,p[1],.18,2.7,.18,33)}B(60.4,68.6,1.85,1.97,y+.4,y+2.4,22);
for(const t of[20,32,44,56,71]){const p=P(t,4);box6(p[0],y,p[1],.17,4.6,.17,24);B(t-.2,t+.2,3.1,4.9,y+4.5,y+4.68,33)}
for(const t of[26,50])for(const o of[3.6]){const p=P(t-1.5,o),q=P(t+1.5,o);for(const k of[p,q])box6(k[0],y,k[1],.12,2.7,.12,24);B(t-1.8,t+1.8,o-.06,o+.06,y+1.75,y+2.55,33);B(t-1.8,t-1.1,o-.09,o+.09,y+1.85,y+2.45,32)}
for(const t of[36,47,66]){B(t-1.1,t+1.1,2.9,3.4,y+.4,y+.55,24);B(t-1,t-.8,2.95,3.35,y,y+.4,24);B(t+.8,t+1,2.95,3.35,y,y+.4,24)}
// the yellow M outside
{const p=P(15.6,18.6),g=gy(...p);box6(p[0],g-.3,p[1],.24,4.4,.24,24);box6(p[0],g+3.9,p[1],1.6,1.6,1.6,32);near(()=>{const G=front([p[0]-.8,p[1]+.81],[p[0]+.8,p[1]+.81]);for(const x of[.3,1.3])G.q(x-.12,x+.12,.03,g+4.25,g+5.15,24);for(const s of[-1,1])quad4(v3(G.P(.8+s*.55,.03),g+5.15),v3(G.P(.8+s*.32,.03),g+5.15),v3(G.P(.8+s*.1,.03),g+4.55),v3(G.P(.8-s*.05,.03),g+4.55),24)})}
for(const[t,o]of[[28,4.2],[39,4.4],[53,3.9],[63,4.6],[24,4.6]]){const p=P(t,o);crowd(p[0],p[1],.7,1,y)}crowd(...P(9,20),4,5)}
