const netPts=[];for(const e of D.net)for(let i=0;i<e[5].length;i+=3)netPts.push(e[5].slice(i,i+3));
// ---------- motorway: road beds, slots, tunnels ----------
const quad4=(a,b,c,d,slot)=>raw([...a,...b,...c,...c,...b,...d],slot);
const ribbon=(P,w,slot,dy,closed,f=()=>true)=>{const n=P.length,nm=i=>{const a=P[closed?(i-1+n)%n:Math.max(0,i-1)],b=P[closed?(i+1)%n:Math.min(n-1,i+1)],x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z)||1;return[-z/l,x/l]},N=P.map((_,i)=>nm(i)),at=(i,s)=>[P[i][0]+N[i][0]*s,P[i][1]+dy,P[i][2]+N[i][1]*s];
for(let i=0;i<(closed?n:n-1);i++){const j=(i+1)%n;if(f(i,j))quad4(at(i,-w/2),at(i,w/2),at(j,-w/2),at(j,w/2),slot)}return at};
// where two carriageways run together there is no wall between them
const beside=(q,p)=>D.lanes.some(l=>{if(l[2]===q)return false;const r=l[2];for(let i=0;i<r.length-4;i+=4){if(Math.abs(r[i]-p[0])>9||Math.abs(r[i+2]-p[2])>9)continue;const x=r[i+4]-r[i],z=r[i+6]-r[i+2],m=x*x+z*z||1,t=Math.max(0,Math.min(1,((p[0]-r[i])*x+(p[2]-r[i+2])*z)/m)),e=Math.hypot(r[i]+x*t-p[0],r[i+2]+z*t-p[2]);if(e<l[0]/2+.75&&Math.abs(r[i+1]-p[1])<2.2)return true}return false});
for(const[w,closed,q]of D.lanes){const P=[];for(let i=0;i<q.length;i+=4)P.push(q.slice(i,i+4));const n=P.length;
const at=ribbon(P,w,11,.1,closed,(i,j)=>P[i][3]!=3||P[j][3]!=3);
// broken white line between two lanes
if(w>6.4){let run=0;for(let i=0;i<(closed?n:n-1);i++){const a=P[i],b=P[(i+1)%n],L=Math.hypot(b[0]-a[0],b[2]-a[2]),x=(b[0]-a[0])/L,z=(b[2]-a[2])/L;for(let s=(9-run)%9;s<L-1;s+=9){const p=t=>[a[0]+x*t,a[1]+(b[1]-a[1])*t/L+.17,a[2]+z*t],u=p(s),v=p(Math.min(L,s+3.4));quad4([u[0]+z*.17,u[1],u[2]-x*.17],[u[0]-z*.17,u[1],u[2]+x*.17],[v[0]+z*.17,v[1],v[2]-x*.17],[v[0]-z*.17,v[1],v[2]+x*.17],33)}run=(run+L)%9}}
for(let i=0;i<(closed?n:n-1);i++){const j=(i+1)%n,A=P[i],B=P[j],e=(k,s,d)=>{const p=at(k,s);return[p[0],P[k][1]+d,p[2]]};
if(A[3]==1&&B[3]==1){const h=5.1,v=w/2+.45;for(const s of[-v,v])quad4(e(i,s,-.4),e(i,s,h),e(j,s,-.4),e(j,s,h),22);quad4(e(i,-v,h),e(i,v,h),e(j,-v,h),e(j,v,h),22)}
// flyovers: slab and parapets
if(A[3]==2||B[3]==2){const v=w/2+.6;quad4(e(i,-v,-1.2),e(i,v,-1.2),e(j,-v,-1.2),e(j,v,-1.2),4);for(const s of[-v,v]){const mid=e(i,s,0),en=e(j,s,0);if(beside(q,[(mid[0]+en[0])/2,(mid[1]+en[1])/2,(mid[2]+en[2])/2]))continue;quad4(e(i,s,-1.2),e(i,s,.95),e(j,s,-1.2),e(j,s,.95),21);const t=s*(1-.35/v);quad4(e(i,t,0),e(i,t,.95),e(j,t,0),e(j,t,.95),21);quad4(e(i,s,.95),e(i,t,.95),e(j,s,.95),e(j,t,.95),21)}}}}
// decks that run together: one surface and soffit, a wall round the outside
for(const d of D.mdk){for(const[h,s]of[[.1,11],[-1.2,4]])raw(d.t.map((v,i)=>i%3==1?v+h:v),s);for(const[sg,p]of d.w){const Q=[];for(let i=0;i<p.length;i+=3)Q.push(p.slice(i,i+3));const n=Q.length,N=Q.map((_,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(n-1,i+1)],x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z)||1;return[-z/l*.35*sg,x/l*.35*sg]}),e=(i,o,y)=>[Q[i][0]+N[i][0]*o,Q[i][1]+y,Q[i][2]+N[i][1]*o];
for(let i=0;i<n-1;i++){const j=i+1;quad4(e(i,0,-1.2),e(i,0,.95),e(j,0,-1.2),e(j,0,.95),21);quad4(e(i,1,0),e(i,1,.95),e(j,1,0),e(j,1,.95),21);quad4(e(i,0,.95),e(i,1,.95),e(j,0,.95),e(j,1,.95),21)}for(const i of[0,n-1])quad4(e(i,0,-1.2),e(i,1,-1.2),e(i,0,.95),e(i,1,.95),21)}}
// upright retaining walls with a parapet along the rim
for(const q of D.slots){const R=[];for(let i=0;i<q.length;i+=7)R.push(q.slice(i,i+7));for(let i=0;i<R.length-1;i++){const a=R[i],b=R[i+1];quad4([a[0],a[6]-.02,a[1]],[a[3],a[6]-.02,a[4]],[b[0],b[6]-.02,b[1]],[b[3],b[6]-.02,b[4]],11);
for(const[o,s]of[[0,-1],[3,1]]){const x=c=>{const l=Math.hypot(c[3]-c[0],c[4]-c[1]);return[(c[3]-c[0])/l*s*.45,(c[4]-c[1])/l*s*.45]},t=c=>c[o+2]+Math.min(1,Math.max(0,c[o+2]-c[6]-.6)),[ax,az]=x(a),[bx,bz]=x(b),I=(c,y)=>[c[o],y,c[o+1]],A=y=>[a[o]+ax,y,a[o+1]+az],B=y=>[b[o]+bx,y,b[o+1]+bz];
quad4(I(a,a[6]-.3),I(a,t(a)),I(b,b[6]-.3),I(b,t(b)),21);quad4(I(a,t(a)),A(t(a)),I(b,t(b)),B(t(b)),21);quad4(A(t(a)),A(a[o+2]-.8),B(t(b)),B(b[o+2]-.8),21)}}}
// tunnel mouths: a wall with an opening for each carriageway and solid masonry only between them
for(const[x,z,X,Z,y,top,op]of D.portals){const L=Math.hypot(X-x,Z-z),K=new Kit,a=-Math.atan2(Z-z,X-x),m=new T.Matrix4().makeRotationY(a).setPosition(x,0,z),bx=(u,v,y0,y1,d=1.1)=>v-u>.05&&K.add(new T.BoxGeometry(v-u,y1-y0,d),new T.Matrix4().makeTranslation((u+v)/2,(y0+y1)/2,0).premultiply(m));
let c=0;for(const[u,v]of op){bx(c,Math.max(c,u),y-.6,y+5.1);c=v}bx(c,L,y-.6,y+5.1);bx(0,L,y+4.9,top+.1);bx(-.3,L+.3,top+.1,top+1.05,1.5);for(const g of K.g)put(g,21)}
// footbridges
for(const q of D.foot){const P=[];for(let i=0;i<q.length;i+=3)P.push(q.slice(i,i+3));const at=ribbon(P,3,13,.02);ribbon(P,3.2,4,-.6);const others=D.foot.filter(o=>o!==q),near_=(x,z)=>others.some(o=>{for(let i=0;i<o.length-3;i+=3){const a=o[i],b=o[i+2],X=o[i+3]-a,Z=o[i+5]-b,t=Math.max(0,Math.min(1,((x-a)*X+(z-b)*Z)/(X*X+Z*Z||1)));if(Math.hypot(x-a-X*t,z-b-Z*t)<1.55)return true}return false});
for(let i=0;i<P.length-1;i++)for(const s of[-1.6,1.6])for(let j=0;j<5;j++){const e=(t,d)=>{const p=at(i,s),r=at(i+1,s);return[p[0]+(r[0]-p[0])*t,P[i][1]+(P[i+1][1]-P[i][1])*t+d,p[2]+(r[2]-p[2])*t]},m=e(j/5+.1,0);if(near_(m[0],m[2]))continue;quad4(e(j/5,-.7),e(j/5,1.15),e(j/5+.2,-.7),e(j/5+.2,1.15),4)}
for(const p of[P[0],P.at(-1)]){const g=ground2(p[0],p[2]);if(p[1]-g>2.2&&!near_(p[0],p[2])&&p[0]!=-117.6&&p[0]!=30.6)box6(p[0],g-2,p[2],3.4,p[1]-g+2,3.4,21)}}

