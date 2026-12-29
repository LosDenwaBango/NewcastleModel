{// ---------- Grainger Town: Grey Street, Grainger Street, Collingwood and Mosley Streets, Dean Street and Side, Clayton Street and the Bigg Market ----------
const rnd_=(F,k)=>hash(F.P(0)[0]*1.7+k*3.3,F.P(0)[1]-k*2.1),pick_=(F,k,l)=>l[Math.floor(rnd_(F,k)*l.length)%l.length],INK=[24,22,16,20,31,33,24,22];
const hat=(F,x0,x1,o0,o1,y,i,rh,s,top=s)=>{const j=Math.min(i,(x1-x0)/2-.05),k=Math.min(i,(o1-o0)/2-.05),A=[[x0,o1],[x1,o1],[x1,o0],[x0,o0]].map(p=>F.P(...p)),B=[[x0+j,o1-k],[x1-j,o1-k],[x1-j,o0+k],[x0+j,o0+k]].map(p=>F.P(...p));for(let e=0;e<4;e++){const f=(e+1)%4;quad4(v3(A[e],y),v3(A[f],y),v3(B[e],y+rh),v3(B[f],y+rh),s)}lid([B],y+rh,top)};
// a roof that runs on into its neighbours: slope to the street, ridge, slope to the back
const saddle=(F,D_,y,rh,s,w0)=>{const L=F.L,m=(w0-D_)/2;quad4(v3(F.P(0,w0),y),v3(F.P(L,w0),y),v3(F.P(0,m),y+rh),v3(F.P(L,m),y+rh),s);quad4(v3(F.P(L,-D_),y),v3(F.P(0,-D_),y),v3(F.P(L,m),y+rh),v3(F.P(0,m),y+rh),s);for(const x of[0,L])raw([...v3(F.P(x,w0),y),...v3(F.P(x,-D_),y),...v3(F.P(x,m),y+rh)],0)};
const stack=(F,x,o,y,h=2.6,s=21)=>{const p=F.P(x,o);box6(p[0],y,p[1],1.2,h,1.7,s);box6(p[0],y+h,p[1],1.5,.25,2,40);near(()=>{for(const k of[-.45,.45])taper(p[0],p[1]+k,.2,.17,y+h+.25,y+h+1,58,5)})};
const gab=(F,x,w,y,s,t,o,k='tri')=>{F.box(x-w,x+w,o-2,o,y,y+2.3,s);const a=y+2.3;if(k=='tri')raw([...v3(F.P(x-w-.15,o),a),...v3(F.P(x+w+.15,o),a),...v3(F.P(x,o),a+w*1.15)],s);else{F.box(x-w*.66,x+w*.66,o-.5,o,a,a+1.1,s);arch(F,x,a+1.1,w*1.1,.15,o,s);F.box(x-w-.1,x+w+.1,o-.4,o+.2,a-.15,a+.1,t);F.box(x-w*.7,x+w*.7,o-.4,o+.2,a+1,a+1.2,t)}
if(k=='tri')for(const e of[-1,1])quad4(v3(F.P(x+e*(w+.25),o+.2),a-.05),v3(F.P(x+e*(w+.25),o-3.4),a-.05),v3(F.P(x,o+.2),a+w*1.15+.12),v3(F.P(x,o-3.4),a+w*1.15+.12),k=='tri'&&t==33?31:t);const p=F.P(x,o-.2);{const f=k=='tri'?a+w*1.05:a+1.1+w*.5;near(()=>taper(p[0],p[1],.18,.05,f,f+1.5,t,5))};F.q(x-.55,x+.55,o+.04,y+.35,y+2.1,t);F.q(x-.4,x+.4,o+.08,y+.45,y+1.95,22)};
// one front. n: floors above the shop, gi: giant order, ah: attic storey, and so on
const grand=(F,h,o={})=>{const L=F.L,g=F.g,s=o.s??0,t=o.t??40,w0=.35,D_=o.deep??7.8,fr=o.fr??33,n=o.n??3,gh=o.gh??4.5,fl=(h-gh-(o.gi?1.3:.7))/n,c=Math.max(1,o.c??Math.round(L/(o.pitch??3))),W=o.w??1.2,X=i=>L*i/c,top=h+(o.ah??0);
F.box(0,L,-D_,w0,g-1.4,g+top,s,5);
if((o.gf??'shop')=='shop'){const m=Math.max(1,Math.round(L/6.8));for(let i=0;i<m;i++){const a=L*i/m+(i?.18:.45),b=L*(i+1)/m-(i<m-1?.18:.45),col=o.col??pick_(F,i+4,INK);shopf(F,a,b,w0,col,{hang:rnd_(F,i+30)<.3?undefined:0,h:gh-1.15,fh:.85,awn:rnd_(F,i+50)<.12?col:undefined,text:i==0?o.text:undefined,awn2:33})}for(let i=0;i<=m;i++){const x=L*i/m;F.box(Math.max(0,x-(i&&i<m?.18:.45)),Math.min(L,x+(i&&i<m?.18:.45)),w0,w0+.3,g-1,g+gh-.1,s)}}
else for(let i=0;i<c;i++){const x=X(i+.5),dr=(o.doors??[c>>1]).includes(i);if(o.gf=='arch'){const w=Math.min(L/c-.9,o.aw??1.9);arch(F,x,g+(dr?0:.9),w+.5,gh-1.7-w/2-(dr?0:.9)+.4,w0+.04,t);arch(F,x,g+(dr?0:1),w,gh-1.7-w/2-(dr?0:.9)+.3,w0+.09,dr?24:22);if(!dr)near(()=>F.q(x-.05,x+.05,w0+.13,g+1,g+gh-1.2,fr))}else if(dr){F.q(x-.9,x+.9,w0+.05,g-.3,g+3.3,t);F.q(x-.6,x+.6,w0+.1,g-.2,g+2.6,24)}else sash(F,x,g+1,W+.15,2.2,w0,fr)}
if(o.rust)near(()=>{for(let y=.4;y<gh-.4;y+=.62)F.q(0,L,w0+.02,g+y,g+y+.07,14)});
F.box(0,L,w0,w0+.28,g+gh-.2,g+gh+.15,t);
for(let r=0;r<n;r++){const y=g+gh+.75+r*fl,hh=Math.min(fl-1.05,2.35)*(r==n-1&&n>2?.8:1),kd_=(o.heads??[])[r];for(let i=0;i<c;i++){const x=X(i+.5);if((o.ori??[]).some(q=>r>=q[2]&&r<=q[3]&&Math.abs(q[0]*L-x)<q[1]+.7))continue;if(kd_=='a'){arch(F,x,y,W+.36,hh-W*.4,w0+.03,t);arch(F,x,y+.05,W,hh-W*.4,w0+.08,22);near(()=>{F.q(x-.04,x+.04,w0+.12,y,y+hh,fr);F.q(x-W/2,x+W/2,w0+.12,y+hh*.5,y+hh*.5+.08,fr)})}else sash(F,x,y,W,hh,w0,fr);
if(kd_=='p')near(()=>{F.box(x-W/2-.35,x+W/2+.35,w0,w0+.38,y+hh+.22,y+hh+.4,t);if(i%2==0||o.tri)raw([...v3(F.P(x-W/2-.35,w0+.3),y+hh+.4),...v3(F.P(x+W/2+.35,w0+.3),y+hh+.4),...v3(F.P(x,w0+.3),y+hh+.95)],t)})}
if(o.bands&&r)F.box(0,L,w0,w0+.16,y-.5,y-.25,t)}
if(o.gi){const [b0,b1]=o.gb??[0,1],y0=g+gh+.2,y1=g+h-1.3;for(let i=0;i<=c;i++){const f=i/c;if(f<b0-.01||f>b1+.01)continue;const x=Math.min(L-.42,Math.max(.42,X(i)));if(o.gi=='c'){const p=F.P(x,w0+.32);taper(p[0],p[1],.44,.37,y0+.3,y1-.3,s,8);F.box(x-.5,x+.5,w0,w0+.85,y0,y0+.32,t);F.box(x-.5,x+.5,w0,w0+.85,y1-.35,y1,t)}else{F.box(x-.4,x+.4,w0,w0+.3,y0,y1,s);F.box(x-.5,x+.5,w0,w0+.42,y1-.4,y1,t)}}F.box(b0*L,b1*L,w0,w0+(o.gi=='c'?.85:.4),y1,g+h-.4,s)}
F.box(-.05,L+.05,w0-.2,w0+.8,g+h-.42,g+h,t);
if(o.ah){for(let i=0;i<c;i++)sash(F,X(i+.5),g+h+.75,W*.9,Math.min(1.5,o.ah-1.4),w0,fr);F.box(-.05,L+.05,w0-.2,w0+.55,g+top-.35,g+top,t)}
for(const[fx,w,r0,r1]of o.ori??[]){const x=fx*L,y0=g+gh+.35+r0*fl,y1=g+gh+(r1+1)*fl+.1,os=o.os??t;F.box(x-w,x+w,w0,w0+.95,y0,y1,os);for(let r=r0;r<=r1;r++){const y=g+gh+1+r*fl;F.q(x-w+.18,x+w-.18,w0+1,y,y+fl-1.15,22);near(()=>{for(const k of w>1.3?[-.36,.36]:[0])F.q(x+k*w-.06,x+k*w+.06,w0+1.04,y,y+fl-1.15,fr);F.q(x-w+.18,x+w-.18,w0+1.04,y+(fl-1.15)*.6,y+(fl-1.15)*.6+.08,fr)});for(const e of[-1,1])sheer(F.P(x+e*(w+.03),w0+.15),F.P(x+e*(w+.03),w0+.8),y,y+fl-1.15,22)}F.box(x-w-.12,x+w+.12,w0,w0+1.1,y1-.1,y1+.2,t)}
if(o.par!==0){F.box(0,L,w0-.35,w0,g+top,g+top+.85,s);if(o.par=='b')near(()=>{F.box(0,L,w0-.4,w0+.06,g+top+.72,g+top+.9,t);for(let i=0;i<=c;i++){const x=Math.min(L-.25,Math.max(.25,X(i)));F.box(x-.25,x+.25,w0-.42,w0+.1,g+top,g+top+1,t);if(o.urn&&i%2==0){const p=F.P(x,w0-.15);taper(p[0],p[1],.16,.3,g+top+1,g+top+1.5,t,6);taper(p[0],p[1],.3,.05,g+top+1.5,g+top+2.1,t,6)}}})}
const y=g+top+.1,rh=o.rh??3.1;if(o.man)hat(F,0,L,-D_,w0-.3,y,1.5,rh,o.rs??22,5);else if(o.hip)hat(F,0,L,-D_,w0-.3,y,3.9,rh,o.rs??5);else saddle(F,D_,y,rh,o.rs??5,w0-.3);
for(const f of o.gab??[])gab(F,f*L,o.gw??2,g+top,o.gs??s,o.gt??t,w0+.05,o.gk);
for(let i=0;i<(o.dorm??0);i++){const x=L*(i+.5)/o.dorm;if((o.gab??[]).some(k=>Math.abs(k*L-x)<2.8))continue;F.box(x-.75,x+.75,-2.1,-.45,y+.35,y+2.2,o.ds??33,5);F.q(x-.5,x+.5,-.4,y+.65,y+1.95,22)}
if(o.chim!==0)for(const x of L>9?[.7,L-.7]:[L-.7])stack(F,x,-D_/2,y+rh*.62,2.9,o.cs??21);return F};
// a run of fronts along one side
const lay=(id,l)=>{const r=D.runs[id],a=[r[0],r[1]],b=[r[2],r[3]],T_=l.reduce((s,u)=>s+u[0],0);let t=0;return l.map(([w,h,o])=>{const p=f=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f],F=front(p(t/T_),p((t+w)/T_));t+=w;return h?grand(F,h,o):F})};
// a round corner: tiers of windows, columns, cornices, then a dome, cone or drum
const rotunda=(x,z,r,h,o={})=>{const g=o.g??gy(x,z),n=o.N??16,s=o.s??0,t=o.t??40,fl=(h-4.6)/(o.n??3),q=(a,d)=>[x+Math.cos(a)*(r+d),z+Math.sin(a)*(r+d)];taper(x,z,r,r,g-1.5,g+h,s,n);taper(x,z,r+.08,r+.08,g+.3,g+3.6,23,n);for(const y of o.rings??[4.3,h-.5])taper(x,z,r+.7,r+.7,g+y,g+y+.45,t,n);
for(let i=0;i<n;i+=o.every??1){const a=(i+.5)/n*6.2832,w=1.15/r/2*(o.ww??1);for(let k=0;k<(o.n??3);k++){const y=g+5.3+k*fl;sheer(q(a-w*1.25,.03),q(a+w*1.25,.03),y-.15,y+fl-1.1,33);sheer(q(a-w,.09),q(a+w,.09),y,y+fl-1.25,22)}}
if(o.cols)for(let i=0;i<n;i++){const p=q(i/n*6.2832,.28);taper(p[0],p[1],.4,.34,g+4.8,g+o.cols,s,7)}
let y=g+h,R=r;if(o.drum){R=r-1;taper(x,z,R,R,y,y+o.drum,s,n);for(let i=0;i<n;i++){const a=(i+.5)/n*6.2832,w=.5/R,p=d=>k=>[x+Math.cos(a+k*w)*(R+d),z+Math.sin(a+k*w)*(R+d)];sheer(p(.05)(-1),p(.05)(1),y+.9,y+o.drum-.9,22)}taper(x,z,R+.55,R+.55,y+o.drum-.4,y+o.drum,t,n);y+=o.drum}
if(o.dome){const H=o.dome,ds=o.ds??8;for(let k=0;k<6;k++){const a=k/6*1.45,b=(k+1)/6*1.45;taper(x,z,Math.cos(a)*(R-.2),Math.cos(b)*(R-.2),y+Math.sin(a)*H,y+Math.sin(b)*H,ds,n)}near(()=>{const K=new Kit;for(let i=0;i<n;i++)for(let k=0;k<5;k++){const f=e=>{const a=e/6*1.45,u=i/n*6.2832;return V(x+Math.cos(u)*Math.cos(a)*(R-.1),y+Math.sin(a)*H+.05,z+Math.sin(u)*Math.cos(a)*(R-.1))};K.beam(f(k),f(k+1),.14,.14)}for(const e of K.g)put(e,43)});y+=H*.98;taper(x,z,.9,.8,y,y+1.3,o.fs??38,8);taper(x,z,.95,.1,y+1.3,y+2.4,o.fs??38,8);taper(x,z,.07,.03,y+2.3,y+4,24,5)}
if(o.cone){taper(x,z,R+.3,.1,y,y+o.cone,o.ds??22,n);taper(x,z,.08,.03,y+o.cone-.1,y+o.cone+1.8,24,5)}return g};
// recipes
const plain={n:3,heads:['p']},pil={n:2,gi:'p',ah:3.1,heads:['p']},col={n:2,gi:'c',ah:3.1,heads:['p'],par:'b'},cal={n:3,bands:1};
{// ---------- Grey Street, east side
lay('ge1a',[[1,15.2,{...plain}]]);lay('ge1b',[[1,15.2,{...plain}]]);lay('ge1c',[[1,15.2,{...plain}]]);lay('ge1d',[[10,15.2,{...plain,dorm:2}],[15,13,{...pil,par:'b'}]]);lay('ge1e',[[1,13,{...pil}]]);
lay('ge2',[[1,13.2,{...pil,gi:'c',par:'b',gf:'shop'}]]);lay('ge2h',[[1,13.2,{...pil}]]);
// 102 Grey Street, a palace on its own corner
lay('ge3h',[[1,16.6,{n:3,gf:'arch',rust:1,heads:['p','p'],par:'b',hip:0,bands:1}]]);lay('ge3',[[1,16.6,{n:3,gf:'arch',rust:1,heads:['p','p'],par:'b',bands:1,urn:1,doors:[4]}]]);lay('ge3m',[[1,16.6,{n:3,gf:'arch',rust:1,heads:['p','p'],par:'b',bands:1}]]);
lay('ge4a',[[1,14.6,{...plain,gf:'arch',rust:1,par:'b',urn:1}]]);lay('ge4b',[[1,14.6,{...plain,gf:'arch',rust:1,heads:['p','p'],par:'b',urn:1}]]);
// 80-96
lay('ge5s',[[1,13,{...pil}]]);lay('ge5',[[1,13,{...pil,par:'b',urn:1}]]);lay('ge5c',[[1,13,{...pil}]]);lay('ge5h',[[1,13,{...pil}]]);
// 52-78, 42-50, 18-26 on the long curve
lay('ge6h',[[1,15,{...plain}]]);lay('ge6a',[[9,13.4,{...col,urn:1}],[11,14.6,{...plain,dorm:3}],[9,14.6,{...plain,par:'b'}]]);lay('ge6b',[[8,16,{n:3,ah:0,heads:['p'],ori:[[.5,1.6,0,1]],par:'b',dorm:2}],[12,14.4,{...plain}],[9,13,{...pil,par:'b'}]]);
lay('ge6c',[[12,13,{...pil,par:'b',urn:1}],[10.7,14.8,{...plain,dorm:3}]]);lay('ge6d',[[1,13.4,{...pil,gb:[0,1],par:'b',urn:1}]]);lay('ge6e',[[12,14.6,{...plain}],[14.5,14.8,{n:3,heads:['p','p'],gf:'arch',rust:1,par:'b',urn:1}]]);lay('ge6f',[[1,14.6,{n:2,gi:'c',ah:3.2,heads:['p'],par:'b'}]]);
// the rounded corner to Mosley Street
rotunda(-281.8,-344.6,5.4,17.8,{n:3,cols:12.8,rings:[4.3,13.2,17.3],s:0});
// ---------- west side
rotunda(-305.8,-324.6,4.6,17.6,{n:3,cols:12.6,rings:[4.3,13,17.1]});lay('gw1a',[[1,13,{...col}]]);lay('gw1b',[[12,13,{...col}],[14,14.6,{...plain,dorm:4}]]);lay('gw1c',[[1,14.6,{...plain}]]);
lay('gw1d',[[13,13,{...pil,par:'b'}],[14,14.8,{...plain}]]);lay('gw1e',[[11,14.8,{...plain,dorm:3}],[11,13,{...pil,par:'b',urn:1}],[11,14.8,{...plain}]]);
// 33-51: the longest order in the street
lay('gw1f',[[7,13.2,{...pil}],[25,13.2,{...pil,gf:'sash',rust:1,par:'b',doors:[2,6]}],[7,13.2,{...pil}]]);lay('gw1g',[[1,13.2,{...pil}]]);
lay('gw2a',[[1,14.8,{...plain}]]);lay('gw2b',[[9,13.4,{...pil,par:'b'}],[12,14.8,{...plain}],[10,14.8,{...plain,dorm:3}]]);lay('gw2c',[[1,13.2,{...pil,par:'b',urn:1}]]);
lay('gw2d',[[13,14.8,{...plain}],[15,13.2,{...col}],[13,14.8,{...plain}]]);lay('gw2f',[[1,14.8,{...plain}]])}
{// ---------- the Central Exchange, 1837: three curved fronts, a drum and ribbed dome on each corner, and the glass arcade through the middle
const E_={n:2,gi:'p',ah:3.2,heads:['p'],par:'b',deep:7.8};lay('cx1',[[13,13.4,{...E_}],[18,13.4,{...E_,gi:'c'}],[13,13.4,{...E_}]]);lay('cx2',[[17,13.4,{...E_}],[21,13.4,{...E_,gi:'c'}],[17,13.4,{...E_}]]);
const w=lay('cx3',[[21,13.4,{...E_}],[9,13.4,{...E_,gi:'c',c:3}],[14,13.4,{...E_}],[9,13.4,{...E_,gi:'c',c:3}],[22,13.4,{...E_}]]);
for(const F of[w[1],w[3]]){const x=F.L/2;arch(F,x,F.g,4.4,1.7,.72,43);arch(F,x,F.g+.05,3.6,1.6,.78,24);near(()=>words(F.at(.95),x-width('ARCADE',.6)/2,F.g+4.6,.6,32,'ARCADE'))}
const o={n:3,N:16,cols:13,rings:[4.3,13.2,17],drum:4.2,dome:6,ds:8};rotunda(-454,-617.6,6,17.5,o);rotunda(-438.4,-560.8,6.8,17.5,o);rotunda(-483.6,-547.2,6.8,17.5,o);
const y=gy(-460,-575)+15.6;lid([[[-478,-553],[-443,-566],[-453,-606],[-459,-606]]],y,5);ridge([-473,-558],[-458.6,-592],6.5,y+.1,3)}
{// ---------- Grainger Street
lay('gr1a',[[14,13,{...pil}],[13,14.8,{...plain}]]);lay('gr1b',[[1,13.2,{...pil,par:'b'}]]);rotunda(-506.8,-507.8,4.6,16.6,{n:3,rings:[4.3,13,16.1]});
lay('gr2a',[[13,13.2,{...pil,par:'b'}],[13,14.8,{...plain}],[13,13.2,{...pil,gi:'c',par:'b'}],[13,14.8,{...plain,dorm:3}]]);lay('gr2b',[[14,14.8,{...plain}],[14,13.2,{...pil,par:'b'}],[14,14.8,{...plain}]]);
// 64-66 and the French corner to the Bigg Market
lay('gr2c',[[13,15.4,{n:3,bands:1,heads:['a','a'],s:3,man:1,dorm:4,rh:3.6}],[14.5,16,{n:3,s:3,heads:['a','a','a'],bands:1,man:1,dorm:4,rh:4,par:0}]]);
lay('gr3',[[14,13.4,{...pil,par:'b'}],[18,13.4,{...col}],[14,13.4,{...pil,par:'b'}]]);lay('gr3n',[[1,13.4,{...pil}]]);
// Grainger Market, east range
for(const id of['gr4a','gr4b','gr4c']){const k=id=='gr4b'?1:3;lay(id,Array.from({length:k},(_,i)=>[1,i==1||k==1?12.6:13.8,i==1||k==1?{...pil,ah:3,par:'b'}:{n:3,heads:['p']}]))}lay('gr4n',[[1,13.8,{n:3}]]);
lay('gr5',[[14,13,{...pil}],[13,14.6,{...plain}],[12,16,{n:3,heads:['a'],bands:1,gab:[.5],gk:'dutch',dorm:2}],[13,14.6,{...plain}]]);
// lower west side: 19-25 is a small palace of 1870; the rest Victorian offices
lay('gr6a',[[17,12.6,{n:2,gf:'arch',rust:1,heads:['a','a'],par:'b',pitch:2.8,t:40,s:46}],[12,14.6,{n:3,s:46,bands:1,dorm:3}],[13,15,{n:3,bands:1,heads:['a'],gab:[.25,.75]}],[12,14,{...plain}],[10,14.6,{n:3,s:39}]]);lay('gr6b',[[12,14.6,{n:3,bands:1,dorm:3}],[12,15.6,{n:3,s:3,bands:1,heads:['a']}],[14,14,{n:3}],[12,15.2,{n:3,bands:1,gab:[.5],gk:'dutch'}],[14,14.4,{n:3,kind:0}],[7,13.6,{n:3,s:46}]]);
// 30-56: gables, dormers, and the turreted corner of number 30
const V_={n:3,bands:1,heads:['a','a'],rh:4.6,rs:22,s:0};lay('gr7a',[[11,16,{...V_,man:1,dorm:4,s:3}],[15,15.4,{...V_,gab:[.18,.82],gk:'dutch',dorm:4,s:46}],[15,15.4,{...V_,gab:[.5],gk:'dutch',dorm:4,s:46,ori:[[.5,1.5,0,1]]}],[14,15.4,{...V_,gab:[.2,.8],gk:'dutch',dorm:4,s:46}]]);
lay('gr7b',[[17,15.4,{...V_,gab:[.25,.75],dorm:3,ori:[[.25,1.3,0,1],[.75,1.3,0,1]]}],[15,16.4,{...V_,gf:'arch',gab:[.3,.8],dorm:3,ori:[[.3,1.4,0,1]]}]]);lay('gr7c',[[1,16.4,{...V_,gf:'arch',gab:[.35,.85],dorm:3}]]);rotunda(-612.6,-291.6,3.4,20.4,{n:4,N:8,s:0,rings:[4.3,12,16.4,20],cone:9,ds:22})}
{// ---------- Collingwood Street. North side: Collingwood Buildings, 1899, then the banks
const B_={n:4,gf:'arch',aw:2.4,pitch:3.6,bands:1,heads:['a','s','a'],deep:10.8,gh:5.4,rh:4};
lay('cn1',[[15,19.4,{...B_,gab:[.5],gk:'dutch',ori:[[.5,1.5,0,2]]}],[16,19,{...B_,dorm:4,par:'b'}],[14,19.4,{...B_,gab:[.5],gk:'dutch',gw:2.6,ori:[[.2,1.2,0,2],[.8,1.2,0,2]]}],[16,19,{...B_,dorm:4,par:'b'}],[19,15.6,{n:3,gf:'arch',rust:1,heads:['p','a'],par:'b',bands:1,deep:10.8,s:39}],[13,14.8,{n:3,s:33,t:33,deep:10.8}],[21,15.8,{n:3,gf:'arch',rust:1,heads:['p','p'],man:1,dorm:6,rh:4.4,rs:22,deep:10.8}]]);lay('cn2',[[1,15.8,{n:3,gf:'arch',rust:1,heads:['p','p'],man:1,dorm:5,rh:4.4,rs:22}]]);
rotunda(-516.6,-202,5,20.4,{n:4,N:14,rings:[4.9,12.4,19.9],cols:12.4,drum:3.4,dome:3.6,ds:22,fs:0});
// south side, from St Nicholas Street: Collingwood House, two narrow Victorian fronts, the old bank with statues along its parapet, and the Sun building
{const M_=(id,l)=>lay(id,l);const c=(F)=>{const g=F.g,L=F.L;F.box(0,L,-7.8,.35,g-1,g+20,4,43);F.q(.2,L-.2,.42,g+.3,g+3.6,23);const m=Math.round(L/3);for(let r=0;r<5;r++)for(let i=0;i<m;i++){F.q(L*i/m+.3,L*(i+1)/m-.3,.42,g+4.9+r*3.05,g+6.8+r*3.05,22)}for(let i=0;i<=m;i++)F.box(Math.max(0,L*i/m-.2),Math.min(L,L*i/m+.2),.35,.8,g+3.9,g+20.2,43);hat(F,.3,L-.3,-7.5,0,g+20,1.4,4.6,38,43)};c(M_('cs0',[[1]])[0]);const f=M_('cs1',[[19],[7,18.4,{n:4,s:46,bands:1,heads:['a','s','a'],gab:[.5],gk:'dutch',c:3}],[10,15.8,{n:3,s:42,t:40,dorm:3,rh:3.8}],[31,14.6,{n:2,gf:'sash',rust:1,heads:['a','p'],gh:5.6,par:'b',urn:1,pitch:3.3,doors:[1,7]}],[13,14.4,{n:3,gf:'arch',rust:1,heads:['p'],par:'b'}],[15,18.6,{n:4,gf:'arch',rust:1,heads:['p','p'],bands:1,gab:[.5],gk:'dutch',par:'b'}]]);c(f[0])}
rotunda(-486.6,-190.4,5.6,19.4,{n:4,N:14,rings:[4.6,14.6,18.9],drum:0,dome:2.6,ds:38,fs:38})}
{// ---------- Mosley Street. North side: Scottish Provident House, then offices to the Grey Street corner
const S_={n:2,gf:'arch',rust:1,gi:'p',ah:3.2,heads:['p'],par:'b',s:3,t:33,gh:5};lay('mn0',[[1,14,{...S_}]]);lay('mn1',[[19,14,{...S_,urn:1}],[11,15.4,{n:3,s:42,t:40,dorm:3}],[11,17,{n:4,s:46,bands:1,heads:['a'],gab:[.5],gk:'dutch'}],[13,14.6,{n:3,heads:['p']}],[8,13,{...col}]]);
lay('mn2',[[10,14.6,{n:2,gi:'c',ah:3.2,heads:['p'],par:'b'}],[13,17,{n:4,bands:1,heads:['p'],dorm:3}],[13,17.4,{n:4,s:46,heads:['a'],bands:1,man:1,dorm:4}],[13,15,{n:3,gf:'arch',rust:1,heads:['p','p'],par:'b'}]]);
// south side: the National Provincial Bank on the Dean Street corner, 28-34, and the Joint Stock Bank facing the cathedral
const N_={n:2,gf:'arch',aw:2.1,rust:1,gh:5.8,heads:['p','p'],bands:1,par:'b',pitch:3.4,s:39};lay('ms0',[[1,15.4,{...N_}]]);lay('ms1',[[26,15.4,{...N_,doors:[3]}],[9,15.4,{n:3,s:42,t:40,col:20,dorm:2}],[11,15.2,{n:3,s:46,heads:['a'],bands:1,ori:[[.3,1.2,0,0],[.7,1.2,0,0]],par:'b',urn:1}],[14,14.4,{n:3,heads:['p'],s:39}],[17,16.8,{n:3,gf:'arch',rust:1,heads:['p','p'],bands:1,par:0,hip:1,rh:2.6}]]);
// 12 Mosley Street: red sandstone and brick with shaped gables
const T_={n:4,s:73,t:73,gf:'arch',aw:2.3,bands:1,heads:['a','s','s'],gk:'dutch',rh:4.6,pitch:3.3,cs:73};lay('me0',[[1,18,{...T_,gab:[.25,.75],gw:1.9}]]);lay('me1',[[14,15,{n:3,gf:'arch',rust:1,heads:['p','p'],par:'b'}],[7,11.6,{n:2,s:33,t:33,col:31}],[13,16.6,{n:4,s:46,dorm:3}],[18,18,{...T_,gab:[.17,.5,.83],gw:2}]])}
{// ---------- Dean Street and Side. Milburn House, 1905: seven floors of red brick and cream stone, shaped like a ship
const M_={n:5,s:42,t:39,bands:1,heads:['a','s','s','s'],pitch:3.1,gh:5,rh:4.2,gk:'tri',gw:2.3,gt:39,col:20,cs:42};lay('ds1',[[15,20.5,{...M_,deep:11.8,gab:[.5],ori:[[.5,1.6,1,3]]}],[15,21,{...M_,deep:11.8,dorm:4}],[15,21.4,{...M_,deep:11.8,gab:[.5],ori:[[.5,1.6,1,3]]}],[15,20.4,{...M_,deep:11.8,dorm:4}]]);lay('ds2',[[16,20,{...M_,deep:9.8,gab:[.5]}],[16,20.6,{...M_,deep:9.8,dorm:4}],[15,21,{...M_,deep:9.8,gab:[.5],ori:[[.5,1.6,1,3]]}]]);
rotunda(-241,-187.2,5.6,21.6,{n:5,N:14,s:42,t:39,rings:[4.6,8.4,12.2,16,21.1],dome:3.2,ds:22,fs:39});
// number 10, tucked under the railway arch, and the steps of Side
lay('sd1',[[1,13.4,{n:3,gf:'arch',rust:1,heads:['a','p'],par:0,hip:1,rh:2.4,bands:1}]]);
lay('sd2',[[9,14.6,{n:3,s:42,col:24}],[8,13.2,{n:3,s:33,t:33,col:22,gab:[.5]}],[9,15.4,{n:4,s:45,col:31,dorm:2}],[10,14,{n:3,s:1,col:16,gab:[.5],gt:33}],[9,13,{n:3,s:0,col:20}]]);
lay('sd3',[[1,16.2,{n:4,gf:'shop',heads:['p','a'],bands:1,par:'b',man:1,dorm:7,rh:3.4}]]);
lay('sd4',[[8,13.6,{n:3,s:0,col:20,heads:['a']}],[9,15,{n:3,s:42,col:24,gab:[.5]}],[8,12.8,{n:3,s:39,col:31}],[9,14.4,{n:3,s:45,col:22,dorm:2}]]);lay('sd5',[[7,13.4,{n:3,s:42,col:16,gab:[.5]}],[7,16,{n:4,s:46,col:20,heads:['a','a'],gab:[.5],gk:'dutch'}],[7,14,{n:3,s:33,t:33,col:24}]])}
{// ---------- Clayton Street: Grainger's plainest and longest terraces, above every kind of shop
const C_=(dorm)=>({n:3,pitch:2.7,dorm,heads:['p']}),W_=(id,k)=>lay(id,Array.from({length:k},(_,i)=>[1,i%3==1?13:14.2,i%3==1?{n:2,ah:2.9,heads:['p'],pitch:2.7,gi:'p',gb:[0,1]}:C_(i%4==2?3:0)]));
W_('ct1',3);W_('ct2',2);W_('ct3',3);lay('ct3n',[[1,14.2,C_(0)]]);lay('ct4n',[[14,14,C_(0)],[12,13.6,{n:3,s:39}],[12,14.4,C_(3)],[11,14.2,C_(0)]]);
lay('ct4',[[13,14.2,C_(0)],[12,14.2,C_(3)],[13,15.4,{n:3,heads:['p','p'],bands:1,par:'b'}]]);lay('ct4w',[[13,15.4,{n:3,heads:['p','p'],bands:1,par:'b'}],[14,14,{n:3,s:42,dorm:3}],[14,13.4,{n:3,s:33,t:33}],[14,14.8,{n:3,s:3,bands:1}]]);
W_('ct5',4);lay('ct5n',[[11,14.4,C_(0)],[12,13,{n:3,s:42,dorm:3,col:16}]]);W_('ct6',5);
// ---------- the Bigg Market. North side: the corner block, Half Moon Chambers, the white Georgian houses and Sunlight Chambers
lay('bm1',[[14,16,{n:3,s:3,heads:['a','a','a'],bands:1,man:1,dorm:4,rh:4,par:0}],[13,14.6,{n:3,bands:1,dorm:3}],[23,17.6,{n:4,gf:'arch',aw:2.5,pitch:3.3,bands:1,heads:['a','s','a'],s:39,gab:[.14,.5,.86],gk:'dutch',gw:2.2,ori:[[.14,1.3,0,2],[.86,1.3,0,2]],rh:4.6}]]);
lay('bm3',[[8,12.6,{n:3,s:33,t:33,col:22}],[8,11,{n:2,s:33,t:33,col:24}]]);const U_={n:3,s:3,t:8,gf:'arch',rust:1,bands:1,heads:['p'],par:'b',dorm:5,man:1,rs:5,rh:3};lay('bm4',[[8,11.6,{n:3,s:33,t:33,col:16}],[15,14,{...U_}]]);lay('bm4e',[[1,14,{...U_}]]);
// south side: red brick gables, Central Buildings, 11-15
lay('bm2',[[14,14.4,{n:3,s:42,t:40,gab:[.2,.8],gk:'dutch',col:61}],[12,17.6,{n:4,s:39,bands:1,heads:['a','a'],gab:[.5],gk:'dutch',gw:2.6,ori:[[.25,1.4,0,2],[.75,1.4,0,2]],col:22}],[13,16.4,{n:3,s:39,bands:1,heads:['a'],gab:[.25,.75],dorm:3,ori:[[.5,1.3,0,1]],col:16}],[13,14.6,{n:3,s:42,col:24,dorm:3}],[13,15.6,{n:3,s:3,man:1,dorm:4,bands:1,heads:['a']}]]);
lay('bm5',[[9,12.4,{n:3,s:33,t:33}],[8,13.4,{n:3,s:42}],[9,12.8,{n:3,s:39}]]);lay('bm6',[[9,13,{n:3,s:45}],[8,12.2,{n:3,s:33,t:33}],[9,16.6,{n:4,s:3,t:8,bands:1,pitch:2.4,par:'b'}]]);
{// the Rutherford memorial fountain
const x=-552.5,z=-384.5,h=gy(x,z);for(const[r,a,b]of[[3,0,.35],[2.3,.35,.7],[1.6,.7,1.2]])taper(x,z,r,r,h+a,h+b,73,8);taper(x,z,1.05,1,h+1.2,h+4.4,73,8);taper(x,z,1.4,1.4,h+4.4,h+4.8,73,8);taper(x,z,1.1,.9,h+4.8,h+6,73,8);taper(x,z,.95,.15,h+6,h+7.6,73,8);for(let i=0;i<8;i+=2){const a=(i+1)*.7854;sheer([x+Math.cos(a-.28)*1.04,z+Math.sin(a-.28)*1.04],[x+Math.cos(a+.28)*1.04,z+Math.sin(a+.28)*1.04],h+1.8,h+3.8,24)}}}
}
