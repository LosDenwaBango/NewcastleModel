{// ---------- St James' Park: the ways up from the street. South-east, a raised terrace outside the turnstiles with a broad curved flight down to Strawberry Place
const P=59.2,st=(R0,R1,c,y0,y1,k,a0,a1)=>{const n=12,p=(r,i)=>{const t=a0+(a1-a0)*i/n;return[c[0]+Math.sin(t)*r,c[1]+Math.cos(t)*r]};for(let s=0;s<k;s++){const r=R0+(R1-R0)*s/k,q=R0+(R1-R0)*(s+1)/k,y=y1-(y1-y0)*(s+1)/k,Y=y1-(y1-y0)*s/k;for(let i=0;i<n;i++){const a=p(r,i),b=p(r,i+1),d=p(q,i),e=p(q,i+1);quad4(v3(a,y),v3(b,y),v3(d,y),v3(e,y),13);sheer(a,b,y-.05,Y,22)}for(const i of[0,n]){const a=p(r,i),d=p(q,i);sheer(a,d,y0-1.5,y+.02,21)}}
// cheek walls and a rail down the middle
for(const i of[0,n]){const a=p(R0-.4,i),d=p(R1,i),H=new Kit;H.beam(V(a[0],y1+1,a[1]),V(d[0],y0+1.2,d[1]),.12,.12);for(let j=0;j<=4;j++){const f=j/4,x=a[0]+(d[0]-a[0])*f,z=a[1]+(d[1]-a[1])*f,y=y1+(y0+.2-y1)*f;H.beam(V(x,y-.3,z),V(x,y+1,z),.1,.1)}for(const g of H.g)put(g,20)}
{const H=new Kit,i=n/2,a=p(R0,i),d=p(R1,i);H.beam(V(a[0],y1+1,a[1]),V(d[0],y0+1.1,d[1]),.12,.12);for(let j=0;j<=4;j++){const f=j/4,x=a[0]+(d[0]-a[0])*f,z=a[1]+(d[1]-a[1])*f,y=y1+(y0+.1-y1)*f;H.beam(V(x,y-.2,z),V(x,y+1,z),.1,.1)}for(const g of H.g)put(g,20)}return p};
const c=[-895.2,-801],a=.4,p=st(19,27.5,c,56,P,20,-a,a),n=12,front_=[];for(let i=0;i<=n;i++)front_.push(p(19,i));
// the terrace, level with the higher ground behind the stand
const T=[[-904.5,-792],[-901,-797],[-899.5,-806],[-900,-820],[-896.3,-820],[-892.5,-808],[-887.8,-797],...front_.slice().reverse()];
lid([T],P,49);for(let i=0;i<T.length;i++){const u=T[i],v=T[(i+1)%T.length];if(i>=7&&i<T.length-1)continue;sheer(u,v,54.5,P,21)}
near(()=>{const e=[[-896.3,-819],[-892.5,-808],[-887.8,-797],front_[n]];for(let i=0;i<e.length-1;i++){const u=e[i],v=e[i+1],l=Math.hypot(v[0]-u[0],v[1]-u[1]),H=new Kit;for(const y of[.55,1.05])H.beam(V(u[0],P+y,u[1]),V(v[0],P+y,v[1]),.08,.08);for(let t=0;t<=l;t+=2){const x=u[0]+(v[0]-u[0])*t/l,z=u[1]+(v[1]-u[1])*t/l;H.beam(V(x,P,z),V(x,P+1.05,z),.08,.08)}for(const g of H.g)put(g,20)}});
// south-west, up from Barrack Road: a wide flight, and a stone wall holding the planted bank beside it
flight([-1045.2,-732.3],[-1040.6,-734.9],3.9,15,55.35,58.1,{s:13,rails:[-3.9,0,3.9],deep:3});
lid([[[-1042.5,-738.3],[-1038.7,-731.5],[-1037.2,-732.4],[-1041,-739.2]]],58.12,49);
const W=[[-1038.9,-731.3,58],[-1039.6,-724.5,57.3],[-1037.2,-718,56.6],[-1032.8,-710.5,55.9],[-1027,-704.5,55]];for(let i=0;i<W.length-1;i++){const[u,v]=[W[i],W[i+1]];quad4([u[0],u[2]-4.5,u[1]],[v[0],v[2]-4.5,v[1]],[u[0],u[2]+.35,u[1]],[v[0],v[2]+.35,v[1]],21);
const k=[5.5,-1.5],U=[u[0]+k[0],Math.max(u[2]-.2,gy(u[0]+k[0],u[1]+k[1])+.1),u[1]+k[1]],Q=[v[0]+k[0],Math.max(v[2]-.2,gy(v[0]+k[0],v[1]+k[1])+.1),v[1]+k[1]];quad4([u[0],u[2]+.1,u[1]],[v[0],v[2]+.1,v[1]],U,Q,12);quad4([u[0]-.25,u[2]+.36,u[1]],[v[0]-.25,v[2]+.36,v[1]],[u[0]+.4,u[2]+.36,u[1]],[v[0]+.4,v[2]+.36,v[1]],46)}
}