// ---------- railways: ballast, rails, and arches wherever the line stands above the ground ----------
// where one line runs on to another there is no wall between them
const decks=[...D.rails.filter(r=>r.t).map(r=>{const p=[];for(let i=0;i<r.p.length;i+=4)p.push([r.p[i],r.p[i+1],r.p[i+2]]);return{n:r.n,w:r.w/2,p}}),...D.btrack.map(([t,q])=>{const p=[];for(let i=0;i<q.length;i+=3)p.push(q.slice(i,i+3));return{n:'',w:t==4?7.8:6,p}})];
const lapped=(n,q)=>decks.some(d=>{if(d.n===n)return false;for(let i=0;i<d.p.length-1;i++){const a=d.p[i],b=d.p[i+1];if(Math.abs(a[0]-q[0])>30||Math.abs(a[2]-q[2])>30||Math.abs(a[1]-q[1])>2.4)continue;const x=b[0]-a[0],z=b[2]-a[2],l=x*x+z*z||1,t=((q[0]-a[0])*x+(q[2]-a[2])*z)/l;if(t<0||t>1)continue;if(Math.hypot(a[0]+x*t-q[0],a[2]+z*t-q[2])<d.w+.5)return true}return false});
for(const r of D.rails){const P=[],S=[0];for(let i=0;i<r.p.length;i+=4)P.push(r.p.slice(i,i+4));for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][2]-P[i-1][2]));const L=S.at(-1),W=r.w/2;
const N=P.map((_,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z)||1;return[-z/l,x/l]});let hint=0;
const spr=s=>{if(!r.isl)return 0;const[c,,b,d]=r.isl,t=Math.max(0,Math.min(1,(b-Math.abs(s-c))/(b-r.isl[1])));return d*t*t*(3-2*t)};const f=s=>{s=Math.max(0,Math.min(L,s));if(S[hint]>s)hint=0;while(hint<S.length-2&&S[hint+1]<s)hint++;const i=hint,t=(s-S[i])/(S[i+1]-S[i]||1),m=(a,b)=>a+(b-a)*t;return{sp:spr(s),x:m(P[i][0],P[i+1][0]),y:m(P[i][1],P[i+1][1])-.25,z:m(P[i][2],P[i+1][2]),g:m(P[i][3],P[i+1][3]),nx:m(N[i][0],N[i+1][0]),nz:m(N[i][1],N[i+1][1])}};
const pt=(p,o,y)=>{if(p.sp&&Math.abs(o)>.5)o+=Math.sign(o)*p.sp;return[p.x+p.nx*o,y,p.z+p.nz*o]},conc=r.n=='byk',col=conc?4:r.t?46:r.n=='over'?21:2;
const fine_=[];if(r.t&&!r.bk)for(let s=2.5;s<L;s+=2.5){const p=f(s);if(lapped(r.n,pt(p,-W,p.y+.25))||lapped(r.n,pt(p,W,p.y+.25)))fine_.push(s-1.2,s,s+1.2)}
const cuts=[...new Set([0,L,...S,...fine_.filter(s=>s<L),...r.o.flatMap(([a,b,k])=>k==4?[a-2.6,a,(a*3+b)/4,(a+b)/2,(a+b*3)/4,b,b+2.6]:[a,b])])].sort((a,b)=>a-b).filter((v,i,A)=>!i||v-A[i-1]>.02);
for(let i=0;i<cuts.length-1;i++){const a=f(cuts[i]),b=f(cuts[i+1]),mid=(cuts[i]+cuts[i+1])/2,high=!r.bk&&Math.max(a.y-a.g,b.y-b.g)>1.4;
quad4(pt(a,-W,a.y+.05),pt(a,W,a.y+.05),pt(b,-W,b.y+.05),pt(b,W,b.y+.05),r.t?14:11);
if(high)for(const s of[-1,1]){const o=W*s,i_=o-.5*s;const k4=r.o.find(q=>q[2]==4&&mid>q[0]-2.6&&mid<q[1]+2.6);if(k4){const e=o+.3*s;for(const O of[o,i_])quad4(pt(a,O,a.y-.95),pt(a,O,a.y+.35),pt(b,O,b.y-.95),pt(b,O,b.y+.35),8),quad4(pt(b,O,b.y-.95),pt(b,O,b.y+.35),pt(a,O,a.y-.95),pt(a,O,a.y+.35),8);quad4(pt(a,o,a.y+.35),pt(a,i_,a.y+.35),pt(b,o,b.y+.35),pt(b,i_,b.y+.35),49);quad4(pt(a,i_,a.y-.95),pt(a,o,a.y-.95),pt(b,i_,b.y-.95),pt(b,o,b.y-.95),43);for(const h of[.75,1.15])quad4(pt(a,o,a.y+h),pt(a,o,a.y+h+.09),pt(b,o,b.y+h),pt(b,o,b.y+h+.09),65);quad4(pt(a,o,a.y+.35),pt(a,o,a.y+1.2),[pt(a,o,0)[0]+(pt(b,o,0)[0]-pt(a,o,0)[0])*.05,a.y+.35,pt(a,o,0)[2]+(pt(b,o,0)[2]-pt(a,o,0)[2])*.05],[pt(a,o,0)[0]+(pt(b,o,0)[0]-pt(a,o,0)[0])*.05,a.y+1.2,pt(a,o,0)[2]+(pt(b,o,0)[2]-pt(a,o,0)[2])*.05],65);if(mid<k4[0]||mid>k4[1])quad4(pt(a,o,Math.min(a.g,a.y)-2.5),pt(a,o,a.y-.95),pt(b,o,Math.min(b.g,b.y)-2.5),pt(b,o,b.y-.95),4);continue}
const lap=fine_.length&&lapped(r.n,pt(f(mid),o,a.y+.25));if(!lap){quad4(pt(a,o,a.y-1),pt(a,o,a.y+1.15),pt(b,o,b.y-1),pt(b,o,b.y+1.15),col);quad4(pt(a,i_,a.y),pt(a,i_,a.y+1.15),pt(b,i_,b.y),pt(b,i_,b.y+1.15),col);quad4(pt(a,o,a.y+1.15),pt(a,i_,a.y+1.15),pt(b,o,b.y+1.15),pt(b,i_,b.y+1.15),col);if(!conc&&r.t){const e=o+.28*s;quad4(pt(a,e,a.y-.25),pt(a,e,a.y+.1),pt(b,e,b.y-.25),pt(b,e,b.y+.1),41);quad4(pt(a,o,a.y+.1),pt(a,e,a.y+.1),pt(b,o,b.y+.1),pt(b,e,b.y+.1),41)}}else quad4(pt(a,o,a.y-1),pt(a,o,a.y),pt(b,o,b.y-1),pt(b,o,b.y),col);
if(!r.o.some(([u,v])=>mid>u&&mid<v))quad4(pt(a,o,Math.min(a.g,a.y)-2.5),pt(a,o,a.y-1),pt(b,o,Math.min(b.g,b.y)-2.5),pt(b,o,b.y-1),col)}}
for(const[u,v,k]of r.o){if(k==4){const A=f(u),B=f(v);for(const[p,q]of[[A,1],[B,-1]]){quad4(pt(p,-W,p.g-1.5),pt(p,W,p.g-1.5),pt(p,-W,p.y-.7),pt(p,W,p.y-.7),4);quad4(pt(p,W,p.g-1.5),pt(p,-W,p.g-1.5),pt(p,W,p.y-.7),pt(p,-W,p.y-.7),4)}quad4(pt(A,-W,A.y-.7),pt(A,W,A.y-.7),pt(B,-W,B.y-.7),pt(B,W,B.y-.7),43);quad4(pt(A,W,A.y-.7),pt(A,-W,A.y-.7),pt(B,W,B.y-.7),pt(B,-W,B.y-.7),43);continue}const n=k==1?1:k==3?Math.ceil((v-u)/7):k>=2?12:10,A=f(u),B=f(v),top=p=>p.y-1,crown=k==1||k==3?1.3:1.25,H=Math.min(A.y-A.g,B.y-B.g)-crown,half=(v-u)/2,rise=k==1||k==3?0:Math.min(half,H*.62,k==2?half*.42:99),curve=(p,t)=>p.y-crown-rise+rise*Math.sqrt(Math.max(0,1-(2*t-1)**2));
const q=[];for(let i=0;i<=n;i++){const t=(1-Math.cos(Math.PI*i/n))/2,p=f(u+(v-u)*t);q.push([p,curve(p,t)])}
for(const[p,s]of[[A,1],[B,-1]])quad4(pt(p,-W,p.g-2.5),pt(p,W,p.g-2.5),pt(p,-W,p.y-crown-rise),pt(p,W,p.y-crown-rise),col);
for(let i=0;i<n;i++){const[a,ya]=q[i],[b,yb]=q[i+1];
if(k==2){// Ouseburn: iron ribs under a plain deck
quad4(pt(a,-W,a.y-1.2),pt(a,W,a.y-1.2),pt(b,-W,b.y-1.2),pt(b,W,b.y-1.2),16);for(const s of[-W,0,W]){quad4(pt(a,s,ya-.9),pt(a,s,ya+.1),pt(b,s,yb-.9),pt(b,s,yb+.1),16);quad4(pt(a,s,a.y-1.6),pt(a,s,a.y-.9),pt(b,s,b.y-1.6),pt(b,s,b.y-.9),16);if(i)quad4([a.x+a.nx*s-.25*a.nz,ya-.2,a.z+a.nz*s+.25*a.nx],[a.x+a.nx*s-.25*a.nz,a.y-1,a.z+a.nz*s+.25*a.nx],[a.x+a.nx*s+.25*a.nz,ya-.2,a.z+a.nz*s-.25*a.nx],[a.x+a.nx*s+.25*a.nz,a.y-1,a.z+a.nz*s-.25*a.nx],16)}}
else{for(const s of[-W,W])quad4(pt(a,s,ya),pt(a,s,top(a)),pt(b,s,yb),pt(b,s,top(b)),k==1?4:col);quad4(pt(a,-W,ya),pt(a,W,ya),pt(b,-W,yb),pt(b,W,yb),k==1?4:col)}}}
// what goes on under the arches: a dressed ring of stone, and shops and workshops filling the ones no street runs through
if(r.t&&!conc)for(const[u,v,k]of r.o){if(k>1)continue;const c=(u+v)/2,M_=f(c),half=(v-u)/2,g0=M_.g,crown=k?1.3:1.25,H=M_.y-M_.g-crown,rise=k?0:Math.min(half,H*.62),sy=M_.y-crown-rise;if(H<3||k)continue;
for(const s of[-1,1]){const E_=(t,o,d)=>pt(f(c-(half+o)*Math.cos(Math.PI*t)),s*(W+d),sy+(rise+o)*Math.sin(Math.PI*t));for(let i=0;i<11;i++)quad4(E_(i/11,0,.09),E_(i/11,.75,.09),E_((i+1)/11,0,.09),E_((i+1)/11,.75,.09),i%2?41:40)}
if(v-u>13||netPts.some(p=>Math.hypot(p[0]-M_.x,p[2]-M_.z)<W+3.5&&Math.abs((p[0]-M_.x)*M_.nz-(p[2]-M_.z)*M_.nx)<half+1&&p[1]<M_.y-3))continue;
if(M_.x>-350&&M_.x<-235&&M_.z>-170&&M_.z<-20)continue;/* plain open arches round the castle: no shops there */
if(M_.x<-200&&M_.z>430)continue;/* nor under the approach to the King Edward Bridge on the Gateshead bank */
const h=hash(M_.x,M_.z);if(h>(r.n=='west'||r.n=='hln'?1:.5))continue;
for(const s of[-1,1]){const hs=hash(M_.x+s*3,M_.z),cv=t=>sy+rise*Math.sqrt(Math.max(0,1-(2*t-1)**2)),F=(t,Y,d)=>pt(f(u+(v-u)*t),s*(W-.6+d),Y),R4=(t0,t1,y0,y1,d,slot)=>quad4(F(t0,y0,d),F(t0,y1,d),F(t1,y0,d),F(t1,y1,d),slot);
const sc=[16,31,22,24,32,3][hs*6|0],sh=Math.max(2.5,Math.min(3.1,sy-g0-.3)),y1=g0+sh,y2=y1+.75;
for(let i=0;i<12;i++){const a=(1-Math.cos(Math.PI*i/12))/2,b=(1-Math.cos(Math.PI*(i+1)/12))/2;quad4(F(a,g0-1.5,0),F(a,cv(a),0),F(b,g0-1.5,0),F(b,cv(b),0),hs<.18?46:22)}
if(hs<.18){R4(.22,.78,g0-1,g0+3.3,.08,sc);for(let i=1;i<6;i++)R4(.22,.78,g0+i*.55,g0+i*.55+.07,.12,24);continue}
R4(.01,.99,g0-1,g0+.55,.14,sc);R4(.04,.96,g0+.55,y1,.05,23);R4(.41,.57,g0-1,y1,.12,24);R4(.44,.54,g0+.9,y1-.35,.16,23);
for(const t of[.02,.21,.4,.58,.77,.975])R4(t-.012,t+.012,g0-.5,y1,.18,sc);
R4(.005,.995,y1,y2,.22,sc);for(let i=0;i<9;i++)if((hs*977+i*7.3)%3>.7)R4(.26+i*.054,.297+i*.054,y1+.24,y1+.5,.27,sc==3||sc==32?24:33);R4(0,1,y2,y2+.12,.3,33);
for(const t of[.14,.32,.5,.68,.86])if(cv(t)>y2+.4)R4(t-.008,t+.008,y2,cv(t)-.05,.1,hs<.6?33:24);
for(const q of[.38,.72]){const Y=y2+(sy+rise-y2)*q,e=Y>sy?Math.sqrt(Math.max(0,1-((Y-sy)/rise)**2)):1;if(sy+rise-y2>1)R4(.5-e/2+.01,.5+e/2-.01,Y-.06,Y+.06,.1,hs<.6?33:24)}}}
// sleepers and two rails for every track
const off=r.n=='cw'||r.n=='cx'?[-1.9]:r.n=='gst'||r.n=='gsb'?[0]:r.t==4?[-5.7,-1.9,1.9,5.7]:r.t==2?[-1.9,1.9]:r.t?[0]:[];
for(const o of off){for(let i=0;i<P.length-1;i++)for(const g of[-.8,.8]){const a=f(S[i]+.001),b=f(S[i+1]-.001);quad4(pt(a,o+g-.13,a.y+.3),pt(a,o+g+.13,a.y+.3),pt(b,o+g-.13,b.y+.3),pt(b,o+g+.13,b.y+.3),24)}
for(let s=1;s<L;s+=2.6){const a=f(s),b=f(s+.5);quad4(pt(a,o-1.3,a.y+.18),pt(a,o+1.3,a.y+.18),pt(b,o-1.3,b.y+.18),pt(b,o+1.3,b.y+.18),20)}}}

