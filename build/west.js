
// ---------- the Arena: one long silver barrel roof, a lower block at the river end, a glass front to the car park ----------
{const O=[-1087.5,457.8],U=[.9206,-.3904],N=[.3904,.9206],P=(a,n,y)=>[O[0]+a*U[0]+n*N[0],y,O[1]+a*U[1]+n*N[1]],W=32,g0=20,wall=(a0,n0,a1,n1,y0,y1,s)=>quad4(P(a0,n0,y0),P(a1,n1,y0),P(a0,n0,y1),P(a1,n1,y1),s);
const cells=(p,q,y0,y1,nx,ny,s)=>raw([p[0],y0,p[2],q[0],y0,q[2],p[0],y1,p[2],p[0],y1,p[2],q[0],y0,q[2],q[0],y1,q[2]],s,[0,.01,nx,.01,0,ny,0,ny,nx,.01,nx,ny],[nx+1,ny+1],11);
const vault=(a0,a1,eave,rise,w,ov)=>{const y=t=>eave+rise*(1-t*t),n=22;for(let i=0;i<n;i++){const t=-1+2*i/n,v=t+2/n,s=(i>>1)%2?59:43;quad4(P(a0-ov,t*w,y(t)),P(a1+ov,t*w,y(t)),P(a0-ov,v*w,y(v)),P(a1+ov,v*w,y(v)),s);
for(const a of[a0,a1])quad4(P(a,t*w,g0),P(a,v*w,g0),P(a,t*w,y(t)-.05),P(a,v*w,y(v)-.05),a==a0&&ov>1?43:56);for(const a of[a0-ov,a1+ov])quad4(P(a,t*w,y(t)-.9),P(a,v*w,y(v)-.9),P(a,t*w,y(t)),P(a,v*w,y(v)),24)}
for(const s of[-1,1]){wall(a0,s*w,a1,s*w,g0,eave,56);wall(a0,s*(w+.12),a1,s*(w+.12),eave-2.6,eave-1.2,22);wall(a0-ov,s*(w+.05),a1+ov,s*(w+.05),eave-.8,eave+.05,24)}};
vault(-72,46,37,10,W,1.4);vault(46.2,62,30,5.5,30,.3);
// ribs over the roof
for(let a=-62;a<44;a+=11.8)for(let i=0;i<22;i++){const t=-1+i/11,v=t+1/11,y=t=>37.12+10*(1-t*t);quad4(P(a,t*W,y(t)),P(a+.45,t*W,y(t)),P(a,v*W,y(v)),P(a+.45,v*W,y(v)),24)}
// the entrance: glass across the front, a canopy, and the name in big letters
cells(P(-73.6,-24,0),P(-73.6,24,0),24.5,37.5,16,4,48);wall(-73.8,-24,-73.8,24,37.5,38.3,43);quad4(P(-80,-20,29.6),P(-73.6,-20,29.6),P(-80,20,29.6),P(-73.6,20,29.6),43);wall(-80,-20,-80,20,28.9,29.7,24);{const K=new Kit;for(let n=-18;n<=18;n+=9)K.beam(V(...P(-79.6,n,22)),V(...P(-79.6,n,29.4)),.4,.4);for(const g of K.g)put(g,33)}
const AZ={A:'01110,10001,11111,10001,10001',R:'11110,10001,11110,10010,10001',E:'11111,10000,11110,10000,11111',N:'10001,11001,10101,10011,10001'};let x=0;const L=[];for(const ch of'ARENA'){AZ[ch].split(',').forEach((row,j)=>{let i=0;while(i<5){if(row[i]!='1'){i++;continue}let e=i;while(row[e]=='1')e++;L.push([x+i,x+e,4-j]);i=e}});x+=6}for(const[a,b,j]of L)wall(-74,-11+a*22/29,-74,-11+b*22/29,39.4+j*.72,39.4+(j+1)*.72+.02,33);wall(-73.9,-12.4,-73.9,12.4,38.8,43.6,24)}

