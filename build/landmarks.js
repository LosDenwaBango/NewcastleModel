// ---------- The Glasshouse (the Sage): one steel and glass skin rolled over three halls ----------
{const cr=(P,t)=>{const n=P.length-1,x=Math.min(n-1e-6,Math.max(0,t*n)),i=Math.floor(x),f=x-i,g=k=>P[Math.max(0,Math.min(n,k))];return P[0].map((_,c)=>{const a=g(i-1)[c],b=g(i)[c],d=g(i+1)[c],e=g(i+2)[c];return b+.5*f*(d-a+f*(2*a-5*b+4*d-e+f*(3*(b-d)+e-a)))})};
// feet of the skin along the river side and the car park side, west to east, and the height of the ridge
const NO=[[199,17],[213,3],[232,-6],[250,-15],[270,-21],[286,-20],[302,-14]],SO=[[231,86],[241,76],[255,80],[266,76],[279,77],[296,71],[313,61]],TOP=[[45],[50],[51],[52.5],[57],[55],[47]],J=[0,.27,.52,.78,1];
const lobe=u=>{let k=0;while(u>J[k+1]&&k<3)k++;const s=Math.sin(Math.PI*(u-J[k])/(J[k+1]-J[k]));return 1-.1*(1-Math.pow(Math.max(0,s),.55))};
const skin=(u,t,inn=0)=>{const n=cr(NO,u),s=cr(SO,u),top=cr(TOP,u)[0]-inn,L=(u<.02||u>.98)?1:lobe(u),gn=ground2(n[0],n[1]),gs=ground2(s[0],s[1]),q=t<.4?t/.4:(t-.4)/.6;let k,y;
if(t<.4){const a=q*1.9-.33;k=.30-.335*Math.cos(a)*(q<.2?1-.12*(1-q/.2):1);y=gn-.6+(top-gn+.6)*(Math.sin(a)+.33)/1.33;if(a>1.5708){k=.30+.335*(a-1.5708)*.55;y=top-(a-1.5708)**2*.8}}else{const k0=.30+.335*.55*0,p=q;k=.30+.7*Math.sin(p*1.5708)**1.12;y=gs-.6+(top-gs+.6)*Math.pow(Math.max(0,1-Math.pow(p,2.15)),.62)}
const cx=.42,kk=cx+(k-cx)*(L*.5+.5),yy=(t<.4?gn:gs)+(y-(t<.4?gn:gs))*L;return[n[0]+(s[0]-n[0])*kk,yy,n[1]+(s[1]-n[1])*kk]};
const NU=60,NT=34,G=(i,j)=>skin(i/NU,j/NT);
for(let i=0;i<NU;i++)for(let j=0;j<NT;j++){const a=G(i,j),b=G(i+1,j),c=G(i,j+1),d=G(i+1,j+1),u=(i+.5)/NU,t=(j+.5)/NT;let k=0;while(u>J[k+1])k++;const w=(u-J[k])/(J[k+1]-J[k]);
// the glass sweeps up the river front of each hall in steps, and shows again low on the south side
const st_=Math.floor(w*6)/5,glass=(t<.27-.09*Math.abs(st_*2-1)&&t>.05)||(t>.84&&t<.97&&w>.25&&w<.75),s=glass?60:59;raw([...a,...b,...c,...c,...b,...d],s,[i,j,i+1,j,i,j+1,i,j+1,i+1,j,i+1,j+1],[0,0],3)}
// open ends: a white rim, a wall of glass set back under it, and raking white struts
for(const[u0,u1]of[[0,.085],[1,.915]]){const E=Array.from({length:NT+1},(_,j)=>skin(u0,j/NT)),I=Array.from({length:NT+1},(_,j)=>skin(u1,j/NT,1.2)),R=E.map((p,j)=>{const q=skin(u0,j/NT,1.7),c=skin(u0,.42);return[p[0]+(c[0]-p[0])*.03,Math.max(q[1]-(j<4||j>30?0:.5),p[1]-2),p[2]+(c[2]-p[2])*.03]});
for(let j=0;j<NT;j++){quad4(E[j],E[j+1],R[j],R[j+1],33);const a=I[j],b=I[j+1],ga=ground2(a[0],a[2])-1,gb=ground2(b[0],b[2])-1;if((b[1]<gb&&a[1]<ga)||j<5)continue;const l=Math.hypot(b[0]-a[0],b[2]-a[2]);if(l<.05)continue;
const D0=Array.from({length:j},(_,k)=>Math.hypot(I[k+1][0]-I[k][0],I[k+1][2]-I[k][2])).reduce((x,y)=>x+y,0)/3.2,D1=D0+l/3.2;raw([a[0],ga,a[2],b[0],gb,b[2],...a,...a,b[0],gb,b[2],...b],48,[D0,.01,D1,.01,D0,(a[1]-ga)/3.4,D0,(a[1]-ga)/3.4,D1,.01,D1,(b[1]-gb)/3.4],[999,99],5)}
const K=new Kit;for(const[t,sh]of[[.2,.3],[.4,.42],[.6,.55],[.78,.72]]){const p=skin(u0,t),k=skin(u1,.5),n=cr(NO,u0),s=cr(SO,u0),f=[n[0]+(s[0]-n[0])*sh,0,n[1]+(s[1]-n[1])*sh];f[0]+=(k[0]-f[0])*.04;K.beam(V(p[0],p[1]-.6,p[2]),V(f[0],ground2(f[0],f[2])-.3,f[2]),.55,.55)}for(const g of K.g)put(g,33)}
F.glasshouse=V(258,22,30)}
// ---------- Baltic: a flour mill with brown corner towers, glass ends and its name along the river ----------
{const A=[522.5,-135.3],U=[.9651,-.262],N=[-.262,-.9651],LEN=50,WID=23.6,B0=1,P=(a,n,y)=>[A[0]+a*U[0]+n*N[0],y,A[1]+a*U[1]+n*N[1]];
const cells=(p,q,y0,y1,nx,ny,s)=>raw([p[0],y0,p[2],q[0],y0,q[2],p[0],y1,p[2],p[0],y1,p[2],q[0],y0,q[2],q[0],y1,q[2]],s,[0,.01,nx,.01,0,ny,0,ny,nx,.01,nx,ny],[nx+1,ny+1],11),wall=(a0,n0,a1,n1,y0,y1,s)=>quad4(P(a0,n0,y0),P(a1,n1,y0),P(a0,n0,y1),P(a1,n1,y1),s);
const block=(a0,a1,n0,n1,y0,y1,s,r)=>{wall(a0,n0,a1,n0,y0,y1,s);wall(a1,n0,a1,n1,y0,y1,s);wall(a1,n1,a0,n1,y0,y1,s);wall(a0,n1,a0,n0,y0,y1,s);quad4(P(a0,n0,y1),P(a1,n0,y1),P(a0,n1,y1),P(a1,n1,y1),r)};
const W=6.4,T=5.4;
for(const a0 of[0,LEN-W])for(const n0 of[0,WID-T]){block(a0,a0+W,n0,n0+T,B0,46.6,45,9);block(a0+.5,a0+W-.5,n0+.5,n0+T-.5,46.6,47.6,43,9);
// pale brick stripes up each tower
const no=n0>1?n0+T+.14:n0-.14,ao=a0>1?a0+W+.14:a0-.14;for(const[x0,x1]of[[.35,1.15],[2.7,3.7],[W-1.15,W-.35]])wall(a0+x0,no,a0+x1,no,6,43.4,0);for(const[x0,x1]of[[.35,1.05],[T-1.05,T-.35]])wall(ao,n0+x0,ao,n0+x1,6,43.4,0)}
// long sides: red brick field, tall slits, the pale name band and a dark top storey
for(const[n,o]of[[WID-.7,.16],[.7,-.16]]){wall(W,n,LEN-W,n,B0,41,1);wall(W,n+o,LEN-W,n+o,B0,6.5,57);wall(W,n+o,LEN-W,n+o,31.8,36.2,57);for(let i=0;i<13;i++){const a=W+1+i*(LEN-2*W-2)/13;wall(a+.5,n+o,a+2.1,n+o,37.4,39.8,22);wall(a+.8,n+o,a+1.8,n+o,8,9.8,22)}for(const a of[W+1.2,LEN-W-2.2])for(let y=11;y<30;y+=3.1)wall(a,n+o,a+1,n+o,y,y+1.9,22);wall(W,n+o*1.5,LEN-W,n+o*1.5,40.4,41.2,43)}
quad4(P(W,.7,41),P(LEN-W,.7,41),P(W,WID-.7,41),P(LEN-W,WID-.7,41),8);block(W+2,LEN-W-2,WID/2-4.2,WID/2+4.2,41,43.6,48,43);
for(const a of[W*.2,LEN-W*.2])quad4(P(a,T,41.5),P(a<9?W+2:LEN-W-2,T,41.5),P(a,WID-T,41.5),P(a<9?W+2:LEN-W-2,WID-T,41.5),8);
// the two ends are glass from top to bottom, with lifts running up them
for(const a of[W*.2,LEN-W*.2])cells(P(a,T,0),P(a,WID-T,0),B0,41.5,6,12,48);for(const n of[T+2.3,WID/2,WID-T-2.3])for(const a of[W*.2-.35,LEN-W*.2+.35])wall(a,n-.35,a,n+.35,8,41.5,24);
// viewing box, pushed out over the square
block(-3.6,W,T+.3,WID-T-.3,38.6,45.4,43,43);wall(-3.75,T+1,-3.75,WID-T-1,39.8,44.2,22);{const K=new Kit;K.beam(V(...P(3,WID/2,45)),V(...P(3,WID/2,56)),.22,.22);for(const g of K.g)put(g,24)}
// banners between tower and glass
wall(-.3,T-1.6,-.3,T-.35,14,33,33);wall(-.3,WID-T+.35,-.3,WID-T+1.6,14,33,31);
const AB={B:'11110,10001,11110,10001,11110',A:'01110,10001,11111,10001,10001',L:'10000,10000,10000,10000,11111',T:'11111,00100,00100,00100,00100',I:'111,010,010,010,111',C:'01111,10000,10000,10000,01111',F:'11111,10000,11110,10000,10000',O:'01110,10001,10001,10001,01110',U:'10001,10001,10001,10001,01110',R:'11110,10001,11110,10010,10001',M:'10001,11011,10101,10001,10001',S:'01111,10000,01110,00001,11110',' ':'00,00,00,00,00'};
const sign=(t,put_)=>{let x=0;const R=[];for(const ch of t){const g=AB[ch].split(',');g.forEach((row,j)=>{let i=0;while(i<row.length){if(row[i]!='1'){i++;continue}let e=i;while(row[e]=='1')e++;R.push([x+i,x+e,4-j,5-j]);i=e}});x+=g[0].length+1}for(const r of R)put_(r[0]/(x-1),r[1]/(x-1),r[2]/5,r[3]/5)};
sign('BALTIC FLOUR MILLS',(x0,x1,y0,y1)=>{const L=LEN-2*W-1.6,n=WID-.7+.32;wall(LEN-W-.8-x0*L,n,LEN-W-.8-x1*L,n,32.5+y0*3,32.5+y1*3,24)});
sign('BALTIC FLOUR MILLS',(x0,x1,y0,y1)=>{const L=LEN-2*W-1.6;wall(W+.8+x0*L,.7-.32,W+.8+x1*L,.7-.32,32.5+y0*3,32.5+y1*3,24)});
// the low entrance pavilion: rust red panels, glass, and a thin roof sailing out over the square
const RF=[[478.5,-117.6],[517.5,-126.6],[513.2,-151.6],[474.6,-146]],E=[[485.5,-122.5],[517.5,-131.5],[513.5,-148.6],[481.5,-141.6]];
for(let i=0;i<4;i++){const p=E[i],q=E[(i+1)%4],L=Math.hypot(q[0]-p[0],q[1]-p[1]),m=Math.round(L/4);for(let k=0;k<m;k++){const a=[p[0]+(q[0]-p[0])*k/m,0,p[1]+(q[1]-p[1])*k/m],b=[p[0]+(q[0]-p[0])*(k+1)/m,0,p[1]+(q[1]-p[1])*(k+1)/m];if(i==3?k==0||k==m-1:k%4==1)quad4([a[0],.5,a[2]],[b[0],.5,b[2]],[a[0],7.4,a[2]],[b[0],7.4,b[2]],6);else cells(a,b,.5,7.4,2,2,48)}}
{const y=i=>i==0||i==3?8.7:7.6,c=RF.map((p,i)=>[p[0],y(i),p[1]]),d=c.map(p=>[p[0],p[1]-.6,p[2]]);quad4(c[0],c[1],c[3],c[2],43);quad4(d[0],d[1],d[3],d[2],24);for(let i=0;i<4;i++)quad4(d[i],d[(i+1)%4],c[i],c[(i+1)%4],33);const K=new Kit;for(const[x,z]of[[480,-120.5],[477.5,-142.5]])K.beam(V(x,.5,z),V(x,8.2,z),.35,.35);for(const g of K.g)put(g,33)}}