for(const[t,q]of D.btrack){const P=[];for(let i=0;i<q.length;i+=3)P.push(q.slice(i,i+3));ribbon(P,t==4?15.6:9.6,14,.02);for(const o of t==4?[-5.7,-1.9,1.9,5.7]:[-1.9,1.9])for(const g of[-.8,.8]){const R=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z)||1;return[p[0]-z/l*(o+g),p[1],p[2]+x/l*(o+g)]});ribbon(R,.26,24,.14)}}

// ---------- town wall, Castle Keep, Black Gate ----------
const lay=(K,slot)=>{for(const g of K.g)put(g,slot)};
{const K=new Kit;for(const[h,...q]of D.walls){const P=[];for(let i=0;i<q.length;i+=3)P.push(q.slice(i,i+3));for(let i=0;i<P.length-1;i++){const[x,z,a]=P[i],[X,Z,b]=P[i+1],L=Math.hypot(X-x,Z-z),dx=(X-x)/L,dz=(Z-z)/L,c=(a+b)/2,rag=.5*Math.sin(i*2.3)+.35*Math.sin(i*.9),t=c+h-1.3+rag;
K.beam(V(x-dx*.2,(c-3+t)/2,z-dz*.2),V(X+dx*.2,(c-3+t)/2,Z+dz*.2),2.1,t-c+3);for(let s=.6;s<L-.4;s+=2.1)if((i*7+s*3|0)%5)K.beam(V(x+dx*s+dz*.75,t+.55,z+dz*s-dx*.75),V(x+dx*(s+1.2)+dz*.75,t+.55,z+dz*(s+1.2)-dx*.75),.5,1.2)}}
for(const[n,x,z,g,r,h]of D.towers){K.add(new T.CylinderGeometry(r,r*1.06,h+3,14),new T.Matrix4().makeTranslation(x,g+h/2-1.5,z));for(let i=0;i<11;i++){const a=i/11*6.283;K.box(x+Math.cos(a)*(r-.3),g+h,z+Math.sin(a)*(r-.3),.9,1,.9)}}lay(K,21)}
{const[x,z,g]=D.keep,K=new Kit,O=new Kit,at=(a,y,b,w,h,d)=>K.box(x+a,g+y,z+b,w,h,d);
// a square Norman tower: battered foot, clasping corner turrets, mid buttresses, battlements, forebuilding on the east
at(0,-2,0,20.4,4.4,18.6);at(0,2,0,18.6,19.4,16.8);
for(const i of[-1,1])for(const j of[-1,1]){at(i*7.6,2,j*6.7,5,22.6,5);for(const a of[-1.9,0,1.9])for(const b of[-1.9,0,1.9])if(a||b)at(i*7.6+a,24.6,j*6.7+b,1.1,1.15,1.1)}
for(const s of[-1,1]){at(0,2,s*8.7,2.6,19.4,.9);at(s*9.6,2,0,.9,19.4,2.6);for(let a=-4;a<=4;a+=2)at(a,21.4,s*8.1,1.15,1.3,.7);for(let b=-3.2;b<=3.2;b+=2.13)at(s*9,21.4,b,.7,1.3,1.15)}
at(12.2,-2,-.5,5.4,11.5,16.5);at(12.2,9.5,-6.4,5.4,4,4.6);for(let b=-3;b<8;b+=2)at(14.6,9.5,b,.6,1,1.1);for(let i=0;i<9;i++)at(16,-1,8-i*1.4,2.3,1+i*.75,1.4);
lay(K,21);const sl=(a,y,b,w,h,d)=>O.box(x+a,g+y,z+b,w,h,d);for(const s of[-1,1])for(const a of[-3,3]){for(const y of[5.5,11,16.5])sl(a,y,s*8.45,y>12?1.3:.7,y>12?2.4:1.8,.2);for(const y of[6,11.5,16.5])if(s<0||y>12)sl(s*9.35,y,a,.2,2,y>12?1.2:.7)}sl(0,3,8.95+.2,.1,.1,.1);sl(15,1,-7,.2,3,1.6);lay(O,22);
const Fl=new Kit;Fl.box(x-7.6,g+25,z-6.7,.18,8,.18);lay(Fl,24);const G=new Kit;G.box(x-5.7,g+30.6,z-6.7,3.6,2.2,.12);lay(G,1)}
{const[x,z,g]=D.gate,a=.42,R=new T.Matrix4().makeRotationY(a).setPosition(x,g,z),mk=(slot,f)=>{const K=new Kit;f(K);for(const q of K.g){q.applyMatrix4(R);put(q,slot)}};
mk(21,K=>{for(const s of[-1,1])K.add(new T.CylinderGeometry(4.6,4.9,12,16),new T.Matrix4().makeTranslation(-3.5,4,s*4.9));K.box(2.5,-2,-5,10,12,6.4).box(2.5,-2,5,10,12,6.4).box(1,5,0,11,5,5)});
mk(24,K=>K.box(-3.6,-1,0,8,6,3.4));mk(2,K=>K.box(.4,10,0,14.4,5,16.6));mk(6,K=>K.add(new T.CylinderGeometry(.35,.7071,1,4,1).rotateY(Math.PI/4).scale(15.6,5.4,18),new T.Matrix4().makeTranslation(.4,17.6,0)));
mk(22,K=>{for(const s of[-1,1])for(const b of[-5,-1.7,1.7,5]){K.box(.4+s*7.25,11.6,b,.15,2,1.5)}for(const s of[-1,1])for(const b of[-4,0,4])K.box(.4+b,11.6,s*8.35,1.5,2,.15);for(const s of[-1,1])K.box(-8.2,4,s*4.9,.3,2.2,.6)})}