// ---------- Dunston Staiths: two decks of tarred timber on trestles, curving out from the bank, with the gap the fires left ----------
{const path=(q,step)=>{const P=[],S=[0];for(let i=1;i<q.length;i++)S.push(S[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const n=Math.round(S.at(-1)/step);for(let k=0;k<=n;k++){const s=S.at(-1)*k/n;let i=0;while(i<q.length-2&&S[i+1]<s)i++;const t=(s-S[i])/(S[i+1]-S[i]),m=j=>q[i][j]+(q[i+1][j]-q[i][j])*t;P.push([m(0),m(2),m(1),m(3)])}return P};// x,y,z,width
const K=new Kit,H=new Kit,staith=(q,o={})=>{const P=path(q,5.3),nm=i=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],x=b[0]-a[0],z=b[2]-a[2],l=Math.hypot(x,z);return[-z/l,x/l]},at=(i,s,d)=>{const n=nm(i),p=P[i];return[p[0]+n[0]*s*p[3]/2,p[1]+d,p[2]+n[1]*s*p[3]/2]};
for(let i=0;i<P.length-1;i++){const j=i+1;quad4(at(i,-1,0),at(i,1,0),at(j,-1,0),at(j,1,0),14);quad4(at(i,-1,-1.1),at(i,1,-1.1),at(j,-1,-1.1),at(j,1,-1.1),20);for(const s of[-1,1]){quad4(at(i,s,-1.1),at(i,s,.05),at(j,s,-1.1),at(j,s,.05),20);if(o.rail)for(const h of[.6,1.15])H.beam(V(...at(i,s*.97,h)),V(...at(j,s*.97,h)),.12,.12)}
// planks, and the coal wagons' tracks
if(o.rail)for(let k=1;k<4;k++){const m=(s,t)=>{const a=at(i,s,.04),b=at(j,s,.04);return a.map((v,c)=>v+(b[c]-v)*t)};quad4(m(-.96,k/4),m(.96,k/4),m(-.96,k/4+.03),m(.96,k/4+.03),20)}
for(const c of o.tracks||[])for(const g of[-.75,.75]){const w=(i,d)=>at(i,(c+g+d)*2/P[i][3],.09);quad4(w(i,-.09),w(i,.09),w(j,-.09),w(j,.09),24)}}
for(let i=0;i<P.length;i++){const p=P[i],gy=Math.min(ground(gx1(p[0]),gz1(p[2])),0)-.6,h=p[1]-1-Math.max(gy,-1);if(h<1.6)continue;const w=p[3],rk=o.low?1:1+1.6/w,v=(s,y)=>V(...at(i,s,y-p[1]));
const posts=w>11?[-1,-.42,.42,1]:o.low?[-.85,.85]:[-1,-.3,.3,1];for(const s of posts)K.beam(v(s*(Math.abs(s)>.9?rk:1),gy),v(s*.94,p[1]-1),.55,.55);
if(o.rail)for(const s of[-.97,.97])H.beam(v(s,p[1]),v(s,p[1]+1.2),.14,.14);if(o.low)continue;
const lv=h>7?[2.4,2.4+(p[1]-3.4)/2,p[1]-1.4]:[p[1]-1.4];for(const y of lv)K.beam(v(-1.03,y),v(1.03,y),.32,.4);for(let k=0;k<lv.length-1;k++){K.beam(v(-1,lv[k]),v(-.05,lv[k+1]),.22,.28);K.beam(v(1,lv[k]),v(.05,lv[k+1]),.22,.28);}
if(i<P.length-1&&i%2==0)for(const s of[-1,1]){const q=(k,y)=>V(...at(k,s*(1+.8/w),y-P[k][1]));if(h>4){K.beam(q(i,2.2),q(i+1,P[i+1][1]-1.3),.2,.26);K.beam(q(i+1,2.2),q(i,P[i][1]-1.3),.2,.26)}}}return P};
staith([[-1984,1216,7.3,8],[-1980,1200,8.3,8],[-1974,1183,8.6,8],[-1965,1166,8.8,8],[-1953,1150,9,8],[-1938,1135,9.3,8],[-1920,1122,9.6,8.4],[-1900,1112,9.9,9],[-1880,1107,10.1,9.5],[-1858,1105.3,10.3,12],[-1840,1106,10.4,14]],{rail:1,tracks:[-1.9,1.9]});
staith([[-1840,1106,10.4,15],[-1800,1107,10.9,15],[-1760,1108,11.4,15],[-1700,1106.5,12.3,14.5],[-1632,1104.5,12.9,14]],{rail:1,tracks:[-5,-1.7,1.7,5]});
staith([[-1583,1099,13.5,11],[-1545,1095.5,13.7,11],[-1508,1090.5,13.9,11]],{rail:1,tracks:[-1.9,1.9]});
staith([[-1941,1163,2.6,8],[-1925,1149,1.9,8],[-1908,1138,1.7,8],[-1890,1130.5,1.7,8],[-1870,1126.4,1.7,8],[-1850,1124.6,1.7,8],[-1826,1124,1.7,8.4]],{low:1,rail:1});staith([[-1829,1121,1.7,6],[-1829,1114,1.7,6]],{low:1});
staith([[-1547,1107.5,1.4,7],[-1507,1103.5,1.4,7]],{low:1});staith([[-1527,1109,1.5,3.4],[-1520,1119,2,3.4],[-1512,1131,2.8,3.4]],{low:1,rail:1});
// burnt stumps in the gap
for(let x=-1627;x<-1586;x+=5.3)for(const s of[-6,-2,2.5,6])if(hash(x,s)>.25)K.beam(V(x,-1,1102+s),V(x+hash(x,s+1)-.5,.5+2.2*hash(x+2,s),1102+s),.5,.5);
// loading towers with their spouts, three berths a side
for(const[x,z,y,ss]of[[-1851,1104.8,10.3,[-1]],[-1794,1107,11,[-1,1]],[-1738,1107.6,11.8,[-1,1]],[-1642,1104.8,12.8,[-1]]])for(const s of ss){for(const[a,b]of[[-2.6,4],[2.6,4],[-2.6,8.6],[2.6,8.6]])K.beam(V(x+a,y,z+s*b),V(x+a,y+5.4,z+s*b),.34,.34);for(const h of[2.7,5.4]){for(const b of[4,8.6])K.beam(V(x-2.6,y+h,z+s*b),V(x+2.6,y+h,z+s*b),.3,.3);for(const a of[-2.6,2.6])K.beam(V(x+a,y+h,z+s*4),V(x+a,y+h,z+s*8.6),.3,.3)}K.beam(V(x-2.6,y,z+s*8.6),V(x+2.6,y+5.2,z+s*8.6),.2,.2);K.beam(V(x,y+3.2,z+s*7),V(x,y-3.4,z+s*13.5),1.9,.5)}
for(const g of K.g)put(g,20);for(const g of H.g)put(g,20)}

