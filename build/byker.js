{// ---------- Byker Bank over the Ouseburn: a level road on stone walls, one wide arch for the river and its paths
const{o:O,d,n,ty}=D.byk,p=(t,o)=>[O[0]+d[0]*t+n[0]*o,O[1]+d[1]*t+n[1]*o],y=t=>{let i=0;while(i<ty.length-2&&t>ty[i+1][0])i++;const[a,A]=ty[i],[b,B]=ty[i+1];return A+(B-A)*(t-a)/(b-a)+.05},Q=(t,o,h=0)=>v3(p(t,o),y(t)+h),L0=-4.6,L1=11.4,T0=25,T1=47,N=12,ar=t=>1.2+3.1*Math.sqrt(Math.max(0,1-((t-(T0+T1)/2)/((T1-T0)/2))**2));
const ts=[4,8,12,16,20,T0];for(let k=1;k<=N;k++)ts.push(T0+(T1-T0)*k/N);ts.push(52,56,60,64,70,76,80,84);
const both=(a,b,c,e,s)=>{quad4(a,b,c,e,s);quad4(b,a,e,c,s)};
for(let i=0;i<ts.length-1;i++){const a=ts[i],b=ts[i+1],A=y(a),B=y(b);
quad4(Q(a,-1.4),Q(b,-1.4),Q(a,8.2),Q(b,8.2),11);quad4(Q(b,-1.4),Q(a,-1.4),Q(b,8.2),Q(a,8.2),11);
for(const[u,v]of[[L0,-1.4],[8.2,L1]]){both(Q(a,u,.12),Q(b,u,.12),Q(a,v,.12),Q(b,v,.12),8);const e=u<0?v:u;both(Q(a,e,-.05),Q(b,e,-.05),Q(a,e,.12),Q(b,e,.12),40)}
const over=a>=T0&&b<=T1;for(const s of[L0,L1]){const g=s<0?-1:1,l=t=>over?ar(t):-3,lo=(t,o)=>v3(p(t,o),l(t)),w=s+g*.02;both(lo(a,s),lo(b,s),Q(a,s),Q(b,s),21);
if(b<=80){const q=s-g*.4;both(Q(a,s),Q(b,s),Q(a,s,1.15),Q(b,s,1.15),21);both(Q(a,q),Q(b,q),Q(a,q,1.15),Q(b,q,1.15),21);both(Q(a,s+g*.1,1.15),Q(b,s+g*.1,1.15),Q(a,q-g*.1,1.15),Q(b,q-g*.1,1.15),45);both(Q(a,s+g*.1,-.35),Q(b,s+g*.1,-.35),Q(a,s+g*.1,-.05),Q(b,s+g*.1,-.05),45)}
if(over)both(lo(a,s+g*.05),lo(b,s+g*.05),v3(p(a,s+g*.05),ar(a)+.75),v3(p(b,s+g*.05),ar(b)+.75),40)}
if(over)both(v3(p(a,L0),ar(a)),v3(p(b,L0),ar(b)),v3(p(a,L1),ar(a)),v3(p(b,L1),ar(b)),46)}
for(const t of[T0,T1]){sheer(p(t,L0),p(t,L1),-3,1.3,21);sheer(p(t,L1),p(t,L0),-3,1.3,21)}
for(const s of[L0,L1])for(const t of[T0-1,T1+1]){const c=p(t,s);box6(c[0],y(t)-.1,c[1],1.1,1.7,1.1,40)}
for(let t=8;t<82;t+=7)both(Q(t,3.25,.03),Q(t+2.6,3.25,.03),Q(t,3.45,.03),Q(t+2.6,3.45,.03),33)}
{// ---------- the Byker Wall, Ralph Erskine 1975-78, as far as this map goes: Salisbury House stepping up the bank, then the curve of Northumberland Terrace
const BR=[2,2,42,2,79,1],v=(q,y)=>[q[0],y,q[1]],both=(a,b,c,e,s)=>{quad4(a,b,c,e,s);quad4(b,a,e,c,s)};
// patterned brick laid in stepped diagonals and chevrons, drawn as runs of one colour
const pat=(F,x0,x1,o,y0,y1,sg,m,Y0)=>{const cw=.75,ch=.6;for(let y=y0,r=0;y<y1-.01;y+=ch,r++){const Y=Math.min(y1,y+ch),q=Math.floor((y-Y0)/ch);let run=null,from=x0;for(let x=x0;x<=x1+.001;x+=cw){let c=null;if(x<x1-.001){const X=Math.floor((x+sg)/cw),zig=m?Math.abs(((X%28)+28)%28-14):X;const k=Math.floor((zig+q*(m?1:1.0))/3);c=q>13&&((X/9|0)%3==1)?1:BR[((k%6)+6)%6]}if(c!==run){if(run!==null)F.q(from,Math.min(x,x1),o,y,Y,run);run=c;from=x}}if(run!==null&&from<x1-.01)F.q(from,x1,o,y,Y,run)}};
const pane=(F,x,y,w,h,o,s=33)=>{F.q(x-w/2-.12,x+w/2+.12,o+.04,y-.12,y+h+.12,s);F.q(x-w/2,x+w/2,o+.08,y,y+h,22)};
const roof=(a,b,c,e,h0,h1,s)=>{both(v(a,h0),v(b,h0),v(c,h1),v(e,h1),s);both(v(a,h0-.35),v(b,h0-.35),v(a,h0),v(b,h0),59);both(v(c,h1-.35),v(e,h1-.35),v(c,h1),v(e,h1),59)};
// one length of wall from P to R: w points to the road side
const unit=(P,R,out,inn,top,hin,sg,st)=>{const L=Math.hypot(R[0]-P[0],R[1]-P[1]),u=[(R[0]-P[0])/L,(R[1]-P[1])/L],w=st.w?st.w:[[u[1],-u[0]],[u[1],-u[0]]],at=(E,k,o)=>[E[0]+w[k][0]*o,E[1]+w[k][1]*o],a=at(P,0,out),b=at(R,1,out),c=at(P,0,-inn),e=at(R,1,-inn),go=Math.min(gy(...a),gy(...b)),gi=Math.min(gy(...c),gy(...e)),lo=Math.min(go,gi)-1.5;
const F=front(b,a),K=front(c,e),l=F.L,Y0=st.y0??go;pat(F,0,l,0,go-1.2,top,-sg-l,st.m,Y0);sheer(c,e,lo,Math.min(gi+5.6,hin),st.ib);if(hin>gi+5.6)sheer(c,e,gi+5.6,hin,st.iw);
// small windows on the road side, each with its bright ventilator
for(let f=0,y=go+1.7;y+1<top-.5;y+=2.7,f++)for(let x=1.4+(f%2)*.9;x<l-.9;x+=3.3){const k=hash(x+sg*3.1,f+7);if(k<.22)continue;const big=f>2&&k>.55,z=big?1.15:.7;pane(F,x,y,z,z,.02,big?33:24);if(big)near(()=>F.box(x+z/2+.12,x+z/2+.42,.02,.28,y-.05,y+z+.1,k>.8?32:31))}
// sheltered side: doors and windows, white or brick above, long timber balconies
{const q=K.L;for(let x=1.3;x<q-.8;x+=2.9){const i=Math.round((x+sg)/2.9);if(i%2){K.q(x-.5,x+.5,.05,gi,gi+2.1,[16,31,61,32][i&3]);K.box(x-1,x+1,0,1,gi+2.35,gi+2.55,st.bc)}else pane(K,x,gi+.9,1.4,1.2,0);pane(K,x,gi+3.5,1.2,1.2,0);for(let y=gi+6.6;y+1.2<hin;y+=2.8)pane(K,x,y,1.3,1.2,0)}
for(let y=gi+5.6,j=0;y+2<hin;y+=2.8,j++)if(st.long?j<2:1){const S=st.long?[[0,q]]:[[.6,q*.42],[q*.58,q-.6]];for(const[s,t]of S){if(t-s<1)continue;K.box(s,t,0,1.5,y-.12,y+.06,20);both(K.P(s,1.5).concat(0)&&v(K.P(s,1.5),y+.1),v(K.P(t,1.5),y+.1),v(K.P(s,1.5),y+1.1),v(K.P(t,1.5),y+1.1),st.bc);if(!st.long)for(const m of[s,t])both(v(K.P(m,0),y+.1),v(K.P(m,1.5),y+.1),v(K.P(m,0),y+1.1),v(K.P(m,1.5),y+1.1),st.bc)}}}
if(st.e0)both(v(a,lo),v(c,lo),v(a,top),v(c,hin),st.ew??1);if(st.e1)both(v(b,lo),v(e,lo),v(b,top),v(e,hin),st.ew??1);
const ov=.45,A=at(P,0,out+ov),B=at(R,1,out+ov),G=at(P,0,-inn-ov),H=at(R,1,-inn-ov);roof(A,B,G,H,top+.15,hin+.1,st.r);return[a,b,c,e,go,gi]};
const A=[1156.4,-717.4],B=[1223.9,-780.9],q=Math.hypot(B[0]-A[0],B[1]-A[1]),u=[(B[0]-A[0])/q,(B[1]-A[1])/q],P=t=>[A[0]+u[0]*t,A[1]+u[1]*t];
const S=[[0,5,29.3,28.6],[5,13,30.7,30],[13,20,33.6,32.6],[20,28,38.9,36.6],[28,36,35.8,34.6],[36,44,35.8,34.6],[44,51,36.7,35.4],[51,60,42.4,39.6],[60,67,39.1,37.6],[67,75,39.1,37.6],[75,82,39.3,37.8],[82,91.5,45.2,42.2]];
S.forEach(([a,b,h,k],i)=>unit(P(a),P(b),4.6,4.2,h,k,a,{r:[60,9,60,59,60,9,60,60,9,60,9,60][i],ib:i%3?1:42,iw:i%2?33:1,bc:38,e0:1,e1:1,m:i>5&&i<10,y0:22}));
// lower outshots along the foot on the road side, under lean-to roofs
for(const[a,b,h]of[[16,27,31.6],[28,50,33.2],[53,82,36.3]]){const F=front([P(b)[0]+u[1]*6.6,P(b)[1]-u[0]*6.6],[P(a)[0]+u[1]*6.6,P(a)[1]-u[0]*6.6]),g=Math.min(gy(...F.P(0,0)),gy(...F.P(F.L,0)));pat(F,0,F.L,0,g-1,h-1.4,-b,1,22);both(v(F.P(0,.3),h-1.3),v(F.P(F.L,.3),h-1.3),v(F.P(0,-2.1),h),v(F.P(F.L,-2.1),h),60);for(const x of[0,F.L])both(v(F.P(x,0),g-1),v(F.P(x,-2),g-1),v(F.P(x,0),h-1.4),v(F.P(x,-2),h-.2),82);for(let x=2;x<F.L-1;x+=4.2)pane(F,x,g+2.2,.8,.8,.02,24)}
// Northumberland Terrace
const C=[[1228.6,-784.4],[1230.4,-786.9],[1232.6,-789.3],[1235,-791.7],[1237.7,-793.9],[1240.7,-795.8],[1244,-797.3],[1247.4,-798.4],[1251,-798.9],[1254.6,-799],[1258.2,-798.6],[1261.6,-797.8],[1264.8,-796.3],[1268,-794.3],[1270.9,-792.3]],NN=C.map((_,i)=>{const a=C[Math.max(0,i-1)],b=C[Math.min(C.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[1]-a[1])/l,-(b[0]-a[0])/l]});
let sg=0;for(let i=0;i<C.length-1;i++){const z=unit(C[i],C[i+1],3.7,3.9,46,i?44.6:47.6,sg,{w:[NN[i],NN[i+1]],r:i%5==2?9:60,ib:1,iw:33,bc:61,long:1,e0:i==0,e1:i==C.length-2,ew:i?74:33,m:1,y0:31});if(i==0){// the white fin at the end, running up to a point
const[a,,c]=z;both(v(c,30),v(a,30),v(c,51.5),v(a,46.2),33)}sg+=Math.hypot(C[i+1][0]-C[i][0],C[i+1][1]-C[i][1])}}