// ---------- Central Station: every running line, platforms shaped between them, and the curved train shed ----------
for(const q of D.yard){const P=[];for(let i=0;i<q.length;i+=3)P.push(q.slice(i,i+3));const n=P.length,N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z)||1;return[-z/l,x/l]}),at=(i,o,d)=>[P[i][0]+N[i][0]*o,P[i][1]+d,P[i][2]+N[i][1]*o];
for(let i=0;i<n-1;i++){for(const g of[-.8,.8])quad4(at(i,g-.13,.05),at(i,g+.13,.05),at(i+1,g-.13,.05),at(i+1,g+.13,.05),24);const L=Math.hypot(P[i+1][0]-P[i][0],P[i+1][2]-P[i][2]),k=Math.max(1,Math.round(L/2.6)),m=(o,t)=>{const a=at(i,o,-.08),b=at(i+1,o,-.08);return a.map((v,c)=>v+(b[c]-v)*t)};for(let j=0;j<k;j++){const t=j/k,u=t+.5/L;quad4(m(-1.3,t),m(1.3,t),m(-1.3,u),m(1.3,u),20)}}}
for(const[y,...R]of D.plat){const top=y+1.05,rs=R.map(r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push(new T.Vector2(r[i],r[i+1]));return o});const all=rs.flat(),tri=T.ShapeUtils.triangulateShape(rs[0],rs.slice(1)),p=[];for(const t of tri)for(const k of t)p.push(all[k].x,top,all[k].y);raw(p,13);
for(const r of rs)for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];quad4([a.x,y-1,a.y],[a.x,top,a.y],[b.x,y-1,b.y],[b.x,top,b.y],21)}
// pale edge line
const r=rs[0];let ar=0;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];ar+=a.x*b.y-b.x*a.y}const sg=ar>0?1:-1;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],L=Math.hypot(b.x-a.x,b.y-a.y);if(L<3)continue;const nx=-(b.y-a.y)/L*sg,nz=(b.x-a.x)/L*sg;quad4([a.x+nx*.5,top+.04,a.y+nz*.5],[a.x+nx*.85,top+.04,a.y+nz*.85],[b.x+nx*.5,top+.04,b.y+nz*.5],[b.x+nx*.85,top+.04,b.y+nz*.85],33)}}
{const[A,B]=D.shed,g0=33.4,along=(P,t)=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const s=t*L.at(-1);let i=0;while(i<P.length-2&&L[i+1]<s)i++;const f=(s-L[i])/(L[i+1]-L[i]);return[P[i][0]+(P[i+1][0]-P[i][0])*f,P[i][1]+(P[i+1][1]-P[i][1])*f]};
// where each valley falls between the north and south edges, at the west end, middle and east end
const F0=[0,.22,.44,.6,.7,1],F1=[0,.19,.385,.575,.775,1],F2=[0,.19,.43,.63,.71,1],fr=(t,b)=>F0[b]*(1-t)*(1-2*t)+F1[b]*4*t*(1-t)+F2[b]*t*(2*t-1);
const n=24,v=5,m=8,sp=(t,s)=>{const a=along(A,t),b=along(B,t);return[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s]};
const p=(t,b,k,y)=>{const f=fr(t,b),g=fr(t,b+1),a=sp(t,f),c=sp(t,g),q=sp(t,f+(g-f)*(1-Math.cos(Math.PI*k/m))/2);return[q[0],y??41+Math.min(7,.36*Math.hypot(c[0]-a[0],c[1]-a[1]))*Math.sin(Math.PI*k/m),q[1]]};
for(let b=0;b<v;b++){for(let i=0;i<n;i++)for(let k=0;k<m;k++)quad4(p(i/n,b,k),p(i/n,b,k+1),p((i+1)/n,b,k),p((i+1)/n,b,k+1),k==3||k==4?35:5);
for(const t of[0,1])for(let k=0;k<m;k++)quad4(p(t,b,k,40.6),p(t,b,k),p(t,b,k+1,40.6),p(t,b,k+1),35)}
const rail=D.yard.flatMap(q=>{const o=[];for(let i=0;i<q.length-5;i+=3)for(const f of[0,.5])o.push([q[i]+(q[i+3]-q[i])*f,q[i+2]+(q[i+5]-q[i+2])*f]);return o}),clearT=q=>rail.every(r=>Math.hypot(r[0]-q[0],r[1]-q[1])>2.4);
for(let b=0;b<=v;b++)for(let i=0;i<=n;i+=2){let q;for(const d of[0,.012,-.012,.025,-.025,.04,-.04,.055,-.055]){q=sp(i/n,Math.min(1,Math.max(0,fr(i/n,b)+d)));if(clearT(q))break;q=null}if(q)box6(q[0],g0-1,q[1],.6,8.7,.6,16)}
for(let b=0;b<=v;b++)for(let i=0;i<n;i++){const a=sp(i/n,fr(i/n,b)),c=sp((i+1)/n,fr((i+1)/n,b));quad4([a[0],40.2,a[1]],[a[0],41.2,a[1]],[c[0],40.2,c[1]],[c[0],41.2,c[1]],16)}}
// ridged canopies over the platforms outside
for(const[W_,...q]of D.fingers){const P=[];for(let i=0;i<q.length;i+=2)P.push([q[i],38.2,q[i+1]]);const n=P.length,nm=i=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z)||1;return[-z/l,x/l]},at=(i,o,y)=>{const N=nm(i);return[P[i][0]+N[0]*o,y,P[i][2]+N[1]*o]};
for(let i=0;i<n-1;i++){for(const s of[-1,1]){quad4(at(i,s*W_/2,38),at(i,0,39.6),at(i+1,s*W_/2,38),at(i+1,0,39.6),5);quad4(at(i,s*W_/2,37.5),at(i,s*W_/2,38.05),at(i+1,s*W_/2,37.5),at(i+1,s*W_/2,38.05),33)}if(i%3==1)box6(P[i][0],33.4,P[i][2],.4,5.9,.4,16)}
for(const i of[0,n-1])raw([...at(i,-W_/2,37.6),...at(i,0,39.6),...at(i,W_/2,37.6)],33)}