// ---------- the old Carlisle line: cars parked where the trains ran, and buffers where the siding ends ----------
{const at_=(r,i,o,d)=>{const p=r.p,n=p.length/4,a=Math.max(0,i-1)*4,b=Math.min(n-1,i+1)*4,x=p[b]-p[a],z=p[b+2]-p[a+2],l=Math.hypot(x,z);return[p[i*4]-z/l*o,p[i*4+1]-.25+d,p[i*4+2]+x/l*o]};
const r=D.rails.find(r=>r.n=='cw'),n=r.p.length/4;for(let i=3;i<n-1;i++){quad4(at_(r,i,.4,.09),at_(r,i,6.6,.09),at_(r,i+1,.4,.09),at_(r,i+1,6.6,.09),11);const m=(o,t)=>{const a=at_(r,i,o,.13),b=at_(r,i+1,o,.13);return a.map((v,k)=>v+(b[k]-v)*t)};for(const t of[.25,.75])quad4(m(1.6,t),m(6.4,t),m(1.6,t+.035),m(6.4,t+.035),33)}
const c=D.rails.find(r=>r.n=='cx'),e=c.p.length/4-1,K=new Kit;K.beam(V(...at_(c,e,-3.6,1.3)),V(...at_(c,e,-.2,1.3)),.5,.55);for(const g of K.g)put(g,31);const F=new Kit;for(const o of[-2.9,-.9]){F.beam(V(...at_(c,e,o,0)),V(...at_(c,e,o,1.6)),.35,.35);F.beam(V(...at_(c,e-1,o,.1)),V(...at_(c,e,o,1.3)),.3,.3)}for(const g of F.g)put(g,24)}
