
// trains: u is where the low end of the train sits along its line; they ease off, call at the platform, and pull away
const coach=(L,b,s,r)=>model([[0,.55,0,2.7,.7,L,24],[0,1.05,0,2.95,1.15,L,b],[0,2.2,0,2.97,.85,L*.96,22],[0,3.05,0,2.95,.4,L,s],[0,3.45,0,2.6,.45,L*.98,r]]);
const stock=[[coach(22,31,33,5),28],[coach(26,32,33,32),18]].map(([g,n])=>({o:herd(g,plain_,n,()=>0),n:0}));
const line=Object.fromEntries(D.tracks.map(([n,p])=>{const m=p.length/3,L=[0];for(let i=1;i<m;i++)L.push(L[i-1]+Math.hypot(p[i*3]-p[i*3-3],p[i*3+2]-p[i*3-1]));return[n,{p,L,n:m,len:L[m-1],hid:D.hid[n]}]}));
const closest=(e,x,z)=>{let b=0,d=1e9;for(let i=0;i<e.n;i++){const q=Math.hypot(e.p[i*3]-x,e.p[i*3+2]-z);if(q<d){d=q;b=i}}return e.L[b]};
const trains=[];const run=(n,k,cars,len,vmax,d,o,start,{stop=null,turn=false,park=false}={})=>{const e=line[n],f=stock[k];trains.push({n,e,f,cars,len,vmax,d,o,full:cars*(len+.8),u:start(e),stop:stop&&stop(e),turn,park,v:park?0:vmax*.7,called:false,i0:f.n,wait:0});f.n+=cars};
run('m1',0,7,22,20,1,0,e=>closest(e,-847,150)-420,{stop:e=>closest(e,-622,-49)-7*22.8});
run('m2',0,5,22,20,-1,0,e=>closest(e,-298,-114),{stop:e=>closest(e,-760,15)});
run('c1',0,4,22,16,-1,0,e=>closest(e,-256,-21),{stop:e=>4,turn:true});
run('c2',0,3,22,16,-1,0,e=>closest(e,190,264),{stop:e=>4,turn:true});
run('w1',0,2,22,15,-1,0,e=>.6*e.len,{stop:e=>4,turn:true});run('bay2',0,3,22,0,1,0,e=>6,{park:true});
run('byker',1,3,26,14,1,1.9,e=>.55*e.len);run('byker',1,3,26,14,-1,1.9,e=>.8*e.len);
run('qeii',1,3,26,13,1,1.9,e=>.4*e.len);run('qeii',1,3,26,13,-1,1.9,e=>1.2*e.len);
run('stock',1,2,26,11,1,0,e=>120);
{const at=e=>closest(e,1152.5,1152.4)-26.8;run('gs2',1,2,26,15,1,0,e=>.35*e.len,{stop:at});run('gs1',1,2,26,15,-1,0,e=>.95*e.len,{stop:at})}
for(const f of stock)f.o.count=f.n;
const spot=(e,s)=>{let a=0,b=e.n-1;while(b-a>1){const m=a+b>>1;e.L[m]<=s?a=m:b=m}const t=(s-e.L[a])/(e.L[b]-e.L[a]||1),i=a*3,j=b*3,p=e.p;return[p[i]+(p[j]-p[i])*t,p[i+1]+(p[j+1]-p[i+1])*t,p[i+2]+(p[j+2]-p[i+2])*t]};
// platform 1's train crosses the main line on the level: it waits outside unless nothing is due
const J={};for(const n of['m1','m2','c1']){const e=line[n],a=closest(e,-490,-66),b=closest(e,-345,n=='c1'?-68:-90);J[n]=[Math.min(a,b),Math.max(a,b)]}
const clearRoad=()=>trains.every(t=>{const j=J[t.n];if(!j||t.n=='c1')return true;const lo=t.u,hi=t.u+t.full;return t.d>0?lo>j[1]+10||hi<j[0]-650:hi<j[0]-10||lo>j[1]+650});
const hold=t=>{if(t.n!='c1'||clearRoad())return 1e9;const j=J.c1,q=t.d<0?t.u-j[1]-12:j[0]-8-t.u-t.full;return q>-6?Math.max(0,q):1e9};
const rolling=dt=>{for(const t of trains){const{e}=t;
if(!t.park){if(t.wait>0)t.wait-=dt;else{let lim=t.vmax;const h=hold(t);if(h<1e8)lim=Math.min(lim,Math.sqrt(1.8*h));if(t.stop!=null&&!t.called){const left=(t.stop-t.u)*t.d;if(left>=0)lim=Math.min(lim,Math.sqrt(2*.9*left)+.25);
if(left>=0&&left<.6){t.called=true;t.wait=9;t.v=0;if(t.turn)t.d=-t.d}}
if(t.wait<=0){t.v=Math.min(lim,t.v+.9*dt);t.u+=t.v*t.d*dt}
if(t.d>0?t.u>e.len+5:t.u<-t.full-5){t.called=false;t.wait=8;if(t.turn){t.d=-1;t.u=e.len}else t.u=t.d>0?-t.full:e.len}}}
for(let i=0;i<t.cars;i++){const lo=t.u+i*(t.len+.8),hi=lo+t.len;if(lo<0||hi>e.len||e.hid&&lo<e.hid[1]&&hi>e.hid[0]){t.f.o.setMatrixAt(t.i0+i,M.makeScale(0,0,0));continue}
const a=spot(e,hi),b=spot(e,lo),dx=a[0]-b[0],dz=a[2]-b[2],l=Math.hypot(dx,dz)||1,o=t.o*(t.turn?1:t.d);
t.f.o.setMatrixAt(t.i0+i,M.compose(V((a[0]+b[0])/2+dz/l*o,(a[1]+b[1])/2+.05,(a[2]+b[2])/2-dx/l*o),Q.setFromEuler(eu.set(-Math.atan2(a[1]-b[1],l),Math.atan2(dx,dz),0)),one))}t.f.o.instanceMatrix.needsUpdate=true}};
rolling(0);