// ---------- railway tunnels: a stone portal, wing walls down the cutting, and a dark bore behind ----------
for(const{w:W_,m:[x,y0,z,dx,dz],top:tp,b:bq,s:own}of D.tun){const y=y0-.25,a=W_/2-.35,sp=y+2.3,cr=y+4.75,hw=W_/2+(own?2.4:4.6),low=tp<y+4.6,hi=Math.max(tp,y+5.2)+1,R=new T.Matrix4().makeRotationY(Math.atan2(dx,dz)).setPosition(x,0,z),lay=(g,slot)=>{g.applyMatrix4(R);put(g,slot)},bx=(X,Y,Z,w,h,d,s)=>{const g=new T.BoxGeometry(w,h,d);g.translate(X,Y+h/2,Z);lay(g,s)};
const arch=(p,o)=>{p.moveTo(-a-o,y-1.6);p.lineTo(-a-o,sp);for(let i=1;i<=14;i++){const t=Math.PI*(1-i/14);p.lineTo((a+o)*Math.cos(t),sp+(cr-sp+o)*Math.sin(t))}p.lineTo(a+o,y-1.6);p.closePath()};
const f=new T.Shape();f.moveTo(-hw,y-1.6);f.lineTo(hw,y-1.6);f.lineTo(hw,hi);f.lineTo(-hw,hi);f.closePath();const h=new T.Path();arch(h,0);f.holes.push(h);
let g=new T.ExtrudeGeometry(f,{depth:1.5,bevelEnabled:false});g.translate(0,0,-1.3);lay(g,21);
const v=new T.Shape();arch(v,.75);const vh=new T.Path();arch(vh,0);v.holes.push(vh);g=new T.ExtrudeGeometry(v,{depth:.35,bevelEnabled:false});g.translate(0,0,.2);lay(g,0);
own?bx(0,y-1,-1.6,a*2+.6,cr-y+1.6,.2,24):bx(0,hi-1.15,-5.2,W_+2.4,.6,10.6,21);bx(0,hi-1.25,.35,hw*2+.5,.4,.7,0);bx(0,hi,-.5,hw*2+.6,.35,2,0);for(const s of[-1,1])bx(s*(a+2.1),y-1.6,.35,1.2,hi-y+.6,.7,21);
if(low){for(const s of[-1,1])bx(s*(hw-1.2),y-1.6,-6.5,2.4,hi-y+1.6,11,21);bx(0,cr+.2,-6.5,hw*2,hi-cr-.2,11,21)}
// wing walls run down the cutting on each side
const P=(u,Y,d)=>[x+dz*u+dx*d,Y,z-dx*u+dz*d];if(!low)for(const s of[-1,1]){const A=s*(W_/2+1.2),B=s*(W_/2+3.6),h0=hi-1.1,h1=y+1.1,D1=10;quad4(P(A,y-2,.2),P(A,h0,.2),P(B,y-2,D1),P(B,h1,D1),21);quad4(P(A,h0,.2),P(A+s*.8,h0,.2),P(B,h1,D1),P(B+s*.8,h1,D1),0);quad4(P(A+s*.8,h0,.2),P(A+s*.8,y-2,.2),P(B+s*.8,h1,D1),P(B+s*.8,y-2,D1),21)}
// bore
const B=[];for(let i=0;i<bq.length;i+=3)B.push(bq.slice(i,i+3));const n=B.length,N=B.map((_,i)=>{const p=B[Math.max(0,i-1)],q=B[Math.min(n-1,i+1)],X=q[0]-p[0],Z=q[2]-p[2],l=Math.hypot(X,Z)||1;return[-Z/l,X/l]}),pr=[[-a,-.4],[-a,2.3]];for(let i=1;i<=8;i++){const t=Math.PI*(1-i/8);pr.push([a*Math.cos(t),2.3+2.45*Math.sin(t)])}pr.push([a,-.4]);
const e=(i,k)=>[B[i][0]+N[i][0]*pr[k][0],B[i][1]-.25+pr[k][1],B[i][2]+N[i][1]*pr[k][0]];for(let i=0;i<n-1;i++){for(let k=0;k<pr.length-1;k++)quad4(e(i,k),e(i,k+1),e(i+1,k),e(i+1,k+1),i?24:22);quad4(e(i,0),e(i,pr.length-1),e(i+1,0),e(i+1,pr.length-1),i<2?14:i<3?20:24);
for(const o of W_>7?[-1.9,1.9]:[0])if(i<3)for(const s of[-.8,.8]){const q=(j,u)=>[B[j][0]+N[j][0]*(o+s+u),B[j][1]+.05,B[j][2]+N[j][1]*(o+s+u)];quad4(q(i,-.13),q(i,.13),q(i+1,-.13),q(i+1,.13),24)}}
const L=n-1;for(let k=0;k<pr.length-2;k++)quad4(e(L,0),e(L,k),e(L,0),e(L,k+1),24)}
// ---------- streets: centre lines and pedestrian crossings ----------
const lift=(x,y,z)=>Math.max(y,Math.min(y+.45,ground(gx1(x),gz1(z))))+.16;
for(const[a,b,one,W_,k,p]of D.net){if(!(k>1)||one||W_<7.4)continue;let run=0;for(let i=0;i<p.length-5;i+=3){const L=Math.hypot(p[i+3]-p[i],p[i+5]-p[i+2]);if(L<.05)continue;const x=(p[i+3]-p[i])/L,z=(p[i+5]-p[i+2])/L;for(let s=(8-run)%8;s<L-.8;s+=8){const e=Math.min(L,s+3),P=(t,o)=>{const X=p[i]+x*t-z*o,Z=p[i+2]+z*t+x*o;return[X,lift(X,p[i+1]+(p[i+4]-p[i+1])*t/L,Z),Z]};quad4(P(s,-.13),P(s,.13),P(e,-.13),P(e,.13),33)}run=(run+L)%8}}
for(let i=0;i<D.zeb.length;i+=6){const[x,y,z,dx,dz,W_]=D.zeb.slice(i,i+6),n=Math.floor((W_-.4)/1.15);for(let k=0;k<n;k++){const o=(k-(n-1)/2)*1.15,P=(t,u)=>{const X=x+dx*t-dz*(o+u),Z=z+dz*t+dx*(o+u);return[X,lift(X,y,Z)+.03,Z]};quad4(P(-1.7,-.33),P(-1.7,.33),P(1.7,-.33),P(1.7,.33),33)}
for(const s of[-1,1]){const X=x-dz*s*(W_/2+.8)+dx*2.1*s,Z=z+dx*s*(W_/2+.8)+dz*2.1*s;for(let j=0;j<4;j++)box6(X,y-.2+j*.8,Z,.22,.8,.22,j%2?24:33);const g=new T.IcosahedronGeometry(.42,1);g.translate(X,y+3.3,Z);put(g,32)}}
// ---------- the wall along Forth Street ----------
for(const q of D.forth){for(let i=0;i<q.length-2;i+=2){const[x,z,X,Z]=q.slice(i,i+4),L=Math.hypot(X-x,Z-z),nx=-(Z-z)/L,nz=(X-x)/L,s=-1;if(q.length>100)quad4([x-nx*s*.5,33.3,z-nz*s*.5],[x-nx*s*4,33.25,z-nz*s*4],[X-nx*s*.5,33.3,Z-nz*s*.5],[X-nx*s*4,33.25,Z-nz*s*4],14);const g=(x,z)=>Math.min(33,ground(gx1(x+nx*s*7),gz1(z+nz*s*7)));quad4([x,g(x,z)-2,z],[x,34.7,z],[X,g(X,Z)-2,Z],[X,34.7,Z],21);quad4([x,34.7,z],[x-nx*s*.6,34.7,z-nz*s*.6],[X,34.7,Z],[X-nx*s*.6,34.7,Z-nz*s*.6],0);quad4([x-nx*s*.6,33,z-nz*s*.6],[x-nx*s*.6,34.7,z-nz*s*.6],[X-nx*s*.6,33,Z-nz*s*.6],[X-nx*s*.6,34.7,Z-nz*s*.6],21)}
// blind arches between stone piers, and a railing along the top
const D_=[0];for(let i=2;i<q.length;i+=2)D_.push(D_.at(-1)+Math.hypot(q[i]-q[i-2],q[i+1]-q[i-1]));const pt=d=>{let i=0;while(i<D_.length-2&&d>D_[i+1])i++;const L=D_[i+1]-D_[i]||1,t=(d-D_[i])/L,ux=(q[i*2+2]-q[i*2])/L,uz=(q[i*2+3]-q[i*2+1])/L;return{x:q[i*2]+ux*L*t,z:q[i*2+1]+uz*L*t,ox:uz,oz:-ux}},N_=Math.round(D_.at(-1)/7.6),B_=D_.at(-1)/N_;if(N_<4)continue;const rail=new Kit,pier=new Kit;
for(let b=0;b<N_;b++){const at_=(d,o,y)=>{const p=pt(d);return[p.x+p.ox*o,y,p.z+p.oz*o]},d0=b*B_,m=at_(d0+B_/2,5,0),g=Math.min(ground(gx1(m[0]),gz1(m[2])),33),e=at_(d0,.25,0);pier.beam(V(e[0],g-1.5,e[2]),V(e[0],34.9,e[2]),1.15,.6);
for(let k=0;k<4;k++){const r=at_(d0+k*B_/4,-.3,0);rail.beam(V(r[0],34.7,r[2]),V(r[0],36,r[2]),.09,.09)}for(const y of[35.2,36]){const r=at_(d0,-.3,y),s=at_(d0+B_,-.3,y);rail.beam(V(...r),V(...s),.08,.08)}
if(34.7-g<3.2)continue;const top=33.7,rad=Math.min(2.7,(top-g)*.62),sp=top-rad,c=d0+B_/2,A=(r,k)=>{const a=k/12*Math.PI;return[c-Math.cos(a)*r,sp+Math.sin(a)*r]};
for(let k=0;k<12;k++){const[a,y]=A(rad,k),[a1,y1]=A(rad,k+1),[A0,Y0]=A(rad+.42,k),[A1,Y1]=A(rad+.42,k+1);quad4(at_(a,.12,g-1.5),at_(a1,.12,g-1.5),at_(a,.12,y),at_(a1,.12,y1),b%5==2?17:45);quad4(at_(a,.2,y),at_(a1,.2,y1),at_(A0,.2,Y0),at_(A1,.2,Y1),0)}
// shops and workshops in the arches behind the station
const wf=D.cuts.find(f=>f.n=='wall'),gs=Math.max(g,...[-1.5,0,1.5].map(k=>{const p=at_(c+k,4.5,0),v=wf.h[Math.round((p[2]-wf.z)/wf.s)*wf.nx+Math.round((p[0]-wf.x)/wf.s)]/10;return v>0?v:g}));if(m[0]<-750||top-gs<3)continue;const fine=f=>{const b=band;band='N';f();band=b},hs=hash(m[0],m[2]),sc=[16,31,24,61,32,3][hs*6|0],lt=sc==3||sc==32?24:33,y1=gs+Math.min(2.7,Math.max(2.2,sp-gs)),y2=y1+.65,wd=y=>y>sp?Math.sqrt(Math.max(0,rad*rad-(y-sp)**2)):rad,R4=(u,v,y,Y,o,slot)=>quad4(at_(c+u,o,y),at_(c+u,o,Y),at_(c+v,o,y),at_(c+v,o,Y),slot),W=Math.min(wd(y2),rad-.05);
for(let k=0;k<12;k++){const[a,y]=A(rad-.02,k),[a1,Y]=A(rad-.02,k+1);if(Math.max(y,Y)>y1)quad4(at_(a,.14,Math.min(y,y1)),at_(a1,.14,Math.min(Y,y1)),at_(a,.14,y),at_(a1,.14,Y),22)}
const shut=hs*37%1<.2;for(let k=0;k<12;k++){const[a,y]=A(rad-.02,k),[a1,Y]=A(rad-.02,k+1);quad4(at_(a,.15,gs-1),at_(a1,.15,gs-1),at_(a,.15,Math.min(y,y1)),at_(a1,.15,Math.min(Y,y1)),shut?sc:23)}
if(shut){fine(()=>{for(let i=1;i<5;i++)R4(-W,W,gs+i*.5,gs+i*.5+.07,.2,24)})}
else{const V_=wd(gs+.5)-.05;R4(-V_,V_,gs-1,gs+.5,.22,sc);R4(-.55,.55,gs-1,y1,.22,24);for(const t of[-1,-.5,-.24,.24,.5,1])R4(t*(W-.1)-.08,t*(W-.1)+.08,gs-.5,y1,.26,sc)}
R4(-W,W,y1,y2,.3,sc);fine(()=>{for(let i=0;i<8;i++)if((hs*977+i*7.3)%3>.7)R4(-1.3+i*.33,-1.08+i*.33,y1+.2,y1+.45,.34,lt);for(const u of[-.5,0,.5])if(sp+Math.sqrt(rad*rad*(1-u*u))>y2+.4)R4(u*rad-.05,u*rad+.05,y2,sp+rad*Math.sqrt(1-u*u)-.05,.2,33)})}
for(const g of pier.g)put(g,21);for(const g of rail.g)put(g,24)}
// ---------- the big block over the roundabout: fins, floor bands, parapet ----------
for(const bi of D.fin){const[lo,hi,,A,r]=D.b[bi],n=r.length/2,tall=hi-lo>12;let cx=0,cz=0;for(let i=0;i<n;i++){cx+=r[i*2]/n;cz+=r[i*2+1]/n}
for(let i=0;i<n;i++){const j=(i+1)%n,x=r[i*2],z=r[i*2+1],X=r[j*2],Z=r[j*2+1],L=Math.hypot(X-x,Z-z);if(L<1)continue;const dx=(X-x)/L,dz=(Z-z)/L;let ox=dz,oz=-dx;let a=0;for(let q=0;q<n;q++){const t=(q+1)%n;a+=r[q*2]*r[t*2+1]-r[t*2]*r[q*2+1]}if(a<0){ox=-ox;oz=-oz}
const K=(u,v,y0,y1,d0,d1,slot)=>{const c=(u+v)/2,o=(d0+d1)/2,g=new T.BoxGeometry(v-u,y1-y0,d1-d0);g.rotateY(-Math.atan2(dz,dx));g.translate(x+dx*c+ox*o,(y0+y1)/2,z+dz*c+oz*o);put(g,slot)};
K(-.2,L+.2,hi-.2,hi+1.1,-.3,.45,33);if(tall){const k=Math.max(1,Math.round(L/2.7));for(let u=0;u<=k;u++)K(L*u/k-.17,L*u/k+.17,lo+1.2,hi,0,.7,4);for(let y=lo+4.6;y<hi-2;y+=3.4)K(0,L,y,y+.55,0,.35,4)}else{K(-.3,L+.3,lo-.2,lo+.7,-.2,.9,33)}}}
// ---------- castle precinct ----------
for(const[W_,...q]of D.stairs){const P=[];for(let i=0;i<q.length;i+=3)P.push(q.slice(i,i+3));for(let i=1;i<P.length;i++)P[i][1]=Math.min(P[i][1],P[i-1][1]);const a=P[0],b=P.at(-1),L=Math.hypot(b[0]-a[0],b[2]-a[2]),dx=(b[0]-a[0])/L,dz=(b[2]-a[2])/L,an=-Math.atan2(dz,dx);
for(let i=0;i<P.length;i++){const[x,y,z]=P[i],g=(o,w,h,s,l=1.15)=>{const k=new T.BoxGeometry(l,h+2,w);k.rotateY(an);k.translate(x-dz*o,y+(h-2)/2+.25,z+dx*o);put(k,s)};g(0,W_,.12,i%2?21:0);if(i%2==0)for(const s of[-1,1])g(s*(W_/2+.25),.45,1.1,21,2.35)}}
{const[x,z,deg,g]=D.moot,R=new T.Matrix4().makeRotationY(-deg*Math.PI/180).setPosition(x,g,z),mk=(slot,f)=>{const K=new Kit;f(K);for(const q of K.g){q.applyMatrix4(R);put(q,slot)}};
// Greek temple front on each long side
mk(0,K=>{K.box(0,-3,0,47,4.2,22.5).box(0,1,0,44,10,16.5).box(0,11,0,45.5,1.7,18.4).box(0,12.7,0,44,.8,17);for(const s of[-1,1]){K.box(0,1,s*9.2,16.5,.5,5);for(let i=0;i<6;i++)K.add(new T.CylinderGeometry(.62,.8,9.2,12),new T.Matrix4().makeTranslation(-7+i*2.8,6.1,s*10.6));K.box(0,10.7,s*9.6,17,2,4.6);const h=new T.Shape();h.moveTo(-8.8,0);h.lineTo(8.8,0);h.lineTo(0,3.1);K.add(new T.ExtrudeGeometry(h,{depth:4.6,bevelEnabled:false}),new T.Matrix4().makeTranslation(0,12.7,s*9.6-2.3))}for(const u of[-18,-12,12,18])for(const s of[-1,1])K.box(u,1,s*8.4,1.1,10,.5)});
mk(5,K=>K.add(new T.CylinderGeometry(.35,.7071,1,4,1).rotateY(Math.PI/4).scale(43,3.4,16),new T.Matrix4().makeTranslation(0,15.2,0)));mk(22,K=>{for(const s of[-1,1]){for(const u of[-20.5,-15,-9.8,9.8,15,20.5])K.box(u,4,s*8.32,1.6,4.6,.2);K.box(0,1.4,s*8.32,2.2,5,.2)}for(const s of[-1,1])for(const v of[-4,0,4])K.box(s*22.05,4,v,.2,4.6,1.5)})}
{const K=new Kit,on=(x,z)=>ground(gx1(x),gz1(z)),lay2=(P,h,w)=>{for(let i=0;i<P.length-1;i++){const[x,z]=P[i],[X,Z]=P[i+1],n=Math.max(1,Math.round(Math.hypot(X-x,Z-z)/3));for(let k=0;k<n;k++){const a=k/n,b=(k+1)/n,p=t=>[x+(X-x)*t,z+(Z-z)*t],A=p(a),B=p(b),y=Math.max(D.keep[2]-2.5,(D.near??0))||0,t=(D.keep[2])+h*(.75+.35*Math.sin(i*2.1+k*1.7));K.beam(V(A[0],t-2,A[1]),V(B[0],t-2,B[1]),w,4)}}};
// low footings of the old castle, either side of the viaduct
lay2([[-296,-138],[-284,-146],[-272,-143]],1.2,1.3);lay2([[-292,-129],[-281,-134]],.8,1.1);lay2([[-226,-58],[-238,-49],[-250,-46]],1.5,1.4);lay(K,21);
// lamps
for(const[x,z]of[[-262,-84],[-250,-112],[-240,-78],[-286,-78],[-262,-122],[-222,-60],[-300,-92]])if(free(x,z,.6,60)){const y=D.keep[2]-.3;box6(x,y,z,.22,4.6,.22,24);box6(x,y+4.6,z,.8,1,.8,32);box6(x,y+5.6,z,.5,.4,.5,24)}
// parked cars, in the rows the survey caught
const row=(x,z,X,Z,n,a)=>{for(let i=0;i<n;i++){const t=i/(n-1),px=x+(X-x)*t,pz=z+(Z-z)*t;if(!free(px,pz,2,60))continue;const c=[30,31,5,33,30,21,7][(i*5+n)%7],y=D.keep[2]-.35,b=(ox,oy,oz,w,h,d,s,tp)=>{const g=new T.BoxGeometry(w,h,d);g.translate(ox,oy+h/2,oz);g.rotateY(a);g.translate(px,y,pz);put(g,s)};b(0,.35,0,1.9,.95,4.4,c);b(0,1.3,-.3,1.5,.8,2.3,22);b(0,2.1,-.3,1.55,.15,2.2,c)}};
row(-256,-119,-243,-107,5,-.8);row(-236,-104,-222,-117,6,.78);row(-252,-70,-238,-60,5,.75)}

