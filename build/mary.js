{// ---------- St Mary's Cathedral: three gables side by side, the slim tower and its needle, and the clergy house behind ----------
const u=[.9258,.378],w=[-.378,.9258],P=(a,d)=>[-861+u[0]*a+w[0]*d,-154+u[1]*a+w[1]*d],G=38,ST=21,TR=40,neg=v=>[-v[0],-v[1]],fine=near;
// a pointed window: stone surround, dark glass, slim mullions
const win=(c,N,W,y0,y1,n=0,sl=22)=>{const t=[-N[1],N[0]],o=(a,y,d)=>[c[0]+t[0]*a+N[0]*d,y,c[1]+t[1]*a+N[1]*d],top=(a,h)=>y1+W*.85*h*(1-(Math.abs(a)/(W/2*h))**1.7);
const pane=(h,d,s,e)=>{quad4(o(-W/2*h,y0-e,d),o(W/2*h,y0-e,d),o(-W/2*h,y1,d),o(W/2*h,y1,d),s);const m=8;for(let i=0;i<m;i++){const a=W/2*h*(2*i/m-1),b=W/2*h*(2*(i+1)/m-1);raw([...o(a,y1,d),...o(b,y1,d),...o(a,top(a,h),d),...o(b,y1,d),...o(b,top(b,h),d),...o(a,top(a,h),d)],s)}};
pane(1+.5/W,.08,TR,.25);pane(1,.15,sl,0);if(n)fine(()=>{const K=new Kit;for(let i=1;i<n;i++){const a=W*(i/n-.5);K.beam(V(...o(a,y0,.2)),V(...o(a,top(a,1)-.1,.2)),.13,.13)}for(let i=0;i<n;i++){const a=W*(i/n-.5),b=a+W/n,m=(a+b)/2,q=V(...o(m,y1+W/n*.55,.2));K.beam(V(...o(a,y1-.1,.2)),q,.12,.12);K.beam(V(...o(b,y1-.1,.2)),q,.12,.12)}if(n>2)for(let k=0;k<8;k++){const r=W*.17,f=k=>V(...o(Math.cos(k*Math.PI/4)*r,y1+W*.42+Math.sin(k*Math.PI/4)*r,.2));K.beam(f(k),f(k+1),.12,.12)}for(const g of K.g)put(g,33)})};
// pitched roof between two gables, stone copings
const pitch=(a,b,W,e,r,s=ST,rs=5,walls=true)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[-d[1],d[0]],q=(p,k,m=0,o=0)=>[p[0]+n[0]*k*W/2+d[0]*m,p[1]+n[1]*k*W/2+d[1]*m];for(const k of[-1,1]){quad4(v3(q(a,k*1.04),e-.15),v3(q(b,k*1.04),e-.15),v3(a,r),v3(b,r),rs);if(walls)sheer(q(a,k),q(b,k),Math.min(gy(...a),gy(...b))-1.5,e,s)}
for(const[p,m]of[[a,-1],[b,1]]){if(walls)sheer(q(p,-1),q(p,1),gy(...p)-1.5,e,s);raw([...v3(q(p,-1),e),...v3(q(p,1),e),...v3(p,r)],s);const K=new Kit;for(const k of[-1,1])K.beam(V(...v3(q(p,k*1.05,m*.05),e+.1)),V(...v3(q(p,0,m*.05),r+.35)),.55,.35);for(const g of K.g)put(g,TR)}};
const A0=4,A1=45.5,rows=[[1.7,7,43.6,50.3],[9.1,8,44.6,52.4],[16.5,7,43.6,50.3]];
for(const[d,W,e,r]of rows)pitch(P(A0,d),P(A1,d),W,e,r);
// west front to Clayton Street, east front to the station
const WN=neg(u),EN=u;
win(P(A0,1.7),WN,2.5,G+2.8,G+6.4,3);win(P(A0,9.1),WN,3.7,G+5,G+8.4,5);win(P(A0,16.5),WN,2.5,G+2.8,G+6.4,3);win(P(A0,9.1),WN,2.2,G-.5,G+2.6,0,31);
{const g=gy(...P(A1+1,9));win(P(A1,1.7),EN,2.7,g+4,g+7.6,3);win(P(A1,9.1),EN,4.4,g+4.6,g+9,6);win(P(A1,16.5),EN,2.7,g+4,g+7.6,3)}
// buttresses between, side windows to Bewick Street and the garden
const stub=(p,y)=>{const g=gy(...p);box6(p[0],g-1,p[1],1,y-g-1.2,1,ST);taper(p[0],p[1],.72,.06,y-2.2,y,TR,4)};
for(const a of[A0-.4,A1+.4])for(const d of[-1.7,5.2,13.1,20])stub(P(a,d),45.8);
for(let i=0;i<7;i++){const a=A0+3+i*5.92;win(P(a,-1.8),neg(w),2,G+1.6,43.6-3,3);if(i>2)win(P(a,20),w,2,G+1.6,43.6-3,3);if(i<6)stub(P(a+2.96,-2.3),44.8);if(i>2&&i<6)stub(P(a+2.96,20.4),44.8)}
// the tower: tall stages, paired belfry openings, pinnacles, then the octagonal spire with its little gabled windows
{const c=P(15.3,22.6),h=3.35,t1=69.5,tip=104.6,C_=[[-1,-1],[1,-1],[1,1],[-1,1]],K_=(i,j,s=h)=>[c[0]+(u[0]*i+w[0]*j)*s,c[1]+(u[1]*i+w[1]*j)*s];
C_.forEach(([i,j],k)=>{const[a,b]=C_[(k+1)%4],p=K_(i,j),q=K_(a,b);sheer(p,q,G-1.5,t1,ST);for(const y of[46.5,55.5,61,t1-.5])sheer(K_(i,j,h+.16),K_(a,b,h+.16),y,y+.45,TR);sheer(K_(i,j,h+.2),K_(a,b,h+.2),t1-.1,t1+1,TR);
const n=[(i+a)/2,(j+b)/2],N=[u[0]*n[0]+w[0]*n[1],u[1]*n[0]+w[1]*n[1]],T_=[-N[1],N[0]],m=[c[0]+N[0]*h,c[1]+N[1]*h],o=s=>[m[0]+T_[0]*s,m[1]+T_[1]*s];
for(const s of[-1,1])win(o(s*1.05),N,1.35,62.4,66.2,2,24);win(m,N,.9,56.8,59.2,0,24);for(const s of[-1,1])win(o(s*.9),N,.8,48.6,53,0,22);
// corner buttresses and tall pinnacles
for(const[f,y]of[[1.16,47],[1.1,57],[1.05,t1]]){const z=K_(i,j,h*f);box6(z[0],G-1.5,z[1],1.5,y-G+1.5,1.5,ST);taper(z[0],z[1],1.05,.5,y,y+1.2,TR,4)}
const z=K_(i,j,h*1.02);box6(z[0],t1,z[1],1.25,3.2,1.25,ST);taper(z[0],z[1],.95,.05,t1+3.2,t1+8.2,ST,4);const z2=K_(n[0],n[1],h*1.02);taper(z2[0],z2[1],.42,.04,t1+1,t1+3.4,TR,4);
// spire lights, one tier low and one tier high
const yaw=y=>3.15*(1-(y-t1)/(tip-t1));{const y=t1+2.2,r=yaw(y)*.93,e=[c[0]+N[0]*(r+.25),c[1]+N[1]*(r+.25)];win(e,N,1.25,y,y+3.6,2,24);const f=(s,d)=>[c[0]+T_[0]*s+N[0]*d,c[1]+T_[1]*s+N[1]*d],ap=y+7,yb=y+4;for(const s of[-1,1]){raw([...v3(f(s,r+.25),yb),...v3(f(0,r+.25),ap),...v3(f(s*.6,yaw(yb+3)*.8),yb)],ST);raw([...v3(f(s,r+.25),y-1),...v3(f(s,r+.25),yb),...v3(f(s*.9,yaw(yb)*.8),yb)],ST)}sheer(f(-1,r+.23),f(1,r+.23),y-1,yb,ST);raw([...v3(f(-1,r+.23),yb),...v3(f(1,r+.23),yb),...v3(f(0,r+.23),ap)],ST)}
fine(()=>{const y=t1+16,r=yaw(y)*.93,e=[c[0]+N[0]*(r+.06),c[1]+N[1]*(r+.06)];win(e,N,.55,y,y+1.3,0,24)})});
lid([[K_(-1,-1),K_(1,-1),K_(1,1),K_(-1,1)]],t1,5);
const K=new Kit,E=(k,y)=>{const r=3.45*(1-(y-t1)/(tip-t1)),a=Math.atan2(u[1],u[0])+Math.PI/8+k*Math.PI/4;return[c[0]+Math.cos(a)*r,y,c[1]+Math.sin(a)*r]};for(let k=0;k<8;k++){for(const[a,b]of[[t1,t1+12],[t1+12,t1+22],[t1+22,tip-.4]])quad4(E(k,a),E(k+1,a),E(k,b),E(k+1,b),ST);K.beam(V(...E(k,t1+.2)),V(...E(k,tip-.8)),.16,.16)}
fine(()=>{for(const y of[t1+12,t1+21,t1+28]){const Q=new Kit;for(let k=0;k<8;k++)Q.beam(V(...E(k,y)),V(...E(k+1,y)),.22,.22);for(const g of Q.g)put(g,TR)}for(let k=0;k<8;k++)for(let y=t1+3;y<tip-3;y+=2.4){const p=E(k,y);box6(p[0],y,p[2],.34,.34,.34,TR)}});
for(const g of K.g)put(g,TR);const X=new Kit;X.beam(V(c[0],tip-1,c[1]),V(c[0],tip+2.2,c[1]),.16,.16);X.beam(V(c[0]-.7,tip+1.3,c[1]),V(c[0]+.7,tip+1.3,c[1]),.14,.14);for(const g of X.g)put(g,24);
win([c[0]+w[0]*(h+.05),c[1]+w[1]*(h+.05)],w,2.1,G-.2,G+3.2,0,31)}
{// the porch: a small many-sided chapel in the corner by Clayton Street
const c=P(7,23),r=3.8;taper(c[0],c[1],r,r,G-1.5,43.4,ST,8);taper(c[0],c[1],r+.15,r+.15,43,43.5,TR,8);taper(c[0],c[1],r+.25,.1,43.5,48,5,8);for(let k=0;k<8;k++){const a=(k+.5)*Math.PI/4,N=[Math.cos(a),Math.sin(a)];if(N[0]*w[0]+N[1]*w[1]<-.35)continue;win([c[0]+N[0]*r*.925,c[1]+N[1]*r*.925],N,1.2,G+1.4,G+3.4,2)}}
{// the clergy house: Tudor gables, tall chimneys, round the garden to Neville Street
const sq_=(a,b,W,e,r,nx)=>{pitch(a,b,W,e,r);const l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[-d[1],d[0]],k=Math.max(2,Math.round(l/4));for(const s of[-1,1])for(let i=0;i<k;i++){const t=(i+.5)*l/k,m=[a[0]+d[0]*t+n[0]*s*W/2,a[1]+d[1]*t+n[1]*s*W/2],N=[n[0]*s,n[1]*s],g=gy(...m);for(const y of[g+1.3,g+4.8])if(y+2.4<e){const T_=[-N[1],N[0]],o=(q,f)=>[m[0]+T_[0]*q+N[0]*f,m[1]+T_[1]*q+N[1]*f];sheer(o(-1.05,.07),o(1.05,.07),y-.2,y+2.1,TR);sheer(o(-.85,.13),o(.85,.13),y,y+1.9,22);fine(()=>{for(const q of[-.28,.28])sheer(o(q-.06,.18),o(q+.06,.18),y,y+1.9,TR);sheer(o(-.85,.18),o(.85,.18),y+1.2,y+1.3,TR)})}}
for(const[p,s]of[[a,-1],[b,1]]){const N=[d[0]*s,d[1]*s],T_=[-N[1],N[0]],g=gy(...p);for(const y of[g+1.3,g+4.8,e-.2]){const f=q=>[p[0]+T_[0]*q+N[0]*.12,p[1]+T_[1]*q+N[1]*.12];sheer(f(-.95),f(.95),y,y+1.9,22);sheer(f(-1.1),f(1.1),y+1.9,y+2.1,TR)}}};
sq_(P(41.8,20.5),[-832,-108.5],6.6,44.6,49.9);sq_([-834,-105.2],[-851.5,-101.5],7,44.4,49.6);sq_([-851.5,-108],[-853.8,-98.5],6.4,44.8,50);sq_([-851,-107.5],[-868,-112.5],6,44,48.4);sq_([-869.5,-118.5],[-873.5,-104.5],6.4,40.8,44.4);
for(const[x,z,y]of[[-829,-114,49],[-843,-103,49],[-852.5,-104,49],[-861,-110.5,47.6]]){box6(x,y-1.5,z,1.5,4.2,1.1,21);box6(x,y+2.7,z,1.8,.4,1.4,TR);for(const i of[-.4,.4])taper(x+i,z,.2,.16,y+3.1,y+3.8,58,6)}}
{// the garden toward the station, with the Cardinal's statue
const x=-812,z=-124,g=gy(x,z);box6(x,g-.3,z,2.4,.9,2.4,21);box6(x,g+.6,z,1.4,.9,1.4,TR);taper(x,z,.55,.36,g+1.5,g+3.2,24,8);taper(x,z,.42,.2,g+3.2,g+3.7,24,8);taper(x,z,.2,.2,g+3.7,g+4.1,24,8);crowd(-810,-114,7,5);crowd(-868,-131,3,2)}
}
