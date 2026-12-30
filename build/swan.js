{// ---------- 55 Degrees North: walls, railings, steps and subways round the roundabout
const S=D.swan,off=(w,k)=>[w[0]+w[4]*k,w[1]+w[5]*k],rail=(A,B,s)=>{const L=Math.hypot(B[0]-A[0],B[2]-A[2]);if(L<.2)return;const n=Math.max(1,Math.round(L/1.8)),at=(t,y)=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t+y,A[2]+(B[2]-A[2])*t],bar=(t,T,y,h)=>{const a=at(t,y),b=at(T,y);quad4(a,b,at(t,y+h),at(T,y+h),s)};
bar(0,1,1.02,.09);for(let i=0;i<=n;i++){const p=at(i/n,0);box6(p[0],p[1],p[2],.09,1.1,.09,s)}near(()=>{bar(0,1,.12,.05);const m=Math.max(1,Math.round(L/.3));for(let i=1;i<m;i++){const t=i/m,e=.025/L;quad4(at(t-e,.1),at(t+e,.1),at(t-e,1.05),at(t+e,1.05),s)}})};
for(const[rl,cap,strip,W]of S.w)for(let i=0;i<W.length-1;i++){const a=W[i],b=W[i+1],P=(w,k,y)=>{const p=off(w,k);return[p[0],y,p[1]]};
quad4(P(a,0,a[3]-.7),P(b,0,b[3]-.7),P(a,0,a[2]+cap),P(b,0,b[2]+cap),43);quad4(P(a,.32,a[2]-.6),P(b,.32,b[2]-.6),P(a,.32,a[2]+cap),P(b,.32,b[2]+cap),43);quad4(P(a,-.05,a[2]+cap),P(b,-.05,b[2]+cap),P(a,.37,a[2]+cap),P(b,.37,b[2]+cap),3);quad4(P(a,-.05,a[2]+cap-.14),P(b,-.05,b[2]+cap-.14),P(a,-.05,a[2]+cap),P(b,-.05,b[2]+cap),3);
if(!i||i==W.length-2){const w=i?b:a;quad4(P(w,0,w[3]-.7),P(w,.32,w[3]-.7),P(w,0,w[2]+cap),P(w,.32,w[2]+cap),43);if(W.length==2)quad4(P(b,0,b[3]-.7),P(b,.32,b[3]-.7),P(b,0,b[2]+cap),P(b,.32,b[2]+cap),43)}
if(strip)quad4(P(a,.3,a[2]+.06),P(b,.3,b[2]+.06),P(a,2.25,a[2]+.07),P(b,2.25,b[2]+.07),36);
if(rl)rail(P(a,.16,a[2]+cap),P(b,.16,b[2]+cap),rl)}
for(const[q,st]of S.p){const c=[0,1,2,3].map(i=>[q[i*3],q[i*3+2],q[i*3+1]]),mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[2]+(b[2]-a[2])*t];
if(!st){quad4(c[0],c[1],c[3],c[2],36);continue}
const a=c[0][1],b=c[2][1],n=Math.round((b-a)/.165);for(let i=0;i<n;i++){const l=mix(c[0],c[3],i/n),r=mix(c[1],c[2],i/n),L=mix(c[0],c[3],(i+1)/n),R=mix(c[1],c[2],(i+1)/n),y=a+(b-a)*(i+1)/n,Y=a+(b-a)*i/n,v=(p,h)=>[p[0],h,p[1]];quad4(v(l,Y),v(r,Y),v(l,y),v(r,y),8);quad4(v(l,y),v(r,y),v(L,y),v(R,y),4);near(()=>{const e=.18,g=(p,P)=>[p[0]+(P[0]-p[0])*e,p[1]+(P[1]-p[1])*e];quad4(v(l,y+.01),v(r,y+.01),v(g(l,L),y+.01),v(g(r,R),y+.01),76)})}}
for(const q of S.l){const c=[0,1,2,3].map(i=>[q[i*3],q[i*3+2],q[i*3+1]]);quad4(c[0],c[1],c[3],c[2],36)}
// tunnel mouths: concrete round the opening, white walls and lights inside
for(const[x,z,dx,dz,w,y,h,L,W_,hi,rl,end,art]of S.t){const P=(o,k,Y)=>[x+dx*k-dz*o,Y,z+dz*k+dx*o],a=w/2,A=W_/2+.32,t=hi+.32,Q=(o,O,k,K,Y,T,s)=>quad4(P(o,k,Y),P(O,K,Y),P(o,k,T),P(O,K,T),s);
Q(-A,-a,0,0,y-.6,t,43);Q(a,A,0,0,y-.6,t,43);Q(-a,a,0,0,y+h,t,43);Q(-A,A,.32,.32,hi-.4,t,43);quad4(P(-A,-.05,t),P(A,-.05,t),P(-A,.37,t),P(A,.37,t),3);Q(-A,A,-.05,-.05,t-.14,t,3);
quad4(P(-A-1,.3,hi+.05),P(A+1,.3,hi+.05),P(-A-1,3.7,hi+.05),P(A+1,3.7,hi+.05),36);
const M=end?L:L/2+.05;quad4(P(-a,0,y),P(a,0,y),P(-a,M,y),P(a,M,y),13);quad4(P(-a,0,y+h),P(a,0,y+h),P(-a,M,y+h),P(a,M,y+h),33);for(const o of[-a,a])Q(o,o,0,M,y,y+h,33);if(end)Q(-a,a,M,M,y,y+h,24);
rail(P(-A,.16,t),P(A,.16,t),rl);
near(()=>{for(const s of[-1,1]){for(let k=1;k<M-1;k+=2.6)Q(s*(a-.03),s*(a-.03),k,k+.8,y+h-.32,y+h-.1,32);if(art==1)for(let k=1.2,i=0;k<M-1;k+=1.7,i++)Q(s*(a-.03),s*(a-.03),k,k+.9,y+.7,y+h-.45,[31,61,12,76,24][(i+(s>0?2:0))%5])}
if(art==2)Q(a-.03,a-.03,.3,M,y,y+h-.35,16)})}
}