// ---------- Central Station: the entrance arches on Neville Street ----------
{const R=new T.Matrix4().makeRotationY(17.6*Math.PI/180).setPosition(-724,33.8,-110),mk=(slot,f)=>{const K=new Kit;f(K);for(const q of K.g){q.applyMatrix4(R);put(q,slot)}};
// local axes: x along the front, z back into the station; the face is at z=-13
const n=9,bw=7.1,x0=-n*bw/2,F_=-13,H=13.2,arch=(K,u,w,sp,z0,d,top)=>{const s=new T.Shape();s.moveTo(u-bw/2,-1.5);s.lineTo(u-bw/2,top);s.lineTo(u+bw/2,top);s.lineTo(u+bw/2,-1.5);s.lineTo(u+w,-1.5);s.lineTo(u+w,sp);s.absarc(u,sp,w,0,Math.PI,false);s.lineTo(u-w,-1.5);K.add(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:10}),new T.Matrix4().makeTranslation(0,0,z0))};
mk(39,K=>{for(let i=0;i<n;i++){const e=i==0||i==n-1;arch(K,x0+bw*(i+.5),e?1.7:2.45,e?5.2:6.6,F_,1.4,H)}
for(const s of[-1,1])for(let j=0;j<2;j++){const k=new Kit;arch(k,0,2.3,6.4,-.7,1.4,H);for(const q of k.g){q.rotateY(Math.PI/2);q.translate(s*(n*bw/2-.7),0,F_+4.4+j*7.1);K.add(q)}}
K.box(0,H,F_+8,n*bw+.4,.5,16.6).box(0,H+1.3,F_+2.2,5*bw,2.6,4).box(0,H+3.8,F_+2.2,2*bw,1.5,4)});
mk(33,K=>{K.box(0,H-.1,F_-.15,n*bw+1.6,.55,1.8).box(0,H+1,F_-.05,n*bw+.8,.3,1).box(0,H+3.9,F_+.2,5*bw+.8,.35,1.2).box(0,H+5.3,F_+.2,2*bw+.9,.4,1.2);
for(let i=0;i<=n;i++)for(const d of i==0||i==n?[0]:[-.62,.62]){const u=x0+bw*i+d+(i==0?.5:i==n?-.5:0);K.box(u,.9,F_-.35,.72,H-1.9,.7);K.box(u,H-1,F_-.4,1.05,.7,.95);K.box(u,-1.5,F_-.45,1.1,2.4,1.1)}
for(let u=x0+.4;u<-x0;u+=1.35)if(Math.abs(u)>2.5*bw)K.box(u,H+.45,F_+.1,.42,.6,.42)});
mk(40,K=>{for(let i=0;i<n;i++)K.box(x0+bw*(i+.5),i==0||i==n-1?6.8:8.9,F_-.12,.9,1.15,.5)});
mk(9,K=>K.box(0,H+.5,F_+8.4,n*bw-.6,.15,15));mk(22,K=>K.box(0,0,F_+15.6,n*bw-2,9.5,.3));
// clock
mk(33,K=>K.add(new T.CylinderGeometry(1.15,1.15,.3,20).rotateX(Math.PI/2),new T.Matrix4().makeTranslation(0,H+2.6,F_-.05)));mk(24,K=>K.box(0,H+2.6,F_-.25,.14,.8,.1).box(.25,H+2.52,F_-.25,.6,.14,.1))}
// ---------- Manors Metro: a flat concrete box with a deep fascia ----------
{const[y]=D.metro,R=new T.Matrix4().makeRotationY(-14.9*Math.PI/180).setPosition(80.3,y,-667),mk=(slot,f)=>{const K=new Kit;f(K);for(const q of K.g){q.applyMatrix4(R);put(q,slot)}};
mk(4,K=>{K.box(0,-4,0,28.6,7.6,28.4);for(let i=0;i<26;i++)for(const s of[-1,1]){K.box(-13.4+i*1.07,0,s*14.35,.4,3.5,.3);if(s>0||Math.abs(i-13)>6)K.box(s*14.45,0,-13.4+i*1.07,.3,3.5,.4)}});
mk(43,K=>K.box(0,3.5,0,30.6,2.7,30.4));mk(9,K=>K.box(0,6.2,0,29.6,.2,29.4));
mk(22,K=>K.box(-14.4,0,0,.5,3.4,13));mk(33,K=>K.box(-14.8,.7,0,.35,2.6,6.6));mk(32,K=>K.box(-15,2.5,0,.3,.75,1.7).box(-14.8,2.9,5,.3,.5,2.8).box(-14.8,2.9,-5,.3,.5,2.8));mk(31,K=>{for(let i=0;i<6;i++)K.box(-15.02,1.25,-2.2+i*.88,.1,i==0?1.05:.75,.55)})}
// ---------- Theatre Royal: six columns and a pediment over the pavement of Grey Street ----------
{const d=V(.355,0,.935),o=V(-.935,0,.355),y=D.royal[0],R=new T.Matrix4().makeBasis(d,V(0,1,0),o).setPosition(-401.6,y,-528),mk=(slot,f)=>{const K=new Kit;f(K);for(const q of K.g){q.applyMatrix4(R);put(q,slot)}};
mk(40,K=>K.box(0,-2,-11,16.6,14.6,13));mk(5,K=>{const h=new T.Shape();h.moveTo(-8.9,0);h.lineTo(8.9,0);h.lineTo(0,3.7);K.add(new T.ExtrudeGeometry(h,{depth:14,bevelEnabled:false}),new T.Matrix4().makeTranslation(0,12.55,-18))});mk(39,K=>{K.box(0,-2,-.6,16.4,2.7,9.6);for(let i=0;i<6;i++)K.add(new T.CylinderGeometry(.6,.74,9.6,12),new T.Matrix4().makeTranslation(-7+i*2.8,5.5,3.3));for(let i=0;i<6;i++)K.box(-7+i*2.8,10,3.3,1.7,.8,1.7);K.box(0,10.8,-.8,16.6,1.7,10);const h=new T.Shape();h.moveTo(-8.7,0);h.lineTo(8.7,0);h.lineTo(0,3.6);K.add(new T.ExtrudeGeometry(h,{depth:10,bevelEnabled:false}),new T.Matrix4().makeTranslation(0,12.9,-5.8))});
mk(33,K=>{K.box(0,12.5,-.7,17.6,.4,10.4);for(const s of[-1,1]){const g=new T.BoxGeometry(9.7,.4,10.5);g.rotateZ(-s*Math.atan2(3.6,8.7));g.translate(s*4.4,14.95,-.7);K.add(g)}})}

