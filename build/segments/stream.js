// ---------- the city arrives in 420 m squares: the nearest in full, distant ones without their small pieces, and squares ahead of the way the view is moving before it gets there
let lodK=1,fresh=0;const lod=[],herds=[],fixed=[],{chim,stands,topcars}=D,solid=[],T_=D.T,LD={bytes:D.bytes0,busy:0,t0:performance.now(),first:0,pend:0,err:0};
const REACH=touch?{B:1250,N:720,G:1250}:{B:1600,N:900,G:1600},ALWAYS={R:1,F:1,S:1},segs=Object.entries(D.man).map(([k,m])=>{const[i,j]=k.split('_').map(Number);return{k,m,x:(i+.5)*T_,z:(j+.5)*T_,lv:{},d:1e9,near:false}});
const SKETCH=make({KIND:3}),seats=new Map;
const crew=Array.from({length:Math.min(3,Math.max(1,(navigator.hardwareConcurrency||4)-2))},()=>{const w=new Worker(URL.createObjectURL(new Blob([WORK],{type:'text/javascript'})));w.onmessage=e=>{const f=seats.get(e.data.id);seats.delete(e.data.id);f(e.data)};return w});
let ticket=0;const ask=u=>new Promise(r=>{const id=++ticket;seats.set(id,r);crew[id%crew.length].postMessage({id,u:new URL(u,location.href).href})});
const tex=b=>{const t=new T.Texture(b);t.flipY=false;t.anisotropy=8;t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;return t};
const skinOf=(s,kd,ed)=>{const g=s.lv.G;if(kd!=1||!g?.ok)return SKIN[kd][ed];return g.skin[ed]??=(()=>{const q=SKIN[1][ed],m=new T.ShaderMaterial({glslVersion:T.GLSL3,side:T.DoubleSide,vertexShader:VS,fragmentShader:FS,defines:q.defines});m.uniforms={...U,ground:{value:g.tx[0]},ground2:{value:g.tx[1]},ground3:{value:g.tx[2]},box:{value:g.box}};return m})()};
const dressG=s=>{for(const w of['N','F'])for(const m of s.lv[w]?.ms||[])if(m.userData.k==1)m.material=skinOf(s,1,m.userData.e);for(const w of['B','R'])for(const m of s.lv[w]?.ms||[])if(m.userData.k==1)m.material=skinOf(s,1,m.userData.e)};
const arrive=(s,w,d)=>{const l=s.lv[w];if(w=='G'){l.tx=d.im.map(tex);l.skin=[];l.box=new T.Vector4(...d.box);for(const t of l.tx)ren.initTexture(t)}
else{l.ms=d.parts.map(p=>{const g=new T.BufferGeometry,B=(a,n,z)=>new T.BufferAttribute(a,n,z);g.setIndex(B(p.index,1));g.setAttribute('position',B(p.position,3));g.setAttribute('normal',B(p.normal,4,true));g.setAttribute('slot',B(p.slot,1));g.setAttribute('cell',B(p.cell,2));g.setAttribute('cnt',B(p.cnt,2));g.setAttribute('seed',B(p.seed,1));
const[a,b,c,e,f,h]=p.bb;g.boundingBox=new T.Box3(V(a,b,c),V(e,f,h));g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere);const m=new T.Mesh(g,w=='S'?SKETCH:skinOf(s,p.kd,p.ed));m.userData={k:p.kd,e:p.ed};m.matrixAutoUpdate=false;m.visible=false;sc.add(m);return m})}
l.ok=true;if(w=='G')dressG(s);fresh++};
const drop=(s,w)=>{const l=s.lv[w];delete s.lv[w];if(w=='G'){dressG(s);for(const t of l.tx){t.image?.close?.();t.dispose()}for(const m of l.skin)m?.dispose()}else for(const m of l.ms){sc.remove(m);m.geometry.dispose()}fresh++};
// the first view waits only for the squares close by; the rest follow straight after
const first_=(w,d)=>w=='F'?d<1000:w=='R'?d>=420&&d<1000:(w=='B'||w=='G')&&d<420;
const ready=[],had=new Set;const fetch_=(s,w)=>{s.lv[w]={};LD.busy++;ask(`t/${s.k}_${w}.bin`).then(d=>{LD.busy--;if(d.err){delete s.lv[w];s.wait=performance.now()+2500;LD.err++;return}if(!had.has(s.k+w)){had.add(s.k+w);LD.bytes+=d.bytes}ready.push([s,w,d])})};
// where to look: round the camera, round what it looks at, where it will be in a moment, and where a flight will land
const pv=V(0,0,0),vel=V(0,0,0),spots=[];let tp=0,tw=-1e9;
const plan=now=>{const p=cam.position,dt=(now-tp)/1000;if(dt>0&&dt<1){const v=V((p.x-pv.x)/dt,0,(p.z-pv.z)/dt);if(v.length()>2000)v.setLength(2000);vel.lerp(v,Math.min(1,dt*5))}pv.copy(p);tp=now;if(now-tw<120)return;tw=now;
const ahead=vel.clone().multiplyScalar(1.4);if(ahead.length()>800)ahead.setLength(800);spots.length=0;spots.push([p.x,p.y-30,p.z],[ctl.target.x,Math.max(0,p.y-400),ctl.target.z]);if(ahead.length()>25)spots.push([p.x+ahead.x,p.y-30,p.z+ahead.z]);if(fly)spots.push([fly.b.x,fly.b.y-30,fly.b.z],[fly.d.x,Math.max(0,fly.b.y-400),fly.d.z]);
const want=[];LD.pend=0;cam.getWorldDirection(wd_);for(const s of segs){let d=1e9;for(const[x,y,z]of spots)d=Math.min(d,Math.hypot(Math.max(0,Math.abs(x-s.x)-T_/2),y,Math.max(0,Math.abs(z-s.z)-T_/2)));s.d=d;const ang=(s.x-p.x)*wd_.x+(s.z-p.z)*wd_.z<-250?500:0;
for(const w in s.m){const far=ALWAYS[w]?1e9:REACH[w]*lodK0,l=s.lv[w];if(l){if(l.ok&&d>far*1.3)drop(s,w);else if(!l.ok&&d<700)LD.pend++;continue}if(d>far||s.wait>now)continue;if(!LD.first&&!first_(w,d)||w=='R'&&s.lv.B)continue;if(d<700)LD.pend++;want.push([d+ang+({B:0,G:60,N:120,F:d<560?900:150,R:d<1100?700:100,S:600})[w],s,w])}}
if(LD.busy<8&&want.length){want.sort((a,b)=>a[0]-b[0]);for(const[,s,w]of want.slice(0,8-LD.busy))fetch_(s,w)}LD.want=want.length+LD.busy};
const wd_=V(0,0,0),lodK0=1;
let fn=0,fa=0;const thin=()=>{const now=performance.now();if(moving){if(now-fa<500){fn+=(now-fa-fn)*.04;if(fn>1)LD.fps=Math.round(1000/fn)}fa=now}else fa=0;plan(now);
// no more than a little new geometry each frame, so arrivals do not make the view stutter
let n=0;ready.sort((a,b)=>a[0].d-b[0].d);while(ready.length&&(n<(LD.first?1.2e6:1e9))){const[s,w,d]=ready.shift();if(!s.lv[w])continue;arrive(s,w,d);n+=d.raw}
const p=cam.position;for(const s of segs){const d=Math.hypot(Math.max(0,Math.abs(p.x-s.x)-210),p.y-30,Math.max(0,Math.abs(p.z-s.z)-210)),o=Math.round(Math.hypot(p.x-s.x,p.z-s.z)/60),{B,R,N,F,S}=s.lv;s.near=d<(s.near?620:560)*lodK;const n=!!N?.ok&&(s.near||!F?.ok),b=!!B?.ok;
const show=(l,v)=>{if(l?.ok)for(const m of l.ms){m.visible=v;m.renderOrder=o}};show(N,n);show(F,!n);show(B,b);show(R,!b);show(S,true)}
if(!LD.first&&LD.want!=null&&!LD.pend&&!LD.want&&!ready.length){LD.first=now-PAGE0;LD.b1=LD.bytes;LD.want=1;tw=-1e9;$('msg')?.remove();ren.domElement.style.opacity=1}
for(const h of herds){const d=h.c?Math.hypot(p.x-h.c.x,p.y-h.c.y,p.z-h.c.z)-h.r:p.y-30,far=d>(h.far?(h.c?400:430):(h.c?450:480))*lodK;if(far!=h.far){h.far=far;h.o.geometry=far?h.b:h.a}if(h.c)h.o.visible=d<1700}};
setInterval(()=>{if(!LD.first||document.hidden)return;const f=n=>(n/1e6).toFixed(1)+' MB';$('test').textContent=`Test copy. First view ${(LD.first/1000).toFixed(1)} s, ${f(LD.b1)}. Loaded so far ${f(LD.bytes)}${LD.pend?' · adding detail…':''}${LD.fps?` · ${LD.fps} frames/s while moving`:''}`},500);
