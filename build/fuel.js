{// ---------- petrol stations: canopy on slim posts, pumps, shop, price sign; drive-throughs, and Morrisons in Byker. Colours only, no badges
const FU=D.fuel,rc=(cx,cz,l,w,ux,uz)=>{const n=Math.hypot(ux,uz),u=[ux/n,uz/n],v=[-u[1],u[0]];return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[cx+u[0]*a*l/2+v[0]*b*w/2,cz+u[1]*a*l/2+v[1]*b*w/2])};
const sides=q=>[0,1,2,3].map(i=>front(q[(i+1)%4],q[i])),slab=(q,y0,y1,s,t=s)=>{for(const F of sides(q))F.q(0,F.L,0,y0,y1,s);lid([q],y1,t);lid([q],y0,s);const a=q.map(p=>[p[0],y0,p[1]]);quad4(a[0],a[1],a[3],a[2],s);quad4(a[1],a[0],a[2],a[3],s)};
const grow=(c,k)=>rc(c[0],c[1],c[2]+k,c[3]+k,c[4],c[5]);
// a low modern building: glass towards the pumps, plain panels elsewhere, a coloured band round the top
const shop=(c,y,h,to,col,o={})=>{const q=rc(...c.slice(0,6)),S=sides(q);let best=0,bv=-1e9;S.forEach((F,i)=>{const m=F.P(F.L/2,1),k=F.P(F.L/2,0),v=(m[0]-k[0])*(to[0]-c[0])+(m[1]-k[1])*(to[1]-c[1]);if(v>bv){bv=v;best=i}});
S.forEach((F,i)=>{const L=F.L;F.q(0,L,0,y-1.5,y+h,o.wall??52);F.q(0,L,.04,y-1.5,y+.35,o.base??65);if(i==best||o.glass?.includes((i-best+4)%4)){F.q(.5,L-.5,.05,y+.35,y+h-1.15,23);near(()=>{const n=Math.max(2,Math.round(L/1.7));for(let k=0;k<=n;k++){const x=.5+(L-1)*k/n;F.q(x-.05,x+.05,.09,y+.3,y+h-1.15,33)}if(i==best){F.q(L/2-1.1,L/2+1.1,.1,y,y+2.4,24);F.q(L/2-1,L/2-.06,.13,y+.1,y+2.3,22);F.q(L/2+.06,L/2+1,.13,y+.1,y+2.3,22);for(let k=0;k<n;k++)if(k%2&&Math.abs(.5+(L-1)*(k+.5)/n-L/2)>1.6)F.q(.5+(L-1)*(k+.5)/n-.45,.5+(L-1)*(k+.5)/n+.45,.08,y+.6,y+1.5,[62,76,61,33][k&3])}})}
F.box(-.12,L+.12,0,.22,y+h-1.05,y+h+.15,col[0]);F.q(-.1,L+.1,.25,y+h-1.0,y+h-.78,col[1])});lid([q],y+h,9);near(()=>{const k=rc(c[0],c[1],2.4,1.6,c[4],c[5]);slab(k,y+h,y+h+.9,65)});return S[best]};
for(const s of FU.st){const c=s.ca,y=s.y,q=rc(...c),[A,B]=s.c,d=s.sd,v=[-d[1],d[0]],H=y+4.7;
// canopy: white soffit with lights, coloured fascia with a stripe
{const S=sides(q),a=q.map(p=>[p[0],H,p[1]]);quad4(a[0],a[1],a[3],a[2],52);quad4(a[1],a[0],a[2],a[3],52);lid([q],H+1.05,56);for(const F of S){F.q(0,F.L,0,H,H+1.15,A);F.q(0,F.L,.04,H+.12,H+.36,B)}
near(()=>{for(const e of[-.3,0,.3])for(const f of[-.28,.28]){const x=c[0]+d[0]*c[2]*e+v[0]*c[3]*f,z=c[1]+d[1]*c[2]*e+v[1]*c[3]*f;slab(rc(x,z,1.1,.6,...d),H-.06,H-.01,33)}})}
for(const[x,g,z]of s.pu){slab(rc(x,z,4.2,1.15,...d),g-.4,g+.17,8,49);slab(rc(x,z,.32,.32,...d),g,H,52);
for(const e of[-1.2,1.2]){const X=x+d[0]*e,Z=z+d[1]*e,P=rc(X,Z,.95,.55,...d);slab(P,g+.15,g+1.55,67);slab(rc(X,Z,.99,.59,...d),g+1.55,g+1.95,A);near(()=>{const S=sides(P);for(const i of[0,2]){S[i].q(.2,.75,.03,g+1.0,g+1.42,33);S[i].q(.12,.24,.05,g+.45,g+.95,B);S[i].q(.7,.82,.05,g+.45,g+.95,24)}})}}
shop(s.sh,s.sy,3.7,c,s.c);
if(s.wa){const w=s.wa,Q=rc(...w.slice(0,6)),g=w[6],S=sides(Q);for(const i of[0,2]){S[i].q(0,S[i].L,0,g-1,g+3.6,56);S[i].q(0,S[i].L,.04,g+1.2,g+1.7,77)}for(const i of[1,3]){const F=S[i],m=F.L/2;F.q(0,F.L,0,g+2.8,g+3.6,56);F.q(0,m-1.7,0,g-1,g+2.8,56);F.q(m+1.7,F.L,0,g-1,g+2.8,56);F.q(m-1.7,m+1.7,-.5,g-.5,g+2.8,24);for(let k=0;k<5;k++)F.q(m-1.6+k*.66,m-1.6+k*.66+.45,-.4,g+.2,g+2.6,[77,62,77,33,77][k])}lid([Q],g+3.6,9)}
// price sign by the road
{const[x,g,z]=s.sg,Q=rc(x,z,.34,1.9,...d);slab(Q,g-1,g+.5,65);slab(Q,g+.5,g+4.1,67);slab(rc(x,z,.38,1.94,...d),g+4.1,g+6.1,A);slab(rc(x,z,.4,1.96,...d),g+4.1,g+4.35,B);const S=sides(rc(x,z,.36,1.92,...d));near(()=>{for(const i of[1,3])for(let k=0;k<4;k++){const y=g+.8+k*.8;S[i].q(.2,.75,.03,y,y+.5,[33,76,16,62][k]);for(let j=0;j<3;j++)S[i].q(.9+j*.3,1.1+j*.3,.03,y+.05,y+.45,33)}})}}
// drive-throughs: low panelled box, a coloured feature wall higher than the rest, a hatch, marked bays and a tall sign
for(const t of FU.dt){const k=t.k,y=k[6],h=t.h,dy=h-4.3,F=shop(k,y,h,t.to,t.c,{wall:t.w,base:t.b,glass:[1]}),S=sides(rc(...k.slice(0,6)));
for(const G of S){near(()=>{for(let x=.4;x<G.L-.3;x+=.8)G.q(x,x+.05,.06,y+2.9+dy,y+3.25+dy,67)})}
const n=F.L,T=F.P(n*.8,-1.2),a=rc(T[0],T[1],3.6,3.6,k[4],k[5]);slab(a,y-1,y+6.4+dy,t.t[0]);for(const G of sides(a)){for(let j=0;j<3;j++)G.q(.5+j*1.0,1.05+j*1.0,.05,y+4.7+dy,y+6.1+dy,t.t[1])}
const w=t.hv?S.reduce((A,B)=>{const v=G=>{const m=G.P(0,1),k=G.P(0,0);return(m[0]-k[0])*t.hv[0]+(m[1]-k[1])*t.hv[1]};return v(B)>v(A)?B:A}):S.find(G=>G!==F&&G.P(0,1)[0]-G.P(0,0)[0]<-.8)??S[3];w.box(w.L*.35,w.L*.65,0,1.1,y+2.7,y+3.0,t.t[0]);w.q(w.L*.4,w.L*.6,.1,y+1,y+2.3,22);
{const[x,g,z]=t.ks;slab(rc(x,z,.4,.4,1,0),g-1,g+7,65);slab(rc(x,z,.5,2.6,.9,.4),g+5.2,g+8.2,t.t[0]);near(()=>{for(const G of sides(rc(x,z,.52,2.62,.9,.4)))if(G.L>1)for(let j=0;j<3;j++)G.q(.45+j*.65,.8+j*.65,.03,g+5.6,g+7.8,t.t[1])})}
// marked bays
near(()=>{const[ux,uz,wx,wz]=t.bd;for(const[x,,z]of t.bay){const p=(a,b)=>{const X=x+ux*a+wx*b,Z=z+uz*a+wz*b;return[X,gy(X,Z)+.05,Z]};for(const s of[0,2.7])quad4(p(s-.06,-2.4),p(s+.06,-2.4),p(s-.06,2.4),p(s+.06,2.4),33),quad4(p(s+.06,-2.4),p(s-.06,-2.4),p(s+.06,2.4),p(s-.06,2.4),33)}})}
{// Morrisons: one big pale shed, dark glass and a yellow band towards the car park, running off the edge of the map
const{p,y}=FU.mor,h=8.4,n=p.length;let A=0;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];A+=a[0]*b[1]-b[0]*a[1]}const q=A>0?p:[...p].reverse(),pr=q;
for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n],F=front(b,a),L=F.L;if(L<.5)continue;const edge=a[0]>1271&&b[0]>1271;F.q(0,L,0,y-2,y+h,57);if(edge)continue;F.q(0,L,.05,y-2,y+1,65);F.box(0,L,0,.3,y+h-1.5,y+h+.4,16);F.q(0,L,.34,y+h-1.75,y+h-1.45,76);
near(()=>{for(let x=1.2;x<L-.5;x+=1.2)F.q(x-.03,x+.03,.04,y+1,y+h-1.75,56)});
if(a[1]<-1005&&b[1]<-1005){F.q(2,L-1,.08,y,y+4.4,23);near(()=>{for(let x=2;x<=L-1;x+=2.2)F.q(x-.07,x+.07,.12,y,y+4.4,33)});F.box(L*.2,L*.62,0,3.6,y+4.4,y+4.9,33);F.box(L*.28,L*.54,0,.6,y+4.9,y+h+1.6,76);for(const x of[L*.21,L*.61])F.box(x-.15,x+.15,3.1,3.4,y-1,y+4.4,65);F.q(L*.36,L*.46,.2,y,y+2.9,22)}
else if(L>40){for(const x of[L*.3,L*.36,L*.42])F.q(x-1.8,x+1.8,.08,y,y+3.6,56);near(()=>{for(const x of[L*.3,L*.36,L*.42])for(let j=1;j<6;j++)F.q(x-1.8,x+1.8,.11,y+j*.6,y+j*.6+.05,65)});for(const x of[L*.62,L*.72,L*.82,L*.92])F.q(x-2,x+2,.08,y+1.4,y+4,23)}}
lid([q],y+h,56);const u=[.24,.97];for(let k=0;k<4;k++){const c=[1249+k*4.2,-1002+k*15];slab(rc(c[0],c[1],7,3,...u),y+h,y+h+.5,59)}for(const[x,z]of[[1262,-1008],[1263,-990],[1266,-972]])slab(rc(x,z,3,2.2,...u),y+h,y+h+1.6,65)}
}
{// ---------- concrete side walls where a road dips under the railway
const both=(a,b,c,e,s)=>quad4(a,b,c,e,s);for(const U of D.under)for(const[,R]of U)for(let i=0;i<R.length-1;i++){const[x,z,y,t,X,Z,g]=R[i],[a,b,c,d,A,B,h]=R[i+1],T=t+.35,V=d+.35;both([x,y-1.2,z],[a,c-1.2,b],[x,T,z],[a,V,b],4);const m=(p,q,P,Q)=>[p+(P-p)*.14,q+(Q-q)*.14],k=m(x,z,X,Z),l=m(a,b,A,B);both([x,T,z],[a,V,b],[k[0],T,k[1]],[l[0],V,l[1]],49);both([k[0],T-.1,k[1]],[l[0],V-.1,l[1]],[X,g+.04,Z],[A,h+.04,B],36);both([k[0],T,k[1]],[l[0],V,l[1]],[k[0],T-.4,k[1]],[l[0],V-.4,l[1]],8)}}
{// ---------- the concrete barrier down the middle of the A189 over the railway
const b=D.redg,both=(a,b,c,e,s)=>quad4(a,b,c,e,s);for(let i=0;i<b.length-3;i+=3){const p=b.slice(i,i+3),q=b.slice(i+3,i+6),L=Math.hypot(q[0]-p[0],q[2]-p[2]),n=[-(q[2]-p[2])/L,(q[0]-p[0])/L],P=(v,o,h)=>[v[0]+n[0]*o,v[1]+h,v[2]+n[1]*o];for(const s of[-1,1])both(P(p,.3*s,-.3),P(q,.3*s,-.3),P(p,.12*s,.85),P(q,.12*s,.85),8);both(P(p,-.12,.85),P(q,-.12,.85),P(p,.12,.85),P(q,.12,.85),49)}}
for(const[a,b,c,d,lo,hi,ex,ez]of D.abut){const both=(a,b,c,e,s)=>quad4(a,b,c,e,s);both([a,lo,b],[c,lo,d],[a,hi,b],[c,hi,d],21);for(const[x,z]of[[a,b],[c,d]])both([x,lo,z],[x+ex,lo,z+ez],[x,hi,z],[x+ex,hi,z+ez],21)}// abutments with side walls running back into the bank
{// ---------- the way in to Eldon Square car park: a lane off Percy Street into the foot of the round tower
const c=[-601-17.3*.707,-892+17.3*.707],g=gy(c[0]-1.5,c[1]+1.5)+.2,F=front([c[0]-3.2,c[1]-3.2],[c[0]+3.2,c[1]+3.2]),L=F.L,B=(x0,x1,o0,o1,y0,y1,s)=>F.box(x0,x1,o0,o1,g+y0,g+y1,s);
rib([[-622.5,-903],[-627,-892],[-625,-884],[-618,-879],[-608,-884]],5.6,11,.24);
F.q(-1,L+1,-3.6,g-.5,g+3.6,67);for(const x of[0,L])B(x-.3,x+.3,-.5,.5,-1,3.3,33);B(-.3,L+.3,-.45,.45,3.3,4.7,61);
B(L/2-.45,L/2+.45,-1.5,1.6,-.5,.35,8);B(L/2-.2,L/2+.2,.7,1.1,.35,1.7,32);// island and ticket machine
for(const[x,X]of[[.4,L/2-.5],[L/2+.5,L-.4]]){B(x,X,.2,.34,2.75,3.0,32);for(let k=0;k<6;k++)B(x+(X-x)*k/6,x+(X-x)*(k+1)/6,.5,.6,.95,1.15,k%2?31:33)}
near(()=>{const P=(x,y,h,s)=>{F.q(x,x+h*.18,.48,g+y,g+y+h,s);F.q(x,x+h*.6,.48,g+y+h*.82,g+y+h,s);F.q(x,x+h*.6,.48,g+y+h*.42,g+y+h*.6,s);F.q(x+h*.45,x+h*.62,.48,g+y+h*.42,g+y+h,s)};P(L/2-.3,3.45,1.1,33);for(let k=0;k<9;k++){F.q(.6+k*.36,.8+k*.36,.48,g+3.85,g+4.2,33);F.q(L-3.7+k*.36,L-3.5+k*.36,.48,g+3.85,g+4.2,33)}});
const x=-632,z=-893,h=gy(x,z);box6(x,h-1,z,.25,5,.25,65);box6(x,h+3,z,1.7,1.9,.3,61);near(()=>{for(const s of[-1,1]){const G=s>0?front([x-.85,z+.17],[x+.85,z+.17]):front([x+.85,z-.17],[x-.85,z-.17]);G.q(.5,.72,.02,h+3.3,h+4.6,33);G.q(.5,1.2,.02,h+4.38,h+4.6,33);G.q(.5,1.2,.02,h+3.85,h+4.05,33);G.q(1,1.22,.02,h+3.85,h+4.6,33)}})}
const up=(a,b,c,e,s)=>(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0])<0?quad4(a,b,c,e,s):quad4(b,a,e,c,s);
{// ---------- the wall along Skinnerburn Road, and the bank behind it
const W=D.skin,both=(a,b,c,e,s)=>quad4(a,b,c,e,s);for(let i=0;i<W.length-1;i++){const A=W[i],B=W[i+1];for(let j=1;j<A.length-1;j++)up(A[j],B[j],A[j+1],B[j+1],10);if(A[0][1]&&B[0][1])continue;
const a=A[1],b=B[1],l=Math.hypot(b[0]-a[0],b[2]-a[2]),n=[(b[2]-a[2])/l,-(b[0]-a[0])/l],k=A[2][0]*n[0]+A[2][2]*n[1]>a[0]*n[0]+a[2]*n[1]?-1:1,o=(p,d,y)=>[p[0]+n[0]*d*k,y,p[2]+n[1]*d*k],p=a[1]+.55,q=b[1]+.55;
both(o(a,0,A[0][0]),o(b,0,B[0][0]),o(a,0,p),o(b,0,q),21);both(o(a,-.55,a[1]-.6),o(b,-.55,b[1]-.6),o(a,-.55,p),o(b,-.55,q),21);both(o(a,.12,p),o(b,.12,q),o(a,-.65,p),o(b,-.65,q),46);both(o(a,.12,p-.32),o(b,.12,q-.32),o(a,.12,p),o(b,.12,q),46);
if(i%4==0&&a[1]-A[0][0]>3)near(()=>{const u=[(b[0]-a[0])/l,(b[2]-a[2])/l],P=(s,d,y)=>[a[0]+u[0]*s+n[0]*d*k,y,a[2]+u[1]*s+n[1]*d*k];both(P(0,.5,A[0][0]),P(1,.5,A[0][0]),P(0,.5,p-1.1),P(1,.5,p-1.1),21);for(const s of[0,1])both(P(s,0,A[0][0]),P(s,.5,A[0][0]),P(s,0,p-.8),P(s,.5,p-1.1),21);both(P(0,.5,p-1.1),P(1,.5,p-1.1),P(0,0,p-.8),P(1,0,p-.8),46)})}}
// the ground carried over a tunnel mouth
for(const{s}of D.tun)if(s)for(let i=0;i<s.length-1;i++){const n=s[0].length-1;for(let j=0;j<n;j++)up(s[i][j],s[i+1][j],s[i][j+1],s[i+1][j+1],10);if(s.length>19)for(const i of[0,s.length-1])for(let j=1;j<n-1;j++){const a=s[i][j],b=s[i][j+1];if(Math.min(Math.abs(j-n/2),Math.abs(j+1-n/2))<4)continue;quad4([a[0],a[1]-5,a[2]],a,[b[0],b[1]-5,b[2]],b,21)}if(s.length<20)for(const j of[0,n]){const a=s[i][j],b=s[i+1][j];quad4([a[0],a[1]-5,a[2]],a,[b[0],b[1]-5,b[2]],b,10)}}