// ---------- Manors station: an island platform, a covered footbridge and a shelter ----------
{const q=D.manors,P=[];for(let i=0;i<q.length;i+=3)P.push([q[i],q[i+1]+.95,q[i+2]]);const n=P.length,nm=i=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)],x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z);return[-z/l,x/l]},hw=i=>4.5*Math.min(1,.45+Math.min(i,n-1-i)*.16),at=(i,s,d=0)=>{const[a,b]=nm(i),w=hw(i)*s;return[P[i][0]+a*w,P[i][1]+d-(i==0||i==n-1?.8:0),P[i][2]+b*w]};
for(let i=0;i<n-1;i++){quad4(at(i,-1),at(i,1),at(i+1,-1),at(i+1,1),43);for(const s of[-1,1]){quad4(at(i,s,-1.6),at(i,s),at(i+1,s,-1.6),at(i+1,s),21);quad4(at(i,s*.98,.03),at(i,s*.86,.03),at(i+1,s*.98,.03),at(i+1,s*.86,.03),33)}}
const pc=(i,ang,mk)=>{const[x,y,z]=P[i],a=P[i-1],b=P[i+1],R=new T.Matrix4().makeRotationY(-Math.atan2(b[2]-a[2],b[0]-a[0])+ang).setPosition(x,y,z);mk((slot,f)=>{const K=new Kit;f(K);for(const g of K.g){g.applyMatrix4(R);put(g,slot)}})};
// local x runs along the platform, z across it
pc(9,0,mk=>{mk(22,K=>K.box(0,.3,-.9,9,2.1,.15).box(-4.5,.3,0,.15,2.1,1.9).box(4.5,.3,0,.15,2.1,1.9));mk(16,K=>{K.box(0,2.5,0,10.4,.25,3);for(const u of[-4.6,0,4.6])K.box(u,0,-.9,.2,2.5,.2)})});
for(const i of[3,7,13,18,22])pc(i,0,mk=>{mk(24,K=>K.box(0,0,0,.18,4.4,.18));mk(33,K=>K.box(0,4.3,0,2.2,.18,.4))});
for(const i of[5,15,20])pc(i,0,mk=>{mk(31,K=>K.box(0,1.5,0,3.4,.9,.14));mk(33,K=>K.box(0,1.82,0,2.7,.26,.18));mk(24,K=>K.box(-1.4,0,0,.12,1.6,.12).box(1.4,0,0,.12,1.6,.12))});
// the footbridge over the northern track: a short deck, stairs down to the platform one way and to the path from Kings Manor the other
pc(24,0,mk=>{const y=6,q=P[24],a=P[23],b=P[25],L=Math.hypot(b[0]-a[0],b[2]-a[2]),dx=(b[0]-a[0])/L,dz=(b[2]-a[2])/L,at_=(u,v)=>ground2(q[0]+u*dx-v*dz,q[2]+u*dz+v*dx)-q[1],N_=-13.6,S_=-.6;
const flight=(K,D,s,z,to)=>{const n=Math.ceil((y-to)/.42),r=(y-to)/n,run=.62;for(let k=0;k<n;k++)K.box(s*(1.35+(k+.5)*run),y-r*(k+1)+.05,z,run+.04,.3,2.1);for(const e of[-1.08,1.08]){D.beam(V(s*1.3,y+.05,z+e),V(s*(1.3+n*run),to,z+e),.16,.5);D.beam(V(s*1.3,y+1.35,z+e),V(s*(1.3+n*run),to+1.2,z+e),.1,.1);for(let k=0;k<=n;k+=3)D.box(s*(1.3+k*run),y-r*k,z+e,.08,1.35,.08)}return n*run};
const to=at_(9.5,N_);
mk(33,K=>{K.box(0,y,(N_+S_)/2,2.7,.35,S_-N_+2.2);for(const s of[-1,1])K.box(s*1.32,y+.3,(N_+S_)/2-s*0,.12,1.2,S_-N_-2.1);K.box(1.32,y+.3,S_,.12,1.2,2.2);K.box(-1.32,y+.3,N_,.12,1.2,2.2);K.box(0,y+.3,S_+1.08,2.7,1.2,.12);K.box(0,y+.3,N_-1.08,2.7,1.2,.12)});
const D=new Kit;mk(43,K=>{flight(K,D,-1,S_,0);flight(K,D,1,N_,to)});mk(16,K=>{for(const g of D.g)K.g.push(g)});
mk(21,K=>K.box(0,-.2,S_,.9,y+.2,.9).box(0,to-1.5,N_,.9,y-to+1.5,.9))});
for(const[i,s,k]of[[4,.4,1],[6,-.3,2],[8,.5,2],[11,-.45,1],[12,.3,2],[16,-.2,1],[19,.4,2]])for(let j=0;j<k;j++){const p=at(i,s+j*.18);box6(p[0]+j*.5,p[1],p[2]-j*.4,.55,1.5,.45,24);box6(p[0]+j*.5,p[1]+1.5,p[2]-j*.4,.34,.4,.34,40);box6(p[0]+j*.5,p[1]+1.86,p[2]-j*.4,.5,.14,.5,24)}}

