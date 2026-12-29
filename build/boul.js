{// ---------- St James' Boulevard: a kerbed median, double-headed lamps, lane lines and edge lines
const pts=a=>a.reduce((r,v,i)=>(i%2?r[r.length-1].push(v):r.push([v]),r),[]),W=pts(D.boul.w),E=pts(D.boul.e),gap=z=>D.boul.gap.some(g=>Math.abs(z-g)<7.2),Y=(x,z)=>gy(x,z);
const M_=W.map((p,i)=>{const q=E[i],w=q[0]-p[0],m=Math.max(.25,w/2-3.95);return{z:p[1],c:(p[0]+q[0])/2,m}});
for(let i=0;i<M_.length-1;i++){const a=M_[i],b=M_[i+1];if(gap(a.z)||gap(b.z))continue;const yy=(a_,s)=>Math.max(Y(a_.c,a_.z),Y(a_.c+s*a_.m,a_.z))+.34,H=[yy(a,-1),yy(a,1)],J=[yy(b,-1),yy(b,1)],ya=Math.max(...H),yb=Math.max(...J),A=s=>[a.c+s*a.m,a.z],B=s=>[b.c+s*b.m,b.z],wide=Math.min(a.m,b.m)>1.1;
for(const s of[-1,1]){const p=A(s),q=B(s);quad4(v3(p,ya-.9),v3(p,ya),v3(q,yb-.9),v3(q,yb),33);if(wide){const p1=[p[0]-s*.45,p[1]],q1=[q[0]-s*.45,q[1]];quad4(v3(p,ya),v3(p1,ya),v3(q,yb),v3(q1,yb),21)}}
const k=wide?.45:0;quad4(v3([a.c-a.m+k,a.z],ya),v3([a.c+a.m-k,a.z],ya),v3([b.c-b.m+k,b.z],yb),v3([b.c+b.m-k,b.z],yb),wide?12:21);
if(gap(M_[i-1]?.z??-463)||i==0)quad4(v3(A(-1),ya-.9),v3(A(1),ya-.9),v3(A(-1),ya),v3(A(1),ya),21);if(gap(M_[i+2]?.z??1e4)||i==M_.length-2)quad4(v3(B(-1),yb-.9),v3(B(1),yb-.9),v3(B(-1),yb),v3(B(1),yb),21);
if(i%6==3){const x=a.c,z=a.z,y=ya;taper(x,z,.17,.1,y-.3,y+9,59,6);box6(x,y+8.7,z,4.4,.16,.16,59);for(const s of[-2.4,2.4])box6(x+s,y+8.6,z,1.3,.24,.45,24)}}
// white lines: dashes between the lanes, a solid line along each edge
for(const P of[W,E]){let run=0;const F=(a,b,t,o)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),x=(b[0]-a[0])/L,z=(b[1]-a[1])/L,X=a[0]+x*t-z*o,Z=a[1]+z*t+x*o;return[X,Y(X,Z)+.3,Z]};
for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!gap(a[1])&&!gap(b[1])){for(let s=(8-run)%8;s<L-.6;s+=8){const e=Math.min(L,s+3.4);quad4(F(a,b,s,-.13),F(a,b,s,.13),F(a,b,e,-.13),F(a,b,e,.13),33)}near(()=>{for(const o of[-3.35,3.35])quad4(F(a,b,0,o-.07),F(a,b,0,o+.07),F(a,b,L,o-.07),F(a,b,L,o+.07),33)})}run=(run+L)%8}}
// signalled crossings: a stop line, studs and traffic lights, no beacons
for(let i=0;i<D.boul.x.length;i+=6){const[x,z,dx,dz,w,s]=D.boul.x.slice(i,i+6),P=(t,o)=>{const X=x+dx*t-dz*o,Z=z+dz*t+dx*o;return[X,Y(X,Z)+.31,Z]},inb=(w>0)==(s>0);
near(()=>{for(const t of[-1.5,1.5])for(let o=-3.2;o<=3.2;o+=.8)quad4(P(t-.12,o-.12),P(t-.12,o+.12),P(t+.12,o-.12),P(t+.12,o+.12),33)});if(inb){const t=s*2.9;quad4(P(t-.2,-3.6),P(t-.2,3.6),P(t+.2,-3.6),P(t+.2,3.6),33);
for(const o of[-4.6,4.6]){const p=P(s*2.6,o),y=p[1];taper(p[0],p[2],.1,.1,y-.4,y+2.6,24,6);box6(p[0],y+2.5,p[2],.5,1.35,.5,24);for(const[k,c]of[[3.5,31],[3.08,32],[2.68,38]])box6(p[0],y+k,p[2]+s*.16,.28,.26,.34,c)}}}}