// ---------- old streets: slate roofs, chimneys and a cornice along the fronts ----------
for(const[x0,z0,x1,z1,y,W_,nx,nz,big]of D.eave){const L=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/L,dz=(z1-z0)/L,k=W_*.3,h=hash(x0+x1,z0+z1),P=(u,d,Y)=>[x0+dx*u+nx*d,Y,z0+dz*u+nz*d],sl=h<.7?5:7;
quad4(P(0,-.35,y-.12),P(0,W_/2,y+k),P(L,-.35,y-.12),P(L,W_/2,y+k),sl);quad4(P(0,W_/2,y+k),P(0,W_,y),P(L,W_/2,y+k),P(L,W_,y),sl);
for(const u of[0,L])raw([...P(u,-.2,y),...P(u,W_/2,y+k-.05),...P(u,W_,y)],h<.5?2:21);
if(big){quad4(P(0,-.38,y-.5),P(0,-.38,y-.1),P(L,-.38,y-.5),P(L,-.38,y-.1),41);quad4(P(0,0,y-.5),P(0,-.38,y-.5),P(L,0,y-.5),P(L,-.38,y-.5),41)}
const n=Math.max(1,Math.round(L/10));if(W_>5)for(let i=0;i<n;i++){const p=P((i+(n>1?.5:.12))*L/n,W_/2,0);box6(p[0],y+k-.9,p[2],1.5,2.5,.9,h<.5?2:21);if(i==0&&h<.12)chim.push([p[0],y+k+1.6,p[2]])}}
// ---------- Dean Street, one house at a time ----------
for(const[name,depth,side,q]of D.dean){const P=[];for(let i=0;i<q.length;i+=3)P.push(q.slice(i,i+3));const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][2]-P[i-1][2]));const L=S.at(-1),at=s=>{let i=0;while(i<P.length-2&&S[i+1]<s)i++;const t=(s-S[i])/(S[i+1]-S[i]);return P[i].map((v,k)=>v+(P[i+1][k]-v)*t)};
const G=name=='Georgian',V_=name=='Victorian',n=Math.round(L/(G?6.4:V_?8.2:8)),kinds=G?[44,45,44,44,1,45,1,44]:V_?[42,0,42,41,1,42,0]:[42];
for(let i=0;i<n;i++){const A=at(L*i/n),B=at(L*(i+1)/n),w=Math.hypot(B[0]-A[0],B[2]-A[2]),ux=(B[0]-A[0])/w,uz=(B[2]-A[2])/w,ox=side<0?-uz:uz,oz=side<0?ux:-ux,g=Math.min(A[1],B[1])-.2,kind=kinds[i%kinds.length],h=hash(A[0],A[2]),fl=G?(i%3==1?4:4):V_?[5,6,5,5,4,5,5][i%7]:6,sh=G?3.05:3.35,top=g+.6+fl*sh+(G?h*.6:0),sl=h<.5?5:7;
// u along the front, d out towards the street
const X=(u,d,Y)=>[A[0]+ux*u+ox*d,Y,A[2]+uz*u+oz*d],bay=(u0,u1,d,y0,y1,slot,nx,ny)=>{const e=[[X(u0,0,0),X(u0,d,0),1],[X(u0,d,0),X(u1,d,0),nx],[X(u1,d,0),X(u1,0,0),1]];for(const[a,b,c]of e)raw([a[0],y0,a[2],b[0],y0,b[2],a[0],y1,a[2],a[0],y1,a[2],b[0],y0,b[2],b[0],y1,b[2]],slot,[0,0,c,0,0,ny,0,ny,c,0,c,ny],[c,ny],12.5+h);quad4(X(u0,0,y1),X(u0,d,y1),X(u1,0,y1),X(u1,d,y1),slot);quad4(X(u0,0,y0),X(u0,d,y0),X(u1,0,y0),X(u1,d,y0),41)};
const face=(a,b,nx,seed)=>raw([a[0],g-2,a[2],b[0],g-2,b[2],a[0],top,a[2],a[0],top,a[2],b[0],g-2,b[2],b[0],top,b[2]],kind,[0,-(2+.6)/sh,nx,-(2.6)/sh,0,fl,0,fl,nx,-2.6/sh,nx,fl],[nx,fl],seed);
face(X(0,0,0),X(w,0,0),3,h);face(X(w,-depth,0),X(0,-depth,0),3,12+h);face(X(0,-depth,0),X(0,0,0),i==0?3:0,12.4);face(X(w,0,0),X(w,-depth,0),i==n-1?3:0,12.4);
const rk=depth*.36;quad4(X(-.05,.3,top-.1),X(-.05,-depth/2,top+rk),X(w+.05,.3,top-.1),X(w+.05,-depth/2,top+rk),sl);quad4(X(-.05,-depth/2,top+rk),X(-.05,-depth-.2,top-.1),X(w+.05,-depth/2,top+rk),X(w+.05,-depth-.2,top-.1),sl);
for(const u of[.02,w-.02])raw([...X(u,0,top),...X(u,-depth/2,top+rk-.03),...X(u,-depth,top)],kind==44?45:kind);
// cornice and downpipe
bay(0,w,.36,top-.42,top-.02,kind==44?44:41,1,1);
{const c=X(.35,-depth/2,0);for(const o of[-1.1,1.1]){const e=X(.35,-depth/2+o,0);box6(e[0],top+rk-1.6,e[2],1,3.6,1,kind==44||kind==45?45:2);for(const z of[-.25,.25])box6(e[0]+z,top+rk+2,e[2],.3,.6,.3,31)}if(i%3==0)chim.push([c[0],top+rk+2.6,c[2]])}
if(G||kind==0||kind==41){for(const t of h<.35?[.28,.72]:h<.75?[.5]:[]){const u=w*t;bay(u-.75,u+.75,-1.5,top+.25,top+2.2,44,1,1);const y1=top+2.2,e=[X(u-.75,-.55,top+.3),X(u+.75,-.55,top+.3)];raw([...X(u-.75,-.5,top+.35),...X(u+.75,-.5,top+.35),...X(u-.75,-.5,y1),...X(u-.75,-.5,y1),...X(u+.75,-.5,top+.35),...X(u+.75,-.5,y1)],44,[0,0,1,0,0,1,0,1,1,0,1,1],[1,1],12.3);quad4(X(u-.95,-.35,y1),X(u-.95,-3.4,y1+.12),X(u+.95,-.35,y1),X(u+.95,-3.4,y1+.12),sl);for(const s of[-.75,.75])quad4(X(u+s,-.5,top),X(u+s,-.5,y1),X(u+s,-3.3,top+1),X(u+s,-3.3,y1),sl)}}
else{// pale projecting bay, and a street gable with a white edge
const bw=Math.min(3.4,w*.44);bay(w/2-bw/2,w/2+bw/2,.75,g+.6+sh*1.02,g+.6+sh*(fl-1),44,2,fl-2);
const gh=w*.52,G3=(d,o)=>[X(.15-o,d,top-.1),X(w/2,d,top+gh+o),X(w-.15+o,d,top-.1)];raw(G3(.12,0).flat(),kind);for(const[a,b]of[[0,1],[1,2]]){const p=G3(.2,.35),q_=G3(.2,-.18);quad4(p[a],q_[a],p[b],q_[b],33)}
const rg=X(w/2,-depth/2,top+gh*.98);for(const e of[X(-.1,.3,top-.1),X(w+.1,.3,top-.1)]){const f_=X(w/2,.3,top+gh+.15);raw([...e,...f_,...rg],sl)}
bay(w/2-.6,w/2+.6,.2,top+.5,top+2.2,44,1,1)}}}

// ---------- the Carlisle line's grass bank ----------
for(const r of D.rails){if(!r.bk)continue;const P=[];for(let i=0;i<r.p.length;i+=4)P.push(r.p.slice(i,i+4));const at=(i,o,y)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z);return[P[i][0]-z/l*o,y,P[i][2]+x/l*o]};
const sec=i=>{const y=P[i][1]-.28,gd=o=>{const p=at(i,o,0);return ground(gx1(p[0]),gz1(p[2]))},W=r.w/2+1,side=(s,k)=>{const h=Math.max(.3,y-gd(s*(W+4))),q=[at(i,s*W,y)];for(const t of[.3,.65,1])q.push(at(i,s*(W+h*k*t+(t<1?.35*Math.sin(i*1.7+t*9):0)),y-h*t*(1.04-.04*t)));q.push(at(i,s*(W+h*k+.8),y-h-1.2));return q};return[side(1,.62),side(-1,1.35)]};
let A=sec(0);for(let i=1;i<P.length;i++){const B=sec(i);quad4(A[0][0],A[1][0],B[0][0],B[1][0],12);for(const s of[0,1])for(let j=0;j<4;j++)quad4(A[s][j],A[s][j+1],B[s][j],B[s][j+1],12);
// scrub along the top of the slope
for(const s of[0,1]){const h=hash(P[i][0]+s*7,P[i][2]);if(h<(P[i][0]>-1096?.62:.22)){const c=B[s][1+(h*37|0)%2],v=1.1+h*2.2,g=new T.IcosahedronGeometry(1,1);g.scale(v*1.25,v,v*1.1);g.translate(c[0],c[1]+v*.45,c[2]);put(g,19)}}A=B}
quad4(sec(0)[0][0],sec(0)[0][3],sec(0)[1][0],sec(0)[1][3],41)}
