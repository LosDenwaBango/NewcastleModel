
// ---------- Eldon Square, the bus stations, Gateshead Interchange and the Chinatown arch: drawn whole, over the surveyed outline and heights ----------
const stands=[],topcars=[],solid=[];{
const gy=(x,z)=>ground2(gx1(x),gz1(z)),cw=r=>{let a=0;for(let i=0;i<r.length;i++){const n=r[(i+1)%r.length];a+=r[i][0]*n[1]-n[0]*r[i][1]}return a>0?[...r].reverse():r};
const lid=(rs,y,s)=>{const vs=rs.map(g=>g.map(p=>new T.Vector2(p[0],p[1]))),all=vs.flat(),p=[];for(const[a,b,c]of T.ShapeUtils.triangulateShape(vs[0],vs.slice(1))){const k=(all[b].x-all[a].x)*(all[c].y-all[a].y)-(all[c].x-all[a].x)*(all[b].y-all[a].y);for(const i of k>0?[a,c,b]:[a,b,c])p.push(all[i].x,y,all[i].y)}raw(p,s)};
const sheer=(a,b,y0,y1,s)=>quad4([a[0],y0,a[1]],[b[0],y0,b[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],s);
const seam=(a,b,y0,y1,s,w=2.4,h=2.4)=>{const L=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/w)),n=Math.max(1,Math.round((y1-y0)/h));raw([a[0],y0,a[1],b[0],y0,b[1],a[0],y1,a[1],a[0],y1,a[1],b[0],y0,b[1],b[0],y1,b[1]],s,[0,.01,L,.01,0,n,0,n,L,.01,L,n],[59,65,67,33,61].includes(s)?0:[L+1,n+1],7)};
// a block: rings of points, bottom, top, wall(a,b,y0,y1), roof slot, parapet
const blk=(rs,y0,y1,wall,rs_,par=.9)=>{if(typeof rs[0][0]=='number')rs=[rs];solid.push([rs,y0]);rs.forEach((r,k)=>{const o=k?cw(r).reverse():cw(r);for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length];wall(a,b,y0,y1,k);if(par)sheer(a,b,y1-.45,y1+.05,43)}});lid(rs,y1-par,rs_)};
const nor=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/l,-(b[0]-a[0])/l]};
// ground floor of shop glass, then the wall above
const shop=(s,plain,h=4.4)=>(a,b,y0,y1)=>{const g=Math.max(y0,(gy(...a)+gy(...b))/2),t=Math.min(y1,g+h);seam(a,b,Math.min(gy(...a),gy(...b))-1,g+.3,21);seam(a,b,g+.3,t,48,3.2,h);sheer(a,b,t,t+.5,43);if(plain)sheer(a,b,t+.5,y1,s);else wallq(a,b,t+.5,y1,s,hash(a[0],b[1]),t+.5)};
const rib=(P,w,s,dy=.2)=>{const Q=[];for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3);for(let k=i?1:0;k<=n;k++)Q.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
const N=Q.map((q,i)=>nor(Q[Math.max(0,i-1)],Q[Math.min(Q.length-1,i+1)])),m=Math.ceil(w/3),at=(i,j)=>{const x=Q[i][0]+N[i][0]*w*(j/m-.5),z=Q[i][1]+N[i][1]*w*(j/m-.5);return[x,gy(x,z)+dy,z]};for(let i=0;i<Q.length-1;i++)for(let j=0;j<m;j++)quad4(at(i,j),at(i,j+1),at(i+1,j),at(i+1,j+1),s)};
// a flat canopy on thin legs, following a line
const canopy=(P,w,y,o={})=>{const n=P.length,c=o.loop,N=P.map((p,i)=>{const a=c?P[(i+n-1)%n]:P[Math.max(0,i-1)],b=c?P[(i+1)%n]:P[Math.min(n-1,i+1)];return nor(a,b)}),at=(i,s,d)=>[P[i][0]+N[i][0]*s*w/2,y+d,P[i][1]+N[i][1]*s*w/2];
for(let i=0;i<(c?n:n-1);i++){const j=(i+1)%n;for(const[s,t,d,e]of[[-1,0,0,.55],[0,1,.55,0]])quad4(at(i,s,d),at(i,t,e),at(j,s,d),at(j,t,e),33);quad4(at(i,-1,-.7),at(i,1,-.7),at(j,-1,-.7),at(j,1,-.7),4);for(const s of[-1,1])quad4(at(i,s,-.7),at(i,s,.02),at(j,s,-.7),at(j,s,.02),43);
const L=Math.hypot(P[j][0]-P[i][0],P[j][1]-P[i][1]),k=Math.max(1,Math.round(L/8.5));for(let q=0;q<k;q++)for(const s of[-.62,.62]){const f=(q+.5)/k,x=P[i][0]+(P[j][0]-P[i][0])*f+N[i][0]*s*w/2,z=P[i][1]+(P[j][1]-P[i][1])*f+N[i][1]*s*w/2,g=gy(x,z);box6(x,g-.3,z,.42,y-.7-g+.3,.42,22)}
if(o.glass!=null){const s=o.glass,a=at(i,s,0),b=at(j,s,0),g=Math.min(gy(a[0],a[2]),gy(b[0],b[2]));seam([a[0],a[2]],[b[0],b[2]],g+.4,g+3,48,2.4,2.6)}}if(!c)for(const i of[0,n-1])quad4(at(i,-1,-.7),at(i,1,-.7),at(i,-1,.02),at(i,1,.02),43)};
const drum=(x,z,r,y0,y1,s,n=20)=>{for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832;seam([x+Math.cos(a)*r,z+Math.sin(a)*r],[x+Math.cos(b)*r,z+Math.sin(b)*r],y0,y1,s,3,3.3)}},disc=(x,z,r,y,s,n=20)=>{const p=[];for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832;p.push(x,y,z,x+Math.cos(b)*r,y,z+Math.sin(b)*r,x+Math.cos(a)*r,y,z+Math.sin(a)*r)}raw(p,s)};
// a glass ridge along a roof
const ridge=(a,b,w,y,h=1.8)=>{const n=nor(a,b),p=(q,s,d)=>[q[0]+n[0]*s*w/2,y+d,q[1]+n[1]*s*w/2],L=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/2.2);for(const s of[-1,1]){const q=[p(a,s,0),p(b,s,0),p(a,0,h),p(b,0,h)];raw([...q[0],...q[1],...q[2],...q[2],...q[1],...q[3]],60,[0,.01,L,.01,0,1,0,1,L,.01,L,1],0,5)}for(const q of[a,b])raw([...p(q,-1,0),...p(q,1,0),...p(q,0,h)],60)};
const plant=(x,z,w,d,h,y,s=43)=>box6(x,y,z,w,h,d,s),stand=(x,z,a)=>stands.push(x,gy(x,z)+.2,z,a),lot=(a,b,y,side,gap,at=.55)=>{const n=nor(a,b),L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=Math.atan2(n[0]*side,n[1]*side);for(let d=2,i=0;d<L-1.5;d+=2.9,i++){const x=a[0]+(b[0]-a[0])*d/L,z=a[1]+(b[1]-a[1])*d/L;if(hash(x,z)<at)topcars.push(x,y,z,t+(hash(z,x)<.5?Math.PI:0));const f=(s,e)=>[x-(b[0]-a[0])/L*1.45+n[0]*s+(b[0]-a[0])/L*e,y+.06,z-(b[1]-a[1])/L*1.45+n[1]*s+(b[1]-a[1])/L*e];quad4(f(-2.4,-.07),f(2.4,-.07),f(-2.4,.07),f(2.4,.07),33)}};

// Eldon Square, north: brown brick over shops, grey metal round the parking decks, a taller ring with a light well in the middle
const brick=shop(2,1),metal=(a,b,y0,y1)=>seam(a,b,y0,y1,65),well=[[-592,-812],[-570,-812],[-570,-796],[-592,-797]];
blk([[-672,-767],[-674,-783],[-672,-815],[-663,-832],[-653,-831],[-650,-843],[-640,-845],[-638,-851.5],[-543,-857],[-543,-872],[-512,-872],[-511,-757],[-525,-752],[-650,-754],[-651,-766]],41,55.5,brick,11);
blk([[-672,-767],[-674,-783],[-672,-815],[-663,-832],[-653,-831],[-650,-843],[-640,-845],[-638,-851.5],[-516,-858],[-519,-754.5],[-642,-757],[-643,-767]],54.6,61,(a,b,y0,y1)=>{sheer(a,b,y0,y0+2.6,2);const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L>20)seam(a,b,y0+2.6,y0+3.7,48,4,1.1);else sheer(a,b,y0+2.6,y0+3.7,2);sheer(a,b,y0+3.7,y1,2)},8);
blk([[[-637.5,-851.5],[-516.5,-858],[-521,-762],[-641,-771]],well],60,67.2,metal,11);
blk([[[-616,-831],[-547,-834],[-551,-782],[-617,-787]],well],66,72.4,metal,8,.5);lid([well],55.6,24);
const dk=66.36;lot([-519.5,-851],[-524,-768],dk,1,0);lot([-533,-850],[-536,-771],dk,-1,0);lot([-541,-838],[-543,-780],dk,1,0,.4);lot([-632.5,-845],[-636,-775],dk,-1,0);lot([-621,-843],[-623,-779],dk,1,0,.4);lot([-612,-849.5],[-540,-853.5],dk,1,0,.6);lot([-610,-775],[-545,-769],dk,1,0,.6);
for(const[x,z,w,d,h]of[[-603,-818,9,12,1.8],[-560,-790,14,5,1.6],[-602,-792,12,6,1.4],[-562,-823,10,7,1.5]])plant(x,z,w,d,h,71.8,59);plant(-655,-800,10,16,1.6,60);plant(-655,-778,12,8,1.2,60,59);ridge([-657,-826],[-655,-806],7,60.2);
// west range, Percy Street to Old Eldon Square
blk([[-688,-752],[-684,-757],[-652,-755],[-621,-751],[-624,-693],[-690,-692]],41,54.5,shop(2,0),11);
blk([[[-688,-752],[-684,-757],[-645,-753],[-648,-694],[-690,-692]],[[-672,-741],[-653,-743],[-652,-734],[-672,-733]],[[-674,-723],[-655,-723],[-655,-716],[-674,-715]]],53.6,62,(a,b,y0,y1)=>wallq(a,b,y0,y1,63,.4,y0),8);plant(-681,-737,8,20,4,61.2,59);for(const z of[-740,-722,-704])plant(-634,z,8,7,1.2,53.7);
// glazed bridge over Percy Street to Eldon Garden
{const A=[[-692,-832],[-664,-822]],B=[[-688,-841],[-660,-831]];for(const[a,b]of[A,B]){seam(a,b,54,60,48,3,3);sheer(a,b,53.2,54,43);sheer(a,b,60,60.6,43)}lid([[A[0],A[1],B[1],B[0]]],53.2,4);ridge([-690,-836.5],[-662,-826.5],9.5,60.4,2.6)}

// Eldon Square bus station: a tall glass concourse under the mall, saw-tooth stands, buses nosed in
rib([[-649,-874],[-620,-874],[-592,-871],[-566,-872]],16,11);rib([[-572,-869],[-560,-878],[-559,-896],[-574,-914],[-596,-925],[-618,-928]],13,11);
blk([[-643,-860],[-556,-864],[-555,-855],[-640,-850]],41,50.8,(a,b,y0,y1)=>{const g=Math.min(gy(...a),gy(...b));sheer(a,b,y0,g+.5,21);seam(a,b,g+.5,y1-1,48,2.6,2.7);sheer(a,b,y1-1,y1,43)},43,.3);
canopy([[-645,-861.5],[-555,-865.7]],5,50.2);for(let i=0;i<11;i++){const x=-638+i*7.6,z=-863.6-i*.36,g=gy(x,z);seam([x,z],[x-3.2,z-3.6],g+.2,g+2.7,48,2,2.5);sheer([x,z],[x-3.2,z-3.6],g+2.7,g+3,31);if([1,2,5,8,9].includes(i))stand(x+1.6,z-7.2,.62)}
// the helix: brick bands round eight decks of parked cars, and two bridges across to the centre
{const X=-601,Z=-892,g=gy(X,Z-19);disc(X,Z,17.4,g+.15,11,32);drum(X,Z,12.6,g-2,66.6,24,20);const f=(66.6-g-1.2)/7;for(let k=0;k<8;k++){const y=k==7?66.6:g+1.2+k*f;for(let i=0;i<36;i++){if(k==0&&i>11&&i<15)continue;/* the way in */const a=i/36*6.2832,b=(i+1)/36*6.2832,y0=y-f+f*i/36*(k<7&&k>0?1:0)+(k<7&&k>0?f*.5:f),y1=y-f+f*(i+1)/36*(k<7&&k>0?1:0)+(k<7&&k>0?f*.5:f),p=(t,r,h)=>[X+Math.cos(t)*r,h,Z+Math.sin(t)*r];
quad4(p(a,17,y0-.45),p(b,17,y1-.45),p(a,17,y0-.15),p(b,17,y1-.15),33);quad4(p(a,17,y0-.15),p(b,17,y1-.15),p(a,17,y0+1.1),p(b,17,y1+1.1),2);quad4(p(a,12.5,y0-.2),p(b,12.5,y1-.2),p(a,17,y0-.2),p(b,17,y1-.2),43);
if(k<7&&hash(i+k*3.7,k)<.72){const s=[30,31,5,33,21,61,43][(i*5+k*3)%7],c=a+.03,d=b-.06;quad4(p(c,15.6,y0+.3),p(d,15.6,y1+.3),p(c,15.6,y0+1.6),p(d,15.6,y1+1.6),s);quad4(p(c,15.6,y0+1.6),p(d,15.6,y1+1.6),p(c,13,y0+1.6),p(d,13,y1+1.6),s)}}}
for(let i=0;i<14;i++){const a=i/14*6.2832;const w=i==5?g+3.4:g-1;box6(X+Math.cos(a)*16.2,w,Z+Math.sin(a)*16.2,.6,66.2-w,.6,33)}disc(X,Z,17,66.5,11,32);for(let i=0;i<26;i++){const a=i/26*6.2832;if(hash(i,9)<.6)topcars.push(X+Math.cos(a)*13.6,66.55,Z+Math.sin(a)*13.6,Math.PI/2-a)}drum(X+2,Z,4,66.4,71.4,2,8);disc(X+2,Z,4,71.4,43,8);
const br=(x,w,y0,y1,s)=>{for(const d of[-w/2,w/2])seam([x+d,-876],[x+d,-849],y0,y1,s,2.4,y1-y0);for(const y of[y0,y1])quad4([x-w/2,y,-876],[x+w/2,y,-876],[x-w/2,y,-849],[x+w/2,y,-849],43)};br(-593,6.4,63.4,67.2,65);br(-612,4,52,55,48)}

// Haymarket bus station: one long roof, glass to the stands, the buses angled in from Percy Street
{const a=[-545,-1004],b=[-581,-934],n=[-.889,-.457],t=[-.457,.889],P=(u,w)=>[a[0]+t[0]*u+n[0]*w,a[1]+t[1]*u+n[1]*w],L=78;rib([[-541,-1033],P(4,14.5),P(40,14.5),P(74,14.5),[-598,-925]],12,11);
blk([P(1,-6),P(1,3.4),P(L-1,3.4),P(L-1,-6)],43,50.2,(a,b,y0,y1)=>{const g=(gy(...a)+gy(...b))/2;sheer(a,b,y0,g+.5,21);seam(a,b,g+.5,y1,48,2.6,2.4)},43,0);
const q=[P(-1,-6.6),P(-1,7),P(L+1,7),P(L+1,-6.6)];lid([q],51.2,43);lid([q],50.1,4);q.forEach((a,i)=>sheer(a,q[(i+1)%4],50.1,51.25,22));for(let u=6;u<L-3;u+=7.6){const c=P(u,-1);drum(...c,1.5,51.1,51.7,48,10);disc(...c,1.5,51.7,33,10)}
for(let i=0;i<11;i++){const u=3.5+i*7,c=P(u,6.2),g=gy(...c);box6(c[0],g-.3,c[1],.36,50.2-g,.36,22);seam(P(u,3.4),P(u+3,6.8),g+.2,g+2.6,48,2,2.4);if([0,2,3,5,7,8].includes(i)){const s=P(u+5.4,12.4);stand(...s,Math.atan2(-n[0]*.62-t[0]*.78,-n[1]*.62-t[1]*.78))}}}

// Eldon Square, south of Blackett Street: glass to the street with a round corner at the Monument; St Andrew's Way behind in pale stone
const glassN=(a,b,y0,y1)=>{const n=nor(a,b),g=(gy(...a)+gy(...b))/2;if(n[1]<-.6&&(a[1]+b[1])/2<-655){sheer(a,b,y0,g+.3,21);seam(a,b,g+.3,g+5,48,3.4,4.7);sheer(a,b,g+5,g+5.6,24);seam(a,b,g+5.6,y1,51,2.4,3.1)}else shop(66,1)(a,b,y0,y1)};
blk([[-707,-680],[-695,-681],[-658,-679.5],[-597,-674.5],[-529,-670],[-489,-664],[-498,-652],[-512,-648],[-592,-653],[-592,-640],[-700,-640],[-708,-648]],39.5,58.4,glassN,8);
blk([[-686,-672],[-616,-668],[-615,-634],[-690,-641]],57.4,68,metal,43);blk([[-650,-667],[-617,-665.5],[-616,-637],[-649,-639]],67,68.6,metal,5,.1);ridge([-586,-648],[-576,-647.5],8,57.6,1.2);plant(-547,-657,38,7,3,57.5,5);plant(-582,-664,9,4,1.4,57.5);
drum(-491,-658.5,7.5,39.5,60.5,48,22);disc(-491,-658.5,7.5,60.5,43,22);drum(-491,-658.5,7.7,60,60.9,43,22);
const pale=(a,b,y0,y1)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=nor(a,b);shop(66,1)(a,b,y0,y1);if(L>24&&n[0]<.3){const g=(gy(...a)+gy(...b))/2,p=f=>[a[0]+(b[0]-a[0])*f+n[0]*.15,a[1]+(b[1]-a[1])*f+n[1]*.15];for(let k=0,m=Math.round(L/12);k<m;k++)seam(p((k+.25)/m),p((k+.75)/m),g+6.4,y1-1.4,48,2.6,3)}};
blk([[-719,-641],[-728,-607],[-734,-590],[-734,-545],[-722,-515],[-694,-477],[-682,-468.5],[-653.5,-517],[-648,-520],[-632,-560],[-607,-618],[-604,-640]],39.5,58,pale,11);
blk([[-714,-640],[-670,-634],[-667,-612],[-677,-585],[-682,-553],[-682,-538],[-668,-527],[-669,-512],[-667,-501],[-683,-475],[-694,-477],[-722,-515],[-733.5,-545],[-733.5,-590],[-727.5,-607]],57,65.6,(a,b,y0,y1)=>{sheer(a,b,y0,y1-2.4,66);seam(a,b,y1-2.4,y1,65)},11);
{const P=[[-725.4,-524],[-721.6,-512],[-714.5,-502.4],[-706,-491]];for(let i=0;i<3;i++){seam(P[i],P[i+1],gy(...P[i])+.3,66.6,54,3,3.4);sheer(P[i],P[i+1],66.6,67.8,43)}}
plant(-681,-608,18,34,3.6,64.8,5);plant(-700,-608,10,22,1.4,64.8);plant(-698,-560,14,12,1.6,64.8,59);plant(-690,-515,9,9,2,64.8,59);for(const[x,z,w,d,h]of[[-712,-585,5,9,1.3],[-716,-560,4,8,1.2],[-705,-535,7,5,1.4],[-685,-565,6,8,1.3],[-690,-490,8,4,1.2],[-717,-625,5,8,1.1]])plant(x,z,w,d,h,64.8);ridge([-700,-530],[-692,-523],6,64.8,1.8);
ridge([-662,-630],[-675,-545],3.4,57.2,1.4);for(const[x,z]of[[-650,-615],[-655,-595],[-659,-575],[-663,-555]])ridge([x-3,z],[x+3,z+1],5,57.2,1.6);for(const[x,z]of[[-630,-612],[-640,-585],[-645,-562],[-655,-530]])plant(x,z,8,6,1.7,57.1);

// Gateshead Interchange: pale canopies on thin legs round two loops of bus road, a glass-roofed hall, the round-ended pavilion and the drum
rib([[36,676],[60,671],[90,665],[114,659],[128,663],[130,672],[118,679],[90,684],[60,686],[40,690],[40,712],[45,730],[60,733],[95,726],[138,714],[160,716]],13,11);
rib([[62,677.5],[88,673],[112,667.5]],8,14,.24);canopy([[46,666],[75,659],[101,651.5],[120,647],[133,651]],7.6,57.3,{glass:-.9});canopy([[53,694],[91,696.5],[110,690.5],[141,682.5]],6.4,58,{});canopy([[53,724],[80,719],[98,712],[142,702]],6.4,58.2,{});canopy([[52,692],[48.5,705],[50,716],[54,726]],4.6,58.4,{});
blk([[92,698],[120,691],[141,686],[143,701],[97,710.5]],50,58.6,(a,b,y0,y1)=>{const g=Math.min(gy(...a),gy(...b));sheer(a,b,y0,g+.5,21);seam(a,b,g+.5,g+4.2,48,2.8,3.7);sheer(a,b,g+4.2,y1,1)},33,.4);ridge([100,703],[121,697.5],6,58.2);for(const[x,z]of[[66,703],[72,703],[78,703.5]])topcars.push(x,gy(x,z)+.05,z,.1);
{const a=[133,651],b=[141,682.5],c=[139,649],d=[146.5,681],m=(p,q,f)=>p.map((v,i)=>v+(q[i]-v)*f);seam(a,b,gy(...a)+.3,57.6,48,2.4,2.4);const n=14;for(let i=0;i<n;i++){const p=m(a,b,i/n),q=m(a,b,(i+1)/n),r=m(c,d,i/n),s=m(c,d,(i+1)/n);quad4([p[0],57.6,p[1]],[q[0],57.6,q[1]],[r[0],63,r[1]],[s[0],63,s[1]],i%2?60:48)}sheer(a,b,57.4,57.9,43)}
blk([[139,649],[154.5,643],[161.5,680],[146.5,683]],46,67,shop(1,0),11);plant(153,672,8,11,3.6,66.2,45);
{const P=[[142,690]],R=(x,z,r,a,b)=>{for(let i=0;i<=5;i++){const t=a+(b-a)*i/5;P.push([x+Math.cos(t)*r,z+Math.sin(t)*r])}};P.push([152,687.5]);R(160.5,692,6,-1.75,-.1);R(161,696,6,0,1.35);P.push([146,704.5]);blk(P,47,60.4,(a,b,y0,y1)=>{const g=Math.min(gy(...a),gy(...b));sheer(a,b,y0,g+.4,21);seam(a,b,g+.4,g+3.8,48,2.2,3.4);sheer(a,b,g+3.8,g+4.8,33);seam(a,b,g+4.8,y1-1.2,48,2.2,2.6);sheer(a,b,y1-1.2,y1,33)},33,.4);ridge([153,696],[160,694.5],6,60)}
canopy([[62,742.5],[100,734.5],[142,723.5]],4.6,58.8,{glass:.9});drum(147,722,4.6,50,57.4,48,16);drum(147,722,5.4,57.4,59,33,18);disc(147,722,5.4,59,43,18);drum(147,722,1.6,59,60.4,48,8);disc(147,722,1.6,60.4,33,8);
for(const[x,z,a]of[[70,666.6,1.8],[92,660.8,1.83],[78,689.6,-1.6],[118,682.6,-1.85],[80,726.6,-1.36],[112,718.6,-1.34]])stand(x,z,a);
// the shops in front, on the High Street, with the car park behind
blk([[[95,547],[129,536],[146,627],[147,642],[134,647],[101,649.5],[109,613],[103,600]],[[112,603],[121,601.5],[122,611],[112,612]]],42.5,57.9,shop(1,0,4.6),33);ridge([117,614],[121,629],6,57.1);ridge([106,645],[133,638.5],5,57.1);plant(135,615,18,17,1.2,57,11);plant(119,578,8,4,1.6,57,43);plant(104,570,1.2,46,.9,57,43);
if(D.pd)for(const[a,b,s]of[[[74,612],[101,604],1],[[72,627],[98,619],-1],[[74,592],[97,585],1]])lot(a,b,51.5,s,0,.6);

// ---------- the Chinatown arch, St Andrew's Street ----------
{const O=[-870.5,-616.5],U=[.79,-.613],N=[-.613,-.79],g=Math.max(gy(...O),gy(O[0]+U[0]*5,O[1]+U[1]*5),gy(O[0]-U[0]*5,O[1]-U[1]*5)),P=(a,n,y)=>[O[0]+a*U[0]+n*N[0],g+y,O[1]+a*U[1]+n*N[1]],K={},bar=(a0,a1,y0,y1,w,s)=>{(K[s]??=new Kit).beam(V(...P(a0,0,(y0+y1)/2)),V(...P(a1,0,(y0+y1)/2)),w,y1-y0)},post=(a,n,y0,y1,w,s,d=w)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[a+i*w/2,n+j*d/2]);q.forEach((c,i)=>{const e=q[(i+1)%4];quad4(P(...c,y0),P(...e,y0),P(...c,y1),P(...e,y1),s)});quad4(P(...q[0],y1),P(...q[1],y1),P(...q[3],y1),P(...q[2],y1),s)};
for(const s of[-1,1]){post(s*4.7,0,-1.5,1.4,1.5,43,2.6);post(s*4.7,0,1.4,6.6,.95,62);for(const n of[-.52,.52])post(s*4.7,n,1.9,4.9,.62,24,.08);post(s*2.35,0,5.2,8.9,.6,62);post(s*4.7,0,5.9,7,1.15,61);post(s*4.7,0,6.35,6.55,1.22,32);
// lions, facing Gallowgate
{const l=s*5.6;post(l,3.4,-1,1.1,1.5,43,1.9);post(l,3,1.1,1.75,1.05,21,1);post(l,3.2,1.6,2.2,.85,21,.85);for(const d of[-.32,.32]){post(l+d,3.85,1.1,1.95,.26,21,.34);post(l+d*.95,3.7,2.95,3.15,.2,46,.2)}post(l,3.5,2.1,2.95,1.05,46,.75);post(l,3.92,2.2,2.8,.7,21,.35);post(l,4.1,2.28,2.42,.45,24,.06)}}
const band=(a,y0,y1,w,s)=>post(0,0,y0,y1,2*a,s,w);band(4.4,5.6,5.95,.5,62);band(4.4,5.95,6.6,.62,61);band(4.4,6.2,6.35,.7,32);band(2.1,6.6,6.95,.6,62);band(2.1,6.95,8.3,.5,62);band(1.35,7.1,8.15,.66,32);band(1.2,7.22,8.03,.74,61);band(2.35,8.3,8.95,.72,61);band(2.35,8.55,8.68,.8,32);
for(const n of[-.4,.4])for(const a of[-.75,0,.75])post(a,n,7.38,7.88,.4,33,.06);
const cap=(c,hl,hw,y,h)=>{// dark green brackets stepping out, then tiles with the corners lifted
for(const[k,l,m]of[[0,.62,.42],[.38,.76,.62],[.76,.9,.82]])post(c,0,y+k,y+k+.36,hl*2*l,16,hw*2*m);const n=8,E=(i,s)=>{const t=-1+2*i/n;return P(c+t*hl,s*hw,y+1.12+.62*Math.abs(t)**3)},R=i=>{const t=-1+2*i/n;return P(c+t*hl*.74,0,y+1.12+h+.18*t*t)};for(const s of[-1,1])for(let i=0;i<n;i++){quad4(E(i,s),E(i+1,s),R(i),R(i+1),32);const d=q=>[q[0],q[1]-.22,q[2]];quad4(d(E(i,s)),d(E(i+1,s)),E(i,s),E(i+1,s),20);if(i)K[20]=(K[20]||new Kit,K[20]||new Kit),K[20].beam(V(...E(i,s)),V(...R(i)),.09,.12)}
for(const i of[0,n]){const a=E(i,-1),b=E(i,1),r=R(i);raw([...a,...b,...r],32);const lo=P(c+(i?1:-1)*hl,0,y+1.15);raw([...a,...lo,...b],20);const t=(i?1:-1);post(c+t*hl*.74,0,y+1.2+h,y+1.95+h,.34,20)}for(let i=0;i<n;i++)(K[20]??=new Kit).beam(V(...R(i)),V(...R(i+1)),.26,.34)};
cap(-4.75,2.7,1.45,6.9,.95);cap(4.75,2.7,1.45,6.9,.95);cap(0,4.1,1.7,8.85,1.15);for(const s in K)for(const q of K[s].g)put(q,+s)}

// ---------- the Haymarket: the Metro building, the winged Victory and St Thomas the Martyr ----------
const spire=(x,z,w,y0,y1,s)=>{const c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*w/2,z+j*w/2]);c.forEach((a,i)=>{const b=c[(i+1)%4];raw([a[0],y0,a[1],b[0],y0,b[1],x,y1,z],s)})},
taper=(x,z,r0,r1,y0,y1,s,n=8)=>{for(let i=0;i<n;i++){const a=(i+.5)/n*6.2832,b=(i+1.5)/n*6.2832,p=(t,r,y)=>[x+Math.cos(t)*r,y,z+Math.sin(t)*r];quad4(p(a,r0,y0),p(b,r0,y0),p(a,r1,y1),p(b,r1,y1),s);raw([x,y1,z,...p(b,r1,y1),...p(a,r1,y1)],s)}};
{// Metro: glass between four arches, rounded corners, and a steel roof that swells up to a sunken deck
const Q=[[-520,-1079.5],[-481.5,-1071.5],[-478,-1044.5],[-525,-1038]],O=[-501,-1058.5],g=45.7,ev=57.2,E=[],mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
Q.forEach((a,i)=>{const b=Q[(i+1)%4],c=Q[(i+2)%4],L=Math.hypot(b[0]-a[0],b[1]-a[1]),L2=Math.hypot(c[0]-b[0],c[1]-b[1]),r=8.5,p=mix(a,b,r/L),q=mix(a,b,1-r/L),s=mix(b,c,r/L2);for(let k=0;k<=14;k++){const t=-1+k/7;E.push({p:mix(p,q,k/14),a:g+16.6*Math.pow(1-t*t,.62),i,k})}for(let k=1;k<6;k++){const t=k/6;E.push({p:mix(mix(q,b,t),mix(b,s,t),t),a:0,i,k:-1})}});
const n=E.length,ring=(e,f)=>{const p=mix(O,e.p,f),t=Math.max(ev,e.a),u=(1-f)/.52;return[p[0],t+(63.7-t)*Math.sin(Math.min(1,u)*1.5708),p[1]]},out=(e,d)=>{const l=Math.hypot(e.p[0]-O[0],e.p[1]-O[1]);return[e.p[0]+(e.p[0]-O[0])/l*d,e.p[1]+(e.p[1]-O[1])/l*d]};
for(let j=0;j<n;j++){const a=E[j],b=E[(j+1)%n],ta=Math.max(ev,a.a),tb=Math.max(ev,b.a),dr=(a.i==1||a.i==2)&&a.k==-1;
raw([a.p[0],g-1,a.p[1],b.p[0],g-1,b.p[1],a.p[0],ta,a.p[1],a.p[0],ta,a.p[1],b.p[0],g-1,b.p[1],b.p[0],tb,b.p[1]],48,[0,.01,1,.01,0,(ta-g+1)/3.7,0,(ta-g+1)/3.7,1,.01,1,(tb-g+1)/3.7],[2,6],3);
if(dr){const u=out(a,.2),v=out(b,.2);sheer(u,v,g,g+3.6,24);sheer(u,v,g+3.6,g+4.5,32)}
const F=[1.03,.93,.8,.64,.48];for(let k=0;k<4;k++){const p=ring(a,F[k]),q=ring(b,F[k]),r=ring(a,F[k+1]),s=ring(b,F[k+1]),N=[p,q,r,r,q,s].flatMap(w=>{const x=(w[0]-O[0])*.045,z=(w[2]-O[1])*.045,l=Math.hypot(x,1,z);return[x/l,1/l,z/l]});raw([...p,...q,...r,...r,...q,...s],43,0,0,0,N);if(j%3==0)quad4(p.map((v,i)=>v+(i==1?.16:0)),[p[0]+.16,p[1]+.16,p[2]+.16],r.map((v,i)=>v+(i==1?.16:0)),[r[0]+.16,r[1]+.16,r[2]+.16],22)}
const p=ring(a,.48),q=ring(b,.48),w=mix(O,a.p,.4),v=mix(O,b.p,.4);quad4([...p],[...q],[w[0],61.6,w[1]],[v[0],61.6,v[1]],59);raw([O[0],61.6,O[1],w[0],61.6,w[1],v[0],61.6,v[1]],33);
// the white ribs, from pavement to pavement
if(a.k>=0&&a.k<14){const o=(e,d,y)=>{const c=out(e,d);return[c[0],y,c[1]]};for(const[d0,y0,d1,y1]of[[.9,-.45,.9,.45],[.9,.45,-.4,.45],[.9,-.45,-.1,-.45]])quad4(o(a,d0,a.a+y0),o(b,d0,b.a+y0),o(a,d1,a.a+y1),o(b,d1,b.a+y1),33)}}
box6(-499,61.6,-1055.5,5,1.4,4,5);{const x=-479,z=-1078,y=gy(x,z);box6(x,y,z,.3,3.4,.3,24);box6(x,y+3.4,z,1.7,1.7,.3,32);for(const d of[-.45,.45])box6(x+d,y+3.7,z,.26,1.1,.42,24);box6(x,y+4.1,z,.3,.5,.42,24)}}
{// the South African War Memorial, "the Dirty Angel"
const x=-501.5,z=-1089.7,y=46;taper(x,z,5,5,y-1,y+.6,43);taper(x,z,4,4,y+.6,y+1.2,43);taper(x,z,3.1,3.1,y+1.2,y+1.9,43);taper(x,z,2.5,2,y+1.9,y+4.6,21,6);for(let i=0;i<9;i++){const a=i/9*6.28;box6(x+Math.cos(a)*2.4,y+2.4+(i%3)*.5,z+Math.sin(a)*2.4,.8,1.5+(i%2)*.5,.8,23)}taper(x,z,1.75,1.1,y+4.6,y+16,21,6);taper(x,z,1.15,1.15,y+16,y+16.7,38,6);taper(x,z,1.3,1.8,y+16.7,y+17.8,21,6);taper(x,z,1,.8,y+17.8,y+18.4,21,6);
const h=y+18.4,b=23;taper(x,z,.95,.45,h,h+2.2,b,7);taper(x,z,.45,.6,h+2.2,h+3.4,b,7);box6(x,h+3.5,z,.5,.65,.5,b);const K=new Kit,at=(a,u,c=0)=>V(x+a*.92-c*.39,h+u,z+a*.39+c*.92);K.beam(at(.4,3.1),at(2.3,3.2,.7),.3,.3);K.beam(at(-.4,3.1),at(-1.5,2,.7),.3,.3);K.beam(at(-1.5,2.1,.7),at(-1.9,.9,.9),.16,.2);for(const q of K.g)put(q,b);
for(const s of[-1,1]){const w=(a,u,c)=>[x+s*a*.92-c*.39,h+u,z+s*a*.39+c*.92],W=[w(.2,3,-.4),w(1.4,3.9,-1),w(1.9,6.6,-1.5),w(2.5,4.4,-1.6),w(2.2,2.6,-1.4),w(.9,1.6,-.8)];for(let i=1;i<5;i++)raw([...W[0],...W[i],...W[i+1]],b)}}
{// St Thomas the Martyr: sooty stone, tall lancets, buttresses with pinnacles, and the open lantern tower at the west end
const g=45.2,X0_=-452,X1_=-419,z0=-1145.2,z1=-1125.8,zc=(z0+z1)/2,T_=46;
const lancet=(cx,cz,tx,tz,w,y0,y1,s=22)=>{const nx=tz,nz=-tx,o=(a,y,d=.12)=>[cx+tx*a+nx*d,y,cz+tz*a+nz*d];for(const[k,d,c]of[[1.35,.08,40],[1,.16,s]]){const h=w/2*k,e=k>1?.3:0;quad4(o(-h,y0-e,d),o(h,y0-e,d),o(-h,y1,d),o(h,y1,d),c);raw([...o(-h,y1,d),...o(h,y1,d),...o(0,y1+w*.95*k,d)],c)}};
for(const[a,b]of[[[X0_,z0],[X1_,z0]],[[X1_,z1],[X0_,z1]],[[X1_,z0],[X1_,z1]],[[X0_,z1],[X0_,z0]]]){sheer(a,b,g-1,57.3,T_);sheer(a,b,57.3,57.9,40)}
for(const s of[z0+.5,z1-.5])quad4([X0_,57.2,s],[X1_,57.2,s],[X0_,60.6,zc],[X1_,60.6,zc],5);for(const x of[X0_,X1_])raw([x,57.2,z0,x,57.2,z1,x,60.9,zc],T_);
const pin=(x,z,w,y0,y1,s=T_)=>{box6(x,y0,z,w,y1-y0,w,s);spire(x,z,w*1.15,y1,y1+w*3.2,s)};
for(let k=0;k<=7;k++){const x=X0_+1+(X1_-X0_-2)*k/7;for(const[z,d]of[[z0,-1],[z1,1]]){box6(x,g-1,z+d*.8,1,9.5,1.7,T_);pin(x,z+d*.35,.9,53.5,59.3);if(k<7)lancet(x+(X1_-X0_-2)/14,z,d<0?-1:1,0,1.7,g+2.6,g+8.6)}}
lancet(X1_,zc,0,-1,4.2,g+3,g+8.4);for(const d of[-6,6])lancet(X1_,zc+d,0,-1,1.5,g+3,g+8);
const x=-455,z=zc,h=3.7,ty=75,C_=[[-1,-1],[1,-1],[1,1],[-1,1]];C_.forEach(([i,j],k)=>{const[a,b]=C_[(k+1)%4];sheer([x+i*h,z+j*h],[x+a*h,z+b*h],g-1,ty,T_);sheer([x+i*(h+.2),z+j*(h+.2)],[x+a*(h+.2),z+b*(h+.2)],ty-.5,ty+.9,40);sheer([x+i*(h+.15),z+j*(h+.15)],[x+a*(h+.15),z+b*(h+.15)],59.6,60.1,40);
pin(x+i*(h+.1),z+j*(h+.1),1.7,g-1,77.6);pin(x+(i+a)/2*h,z+(j+b)/2*h,.7,ty,77.2);
const mx=x+(i+a)/2*h,mz=z+(j+b)/2*h,nx=(i+a)/2,nz=(j+b)/2,tx=-nz,tz=nx;for(const s of[-1.25,1.25])lancet(mx+tx*s,mz+tz*s,tx,tz,1.35,63.4,71.8,24);for(const s of[-1,1])lancet(mx+tx*s,mz+tz*s,tx,tz,.9,55,58,24);
if(!(nx>.5)){const p=[],r=1.15,o=(a,q)=>[mx+nx*.2+tx*Math.cos(a)*q,61.7+Math.sin(a)*q,mz+nz*.2+tz*Math.cos(a)*q];for(let m=0;m<12;m++)p.push(...[mx+nx*.2,61.7,mz+nz*.2],...o(m/12*6.2832,r),...o((m+1)/12*6.2832,r));raw(p,33);const K=new Kit;K.beam(V(mx+nx*.3,61.7,mz+nz*.3),V(mx+nx*.3,62.5,mz+nz*.3),.12,.12);K.beam(V(mx+nx*.3,61.7,mz+nz*.3),V(mx+nx*.3+tx*.6,61.9,mz+nz*.3+tz*.6),.12,.12);for(const q of K.g)put(q,24)}});
quad4([x-h,ty,z-h],[x+h,ty,z-h],[x-h,ty,z+h],[x+h,ty,z+h],5);lancet(x-h,z,0,1,2.4,g,g+4.6,24);
for(const[a,b]of[[-478,-1138],[-481,-1122],[-463,-1119],[-446,-1116],[-436,-1116],[-426,-1116.5],[-462,-1152],[-448,-1154]])D.trees.push(a,b,gy(a,b),9)}
{// Northumbria Students' Union: brown brick, and a copper-clad arch over a glass front; Sport Central behind it
blk([[-116,-1206],[-86.5,-1214.5],[-66.5,-1149.5],[-98,-1141]],40.5,55.9,(a,b,y0,y1)=>wallq(a,b,y0,y1,63,.3,(gy(...a)+gy(...b))/2),8);
blk([[-73.5,-1172.5],[-29,-1183],[-3,-1093.5],[-68.5,-1074.5],[-84,-1133],[-66.5,-1149.5]],40,58.7,(a,b,y0,y1)=>{const g=(gy(...a)+gy(...b))/2;sheer(a,b,y0,g+.3,21);seam(a,b,g+.3,g+4.5,48,3,4.2);seam(a,b,g+4.5,y1,51,3,3.6)},43);for(let i=0;i<9;i++)ridge([-61+i*4.2,-1150+i*-2.2],[-46+i*4.2,-1097+i*-2.2],2.2,58.7-.85,.9);
const A=[-110.5,-1185],B=[-118.5,-1160],g=gy(-116,-1172),n=16,f=t=>g+14.5*Math.pow(Math.max(0,1-Math.pow((t-.42)/(t<.42?.62:.58),2)),.6),p=(t,d,y)=>[A[0]+(B[0]-A[0])*t+d*.953,y,A[1]+(B[1]-A[1])*t+d*.305*-1+d*.61];
for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,u=Math.max(f(a),g),v=Math.max(f(b),g);quad4(p(a,0,u),p(b,0,v),p(a,10,Math.min(u,55.9)),p(b,10,Math.min(v,55.9)),38);quad4(p(a,0,u-1),p(b,0,v-1),p(a,0,u),p(b,0,v),33);quad4(p(a,0,u-1),p(b,0,v-1),p(a,3,u-1),p(b,3,v-1),43);const s=p(a,3,g),q=p(b,3,g);if(u>g+1.5||v>g+1.5)raw([...s,...q,s[0],u-1,s[2],s[0],u-1,s[2],...q,q[0],v-1,q[2]],48,[0,.01,1,.01,0,(u-1-g)/3.4,0,(u-1-g)/3.4,1,.01,1,(v-1-g)/3.4],[2,5],3)}}
{// Newcastle Students' Union: stone parapet and the clock tower with its cupola
const x=-567.3,z=-1220.8,t=.7854,c=Math.cos(t),s=Math.sin(t),q=(w,y0,y1,k)=>{const r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+(i*c-j*s)*w,z+(i*s+j*c)*w]);r.forEach((a,i)=>sheer(a,r[(i+1)%4],y0,y1,k));lid([r],y1,33)};q(3.2,60,70.6,64);q(3.5,70.6,71.6,33);q(2.3,71.6,73,33);taper(x,z,1.7,1.6,73,76.4,33);for(let i=0;i<8;i++){const a=(i+.5)*.7854+.39;box6(x+Math.cos(a)*1.5,73.6,z+Math.sin(a)*1.5,.55,2,.55,24)}taper(x,z,1.9,.4,76.4,78.4,33);taper(x,z,.3,.05,78.4,81,24,6);
{const o=(a,q)=>[x+.707*3.35+Math.cos(a)*q*.707,68.4+Math.sin(a)*q,z-.707*3.35+Math.cos(a)*q*.707],p=[];for(let m=0;m<12;m++)p.push(...o(0,0),...o(m*.5236,1.2),...o((m+1)*.5236,1.2));raw(p,32)}}
const v3=(p,y)=>[p[0],y,p[1]];
const f4=(P,b,u,s,y)=>P(b[0],u+s*b[1],y);
const msign=(x,z,h=3.6)=>{const y=gy(x,z);box6(x,y,z,.3,h,.3,24);box6(x,y+h,z,1.7,1.7,.3,32);for(const d of[-.45,.45])box6(x+d,y+h+.3,z,.26,1.1,.42,24);box6(x,y+h+.7,z,.3,.5,.42,24)};
const crowd=(x,z,r,n,y)=>{for(let i=0;i<n;i++){const a=hash(x+i,z)*6.283,d=Math.sqrt(hash(z,x+i*3))*r,X=x+Math.cos(a)*d,Z=z+Math.sin(a)*d;D.folk.push(X,y??gy(X,Z)+.1,Z)}};
{// 20-34 Clayton Street: Grainger's stone terrace on the corner of Newgate Street, turning a round bay into St Andrew's Way
const R=[[-674.5,-463],[-666.5,-475.5],[-651.5,-500],[-646,-512.5],[-653.5,-517],[-682.5,-468.5]];blk(R,39,55.6,(a,b,y0,y1)=>wallq(a,b,40,y1,0,hash(a[0],b[1]),42.1),5,.8);
for(const[a,b]of[[R[0],R[1]],[R[1],R[2]],[R[2],R[3]],[R[5],R[0]]]){const n=nor(b,a),s=n[0]*((a[0]+b[0])/2+665)+n[1]*((a[1]+b[1])/2+490)>0?1:-1,o=(p,d)=>[p[0]+n[0]*s*d,p[1]+n[1]*s*d];for(const y of[51.8,55.2]){const c=o(a,.28),e=o(b,.28);sheer(c,e,y,y+.45,40);quad4([a[0],y,a[1]],[b[0],y,b[1]],[c[0],y,c[1]],[e[0],y,e[1]],40);quad4([a[0],y+.45,a[1]],[b[0],y+.45,b[1]],[c[0],y+.45,c[1]],[e[0],y+.45,e[1]],40)}}
for(const[x,z]of[[-672,-473],[-664,-487],[-656,-502]])box6(x,54.6,z,1.4,3.2,2.6,40);{const x=-645.6,z=-516,g=gy(x,z);for(let i=0;i<14;i++){const a=i/14*6.2832,b=(i+1)/14*6.2832;wallq([x+Math.cos(b)*3.7,z+Math.sin(b)*3.7],[x+Math.cos(a)*3.7,z+Math.sin(a)*3.7],39,55.6,0,.42,g)}disc(x,z,3.7,55.6,5,14);drum(x,z,3.95,55.1,55.7,40,14);drum(x,z,3.95,51.7,52.2,40,14)}}
{// St James Metro: a concrete lip under an ivy bank, dark doors behind the columns, and brick steps up to the ground
const F=[[-980,-686.5],[-960,-689.8],[-941,-690.8],[-933.5,-695],[-929.8,-703],[-928.6,-713],[-930,-723.5]],n=F.length,N=F.map((p,i)=>nor(F[Math.max(0,i-1)],F[Math.min(n-1,i+1)])),s=N[5][0]>0?1:-1,o=(i,d)=>[F[i][0]+N[i][0]*s*d,F[i][1]+N[i][1]*s*d],v=(p,y)=>[p[0],y,p[1]],top=53.4;
for(let i=0;i<n-1;i++){const a=F[i],b=F[i+1],A=o(i,2),B=o(i+1,2),e=i>1;sheer(a,b,47,52.2,e?24:43);if(e){sheer(o(i,.25),o(i+1,.25),51.1,51.8,32);const L=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.round(L/4.5));for(let q=0;q<k;q++){const x=A[0]+(B[0]-A[0])*(q+.5)/k*1+(a[0]-A[0])*.35,z=A[1]+(B[1]-A[1])*(q+.5)/k+(a[1]-A[1])*.35;box6(x,47.5,z,.75,4.7,.75,43)}for(let q=0;q<k;q++){const m=f=>[a[0]+(b[0]-a[0])*f+N[i][0]*s*.2,a[1]+(b[1]-a[1])*f+N[i][1]*s*.2];if(q%2==0)seam(m((q+.15)/k),m((q+.85)/k),48.6,51,48,1.5,2.4)}}
sheer(A,B,51.9,top,43);quad4(v(a,51.9),v(b,51.9),v(A,51.9),v(B,51.9),4);
const m=o(i,-2.5),M2=o(i+1,-2.5),c=o(i,-9),C2=o(i+1,-9);quad4(v(A,top),v(B,top),v(m,55.4),v(M2,55.4),19);quad4(v(m,55.4),v(M2,55.4),v(c,56.2),v(C2,56.2),19);
const L=Math.hypot(B[0]-A[0],B[1]-A[1]);for(let q=0;q<L/2.4;q++){const f=(q+.5)/(L/2.4),d=.2+hash(q,i)*.55,x=A[0]+(B[0]-A[0])*f+(m[0]-A[0])*d,z=A[1]+(B[1]-A[1])*f+(m[1]-A[1])*d,g=new T.IcosahedronGeometry(1,0);g.scale(1.7,1+hash(i,q)*.5,1.5);g.translate(x,top+2*d,z);put(g,19)}}
for(const i of[0,n-1]){const a=o(i,2),b=o(i,-9);sheer(a,b,47.5,53.4,43)}
// timber advertising boxes on the bank
[[-979,-699],[-962,-699],[-946,-704]].forEach(([x,z],k)=>{const H=Array.from({length:6},(_,i)=>[x+Math.cos(i*1.0472+.5)*5,z+Math.sin(i*1.0472+.5)*4.6]);H.forEach((a,i)=>{const b=H[(i+1)%6];sheer(a,b,54,61.3,14);for(let q=1;q<5;q++){const t=q/5,p=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],u=[a[0]+(b[0]-a[0])*(t+.012),a[1]+(b[1]-a[1])*(t+.012)];const c=q=>[q[0]+(q[0]-x)*.012,q[1]+(q[1]-z)*.012];sheer(c(p),c(u),55,61.3,20)}if(i==0||i==k+1){const c=(p,t)=>[x+(p[0]-x)*1.03+(b[0]-a[0])*t,z+(p[1]-z)*1.03+(b[1]-a[1])*t];sheer(c(a,.08),c(b,-.08),57,61,[61,33,32][k])}});lid([H],61.2,14)});
// the steps
const S0=[-922.5,-714],S1=[-904,-741],W=3.6,k=26,q=nor(S0,S1),gA=gy(...S0)+.1,gB=gy(...S1)+.15,p=(t,d)=>[S0[0]+(S1[0]-S0[0])*t+q[0]*d,S0[1]+(S1[1]-S0[1])*t+q[1]*d],Y=[];for(let i=0;i<=k;i++){let y=gA+(gB-gA)*(i+1)/(k+1);for(const d of[-W,0,W])for(const e of[0,1]){const c=p(Math.min(1,(i+e)/k),d);y=Math.max(y,gy(...c)+.08)}Y.push(Math.max(y,Y.at(-1)??0))}
for(let i=0;i<k;i++){const a=p(i/k,-W),b=p(i/k,W),c=p((i+1)/k,-W),d=p((i+1)/k,W),y=Y[i],z0=i?Y[i-1]:gA-.6;quad4(v(a,y),v(b,y),v(c,y),v(d,y),i%9==8?43:2);sheer(a,b,z0,y,20);for(const[e,f]of[[a,c],[b,d]])sheer(e,f,y-3,y,43)}
{const H=new Kit;for(const d of[-W,-W/3,W/3,W])for(let i=0;i<k;i+=2){const a=p(i/k,d),b=p((i+2)/k,d),y=Y[i],Z=Y[Math.min(k,i+2)];H.beam(V(a[0],y+1.05,a[1]),V(b[0],Z+1.05,b[1]),.12,.12);if(i%4==0)H.beam(V(a[0],y,a[1]),V(a[0],y+1.05,a[1]),.12,.12)}for(const g of H.g)put(g,20)}
{const a=p(.1,-W-.5),b=p(.95,-W-.5);quad4(v(a,47),v(b,50),v(a,53.2),v(b,57),43)}msign(-900.5,-739);msign(-920,-704,3.2);crowd(-918,-706,8,12);for(let i=2;i<k;i+=4){const c=p((i+.5)/k,(hash(i,2)-.5)*5);D.folk.push(c[0],Y[i]+.05,c[1])}}
{// STACK: fifty-odd shipping containers, two and three high round a yard with a stage
const g0=48.9,cr=(x,z,t,y,s,L=12.2)=>{const c=Math.cos(t),n=Math.sin(t),P=(a,b)=>[x+a*c-b*n,z+a*n+b*c],q=[P(-L/2,-1.22),P(L/2,-1.22),P(L/2,1.22),P(-L/2,1.22)];q.forEach((a,i)=>seam(a,q[(i+1)%4],y,y+2.6,s,.8,2.6));lid([q],y+2.6,s==33?43:22);q.forEach((a,i)=>{const b=q[(i+1)%4];sheer(a,b,y+2.42,y+2.62,s==33?43:24)})};
const row=(a,b,tiers,deep,k0)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=Math.atan2(b[1]-a[1],b[0]-a[0]),n=Math.max(1,Math.round(L/12.4)),nn=[-Math.sin(t),Math.cos(t)];for(let h=0;h<tiers;h++)for(let d=0;d<deep;d++)for(let i=0;i<n;i++){const r=hash(i+k0,h*7+d);if(h==tiers-1&&h>1&&r<.62)continue;const f=(i+.5)/n,sl=(h%2?1:-1)*.5*(r-.5),x=a[0]+(b[0]-a[0])*f+nn[0]*(1.22+d*2.46)+Math.cos(t)*sl,z=a[1]+(b[1]-a[1])*f+nn[1]*(1.22+d*2.46)+Math.sin(t)*sl;cr(x,z,t,g0+h*2.62,r>.86?33:r>.78?61:67,L/n-.15)}};
row([-969,-683.8],[-939,-686],3,2,1);row([-934.5,-683.5],[-922.6,-647],3,2,20);row([-926.5,-643],[-971,-656.5],3,2,40);row([-979,-661.5],[-973,-680],2,2,60);
// yard: deck, long tables, a canopy and the stage arch
lid([[[-971,-660],[-972,-679],[-940,-681],[-930,-650]]],g0+.12,11);for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=-960+i*6.4+j*.8,z=-673+j*4.8+i*1.1;box6(x,g0+.1,z,3.6,.85,.9,39);for(const d of[-1,1])box6(x,g0+.1,z+d*.85,3.4,.5,.35,39)}
const cv=[[-968,-676],[-954,-677.5],[-949,-659],[-965,-662.5]];lid([cv],g0+8.2,22);cv.forEach((a,i)=>{sheer(a,cv[(i+1)%4],g0+7.7,g0+8.25,24);box6(a[0],g0,a[1],.4,7.8,.4,24)});
{const x=-941,z=-677,K=new Kit;for(const d of[0,1.6])for(let i=0;i<8;i++){const a=i/8*Math.PI,b=(i+1)/8*Math.PI;K.beam(V(x+Math.cos(a)*5+d*.4,g0+Math.sin(a)*5.4,z+d),V(x+Math.cos(b)*5+d*.4,g0+Math.sin(b)*5.4,z+d),.3,.3)}for(const q of K.g)put(q,33);box6(x,g0,z-1.2,9,1.1,3.4,24)}
// the sign on Gallowgate
{const a=[-977.6,-660.6],b=[-971.2,-656.8],n=nor(b,a),s=n[1]>0?1:-1,at=(f,d)=>[a[0]+(b[0]-a[0])*f+n[0]*s*d,a[1]+(b[1]-a[1])*f+n[1]*s*d];for(const f of[0,1])for(const d of[.4,1.6])box6(...[at(f,d)[0],g0-.5,at(f,d)[1]],.4,12.6,.4,24);seam(at(0,1),at(1,1),g0+3,g0+6.8,48,1.6,3.6);for(const d of[.7,1.5])sheer(at(-.02,d),at(1.02,d),g0+7.6,g0+12.1,24);quad4(v3(at(-.02,.7),g0+12.1),v3(at(1.02,.7),g0+12.1),v3(at(-.02,1.5),g0+12.1),v3(at(1.02,1.5),g0+12.1),24);
const Z={S:'111,100,111,001,111',T:'111,010,010,010,010',A:'010,101,111,101,101',C:'111,100,100,100,111',K:'101,101,110,101,101'};let x=0;const flip=s>0?0:0;for(const c of'STACK'){Z[c].split(',').forEach((r,j)=>{for(let i=0;i<3;i++)if(r[i]=='1'){const u=.07+(x+i)/21.5,w=u+1/21.5;sheer(at(u,1.62),at(w+.004,1.62),g0+8.4+(4-j)*.55,g0+8.97+(4-j)*.55,33)}});x+=4}}
crowd(-953,-668,8,22,g0+.15);crowd(-985,-655,5,5)}
// ---------- Newcastle University: real levels, pitched roofs, the Arches and the Old Quad ----------
// a gabled range: ridge from a to b, width w, eave e, ridge r; walls down to the ground unless it only sits on a roof
const range_=(a,b,w,e,r,ws,rs,o={})=>{const n=nor(a,b),l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],P=(t,s,k=0)=>{const q=t?b:a;return[q[0]+n[0]*s*w/2+d[0]*(t?k:-k),q[1]+n[1]*s*w/2+d[1]*(t?k:-k)]},w_=w+.9;
if(!o.roof)for(const[p,q]of[[P(0,-1),P(1,-1)],[P(1,-1),P(1,1)],[P(1,1),P(0,1)],[P(0,1),P(0,-1)]]){const g=(gy(...p)+gy(...q))/2,cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,m=nor(p,q),f=m[0]*((p[0]+q[0])/2-cx)+m[1]*((p[1]+q[1])/2-cz)>0;wallq(f?p:q,f?q:p,g-1.5,e,ws,hash(p[0],q[1]),g)}
for(const t of[0,1]){const p=P(t,-1),q=P(t,1),m=t?b:a;raw([p[0],e,p[1],q[0],e,q[1],m[0],r-.1,m[1]],o.gable??2);for(const s of[-1,1]){const c=P(t,s,.25),h=P(t,0,.25);quad4([c[0],e-.1,c[1]],[c[0],e+.45,c[1]],[h[0],r-.1,h[1]],[h[0],r+.5,h[1]],40)}}
const Q=(t,s)=>{const q=P(t,0,.15);return[q[0]+n[0]*s*w_/2,q[1]+n[1]*s*w_/2]},dy=(r-e)/w*.9;for(const s of[-1,1])quad4(v3(Q(0,s),e-dy),v3(Q(1,s),e-dy),v3(P(0,0,.15),r),v3(P(1,0,.15),r),rs);
for(const f of o.stacks||[]){const x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f;box6(x,r-1.2,z,1.3,3.8,1.3,2);box6(x,r+2.4,z,1.6,.35,1.6,40)}
for(const[f,s]of o.dormers||[]){const y=e+(r-e)*.28,x=a[0]+(b[0]-a[0])*f+n[0]*s*w*.33,z=a[1]+(b[1]-a[1])*f+n[1]*s*w*.33,K=[-1.1,1.1].map(k=>[x+d[0]*k+n[0]*s*w*.1,z+d[1]*k+n[1]*s*w*.1]),B=[-1.1,1.1].map(k=>[x+d[0]*k-n[0]*s*w*.12,z+d[1]*k-n[1]*s*w*.12]);seam(K[0],K[1],y,y+1.8,48,1.1,1.8);for(const i of[0,1])sheer(K[i],B[i],y,y+1.8,2);const m=[(K[0][0]+K[1][0])/2,(K[0][1]+K[1][1])/2],h=[(B[0][0]+B[1][0])/2-n[0]*s*1.2,(B[0][1]+B[1][1])/2-n[1]*s*1.2];raw([...v3(K[0],y+1.8),...v3(K[1],y+1.8),...v3(m,y+2.9)],40);for(const i of[0,1])quad4(v3(K[i],y+1.8),v3(B[i],y+1.8),v3(m,y+2.9),v3(h,y+2.9),rs)}};
const turret=(x,z,r,y0,y1,s=2,cap=40,tip=2.6)=>{taper(x,z,r,r,y0,y1,s,8);taper(x,z,r*1.15,r*1.15,y1-.5,y1+.5,cap,8);if(tip)taper(x,z,r*.95,.08,y1+.5,y1+.5+tip,cap,8)};
// battlements along a wall top
const cren=(a,b,y,s=40,h=1)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/1.7)),p=f=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];sheer(a,b,y-.4,y+.35,s);for(let i=0;i<n;i++)sheer(p((i+.2)/n),p((i+.8)/n),y+.35,y+h,s)};
const sq=(x,z,hw,hd,t)=>{const c=Math.cos(t),s=Math.sin(t);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+i*hw*c-j*hd*s,z+i*hw*s+j*hd*c])};
const keep_=(R,y0,y1,ws,top=40)=>{const cx=(R[0][0]+R[2][0])/2,cz=(R[0][1]+R[2][1])/2;R.forEach((a,i)=>{const b=R[(i+1)%4],m=nor(a,b),f=m[0]*((a[0]+b[0])/2-cx)+m[1]*((a[1]+b[1])/2-cz)>0;wallq(f?a:b,f?b:a,y0,y1,ws,hash(a[0],b[1]),y0+.8);cren(a,b,y1,top)});lid([R],y1-.3,5)};
// steps between two points, treads never below the ground
const flight=(S0,S1,W,k,y0,y1,o={})=>{const q=nor(S0,S1),p=(t,d)=>[S0[0]+(S1[0]-S0[0])*t+q[0]*d,S0[1]+(S1[1]-S0[1])*t+q[1]*d],up=y1>y0;for(let i=0;i<k;i++){const y=y0+(y1-y0)*(i+1)/k,z0=y0+(y1-y0)*i/k,a=p(i/k,-W),b=p(i/k,W),c=p((i+1)/k,-W),d=p((i+1)/k,W);quad4(v3(a,y),v3(b,y),v3(c,y),v3(d,y),o.every&&i%o.every==o.every-1?43:o.s??43);sheer(a,b,Math.min(z0,y)-.02,Math.max(z0,y),o.r??22);for(const[e,f]of[[a,c],[b,d]])sheer(e,f,y-(o.deep??1.5),y,o.side??21)}
const H=new Kit;for(const d of o.rails??[-W,W])for(let i=0;i<k;i+=2){const a=p(i/k,d),j=Math.min(k,i+2),b=p(j/k,d),Y=y0+(y1-y0)*(i+1)/k,Z=y0+(y1-y0)*Math.min(k,j+1)/k;H.beam(V(a[0],Y+1.05,a[1]),V(b[0],Z+1.05,b[1]),.1,.1);if(i%4==0)H.beam(V(a[0],Y,a[1]),V(a[0],Y+1.05,a[1]),.1,.1)}for(const g of H.g)put(g,20)};
const drape=(A,B,C,D_,s,dy=.16)=>{const n=Math.ceil(Math.max(Math.hypot(B[0]-A[0],B[1]-A[1]),Math.hypot(C[0]-D_[0],C[1]-D_[1]))/3),m=Math.ceil(Math.max(Math.hypot(D_[0]-A[0],D_[1]-A[1]),Math.hypot(C[0]-B[0],C[1]-B[1]))/3),P=(u,v)=>{const x=(A[0]*(1-u)+B[0]*u)*(1-v)+(D_[0]*(1-u)+C[0]*u)*v,z=(A[1]*(1-u)+B[1]*u)*(1-v)+(D_[1]*(1-u)+C[1]*u)*v;return[x,gy(x,z)+dy,z]};for(let i=0;i<n;i++)for(let j=0;j<m;j++)quad4(P(i/n,j/m),P((i+1)/n,j/m),P(i/n,(j+1)/m),P((i+1)/n,(j+1)/m),s)};
const kerb=(R,h,s)=>R.forEach((a,i)=>{const b=R[(i+1)%R.length],l=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4),n=nor(a,b);for(let k=0;k<l;k++){const p=f=>[a[0]+(b[0]-a[0])*f/l,a[1]+(b[1]-a[1])*f/l],u=p(k),w=p(k+1),U=gy(...u)+h,Y=gy(...w)+h,o=q=>[q[0]+n[0]*.45,q[1]+n[1]*.45];quad4([u[0],U-h-.4,u[1]],[w[0],Y-h-.4,w[1]],[u[0],U,u[1]],[w[0],Y,w[1]],s);const c=o(u),d=o(w);quad4([c[0],U-h-.4,c[1]],[d[0],Y-h-.4,d[1]],[c[0],U,c[1]],[d[0],Y,d[1]],s);quad4([u[0],U,u[1]],[w[0],Y,w[1]],[c[0],U,c[1]],[d[0],Y,d[1]],s)}});
{// the Armstrong Building: three red-roofed ranges round a yard, and the big square tower on Queen Victoria Road
const T_=68;range_([-666,-1348],[-679.3,-1273],16,70.8,76.2,42,T_,{stacks:[.14,.34,.66,.86],dormers:[[.22,-1],[.28,-1],[.4,-1],[.6,-1],[.72,-1],[.78,-1],[.2,1],[.8,1]]});range_([-675.5,-1342.4],[-663,-1340],9,70.8,75.9,42,T_);range_([-688,-1280],[-675,-1277.6],9,70.8,75.9,42,T_);
range_([-659.5,-1337],[-605.5,-1278.8],12.5,64.6,70.7,42,T_,{stacks:[.2,.45,.7],dormers:[.12,.26,.36,.52,.62,.78,.88].map(f=>[f,1]).concat([.3,.55,.8].map(f=>[f,-1]))});range_([-671.5,-1277.5],[-641.5,-1243],12.5,64.6,70.4,42,T_,{stacks:[.35,.7],dormers:[.2,.45,.75].map(f=>[f,1])});range_([-599.5,-1286],[-643.5,-1240.5],12.5,64.6,70.4,42,T_,{stacks:[.22,.8]});range_([-664,-1281.5],[-645,-1297.5],13.5,64.8,71,42,T_);
blk([[-668,-1312],[-661,-1310],[-653,-1302],[-661,-1295],[-672,-1298]],50,71.6,(a,b,y0,y1)=>wallq(a,b,y0,y1,42,.3,52),5,.4);blk([[-676,-1264.5],[-670,-1269.5],[-644.5,-1239],[-650,-1233.5]],50,60.3,(a,b,y0,y1)=>wallq(a,b,y0,y1,42,.6,53),5,.4);
{const R=sq(-674,-1310.3,5.6,5.6,.18);keep_(R,51,87.2,64);for(const[x,z]of R)turret(x,z,1.35,51,90.5,2,40,0);for(const[x,z]of R)taper(x,z,1.55,1.55,90.4,91.6,40,8)}
turret(-657.2,-1337.8,3.6,51,75.8,2,40,0);taper(-657.2,-1337.8,3.9,.3,76.3,80,5,8);
{const R=sq(-625.5,-1259.5,5,4.2,-.79);keep_(R,50,74.8,64);for(const[x,z]of R)turret(x,z,1,50,77.4,2,40,1.6)}for(const[x,z]of[[-604.5,-1273],[-594.5,-1280.5],[-611,-1266.5],[-637.5,-1238]])turret(x,z,.95,50,70.4,2,40,1.8);
// King Edward VII Building and the Architecture Building get their pitched fronts back
range_([-575,-1274.5],[-559.5,-1290],10,62.6,67.3,42,T_,{stacks:[.55],dormers:[[.3,-1],[.6,-1]]});range_([-560.5,-1289],[-582,-1314.5],10,65.2,68.6,42,T_,{roof:1,stacks:[.4,.8]});range_([-591,-1311],[-618.5,-1350.5],9,65.2,69,42,T_,{roof:1,stacks:[.3,.65],dormers:[[.2,1],[.5,1],[.8,1]]});range_([-591,-1311.5],[-581,-1320.5],8,65.2,68.6,42,T_,{roof:1})}
{// the Arches: a Tudor gate tower over King's Walk, with twin arches, an oriel and the king in a niche between them
const O=[-580.6,-1270.2],U=[.7,.714],W=[.714,-.7],hw=5.3,hd=4.9,g=Math.min(gy(-585,-1275),gy(-576,-1265))-.1,P=(v,u,y)=>[O[0]+W[0]*v+U[0]*u,g+y,O[1]+W[1]*v+U[1]*u],q=(a,b,c,d,s)=>quad4(a,b,c,d,s),top=17.6,A_=[-2.35,2.35],aw=1.75,sp=3,ap=5.2,n=8,arc=t=>{const x=Math.abs(t);return sp+(ap-sp)*Math.pow(1-Math.pow(x,1.9),.62)};
for(const s of[-1,1]){const u=s*hd,x=[-hw,A_[0]-aw,A_[0]+aw,A_[1]-aw,A_[1]+aw,hw];for(const[i,j]of[[0,1],[2,3],[4,5]])q(P(x[i],u,-1.5),P(x[j],u,-1.5),P(x[i],u,6.2),P(x[j],u,6.2),21);
for(const c of A_)for(let i=0;i<n;i++){const a=-1+2*i/n,b=a+2/n,p=P(c+a*aw,u,arc(a)),r=P(c+b*aw,u,arc(b));q(p,r,P(c+a*aw,u,6.2),P(c+b*aw,u,6.2),21);const p2=P(c+a*(aw+.3),u+s*.12,arc(a)+.32),r2=P(c+b*(aw+.3),u+s*.12,arc(b)+.32);q(P(c+a*aw,u+s*.12,arc(a)),P(c+b*aw,u+s*.12,arc(b)),p2,r2,40);if(s>0)q(p,r,P(c+a*aw,-hd,arc(a)),P(c+b*aw,-hd,arc(b)),24)}
if(s>0)for(const c of A_)for(const e of[-1,1])q(P(c+e*aw,-hd,-1.5),P(c+e*aw,hd,-1.5),P(c+e*aw,-hd,sp),P(c+e*aw,hd,sp),21);
q(P(-hw,u,6.2),P(hw,u,6.2),P(-hw,u,top),P(hw,u,top),2);for(const y of[6.2,11.4,16.1])q(P(-hw,u+s*.2,y),P(hw,u+s*.2,y),P(-hw,u+s*.2,y+.45),P(hw,u+s*.2,y+.45),40);
// oriel: three-sided stone bay, two storeys of glass
{const B=[[-2.6,0],[-1.5,1.15],[1.5,1.15],[2.6,0]];for(let i=0;i<3;i++){const a=B[i],b=B[i+1],f=(p,y)=>P(p[0],u+s*p[1],y),G=(y0,y1,k)=>{const l=f(a,y0),m=f(b,y0);k==48?seam([l[0],l[2]],[m[0],m[2]],g+y0,g+y1,48,.9,1.5):sheer([l[0],l[2]],[m[0],m[2]],g+y0,g+y1,k)};G(6.7,7.4,40);G(7.4,10.4,48);G(10.4,12,40);G(12,14.8,48);G(14.8,15.9,40)}q(f4(P,B[0],u,s,15.9),f4(P,B[3],u,s,15.9),f4(P,B[1],u,s,15.9),f4(P,B[2],u,s,15.9),5);q(f4(P,B[0],u,s,6.7),f4(P,B[3],u,s,6.7),f4(P,B[1],u,s,6.7),f4(P,B[2],u,s,6.7),40)}
{const m=5,L=P(-hw,u,top),R=P(hw,u,top),mid=P(0,u,top+1);for(const[a,b,ya,yb]of[[L,mid,0,.9],[mid,R,.9,0]]){for(let i=0;i<m;i++){const t0=i/m,t1=(i+1)/m,c=(t,y)=>[a[0]+(b[0]-a[0])*t,g+top+ya+(yb-ya)*t+y,a[2]+(b[2]-a[2])*t];q(c(t0,-.9-ya*0),c(t1,-.9),c(t0,.4),c(t1,.4),40);q(c(t0+.03,.4),c(t0+.13,.4),c(t0+.03,1.1),c(t0+.13,1.1),40)}}}
for(const c of[-1,1]){const p=P(c*hw,u,0);turret(p[0],p[2],.95,g-1.5,g+18.6,21,40,2.6)}
// the king
{const p=P(0,u+s*.35,0);box6(p[0],g+3.4,p[2],.8,.4,.8,40);taper(p[0],p[2],.42,.25,g+3.8,g+5.3,16,6);box6(p[0],g+5.3,p[2],.32,.4,.32,16)}}
for(const c of[-1,1]){const a=P(c*hw,-hd,0),b=P(c*hw,hd,0),m=nor([a[0],a[2]],[b[0],b[2]]),f=(m[0]*W[0]+m[1]*W[1])*c>0,A=[a[0],a[2]],B=[b[0],b[2]];wallq(f?A:B,f?B:A,g-1.5,g+top,42,.2,g);cren(A,B,g+top+.3)}lid([[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>{const p=P(i*hw,j*hd,0);return[p[0],p[2]]})],g+top-.4,5);
q(P(-hw,-hd,.12),P(hw,-hd,.12),P(-hw,hd,.12),P(hw,hd,.12),11)}
{// the Old Quadrangle: lawns with stone edges, beds, hedges and trees
const L1=[[-654,-1359],[-647,-1363],[-631,-1345],[-639,-1339]],L2=[[-629.5,-1326],[-619.5,-1336],[-577.5,-1290],[-588,-1284]],B1=[[-637,-1337],[-628.5,-1343],[-621.5,-1336.5],[-631,-1329]];rib([[-592,-1281],[-612,-1304],[-634,-1328],[-645,-1341],[-657,-1355]],3.4,33,.13);rib([[-572,-1288],[-592,-1311],[-617,-1338],[-628,-1349]],2.6,33,.13);rib([[-640,-1334],[-626,-1347]],2.6,33,.14);
drape(...L1,12,.3);drape(...L2,12,.3);drape(...B1,19,.35);for(const R of[L1,L2,B1])kerb(R,.55,40);
const bush=(x,z,r,s=19)=>{const g=new T.IcosahedronGeometry(1,0);g.scale(r,r*.8,r);g.translate(x,gy(x,z)+r*.55,z);put(g,s)};for(let i=0;i<16;i++){const f=(i+.5)/16,a=[-586.5+(-628+586.5)*f,-1282.5+(-1325+1282.5)*f];bush(a[0]+hash(i,1)*1.2,a[1]-hash(i,2)*1.2,.8+hash(i,3)*.5)}for(let i=0;i<9;i++)bush(-635+hash(i,5)*11,-1342+hash(i,6)*11,.7+hash(i,7)*.5,[19,1,19,32,19][i%5]);
for(const[x,z,h]of[[-595,-1303,7.5],[-586,-1293,6],[-603,-1312,8],[-612,-1322,6.5],[-640,-1352,8],[-648,-1356,7],[-624,-1330,6],[-573,-1282.5,7],[-600,-1262,6.5],[-606,-1256,6.5],[-611,-1250,6.5],[-558,-1270,7],[-552,-1263,7],[-541,-1252,6.5],[-532,-1243,6],[-551,-1277,8],[-545,-1284,9],[-521,-1301,9],[-515,-1304,8],[-506,-1296,8],[-498,-1310,9]])D.trees.push(x,z,gy(x,z),h);
crowd(-590,-1279,5,5);crowd(-612,-1306,9,6);crowd(-572,-1260,7,9)}
{// the union lawn stands five metres above the lane behind: a retaining wall, a bridge and King's Walk coming up the steps
const A=[-563,-1189],B=[-517.2,-1234.8],k=9,Y=[49.8,49.8,49.9,50.1,50.2,50.2,50.2,50.2,50.1,50.1],at=(i,d)=>[A[0]+(B[0]-A[0])*i/k-.707*d,A[1]+(B[1]-A[1])*i/k-.707*d];
for(let i=0;i<k;i++){const a=at(i,0),b=at(i+1,0);quad4([a[0],43.5,a[1]],[b[0],43.5,b[1]],[a[0],Y[i],a[1]],[b[0],Y[i+1],b[1]],21);const c=at(i,.5),d=at(i+1,.5);quad4([a[0],Y[i],a[1]],[b[0],Y[i+1],b[1]],[c[0],Y[i],c[1]],[d[0],Y[i+1],d[1]],40);for(let j=0;j<3;j++){const p=at(i,j*3.4),q=at(i+1,j*3.4),r=at(i,(j+1)*3.4),s=at(i+1,(j+1)*3.4),h=(P,y,f)=>Math.max(gy(...P)+.12,y*(1-f)+(gy(...P)+.12)*f);quad4([p[0],h(p,Y[i],j/3),p[1]],[q[0],h(q,Y[i+1],j/3),q[1]],[r[0],h(r,Y[i],(j+1)/3),r[1]],[s[0],h(s,Y[i+1],(j+1)/3),s[1]],33)}}
sheer(A,at(0,10),43.5,49.8,21);{const H=new Kit;for(let i=0;i<k;i++){if(i>=5)continue;const a=at(i,.25),b=at(i+1,.25);for(const h of[.6,1.1])H.beam(V(a[0],Y[i]+h,a[1]),V(b[0],Y[i+1]+h,b[1]),.09,.09);for(let j=0;j<4;j++){const x=a[0]+(b[0]-a[0])*j/4,z=a[1]+(b[1]-a[1])*j/4;H.beam(V(x,Y[i],z),V(x,Y[i]+1.1,z),.09,.09)}}for(const g of H.g)put(g,22)}
rib([[-583,-1163.5],[-560,-1186.5],[-535,-1211.5],[-505,-1239.5],[-481,-1261.5]],5.4,11,.16);
// the plaza carries straight on over the lane, which ducks into a tunnel; then steps from wall to wall and a sloping walk beside King's Gate
const Q=(t,d)=>[-526.64+.6607*t+.7507*d,-1212.05+.7507*t-.6607*d],wt=d=>-9.44-.066*d,Dk=50.26,dl=-5.9,dr=19.2,sr=4.4,qd=(a,b,y0,y1,s)=>quad4(v3(a,y0),v3(b,y0),v3(a,y1),v3(b,y1),s);
lid([[Q(wt(dl)-.7,dl),Q(.8,dl),Q(.8,7.7),Q(4.9,7.7),Q(.8,11.3),Q(0,dr),Q(wt(dr)-.7,dr)]],Dk,33);
for(const[d,s]of[[dl,-1],[dr,1]]){const a=wt(d),e=s<0?.8:0,z=d+s*.02;qd(Q(a,z),Q(e,z),43.5,Dk,21);qd(Q(a+1.1,z+s*.06),Q(e-1.5,z+s*.06),43.5,48.9,24);qd(Q(a,z+s*.1),Q(e,z+s*.1),48.9,Dk+.05,40);const H=new Kit,n=6;for(const h of[.6,1.1])H.beam(V(...v3(Q(a-.4,d),Dk+h)),V(...v3(Q(e,d),Dk+h)),.09,.09);for(let k=0;k<=n;k++){const p=Q(a-.4+(e-a+.4)*k/n,d);H.beam(V(p[0],Dk,p[1]),V(p[0],Dk+1.1,p[1]),.09,.09)}for(const g of H.g)put(g,22)}
{const m=(dl+sr)/2,hw=(sr-dl)/2,o={s:43,r:22,deep:4.5,rails:[-hw+.1,-1.8,1.8,hw-.1]},y1=48.8,y2=47.5;flight(Q(.8,m),Q(3.6,m),hw,10,Dk,y1,o);const L=[Q(3.6,dl),Q(5.3,dl),Q(5.3,sr),Q(3.6,sr)];lid([L],y1,33);qd(L[0],L[1],44.5,y1,21);flight(Q(5.3,m),Q(7.9,m),hw,9,y1,y2,o);
// King's Walk below the steps, falling gently to the street
const T_=[7.9,11,14,17,20,23.4,26,29,32,36,40],H_=[47.5,47.37,47.22,47.07,46.92,46.77,46.62,46.48,46.35,46.2,46],h=(p,y)=>Math.max(y,gy(...p)+.1);for(let i=0;i<T_.length-1;i++){const l=T_[i]>=23?-4.3:dl,e=T_[i]>=29?7.4:sr;for(const[a,b]of[[l,0],[0,e]]){const p=[Q(T_[i],a),Q(T_[i],b),Q(T_[i+1],a),Q(T_[i+1],b)];quad4(...p.map((q,k)=>v3(q,h(q,k<2?H_[i]:H_[i+1]))),33)}const p=Q(T_[i],l),q=Q(T_[i+1],l);qd(p,q,44.5,h(p,H_[i]),21)}
// the sloping walk: stone wall, coping and a glass balustrade
const R=t=>Math.max(Dk-(Dk-46.5)*Math.max(0,t-.8)/28.2,gy(...Q(t,6))+.1),N=9;for(let i=0;i<N;i++){const a=.8+28.2*i/N,b=.8+28.2*(i+1)/N,ya=R(a),yb=R(b),f=(d,k)=>[v3(Q(a,d),ya+k),v3(Q(b,d),yb+k)],[p,q]=f(sr,0),[r,s]=f(7.7,0),[p1,q1]=f(sr,.4),[p2,q2]=f(sr,1.45),[r1,s1]=f(sr+.35,.4);quad4(p,q,r,s,33);quad4(v3(Q(a,sr),44.5),v3(Q(b,sr),44.5),p1,q1,21);quad4(p1,q1,r1,s1,40);quad4(p1,q1,p2,q2,22);quad4(r1,s1,p,q,40)}
for(const[t,d]of[[3,-3.6],[5,1],[6.8,2.8],[12,-2],[14,1.5],[19,-1],[24,2],[28,0]]){const p=Q(t,d),y=t<3.6?Dk-(Dk-y1)*Math.ceil((t-.8)/.28)/10:t<5.3?y1:t<7.9?y1-(y1-y2)*Math.ceil((t-5.3)/.289)/9:h(p,47.9-.049*t);D.folk.push(p[0],y,p[1])}for(const[t,d]of[[-4,-2],[-3,3],[-6,9],[-2,13]]){const p=Q(t,d);D.folk.push(p[0],Dk,p[1])}}
drape([-546.5,-1214.5],[-524,-1237],[-525.2,-1240.4],[-541.4,-1232.3],33,.32);
crowd(-546,-1229,6,8);
// up to the union door, between stone balustrades
{const a=[-557.6,-1230.6],b=[-561.6,-1226.4],g=gy(...a);flight(a,b,3.4,7,g+.05,g+1.35,{s:40,r:21,side:40,rails:[]});const m=nor(a,b);for(const d of[-3.7,3.7]){const p=[a[0]+m[0]*d,a[1]+m[1]*d],q=[b[0]+m[0]*d,b[1]+m[1]*d];box6(p[0],g-.3,p[1],.9,1.9,.9,40);box6(q[0],g-.3,q[1],.9,2.9,.9,40);quad4([p[0],g,p[1]],[q[0],g,q[1]],[p[0],g+1.2,p[1]],[q[0],g+2.2,q[1]],40)}const c=[b[0]-.8,b[1]+.8];sheer([c[0]+m[0]*3.2,c[1]+m[1]*3.2],[c[0]-m[0]*3.2,c[1]-m[1]*3.2],g,g+5.4,40);const e=[c[0]+.12,c[1]-.12];seam([e[0]+m[0]*1.3,e[1]+m[1]*1.3],[e[0]-m[0]*1.3,e[1]-m[1]*1.3],g+1.3,g+4.4,48,1.3,3.1);sheer([e[0]+m[0]*1.3,e[1]+m[1]*1.3],[e[0]-m[0]*1.3,e[1]-m[1]*1.3],g+1.3,g+4,24)}
// union lawn
drape([-549,-1267],[-539,-1258],[-525,-1240],[-541,-1232],12,.3);kerb([[-549,-1267],[-539,-1258],[-525,-1240],[-541,-1232]],.5,40)}
{// Northern Stage: glass doors on to the lawn upstairs, and again on to the lane five metres below; the tumbling fence on the corner
const door=(a,b,f0,f1,y,h)=>{const n=nor(a,b),cx=-516,cz=-1262,s=n[0]*((a[0]+b[0])/2-cx)+n[1]*((a[1]+b[1])/2-cz)>0?1:-1,p=(f,d)=>[a[0]+(b[0]-a[0])*f+n[0]*s*d,a[1]+(b[1]-a[1])*f+n[1]*s*d];seam(p(f0,.15),p(f1,.15),y,y+h,48,1.8,h);sheer(p(f0+(f1-f0)*.38,.25),p(f0+(f1-f0)*.6,.25),y,y+2.6,24);const c=[p(f0-.02,0),p(f1+.02,0),p(f1+.02,2.6),p(f0-.02,2.6)];lid([c],y+h+.45,43);lid([c],y+h,4);for(let i=1;i<4;i++)sheer(c[i],c[(i+1)%4],y+h,y+h+.45,22);return p};
const W1=[-542.6,-1264.4],W2=[-527.6,-1248.1],E1=[-514.7,-1235.7],E2=[-495.4,-1254.1],p=door(W1,W2,.12,.95,gy(-537,-1254)+.1,3.3),r=door(E1,E2,.2,.8,gy(-502,-1241)+.15,3.3);
for(const[q,f,y]of[[p,.3,54.6],[p,.72,54.6],[r,.3,50.6],[r,.62,51.6]]){sheer(q(f-.06,.2),q(f+.06,.2),y-1.6,y+1.3,33);sheer(q(f-.035,.3),q(f+.035,.3),y-1.1,y+.8,24)}
crowd(-534,-1246,3,5);crowd(-503,-1242,3,5);const H=new Kit;for(let i=0;i<34;i++){const f=hash(i,11),x=-541+f*17,z=-1262+f*15,a=(hash(i,12)-.5)*3.4,b=(hash(i,13)-.5)*3.4;H.beam(V(x,56.2+hash(i,14)*1.2,z),V(x+a,59+hash(i,15)*2.4,z+b),.22,.16)}for(const g of H.g)put(g,14)}
{// Marjorie Robinson Library Rooms: steps and a switchback ramp up to the door on Sandyford Road
const y=47.5,L=[[-238.5,-1346.5],[-232.5,-1356.5],[-227,-1353.2],[-233,-1343.2]],u=[.857,.515],P=(p,d,e)=>[p[0]+u[0]*d+.515*e,p[1]+u[1]*d-.857*e];lid([L],y,33);L.forEach((a,i)=>sheer(a,L[(i+1)%4],44.5,y,2));
const a=P(L[2],0,-3),b=P(a,4.2,0);flight(a,b,2.6,9,y,gy(...b)+.1,{s:43,r:22,side:2,deep:3,rails:[-2.6,0,2.6]});
const slope=(p,q,y0,y1)=>{const n=nor(p,q),w=1.1,A=o_(p,n,-w),B=o_(p,n,w),C_=o_(q,n,-w),E=o_(q,n,w);quad4(v3(A,y0),v3(B,y0),v3(C_,y1),v3(E,y1),4);for(const[e,f]of[[A,C_],[B,E]]){quad4(v3(e,44.3),v3(f,44.3),v3(e,y0),v3(f,y1),2);const H=new Kit;for(const h of[.55,1.05])H.beam(V(e[0],y0+h,e[1]),V(f[0],y1+h,f[1]),.09,.09);for(let i=0;i<=5;i++){const x=e[0]+(f[0]-e[0])*i/5,z=e[1]+(f[1]-e[1])*i/5,Y=y0+(y1-y0)*i/5;H.beam(V(x,Y,z),V(x,Y+1.05,z),.08,.08)}for(const g of H.g)put(g,43)}},o_=(p,n,d)=>[p[0]+n[0]*d,p[1]+n[1]*d];
const s0=P(L[3],-3.6,.1),r1=P(s0,1.3,0),m=P(s0,1.3,-11);const t0=P(m,2.4,0),t1=P(r1,2.4,.5);slope(r1,m,y,y-.75);{const c=[P(m,-1.1,0),P(m,3.5,0),P(m,3.5,-2.4),P(m,-1.1,-2.4)];lid([c],y-.75,4);c.forEach((p,i)=>sheer(p,c[(i+1)%4],44.3,y-.75,2))}slope(t0,t1,y-.75,gy(...t1)+.12);
// the glazed porch
const G=[P(L[0],-.4,-2.6),P(L[0],-.4,-8.4),P(L[0],2.4,-7.6),P(L[0],2.4,-3.4)].map(p=>[p[0],p[1]]),K_=[[-238.3,-1348.5],[-234,-1355.6],[-231.4,-1353.3],[-235,-1347.3]];K_.forEach((p,i)=>{const q=K_[(i+1)%4];seam(p,q,y,y+2.9,48,1.2,2.9);sheer(p,q,y+2.9,y+3.8,22)});lid([K_],y+3.8,22);crowd(-226,-1346,2.5,4);D.folk.push(-230.5,y,-1349)}
{// ---------- fences: iron railings, railway palisades, court mesh and the lakeside rail ----------
const strip=(P,H,s,up=0)=>{let u=0;for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),y=gy(...a)+up,Y=gy(...b)+up;raw([a[0],y,a[1],b[0],Y,b[1],a[0],y+H,a[1],a[0],y+H,a[1],b[0],Y,b[1],b[0],Y+H,b[1]],s,[u,0,u+l,0,u,H,u,H,u+l,0,u+l,H],[0,H]);u+=l}};
for(const[k,...q]of D.fence){const P=[];for(let i=0;i<q.length;i+=2)P.push([q[i],q[i+1]]);
if(k==1)strip(P,2.5,70,-.1);else if(k==2)strip(P,3.4,71);else if(k==3)strip(P,1.15,72);
else{strip(P,1.55,69,.5);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],n=nor(a,b),y=gy(...a),Y=gy(...b),o=(p,d)=>[p[0]+n[0]*d,p[1]+n[1]*d];for(const d of[-.2,.2]){const A=o(a,d),B=o(b,d);quad4(v3(A,y-.8),v3(B,Y-.8),v3(A,y+.5),v3(B,Y+.5),46)}quad4(v3(o(a,-.26),y+.5),v3(o(b,-.26),Y+.5),v3(o(a,.26),y+.5),v3(o(b,.26),Y+.5),40)}}}
// paths, courts and gates of Leazes Park
for(const[w,...q]of D.path){const P=[];for(let i=0;i<q.length;i+=2)P.push([q[i],q[i+1]]);rib(P,w,13,.16)}
D.court.forEach((q,k)=>{const P=[0,2,4,6].map(i=>[q[i],q[i+1]]),at=(u,v)=>[0,1].map(i=>(P[0][i]*(1-u)+P[1][i]*u)*(1-v)+(P[3][i]*(1-u)+P[2][i]*u)*v);drape(...P,k?31:38,.2);const L=(a,b)=>{const n=nor(a,b),o=(p,d)=>[p[0]+n[0]*d,p[1]+n[1]*d],m=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/3);for(let i=0;i<m;i++){const p=t=>[a[0]+(b[0]-a[0])*t/m,a[1]+(b[1]-a[1])*t/m],[A,B,E,F]=[o(p(i),-.1),o(p(i),.1),o(p(i+1),-.1),o(p(i+1),.1)];quad4(v3(A,gy(...A)+.27),v3(B,gy(...B)+.27),v3(E,gy(...E)+.27),v3(F,gy(...F)+.27),33)}};
const nu=k?1:4,nv=k?1:2;for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const u0=(i+.14)/nu,u1=(i+.86)/nu,v0=(j+.1)/nv,v1=(j+.9)/nv,vm=(v0+v1)/2;L(at(u0,v0),at(u1,v0));L(at(u1,v0),at(u1,v1));L(at(u1,v1),at(u0,v1));L(at(u0,v1),at(u0,v0));if(!k)strip([at(u0,vm),at(u1,vm)],1,71,.2)}});
for(const[x,z,ux,uz]of D.gates){const y=gy(x,z),big=x>-1020&&x<-900,W=[-5.2,-2.6,2.6,5.2],p=(a,b=0)=>[x+ux*a-uz*b,z+uz*a+ux*b],H=new Kit;for(const a of W){const[X,Z]=p(a),h=gy(X,Z);box6(X,h-1,Z,1.15,1.6,1.15,46);box6(X,h+.6,Z,.95,2.3,.95,0);box6(X,h+2.9,Z,1.3,.35,1.3,40);if(big||Math.abs(a)<3){H.beam(V(X,h+3.2,Z),V(X,h+4.5,Z),.12,.12);taper(X,Z,.2,.32,h+4.5,h+5.1,32,6);taper(X,Z,.4,.05,h+5.1,h+5.55,24,6)}}
strip([p(-4.7),p(-3.1)],2.3,69,.1);strip([p(3.1),p(4.7)],2.3,69,.1);strip([p(-2.1),p(-1.7,-2)],2.4,69,.1);strip([p(2.1),p(1.7,-2)],2.4,69,.1);
if(big)for(const r of[0,.45])for(let i=0;i<8;i++){const q=t=>{const a=-2.6+5.2*t,P=p(a);return V(P[0],y+3.3+r+Math.sin(Math.PI*t)*1.4,P[1])};H.beam(q(i/8),q((i+1)/8),.1,.1);if(r)H.beam(q((i+.5)/8),q((i+.5)/8).add(V(0,-.45,0)),.07,.07)}for(const g of H.g)put(g,24)}
function strip2(a,b,y){raw([a[0],y,a[1],b[0],y,b[1],a[0],y+1,a[1],a[0],y+1,a[1],b[0],y,b[1],b[0],y+1,b[1]],69,[0,0,3.5,0,0,1.25,0,1.25,3.5,0,3.5,1.25],[0,1.25])}
{// the bandstand: eight white and green posts, balustrade, and a swept lead roof
const x=-1159,z=-1032,y=gy(x,z),r=4.6,P=a=>[x+Math.cos(a)*r,z+Math.sin(a)*r],A=i=>i*.7854+.39,K=new Kit;taper(x,z,5.2,5.2,y-1,y+.9,0,8);disc(x,z,5.2,y+.9,33,8);for(let i=0;i<8;i++){const a=P(A(i)),b=P(A(i+1));K.beam(V(a[0],y+.9,a[1]),V(a[0],y+4.3,a[1]),.2,.2);if(i!=2)strip2(a,b,y+.9);sheer(a,b,y+4,y+4.5,33)}for(const g of K.g)put(g,16);
const R=[[6,4.4],[4.4,5],[3,6],[1.9,7.4],[1,9],[.7,9.4]];for(let i=0;i<5;i++)taper(x,z,R[i][0],R[i+1][0],y+R[i][1],y+R[i+1][1],i==4?33:8,8);taper(x,z,.75,.75,y+9.4,y+10.4,16,8);taper(x,z,.95,.05,y+10.4,y+11.4,8,8);D.folk.push(x+1,y+.9,z,x-1.4,y+.9,z+1)}
crowd(-1010,-1262,9,6);crowd(-930,-1170,10,7);crowd(-1159,-1032,16,9);crowd(-1000,-1180,8,6)}
{// ---------- the Royal Victoria Infirmary ----------
const Rv=D.rvi,PX=(x,y)=>[-1130+x*.286667,-1414+y*.286667],T_=68;
// roads through the site with red brick footways
for(const[w,p]of Rv.roads)rib(p,w+4.5,68,.1);for(const[w,p]of Rv.roads)rib(p,w,11,.2);
const poly=(P,s,dy)=>{const cx=P.reduce((a,p)=>a+p[0],0)/P.length,cz=P.reduce((a,p)=>a+p[1],0)/P.length;P.forEach((a,i)=>{const b=P[(i+1)%P.length],n=5;for(let k=0;k<n;k++){const m=(p,t)=>{const x=cx+(p[0]-cx)*t,z=cz+(p[1]-cz)*t;return[x,gy(x,z)+dy,z]};const f=k/n,g=(k+1)/n,L=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6);for(let j=0;j<L;j++){const u=[a[0]+(b[0]-a[0])*j/L,a[1]+(b[1]-a[1])*j/L],v=[a[0]+(b[0]-a[0])*(j+1)/L,a[1]+(b[1]-a[1])*(j+1)/L];quad4(m(u,f),m(v,f),m(u,g),m(v,g),s)}}})};
// car parks: rows of bays
for(const P of Rv.parks){poly(P,11,.16);kerb(P,.35,43);const[a,b,c,d]=P,at=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],L=Math.hypot(d[0]-a[0],d[1]-a[1]),n=Math.max(2,Math.floor(L/16));for(let i=0;i<n;i++)for(const s of[0,1]){const t=(i+.5)/n+(s?.02:-.02)*36/L,u=at(a,d,t),v=at(b,c,t),A=at(u,v,.07),B=at(u,v,.93),y=Math.max(gy(...A),gy(...B),gy(...at(A,B,.5)))+.22;lot(A,B,y,s?1:-1,0,.82)}for(const[x,z]of[at(a,b,.5),at(b,c,.5),at(c,d,.5),at(d,a,.5),a,c])D.trees.push(x,z,gy(x,z),6+hash(x,z)*4)}
{// 1906: the original Infirmary, brick and stone under a steep slate roof
const A=[-886.8,-1215.2],B=[-838.2,-1198],l=Math.hypot(B[0]-A[0],B[1]-A[1]),d=[(B[0]-A[0])/l,(B[1]-A[1])/l],n=[-d[1],d[0]],p=(t,o)=>[A[0]+d[0]*l*t+n[0]*o,A[1]+d[1]*l*t+n[1]*o];
range_(A,B,13,69.6,76.6,42,14,{dormers:[.09,.17,.33,.41,.59,.67,.83,.91].map(f=>[f,1]).concat([.2,.4,.6,.8].map(f=>[f,-1]))});range_(p(.06,-4),[-865.5,-1260],11,66.6,72.4,42,14,{stacks:[.3,.7],dormers:[[.3,1],[.5,1],[.7,1],[.3,-1],[.6,-1]]});
for(const t of[.13,.25,.37,.63,.75,.87]){const q=p(t,1.4);box6(q[0],72,q[1],1.7,8,1.2,2);box6(q[0],80,q[1],2,.5,1.5,40);for(const k of[-.4,.4])box6(q[0]+k,80.5,q[1],.35,.8,.35,58)}
for(const[t,w,h]of[[.5,5.2,72.6],[.05,4,71],[.95,4,71],[.29,2.6,70.4],[.71,2.6,70.4]]){const R=[p(t-w/l,6),p(t+w/l,6),p(t+w/l,8),p(t-w/l,8)],g=gy(...p(t,9));for(const[a,b]of[[R[3],R[2]],[R[0],R[3]],[R[2],R[1]]])wallq(a,b,g-1.5,h,0,.3+t,g);lid([R],h,40);const G=[p(t-w/l,8.1),p(t+w/l,8.1)],m=p(t,8.1),k=p(t,2);raw([...v3(G[0],h),...v3(G[1],h),...v3(m,h+w*.75)],0);for(const q of G)quad4(v3(q,h),v3(p(t+(q==G[0]?-1:1)*w/l,2),h),v3(m,h+w*.75),v3(k,h+w*.75),14);for(const y of[g+4.6,h-3.6]){sheer(p(t-w/l,8.2),p(t+w/l,8.2),y,y+.4,40)}}
for(const y of[63.6,69.2]){sheer(p(0,6.75),p(1,6.75),y,y+.45,40)}
{const g=gy(...p(.5,9)),D_=t=>p(.5+t/l,8.3);sheer(D_(-2.3),D_(2.3),g,g+4.4,40);sheer(p(.5-1.4/l,8.4),p(.5+1.4/l,8.4),g,g+3.4,24);flight(p(.5,11),p(.5,8.6),2.6,4,g-.2,g+.5,{s:40,r:21,side:40,rails:[]})}
{const q=p(.5,0);box6(q[0],74.5,q[1],4,3.6,4,20);taper(q[0],q[1],1.9,1.9,78.1,82.2,24,8);for(let i=0;i<8;i++){const a=i*.7854+.39;box6(q[0]+Math.cos(a)*2,78.1,q[1]+Math.sin(a)*2,.4,4.2,.4,20)}taper(q[0],q[1],2.6,2.6,82.2,82.7,20,8);taper(q[0],q[1],2.2,1.8,82.7,84,38,8);taper(q[0],q[1],1.8,.5,84,85.4,38,8);taper(q[0],q[1],.16,.05,85.4,88,24,5)}
// the west pavilion in buff stone with a dark mansard, and the modern block at the back
{const q=p(-.02,1),R=sq(q[0],q[1],5.4,6.4,.34);R.forEach((a,i)=>wallq(R[(i+1)%4],a,56,68.8,0,.7,59));R.forEach((a,i)=>wallq(a,R[(i+1)%4],56,68.8,0,.7,59));const I=sq(q[0],q[1],4,5,.34);R.forEach((a,i)=>{const b=R[(i+1)%4];quad4(v3(a,68.8),v3(b,68.8),v3(I[i],73.6),v3(I[(i+1)%4],73.6),22)});lid([I],73.6,5)}
blk(Rv.crb,50,76.1,(a,b,y0,y1)=>wallq(a,b,y0,y1,50,.4,53.4),8,.6)}
// the garden and Queen Victoria
poly(Rv.garden,12,.3);kerb(Rv.garden,.6,40);{const x=-876,z=-1169,y=gy(x,z);disc(x,z,5.5,y+.45,33,14);rib([[-876,-1169],[-868,-1190]],3,33,.36);rib([[-876,-1169],[-881,-1159.5]],3,33,.36);for(const[w,h,o]of[[4.4,.5,.4],[3.4,.6,.9],[1.9,3.4,1.5],[2.3,.35,4.9]])box6(x,y+o,z,w,h,w,o<1.5?40:0);taper(x,z,.95,.45,y+5.2,y+7.4,33,8);taper(x,z,.5,.4,y+7.4,y+8.1,33,7);taper(x,z,.33,.2,y+8.1,y+8.8,33,7);crowd(x,z+3,8,5);for(const[a,b,h]of[[-890,-1181,8],[-858,-1177,6],[-850,-1157,7],[-843,-1138,8],[-864,-1149,6],[-870,-1184,5]])D.trees.push(a,b,gy(a,b),h);for(let i=0;i<12;i++){const a=i/12*6.283,g=new T.IcosahedronGeometry(1,0);g.scale(1,.8,1);g.translate(x+Math.cos(a)*7,y+.9,z+Math.sin(a)*7);put(g,i%3?19:31)}}
lot([-884,-1192],[-846,-1178.5],59.15,1,0,.85);
{// the children's hospital: a drum in green copper shingles, white boxes breaking through it, and a glass entrance beside it
const x=-757,z=-1298,r=29.6,y0=53,y1=77,n=40,P=(i,q=r)=>[x+Math.cos(i/n*6.2832)*q,z+Math.sin(i/n*6.2832)*q];for(let i=0;i<n;i++){const a=P(i),b=P(i+1);sheer(a,b,y0,59,43);sheer(a,b,59,y1,38);if(i%3==1){const u=P(i+.2,r+.12),v=P(i+.8,r+.12);for(let k=0;k<4;k++){const y=60.4+k*4.1;sheer(u,v,y,y+2.7,24);sheer(u,v,y+2.7,y+3.3,[32,61,31,32,8][(i+k*2)%5])}}const c=P(i,r+.06),e=P(i+2.4,r+.06);const K=[0,1,2].map(k=>P(i+k*.8,r+.1));for(let k=0;k<3;k++){const u=P(i+k*.8,r+.1),v=P(i+(k+1)*.8,r+.1),Y=59+(y1-59)*k/3,Z=59+(y1-59)*(k+1)/3;quad4(v3(u,Y),v3(v,Z),v3(u,Y+.16),v3(v,Z+.16),23)}}disc(x,z,r,y1,8,n);for(let i=0;i<n;i++)sheer(P(i),P(i+1),y1,y1+.7,33);
box6(x-4,y1,z-3,16,2.6,12,43);box6(x+12,y1,z+6,9,2,8,8);
for(const[a,b,h]of[[7,12,71],[-3,1.5,70]]){const O=P(a,r+4),Q=P(b,r+4),I=P(a,r-4),J=P(b,r-4);for(const[u,v]of[[O,Q],[I,O],[Q,J]])wallq(u,v,53,h,50,.6,55);lid([[O,Q,J,I]],h,8)}
const a=[-813,-1317.5],b=[-785.5,-1308.5];seam(a,b,54.8,76,48,1.6,3.4);for(let k=1;k<14;k++){const m=nor(a,b),o=q=>[q[0]+m[0]*.5*(m[1]>0?1:-1),q[1]+m[1]*.5*(m[1]>0?1:-1)];sheer(o(a),o(b),59+k*1.2,59.25+k*1.2,43)}lid([[a,b,[-787.5,-1320],[-811,-1326]]],76,8);lid([[[-815,-1318],[-784,-1308],[-787,-1299],[-818,-1309]]],59.4,43);for(const q of[[-816,-1310],[-806,-1306],[-797,-1303.4],[-788,-1300.4]])box6(q[0],54,q[1],.5,5.4,.5,33);box6(-790,64,-1304,5.4,5,.5,61);crowd(-802,-1298,9,14)}
{// the multi-storey: eight open decks in pale concrete, solar panels on top
const M_=Rv.mscp,cx=-918,cz=-1261,inn=M_.map(q=>[cx+(q[0]-cx)*.965,cz+(q[1]-cz)*.965]),y0=57;M_.forEach((a,i)=>{const b=M_[(i+1)%M_.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);sheer(inn[i],inn[(i+1)%M_.length],y0,80,22);for(let k=0;k<8;k++){const y=61+k*2.75;sheer(a,b,y,y+1.25,4)}sheer(a,b,55,58.6,43);const m=Math.max(1,Math.round(L/6));for(let j=0;j<=m;j++){const x=a[0]+(b[0]-a[0])*j/m,z=a[1]+(b[1]-a[1])*j/m;box6(x,56,z,.7,25.5,.7,4)}});lid([M_],80.3,11);
for(const[x,z,w]of[[-917,-1223.5,8],[-893,-1288,7]]){const R=sq(x,z,w/2,w/2,.34);R.forEach((a,i)=>sheer(a,R[(i+1)%4],56,85,4));lid([R],85,43)}
for(let i=0;i<5;i++)for(let j=0;j<2;j++){const x=-921+i*6.4+j*-6,z=-1290+i*2.2+j*17,R=sq(x,z,2.7,7.6,.34);const v=(q,y)=>[q[0],y,q[1]];quad4(v(R[0],83),v(R[1],83.9),v(R[3],83),v(R[2],83.9),22);for(let k=1;k<6;k++){const f=k/6,a=[R[0][0]+(R[3][0]-R[0][0])*f,R[0][1]+(R[3][1]-R[0][1])*f],b=[R[1][0]+(R[2][0]-R[1][0])*f,R[1][1]+(R[2][1]-R[1][1])*f];quad4([a[0],83.06,a[1]],[b[0],83.96,b[1]],[a[0],83.06,a[1]+.16],[b[0],83.96,b[1]+.16],61)}box6(x,80.3,z,.4,3,.4,43)}
lot([-940,-1246],[-908,-1235],80.45,1,0,.7);lot([-935,-1234],[-914,-1227],80.45,-1,0,.7)}
{// 2026: the Urgent Treatment Centre, two storeys beside A and E
const R=[[-921,-1326],[-916,-1330.5],[-887,-1319.5],[-889.5,-1303],[-921,-1313.5]];R.forEach((a,i)=>{const b=R[(i+1)%5];sheer(a,b,55,60,43);seam(a,b,60,64,48,1.5,3.6);sheer(a,b,64,68.4,i%2?65:33);sheer(a,b,68.4,69.1,61)});lid([R],68.8,22);box6(-906,68.8,-1317,9,1.8,5,43);
for(const[x,z,a]of[[-945,-1337,.35],[-951,-1339,.35],[-957,-1341.2,.35],[-928,-1331,.35],[-1022,-1371,.3],[-1014,-1368,.3]]){const y=gy(x,z)+.15,R=sq(x,z,1.05,2.9,a),I=sq(x,z,1.07,2.95,a);R.forEach((p,i)=>{const q=R[(i+1)%4];sheer(p,q,y+.4,y+2.7,32);sheer(I[i],I[(i+1)%4],y+1.1,y+1.6,i%2?16:33)});lid([R],y+2.7,33);box6(x,y+2.7,z,1.2,.25,.4,61);box6(x,y,z,1.7,.45,4.6,24)}
// link bridges over the service road
for(const[a,b,y]of[[[-880,-1323],[-872.5,-1286],70],[[-826.5,-1304],[-835.5,-1270],62.4]]){const n=nor(a,b),o=(p,d)=>[p[0]+n[0]*d,p[1]+n[1]*d];for(const d of[-1.6,1.6])seam(o(a,d),o(b,d),y,y+3,48,1.5,3);lid([[o(a,-1.7),o(a,1.7),o(b,1.7),o(b,-1.7)]],y+3,43);lid([[o(a,-1.7),o(a,1.7),o(b,1.7),o(b,-1.7)]],y,43)}}
{// the Richardson Road site, cleared for a wing that has not been built: hoardings, cabins and contractors' vans
const P=Rv.site;poly(P,14,.12);P.forEach((a,i)=>{const b=P[(i+1)%P.length],m=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.6),q=t=>[a[0]+(b[0]-a[0])*t/m,a[1]+(b[1]-a[1])*t/m];for(let k=0;k<m;k++){if(i==P.length-1&&k>m*.4&&k<m*.6)continue;const u=q(k),v=q(k+1),g=Math.min(gy(...u),gy(...v));sheer(u,v,g-.4,Math.max(gy(...u),gy(...v))+2.3,k%6==5?33:61)}});
const cab=(x,z,w,n,s,a=.35)=>{for(let k=0;k<n;k++){const R=sq(x,z,w/2,1.4,a),y=gy(x,z)+k*2.75;R.forEach((p,i)=>{const q=R[(i+1)%4];sheer(p,q,y-.2,y+2.65,s);if(i%2==0){const f=t=>[p[0]+(q[0]-p[0])*t+(i?-1:1)*.04*0,p[1]+(q[1]-p[1])*t],nn=nor(p,q),c=[x,z],sg=(nn[0]*(p[0]-c[0])+nn[1]*(p[1]-c[1]))>0?.06:-.06,e=t=>{const h=f(t);return[h[0]+nn[0]*sg,h[1]+nn[1]*sg]};for(const t of[.12,.42,.72])sheer(e(t),e(t+.16),y+1,y+1.9,24)}});lid([R],y+2.65,43)}};
cab(-1036,-1332,9,2,33);cab(-1026,-1328.5,9,2,33);cab(-1016,-1325,9,1,8);cab(-1033,-1327,9,1,61);cab(-974,-1326,12,2,33);cab(-961,-1321.4,12,2,33);cab(-985,-1290,8,1,8,-.8);cab(-991,-1297,8,1,33,-.8);
lot([-1012,-1312],[-978,-1300],gy(-995,-1306)+.6,1,0,.6);lot([-1006,-1300],[-984,-1292],gy(-995,-1296)+.6,1,0,.6);for(const[x,z,r]of[[-960,-1306,4],[-966,-1302,3],[-1000,-1326,3.4]])taper(x,z,r,.4,gy(x,z)-.4,gy(x,z)+r*.6,10,9);crowd(-1005,-1318,10,5)}
{// the lodge at the main gate, and brick piers wherever a drive passes the railings
const x=-801.5,z=-1107,y=gy(x,z),a=-.3,R=sq(x,z,5,4.4,a),E=sq(x,z,5.8,5.2,a);R.forEach((p,i)=>{const q=R[(i+1)%4];wallq(p,q,y-1,y+4.4,40,.2,y);sheer(E[i],E[(i+1)%4],y+4.4,y+5,40)});E.forEach((p,i)=>raw([...v3(p,y+5),...v3(E[(i+1)%4],y+5),x,y+8.2,z],7));lid([E],y+4.4,40);box6(x,y+6,z,1.9,5.6,1.6,2);box6(x,y+11.6,z,2.3,.5,2,40);for(const k of[-.5,.5])box6(x+k,y+12.1,z,.4,1.1,.4,58);
for(const[X,Z]of D.rgate){const g=gy(X,Z);box6(X,g-.8,Z,1.3,4,1.3,2);box6(X,g+3.2,Z,1.8,.5,1.8,40)}}
// trees down Queen Victoria Road and round the drives
for(const[px,py]of[[1330,590],[1300,680],[1275,745],[1245,830],[1215,915],[1195,985],[1060,620],[1050,700],[1045,780],[1035,860],[1140,1000],[1080,1040],[985,1035],[930,985],[770,820],[720,760],[1420,360],[1410,430],[1380,500]]){const[x,z]=PX(px,py);D.trees.push(x,z,gy(x,z),7+hash(x,z)*5)}
crowd(-818,-1238,14,10);crowd(-775,-1258,10,8);crowd(-862,-1187,9,6)}
{// ---------- the Hancock Museum: raised on a stone terrace, with broad steps up to the doors and Lord Armstrong at the foot of the lawn ----------
const O=[-452,-1368],u=[.985,-.172],n=[.172,.985],P=(a,b)=>[O[0]+u[0]*a+n[0]*b,O[1]+u[1]*a+n[1]*b],F=54.2,EV=64.6,wall=(a,b,y0,y1,s)=>sheer(P(...a),P(...b),y0,y1,s),win=(a,b,y0,y1,x)=>{const[p,q]=[P(...a),P(...b)],f=(t,d)=>{const m=nor(p,q);return[p[0]+(q[0]-p[0])*t+m[0]*d,p[1]+(q[1]-p[1])*t+m[1]*d]};return[p,q,f]};
rib([[-458,-1353.4],[-447,-1354],[-435.5,-1355.6],[-424,-1368],[-418,-1396.7]],5,11,.2);
// the body of the museum, and the solar roof behind the parapet
const B=[[-20,0],[-20,-48],[20,-41],[20,0]].map(q=>P(...q));for(const i of[0,1,2])wallq(B[i],B[i+1],50,EV,0,.31+i,F);lid([B],EV-.2,8);for(const i of[0,1,2])sheer(B[i],B[i+1],EV,EV+1.5,0);
{const y=EV,q=(a,b,h)=>v3(P(a,b),y+h);for(const[a0,a1]of[[-15,0],[1,16]]){quad4(q(a0,-6,0),q(a1,-6,0),q(a0,-13,4.6),q(a1,-13,4.6),65);quad4(q(a0,-13,4.6),q(a1,-13,4.6),q(a0,-34,4.6),q(a1,-34,4.6),65);for(const a of[a0,a1])raw([...q(a,-6,0),...q(a,-13,4.6),...q(a,-13,0)],65),quad4(q(a,-13,0),q(a,-34,0),q(a,-13,4.6),q(a,-34,4.6),65);quad4(q(a0+1,-8,1.5),q(a1-1,-8,1.5),q(a0+1,-12,4.15),q(a1-1,-12,4.15),22)}}
// front: recessed centre between two projecting pavilions
const W=11.5,D_=5.2;wall([-W,0],[W,0],F,EV+1.4,0);for(const s of[-1,1]){const a=[s*W,0],b=[s*W,D_],c=[s*20,D_],d=[s*20,0];for(const[p,q]of[[a,b],[b,c],[c,d]]){wall(p,q,F-2,EV+1.4,0);wall(p,q,F-2,F+1.3,40);wall(p,q,EV-.7,EV+.1,40)}
const o=D_+.12,m=s*(W+20)/2;wall([m-1.1,o],[m+1.1,o],F+6.2,F+9.4,22);wall([m-1.1,o],[m+1.1,o],F+1.8,F+4.8,22);for(const k of[-2.4,2.4]){const p=P(m+k,D_+.3);box6(p[0],F+1.3,p[1],1.1,8.6,.9,40)}{const p=P(m,D_-1.8),R=sq(p[0],p[1],2.7,1.8,-.173);R.forEach((e,i)=>sheer(e,R[(i+1)%4],EV+1.4,EV+3,0));lid([R],EV+3,40)}lid([[a,b,c,d].map(q=>P(...q))],EV+1.4,8);wall([m-.75,D_+.5],[m+.75,D_+.5],F+1.4,F+5.6,s<0?31:32)}
lid([[P(-W,0),P(W,0),P(W,-1.4),P(-W,-1.4)]],EV+1.4,40);wall([-W,.35],[W,.35],EV-.7,EV+.1,40);wall([-6.5,.4],[6.5,.4],EV+.1,EV+2.7,0);lid([[P(-6.5,.4),P(6.5,.4),P(6.5,-1.2),P(-6.5,-1.2)]],EV+2.7,40);wall([-5.6,.5],[5.6,.5],EV+1,EV+1.9,40);
for(let i=0;i<18;i++)if(i%6!=5)wall([-5.1+i*.58,.58],[-4.75+i*.58,.58],EV+1.15,EV+1.75,24);
for(let i=0;i<5;i++){const x=(i-2)*4.1;wall([x-.95,.1],[x+.95,.1],F,F+3.5,i%4?14:22);if(i%4)for(const k of[-.45,.45])wall([x+k-.3,.16],[x+k+.3,.16],F+.9,F+2.9,32);wall([x-.95,.1],[x+.95,.1],F+5.3,F+8.3,22);for(const k of[0])wall([x-.06,.17],[x+.06,.17],F+5.3,F+8.3,33)}
for(let i=0;i<6;i++){const p=P((i-2.5)*4.1,.75);box6(p[0],F,p[1],1.15,9.6,1.1,0);box6(p[0],F+9.6,p[1],1.4,.4,1.35,40);box6(p[0],F,p[1],1.4,.5,1.35,40)}
{const p=P(0,-.5),K=new Kit;K.beam(V(p[0],EV+2.6,p[1]),V(p[0],EV+12,p[1]),.16,.16);for(const g of K.g)put(g,33);quad4([p[0],EV+9.6,p[1]],[p[0]+2.8,EV+9.4,p[1]+.6],[p[0],EV+11.4,p[1]],[p[0]+2.8,EV+11.2,p[1]+.6],33);quad4([p[0],EV+10.2,p[1]+.03],[p[0]+2.8,EV+10,p[1]+.66],[p[0],EV+10.8,p[1]+.03],[p[0]+2.8,EV+10.6,p[1]+.66],62)}
// the terrace, its walls and the great steps
const TW=22,TN=11,S=6.6;for(const s of[-1,1]){lid([[P(s*S,0),P(s*TW,0),P(s*TW,TN),P(s*S,TN)]],F,33);for(const[a,b]of[[[s*S,TN],[s*TW,TN]],[[s*TW,TN],[s*TW,-6]],[[s*S,3.5],[s*S,TN]]]){wall(a,b,47,F,21);const A=P(...a),E=P(...b),m=nor(A,E),L=Math.hypot(E[0]-A[0],E[1]-A[1]);for(const d of[-.25,.25])sheer([A[0]+m[0]*d,A[1]+m[1]*d],[E[0]+m[0]*d,E[1]+m[1]*d],F-.1,F+.95,40);lid([[[A[0]-m[0]*.4,A[1]-m[1]*.4],[A[0]+m[0]*.4,A[1]+m[1]*.4],[E[0]+m[0]*.4,E[1]+m[1]*.4],[E[0]-m[0]*.4,E[1]-m[1]*.4]]],F+.98,40)}
for(const[a,b]of[[S,TN],[TW,TN],[(S+TW)/2,TN]]){const p=P(s*a,b);box6(p[0],F-3.6,p[1],1.5,5,1.5,40);box6(p[0],F+1.4,p[1],1.8,.35,1.8,0);if(a==S){taper(p[0],p[1],.14,.1,F+1.7,F+4.3,24,6);taper(p[0],p[1],.22,.42,F+4.3,F+5.1,32,6);taper(p[0],p[1],.5,.05,F+5.1,F+5.6,24,6)}}lid([[P(s*TW,0),P(s*TW,-6),P(s*20,-6),P(s*20,0)]],F,33)}
lid([[P(-S,0),P(S,0),P(S,3.5),P(-S,3.5)]],F,33);{const b=P(0,TN+.6);flight(P(0,3.5),b,S,16,F,gy(...b)+.15,{every:8,deep:4,s:40,r:21,side:40,rails:[-2.2,2.2]})}
// lawn, path and a second flight down to Barras Bridge
{const L=[[-471,-1347.5],[-452,-1347.2],[-456,-1322],[-444,-1303]],R=[[-448.5,-1347],[-427,-1349.5],[-425,-1318],[-437,-1303]];for(const[x,z,h]of[[-463,-1341,9],[-458,-1332,8],[-452.5,-1321.5,9],[-447.6,-1313.4,7],[-428,-1343,9],[-427,-1333,8],[-427.5,-1322,9],[-430,-1311,7],[-425,-1376,8],[-421,-1386,9]])D.trees.push(x,z,gy(x,z),h);for(let i=0;i<16;i++){const p=P((i<8?-1:1)*(8+(i%8)*1.8),TN+1.2),g=new T.IcosahedronGeometry(1,0),r=.8+hash(i,3)*.5;g.scale(r,r*.8,r);g.translate(p[0],gy(...p)+r*.5,p[1]);put(g,i%5?19:32)}}
{// Lord Armstrong, 1906: bronze on a tall pedestal, with a curved wall of bronze reliefs behind
const x=-433,z=-1300,y=D.gnr.low,a=.02,q=(i,j)=>[x+Math.cos(a)*i+Math.sin(a)*j,z-Math.sin(a)*i+Math.cos(a)*j],bx=(i,j,w,d,y0,h,s)=>{const c=q(i,j),R=sq(c[0],c[1],w/2,d/2,-a);R.forEach((e,k)=>sheer(e,R[(k+1)%4],y+y0,y+y0+h,s));lid([R],y+y0+h,s)};
bx(0,1.6,21,9,-1.2,1.35,40);bx(0,.8,20,7,-1.2,1.55,40);bx(0,0,19,5,-1.2,1.75,40);for(const s of[-1,1]){bx(s*4.7,.55,5.2,1,.5,.5,21);bx(s*4.7,.55,5.5,1.2,1,.16,40)}bx(0,-.6,17,1.1,.3,2.5,21);bx(0,-.6,17.4,1.5,2.8,.35,40);for(const i of[-8.3,8.3]){bx(i,-.4,1.8,1.8,.3,3.1,40);bx(i,-.4,2.2,2.2,3.4,.35,0)}for(const s of[-1,1])sheer(q(s*2.4,.02),q(s*6.9,.02),y+.8,y+2.5,20);
bx(0,0,3.4,3.4,.3,.9,40);bx(0,0,2.5,2.5,1.2,4.2,0);bx(0,0,3,3,5.4,.45,40);bx(0,0,1.9,1.7,5.85,.3,24);const c=q(0,0),K=new Kit,f=(i,j,h)=>V(...((t)=>[t[0],y+h,t[1]])(q(i,j)));for(const s of[-.26,.26])K.beam(f(s,.02,6.15),f(s*.7,0,7.7),.34,.4);K.beam(f(-.5,.1,8.9),f(-.62,.35,7.5),.26,.28);K.beam(f(.5,.1,8.9),f(.6,.15,7.5),.26,.28);for(const g of K.g)put(g,20);taper(c[0],c[1],.62,.44,y+7.2,y+8.9,20,7);taper(c[0],c[1],.44,.2,y+8.9,y+9.25,20,7);taper(c[0],c[1],.23,.27,y+9.2,y+9.75,20,7);bx(-.75,.25,.6,.9,6.15,1.3,20);crowd(x+4,z+9,5,5,y+.1)}
{// the black rhinoceros
const x=-420.5,z=-1358.5,y=gy(x,z);box6(x,y,z,4,.3,1.9,40);box6(x,y+1.1,z,2.5,1.25,1.15,24);for(const i of[-.9,.9])for(const j of[-.38,.38])box6(x+i,y+.3,z+j,.38,.9,.36,24);box6(x-1.65,y+1,z,1,.8,.75,24);taper(x-2.05,z,.17,.02,y+1.75,y+2.6,24,5);taper(x-1.6,z,.12,.02,y+1.8,y+2.2,24,5)}
{const p=P(0,16),e=P(0,3);crowd(...p,7,7);crowd(e[0],e[1],4,5,F)}}
{// ---------- Bewick Court, 1970: nineteen storeys on a concrete deck, with John Dobson Street running underneath ----------
const K4=[[-284.5,-840.5],[-264.5,-846.7],[-258.2,-826.2],[-278.2,-820]],cx=-271.35,cz=-833.35,Y=48.2,Z=103.3,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],out=(p,q,d)=>{const n=nor(p,q),s=n[0]*((p[0]+q[0])/2-cx)+n[1]*((p[1]+q[1])/2-cz)>0?d:-d;return r=>[r[0]+n[0]*s,r[1]+n[1]*s]};
// the deck and the little piazza south of it
const DK=[[-286,-841.5],[-263.3,-848.5],[-256.6,-826.6],[-250.8,-824.4],[-246,-806],[-268.5,-799.2],[-274,-812.5],[-277,-819.2]];lid([DK],Y,33);lid([DK],Y-1.1,24);DK.forEach((a,i)=>{const b=DK[(i+1)%DK.length],o=out(a,b,.05);sheer(a,b,Y-1.6,Y+.05,4);if(i!=3)sheer(a,b,Y,Y+1.05,4)});
const road=[[-272.3,-847.5],[-271.4,-838.3],[-270.5,-829.5],[-269,-820.3],[-267.4,-813.5],[-265.4,-805.5]];for(const p of road)for(const s of[-6.3,6.3]){const q=[p[0]+s*.985,p[1]+s*.15];box6(q[0],gy(...q)-.5,q[1],.9,Y-1.4-gy(...q)+.5,1.3,4)}for(let i=0;i<road.length;i++){const p=road[i];box6(p[0],Y-2,p[1],14,.8,1,4)}
{const S=[[-264.4,-845],[-261.3,-846],[-256.8,-828],[-261.7,-826.5]];S.forEach((a,i)=>{const b=S[(i+1)%4];seam(a,b,41,46.6,48,2,3.2)})}
// the tower
{const I=K4.map(p=>[cx+(p[0]-cx)*.8,cz+(p[1]-cz)*.8]);I.forEach((a,i)=>seam(a,I[(i+1)%4],Y,Y+2.8,48,1.8,2.8));for(const p of K4){const q=[cx+(p[0]-cx)*.9,cz+(p[1]-cz)*.9];box6(q[0],Y,q[1],1.2,2.8,1.2,4)}}
const y0=Y+2.8,H=(Z-y0)/19,C8=[];K4.forEach((p,i)=>{C8.push(mix(p,K4[(i+3)%4],.09),mix(p,K4[(i+1)%4],.09))});lid([C8],y0,4);C8.forEach((a,i)=>{const b=C8[(i+1)%8];sheer(a,b,y0,Z,i%2?3:8)});
K4.forEach((p,i)=>{const q=K4[(i+1)%4],a=mix(p,q,.09),b=mix(p,q,.91),o=out(a,b,.12),e=out(a,b,.2);for(const[f,g]of[[.2,.27],[.46,.54],[.73,.8]])sheer(o(mix(a,b,f)),o(mix(a,b,g)),y0,Z+.8,43);for(let k=0;k<19;k++){const y=y0+k*H;for(const[f,g]of[[.05,.15],[.29,.36],[.38,.45],[.55,.62],[.64,.71],[.85,.95]])sheer(e(mix(a,b,f)),e(mix(a,b,g)),y+.95,y+2.25,22);for(const f of[.21,.47,.74])sheer(e(mix(a,b,f)),e(mix(a,b,f+.05)),y+1.1,y+2.1,24)}for(const k of[4,8,12,16,19])sheer(o(a),o(b),y0+k*H-.12,y0+k*H+.12,8)});
lid([C8],Z,43);C8.forEach((a,i)=>sheer(a,C8[(i+1)%8],Z,Z+1,8));{const R=sq(cx,cz,4.6,3.6,-.3);R.forEach((a,i)=>sheer(a,R[(i+1)%4],Z,Z+4.2,43));lid([R],Z+4.2,5);const K=new Kit;for(let i=0;i<9;i++){const a=i*.7,x=cx+Math.cos(a)*8,z=cz+Math.sin(a)*8;K.beam(V(x,Z,z),V(x,Z+3+hash(i,2)*2.4,z),.16,.16)}for(const g of K.g)put(g,24)}
for(const[x,z]of[[-263,-806],[-254,-811],[-257,-819]]){box6(x,Y,z,2.4,.8,2.4,4);D.trees.push(x,z,Y+.6,4.6)}for(const[x,z]of[[-264,-815],[-262,-814.4],[-259,-809],[-255,-814],[-267,-808],[-266.4,-806.6],[-251.5,-812]])D.folk.push(x,Y,z);flight([-248.6,-815.5],[-239.6,-818],1.7,16,Y,gy(-239.6,-818)+.1,{s:4,r:43,side:4,deep:1.2})}
{// ---------- Northumberland Street: one front per shop, over the surveyed blocks ----------
const FONT={J:'00111000100001000010000101001001100',Y:'10001100010101000100001000010000100',V:'10001100011000110001100010101000100',A:'01110100011000111111100011000110001',B:'11110100011000111110100011000111110',C:'01111100001000010000100001000001111',D:'11110100011000110001100011000111110',E:'11111100001000011110100001000011111',F:'11111100001000011110100001000010000',H:'10001100011000111111100011000110001',I:'11111001000010000100001000010011111',K:'10001100101010011000101001001010001',L:'10000100001000010000100001000011111',M:'10001110111010110101100011000110001',N:'10001110011010110011100011000110001',O:'01110100011000110001100011000101110',P:'11110100011000111110100001000010000',Q:'01110100011000110001101011001001101',R:'11110100011000111110101001001010001',S:'01111100001000001110000010000111110',T:'11111001000010000100001000010000100',U:'10001100011000110001100011000101110',W:'10001100011000110101101011101110001','&':'01100100101010001000101011001001101'};
// plain block capitals along a wall, read left to right from the street
const words=(f,t0,y,h,s,str,L)=>{const px=h/7;let x=t0;for(const ch of str){if(ch==' '){x+=px*3.5;continue}const g=FONT[ch];for(let r=0;r<7;r++){let k=0;while(k<5){if(g[r*5+k]=='1'){let e=k;while(e<5&&g[r*5+e]=='1')e++;sheer(f(x+k*px),f(x+e*px),y+(6-r)*px,y+(7-r)*px,s);k=e}else k++}}x+=px*6}return x-t0};
const width=(str,h)=>[...str].reduce((a,c)=>a+(c==' '?3.5:6),0)*h/7;
// one front: a and b run left to right as seen from the street
const front=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-d[1],d[0]],P=(x,o=0)=>[a[0]+d[0]*x+n[0]*o,a[1]+d[1]*x+n[1]*o];return{L,P,g:Math.min(gy(...P(0,1)),gy(...P(L,1))),at:o=>x=>P(x,o),q:(x0,x1,o,y0,y1,s)=>sheer(P(x0,o),P(x1,o),y0,y1,s),
box:(x0,x1,o0,o1,y0,y1,s,top=s)=>{const R=[P(x0,o0),P(x1,o0),P(x1,o1),P(x0,o1)];sheer(R[3],R[2],y0,y1,s);sheer(R[0],R[3],y0,y1,s);sheer(R[1],R[2],y0,y1,s);lid([R],y1,top);lid([R],y0,s)}}};
const near=f=>{const b=band;band='N';f();band=b};
const shopf=(F,x0,x1,o,col,opt={})=>{const g=F.g,w=x1-x0,fh=opt.h??3.5,m=Math.max(2,Math.round(w/1.9)),r=(k)=>hash(F.P(x0)[0]+k*3.1,F.P(x0)[1]-k*1.7);F.q(x0,x1,o+.05,g-.6,g+.45,opt.riser??24);F.q(x0+.15,x1-.15,o+.05,g+.45,g+fh,23);
near(()=>{for(let i=0;i<=m;i++){const x=x0+w*i/m;F.q(Math.max(x0,x-.07),Math.min(x1,x+.07),o+.12,g+.3,g+fh,opt.frame??24)}const D_=opt.door??Math.floor(m*(.3+r(9)*.4)),dx=x0+w*D_/m;F.q(dx+.1,dx+w/m-.1,o+.1,g,g+2.6,24);F.q(dx+.25,dx+w/m-.25,o+.14,g+.2,g+2.3,29);
for(let i=0;i<m;i++){if(i==D_)continue;const x=x0+w*(i+.5)/m,k=[31,32,33,61,16,58,33,31][Math.floor(r(i)*8)],h=1+r(i+20)*.7;F.q(x-.26,x+.26,o+.09,g+.55,g+.55+h,k);if(r(i+40)<.6)F.q(x-.13,x+.13,o+.1,g+.6+h,g+.95+h,39);if(r(i+60)<.35)F.q(x-.6,x+.6,o+.11,g+2.55,g+3.1,r(i)<.5?31:33)}});
F.box(x0,x1,o,o+.3,g+fh,g+fh+(opt.fh??1),col);const ty=g+fh+.22*(opt.fh??1),th=(opt.fh??1)*.56,ink=opt.ink??(col==33||col==32||col==8?24:33);near(()=>{if(opt.text){let h=th,W_=width(opt.text,h);if(W_>w*.92){h*=w*.92/W_;W_=w*.92}words(F.at(o+.34),(x0+x1-W_)/2,ty+(th-h)/2,h,ink,opt.text)}else{let x=x0+w*(.18+r(70)*.12),e=x0+w*.8;for(let i=0;x<e;i++){const u=.18+r(80+i)*.32;F.q(x,Math.min(e,x+u),o+.34,ty,ty+th*(r(90+i)<.3?1:.75),ink);x+=u+.14}}
if(opt.hang!==0){const x=x1-.7;F.box(x-.06,x+.06,o+.3,o+1.15,g+fh+1.4,g+fh+2.05,opt.hang??col)}});
if(opt.awn){const k=Math.max(2,Math.round(w/1.1));for(let i=0;i<k;i++){const u=x0+w*i/k,v=x0+w*(i+1)/k,s=i%2&&opt.awn2!=null?opt.awn2:opt.awn;quad4(v3(F.P(u,o+.3),g+fh+.1),v3(F.P(v,o+.3),g+fh+.1),v3(F.P(u,o+1.8),g+fh-.85),v3(F.P(v,o+1.8),g+fh-.85),s);F.q(u,v,o+1.8,g+fh-1.15,g+fh-.85,s)}}};
const sash=(F,x,y,w,h,o,fr=33,gl=22)=>{F.q(x-w/2-.16,x+w/2+.16,o+.03,y-.16,y+h+.18,fr);F.q(x-w/2,x+w/2,o+.07,y,y+h,gl);near(()=>{F.q(x-w/2,x+w/2,o+.1,y+h/2-.05,y+h/2+.05,fr);if(w>1)F.q(x-.05,x+.05,o+.1,y,y+h,fr);F.q(x-w/2-.25,x+w/2+.25,o+.16,y-.32,y-.14,40)})};
const arch=(F,x,y,w,h,o,s)=>{F.q(x-w/2,x+w/2,o,y,y+h,s);const n=6,p=t=>[x+Math.cos(t)*w/2,y+h+Math.sin(t)*w/2];for(let i=0;i<n;i++){const u=p(Math.PI*i/n),v=p(Math.PI*(i+1)/n);raw([...v3(F.P(u[0],o),u[1]),...v3(F.P(v[0],o),v[1]),...v3(F.P(x,o),y+h)],s)}};
// an ordinary building: shop below, storeys above; k picks the look
const unit=(a,b,h,wall,col,opt={})=>{const F=front(a,b),L=F.L,g=F.g,o=.35,y0=g+4.7,y1=g+h,D_=opt.deep??8,s=wall;F.box(0,L,-D_,o,g-1,y1,s,opt.roof??5);shopf(F,.12,L-.12,o,col,opt);const n=Math.max(1,Math.round((h-5)/3.4)),fl=(h-5)/n,c=Math.max(1,Math.round(L/(opt.pitch??2.6)));
for(let r=0;r<n;r++){const y=y0+.3+r*fl;if(opt.kind=='glass'){for(let i=0;i<c;i++)F.q(L*i/c+.12,L*(i+1)/c-.12,o+.06,y+.1,y+fl-.5,48)}else if(opt.kind=='wide'){for(let i=0;i<c;i++){const u=L*i/c+.35,v=L*(i+1)/c-.35;F.q(u,v,o+.06,y+.4,y+fl-.9,22);near(()=>F.q((u+v)/2-.05,(u+v)/2+.05,o+.1,y+.4,y+fl-.9,33))}}else for(let i=0;i<c;i++){const x=L*(i+.5)/c;sash(F,x,y+.55,opt.w??1.15,Math.min(2.1,fl-1.3)*(r==n-1&&n>2?.8:1),o,opt.fr??33);if(opt.kind=='vic'&&r==0)near(()=>{F.box(x-.85,x+.85,o,o+.3,y+2.85,y+3.05,40)})}
if(opt.kind=='vic'&&r)F.box(0,L,o,o+.18,y-.25,y-.05,40)}
if(opt.kind!='glass'&&opt.kind!='wide'){F.box(-.1,L+.1,o-.3,o+.45,y1-.35,y1+.1,opt.corn??40);F.box(0,L,o-.35,o,y1,y1+.9,s)}else F.box(0,L,o-.35,o,y1,y1+.7,s);
if(opt.gable){const m=L/2,w=Math.min(L*.36,3.2);raw([...v3(F.P(m-w,o),y1+.9),...v3(F.P(m+w,o),y1+.9),...v3(F.P(m,o),y1+.9+w*1.1)],s);sash(F,m,y1+1.1,1,1.2,o);F.box(m-w-.2,m+w+.2,o-.4,o+.3,y1+.7,y1+.95,40)}
if(opt.chim)for(const x of[.6,L-.6]){const p=F.P(x,-4);box6(p[0],y1,p[1],1.1,3,1.1,2);box6(p[0],y1+3,p[1],1.4,.3,1.4,40)}return F};
const row=(a,b,list)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),T_=list.reduce((s,u)=>s+u[0],0);let t=0;for(const[w,h,wall,col,opt]of list){const p=f=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];unit(p(t/T_),p((t+w)/T_),h,wall,col,opt);t+=w}};
// west side, seen from the street, runs south to north
row([-455.3,-927.4],[-468.8,-1009.5],[[8,11,44,58,{kind:'st'}],[7.5,14.5,42,24,{kind:'vic',gable:1,chim:1}],[8,12.5,33,16,{kind:'st',awn:16,awn2:33}],[7,14,0,31,{kind:'vic',gable:1}],[8,11.5,44,31,{kind:'st'}],[6.5,13.8,2,22,{kind:'vic',chim:1}],[8.5,12,8,61,{kind:'wide',pitch:4}],[7.5,14.6,0,32,{kind:'vic',gable:1,chim:1}],[7,12.4,33,24,{kind:'st',awn:31,awn2:33}],[8,13.6,42,16,{kind:'vic',chim:1}],[7,12,44,33,{kind:'st'}]]);
row([-423.6,-824.5],[-433.4,-852.6],[[8.2,12.5,8,3,{kind:'wide',pitch:4,ink:31}],[9.5,13,0,61,{kind:'wide',pitch:4.5,ink:32}],[6.4,11.8,33,38,{kind:'st',chim:1}],[6.4,16,0,22,{kind:'vic',gable:1,chim:1}]]);
row([-416.6,-803.9],[-421.2,-817.6],[[7,15.2,33,24,{kind:'vic',gable:1}],[7,14.4,0,61,{kind:'vic',chim:1}]]);
// east side, seen from the street, runs north to south
row([-458.9,-1042.5],[-451.6,-1024.5],[[9,13,2,31,{kind:'vic',chim:1}],[9.5,14,0,33,{kind:'vic',gable:1}]]);
row([-443.8,-1005],[-436.6,-975.5],[[7,12.6,33,31,{kind:'st',chim:1}],[8,14,42,22,{kind:'vic',gable:1}],[7,12,44,24,{kind:'st',awn:32}],[8,13.6,0,31,{kind:'vic',chim:1}]]);
row([-424.6,-891.2],[-421.8,-881.4],[[10,17,33,16,{kind:'glass',pitch:3.3,ink:32,h:3.8}]]);
row([-421.9,-880.2],[-418.9,-868.6],[[6,16,8,22,{kind:'glass',pitch:2.9}],[6,15.4,33,31,{kind:'wide',pitch:3}]]);
row([-415.6,-858.6],[-404.8,-824.2],[[9,14.5,0,24,{kind:'vic',gable:1,chim:1}],[9,15.6,8,33,{kind:'glass',pitch:3}],[9,13.6,33,38,{kind:'st',awn:38,awn2:33}],[9,14.8,0,61,{kind:'vic',chim:1}]]);
row([-385.4,-777],[-377.8,-756.8],[[7,15.5,0,31,{kind:'vic',gable:1,chim:1}],[7.6,17,42,32,{kind:'vic',gable:1,chim:1}],[7,15.8,0,16,{kind:'vic',awn:16,awn2:33}]]);
row([-374.4,-754.2],[-366.4,-742.2],[[7,14.6,42,31,{kind:'vic',chim:1}],[7,15.6,0,22,{kind:'vic',gable:1}]]);
{// The Pearl, 1970s: a concrete tower of deep-set windows on a long two-storey base, shops along both streets
const B=[[-367.4,-731.6],[-359.1,-710.2],[-287,-740.7],[-295.4,-760.5]],T_=[[-366.2,-727.2],[-361.3,-714.9],[-328.2,-727.9],[-333.1,-740.2]],Y=52.2,U=54.1,Z=70.4,C=8;
const bays=(F,x0,x1,y,h,pitch,fr)=>{const n=Math.max(1,Math.round((x1-x0)/pitch)),w=(x1-x0)/n;for(let i=0;i<n;i++)F.q(x0+w*i+w*fr,x0+w*(i+1)-w*fr,.06,y,y+h,22);near(()=>{for(let i=0;i<=n;i++){const x=x0+w*i;F.box(Math.max(x0,x-w*fr*.75),Math.min(x1,x+w*fr*.75),0,.4,y-.35,y+h+.25,C)}})};
for(let i=0;i<4;i++){const F=front(B[i],B[(i+1)%4]),L=F.L;F.q(0,L,0,36,Y,C);for(const y of[45.2,48.6,Y-.75])F.box(-.3,L+.3,0,.55,y,y+.5,43);
if(i==1){bays(F,.6,34.5,46,2.2,2.5,.2);bays(F,.6,34.5,49.3,1.8,2.5,.2);bays(F,38.5,L-.6,46,2.2,2.5,.2);bays(F,38.5,L-.6,49.3,1.8,2.5,.2);F.q(35,38,.62,41.5,Y,48)}else for(const[y,h]of[[46,2.2],[49.3,1.8]])bays(F,.6,L-.6,y,h,2.5,.2);
if(i<3){const n=[2,7,2][i],cs=[24,31,33,22,61,24,32];for(let j=0;j<n;j++)shopf(F,L*j/n+.2,L*(j+1)/n-.2,.1,cs[(j*3+i*2)%7],{h:2.6,fh:.8,hang:0});F.box(0,L,.1,1.5,44.7,45,43)}}
lid([B],Y,5);{const S_=T_.map(p=>[p[0]+(-347.2-p[0])*.05,p[1]+(-727.5-p[1])*.05]);S_.forEach((a,i)=>sheer(a,S_[(i+1)%4],Y,U,24))}
lid([T_],U,C);for(let i=0;i<4;i++){const F=front(T_[i],T_[(i+1)%4]),L=F.L;F.q(0,L,0,U,Z,C);for(let r=0;r<6;r++)bays(F,.5,L-.5,U+1.25+r*2.22,1.45,2.2,.19);F.box(-.1,L+.1,0,.42,Z-1.95,Z,C);if(i<2){const s='THE PEARL',h=1.25,w=width(s,h);words(F.at(.48),i?1.2:(L-w)/2,Z-1.62,h,24,s)}}
lid([T_],Z,5);{const P=T_.map(p=>[p[0]+(-344-p[0])*.45,p[1]+(-729.5-p[1])*.45]);P.forEach((a,i)=>sheer(a,P[(i+1)%4],Z,Z+4,43));lid([P],Z+4,5)}}
{// 1970s slab with black window slots, and shops below
const F=front([-399.2,-813.4],[-388.9,-784.7]),g=F.g,L=F.L;F.box(0,L,-6,.35,g-1,g+15,8,5);const c=Math.round(L/2.5);for(let i=0;i<c;i++){const x=L*(i+.5)/c;F.q(x-.45,x+.45,.42,g+5.2,g+14,24);F.box(x+.75,x+1.05,.35,.75,g+5,g+14.6,43)}F.box(0,L,.35,1.9,g+4.5,g+4.9,43);shopf(F,.2,L*.33,.35,31,{hang:0});shopf(F,L*.34,L*.68,.35,61,{});shopf(F,L*.69,L-.2,.35,24,{ink:33})}
{// Primark: a dark glass box behind bronze-brown fins
const F=front([-441.2,-952.6],[-425.6,-892.4]),g=F.g,L=F.L;F.box(0,L,-6,.3,g-1,g+17.8,43,5);F.q(0,L,.36,g+4.9,g+17,22);const c=Math.round(L/1.25);for(let i=0;i<c;i++){const x=L*(i+.5)/c,h=hash(i,31);F.box(x-.13,x+.13,.36,.85,g+5+(h<.3?3.4:0),g+17-(h>.7?3.2:0),[20,14,31][Math.floor(hash(i,32)*2.6)])}for(const y of[8.9,12.9,17])F.q(0,L,.4,g+y,g+y+.35,24);F.box(0,L,.3,2.2,g+4.3,g+4.8,24);shopf(F,.3,L*.68,.3,24,{text:'PRIMARK',ink:33,h:3.3,hang:0,door:9});shopf(F,L*.7,L-.3,.3,33,{ink:31,h:3.3})
// the side on Northumberland Road
}
{// Marks and Spencer: grey chipped slabs, dark slots, a green living wall and a long black canopy
const go=(a,b,wall)=>{const F=front(a,b),g=F.g,L=F.L,T_=18.4;F.box(0,L,-6,.35,g-1,g+T_,3,5);const c=Math.round(L/3);for(let i=0;i<c;i++){const x=L*i/c,e=L*(i+1)/c;F.q(e-.95,e,.42,g+5.4,g+T_-.2,24);for(let k=0;k<4;k++)F.q(e-.8,e-.15,.46,g+6+k*3.1,g+7.7+k*3.1,k%2?22:43);if(wall(i,c))F.box(x,e-.95,.35,.75,g+5.4,g+T_-.1,hash(i,41)<.5?19:16);else near(()=>{for(let k=1;k<4;k++)F.q(x,e-.95,.4,g+5.4+k*3.2,g+5.46+k*3.2,43)})}
F.box(0,L,.35,2.6,g+4.2,g+5.1,24);F.q(0,L,.4,g-.5,g+4.2,48);const m=Math.round(L/6);for(let i=0;i<=m;i++){const x=Math.min(L-.5,Math.max(.5,L*i/m));F.box(x-.45,x+.45,.35,1.3,g-.6,g+4.2,24)}near(()=>{for(let i=0;i<m*2;i++){const x=L*(i+.5)/m/2;F.q(x-.3,x+.3,.46,g+.5,g+2.1,[33,31,61,16,33][i%5]);F.q(x-.14,x+.14,.47,g+2.15,g+2.5,39)}});return F};
const F=go([-445,-884.4],[-454.9,-925.4],(i,c)=>i<2||i==5||i==6||i==10),h=1.05,W_=width('MARKS & SPENCER',h);words(F.at(2.64),(F.L-W_)/2,F.g+4.32,h*.62,33,'MARKS & SPENCER');words(F.at(.8),.2,F.g+14.6,1.5,33,'M&S');const S=go([-479,-874.8],[-445,-884.4],(i,c)=>i>c-3);words(S.at(2.64),S.L-11,S.g+4.34,.62,33,'MARKS & SPENCER')}
{// Eldon Square: pale stone frames, a tall glass bay, and the way in under a flying canopy
const F=front([-433.6,-853.2],[-438.2,-866.8]),g=F.g,L=F.L;F.box(0,L,-6,.35,g-1,g+15.4,39,5);F.q(.8,L-1.8,.42,g+4.4,g+14.4,48);for(let i=1;i<6;i++)F.box(.8+(L-2.6)*i/6-.06,.8+(L-2.6)*i/6+.06,.42,.8,g+4.4,g+14.4,33);shopf(F,.6,L-1.6,.35,22,{hang:0});F.box(L-1.5,L,.35,1.3,g-.5,g+16.4,39);F.box(.2,.9,.35,2,g+7.5,g+15.5,58);
const E=front([-438.2,-866.8],[-447,-878.2]),e=E.g,M=E.L;E.box(0,M,-9,-3,e-1,e+13.5,39,8);E.q(.6,M-.6,-2.9,e,e+11.6,48);for(let i=0;i<=8;i++)E.box(.6+(M-1.2)*i/8-.07,.6+(M-1.2)*i/8+.07,-2.9,-2.6,e,e+11.6,33);for(const y of[4,7.8])E.box(.6,M-.6,-2.9,-2.4,e+y,e+y+.3,33);for(let i=0;i<4;i++)E.q(M/2-3+i*1.5+.08,M/2-3+(i+1)*1.5-.08,-2.55,e+.05,e+2.8,24);
E.box(0,1.5,-3,1.2,e-.6,e+14,39);E.box(M-1.7,M,-3,1.2,e-.6,e+16.2,39);E.box(-1.4,M+.6,-3,3.4,e+14,e+14.6,43);for(let i=0;i<6;i++)E.box(M*i/6+.6,M*i/6+.85,-3,3.4,e+13.6,e+14,33);E.box(1.5,M-1.7,-2.5,.6,e+4.1,e+6.1,31);const h=1.05,W_=width('ELDON SQUARE',h);words(E.at(.64),1.5+(M-3.2-W_)/2,e+4.55,h,33,'ELDON SQUARE');E.box(M-.95,M-.65,1.2,2.5,e+6,e+13,58);
const p=E.P(M/2,4);for(let i=0;i<9;i++)D.folk.push(p[0]+(hash(i,51)-.5)*8,gy(...p),p[1]+(hash(i,52)-.5)*8)}
{// Fenwick: Portland stone, giant columns, a mansard full of round-headed dormers, green lettering
const go=(a,b,full)=>{const F=front(a,b),g=F.g,L=F.L,e=full?7:0;F.box(0,L,-5,.35,g-1,g+15.6,3,5);
F.q(0,L,.4,g-.5,g+4.3,48);const m=Math.round(L/3.6);for(let i=0;i<=m;i++)F.box(Math.max(0,L*i/m-.16),Math.min(L,L*i/m+.16),.35,.62,g-.5,g+4.3,20);near(()=>{for(let i=0;i<m;i++)for(const k of[.25,.5,.75]){const x=L*(i+k)/m,r=hash(i*3+k*8,61);F.q(x-.3,x+.3,.46,g+.6,g+1.7+r*.6,[31,16,32,33,61,58][Math.floor(r*6)]);F.q(x-.13,x+.13,.47,g+1.8+r*.6,g+2.15+r*.6,39)}});
F.box(0,L,.35,1.5,g+4.3,g+5.5,33);F.box(0,L,.35,.8,g+5.5,g+5.9,40);
const c=Math.round((L-2*e)/3.5),X=i=>e+(L-2*e)*i/c;for(let i=0;i<c;i++){const x=(X(i)+X(i+1))/2;F.q(x-1,x+1,.42,g+6.5,g+9.4,22);F.q(x-1,x+1,.44,g+9.4,g+9.9,43);F.q(x-1,x+1,.42,g+9.9,g+12.2,22);near(()=>{for(const k of[-.35,.35])F.q(x+k-.06,x+k+.06,.46,g+6.5,g+12.2,33)})}
for(let i=0;i<=c;i++){const p=F.P(X(i),.95);taper(p[0],p[1],.52,.44,g+6.3,g+12.6,33,8);box6(p[0],g+5.9,p[1],1.2,.4,1.2,40);box6(p[0],g+12.6,p[1],1.2,.45,1.2,40)}
if(full)for(const[x0,x1]of[[0,e-.6],[L-e+.6,L]]){F.box(x0,x1,.35,1.15,g+5.9,g+16.4,33);const x=(x0+x1)/2;for(const y of[6.9,10.2]){F.box(x-1.25,x+1.25,1.15,1.4,g+y-.3,g+y+2.7,40);F.q(x-.9,x+.9,1.45,g+y,g+y+2.3,22)}near(()=>{for(let k=1;k<9;k++)F.q(x0,x1,1.19,g+5.9+k*1.15,g+5.96+k*1.15,43)})}
F.box(-.1,L+.1,.35,1.7,g+13.05,g+13.5,40);F.box(0,L,.35,1.3,g+13.5,g+14.6,33);F.box(-.1,L+.1,.35,2,g+14.6,g+15,40);
// mansard and dormers
const y=g+15,z=y+5;quad4(v3(F.P(e,.4),y),v3(F.P(L-e,.4),y),v3(F.P(e,-1.8),z),v3(F.P(L-e,-1.8),z),22);lid([[F.P(e,-1.8),F.P(L-e,-1.8),F.P(L-e,-9),F.P(e,-9)]],z,5);for(const x of[e,L-e])quad4(v3(F.P(x,.4),y-1),v3(F.P(x,-9),y-1),v3(F.P(x,-1.8),z),v3(F.P(x,-9),z),22);for(let i=0;i<c;i++){const x=(X(i)+X(i+1))/2;arch(F,x,y+.4,2.5,1.7,.5,33);arch(F,x,y+.5,1.8,1.6,.56,22);const u=F.P(x-1.25,.45),v=F.P(x+1.25,.45),U_=F.P(x-1.25,-2),V_=F.P(x+1.25,-2);sheer(u,U_,y+.4,y+2.1,22);sheer(v,V_,y+.4,y+2.1,22);quad4(v3(u,y+2.1),v3(U_,y+2.1),v3(F.P(x,.45),y+3.4),v3(F.P(x,-2),y+3.4),22);quad4(v3(v,y+2.1),v3(V_,y+2.1),v3(F.P(x,.45),y+3.4),v3(F.P(x,-2),y+3.4),22)}
if(full)for(const[x0,x1]of[[0,e-.6],[L-e+.6,L]]){F.box(x0,x1,-5,1.1,g+16.4,g+18.6,33,5);F.box(x0-.2,x1+.2,-5,1.5,g+18.6,g+19,40)}
near(()=>{const K=new Kit;for(let i=0;i<=c;i++){const p=F.P(X(i),-1.8);K.beam(V(p[0],z,p[1]),V(p[0],z+1.2,p[1]),.08,.08)}const p=F.P(e,-1.8),q=F.P(L-e,-1.8);K.beam(V(p[0],z+1,p[1]),V(q[0],z+1,q[1]),.08,.08);for(const g_ of K.g)put(g_,24)});return[F,z]};
const[F,z]=go([-400.9,-759.4],[-415.6,-803.6],1),h=2.3,W_=width('FENWICK',h);words(F.at(-1.6),(F.L-W_)/2,z+.7,h,16,'FENWICK');for(const x of[1.6,F.L-1.6-width('FENWICK',.72)])words(F.at(1.54),x,F.g+4.55,.72,16,'FENWICK');words(F.at(1.54),(F.L-width('FENWICK',.8))/2,F.g+4.52,.8,16,'FENWICK');F.box(F.L-.6,F.L-.3,1.1,2.6,F.g+7,F.g+14.5,33);
const[S]=go([-421.5,-751.6],[-400.9,-759.4],0);words(S.at(1.54),S.L-7,S.g+4.55,.72,16,'FENWICK')}
{// Monument Mall: arched bays on Northumberland Street and Blackett Street, gabled stone fronts, then the round corner and its glass dome
const bays=(a,b,h=15.4)=>{const F=front(a,b),g=F.g,L=F.L;F.box(0,L,-5,.35,g-1,g+h,39,5);const c=Math.max(1,Math.round(L/4.3));for(let i=0;i<c;i++){const x=L*(i+.5)/c,w=Math.min(2.6,L/c-1.1);F.q(x-w/2,x+w/2,.42,g+5.3,g+7.6,22);arch(F,x,g+8.4,w,1.9,.42,22);F.q(x-w/2,x+w/2,.42,g+12.6,g+14.2,29);near(()=>{F.q(x-.06,x+.06,.46,g+5.3,g+11.4,43);F.q(x-w/2,x+w/2,.46,g+9.2,g+9.3,43)});for(const s of[-1,1])F.box(Math.max(0,x+s*(L/c/2)-.3),Math.min(L,x+s*(L/c/2)+.3),.35,.75,g+4.7,g+h-1.2,39)}F.box(-.1,L+.1,.35,1,g+11.9,g+12.2,40);F.box(-.1,L+.1,.35,1.1,g+h-1.2,g+h-.7,40);return F};
let F=bays([-389.4,-721.2],[-397.4,-740.6]);shopf(F,.3,F.L*.42,.35,24,{hang:0});shopf(F,F.L*.44,F.L-.3,.35,31,{ink:33,hang:31});for(const x of[F.L*.48,F.L*.86])F.box(x-.6,x+.6,.8,1,F.g+5.4,F.g+11.4,31);
F=front([-397.4,-740.6],[-401.2,-750]);unit([-397.4,-740.6],[-401.2,-750],13.6,3,33,{kind:'wide',pitch:3.4,ink:61});
F=bays([-419.6,-698.3],[-393.4,-706.4]);shopf(F,.3,F.L*.32,.35,22,{});shopf(F,F.L*.34,F.L*.66,.35,33,{awn:22});shopf(F,F.L*.68,F.L-.3,.35,16,{});
{const c=[-391.2,-713.6],n=8,g=gy(-387,-712);for(const[r,y0,y1,s]of[[3.4,g-1,g+17.2,39],[3.8,g+4,g+4.8,40],[3.9,g+15.4,g+16,40],[3.8,g+17.2,g+17.7,40]])taper(c[0],c[1],r,r,y0,y1,s,n);disc(c[0],c[1],3.5,g+17.7,5,n);const G=(r,i)=>[c[0]+Math.cos(i*.7854)*r,c[1]+Math.sin(i*.7854)*r];for(let i=0;i<n;i++){const a=G(3.46,i+.18),b=G(3.46,i+.82);for(const[u,v]of[[.3,3.6],[5.4,8],[8.8,11.6],[12.4,14.6]])sheer(a,b,g+u,g+v,u<1?23:22)}}
row([-456.6,-683.6],[-420.8,-697],[[8,16.5,0,24,{kind:'vic',gable:1,w:1.3}],[7.5,18,0,33,{kind:'vic',gable:1,chim:1}],[7.5,16.8,0,16,{kind:'vic',awn:16,awn2:33}],[7.5,18.6,0,31,{kind:'vic',gable:1}],[7.5,16.4,0,22,{kind:'vic',gable:1,chim:1}]]);
// the round corner facing the Monument
const C_=[-463.4,-693.4],R_=10.6,g=gy(-466,-683),N=22;
const Q_=(i,r)=>{const t=.98+i/N*3.5;return[C_[0]+Math.cos(t)*r,C_[1]+Math.sin(t)*r]};for(let i=0;i<N;i++){const p=r=>[Q_(i,r),Q_(i+1,r)],m=r=>[Q_(i+.22,r),Q_(i+.78,r)],s=(r,y0,y1,k)=>sheer(...p(r),g+y0,g+y1,k),w=(r,y0,y1,k)=>sheer(...m(r),g+y0,g+y1,k);s(R_,-1,18.4,0);s(R_+.06,.4,3.5,23);if(i%2==0)for(const y of[5.6,9.4,13]){w(R_+.08,y-.2,y+2.4,33);sheer(Q_(i+.28,R_+.12),Q_(i+.72,R_+.12),g+y,g+y+2.2,y>12?22:22)}
for(const[y,k]of[[4.6,40],[8.5,40],[12.1,40],[15.9,40],[18.2,40]]){s(R_+.35,y,y+.35,k);const[a,b]=p(R_),[c,d]=p(R_+.35);quad4(v3(a,g+y+.35),v3(b,g+y+.35),v3(c,g+y+.35),v3(d,g+y+.35),k)}s(R_+.3,3.5,4.6,20);if(i%4<3){const[a,b]=p(R_+.32),[c,d]=p(R_+2);quad4(v3(a,g+3.7),v3(b,g+3.7),v3(c,g+2.7),v3(d,g+2.7),31);sheer(c,d,g+2.4,g+2.7,31)}if(i%2)s(R_+.18,4.9,15.9,0)}
lid([Array.from({length:N+1},(_,i)=>Q_(i,R_))],g+18.4,5);
const y=g+18.4,r=7.6,dc=[C_[0]-.4,C_[1]+1.2],n=20;taper(dc[0],dc[1],r+.5,r+.5,y,y+1.2,0,n);const lat=[[r,1.2],[r*.95,3],[r*.82,4.9],[r*.6,6.5],[r*.32,7.5],[1.3,7.9]];for(let k=0;k<5;k++)taper(dc[0],dc[1],lat[k][0],lat[k+1][0],y+lat[k][1],y+lat[k+1][1],48,n);const K=new Kit;for(let i=0;i<n;i++){const t=i/n*6.2832;for(let k=0;k<5;k++){const f=j=>V(dc[0]+Math.cos(t)*(lat[j][0]+.06),y+lat[j][1]+.05,dc[1]+Math.sin(t)*(lat[j][0]+.06));K.beam(f(k),f(k+1),.2,.2)}}for(const q of K.g)put(q,33);taper(dc[0],dc[1],1.5,1.5,y+7.9,y+8.4,33,8);for(let i=0;i<8;i++){const t=i*.7854;box6(dc[0]+Math.cos(t)*1.1,y+8.4,dc[1]+Math.sin(t)*1.1,.2,2.1,.2,33)}taper(dc[0],dc[1],1.5,.9,y+10.5,y+11.3,8,8);taper(dc[0],dc[1],.9,.05,y+11.3,y+13,8,8);
for(let i=0;i<5;i++){const p=Q_(4+i*3,R_+4.2),h=gy(...p);taper(p[0],p[1],.05,.05,h,h+2.2,24,5);taper(p[0],p[1],1.3,.06,h+2.1,h+2.8,i%2?33:31,8);box6(p[0],h+.65,p[1],.8,.08,.8,20)}}
{// down the middle: lamps, benches, planters and barrows
const ax=[[-461.6,-1010],[-457,-975],[-450.4,-945],[-443.5,-915],[-434.6,-882],[-425.4,-850],[-414.8,-822],[-405.6,-795],[-396.8,-770],[-386.8,-745],[-378.6,-722]];for(let i=0;i<ax.length-1;i++){const a=ax[i],b=ax[i+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],n=nor(a,b),h=gy(...m),K=new Kit,s=i%2?1:-1,p=[m[0]+n[0]*2.6*s,m[1]+n[1]*2.6*s];K.beam(V(p[0],h,p[1]),V(p[0],h+7.5,p[1]),.16,.16);K.beam(V(p[0]-n[0]*1.3,h+7,p[1]-n[1]*1.3),V(p[0]+n[0]*1.3,h+7,p[1]+n[1]*1.3),.1,.1);for(const g of K.g)put(g,24);for(const k of[-1.3,1.3])taper(p[0]+n[0]*k,p[1]+n[1]*k,.34,.14,h+6.3,h+7,32,6);
const q=[a[0]*.7+b[0]*.3,a[1]*.7+b[1]*.3],t=Math.atan2(b[1]-a[1],b[0]-a[0]),y=gy(...q);if(i%3==0){const R=sq(q[0],q[1],2.6,1.1,t);R.forEach((e,j)=>sheer(e,R[(j+1)%4],y,y+.8,21));lid([R],y+.8,19);D.trees.push(q[0],q[1],y+.5,5.2)}else if(i%3==1){const R=sq(q[0],q[1],1.9,1.4,t),E=sq(q[0],q[1],2.2,1.7,t);R.forEach((e,j)=>sheer(e,R[(j+1)%4],y,y+.95,20));lid([R],y+.95,32);for(let j=0;j<6;j++){const u=sq(q[0],q[1],1.4*((j%3)-1)/1,.6*(j>2?1:-1),t)[2];box6(u[0],y+.95,u[1],.6,.3,.6,[31,58,32,19,62,16][j])}for(const e of R)box6(e[0],y,e[1],.08,2.6,.08,24);E.forEach((e,j)=>raw([...v3(e,y+2.5),...v3(E[(j+1)%4],y+2.5),q[0],y+3.4,q[1]],i%2?32:31))}else for(const k of[-1.6,1.6]){const c=[q[0]+Math.cos(t)*k,q[1]+Math.sin(t)*k],R=sq(c[0],c[1],1.1,.32,t);R.forEach((e,j)=>sheer(e,R[(j+1)%4],y,y+.5,14));lid([R],y+.5,14)}}}
/*QUAY*/
{// ---------- the Quayside: one front per building, Sandhill to the Swirle ----------
const Q=D.quay.rings,mid=r=>r.reduce((s,p)=>[s[0]+p[0]/r.length,s[1]+p[1]/r.length],[0,0]);
// four slopes up to a smaller flat top, measured on a front
const hat=(F,x0,x1,o0,o1,y,i,rh,s,top=s)=>{const j=Math.min(i,(x1-x0)/2-.05),k=Math.min(i,(o1-o0)/2-.05),A=[[x0,o1],[x1,o1],[x1,o0],[x0,o0]].map(p=>F.P(...p)),B=[[x0+j,o1-k],[x1-j,o1-k],[x1-j,o0+k],[x0+j,o0+k]].map(p=>F.P(...p));for(let e=0;e<4;e++){const f=(e+1)%4;quad4(v3(A[e],y),v3(A[f],y),v3(B[e],y+rh),v3(B[f],y+rh),s)}lid([B],y+rh,top)};
const stack=(F,x,o,y,h=2.6)=>{const p=F.P(x,o);box6(p[0],y,p[1],1.2,h,1.2,21);box6(p[0],y+h,p[1],1.5,.25,1.5,40)};
// a stone front: arches below, sashes above, cornice, slate roof with dormers and gables
const bld=(a,b,h,o={})=>{const F=front(a,b),L=F.L,g=F.g,s=o.s??0,t=o.t??40,w0=o.w0??.4,D_=o.deep??11,fr=o.fr??33,n=o.n??4,gh=o.gh??4.6,fl=(h-gh-.8)/(n-1),c=o.c??Math.round(L/(o.pitch??2.9)),W=o.w??1.2;
F.box(0,L,-D_,w0,g-1.2,g+h,s,5);if(o.plinth!==0)F.box(-.05,L+.05,w0,w0+.14,g-1.2,g+.7,21);
for(let i=0;i<c;i++){const x=L*(i+.5)/c,dr=(o.doors??[Math.floor(c/2)]).includes(i);if(o.arch!==0){const w=Math.min(L/c-.8,o.aw??1.9);arch(F,x,g+(dr?0:.9),w+.4,gh-1.9-w/2-(dr?0:.9)+.5,w0+.04,t);arch(F,x,g+(dr?0:1),w,gh-1.9-w/2-(dr?0:.9)+.5,w0+.08,dr?24:22);if(!dr)near(()=>{F.q(x-.05,x+.05,w0+.12,g+1,g+gh-1.3,fr);F.q(x-w/2,x+w/2,w0+.12,g+2.3,g+2.4,fr)})}else sash(F,x,g+1,W+.2,2.3,w0,fr);
for(let r=0;r<n-1;r++)sash(F,x,g+gh+.7+r*fl,W,Math.min(fl-1.3,2.3)*(r==n-2&&n>3?.85:1),w0,fr);if(o.ped)near(()=>{for(let r=0;r<Math.min(2,n-2);r++)F.box(x-W/2-.3,x+W/2+.3,w0,w0+.35,g+gh+.7+r*fl+Math.min(fl-1.3,2.3)+.2,g+gh+.7+r*fl+Math.min(fl-1.3,2.3)+.42,t)})}
if(o.pil)for(let i=0;i<=c;i+=o.pil){const x=L*i/c;F.box(Math.max(0,x-.32),Math.min(L,x+.32),w0,w0+.28,g+gh,g+h-.5,t)}
F.box(-.05,L+.05,w0,w0+.25,g+gh-.15,g+gh+.2,t);if(o.mid)F.box(-.02,L+.02,w0,w0+.2,g+gh+fl,g+gh+fl+.25,t);F.box(-.15,L+.15,w0-.3,w0+.75,g+h-.45,g+h,t);F.box(0,L,w0-.4,w0,g+h,g+h+.8,s);
const y=g+h+.2,rh=o.rh??3.4,ri=o.ri??2.6;hat(F,.2,L-.2,-D_+.2,w0-.35,y,ri,rh,o.rs??5,o.top??5);
for(const x of o.gables??[]){const w=o.gw??2.3,q=w0+.05;F.box(x-w,x+w,q-1.6,q,g+h,g+h+2.4,s);raw([...v3(F.P(x-w-.2,q),g+h+2.4),...v3(F.P(x+w+.2,q),g+h+2.4),...v3(F.P(x,q),g+h+2.4+w*1.05)],s);for(const e of[-1,1])quad4(v3(F.P(x+e*(w+.2),q+.2),g+h+2.4),v3(F.P(x+e*(w+.2),q-3),g+h+2.4),v3(F.P(x,q+.2),g+h+2.45+w*1.05),v3(F.P(x,q-3),g+h+2.45+w*1.05),t);sash(F,x,g+h+.6,1.1,1.9,q,fr)}
for(let i=0;i<(o.dorm??0);i++){const x=L*(i+.5)/o.dorm;if((o.gables??[]).some(k=>Math.abs(k-x)<3))continue;F.box(x-.8,x+.8,-2.2,-.3,y+.3,y+2.3,fr,5);F.q(x-.55,x+.55,-.22,y+.6,y+2,22)}
if(o.chim!==0)for(const x of[.8,L-.8])stack(F,x,-D_/2,y+rh*.5,3.2);return F};
// ---------- Sandhill: Bessie Surtees House and the merchants' houses round the curve
const town=(a,b,h,wall,col,o={})=>{const F=unit(a,b,h,wall,col,{deep:9,...o});hat(F,.1,F.L-.1,-9,.2,F.g+h+.15,4.4,o.rh??3.4,o.rs??5);stack(F,.9,-4.4,F.g+h+1.6);if(F.L>7)stack(F,F.L-.9,-4.4,F.g+h+1.6);return F};
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],A=[-152,-65.6],A2=[-134.4,-80.6];
town(A,lerp(A,A2,.36),16.6,45,20,{kind:'vic',w:1.2,fr:40,hang:0});
{const F=front(lerp(A,A2,.365),lerp(A,A2,.79)),L=F.L,g=F.g;F.box(0,L,-9,.2,g-1,g+4,20);shopf(F,.1,L-.1,.2,20,{hang:0,frame:33,ink:33});let y=g+4.7;[[.5,3.1],[.8,3],[1.05,2.9],[1.3,2.3]].forEach(([o,fh],r)=>{F.box(0,L,-9,o,y-.5,y+fh,33);near(()=>{F.box(-.08,L+.08,o-.1,o+.18,y-.55,y-.2,20)});F.box(0,L,o-.2,o+.12,y-.5,y-.25,20);const c=4;for(let i=0;i<c;i++){const x0=L*i/c+.18,x1=L*(i+1)/c-.18,wide=r<3;F.q(x0,x1,o+.05,y+(wide?.35:.6),y+fh-.55,wide?24:22);near(()=>{const m=wide?5:3;for(let k=0;k<=m;k++){const x=x0+(x1-x0)*k/m;F.q(x-.045,x+.045,o+.09,y+(wide?.35:.6),y+fh-.55,33)}for(let v=1;v<3;v++){const z=y+.35+(fh-.9)*v/3;F.q(x0,x1,o+.09,z-.035,z+.035,33)}for(const k of[.08,.92]){const x=x0+(x1-x0)*k;F.q(x-.07,x+.07,o+.07,y-.2,y+.35,20)}F.q(x0-.16,x0-.04,o+.1,y-.2,y+fh,20)})}F.q(L-.14,L-.02,o+.1,y-.2,y+fh,20);y+=fh+.15});
F.box(-.2,L+.2,1,1.7,y-.15,y+.1,20);for(let i=0;i<2;i++){const m=L*(i+.5)/2,w=L/4;raw([...v3(F.P(m-w,1.35),y+.1),...v3(F.P(m+w,1.35),y+.1),...v3(F.P(m,1.35),y+2.9)],33);for(const e of[-1,1]){quad4(v3(F.P(m+e*(w+.15),1.6),y),v3(F.P(m+e*(w+.15),-9),y),v3(F.P(m,1.6),y+3.1),v3(F.P(m,-9),y+3.1),6);near(()=>{const K=new Kit,u=F.P(m+e*w,1.42),v=F.P(m,1.42);K.beam(V(u[0],y+.15,u[1]),V(v[0],y+2.9,v[1]),.16,.16);for(const q of K.g)put(q,20)})}F.q(m-.6,m+.6,1.4,y+.35,y+1.4,22)}stack(F,L/2,-5,y,4)}
town(lerp(A,A2,.795),A2,14.2,33,24,{kind:'vic',fr:20,gable:1,hang:0,text:'BOB'});
const S=[A2,[-125.2,-92],[-119.6,-101.4],[-118.8,-112.6],[-121.8,-123.8],[-128.8,-132.2],[-138.2,-139.8],[-151.4,-143.4]],HS=[[[.5,13,42,31,{kind:'vic',gable:1}],[.5,15.2,1,16,{kind:'vic',fr:33}]],[[1,14.4,68,31,{kind:'vic',gable:1}]],[[.55,16,45,24,{kind:'vic'}],[.45,13.2,39,22,{kind:'vic',gable:1}]],[[1,15,42,16,{kind:'vic',fr:40}]],[[1,13.4,0,20,{kind:'vic',gable:1}]],[[.5,15.4,45,31,{}],[.5,14,44,24,{}]],[[.5,16.6,0,22,{kind:'vic'}],[.5,15,42,33,{kind:'vic',gable:1}]]];
HS.forEach((l,i)=>{let t=0;for(const[w,h,s,c,o]of l){town(lerp(S[i],S[i+1],t+.004),lerp(S[i],S[i+1],t+w-.004),h,s,c,o);t+=w}});
{// ---------- the Guildhall: nine round-headed windows to the river, a half-circle of columns to the east, a white clock turret
const a=[-128.6,-45.6],b=[-90,-49.4],F=front(a,b),L=F.L,g=F.g,H=11.2,c=9,G=Math.max(g,gy(-108,-46));F.box(0,L,-20.4,.3,g-1.2,g+H,0,5);
const face=(F,x0,x1,c,g)=>{const L=x1-x0;for(let i=0;i<c;i++){const x=x0+L*(i+.5)/c;arch(F,x,g+.3,3,2.4,.34,40);arch(F,x,g+.35,2.6,2.4,.38,46);arch(F,x,g+.7,1.9,1.9,.42,33);arch(F,x,g+.8,1.7,1.8,.46,22);arch(F,x,g+6.2,2.1,2,.36,40);arch(F,x,g+6.3,1.75,1.95,.4,33);arch(F,x,g+6.4,1.55,1.85,.44,22);near(()=>{for(const y of[.8,6.4])for(const k of[-.26,.26])F.q(x+k-.04,x+k+.04,.48,g+y,g+y+2.4,33);for(const y of[1.7,2.6,7.2,8])F.q(x-.8,x+.8,.48,g+y,g+y+.07,33)})}for(let i=0;i<=c;i++){const x=x0+L*i/c;F.box(Math.max(x0,x-.42),Math.min(x1,x+.42),.3,.55,g+5.4,g+H-1.6,0)}F.box(x0,x1,.3,.6,g+4.9,g+5.3,40);F.box(x0-.1,x1+.1,.3,.9,g+H-1.6,g+H-1.2,40);F.box(x0,x1,-.3,.35,g+H-1.2,g+H+.6,0)};face(F,0,L,c,g);
const N=front([-91,-69.8],[-128,-66.4]);N.box(0,N.L,-4,.3,g-1.2,g+H,0,5);face(N,.5,N.L-.5,8,N.g);const W=front([-131.4,-61],[-128.6,-45.6]);W.box(0,W.L,-5,.3,g-1.2,g+H,0,5);
hat(F,.6,L+6,-20,-.2,g+H+.3,8.5,4.4,5);
// the old fish market end
const o=[-90.6,-59.6],R=10.1,n=16,q=(i,r)=>{const t=-1.62+i/n*3.2;return[o[0]+Math.cos(t)*r,o[1]+Math.sin(t)*r]};const ring=(r,y0,y1,s,k=0,e=0)=>{for(let i=0;i<n;i++)sheer(q(i+k,r),q(i+1-k,r),y0+e,y1+e,s)};ring(R-1.4,g-1,g+4.6,24);ring(R,g+4.6,g+H+.6,0);ring(R+.3,g+4.8,g+5.3,40);ring(R+.55,g+H-1.6,g+H-1.2,40);lid([[...Array.from({length:n+1},(_,i)=>q(i,R+.5)),o]],g+4.62,40);lid([[...Array.from({length:n+1},(_,i)=>q(i,R+.55)),o]],g+H-1.2,40);lid([[...Array.from({length:n+1},(_,i)=>q(i,R)),o]],g+H+.3,5);
for(let i=0;i<=n;i+=1){const p=q(i,R-.4);taper(p[0],p[1],.52,.44,g-.5,g+4.2,0,8);box6(p[0],g+4.15,p[1],1.2,.45,1.2,40)}for(let i=1;i<n;i+=2)for(const[u,v,s,d]of[[6.1,9.3,33,.05],[6.3,9.1,22,.1]])sheer(q(i-.42+(d-.05)*1.2,R+d),q(i+.42-(d-.05)*1.2,R+d),g+u,g+v,s);
{const m=10;for(let i=0;i<n;i++)raw([...v3(q(i,R),g+H+.3),...v3(q(i+1,R),g+H+.3),...v3([o[0]-3,o[1]],g+H+4.6)],5)}
// turret
const p=F.P(L*.42,-6.5),y=g+H+2;box6(p[0],y-1,p[1],4.4,2.6,4.4,33);taper(p[0],p[1],2.1,2,y+1.6,y+6,33,8);taper(p[0],p[1],2.5,2.5,y+6,y+6.4,40,8);for(const[r0,r1,u,v]of[[2.1,1.7,6.4,7.3],[1.7,1,7.3,8.1],[1,.15,8.1,8.7]])taper(p[0],p[1],r0,r1,y+u,y+v,33,8);taper(p[0],p[1],.08,.05,y+8.6,y+11.2,24,5);box6(p[0],y+10.3,p[1],1,.35,.1,32);for(const[x,z]of[[0,1],[1,0],[0,-1],[-1,0]]){const c_=[p[0]+x*2.02,p[1]+z*2.02],u=[-z,x],D=(r,d,s)=>{const P=[];for(let i=0;i<12;i++){const f=t=>[c_[0]+x*d+u[0]*Math.cos(t)*r,y+4+Math.sin(t)*r,c_[1]+z*d+u[1]*Math.cos(t)*r];P.push(c_[0]+x*d,y+4,c_[1]+z*d,...f(i*.5236),...f((i+1)*.5236))}raw(P,s)};D(1,.05,24);D(.85,.1,33);near(()=>{const K=new Kit,m=V(c_[0]+x*.16,y+4,c_[1]+z*.16);K.beam(m,V(m.x,y+4.65,m.z),.1,.1);K.beam(m,V(m.x+u[0]*.45,y+4.2,m.z+u[1]*.45),.1,.1);for(const q_ of K.g)put(q_,24)})}}
{// ---------- the Exchange Buildings, between Lombard Street and King Street
const P=[[-13.3,-79.2],[21.6,-96.8],[-8.7,-144],[-41.6,-123]];for(let i=0;i<4;i++)bld(P[i],P[(i+1)%4],18.2,{n:5,s:0,t:40,ped:i!=2,mid:1,deep:10,pitch:3.1,dorm:i==0?7:9,rh:4,ri:3,doors:[2,Math.round(5)],gables:i==0?[4,31]:i==1?[4]:[],chim:1,top:5});lid([[[-14,-89],[12.6,-102],[-11,-134.5],[-33,-121]]],6,43)}
// ---------- King Street to Broad Chare
bld([33.4,-101.2],[38.3,-103.8],19.4,{n:5,c:2,deep:23,gables:[2.6],gw:2,s:46,chim:0,doors:[0],rh:2.6});
{const F=bld([39,-105.6],[52,-111.6],14.8,{n:4,c:6,deep:12,s:46,ped:1,gables:[3,11.4],gw:1.8,dorm:4,doors:[1,5],pil:2,aw:1.6});F.q(F.L-3,F.L-.3,.56,F.g,F.g+3.6,24);arch(F,F.L-1.6,F.g+.1,2.6,2.2,.6,24)}
bld([52.4,-111.8],[59.9,-115.4],15.6,{n:4,c:4,deep:10,s:0,gables:[3.9],gw:2.6,w:1,rh:4.2});
{// Three Indian Kings House, 1987: cream and red, with full-height red oriels
const F=bld([60.3,-115.6],[76,-124.4],14.6,{n:4,c:7,s:39,t:33,deep:13,arch:0,chim:0,rh:5.4,ri:6.2,plinth:0,fr:31,dorm:0,doors:[]}),g=F.g;for(const x of[F.L*.2,F.L*.5,F.L*.8]){const w=x==F.L*.5?2.1:1.4,h=x==F.L*.5?18:16;F.box(x-w,x+w,.4,1.5,g+2.8,g+h-2,31,31);F.q(x-w+.2,x+w-.2,1.55,g+3.1,g+h-2.4,22);near(()=>{for(let y=4.4;y<h-2.5;y+=1.5)F.q(x-w,x+w,1.6,g+y,g+y+.22,31);for(const k of[-.33,.33])F.q(x+k*w-.06,x+k*w+.06,1.6,g+3,g+h-2.3,31)});raw([...v3(F.P(x-w,1.5),g+h-2),...v3(F.P(x+w,1.5),g+h-2),...v3(F.P(x,1.5),g+h)],31);for(const e of[-1,1])quad4(v3(F.P(x+e*w,1.6),g+h-2),v3(F.P(x+e*w,-3),g+h-2),v3(F.P(x,1.6),g+h),v3(F.P(x,-3),g+h),7)}for(const y of[4.6,8.2,11.6])F.box(0,F.L,.4,.52,g+y,g+y+.3,31)}
{// the Custom House, 1766 and 1833: buff ashlar, arched ground floor, the royal arms over the door
const F=bld([77.6,-126],[90.2,-132.9],13.6,{n:3,c:5,s:39,t:0,deep:21,ped:1,pil:0,gh:5,rh:4.4,ri:6,w:1.35,doors:[0,2],aw:1.7,mid:1}),g=F.g,x=F.L/2;F.box(x-1.6,x+1.6,.4,.75,g+5.4,g+7.1,33);near(()=>{F.q(x-.5,x+.5,.8,g+5.6,g+6.8,32);F.q(x-1.3,x-.7,.8,g+5.7,g+6.7,31);F.q(x+.7,x+1.3,.8,g+5.7,g+6.7,61)})}
{const F=unit([92.8,-134.6],[104.8,-141.2],16.4,39,22,{kind:'wide',deep:10,pitch:3,hang:0,h:3.8});F.box(.6,F.L-.6,-9.5,-1.6,F.g+17,F.g+19.6,48,5)}
bld([106.8,-142.6],[112,-145.7],12.6,{n:4,c:3,s:45,t:40,deep:9,arch:0,w:.95,rh:2.8,doors:[]});
bld([112.4,-146],[125,-152.8],13.4,{n:4,c:6,s:0,ped:1,gables:[2.6,11.7],gw:1.9,dorm:3,deep:11,doors:[1,4],pil:3,aw:1.5});
{// Baltic Chambers, with the turret added in 1991
const F=bld([126.6,-153.8],[136,-159],17.2,{n:5,c:4,s:0,ped:1,deep:12,dorm:3,rh:2.6,mid:1,doors:[1],aw:1.6}),g=F.g,p=F.P(F.L+1.4,-2.2),r=3;F.box(F.L-1.6,F.L+2,-12,-1,g-1,g+18.6,0,5);taper(p[0],p[1],r,r,g-1,g+18.2,0,14);for(const y of[4.6,8.6,12.3,15.6,18.2])taper(p[0],p[1],r+.35,r+.35,g+y,g+y+.35,40,14);taper(p[0],p[1],r-.3,r-.3,g+18.4,g+23.4,22,14);for(let i=0;i<8;i++){const t=i*.7854+.2,c=[p[0]+Math.cos(t)*(r-.2),p[1]+Math.sin(t)*(r-.2)];taper(c[0],c[1],.34,.3,g+18.4,g+23.2,0,6)}taper(p[0],p[1],r+.6,r+.6,g+23.2,g+23.9,0,14);for(const[a,b,u,v]of[[2.9,2.7,23.9,24.8],[2.7,2.1,24.8,26],[2.1,1,26,26.9],[1,.2,26.9,27.3]])taper(p[0],p[1],a,b,g+u,g+v,38,14);taper(p[0],p[1],.1,.05,g+27.2,g+29.4,24,5);
for(let k=0;k<4;k++)for(const t of[.1,.85,1.6]){const f=(d,e)=>[p[0]+Math.cos(t+d)*(r+e),p[1]+Math.sin(t+d)*(r+e)],y=g+[1.2,5.4,9.3,13][k];sheer(f(-.25,.02),f(.25,.02),y-.12,y+2.2,33);sheer(f(-.2,.08),f(.2,.08),y,y+2.05,22)}}
/*GATES*/
{// ---------- the Gateshead end of the bridges: the old stone and brick, drawn from their listing notes ----------
const area=r=>r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-q[0]*p[1]},0),turn=r=>{const c=cw(r);return c};
// a whole building from its outline: rows of sashes, arches or shops below, a cornice, and a slate roof drawn in to the middle
const house=(r0,top,o={})=>{const r=turn(r0),s=o.s??0,t=o.t??40,g0=Math.min(...r.map(p=>gy(...p))),n=o.n??3,c0=mid(r);r.forEach((a,i)=>{const b=r[(i+1)%r.length],F=front(a,b),L=F.L,g=F.g,H=top-g,gh=o.gh??4.4,fl=(H-gh-.9)/(n-1);F.q(0,L,0,g0-1.5,top,s);F.q(0,L,.06,g0-1.4,g+.6,21);
const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],shop=o.shop&&o.shop(m,F);if(L>2.4){const c=Math.max(1,Math.round(L/(o.pitch??3)));if(shop)shopf(F,.3,L-.3,.05,[24,16,31,22][i%4],{hang:0});
for(let k=0;k<c;k++){const x=L*(k+.5)/c,w=Math.min(1.25,L/c-.9),d=k==(c>>1)&&!shop&&L>7;if(!shop){if(o.arch){arch(F,x,g+(d?0:1),w+.8,gh-2.6-(d?-1:0),.05,t);arch(F,x,g+(d?0:1.1),w+.4,gh-2.7-(d?-1:0),.09,d?24:22);if(!d)near(()=>{F.q(x-.05,x+.05,.13,g+1.1,g+gh-.7,33);F.q(x-w/2-.2,x+w/2+.2,.13,g+2.2,g+2.3,33)})}else if(d)F.q(x-.65,x+.65,.06,g,g+2.7,24);else sash(F,x,g+1,w,2,0,o.fr??33)}
for(let j=0;j<n-1;j++){const y=g+gh+.6+j*fl,h=Math.min(2.3,fl-1.3);if(o.round&&j==n-2){arch(F,x,y,w+.35,h-w/2+.1,.05,t);arch(F,x,y+.05,w,h-w/2,.09,22);near(()=>F.q(x-.05,x+.05,.13,y,y+h,33))}else sash(F,x,y,w,h,0,o.fr??33);if(o.ped&&j==0)near(()=>F.box(x-w/2-.35,x+w/2+.35,0,.4,y+h+.2,y+h+.45,t))}}
if(o.pil)for(let k=0;k<=c;k++){const x=L*k/c;F.box(Math.max(0,x-.3),Math.min(L,x+.3),0,.25,g+gh,top-.5,t)}}
F.box(-.05,L+.05,0,.22,g+gh-.15,g+gh+.2,t);F.box(-.25,L+.25,-.3,.55,top-.5,top,t);F.box(-.1,L+.1,-.35,.12,top,top+(o.par??.7),s)});
const y=top+.15,k=o.in??.5,rh=o.rh??3.2,I=r.map(p=>[p[0]+(c0[0]-p[0])*.05,p[1]+(c0[1]-p[1])*.05]),J=r.map(p=>[p[0]+(c0[0]-p[0])*k,p[1]+(c0[1]-p[1])*k]);if(o.flat)lid([r],top,o.flat);else{I.forEach((p,i)=>{const j=(i+1)%r.length;quad4(v3(p,y),v3(I[j],y),v3(J[i],y+rh),v3(J[j],y+rh),o.rs??5)});lid([J],y+rh,o.rs??5)}
for(const[a,b]of o.chim??[]){const x=r0[a],q=[x[0]+(c0[0]-x[0])*b,x[1]+(c0[1]-x[1])*b];box6(q[0],top,q[1],1.3,rh+2.2,1.3,o.cs??s);box6(q[0],top+rh+2.2,q[1],1.7,.3,1.7,t);near(()=>{for(const e of[-.35,.35])taper(q[0]+e,q[1],.2,.17,top+rh+2.5,top+rh+3.3,58,6)})}};
{// The Central, 1854: a flattened wedge of coursed stone in the fork of Half Moon Lane
const r=[[79.6,286.8],[96.6,286.6],[107.3,271.6],[104.2,269]];house(r,36.6,{n:3,s:66,t:40,pitch:2.7,arch:1,gh:4.6,round:0,ped:1,rh:2.2,in:.55,chim:[[1,.35],[3,.45],[0,.45]],cs:41});
const F=front([96.6,286.6],[107.3,271.6]),w=width('THE CENTRAL',1);F.q(F.L/2-w/2-.4,F.L/2+w/2+.4,.3,F.g+4.75,F.g+6.05,24);words(F.at(.36),F.L/2-w/2,F.g+4.9,1,32,'THE CENTRAL')}
// 9 and 11 Wellington Street and its neighbours: pinkish brick, stone corners, shops along the street
house([[-22.8,295],[-22,302.6],[-14.7,303.5],[-11.7,306.5],[-14.2,316.3],[-21.1,319.3],[-19.8,324],[3.3,330],[22.6,315],[22.6,312],[9.8,308.2],[-17.7,294.6]],40.2,{n:4,s:42,t:44,gh:4.5,pitch:2.9,ped:1,flat:5,shop:(m,F)=>F.L>9&&m[1]<313&&m[0]>-15});
for(const[x,z]of[[-18,299],[-6,303],[8,312],[-16,321],[0,325]]){box6(x,40,z,1.3,3,1.3,42);box6(x,43,z,1.7,.3,1.7,40)}
// Hudson Street corner, between the viaduct and the hotel
house([[5.5,254.2],[13.6,265.3],[28.6,276.3],[35.6,269.6],[27.3,256.3],[17.9,245.2],[14.9,245.6]],33.6,{n:4,s:1,t:40,pitch:2.8,gh:4,rh:3.4,in:.6,chim:[[0,.35],[3,.35],[5,.35]]});
// the Station Hotel, painted brick squeezed between two railways
house([[104,308.4],[96.4,309.3],[92.4,316],[102.6,314.2]],33.4,{n:2,s:33,t:24,pitch:2.6,gh:4,rh:1.6,fr:24,shop:(m)=>m[0]>100||m[1]>312});
{// the old Town Hall, 1868: a tall middle with paired round-headed windows, a pediment and a figure on top
house([[117.7,390.5],[116.2,397.6],[117.6,406.7],[124.6,423.9],[131.7,430],[175.1,410.6],[158.4,373]],45.4,{n:2,s:0,t:40,pitch:3.1,arch:1,gh:5.6,round:1,pil:1,rh:4.2,in:.42,chim:[[4,.2],[5,.25],[6,.3]]});
const F=front([113.6,392.6],[124.4,425.4]),L=F.L,m=L/2,g=F.g,H=48.6;F.box(m-7,m+7,-9,1.1,g-1.5,H,0,5);F.box(m-7.1,m+7.1,1.1,1.25,g-1.4,g+.8,21);
for(let i=0;i<4;i++){const x=m+[-4.9,-1.35,1.35,4.9][i];arch(F,x,g+1,1.9,2.9,1.16,40);arch(F,x,g+1.1,1.4,2.8,1.2,22);arch(F,x,g+7.3,2,3.6,1.16,40);arch(F,x,g+7.4,1.5,3.5,1.2,22);near(()=>{F.q(x-.05,x+.05,1.24,g+7.4,g+11.4,33);for(const y of[8.6,9.8,11])F.q(x-.75,x+.75,1.24,g+y,g+y+.09,33)})}arch(F,m,g+.1,2.4,3.2,1.3,40);arch(F,m,g+.1,1.8,3.1,1.34,24);
F.box(m-7,m+7,1.1,2.2,g+5.8,g+6.2,40);F.box(m-7,m+7,2,2.2,g+6.9,g+7.1,40);near(()=>{for(let x=-6.8;x<7;x+=.55)F.box(m+x-.09,m+x+.09,2.02,2.18,g+6.2,g+6.9,40)});
for(const x of[-6.6,-3.1,3.1,6.6])F.box(m+x-.4,m+x+.4,1.1,1.45,g+6.2,H-1.5,40);F.box(m-7.3,m+7.3,1,1.9,H-1.5,H-.9,40);F.box(m-7.1,m+7.1,.8,1.2,H-.9,H+.6,0);F.box(m-7.4,m+7.4,1,2,H+.5,H+.8,40);
{const w=width('TOWN HALL',.62);words(F.at(1.26),m-w/2,H-.55,.62,24,'TOWN HALL')}
const S=[...Array(9)].map((_,i)=>{const t=Math.PI*i/8;return[m-Math.cos(t)*4,H+.8+Math.sin(t)*2]});for(let i=0;i<8;i++){raw([...v3(F.P(S[i][0],1.2),S[i][1]),...v3(F.P(S[i+1][0],1.2),S[i+1][1]),...v3(F.P(m,1.2),H+.8)],0);quad4(v3(F.P(S[i][0],1.6),S[i][1]),v3(F.P(S[i][0],-2),S[i][1]),v3(F.P(S[i+1][0],1.6),S[i+1][1]),v3(F.P(S[i+1][0],-2),S[i+1][1]),40)}
hat(F,m-6.6,m+6.6,-8.6,.6,H+.4,3.6,3,5);const p=F.P(m,.6);box6(p[0],H+2.6,p[1],1.5,1.6,1.5,40);taper(p[0],p[1],.62,.4,H+4.2,H+6.2,41,7);taper(p[0],p[1],.24,.26,H+6.2,H+6.8,41,7);for(const x of[-6.8,6.8]){const q=F.P(m+x,1.2);taper(q[0],q[1],.2,.5,H+.8,H+1.6,40,7);taper(q[0],q[1],.5,.12,H+1.6,H+2.2,40,7)}}
{// Swinburne Street: the free library's shaped gable, the borough offices, and the National Provincial Bank
const a=[203.4,351],b=[167,366.9],q=lerp(a,b,.47);bld(q,b,14.6,{n:3,c:5,s:0,t:40,deep:17.4,pil:1,ped:1,gables:[9.6],gw:3.1,aw:1.8,rh:3.6,ri:4,chim:1,doors:[2]});bld(a,q,13.2,{n:3,c:5,s:0,t:40,deep:17.4,pil:2,ped:1,aw:1.7,rh:3.6,ri:4,chim:1,doors:[1]});
{const F=front(a,b);for(const x of[F.L*.47+3.4,F.L-3.4]){const p=F.P(x,.2),y=F.g+15.4;taper(p[0],p[1],.25,.6,y,y+.9,40,8);taper(p[0],p[1],.6,.1,y+.9,y+1.6,40,8)}
const B=front([173.6,383.4],[209.6,367.7]);B.q(0,B.L,.5,B.g-1,B.g+12.6,0);for(let i=0;i<12;i++)for(let j=0;j<3;j++)sash(B,B.L*(i+.5)/12,B.g+1.2+j*3.9,1.15,2.1,.5)}
house([[226,352.6],[218.6,344.6],[204.8,350.2],[207.3,357],[217.6,352.8],[223.1,356.4]],39.6,{n:2,s:0,t:40,arch:1,pil:1,pitch:3,gh:5.2,rh:1.6,in:.5});}
{// West Street: the bank of 1914 in ashlar, and the red post office of 1897 with its tall gable
house([[125.4,475.7],[128.5,485.6],[145,480],[141.7,470.6]],52,{n:3,s:0,t:40,arch:1,gh:5.4,pitch:3.2,pil:1,ped:1,rh:2,in:.5,chim:[[2,.25],[3,.25]]});
const F=bld([128.7,485.9],[131.1,493.7],10.8,{n:3,c:3,s:1,t:44,deep:9,arch:0,gables:[5],gw:2.9,rh:5.4,ri:4,rs:5,gh:4,chim:1,doors:[0]}),p=F.P(5,.3);taper(p[0],p[1],.16,.16,F.g+16.2,F.g+17.4,40,6);taper(p[0],p[1],.32,.32,F.g+17.4,F.g+17.9,40,8)}
{// the domed convenience beside the Tyne Bridge, about 1928
const x=150,z=217,g=Math.max(gy(x,z),gy(x+4,z)),oct=(r,y0,y1,s,n=8)=>taper(x,z,r,r,y0,y1,s,n);oct(5.3,g-3,g+.7,21);oct(5,g,g+4,0);oct(5.5,g+4,g+4.4,40);oct(4.9,g+4.4,g+5,0);for(const[a,b,u,v]of[[4.1,3.7,5,6],[3.7,2.7,6,7],[2.7,1.1,7,7.7],[1.1,.1,7.7,7.9]])taper(x,z,a,b,g+u,g+v,23,8);const K=new Kit;for(let i=0;i<8;i++){const t=i*.7854,f=(r,y)=>V(x+Math.cos(t)*r,g+y,z+Math.sin(t)*r);K.beam(f(4.1,5),f(3.75,6),.16,.16);K.beam(f(3.75,6),f(2.75,7),.16,.16);K.beam(f(2.75,7),f(1.1,7.75),.16,.16);const u=t+.3927,c=r=>[x+Math.cos(u)*r,z+Math.sin(u)*r],e=[-Math.sin(u),Math.cos(u)],p=c(4.7);sheer([p[0]-e[0]*.55,p[1]-e[1]*.55],[p[0]+e[0]*.55,p[1]+e[1]*.55],g+(i==2?0:1.6),g+3.1,i==2?24:22)}for(const q of K.g)put(q,33);taper(x,z,.3,.05,g+7.8,g+9,33,6)}
{// St Mary's, the old parish church on the bank: low nave and transepts, and the square tower of 1740 with its clock
const g=Math.min(gy(105,99),gy(125,98)),S_=41,T_=40,hall=(cx,cz,L,W,t,e,k,ends=1)=>{const u=[Math.cos(t),Math.sin(t)],n=[-u[1],u[0]],P=(a,b)=>[cx+u[0]*a+n[0]*b,cz+u[1]*a+n[1]*b],r=[P(-L/2,W/2),P(L/2,W/2),P(L/2,-W/2),P(-L/2,-W/2)];r.forEach((a,i)=>{const F=front(a,r[(i+1)%4]),l=F.L;F.q(0,l,0,g-3,e,S_);F.q(0,l,.08,g-3,F.g+.7,21);
if(i%2==0){const c=Math.max(1,Math.round(l/4.6));for(let j=0;j<c;j++){const x=l*(j+.5)/c;arch(F,x,F.g+2,1.9,(e-F.g)*.4,.05,T_);arch(F,x,F.g+2.1,1.4,(e-F.g)*.4-.1,.09,22);near(()=>F.q(x-.05,x+.05,.13,F.g+2.1,F.g+2.6+(e-F.g)*.4,T_))}for(let j=0;j<=c;j++){const x=Math.min(l-.4,Math.max(.4,l*j/c));F.box(x-.35,x+.35,0,.9,g-2,e-1.4,S_)}}
else{raw([...v3(F.P(0,0),e),...v3(F.P(l,0),e),...v3(F.P(l/2,0),k)],S_);if(ends){arch(F,l/2,F.g+2.4,2.8,(e-F.g)*.52,.05,T_);arch(F,l/2,F.g+2.5,2.2,(e-F.g)*.52-.1,.09,22);near(()=>{for(const d of[-.36,.36])F.q(l/2+d-.05,l/2+d+.05,.13,F.g+2.5,F.g+3.4+(e-F.g)*.52,T_)})}}});
for(const s of[-1,1])quad4(v3(P(-L/2-.3,s*(W/2+.4)),e-.2),v3(P(L/2+.3,s*(W/2+.4)),e-.2),v3(P(-L/2-.3,0),k+.12),v3(P(L/2+.3,0),k+.12),5)};
hall(119.5,98.4,25,11,-.09,g+8.6,g+13.4,0);hall(138.5,95.9,14.6,7.6,-.09,g+7.8,g+12);hall(127.5,96.6,20.5,7.8,1.48,g+8,g+12.2);hall(115.2,104.6,8.5,4.6,1.48,g+4.6,g+7);
const tx=105,tz=99.6,q=sq(tx,tz,3.3,3.3,-.09);q.forEach((a,i)=>{const F=front(q[(i+1)%4],a),G=F.P(F.L/2,1),f=((G[0]-tx)**2+(G[1]-tz)**2)>12?F:front(a,q[(i+1)%4]),l=f.L;f.box(0,l,-1,0,g-3,g+19.6,S_);for(const y of[6.2,12.2,18.6])f.box(-.15,l+.15,-.2,.3,g+y,g+y+.35,T_);for(const x of[.35,l-.35])f.box(x-.35,x+.35,0,.2,g-2,g+18.6,T_);arch(f,l/2,g+13,2.1,2.6,.05,T_);arch(f,l/2,g+13.1,1.6,2.5,.09,24);near(()=>{for(let k=0;k<5;k++)f.q(l/2-.75,l/2+.75,.13,g+13.5+k*.6,g+13.65+k*.6,46)});
const c=[l/2,g+9.7],N=12;for(let k=0;k<N;k++){const p=(t,r)=>v3(f.P(c[0]+Math.cos(t)*r,.12),c[1]+Math.sin(t)*r),A=k/N*6.2832,B=(k+1)/N*6.2832;raw([...p(A,1.25),...p(B,1.25),...v3(f.P(c[0],.12),c[1])],24);raw([...p(A,1.02).map((v,j)=>v),...p(B,1.02),...v3(f.P(c[0],.2),c[1])],32)}if(i==0||i==3)arch(f,l/2,f.g,1.7,2.2,.08,24);
f.box(-.1,l+.1,-.4,.1,g+19.6,g+20.6,S_)});lid([q],g+19.7,5);for(const p of q){box6(p[0],g+19.4,p[1],.9,1.6,.9,T_);taper(p[0],p[1],.5,.08,g+21,g+23.2,T_,4)}taper(tx,tz,.07,.05,g+19.7,g+25,24,5)}
}
{// the Tyne Bridge approach walls, from the end of the green railings to street level
{const p=(u,v,y)=>[-.6+.5058*u-.8626*v,y,.8626*u+.5058*v];quad4(p(229,-8.45,26.86),p(229,8.45,26.86),p(236,-8.45,26.8),p(236,8.45,26.8),11)}const E_=[116.85,200.3],J=[141.3,235.3],K=new Kit,o=8.65;for(const s of[-1,1]){const a=E_,b=lerp(E_,J,.72),l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*o*s,(b[0]-a[0])/l*o*s],N=8;for(let k=0;k<N;k++){const p=t=>[a[0]+(b[0]-a[0])*t+n[0],a[1]+(b[1]-a[1])*t+n[1]],u=p(k/N),v=p((k+1)/N),y=26.75-.4*k/N,z=26.75-.4*(k+1)/N;if(k)K.beam(V(u[0],y+.45,u[1]),V(v[0],z+.45,v[1]),.5,1.3);else K.beam(V(u[0],y+.45,u[1]),V(v[0],z+.45,v[1]),.5,1.3);const w=.3*s,O=[n[0]/o*w*s,n[1]/o*w*s];sheer([u[0]+O[0],u[1]+O[1]],[v[0]+O[0],v[1]+O[1]],Math.min(gy(u[0]+n[0]*.25,u[1]+n[1]*.25),gy(v[0]+n[0]*.25,v[1]+n[1]*.25))-1,z+.2,46)}}for(const q of K.g)put(q,46)}
{// ---------- Trinity Square: shops and a supermarket under a garden deck, with eight blocks of student rooms on top ----------
const ring=a=>{const r=[];for(let i=0;i<a.length;i+=2)r.push([a[i],a[i+1]]);return r},low=ring(D.trin.low),pod=ring(D.trin.pod),LY=47.2,DK=57.6;
// the ground storeys: shop glass between terracotta piers
{const r=cw(low);r.forEach((a,i)=>{const F=front(a,r[(i+1)%r.length]),L=F.L,g=F.g;if(g>LY-3)return;F.q(0,L,0,g-3,LY,58);if(L<3)return;const c=Math.max(1,Math.round(L/6.4)),w=L/c;for(let k=0;k<c;k++){const x=k*w,h=Math.min(5,LY-g-1.2);F.q(x+.7,x+w-.7,.06,g+.3,g+h,23);F.q(x+.7,x+w-.7,.12,g+h-1,g+h,[24,31,33,61,16,32][Math.floor(hash(a[0]+k,a[1])*6)]);near(()=>{for(let e=1;e<4;e++){const X=x+.7+(w-1.4)*e/4;F.q(X-.05,X+.05,.1,g+.3,g+h-1,24)}});if(LY-g>9)F.q(x+.7,x+w-.7,.06,g+h+1.2,LY-1.6,49)}F.box(-.1,L+.1,0,.4,LY-.7,LY,8)});lid([low],LY-.1,43);
// the lorry ramp looping round the drum on the north side
const Q=[[196,466],[203,452],[222,441],[246,430],[262,427.5],[270,433],[272,444],[265,452]];for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*3.6,(b[0]-a[0])/l*3.6];quad4([a[0]+n[0],LY+.05,a[1]+n[1]],[a[0]-n[0],LY+.05,a[1]-n[1]],[b[0]+n[0],LY+.05,b[1]+n[1]],[b[0]-n[0],LY+.05,b[1]-n[1]],11)}
const D_=cw([[238,441],[252,435.4],[259,436],[263,440],[263.4,446],[259,451],[243,457]]);D_.forEach((a,i)=>{const b=D_[(i+1)%D_.length];seam(a,b,LY,LY+4.2,48,1.8,2.1);sheer(a,b,LY+4.2,LY+5,33)});lid([D_],LY+4.8,8);for(const[x,z]of[[250,441],[255,443],[251,449]])box6(x,LY+4.8,z,5,1.3,2.4,43)}
// the store above: white panels, and one long sweep of blue glass on the side facing the river
{const r=cw(pod);r.forEach((a,i)=>{const F=front(a,r[(i+1)%r.length]),L=F.L,n=nor(r[(i+1)%r.length],a),north=n[1]<-.5&&L>12;if(north){seam(a,r[(i+1)%r.length],LY-.2,DK,48,2,2.6);F.box(0,L,0,.7,DK-.7,DK+.5,33);return}if(F.g>LY-1){const g=F.g,c=Math.max(1,Math.round(L/6.4)),w=L/c;F.q(0,L,0,g-3,DK+.9,33);if(L<3)return;for(let k=0;k<c;k++){const x=k*w;F.q(x+.5,x+w-.5,.05,g-.5,g+5.2,58);F.q(x+.8,x+w-.8,.1,g+.2,g+4.6,23);F.q(x+.8,x+w-.8,.16,g+3.6,g+4.6,[24,31,33,61,16,32][Math.floor(hash(a[0]+k,a[1])*6)]);near(()=>{for(let e=1;e<4;e++){const X=x+.8+(w-1.6)*e/4;F.q(X-.05,X+.05,.14,g+.2,g+3.6,24)}});F.q(x+.5,x+w-.5,.06,g+5.8,DK-.6,k%3==1?58:8)}F.box(0,L,0,.6,g+5.1,g+5.5,43);F.box(0,L,0,.3,DK+.4,DK+.95,43);return}
F.q(0,L,0,LY-.2,DK+.9,33);if(L<4)return;const c=Math.max(1,Math.round(L/7)),w=L/c;for(let k=0;k<c;k++){F.q(k*w+.5,(k+1)*w-.5,.06,LY+1,LY+4.4,49);F.q(k*w+.5,(k+1)*w-.5,.06,LY+5.4,DK-.8,k%3==1?58:8)}F.box(0,L,0,.3,DK+.4,DK+.95,43)});lid([pod],DK,17)}
// the blocks, north end to south end; the outer end is where the roof curls over on raking legs
const T_=[[153.6,537.5,174.8,602.6,17,71.8,3],[181.6,506.5,196.4,547.6,17,72.4,1],[213.4,490,227.6,533,17.6,77.6,1],[247.4,481,259.8,518.8,16.8,76,1],[276.8,452,308.6,555.6,19,74.6,2],[198,552,210.2,590.6,17.4,76,2],[231.2,537.4,244.8,581.6,18,76,2],[262.8,524,277.4,567.4,17.2,73.6,2]];
T_.forEach(([ax,az,bx,bz,W,top,end],bi)=>{const L=Math.hypot(bx-ax,bz-az),u=[(bx-ax)/L,(bz-az)/L],n=[-u[1],u[0]],P=(a,b)=>[ax+u[0]*a+n[0]*b,az+u[1]*a+n[1]*b],c0=end&1?4.6:0,c1=end&2?L-4.6:L,q=cw([P(c0,W/2),P(c1,W/2),P(c1,-W/2),P(c0,-W/2)]),fl=3,m=Math.round((top-DK)/fl);
q.forEach((a,i)=>{const b=q[(i+1)%4],F=front(a,b),l=F.L,H=top-DK,f=H/m,long=l>W+3;F.q(0,l,0,DK,top,long?33:8);if(long){const c=Math.round(l/2.7),w=l/c;for(let k=0;k<c;k++){if((k+bi)%7==3){F.box(k*w,(k+1)*w,0,.35,DK,top,[58,2,20,58][bi%4]);F.q(k*w+.8,(k+1)*w-.8,.4,DK+1,top-1,22);continue}for(let j=0;j<m;j++)F.q(k*w+.62,(k+1)*w-.62,.06,DK+j*f+.8,DK+j*f+2.4,(k*7+j*3+bi)%11==0?48:22)}near(()=>{for(let j=1;j<m;j++)F.q(0,l,.08,DK+j*f-.06,DK+j*f+.06,8)})}
else{F.q(l*.36,l*.64,.06,DK+.6,top-.8,48);for(let j=0;j<m;j++)for(const x of[.14,.86])F.q(l*x-.7,l*x+.7,.06,DK+j*f+.8,DK+j*f+2.4,22)}});
// roof: grey standing seam over the edges, a white plant deck in the middle
const R=(a,b,y)=>v3(P(a,b),y),O=W/2+.9;quad4(R(c0,-O,top+.5),R(c0,O,top+.5),R(c1,-O,top+.5),R(c1,O,top+.5),8);for(const s of[-1,1])quad4(R(c0,s*O,top-.2),R(c1,s*O,top-.2),R(c0,s*O,top+.5),R(c1,s*O,top+.5),43);for(let a=c0+3;a<c1;a+=3.4)near(()=>quad4(R(a,-O,top+.54),R(a,O,top+.54),R(a+.16,-O,top+.54),R(a+.16,O,top+.54),43));
{const a0=c0+(c1-c0)*.22,a1=c0+(c1-c0)*.8,b=W*.3,k=cw([P(a0,b),P(a1,b),P(a1,-b),P(a0,-b)]);k.forEach((p,i)=>sheer(p,k[(i+1)%4],top+.5,top+1.7,43));lid([k],top+1.5,33);for(const t of[.3,.55])box6(...(p=>[p[0],top+1.5,p[1]])(P(a0+(a1-a0)*t,0)),2.4,1.3,1.8,5)}
// the curl and its legs
for(const s of[1,2])if(end&s){const e=s==1?c0:c1,d=s==1?-1:1,A=t=>[e+d*6*Math.sin(t),top+.5-3.4*(1-Math.cos(t))];for(let i=0;i<6;i++){const[a,y]=A(i/6*1.45),[b,z]=A((i+1)/6*1.45);quad4(R(a,-O,y),R(a,O,y),R(b,-O,z),R(b,O,z),8);quad4(R(a,-O,y-.4),R(a,O,y-.4),R(b,-O,z-.4),R(b,O,z-.4),43);for(const v of[-O,O])quad4(R(a,v,y-.4),R(b,v,z-.4),R(a,v,y),R(b,v,z),43)}const[a,y]=A(1.45),K=new Kit;for(const b of[-O+.4,-O/3,O/3,O-.4])K.beam(V(...R(e+d*3.2,b,DK-.2)),V(...R(a,b,y)),.38,.38);for(const g of K.g)put(g,31)}});
// gardens on the deck between the blocks
for(const[ax,az,bx,bz,w]of[[171,521,187,570,6],[199.6,505,212,543,6],[232.6,493,246,533,6],[214.6,556,224,585,5],[248,547,259,576,5],[265,470,287,535,5],[244,466,262,460,8]]){const l=Math.hypot(bx-ax,bz-az),n=[-(bz-az)/l*w/2,(bx-ax)/l*w/2];quad4([ax+n[0],DK+.08,az+n[1]],[ax-n[0],DK+.08,az-n[1]],[bx+n[0],DK+.08,bz+n[1]],[bx-n[0],DK+.08,bz-n[1]],12);for(let t=.12;t<1;t+=.25)D.trees.push(ax+(bx-ax)*t+n[0]*.4,az+(bz-az)*t+n[1]*.4,DK,3.4)}
{// Trinity Steps: down from the square to High Street, nearly seven metres, steeper toward the north end
const T0=[312.5,561.4],T1=[304.4,571.4],B0=[321.2,558.4],B1=[324.6,570.8],YT=48.42,yb=(s)=>gy(...lerp([B0[0]+1.6,B0[1]],[B1[0]+1.6,B1[1]],s))+.05,Y0=yb(0),Y1=yb(1),N=38,E=[];
// the treads gather either side of two landings
let t=0;for(let k=0;k<=N;k++){E.push(t);t+=k==12||k==25?3.4:1}const tot=E[N],P=(s,t,y)=>{const a=lerp(T0,T1,s),b=lerp(B0,B1,s),p=lerp(a,b,t);return[p[0],y,p[1]]},Y=(s,k)=>YT+(Y0+(Y1-Y0)*s-YT)*k/N,M=4;
lid([[[281,580],[281,567.6],[299,561],[312.4,556.4],T0,T1]],YT,13);
// the corner of the shops comes right up to the steps
{const c=cw([[297,563.6],[312.6,560.6],[321.6,557.2],[318.4,547],[300,553]]);c.forEach((a,i)=>{const F=front(a,c[(i+1)%5]),L=F.L,east=i>=0&&nor(c[(i+1)%5],a)[0]>.8,b0=east?F.g:40.5;F.q(0,L,0,b0-2,DK+.9,33);const n=Math.max(1,Math.round(L/6)),w=L/n;for(let k=0;k<n;k++){if(east){F.q(k*w+.4,(k+1)*w-.4,.05,F.g-.5,F.g+5.2,58);F.q(k*w+.8,(k+1)*w-.8,.1,F.g+.2,F.g+4.4,23)}else F.q(k*w+.8,(k+1)*w-.8,.08,YT+.2,YT+4.4,23);F.q(k*w+.5,(k+1)*w-.5,.06,YT+5.4,DK-.6,k%2?58:8)}F.box(0,L,0,.3,DK+.4,DK+.95,43)});lid([c],DK+.02,17)}
for(let k=0;k<N;k++)for(let m=0;m<M;m++){const a=m/M,b=(m+1)/M,u=E[k]/tot,v=E[k+1]/tot;quad4(P(a,u,Y(a,k)),P(b,u,Y(b,k)),P(a,u,Y(a,k+1)),P(b,u,Y(b,k+1)),k%2?21:43);quad4(P(a,u,Y(a,k+1)),P(b,u,Y(b,k+1)),P(a,v,Y(a,k+1)),P(b,v,Y(b,k+1)),k==12||k==25?13:33)}
// stone side walls and four runs of rail
for(const s of[0,1]){const h=s?.2:1,K=new Kit;for(const[a,b]of[[0,.36],[.36,.68],[.68,1]]){const k=t=>{let i=0;while(i<N&&E[i]/tot<t)i++;return Y(s,i)};K.beam(V(...P(s,a,k(a)+.1)),V(...P(s,b,k(b)+.1)),.6,h+1)}for(const q of K.g)put(q,46);const n=8;for(let i=0;i<n;i++){const a=P(s,i/n,0),b=P(s,(i+1)/n,0);sheer([a[0],a[2]],[b[0],b[2]],40.5,YT+(Y(s,N)-YT)*(i+.6)/n,46)}}
{const K=new Kit,yy=(s,t)=>{let i=0;while(i<N&&E[i]/tot<t)i++;return Y(s,i)};for(const s of[.04,.35,.65,.96])for(const[a,b]of[[.01,E[12]/tot],[E[13]/tot,E[25]/tot],[E[26]/tot,.99]]){const p=V(...P(s,a,yy(s,a)+1)),q=V(...P(s,b,yy(s,b)+1));K.beam(p,q,.1,.1);for(const t of[a,(a+b)/2,b])K.beam(V(...P(s,t,yy(s,t))),V(...P(s,t,yy(s,t)+1)),.08,.08)}for(const q of K.g)put(q,24)}
for(let i=0;i<16;i++){const s=.1+.8*hash(i,3),t=hash(i,7);let k=0;while(k<N&&E[k]/tot<t)k++;const p=P(s,t,Y(s,k)+.05);D.folk.push(...p)}crowd(296.5,569.2,2.4,8);crowd(327,565,4,8)}
{// the cinema block at the head of the steps: blind panels over a glass foyer
const r=ring(D.b[601][4]),R=cw(r),top=66.6;R.forEach((a,i)=>{const F=front(a,R[(i+1)%R.length]),L=F.L,g=F.g,c=Math.max(1,Math.round(L/4.6)),w=L/c;F.q(0,L,.25,g-2,top,5);for(let k=0;k<c;k++)for(let y=g+5.4,j=0;y<top-1;y+=3.7,j++)F.q(k*w+.12,(k+1)*w-.12,.3,y,Math.min(top-.6,y+3.5),(k*3+j*2+i)%7==0?43:47);if(L>3){F.q(.3,L-.3,.32,g+.2,g+4.6,23);near(()=>{for(let k=0;k<=c*2;k++){const x=.3+(L-.6)*k/(c*2);F.q(x-.06,x+.06,.36,g+.2,g+4.6,24)}})}F.box(0,L,.25,.75,g+4.6,g+5.2,33);F.box(0,L,.1,.6,top-.3,top+.5,43)});lid([R],top,8);for(let i=0;i<7;i++)box6(293+i*4.6,top,600.5-i*1.6,3,1.5,2.4,43);
for(const i of R.keys()){const F=front(R[i],R[(i+1)%R.length]);if(F.L>30&&nor(R[(i+1)%R.length],R[i])[1]<-.5){const w=width('VUE',2.6);F.q(4,w+6,.4,F.g+11,F.g+15,24);words(F.at(.46),5,F.g+11.7,2.6,33,'VUE')}}}
{// High Street: narrow Victorian and later shop fronts along both pavements
const v=(w,h,s,c,o)=>[w,h,s,c,{kind:'vic',deep:7,...o}];
row([333.4,515.6],[339.9,546.4],[v(7,9.6,42,31,{chim:1}),v(6,10.4,44,24,{gable:1}),v(6.5,8.8,33,61),v(6,10,0,22,{chim:1}),v(6,9.2,45,16)]);row([340.2,547.4],[343.8,564.6],[v(9,9.8,1,24,{gable:1,chim:1}),v(8.6,10.6,0,31)]);
row([346,576.6],[351.6,602.4],[v(6.4,9.4,44,32,{chim:1}),v(6.4,10.2,42,24,{gable:1}),v(6.6,9,33,22),v(6.6,9.8,45,31,{chim:1})]);
row([366.4,664.8],[372.2,693.2],[v(9.4,9.8,0,24,{chim:1}),v(9.4,11.4,42,16,{gable:1}),v(9.6,9.2,44,61)]);
row([343.9,665],[338.6,640.4],[v(8,10,0,22),v(8.4,11,42,31,{gable:1,chim:1}),v(8.2,9.6,33,24)]);row([337.6,636.4],[334,619.6],[v(8.6,10.2,45,32,{chim:1}),v(8.6,9.4,44,24)]);
{const F=front([314,454.8],[330,498.9]);for(let k=0;k<5;k++)shopf(F,F.L*k/5+.2,F.L*(k+1)/5-.2,.1,[31,24,16,22,61][k],{hang:0});for(let i=0;i<=10;i++){const x=F.L*i/10,p=F.P(x,2.2),y=gy(...p);box6(p[0],y-.4,p[1],.3,3.8,.3,24)}quad4(v3(F.P(0,.2),F.g+4.3),v3(F.P(F.L,.2),F.g+4.3),v3(F.P(0,2.5),F.g+3.6),v3(F.P(F.L,2.5),F.g+3.6),8)}
for(const[x,z]of[[331.8,522],[335.2,538],[338.6,554],[346,588],[348.6,600],[366,676],[336.8,626],[341.8,650]])crowd(x,z,1.5,4)}
{// Halo, a tilted ring of blown-up steel, in the middle of the square
const x=257,z=593,g=gy(x,z),K=new Kit,p=i=>{const t=i/20*6.2832;return V(x+Math.cos(t)*4.1,g+5.6+Math.sin(t)*2.1,z+Math.sin(t)*3.5)};for(let i=0;i<20;i++)K.beam(p(i),p(i+1),1.05,1.05);for(const i of[2,9,15]){const a=p(i);K.beam(V(x+(a.x-x)*.8,g-.3,z+(a.z-z)*.8),a,.7,.7)}for(const q of K.g)put(q,59);crowd(x,z,15,34);crowd(268,585,8,12)}
}
{// ---------- Gateshead's concrete: slabs and towers with floor bands, balconies, blind end walls and lift housings ----------
D.slabs.forEach(([cx,cz,L,W,an,lo,top,tw],bi)=>{const u=[Math.cos(an),Math.sin(an)],n=[-u[1],u[0]],P=(a,b)=>[cx+u[0]*a+n[0]*b,cz+u[1]*a+n[1]*b],R=(a,b)=>[P(-a,b),P(a,b),P(a,-b),P(-a,-b)],r=R(L/2,W/2),g0=Math.min(...r.map(p=>gy(...p))),wall=[4,8,4,3][bi%4],fl=2.85;
r.forEach((a,i)=>{const b=r[(i+1)%4],F=front(a,b),l=F.L,g=Math.max(F.g,g0),m=Math.max(2,Math.floor((top-g-3.4)/fl)),y0=g+3.4,h=(top-y0)/m,end=i%2==1;F.q(0,l,0,g0-2,top,wall);
if(end){F.q(l/2-1.1,l/2+1.1,.06,y0,top-1,43);near(()=>{for(let j=0;j<m;j++){F.q(l/2-.8,l/2+.8,.1,y0+j*h+.8,y0+j*h+2,22);F.q(0,l,.05,y0+j*h-.06,y0+j*h+.06,43)}});return}
F.q(.3,l-.3,.06,g+.2,g+2.9,24);const c=Math.max(2,Math.round(l/3.5)),w=l/c;for(let j=0;j<m;j++){const y=y0+j*h;F.box(0,l,0,.22,y-.3,y+.62,8,8);for(let k=0;k<c;k++){const bal=(k+bi)%4==1;if(bal){F.q(k*w+.2,(k+1)*w-.2,.05,y+.62,y+h-.35,24);F.box(k*w+.1,(k+1)*w-.1,.2,1.25,y-.2,y+.95,tw?[43,58,61][bi%3]:43,8)}else{F.q(k*w+.45,(k+1)*w-.45,.05,y+.7,y+h-.42,22);near(()=>F.q((k+.5)*w-.06,(k+.5)*w+.06,.09,y+.7,y+h-.42,33))}}}
for(let k=0;k<=c;k+=2)F.box(Math.max(0,k*w-.22),Math.min(l,k*w+.22),0,.42,g-.5,top,wall,wall)});
lid([r],top,43);r.forEach((a,i)=>sheer(a,r[(i+1)%4],top,top+.9,8));const q=R(tw?L*.2:L*.09,W*.26);for(const o of tw?[0]:[-L*.28,L*.28]){const k=q.map(p=>[p[0]+u[0]*o,p[1]+u[1]*o]);k.forEach((a,i)=>sheer(a,k[(i+1)%4],top,top+3.3,4));lid([k],top+3.3,5)}
crowd(...P(0,W/2+4),6,3)})}
{// the long works: rows of north lights over the sheds
const r=ring_=>{const q=[];for(let i=0;i<ring_.length;i+=2)q.push([ring_[i],ring_[i+1]]);return q};for(const id of[0,4,1]){const q=r(D.b[id][4]),y=D.b[id][1],c=mid(q),u=[.3,.954],n=[-u[1],u[0]];for(let v=-90;v<=90;v+=9)for(let t=-130;t<130;t+=7.5){const p=(a,b)=>[c[0]+u[0]*(t+a)+n[0]*(v+b),c[1]+u[1]*(t+a)+n[1]*(v+b)],A=p(0,-3.1),B=p(5.4,-3.1),E=p(0,3.1),H=p(5.4,3.1);if([A,B,E,H].every(z=>inp(z,q))&&!(id==0&&[4,1].some(k=>inp(p(2.7,0),r(D.b[k][4]))))){const m0=p(0,0),m1=p(5.4,0);quad4(v3(A,y+.06),v3(B,y+.06),v3(m0,y+1.5),v3(m1,y+1.5),33);quad4(v3(m0,y+1.5),v3(m1,y+1.5),v3(E,y+.06),v3(H,y+.06),34)}}}}
{// people out in the town: Jackson Street, West Street, the Interchange, High Street and down on the quay
for(const[x,z,k,m]of[[190,712,5,8],[215,706,4,7],[245,699,4,8],[275,692,4,8],[305,686,3,7],[332,680,3,6],[156,600,4,6],[158,640,4,7],[165,676,4,7],[172,706,4,6],[150,560,4,5],[146,520,3,5],[345,640,3,7],[338,600,3,6],[331,560,3,6],[352,690,3,9],[358,706,3,8],[366,738,3,9],[374,770,3,7],[384,812,2,6],[392,850,2,6],[250,610,5,8],[215,611,3,8],[185,616,3,6],[275,640,5,8],[280,665,5,6],[128,440,4,5],[112,470,4,5],[90,300,3,4],[0,290,2,5],[-15,290,2,4],[122,425,3,5],[108,402,3,5],[430,-120,9,12],[470,-108,9,14],[390,-100,6,8],[250,-24,7,8],[230,95,8,10],[300,68,6,8],[90,628,5,7],[95,690,6,10],[120,700,6,10]])crowd(x,z,k,m)}
{// ---------- the corner by the Hancock: Claremont Buildings (teahouse and Farrell Centre), the white university block stuck on its side, and the old stone house behind ----------
const Y=45.7,A=[[-440.3,-1263],[-453,-1283],[-462,-1277],[-447,-1253.4]],R1=42,B1=0,y1=Y+3.6,y2=Y+8.1,y3=Y+11.8,y4=Y+13.2,
ped=(F,x,w,o,y,s)=>{for(let i=0;i<4;i++){const a=Math.PI*i/4,b=Math.PI*(i+1)/4;raw([...v3(F.P(x+Math.cos(a)*w/2,o),y+Math.sin(a)*w*.28),...v3(F.P(x+Math.cos(b)*w/2,o),y+Math.sin(b)*w*.28),...v3(F.P(x,o),y)],s)}},
dormer=(F,x)=>{const w=1.45,Z=(t,o,y)=>v3(F.P(x+t,o),y);F.box(x-w,x+w,-.5,.18,y3+.2,y4+.5,0,0);F.q(x-.62,x+.62,.22,y3+.55,y4+.35,33);F.q(x-.5,x+.5,.26,y3+.65,y4+.25,22);
for(const o of[.18])raw([...Z(-w,o,y4+.5),...Z(w,o,y4+.5),...Z(0,o,y4+3)],0);for(const k of[-1,1])quad4(Z(k*w,.25,y4+.5),Z(0,.25,y4+3),Z(k*w,-3,y4+.5),Z(0,-3,y4+3),5);F.box(x-.62,x+.62,-.25,.32,y4+2,y4+3.1,45,45);F.box(x-.36,x+.36,-.2,.3,y4+3.1,y4+3.6,45,45);const p=F.P(x,.05);taper(p[0],p[1],.26,.1,y4+3.6,y4+4.2,45,6)},
side=(a,b,bays,dorm)=>{const F=front(a,b),L=F.L;F.q(0,L,0,Y-2,y2,R1);F.q(0,L,0,y2,y4,B1);F.box(0,L,0,.3,y1-.1,y1+.25,24,24);F.box(0,L,0,.38,y2-.25,y2+.1,40,40);F.box(0,L,0,.55,y3-.2,y3+.18,40,40);F.box(0,L,-.1,.22,y4-.15,y4+.1,40,40);
for(let x=.6;x<L-.5;x+=.62)near(()=>F.q(x,x+.28,.05,y3+.45,y4-.35,45));
let x=0;bays.forEach(([w,k])=>{const x1=x+w;for(const e of[x,x1]){const c=Math.min(L-.3,Math.max(.3,e));F.box(c-.3,c+.3,0,.26,Y-1.5,y2-.25,58,58);F.box(c-.24,c+.24,0,.2,y2+.1,y3-.2,40,40);F.box(c-.36,c+.36,0,.34,y1-.2,y1+.45,40,40)}
F.q(x+.35,x1-.35,.06,F.g+.1,y1-.1,k==2?24:23);near(()=>{const m=Math.max(2,Math.round(w/1.4));for(let i=1;i<m;i++)F.q(x+.35+(w-.7)*i/m-.05,x+.35+(w-.7)*i/m+.05,.1,F.g+.1,y1-.1,k?17:33);F.q(x+.35,x1-.35,.1,F.g+2.35,F.g+2.45,k?17:33)});
if(!k){F.q(x+.42,x1-.42,.08,y1+.45,y2-.55,33);const m=2,p=(w-1.1)/m;for(let i=0;i<m;i++){F.q(x+.55+i*p+.06,x+.55+(i+1)*p-.06,.12,y1+.6,y1+2.45,22);F.q(x+.55+i*p+.06,x+.55+(i+1)*p-.06,.12,y1+2.58,y2-.68,23)}}
else for(const t of[.3,.7])sash(F,x+w*t,y1+.95,.95,2.3,.02);
const n=k||w>3.6?2:1;for(let i=0;i<n;i++){const c=x+w*(n==1?.5:i?.71:.29);sash(F,c,y2+.55,.95,2.1,.02);F.box(c-.78,c+.78,0,.26,y2+2.78,y2+2.92,40,40);ped(F,c,1.5,.2,y2+2.92,40)}
x=x1});dorm.forEach(t=>dormer(F,t));return F};
const N=side(A[0],A[1],[[3.9,0],[3.2,0],[3.35,0],[3.35,0],[4.85,1],[5.05,1]],[2.1,5.4,16.6,20.4]);
side(A[3],A[0],[[5.9,0],[5.8,0]],[2.7,5.85,9]);
side(A[2],A[3],[[4.6,1],[4.6,1],[4.7,0],[4.7,0],[4.7,0],[4.66,0]],[2.6,6.6,16.2,20.8,25.2]);
{const F=front(A[1],A[2]);F.q(0,F.L,0,Y-1,y4,45)}
{const F=N;F.box(14,18.4,.05,.34,y1-.65,y1+.3,24,24);F.box(18.8,23.4,.05,.34,y1-.65,y1+.3,24,24);const w=width('FARRELL CENTRE',.38);words(F.at(.4),21.1-w/2,y1-.36,.38,33,'FARRELL CENTRE');words(F.at(.4),14.7,y1-.36,.38,33,'ENTRANCE');F.box(.45,6.95,.05,.36,y1-.42,y1+.25,24,24);words(F.at(.42),.62,y1-.28,.38,32,'CLAREMONT');words(F.at(.42),4.32,y1-.28,.38,32,'TEAHOUSE')}
// slate roof set down behind the parapet, exactly over the walls beneath it
{const c=(u,v)=>{const m=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];return m(m(A[0],A[1],u),m(A[3],A[2],u),v)},lo=[[.02,.03],[.985,.03],[.985,.97],[.02,.97]].map(q=>c(...q)),hi=[[.14,.36],[.94,.36],[.94,.64],[.14,.64]].map(q=>c(...q));lid([A],y4-.35,8);lo.forEach((a,i)=>{const b=lo[(i+1)%4];quad4(v3(a,y4-.3),v3(b,y4-.3),v3(hi[i],y4+2.6),v3(hi[(i+1)%4],y4+2.6),5)});lid([hi],y4+2.6,5);
for(const[u,v,w]of[[.36,.42,1.7],[.58,.42,1],[.68,.5,2.4],[.97,.3,1.6],[.3,.7,1.6]]){const p=c(u,v);box6(p[0],y4,p[1],w,4.1,1.1,45);box6(p[0],y4+4.1,p[1],w+.3,.3,1.4,40);near(()=>{for(const t of[-.3,.3])taper(p[0]+t*w*.8,p[1],.17,.14,y4+4.4,y4+5,42,6)})}}
// domed turrets on the two corners that face Barras Bridge
for(const[p,q]of[[A[0],A[2]],[A[3],A[1]]]){const l=Math.hypot(p[0]-q[0],p[1]-q[1]),x=p[0]+(p[0]-q[0])/l*.25,z=p[1]+(p[1]-q[1])/l*.25,r=1.45,ringq=(r_,a,b,ya,yb,s,f)=>{for(let i=0;i<8;i++){const t0=(i+.5+f)/8*6.2832,t1=(i+1.5-f)/8*6.2832,m=(i+1)/8*6.2832,h=r_*Math.cos(Math.PI/8),P=t=>{const k=h/Math.cos(t-m);return[x+Math.cos(t)*k,z+Math.sin(t)*k]};sheer(P(t1),P(t0),ya,yb,s)}};
taper(x,z,.3,r,Y+2.7,y1+.7,40);taper(x,z,r,r,y1+.7,y4+2.6,0);for(const y of[y1+.7,y2-.2,y3-.15,y4+2.35])taper(x,z,r+.22,r+.28,y,y+.32,40);for(const[a,b]of[[y1+1.4,y2-.6],[y2+.6,y3-.6],[y3+.6,y4+1.9]]){ringq(r+.05,0,0,a,b,33,.17);ringq(r+.09,0,0,a+.12,b-.12,22,.25)}
let py=y4+2.67,pr=r+.2;for(const[dr,dy]of[[.97,.6],[.86,.7],[.62,.6],[.32,.4]]){const nr=(r+.2)*dr;taper(x,z,pr,nr,py,py+dy,47);pr=nr;py+=dy}taper(x,z,.34,.3,py,py+.7,33,6);taper(x,z,.42,.05,py+.7,py+1.3,47,6);taper(x,z,.05,.04,py+1.3,py+2.3,24,4)}
// the plain white block, two strips of dark window and a glazed ground floor, with its plant cage on the roof
{const W=[[-453,-1283],[-460.5,-1295.5],[-470.5,-1288.5],[-462,-1277]],t=Y+11;W.forEach((a,i)=>{const F=front(a,W[(i+1)%4]),L=F.L;F.q(0,L,0,Y-1.5,t,33);F.box(0,L,-.1,.12,t-.25,t+.15,4,4);if(i==0||i==2){const n=2,w=(L-2.6)/n;for(let j=0;j<n;j++){const x=1+j*(w+.6);F.q(x,x+w,.05,y1+.9,t-1.5,24);for(let f=0;f<2;f++)for(let k=0;k<3;k++)F.q(x+.12+k*w/3,x+(k+1)*w/3-.08,.09,y1+1.05+f*3.05,y1+3.1+f*3.05,22);F.q(x,x+w,.05,F.g+.35,y1-.1,24);for(let k=0;k<3;k++)F.q(x+.1+k*w/3,x+(k+1)*w/3-.08,.09,F.g+.5,y1-.8,j?61:22)}}else if(i==1)for(const f of[4.7,7.9])F.q(L-4,L-1.4,.05,Y+f,Y+f+1.7,22);near(()=>{for(const y of[y1+.3,y1+3.8,t-1.2])F.q(0,L,.04,y-.03,y+.03,4)})});lid([W],t,8);
const c=mid(W),Q=[[0,1],[1,2],[2,3],[3,0]].map(([i])=>[c[0]+(W[i][0]-c[0])*.45,c[1]+(W[i][1]-c[1])*.45]);Q.forEach((a,i)=>sheer(a,Q[(i+1)%4],t,t+1.9,59));lid([Q],t+1.9,43)}
// the old stone house at the back
{const H=[[-466.8,-1291.2],[-474.5,-1303.8],[-481.5,-1299],[-472.2,-1287.3]],e=Y+10.3,c=mid(H),k=(p,f)=>[c[0]+(p[0]-c[0])*f,c[1]+(p[1]-c[1])*f];H.forEach((a,i)=>{const b=H[(i+1)%4],F=front(a,b),n=Math.max(2,Math.round(F.L/3.2));F.q(0,F.L,0,Y-1.5,e,45);F.box(0,F.L,0,.25,e-.25,e+.1,40,40);if(i!=3)for(let j=0;j<n;j++)for(const f of[1.5,4.7,7.6])sash(F,(j+.5)*F.L/n,F.g+f,1,f>7?1.3:1.8,.02);const o=[k(a,1.05),k(b,1.05)],u=[m2(H[3],H[0],H[1],H[2],i),m2(H[3],H[0],H[1],H[2],i+1)];quad4(v3(o[0],e+.1),v3(o[1],e+.1),v3(u[0],e+3.3),v3(u[1],e+3.3),5)});
function m2(a,b,c1,d,i){const p=[(a[0]+b[0])/2,(a[1]+b[1])/2],q=[(c1[0]+d[0])/2,(c1[1]+d[1])/2],t=[.3,.7][[0,1,1,0,0][i]];return[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]}
for(const f of[.32,.68]){const p=[H[0][0]*(1-f)/2+H[3][0]*(1-f)/2+(H[1][0]+H[2][0])*f/2,(H[0][1]+H[3][1])*(1-f)/2+(H[1][1]+H[2][1])*f/2];box6(p[0],e+2.4,p[1],1.5,2.4,1,42)}
const F=front([-461.6,-1297],[-469.5,-1309.5]);F.box(0,F.L,-.35,0,F.g-.8,F.g+2,1,40)}
crowd(-441,-1256,3,7);crowd(-456,-1266,3,5)}

// ---------- Newcastle University north of Claremont Road and across the Great North Road
{const area=r=>r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-q[0]*p[1]},0),turn=r=>{const c=cw(r);return c};
// a whole building from its outline: rows of sashes, arches or shops below, a cornice, and a slate roof drawn in to the middle
const house=(r0,top,o={})=>{const r=turn(r0),s=o.s??0,t=o.t??40,g0=Math.min(...r.map(p=>gy(...p))),n=o.n??3,c0=mid(r);r.forEach((a,i)=>{const b=r[(i+1)%r.length],F=front(a,b),L=F.L,g=F.g,H=top-g,gh=o.gh??4.4,fl=(H-gh-.9)/(n-1);F.q(0,L,0,g0-1.5,top,s);F.q(0,L,.06,g0-1.4,g+.6,21);
const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],shop=o.shop&&o.shop(m,F);if(L>2.4){const c=Math.max(1,Math.round(L/(o.pitch??3)));if(shop)shopf(F,.3,L-.3,.05,[24,16,31,22][i%4],{hang:0});
for(let k=0;k<c;k++){const x=L*(k+.5)/c,w=Math.min(1.25,L/c-.9),d=k==(c>>1)&&!shop&&L>7;if(!shop){if(o.arch){arch(F,x,g+(d?0:1),w+.8,gh-2.6-(d?-1:0),.05,t);arch(F,x,g+(d?0:1.1),w+.4,gh-2.7-(d?-1:0),.09,d?24:22);if(!d)near(()=>{F.q(x-.05,x+.05,.13,g+1.1,g+gh-.7,33);F.q(x-w/2-.2,x+w/2+.2,.13,g+2.2,g+2.3,33)})}else if(d)F.q(x-.65,x+.65,.06,g,g+2.7,24);else sash(F,x,g+1,w,2,0,o.fr??33)}
for(let j=0;j<n-1;j++){const y=g+gh+.6+j*fl,h=Math.min(2.3,fl-1.3);if(o.round&&j==n-2){arch(F,x,y,w+.35,h-w/2+.1,.05,t);arch(F,x,y+.05,w,h-w/2,.09,22);near(()=>F.q(x-.05,x+.05,.13,y,y+h,33))}else sash(F,x,y,w,h,0,o.fr??33);if(o.ped&&j==0)near(()=>F.box(x-w/2-.35,x+w/2+.35,0,.4,y+h+.2,y+h+.45,t))}}
if(o.pil)for(let k=0;k<=c;k++){const x=L*k/c;F.box(Math.max(0,x-.3),Math.min(L,x+.3),0,.25,g+gh,top-.5,t)}}
F.box(-.05,L+.05,0,.22,g+gh-.15,g+gh+.2,t);F.box(-.25,L+.25,-.3,.55,top-.5,top,t);F.box(-.1,L+.1,-.35,.12,top,top+(o.par??.7),s)});
const y=top+.15,k=o.in??.5,rh=o.rh??3.2,I=r.map(p=>[p[0]+(c0[0]-p[0])*.05,p[1]+(c0[1]-p[1])*.05]),J=r.map(p=>[p[0]+(c0[0]-p[0])*k,p[1]+(c0[1]-p[1])*k]);if(o.flat)lid([r],top,o.flat);else{I.forEach((p,i)=>{const j=(i+1)%r.length;quad4(v3(p,y),v3(I[j],y),v3(J[i],y+rh),v3(J[j],y+rh),o.rs??5)});lid([J],y+rh,o.rs??5)}
for(const[a,b]of o.chim??[]){const x=r0[a],q=[x[0]+(c0[0]-x[0])*b,x[1]+(c0[1]-x[1])*b];box6(q[0],top,q[1],1.3,rh+2.2,1.3,o.cs??s);box6(q[0],top+rh+2.2,q[1],1.7,.3,1.7,t);near(()=>{for(const e of[-.35,.35])taper(q[0]+e,q[1],.2,.17,top+rh+2.5,top+rh+3.3,58,6)})}};
{// The Central, 1854: a flattened wedge of coursed stone in the fork of Half Moon Lane
const r=[[79.6,286.8],[96.6,286.6],[107.3,271.6],[104.2,269]];house(r,36.6,{n:3,s:66,t:40,pitch:2.7,arch:1,gh:4.6,round:0,ped:1,rh:2.2,in:.55,chim:[[1,.35],[3,.45],[0,.45]],cs:41});
const F=front([96.6,286.6],[107.3,271.6]),w=width('THE CENTRAL',1);F.q(F.L/2-w/2-.4,F.L/2+w/2+.4,.3,F.g+4.75,F.g+6.05,24);words(F.at(.36),F.L/2-w/2,F.g+4.9,1,32,'THE CENTRAL')}
const beam=(a,b,w,s)=>put(new Kit().beam(V(...a),V(...b),w).g[0],s);
const ringF=(r0,top,s,fn,roof=8,par=.7)=>{const r=turn(r0),g0=Math.min(...r.map(p=>gy(...p)));r.forEach((a,i)=>{const F=front(a,r[(i+1)%r.length]);F.q(0,F.L,0,g0-1.5,top,s);if(par)F.box(0,F.L,-.35,.08,top-par*.2,top+par,s);fn&&fn(F,i,g0)});lid([r],top,roof);return r};
const tri=(a,b,c,s)=>raw([...a,...b,...c],s);
// Stephenson Building: a glass prow to the roundabout under a big timber eave, folded diamond cladding down Claremont Road
{const R=[[-650,-1516],[-597,-1484.5],[-547,-1531],[-573,-1579],[-632,-1541]],top=73.6,y0=gy(-650,-1516),H=top-y0,W=5.6,D=5.2;
R.forEach((a,i)=>{const F=front(a,R[(i+1)%5]),L=F.L,g=Math.min(F.g,gy(...F.P(L/2,1)));F.q(0,L,0,g-2,top,i==2?17:48);const n=5;
if(i!=2)for(let k=1;k<n;k++){F.box(0,L,0,.18,g+(top-g)*k/n-.35,g+(top-g)*k/n+.35,33)}near(()=>{const m=Math.round(L/3);if(i!=2)for(let k=0;k<=m;k++)F.q(L*k/m-.06,L*k/m+.06,.2,g,top,47)});
if(i==2)for(let f=0;f<5;f++)for(let k=0,m=Math.round(L/5);k<m;k++)F.q(L*k/m+.7,L*(k+1)/m-.7,.06,g+1+f*(top-g-1)/5,g+3.4+f*(top-g-1)/5,22);
if(i<2){const cut=x=>i?g+4.6:Math.max(g+4.6,top-.5-(x-5)/(L*.5)*(H-5));for(let j=0;j*D/2<top-g;j++)for(let k=-1;k<L/W+1;k++){const cx=(k+(j%2)/2)*W,cy=top-j*D/2;if(cy<cut(cx)+D/2.6||cx-W/2>L-.2||cx+W/2<.2)continue;const X=x=>Math.max(0,Math.min(L,x)),P=(x,y,o)=>v3(F.P(X(x),o),Math.min(top,y)),h=hash(k*7.3+i,j*3.1),l=P(cx-W/2,cy,.15),r=P(cx+W/2,cy,.15),t=P(cx,cy+D/2,.15),b=P(cx,cy-D/2,.15),m=P(cx,cy,h<.16?.15:.75),c=[[3,17],[17,45],[40,17],[3,45]][h*4|0];if(h<.13){tri(l,m,t,22);tri(l,b,m,c[1]);tri(t,m,r,22);tri(m,b,r,c[0])}else{tri(l,m,t,c[0]);tri(l,b,m,c[1]);tri(t,m,r,c[0]);tri(m,b,r,c[1])}}}});
// roof slab reaching out over the prow
const o=[[-657,-1517.5],[-596.5,-1481.5],[-544.5,-1531],[-572.5,-1582],[-636,-1547]];o.forEach((a,i)=>sheer(a,o[(i+1)%5],top,top+.9,20));lid([o],top+.02,20);lid([o],top+.9,8);
const u=[.86,.51],v=[.51,-.86],P=(a,b)=>[-611+u[0]*a+v[0]*b,-1529+u[1]*a+v[1]*b];for(let k=0;k<6;k++)for(let j=0;j<4;j++){const a=2+k*6.2,b=2+j*7,q=[P(a,b),P(a+4.8,b),P(a+4.8,b+6),P(a,b+6)],y=top+.9;sheer(q[0],q[1],y,y+.4,3);quad4(v3(q[0],y+.4),v3(q[1],y+.4),v3(q[3],y+2.4),v3(q[2],y+2.4),23);sheer(q[2],q[3],y,y+2.4,3)}
for(let j=0;j<3;j++){const a=-19,b=-9+j*6.5,q=[P(a,b),P(a+15,b),P(a+15,b+5),P(a,b+5)];lid([q],top+1.3,52)}
for(const[a,b,w,h]of[[-17,18,7,2.6],[-6,27,5,2.2],[-8,14,5,1.8]]){const p=P(a,b);box6(p[0],top+.9,p[1],w,h,5,43)}
for(const t of[.12,.34]){const p=[-650*(1-t)-632*t-3.2,-1516*(1-t)-1541*t-2];taper(p[0],p[1],.35,.35,gy(...p)-1,top,3)}}
// the two Ridley Buildings: a grey concrete grid over a dark ground floor
const grid=(r0,top,n,fr,o={})=>{const r=ringF(r0,top,47,(F,i,g0)=>{const L=F.L,b=g0+3.2,f=(top-b)/n,m=Math.max(1,Math.round(L/3.1));for(let k=0;k<=n;k++)F.box(0,L,0,.75,b+k*f-.28,b+k*f+.3,fr);for(let k=0;k<n;k++){F.q(0,L,.12,b+k*f+.3,b+k*f+1.05,o.sp??fr);F.q(0,L,.12,b+k*f+1.05,b+(k+1)*f-.28,22);for(let c=0;c<m;c++){const h=hash(F.P(c)[0]+k*5,c+k*2.7);if(h<.42)F.q(L*c/m+.25,L*(c+.5)/m,.2,b+(k+1)*f-.35-h*3.2,b+(k+1)*f-.28,33)}}for(let c=0;c<=m;c++)F.box(Math.max(0,L*c/m-.16),Math.min(L,L*c/m+.16),0,.7,b,top,fr);for(let c=0;c<m;c+=2)F.q(L*c/m+.6,L*(c+1)/m-.2,.08,F.g+.6,b-.6,23)},8,.5);return r};
grid([[-754,-1553],[-760,-1541],[-727,-1524.5],[-738,-1500],[-721,-1492.5],[-703,-1527]],73,5,4);box6(-742,73,-1540.5,11,3.4,8,43);taper(-729,-1531,1.1,1,73,81,47,10);box6(-721,73,-1511,8,1.6,5,43);
grid([[-801,-1552],[-807,-1540],[-755,-1512.5],[-748,-1527]],73,6,33,{sp:3});box6(-764,73,-1522,8,2.8,7,3);box6(-786,73,-1538,14,1.2,5,8);
// Robinson Library: dark brick, tall slit windows in pairs, thin stone shelves between the floors, white roof
ringF([[-356.4,-1475.6],[-362.5,-1447.8],[-350.4,-1427.8],[-343.8,-1429],[-337.6,-1424.8],[-309.4,-1442.4],[-309,-1451.6],[-280.8,-1468.4],[-286.4,-1480.8],[-315.7,-1489.6],[-329,-1485],[-336,-1488.4]],65,2,(F,i,g0)=>{const L=F.L,g=g0;if(L<7)return;const f=(65-g-3.6)/3,m=2*Math.floor((L-2)/3.4);for(let k=0;k<3;k++){const y=g+3.6+k*f;for(let c=0;c<m;c++){const x=1.2+(L-2.4)*((c>>1)+.5)/(m/2)+(c%2?.68:-.68);F.q(x-.44,x+.44,.05,y+.35,y+f-.75,24);F.q(x-.32,x+.32,.09,y+.5,y+f-.85,hash(c>>1,k+i)<.22?32:22)}F.box(.5,L-.5,.05,.4,y+f-.72,y+f-.5,4)}for(let c=0;c<m;c+=2){const x=1.4+(L-2.8)*(c+.5)/m;F.q(x-.7,x+1.6,.05,F.g+.8,F.g+2.9,22)}
const m_=F.P(L/2);if(L>18&&m_[0]<-340&&m_[1]<-1480){const s='PHILIP ROBINSON LIBRARY',w=width(s,.95),e=L-3.2;F.q(e-12,e,.12,F.g-.2,F.g+3.1,24);for(let x=e-11.4;x<e-.6;x+=1.5)F.q(x,x+1.25,.16,F.g,F.g+2.9,22);F.box(e-13,e+.9,.1,1.5,F.g+3.1,F.g+4.2,2,8);F.box(e-13,e-12.1,.1,1.4,F.g-.5,F.g+3.2,2);words(F.at(1.56),e-12.7,F.g+3.35,.62,33,s);F.box(3,6.4,.1,.3,60.6,63.6,33);F.q(3.4,6,.34,61,63.2,61)}},3,.8);
// Devonshire Building: a steel ribbed curve on the south, turquoise end wall with portholes, silver and terracotta behind
{const C0=[-482,-1462.5],u=[.961,-.276],v=[.276,.961],P=(a,b)=>[C0[0]+u[0]*a+v[0]*b,C0[1]+u[1]*a+v[1]*b],g=Math.min(...[[-21,-13],[21,-13],[21,13],[-21,13]].map(q=>gy(...P(...q)))),T=79.5,A=22,N=10,cv=(t,o=0)=>{const w=t*Math.PI/2;return[-6+Math.sin(w)*(18+o),g+2+Math.cos(w)*(T-g-2+o)]};
const slot=k=>k%4==3?22:48;for(let k=0;k<N;k++){const[b0,y0]=cv(k/N),[b1,y1]=cv((k+1)/N);quad4(v3(P(-A,b1),y1),v3(P(A,b1),y1),v3(P(-A,b0),y0),v3(P(A,b0),y0),k<2?59:slot(k))}
for(const s of[-1,1]){const w=(b,y)=>v3(P(s*A,b),y);for(let k=0;k<N;k++){const[b0,y0]=cv(k/N),[b1,y1]=cv((k+1)/N),q=[w(b0,g-1),w(b1,g-1),w(b0,y0),w(b1,y1)];s>0?quad4(q[1],q[0],q[3],q[2],22):quad4(q[0],q[1],q[2],q[3],48)}}
const bx=(a0,a1,b0,b1,y0,y1,s,t=8)=>{const q=[P(a0,b1),P(a1,b1),P(a1,b0),P(a0,b0)];q.forEach((p,i)=>sheer(p,q[(i+1)%4],y0,y1,s));lid([q],y1,t)};
bx(-A,A,-12.5,-5.9,g-1.5,T-1.5,59);bx(-A-.3,A+.3,-12.8,-5.6,g-1.5,g+4.6,42);bx(A-.5,A+2.6,-5.6,1.6,g-1.5,T+.8,48);bx(A-.5,A+1.6,-12.9,-5.6,g+4.6,T-3,59);
{const F=front(P(A+2.6,1.6),P(A+2.6,-5.6)),L=F.L;for(let k=0;k<5;k++){const y=g+5.6+k*4.4,pts=n=>[...Array(12)].map((_,i)=>[L/2+Math.cos(i/12*6.283)*n,y+Math.sin(i/12*6.283)*n]);for(const[n,o,s]of[[1.05,.05,33],[.78,.09,22]]){const p=pts(n);for(let i=0;i<12;i++){const a=p[i],b=p[(i+1)%12];tri(v3(F.P(L/2,o),y),v3(F.P(a[0],o),a[1]),v3(F.P(b[0],o),b[1]),s)}}}F.q(L/2-1.6,L/2+1.6,.06,F.g,F.g+3,22)}
{const F=front(P(A,-12.6),P(-A,-12.6));for(let k=0;k<6;k++)for(let i=0;i<11;i++)F.q(i*4+.7,i*4+3.3,.4,g+1+k*3.9,g+2.7+k*3.9,22)}
for(let a=-A;a<=A;a+=A/5.5)for(let k=0;k<N;k++){const[b0,y0]=cv(k/N,1.5),[b1,y1]=cv((k+1)/N,1.5),p=P(a,b0),q=P(a,b1);beam([p[0],y0,p[1]],[q[0],y1,q[1]],.42,3)}
near(()=>{for(let k=1;k<=N;k++){const[b0,y0]=cv(k/N,1.4),p=P(-A,b0),q=P(A,b0);beam([p[0],y0,p[1]],[q[0],y0,q[1]],.16,59)}});
for(let k=0;k<3;k++){const p=P(-14+k*13,-9.4);box6(p[0],T-1.5,p[1],4,2.2,4,43)}}
// Medical School entrance: a pale lecture theatre propped on splayed columns, blue glass round its top
{const R=turn([[-1015,-1558],[-1005,-1566],[-993,-1561],[-991,-1548],[-1015,-1548]]),c=mid(R),g=gy(...c),k=(p,f)=>[c[0]+(p[0]-c[0])*f,c[1]+(p[1]-c[1])*f];R.forEach((a,i)=>{const b=R[(i+1)%5];quad4(v3(k(a,.55),g+4.6),v3(k(b,.55),g+4.6),v3(k(a,1.02),g+9.6),v3(k(b,1.02),g+9.6),44);sheer(k(a,1.02),k(b,1.02),g+9.6,g+14.6,48);const F=front(k(a,1.02),k(b,1.02));near(()=>{for(let x=0;x<F.L;x+=2)F.q(x-.05,x+.05,.06,g+9.6,g+14.6,33)});F.box(0,F.L,-.1,.3,g+14.5,g+15.2,33)});lid([R.map(p=>k(p,1.02))],g+14.9,3);lid([R.map(p=>k(p,.55))],g+4.6,44);
for(const[x,z]of[[-1009,-1560],[-1003,-1562],[-998,-1557]])for(const[a,b]of[[-2.6,-1],[0,-2.4],[2.6,-.8]])beam([x,g-.5,z],[x+a,g+8.4,z+b],.5,59);crowd(-1003,-1572,4,8)}
// the cream cancer research block, long blue-green window bands and an undercut end
{const top=69,B=[[-914,-1503],[-880,-1492],[-874.5,-1511],[-909,-1522]],E=[[-880,-1492],[-871,-1489],[-865.5,-1508],[-874.5,-1511]],g=gy(-895,-1507),f=(top-g-1)/3;ringF(B,top,44,(F,i)=>{const L=F.L;for(let k=0;k<3;k++){const m=Math.round(L/5.5);F.q(1,L,.05,g+1.5+k*f+1,g+k*f+f+.6,47);for(let c=0;c<m;c++)F.q(1+(L-1)*c/m+.12,1+(L-1)*(c+1)/m-.12,.09,g+2.6+k*f,g+k*f+f+.5,[48,22,38,48][hash(c+i,k)*4|0])}},8,.5);
const e=turn(E),y=g+4.5;e.forEach((a,i)=>{const b=e[(i+1)%4],F=front(a,b);const lo=p=>p[0]>-873?y+2.4:y;quad4(v3(a,lo(a)),v3(b,lo(b)),v3(a,top),v3(b,top),44);for(let k=1;k<3;k++)F.q(0,F.L,.06,g+2.6+k*f,g+k*f+f+.5,k%2?52:22);if(i==0||1)F.q(0,F.L,.03,top-.4,top+.5,44)});lid([e],top,8);raw([...v3(E[0],y),...v3(E[1],y+2.4),...v3(E[2],y+2.4),...v3(E[0],y),...v3(E[2],y+2.4),...v3(E[3],y)],44)}
// King George VI Building: 1930s brick, stone dressings
house([[-545,-1505],[-577,-1475],[-571,-1469],[-558,-1477],[-524,-1438],[-516,-1447],[-547,-1482],[-537,-1498]],64.5,{s:1,t:40,n:4});
// the Great North Museum's metal vault behind the old building
{const A0=[-483,-1430],A1=[-449,-1441],B0=[-478,-1414],B1=[-443,-1425],y=61,r=5,N=8,m=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];for(let i=0;i<N;i++){const t=k=>(1-Math.cos(k/N*Math.PI))/2,h=k=>y+Math.sin(k/N*Math.PI)*r,a=t(i),b=t(i+1);quad4(v3(m(B0,A0,a),h(i)),v3(m(B1,A1,a),h(i)),v3(m(B0,A0,b),h(i+1)),v3(m(B1,A1,b),h(i+1)),59);for(const[p,q,f]of[[B0,A0,0],[B1,A1,1]]){const w=[v3(m(p,q,a),h(i)),v3(m(p,q,b),h(i+1)),v3(m(p,q,.5),y)];f?tri(w[0],w[1],w[2],48):tri(w[1],w[0],w[2],48)}}
[[B0,B1],[B1,A1],[A1,A0],[A0,B0]].forEach(([a,b])=>sheer(a,b,y-4,y+.05,4))}
// Hadrian Bridge: a covered concrete box with portholes, on legs across the Great North Road
{const a=[-421.5,-1458.5],b=[-366.3,-1459.5],F=front(a,b),L=F.L,W=15,Y=53.4,T=56.7,R=.95,n=6,G=6.4,x0=(L-G*(n-1))/2;
const face=(o,sg)=>{const p=(x,y,d=0)=>v3(F.P(x,o+sg*d),y),t=(A,B,C,s)=>sg>0?tri(A,B,C,s):tri(B,A,C,s),q=(xa,xb,ya,yb,s,d=0)=>{t(p(xa,ya,d),p(xb,ya,d),p(xb,yb,d),s);t(p(xa,ya,d),p(xb,yb,d),p(xa,yb,d),s)};
q(0,L,Y-1.3,T,4);const yc=(Y+T)/2+.1;for(let k=0;k<n;k++){const x=x0+k*G,c=(r,i)=>[x+Math.cos(i/16*6.2832)*r,yc+Math.sin(i/16*6.2832)*r];for(const[r,d,m]of[[R+.28,.05,47],[R,.09,24]])for(let i=0;i<16;i++){const u=c(r,i),v=c(r,i+1);t(p(x,yc,d),p(u[0],u[1],d),p(v[0],v[1],d),m)}for(let i=8;i<16;i++){const u=c(R*.8,i),v=c(R*.8,i+1);t(p(x,yc,.12),p(u[0],u[1],.12),p(v[0],v[1],.12),22)}}
near(()=>{for(let x=1.2;x<L;x+=1.2){if(Math.abs(((x-x0+G/2)%G+G)%G-G/2)<R+.5)continue;q(x-.04,x+.04,Y-1.2,T-.25,43,.04)}});q(0,L,T-.35,T+.35,43,.14);q(0,L,Y-1.35,Y-1.05,43,.14)};
face(0,1);face(-W,-1);lid([turn([F.P(0,0),F.P(L,0),F.P(L,-W),F.P(0,-W)])],T,9);lid([turn([F.P(0,0),F.P(L,0),F.P(L,-W),F.P(0,-W)])],Y-1.3,4);
// open ends: dark brick passage behind a concrete frame
for(const[p,q]of[[F.P(0,-W),F.P(0,0)],[F.P(L,0),F.P(L,-W)]]){const E=front(p,q),M=E.L;E.q(0,M,.0,Y-2,T+.35,4);E.q(1.6,M-1.6,.06,Y,T-.7,24);for(let k=1;k<5;k++)E.q(1.6+(M-3.2)*k/5-.2,1.6+(M-3.2)*k/5+.2,.1,Y,T-.7,2)}
// legs clear of the carriageways, and moss on the roof
for(const x of[-399.5,-395.2,-382.1,-370.8])for(const o of[-1.6,-W/2,-W+1.6]){const u=x-a[0],c=F.P(u,o);box6(c[0],gy(...c)-1,c[1],1.1,Y-1.3-gy(...c)+1,1.8,4)}
for(const[u,o,w,d]of[[6,-5,11,2.6],[34,-4.6,8,2.4],[9,-11.6,13,3],[37,-11.4,12,2.8],[27,-11,5,2]]){const m=[];for(let i=0;i<9;i++){const t=i/9*6.2832,r=.75+.35*hash(u+i,o);m.push(F.P(u+w/2+Math.cos(t)*w/2*r,o+Math.sin(t)*d/2*r))}lid([turn(m)],T+.06,12)}
crowd(-428,-1466,3.4,8)}
// the Claremont block carries on over Claremont Road: three brown floors above, and under them a set-back floor of plain concrete with an open walkway round it
{const R=[[-526.2,-1425.9],[-511.8,-1410.6],[-530.8,-1394.4],[-543.4,-1408]],p=[.685,.728],k=(q,o)=>[q[0]+p[0]*o,q[1]+p[1]*o],Rk=[k(R[0],2.5),k(R[1],-2.5),k(R[2],-2.5),k(R[3],2.5)],y0=56.7,y1=57.5,y2=62.3;
const tr=turn(R),ti=turn(Rk);tr.forEach((q,i)=>{const F=front(q,tr[(i+1)%4]);F.box(-.1,F.L+.1,-.6,.2,y0,y1,4);F.box(0,F.L,-.6,.1,y2-.7,y2+.05,4)});lid([tr],y1,8);lid([tr],y0+.05,43);lid([tr],y2-.65,43);
ti.forEach((q,i)=>{const F=front(q,ti[(i+1)%4]);F.q(0,F.L,0,y1,y2-.6,4);near(()=>{for(let x=1.4;x<F.L;x+=1.4)F.q(x-.04,x+.04,.05,y1,y2-.6,43)});for(let x=3;x<F.L-3;x+=5.2)F.q(x,x+2.6,.06,y1+2.4,y1+3.5,24)});
for(const[a,b]of[[tr.find(q=>q==R[1]),R[2]],[R[3],R[0]]]){const F=front(a,b);if(F.L>1){F.box(0,F.L,-.18,.12,y1,y1+1.15,4);F.box(0,F.L,-.25,.2,y1+1.12,y1+1.3,43);for(let x=2.2;x<F.L;x+=5)F.box(x-.3,x+.3,-.55,.02,y1,y2-.6,43)}}
for(const t of[.2,.8])for(const o of[3.2,10.3,17.4]){const a=k([R[0][0]+(R[3][0]-R[0][0])*t,R[0][1]+(R[3][1]-R[0][1])*t],o);if(o<17)for(let q=0;q<1;q++);const g=gy(...a);box6(a[0],g-1,a[1],t<.5?1.5:1.5,y0-g+1,1.5,4)}
for(let i=0;i<6;i++){const t=.1+.8*hash(i,21),e=i%2?k(R[0],1.2):k(R[1],-1.2),h=i%2?k(R[3],1.2):k(R[2],-1.2);D.folk.push(e[0]+(h[0]-e[0])*t,y1,e[1]+(h[1]-e[1])*t)}}
crowd(-664,-1512,4,7);crowd(-440,-1462,4,8)
{// ---------- the Great North Road trench: board-marked concrete walls, the long ramp up from town, and the library's forecourt
const rows=a=>{const r=[];for(let i=0;i<a.length;i+=4)r.push(a.slice(i,i+4));return r},gp=D.cuts.find(c=>c.n=='gnr'),hy=(x,z)=>{const a=Math.max(0,Math.min(gp.nx-1.001,(x-gp.x)/gp.s)),b=Math.max(0,Math.min(gp.nz-1.001,(z-gp.z)/gp.s)),i=a|0,j=b|0,u=a-i,v=b-j,q=(j*gp.nx+i),h=gp.h;return((h[q]*(1-u)+h[q+1]*u)*(1-v)+(h[q+gp.nx]*(1-u)+h[q+gp.nx+1]*u)*v)/10};
// s: which way the high ground lies
const wall=(R,s,cap,e=0)=>{for(let i=0;i<R.length-1;i++){const a=R[i],b=R[i+1],hi=c=>Math.max(c[2],c[3])+Math.min(1.1,Math.max(.2,(c[2]-c[3])*.5)),P=(c,o,y)=>[c[0]+s*o,y,c[1]],ta=hi(a),tb=hi(b);
quad4(P(a,-.12-e,a[3]-1.5),P(a,-.12-e,ta),P(b,-.12-e,b[3]-1.5),P(b,-.12-e,tb),4);quad4(P(a,-.2-e,ta),P(a,.32,ta),P(b,-.2-e,tb),P(b,.32,tb),21);quad4(P(a,.28,a[2]-.4),P(a,.28,ta),P(b,.28,b[2]-.4),P(b,.28,tb),4);
if(cap)quad4(P(a,.28,a[2]+.06),P(a,cap,hy(a[0]+s*Math.max(1.4,cap),a[1])+.06),P(b,.28,b[2]+.06),P(b,cap,hy(b[0]+s*Math.max(1.4,cap),b[1])+.06),cap>2?13:21);
near(()=>{for(let k=0;k<3;k++){const t=k/3,x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t,l=a[3]+(b[3]-a[3])*t,h=ta+(tb-ta)*t;if(h-l>2.4)quad4([x-s*(.15+e),l,z-.05],[x-s*(.15+e),h-.2,z-.05],[x-s*(.15+e),l,z+.05],[x-s*(.15+e),h-.2,z+.05],43)}})}};
const W=rows(D.gnr.w),E=rows(D.gnr.e),I=rows(D.gnr.i);wall(W,-1,2.4,.5);wall(E,1,2.6);wall(I,1,1);wall(rows(D.gnr.m),-1,0,.6);
// the slip road climbs to the roundabout deck between two solid walls
{const L=D.lanes.map(l=>l[2]).find(p=>{const n=p.length;return Math.hypot(p[n-4]+389.2,p[n-2]+1557.7)<6||Math.hypot(p[0]+389.2,p[2]+1557.7)<6}),Q=[];for(let i=0;i<L.length;i+=4)if(L[i+2]>-1609)Q.push(L.slice(i,i+3));if(Q[0][2]>Q.at(-1)[2])Q.reverse();
const T_=i=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[2]-a[2]);return[-(b[2]-a[2])/l,(b[0]-a[0])/l]},P=(i,s)=>{const n=T_(i);return[Q[i][0]+n[0]*s,Q[i][2]+n[1]*s]};
for(let i=0;i<Q.length;i++)for(const s of[-2.95,2.95]){const a=P(i,s),ya=Q[i][1]-.25;if(i<Q.length-1){const b=P(i+1,s),yb=Q[i+1][1]-.25;quad4([a[0],Math.min(ya-.1,hy(...a)-1.5),a[1]],[a[0],ya,a[1]],[b[0],Math.min(yb-.1,hy(...b)-1.5),b[1]],[b[0],yb,b[1]],4)}}
const a=P(0,-2.95),b=P(0,2.95),y=Q[0][1]-.25;quad4([a[0],y-9,a[1]],[a[0],y,a[1]],[b[0],y-9,b[1]],[b[0],y,b[1]],4)}
// the ramp: tarmac beside the wall, split by a white line, climbing about five metres to the library
const strip=(z0,z1,o0,o1,slot,dy)=>{const L=[];for(const c of E)if(c[1]>=z0&&c[1]<=z1)L.push(c);for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],q=(c,o)=>[c[0]+o,hy(c[0]+Math.max(o,1.4),c[1])+dy,c[1]];quad4(q(a,o0),q(a,o1),q(b,o0),q(b,o1),slot)}};
strip(-1449,-1322,.6,2.9,11,.17);strip(-1449,-1322,2.9,5.3,11,.17);strip(-1449,-1322,2.75,2.93,33,.23);
near(()=>{for(const c of E)if(c[1]>-1444&&c[1]<-1330&&Math.round(c[1]/4)%5==0){const x=c[0]+5.6,y=hy(x,c[1]);taper(x,c[1],.12,.08,y-.3,y+4.6,59,6);box6(x-.4,y+4.5,c[1],1,.18,.4,24)}});
// forecourt: brick paving draped over the ground, the ring of concrete seats, people with room to stand
const PL=[[-367.6,-1446],[-371.8,-1480],[-374.2,-1499],[-352,-1498],[-336.4,-1490],[-356,-1475.2],[-362.3,-1448]],ins=(x,z)=>{let c=false;for(let i=0,j=PL.length-1;i<PL.length;j=i++){const a=PL[i],b=PL[j];if(a[1]>z!=b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
for(let x=-376;x<-336;x+=2)for(let z=-1500;z<-1446;z+=2){if(!ins(x+1,z+1))continue;const wx=Math.max(...[z,z+2].map(t=>{const c=E.find(e=>e[1]>=t);return c?c[0]:-1e3}),x>-380&&z<-1500?-1e3:-1e3)+1.3;if(x+2<wx)continue;const q=(a,b)=>{a=Math.max(a,wx);return[a,hy(Math.max(a,wx+.6),b)+.09,b]};quad4(q(x,z),q(x+2,z),q(x,z+2),q(x+2,z+2),13)}
{const c=[-361.5,-1488.5],y=hy(...c),n=14,ring=(r0,r1,y0,y1,s,skip)=>{for(let i=0;i<n;i++){if(skip&&i%7==0)continue;const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(r,t)=>[c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r];sheer(p(r1,a),p(r1,b),y0,y1,s);sheer(p(r0,b),p(r0,a),y0,y1,s);const u=[p(r0,a),p(r0,b),p(r1,b),p(r1,a)];lid([turn(u)],y1,s)}};ring(2.7,3.9,y-.2,y+.62,4,true);ring(3.45,3.9,y+.5,y+1.35,43,true)}
for(const[x,z,r,n]of[[-366,-1494,3,4],[-350,-1489,2.6,3],[-363,-1479,2.4,3]])crowd(x,z,r,n,hy(x,z));
for(let i=0;i<12;i++){const c=E[8+((hash(i,5)*46)|0)]??E[20],x=c[0]+1.2+hash(i,9)*3.6;if(c[1]>-1444)D.folk.push(x,hy(x,c[1])+.1,c[1])}
for(let i=0;i<14;i++){const c=W[(hash(i,15)*W.length)|0],x=c[0]-1.3;if(c[1]<-1476||c[1]>-1455)D.folk.push(x,hy(x-.6,c[1]),c[1])}
// the museum lawn stands up behind a stone wall along Claremont Road, with steps beside Lord Armstrong
{const L=rows(D.gnr.l),lo=D.gnr.low;for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],P=(c,o,y)=>[c[0]+o,y,c[1]],ta=a[2]+.55,tb=b[2]+.55;quad4(P(a,-.1,a[3]-1),P(a,-.1,ta),P(b,-.1,b[3]-1),P(b,-.1,tb),21);quad4(P(a,-.2,ta),P(a,.45,ta),P(b,-.2,tb),P(b,.45,tb),40);quad4(P(a,-.2,ta-.22),P(a,-.2,ta),P(b,-.2,tb-.22),P(b,-.2,tb),40);quad4(P(a,.4,a[2]-.4),P(a,.4,ta),P(b,.4,b[2]-.4),P(b,.4,tb),21);
near(()=>{for(let k=0;k<2;k++){const t=k/2,x=a[0]+(b[0]-a[0])*t+1.4,z=a[1]+(b[1]-a[1])*t,g=new T.IcosahedronGeometry(1,0),r=.75+hash(i,k)*.4;g.scale(r,r*.85,r);g.translate(x,hy(x+1,z)+r*.5,z);put(g,19)}})}
const b=[-444.9,-1300.1],t=[-441.5,-1304.9],top=hy(-440.2,-1306.8)+.08;flight(b,t,1.9,13,lo+.06,top,{s:40,r:21,side:40,deep:2.4,rails:[0]});const m=nor(b,t);for(const d of[-2.15,2.15]){const p=[b[0]+m[0]*d,b[1]+m[1]*d],q=[t[0]+m[0]*d,t[1]+m[1]*d];quad4([p[0],lo-.8,p[1]],[q[0],lo-.8,q[1]],[p[0],lo+1,p[1]],[q[0],top+.9,q[1]],21);const n=[(t[0]-b[0])*0+m[0]*Math.sign(d)*.4,m[1]*Math.sign(d)*.4];quad4([p[0]+n[0],lo-.8,p[1]+n[1]],[q[0]+n[0],lo-.8,q[1]+n[1]],[p[0]+n[0],lo+1,p[1]+n[1]],[q[0]+n[0],top+.9,q[1]+n[1]],21);quad4([p[0],lo+1,p[1]],[p[0]+n[0],lo+1,p[1]+n[1]],[q[0],top+.9,q[1]],[q[0]+n[0],top+.9,q[1]+n[1]],40);for(const[e,y]of[[p,lo+1.35],[q,top+1.25]])box6(e[0]+n[0]/2,lo-.8,e[1]+n[1]/2,.85,y-lo+.8,.85,40)}
const pa=[[-441,-1305.6],[-443.4,-1311],[-448,-1322],[-450.4,-1334],[-450.4,-1347.5],[-449.8,-1354.6]];for(let i=0;i<pa.length-1;i++)for(let k=0;k<4;k++){const f=(q,w)=>{const x=pa[i][0]+(pa[i+1][0]-pa[i][0])*q,z=pa[i][1]+(pa[i+1][1]-pa[i][1])*q;return[x+w,hy(x+w,Math.min(z,-1306.4))+.13,z]};quad4(f(k/4,-1.5),f(k/4,1.5),f(k/4+.25,-1.5),f(k/4+.25,1.5),33)}
crowd(-447.5,-1296,2.2,4,lo+.1);const e=[-424.6,-1300.4],h=[-424.2,-1309];quad4(v3(e,lo-1),v3(e,lo+2.6),v3(h,lo-1),v3(h,hy(-427,-1309)+.4),21);quad4(v3([e[0]-.4,e[1]],lo+2.6),v3(e,lo+2.6),v3([h[0]-.4,h[1]],hy(-427,-1309)+.4),v3(h,hy(-427,-1309)+.4),40)}
{// The Response, 1923: Goscombe John's bronze volunteers marching off, before a granite screen in St Thomas's garden
const O=[-428.9,-1181.2],d=[-.59,.807],m=[-.807,-.59],g=gy(-431.5,-1183)-.05,p=(i,j)=>[O[0]+d[0]*i+m[0]*j,O[1]+d[1]*i+m[1]*j],f=(i,j,y)=>{const q=p(i,j);return[q[0],g+y,q[1]]},w=(i,j,y)=>V(...f(i,j,y)),bx=(i0,i1,j0,j1,y0,y1,s,t=s)=>{const R=[p(i0,j1),p(i1,j1),p(i1,j0),p(i0,j0)];R.forEach((a,k)=>sheer(a,R[(k+1)%4],g+y0,g+y1,s));lid([R],g+y1,t)};
rib([p(-15,7.5),p(15,7.5)],3.4,33,.16);rib([p(0,3),p(0,29)],3,33,.17);rib([p(-13,7.5),p(-15,-6)],2.4,33,.16);
for(const[a,b]of[[-9,-2.2],[2.2,9]]){const R=[p(a,5.6),p(b,5.6),p(b,3),p(a,3)];drape(...R,19,.3);kerb(R,.3,40);for(let i=0;i<16;i++){const q=p(a+.5+(b-a-1)*hash(i,21),3.3+2*hash(i,22+a));box6(q[0],g+.25,q[1],.55,.4,.55,[31,32,33,31][i%4])}}
bx(-7.8,7.8,-2.6,3.2,-.8,.22,40);bx(-7.4,7.4,-2.2,2.8,.2,.44,40);bx(-3,3,2.4,4.2,-.8,.3,40);
bx(-6.9,6.9,-1.6,1.9,.4,1.9,21,40);bx(-1.7,1.7,1.8,2.5,.4,1.75,40);bx(-1.35,1.35,2.45,2.56,.7,1.55,46);
bx(-6.4,6.4,-1.1,0,1.9,5.3,40);for(const s of[-1,1]){const a=s*6.4,b=s*7.1;bx(Math.min(a,b)-.35,Math.max(a,b)+.35,-1.7,.35,.4,5,21,40);bx(Math.min(a,b)-.5,Math.max(a,b)+.5,-1.85,.5,5,5.25,40)}
{const n=8,c=4.1,h=k=>5.3+.5+.95*Math.sin(Math.PI*k/n);for(let k=0;k<n;k++){const a=-c+2*c*k/n,b=a+2*c/n;for(const j of[-1.1,0])quad4(f(a,j,5.3),f(b,j,5.3),f(a,j,h(k)),f(b,j,h(k+1)),40);quad4(f(a,-1.2,h(k)),f(b,-1.2,h(k+1)),f(a,.12,h(k)),f(b,.12,h(k+1)),40)}for(const s of[-c,c])quad4(f(s,-1.1,5.3),f(s,0,5.3),f(s,-1.1,5.8),f(s,0,5.8),40)}
const B=24,K=new Kit,man=(i,j,y,h,t)=>{const q=p(i,j),r=p(i-.16,j),s=t==2?.42:.34;for(const e of[-.2,.2])K.beam(w(i+e*1.5,j,y),w(i,j,y+h*.5),.2,.22);taper(q[0],q[1],s,.25,g+y+h*.38,g+y+h*.8,B,6);taper(r[0],r[1],.17,.17,g+y+h*.82,g+y+h*.97,B,6);if(t<2)taper(r[0],r[1],.26,.2,g+y+h*.95,g+y+h*1.02,47,6);if(t==1)K.beam(w(i-.35,j+.24,y+h*.6),w(i+.75,j+.1,y+h*1.2),.08,.09)};
near(()=>{for(let k=0;k<12;k++)man(-4.9+k*.86+(hash(k,31)-.5)*.2,1.25,1.95,1.85,[1,1,0,1,2,1,0,1,1,2,1,0][k]);for(let k=0;k<11;k++)man(-4.4+k*.87+(hash(k,32)-.5)*.2,.55,2.35,1.95,[1,0,1,1,1,0,1,2,1,1,1][k]);
// the winged figure sounding a trumpet over their heads
K.beam(w(-3.9,.75,4),w(-4.7,.7,5.9),.5,.4);{const q=p(-4.85,.7);taper(q[0],q[1],.2,.2,g+6,g+6.45,B,6)}K.beam(w(-4.8,.8,5.8),w(-5.5,.8,6.7),.12,.12);K.beam(w(-5.05,.8,6.2),w(-6.1,.8,7.6),.1,.1);{const a=w(-6.1,.8,7.6),b=w(-6.35,.8,7.95);K.beam(a,b,.28,.28)}
for(const j of[.5,1.05])raw([...f(-4.5,j,5.7),...f(-2.2,j,6.9),...f(-3.9,j,4.7),...f(-3.9,j,4.7),...f(-2.2,j,6.9),...f(-2.6,j,5.2)],B);for(const e of K.g)put(e,B)});
bx(-5.8,5.8,.25,1.7,1.9,2.05,B);for(let k=0;k<9;k++){const q=p(-4.6+k*1.15,1.82);box6(q[0],g+1.7,q[1],.42,.42,.2,31)}for(const i of[-.9,0,.9]){const q=p(i,3.4);box6(q[0],g+.3,q[1],.6,.16,.5,31)}
{const q=p(0,-1.16);box6(q[0],g+2.6,q[1],.7,2.6,.5,40)}crowd(...p(6,8.5),4,5);
for(const[i,j,h]of[[-14,-3,8],[14,-3,9],[11,-10,8.5],[-3,-14,9]]){const q=p(i,j);D.trees.push(q[0],q[1],gy(...q),h)}}
{// the Civic Centre council chamber: a drum on legs under a green copper roof
const x=-371,z=-1237,r=11.4,g=44,n=28,c=(k,q)=>[x+Math.cos(k/n*2*Math.PI)*q,z+Math.sin(k/n*2*Math.PI)*q];
for(let k=0;k<n;k++){const a=c(k,r),b=c(k+1,r),e=c(k,r-2.6),h=c(k+1,r-2.6);sheer(e,h,g-1,g+4,24);sheer(a,b,g+4,g+5,40);sheer(a,b,g+5,g+11.6,48);sheer(a,b,g+11.6,g+13.4,40);quad4(v3(a,g+4),v3(b,g+4),v3(e,g+4),v3(h,g+4),4);const o=c(k,r+.25);box6(o[0],g+5,o[1],.55,6.6,.55,40);if(k%2==0){const l=c(k,r-.5);box6(l[0],g-1,l[1],.7,5,.7,40)}}
taper(x,z,r+.35,3.6,g+13.4,g+15.2,38,n);taper(x,z,3.6,3.6,g+15.2,g+16.4,38,14);taper(x,z,3.6,.1,g+16.4,g+16.9,38,14)}
for(const[x,z,h]of[[-353,-1424,8],[-347,-1420,7],[-341,-1417,8.5],[-358,-1420,6.5]]){D.trees.push(x,z,hy(x,z),h)}}

{// ---------- the Jesmond Road interchange: beams under the top deck, and the footpath threaded between the decks
const cp=D.cuts.find(c=>c.n=='jes'),jy=(x,z)=>{const i=Math.round((x-cp.x)/cp.s),j=Math.round((z-cp.z)/cp.s),h=i>=0&&j>=0&&i<cp.nx&&j<cp.nz?cp.h[j*cp.nx+i]:-99999;return h>-9999?h/10:gy(x,z)};
for(const[x,z,X,Z,y]of D.jes.beams){const L=Math.hypot(X-x,Z-z),u=[(X-x)/L,(Z-z)/L],n=[-u[1]*.75,u[0]*.75],R=[[x-u[0]*.75+n[0],z-u[1]*.75+n[1]],[X+u[0]*.75+n[0],Z+u[1]*.75+n[1]],[X+u[0]*.75-n[0],Z+u[1]*.75-n[1]],[x-u[0]*.75-n[0],z-u[1]*.75-n[1]]];R.forEach((a,i)=>sheer(a,R[(i+1)%4],y-1.1,y+.02,4));lid([R],y-1.1,4)}
const A=[-159,-1523.7],B=[-143.3,-1546],l=Math.hypot(B[0]-A[0],B[1]-A[1]),u=[(B[0]-A[0])/l,(B[1]-A[1])/l],n=[-u[1],u[0]],P=(t,o)=>[A[0]+u[0]*t+n[0]*o,A[1]+u[1]*t+n[1]*o],y=48.9,q=(a,b,y0,y1,s)=>quad4(v3(a,y0),v3(b,y0),v3(a,y1),v3(b,y1),s),t0=-9.5,t1=l+11,m0=-2.2,m1=l+.6;
lid([[P(t0,-2.2),P(t1,-2.2),P(t1,2.2),P(t0,2.2)]],y,33);lid([[P(t0,-2.4),P(t1,-2.4),P(t1,2.4),P(t0,2.4)]],y-.6,4);
for(const s of[-1,1]){q(P(t0,2.4*s),P(t1,2.4*s),y-.6,y+.05,4);q(P(m0,2.2*s),P(m1,2.2*s),y,51.45,44);q(P(m0,2.4*s),P(m1,2.4*s),y-.6,51.45,4);for(const[a,b]of[[t0,m0],[m1,t1]]){q(P(a,2.4*s),P(b,2.4*s),y,y+1.1,21);q(P(a,2.1*s),P(b,2.1*s),y,y+1.1,21);quad4(v3(P(a,2.4*s),y+1.1),v3(P(b,2.4*s),y+1.1),v3(P(a,2.1*s),y+1.1),v3(P(b,2.1*s),y+1.1),40)}
for(const[t,w]of[[m0,9],[m1,8]]){q(P(t,2.2*s),P(t,w*s),y-.6,51.5,21);q(P(t+(t==m0?.5:-.5),2.2*s),P(t+(t==m0?.5:-.5),w*s),y-.6,51.5,21)}}
for(let i=0;i<4;i++){const c=P(3+i*7,0);box6(c[0],51.2,c[1],.5,.15,.5,32)}
const path=(L,w)=>{for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/d*w/2,(b[0]-a[0])/d*w/2],k=Math.ceil(d/2.5),f=(t,s)=>{const x=a[0]+(b[0]-a[0])*t+n[0]*s,z=a[1]+(b[1]-a[1])*t+n[1]*s;return[x,Math.max(jy(x,z),jy(x+.7,z),jy(x-.7,z))+.2,z]};for(let j=0;j<k;j++)quad4(f(j/k,-1),f(j/k,1),f((j+1)/k,-1),f((j+1)/k,1),33)}};
const S_=P(t0,0),E_=P(t1,0);path([S_,[-168.5,-1513],[-177,-1509],[-192,-1504]],3.6);path([[-168,-1514],[-156,-1502]],2.6);path([E_,[-126,-1557],[-100,-1560],[-72,-1564],[-48,-1567.5],[-31,-1575.5],[-17,-1586.5],[-4,-1597.5],[-.5,-1601]],3.6);
for(const[t,o]of[[-6,.6],[4,-.8],[15,.7],[24,-.5],[32,.9],[36,-1]]){const p=P(t,o);D.folk.push(p[0],y,p[1])}for(const[x,z]of[[-172,-1512],[-183,-1507],[-119,-1558],[-104,-1560],[-88,-1562],[-60,-1566],[-38,-1572],[-12,-1591]])D.folk.push(x,jy(x,z)+.2,z)}
{// ---------- the Royal Grammar School, 1907: red brick and stone, a curved porch between two gables, and a white cupola
const F=front([-77.5,-1662.5],[-84.8,-1711.5]),L=F.L,g=47.9,c=L/2,P=(x,o,y)=>v3(F.P(x,o),y),
roof=(x0,x1,o0,o1,e,k,ax,hp,s=5)=>{const a=ax?(t,s_)=>P(x0+(x1-x0)*s_,o0+(o1-o0)*t,s_==.5?k:e):(t,s_)=>P(x0+(x1-x0)*t,o0+(o1-o0)*s_,s_==.5?k:e);for(const s_ of[0,1])quad4(a(0,s_),a(1,s_),a(hp,.5),a(1-hp,.5),s);for(const t of[0,1])raw([...a(t,0),...a(t,1),...a(t?1-hp:hp,.5)],hp?s:1)},
wins=(G,x0,x1,y,h,o,p=3)=>{const n=Math.max(1,Math.round((x1-x0)/p));for(let i=0;i<n;i++)sash(G,x0+(x1-x0)*(i+.5)/n,y,1.5,h,o)};
F.box(7,L-7,-25,-1,g-1.5,55.6,1,5);roof(7,L-7,-13.5,-.5,55.6,60,0,0);roof(7,L-7,-25.4,-14,55.6,59,0,0);
for(const[a,b]of[[0,8],[L-8,L]]){F.box(a,b,-27.5,.3,g-1.5,55.2,1,5);F.box(a-.25,b+.25,-27.7,.6,54.9,55.35,40);roof(a-.4,b+.4,-28,.8,55.3,58.8,1,.14);wins(F,a+.8,b-.8,g+1.2,2.2,.32,2.4);wins(F,a+.8,b-.8,g+4.7,1.8,.32,2.4);F.q(a,b,.36,g+3.9,g+4.3,40)}
// the front wing and its stone cornice
F.box(8,L-8,-1,6.2,g-1.5,g+4.6,1,5);F.box(7.8,L-7.8,-1,6.5,g+4.3,g+4.8,40,5);F.box(8,L-8,5.8,6.2,g+4.8,g+5.4,40);wins(F,9,c-5,g+1.1,2.3,6.22,3);wins(F,c+5,L-9,g+1.1,2.3,6.22,3);F.q(8,L-8,6.26,g-.5,g+.7,21);
for(const x of[9,c-5.2,c+5.2,L-9])F.box(x-.35,x+.35,6.2,6.45,g,g+4.4,40);
// gables with half-round windows
for(const s of[-1,1]){const x=c+s*8;F.box(x-3.6,x+3.6,-1,-.5,55,57.2,1);raw([...P(x-3.9,-.45,57),...P(x+3.9,-.45,57),...P(x,-.45,60.4)],1);for(const e of[-1,1]){quad4(P(x+e*4.1,-.35,56.9),P(x+e*4.1,-.35,57.5),P(x,-.35,60.4),P(x,-.35,61),40);quad4(P(x+e*4,-.45,57.1),P(x,-.45,60.7),P(x+e*4,-7,57.1),P(x,-7,60.7),5)}arch(F,x,56.2,3.4,.5,-.38,40);arch(F,x,56.3,2.7,.45,-.34,22);wins(F,x-3,x+3,g+5.6,1.3,-.95,3)}
// the porch: a half drum on columns, with the arms above
{const o=F.P(c,6),N=10,q=(k,r)=>{const t=Math.PI*k/N;return F.P(c-Math.cos(t)*r,6+Math.sin(t)*r)};for(let k=0;k<N;k++){const a=q(k,3.6),b=q(k+1,3.6);sheer(a,b,g+3.7,g+5.3,40);sheer(q(k,2.4),q(k+1,2.4),g,g+3.7,k==4||k==5?20:21);sheer(q(k,4.2),q(k+1,4.2),g-1,g+.35,21);if(k%2==1||k==0||k==N-1){const p=q(k+(k==0?.2:k==N-1?.8:.5),3.2);taper(p[0],p[1],.3,.25,g+.3,g+3.7,40,7)}}const ring=r=>Array.from({length:N+1},(_,k)=>q(k,r));lid([ring(4.2)],g+.35,40);lid([ring(3.8)],g+5.3,40);F.box(c-1.5,c+1.5,5.6,6.6,g+5.3,g+7.2,40)}
// the cupola
{const p=F.P(c,-7),b=(w,y0,y1,s)=>box6(p[0],y0,p[1],w,y1-y0,w,s);b(3.2,58.6,61.4,33);b(3.6,61.4,61.7,33);for(const i of[-1,1])for(const j of[-1,1])box6(p[0]+i*1.05,61.7,p[1]+j*1.05,.45,2.7,.45,33);b(1.5,61.7,64.4,22);b(3.1,64.4,64.8,33);taper(p[0],p[1],1.5,1.1,64.8,65.6,33,8);taper(p[0],p[1],1.1,.1,65.6,66.7,33,8);taper(p[0],p[1],.08,.05,66.7,68.4,24,4);for(const d of[-1.62,1.62]){for(const[x,z]of[[d,0],[0,d]])box6(p[0]+x,59.4,p[1]+z,x?.06:1.3,1.3,z?.06:1.3,24)}}
// sides and the playing-field front
const W=front([-111.9,-1707.5],[-104.6,-1658.5]);wins(W,8,W.L-8,g+1,2.3,-2.35,3.2);wins(W,8,W.L-8,g+4.8,1.9,-2.35,3.2);for(const[a,b]of[[0,8],[W.L-8,W.L]]){wins(W,a+.8,b-.8,g+1.2,2.2,.35,2.6);wins(W,a+.8,b-.8,g+4.7,1.8,.35,2.6)}
house([[-98.5,-1655],[-69.5,-1660],[-68.5,-1653],[-97,-1646]],54.6,{s:1,n:2});house([[-98,-1640],[-76,-1643],[-73,-1621],[-95,-1617]],56.2,{s:1,n:2});
// wall, piers and gates to Eskdale Terrace
{const K=front([-66,-1664],[-73.5,-1712]);for(const[a,b]of[[0,K.L/2-3],[K.L/2+3,K.L]]){K.box(a,b,-.2,.2,g-.6,g+.9,21,40);near(()=>{for(let x=a;x<b;x+=.7)K.q(x,x+.09,0,g+.9,g+2.1,24)})}for(const x of[0,K.L/2-3,K.L/2+3,K.L])K.box(x-.5,x+.5,-.5,.5,g-.6,g+2.7,21,40)}
const p=F.P(c,13);crowd(p[0],p[1],6,9,48.1);crowd(-122,-1690,9,10)}
{// ---------- Jesmond Parish Church, 1861: a long stone nave with aisles, a tower with a crown of pinnacles, and the round vestry
const O=[-36.5,-1595.5],u=[.796,-.605],w=[.605,.796],g=47.7,p=(a,b)=>[O[0]+u[0]*a+w[0]*b,O[1]+u[1]*a+w[1]*b],P=(a,b,y)=>v3(p(a,b),y),q=(a,b,c,d,s)=>quad4(P(...a),P(...b),P(...c),P(...d),s),bx=(a0,a1,b0,b1,y0,y1,s,t=s)=>{const R=[p(a0,b0),p(a1,b0),p(a1,b1),p(a0,b1)];R.forEach((e,i)=>sheer(e,R[(i+1)%4],y0,y1,s));lid([R],y1,t)},
// a pointed window lying along u (d: 0) or w (d: 1)
lan=(a,b,W_,y0,y1,d,s,gl=22)=>{const f=(t,y,o)=>d?P(a+o,b+t,y):P(a+t,b+o,y);for(const[k,o,c]of[[1.4,.06,40],[1,.14,gl]]){const h=W_/2*k,e=k>1?.25:0;quad4(f(-h,y0-e,o*s),f(h,y0-e,o*s),f(-h,y1,o*s),f(h,y1,o*s),c);raw([...f(-h,y1,o*s),...f(h,y1,o*s),...f(0,y1+W_*.95*k,o*s)],c)}};
bx(-18,15,-5,5,g-1.5,58,21,7);for(const a of[-18,15]){raw([...P(a,-5,58),...P(a,5,58),...P(a,0,65)],21);for(const s of[-1,1])quad4(P(a,s*5.3,57.7),P(a,s*5.3,58.5),P(a,0,65),P(a,0,65.8),40)}for(const s of[-1,1])q([-18.2,s*5.5,57.6],[15.2,s*5.5,57.6],[-18.2,0,65.2],[15.2,0,65.2],7);
for(const s of[-1,1]){const b0=s>0?5:-9,b1=s>0?9:-5;bx(-18,s>0?12.5:15,b0,b1,g-1.5,52,21);q([-18.2,s*9.4,51.8],[s>0?12.5:15.2,s*9.4,51.8],[-18.2,s*4.9,55.4],[s>0?12.5:15.2,s*4.9,55.4],7);for(let i=0;i<7;i++){const a=-15.6+i*4.3;if(s>0&&a>11)continue;lan(a,s*9,1.5,g+1.4,g+3.1,0,s);lan(a,s*5,1.1,55.9,57,0,s);bx(a+1.75,a+2.55,s*9-(s>0?0:.9),s*9+(s>0?.9:0),g-1,51.2,21,40)}}
// the great windows in the gables
for(const[a,s]of[[15,1],[-18,-1]]){lan(a,0,5.2,g+3.4,56.6,1,s);near(()=>{for(const t of[-1.3,0,1.3]){const f=y=>P(a+s*.2,t,y);quad4(P(a+s*.2,t-.1,g+3.4),P(a+s*.2,t+.1,g+3.4),P(a+s*.2,t-.1,59.2),P(a+s*.2,t+.1,59.2),40)}})}
// tower
{const a0=12.5,a1=19.5,b0=5,b1=12,T_=70,ca=16,cb=8.5;bx(a0,a1,b0,b1,g-1.5,T_,21,8);for(const y of[53.5,60.5,T_-1])bx(a0-.25,a1+.25,b0-.25,b1+.25,y,y+.4,40);for(const i of[a0,a1])for(const j of[b0,b1]){const m=i==a0?-.7:0,k=j==b0?-.7:0;bx(i+m,i+m+.7+.1,j+k,j+k+.8,g-1.5,T_,21);const c=p(i,j);box6(c[0],T_,c[1],1.2,1.6,1.2,40);taper(c[0],c[1],.62,.05,T_+1.6,T_+4,40,4)}
for(const[a,b,d,s]of[[ca,b0,0,-1],[ca,b1,0,1],[a0,cb,1,-1],[a1,cb,1,1]]){for(const t of[-1.35,1.35])lan(d?a:a+t,d?b+t:b,1.3,63,66.4,d,s,24);lan(a,b,1.2,55.4,57.6,d,s);const f=(t,y)=>d?P(a+s*.05,b+t,y):P(a+t,b+s*.05,y);for(let k=0;k<5;k++){const x=-2.8+k*1.4;quad4(f(x-.4,T_+.4),f(x+.4,T_+.4),f(x-.4,T_+1.2),f(x+.4,T_+1.2),40)}if(s>0&&!d){const N=10;for(let k=0;k<N;k++){const c=t=>P(ca+Math.cos(t)*.95,b1+.2,61.9+Math.sin(t)*.95);raw([...c(k/N*6.283),...c((k+1)/N*6.283),...P(ca,b1+.2,61.9)],33)}quad4(P(ca-.06,b1+.26,61.9),P(ca+.06,b1+.26,61.9),P(ca-.06,b1+.26,62.7),P(ca+.06,b1+.26,62.7),24);quad4(P(ca,b1+.26,61.84),P(ca,b1+.26,61.96),P(ca+.6,b1+.26,61.84),P(ca+.6,b1+.26,61.96),24)}}bx(a0,a1,b0,b1,T_,T_+.4,40,8);
const d=p(ca,b1+.1);lan(ca,b1,1.7,g-.2,g+2.2,0,1,20)}
// vestry under a pointed roof
{const x=-24.5,z=-1617.5,N=8,c=(k,r)=>[x+Math.cos((k+.5)*6.2832/N)*r,z+Math.sin((k+.5)*6.2832/N)*r];for(let k=0;k<N;k++){const a=c(k,4.6),b=c(k+1,4.6),F=front(b,a);sheer(a,b,g-1.5,52.4,21);F.q(F.L/2-.55,F.L/2+.55,.1,g+1.4,g+3.4,22);F.q(F.L/2-.8,F.L/2+.8,.05,g+1.1,g+3.8,40)}taper(x,z,5.2,.1,52.3,58.4,7,N)}
house([[-64,-1617],[-42,-1622.5],[-38,-1609],[-59,-1602]],52.8,{s:21,n:2,gh:3});house([[-43,-1621],[-28,-1621],[-27.5,-1614],[-41,-1611]],51.8,{s:21,n:2,gh:3});crowd(-10,-1606,5,7);for(const[x,z,h]of[[-58,-1588,8],[-5,-1623,6]])D.trees.push(x,z,gy(x,z),h)}
{// ---------- the corner of Jesmond Road and Osborne Road: retaining walls, rail bridges and tunnel mouths
const q=(a,b,y0,y1,s,Y0=y0,Y1=y1)=>quad4([a[0],y0,a[1]],[b[0],Y0,b[1]],[a[0],y1,a[1]],[b[0],Y1,b[1]],s);
for(const[br,R,o,m_=21,wide_=0,ho]of D.jcx.walls){const WD=wide_?5.3:3.8;const W=[];for(let i=0;i<R.length;i+=6)W.push(R.slice(i,i+6));const at=(w,k)=>[w[0]+w[4]*k,w[1]+w[5]*k];
for(let i=0;i<W.length-1;i++){const a=W[i],b=W[i+1],ta=a[2]+1,tb=b[2]+1,la=Math.min(a[3],a[2]-.2)-1.5,lb=Math.min(b[3],b[2]-.2)-1.5;q(a,b,la,ta,m_,lb,tb);q(at(a,.4),at(b,.4),a[2]-.5,ta,m_,b[2]-.5,tb);quad4([a[0],ta,a[1]],[...at(a,.4)].flatMap((v,i)=>i?[ta,v]:[v]),[b[0],tb,b[1]],[...at(b,.4)].flatMap((v,i)=>i?[tb,v]:[v]),40);
const A=at(a,WD),B=at(b,WD);quad4([a[0],a[2]+.05,a[1]],[A[0],ho?ho[i]:a[2]+.05,A[1]],[b[0],b[2]+.05,b[1]],[B[0],ho?ho[i+1]:b[2]+.05,B[1]],36)}
if(o){const[x,z,y,h]=o,a=W[0],b=W.at(-1),L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],m=W[W.length>>1],n=[-m[4],-m[5]],P=(t,k)=>[x+d[0]*t+n[0]*k,z+d[1]*t+n[1]*k],T_=Math.min(y+4.5,m[2]-.8);q(P(-h,.12),P(h,.12),y-.4,T_,24);for(const s of[-1,1])q(P(s*h,.2),P(s*(h+.6),.2),y-.8,T_+.6,40);q(P(-h-.6,.2),P(h+.6,.2),T_,T_+.6,40)}}
// square off the ground where two walls meet
for(const[c,a,b,y]of[[[87.4,-1605.4],[-.4,-.92],[1,-.2],47.12],[[35.2,-1709.4],[-.2,1],[-1,-.2],48.95],[[114.6,-1455],[.2,1],[1,.1],46.08]]){const p=(i,j)=>[c[0]+a[0]*i+b[0]*j,c[1]+a[1]*i+b[1]*j];lid([[c,p(4.4,0),p(4.4,4.4),p(0,4.4)]],y,36)}
// ---------- Jesmond Metro station: a low black glass box, the platforms out of sight below
const S=[[18.2,-1678.4],[24.1,-1677],[22.1,-1668.6],[33.4,-1665.4],[35.7,-1673],[42.1,-1672],[35.2,-1647],[11.3,-1653.2]],g=47.75;
S.forEach((a,i)=>{const b=S[(i+1)%8],L=Math.hypot(b[0]-a[0],b[1]-a[1]);sheer(a,b,g-1,g+3.05,22);sheer(a,b,g-1,g+.35,24);const F=i==6?front(b,a):null;const u=[(b[0]-a[0])/L,(b[1]-a[1])/L],c=[27,-1662],o=[-u[1],u[0]],s=(a[0]+b[0]-2*c[0])*o[0]+(a[1]+b[1]-2*c[1])*o[1]>0?1:-1,P=(t,k)=>[a[0]+u[0]*t+o[0]*k*s,a[1]+u[1]*t+o[1]*k*s];
q(P(-.3,.3),P(L+.3,.3),g+2.9,g+4.3,24);quad4(...[P(-.3,.3),P(-.3,0),P(L+.3,.3),P(L+.3,0)].map(p=>[p[0],g+2.9,p[1]]),24);const n=Math.max(2,Math.round(L/1.7));near(()=>{for(let k=0;k<=n;k++)q(P(L*k/n-.06,.07),P(L*k/n+.06,.07),g,g+2.95,16);q(P(0,.06),P(L,.06),g+1.5,g+1.58,16);for(let k=1;k<n;k++)q(P(L*k/n-.03,.34),P(L*k/n+.03,.34),g+2.95,g+4.25,16)});
if(i==6){const Fw=(t0,t1)=>{q(P(t0,.1),P(t1,.1),g,g+2.5,33);q(P(t0+.25,.14),P(t1-.25,.14),g,g+2.3,4);q(P(t0-.1,.38),P(t1+.1,.38),g+2.35,g+3,32)};Fw(3,8);Fw(15,20.5);
const f=s<0?front(P(L,0),P(0,0)):front(P(0,0),P(L,0)),str='JESMOND',w=width(str,.42);for(const t of[5.5,17.75]){const c=f.P(0,0),t_=Math.hypot(P(t,0)[0]-c[0],P(t,0)[1]-c[1]);words(f.at(.45),t_-w/2,g+2.47,.42,24,str)}}});
lid([S],g+3.9,9);S.forEach((a,i)=>sheer(a,S[(i+1)%8],g+3.8,g+4.3,24));
// forecourt, the yellow M, seats and bicycles
const pv=(R,s=33)=>drape(...R,s,.16);pv([[11,-1652.6],[35.4,-1646.4],[37.6,-1636],[7.5,-1638.5]]);
{const x=33,z=-1641,y=gy(x,z);box6(x,y-.3,z,.22,4,.22,24);box6(x,y+3.6,z,1.5,1.5,1.5,32);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const F=(u,v)=>[x+a*.78+(-b)*u,y+3.75+v,z+b*.78+a*u];for(const[u,v,U,V]of[[-.45,.15,-.28,1.05],[.28,.15,.45,1.05]])quad4(F(u,v),F(U,v),F(u,V),F(U,V),24);for(const s_ of[-1,1])quad4(F(s_*.45,1.05),F(s_*.28,1.05),F(s_*.1,.4),F(0,.55),24)}}
crowd(24,-1643,5,9);crowd(14,-1645,3,4);for(const[x,z]of[[18,-1640],[28,-1638.5]])box6(x,gy(x,z)-.2,z,2.4,.75,.7,20);
const walk=(L,w)=>{for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*w/2,(b[0]-a[0])/l*w/2],k=Math.ceil(l/3),f=(t,s)=>{const x=a[0]+(b[0]-a[0])*t+n[0]*s,z=a[1]+(b[1]-a[1])*t+n[1]*s;return[x,gy(x,z)+.2,z]};for(let j=0;j<k;j++)quad4(f(j/k,-1),f(j/k,1),f((j+1)/k,-1),f((j+1)/k,1),33)}};
walk([[8,-1645],[0,-1646]],2.6);walk([[25,-1637],[26,-1631],[40,-1630],[56,-1625.5]],2.6);walk([[38,-1645],[45,-1652],[47,-1668],[44,-1684]],2.6);
// ---------- white lines on the motorway and Jesmond Road
for(const[solid,w,p]of D.mw){const Q=[];for(let i=0;i<p.length;i+=3)Q.push(p.slice(i,i+3));let run=0;for(let i=0;i<Q.length-1;i++){const a=Q[i],b=Q[i+1],L=Math.hypot(b[0]-a[0],b[2]-a[2]);if(L<.05)continue;const x=(b[0]-a[0])/L,z=(b[2]-a[2])/L,f=(t,o)=>[a[0]+x*t-z*o,a[1]+(b[1]-a[1])*t/L,a[2]+z*t+x*o],bar=(s,e)=>quad4(f(s,-w/2),f(s,w/2),f(e,-w/2),f(e,w/2),33);if(solid)near(()=>bar(0,L));else{for(let s=-run;s<L;s+=9){const A=Math.max(0,s),B=Math.min(L,s+3.6);if(B>A)bar(A,B)}run=(run+L)%9}}}
// a sign gantry over the northbound deck, and tall lamps along its edge
{const[x,y,z,X,Y,Z]=D.jes.gantry,L=Math.hypot(X-x,Z-z),u=[(X-x)/L,(Z-z)/L],K=new Kit;for(const[a,b]of[[x,z],[X,Z]])K.beam(V(a,y-1,b),V(a,y+7.4,b),.45,.45);for(const h of[6,7.2])K.beam(V(x,y+h,z),V(X,y+h,Z),.3,.3);for(let k=0;k<8;k++){const t=k/8,s=(k+1)/8;K.beam(V(x+(X-x)*t,y+(k%2?7.2:6),z+(Z-z)*t),V(x+(X-x)*s,y+(k%2?6:7.2),z+(Z-z)*s),.14,.14)}for(const e of K.g)put(e,59);
const P=(t,k)=>[x+u[0]*t-u[1]*k,z+u[1]*t+u[0]*k];for(const[t0,t1]of[[1.6,8],[10,16.6]])for(const s of[-.3,.3]){q(P(t0,s),P(t1,s),y+5.3,y+8.3,61);const e=s*1.12;near(()=>{q(P(t0+.2,e),P(t1-.2,e),y+8,y+8.1,33);q(P(t0+.2,e),P(t1-.2,e),y+5.5,y+5.6,33);for(const[a,b,h]of[[.14,.6,7.2],[.14,.82,6.5],[.14,.45,5.9]])q(P(t0+(t1-t0)*a,e),P(t0+(t1-t0)*b,e),y+h,y+h+.3,33)})}}
for(let i=0;i<D.jes.lamps.length;i+=3){const[x,y,z]=D.jes.lamps.slice(i,i+3),n=D.jes.lamps.slice(i+3,i+6),a=n.length?n:D.jes.lamps.slice(i-3,i),L=Math.hypot(a[0]-x,a[2]-z)*(n.length?1:-1),d=[(a[0]-x)/L,(a[2]-z)/L],K=new Kit,m=[-d[1],d[0]],s=(x+m[0]>x)?1:-1;K.beam(V(x,y-.6,z),V(x,y+9.4,z),.2,.2);K.beam(V(x,y+9.4,z),V(x+m[0]*s*2.6,y+9.9,z+m[1]*s*2.6),.14,.14);for(const e of K.g)put(e,24);box6(x+m[0]*s*2.6,y+9.75,z+m[1]*s*2.6,.8,.2,.8,33)}
// ---------- the junction itself: a yellow box, stop lines and lights
const J=(x,z)=>[x,gy(x,z)+.3,z],ln=(a,b,w,s)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L*w/2,(b[0]-a[0])/L*w/2],k=Math.ceil(L/4),f=(t,o)=>J(a[0]+(b[0]-a[0])*t+n[0]*o,a[1]+(b[1]-a[1])*t+n[1]*o);for(let i=0;i<k;i++)quad4(f(i/k,-1),f(i/k,1),f((i+1)/k,-1),f((i+1)/k,1),s)};
{const c=[[91.6,-1641.6],[99.6,-1645.6],[102.6,-1638.6],[94.6,-1634.8]],mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];near(()=>{for(let i=0;i<4;i++)ln(c[i],c[(i+1)%4],.2,32);for(let k=1;k<5;k++){const t=k/5;ln(mix(c[0],c[1],t),mix(c[0],c[3],t),.13,32);ln(mix(c[2],c[1],t),mix(c[2],c[3],t),.13,32);ln(mix(c[0],c[1],t),mix(c[2],c[1],t),.13,32);ln(mix(c[0],c[3],t),mix(c[2],c[3],t),.13,32)}})}
for(const[x,z,dx,dz,w]of[[86.5,-1634.6,.86,-.5,7],[111,-1636,-.86,.5,7],[98,-1653.4,.1,1,4.6],[101.6,-1618,-.1,-1,4]]){const n=[-dz,dx];ln([x-n[0]*w/2,z-n[1]*w/2],[x+n[0]*w/2,z+n[1]*w/2],.4,33);near(()=>{for(const e of[2,4.4])for(let o=-w/2;o<=w/2;o+=.9){const p=[x+dx*e+n[0]*o,z+dz*e+n[1]*o];quad4(J(p[0]-.13,p[1]-.13),J(p[0]+.13,p[1]-.13),J(p[0]-.13,p[1]+.13),J(p[0]+.13,p[1]+.13),33)}});for(const s of[-1,1]){const p=[x+n[0]*s*(w/2+1),z+n[1]*s*(w/2+1)],y=gy(...p);taper(p[0],p[1],.1,.1,y-.4,y+2.6,24,6);box6(p[0],y+2.5,p[1],.5,1.35,.5,24);for(const[k,c]of[[3.5,31],[3.08,32],[2.68,38]])box6(p[0]-dx*.16,y+k,p[1]-dz*.16,.3,.26,.3,c)}}
// the roundabout on Sandyford Road
{const[x,z,y]=D.jcx.rb,N=20,c=(k,r)=>[x+Math.cos(k/N*6.2832)*r,z+Math.sin(k/N*6.2832)*r],R=r=>Array.from({length:N},(_,k)=>c(k,r));for(let k=0;k<N;k++)sheer(c(k,4.6),c(k+1,4.6),y-1,y+.4,40);lid([R(4.6)],y+.4,40);for(let k=0;k<N;k++)sheer(c(k,4.1),c(k+1,4.1),y+.3,y+.62,19);lid([R(4.1)],y+.62,12);D.trees.push(x,z,y+.4,6.5)}}

{// ---------- Castle Leazes student village: parapets, panels and planting on the roofs, glazed corners below
D.leaz.w.forEach(([x,z,X,Z,h,f,w],i)=>{const F=front([x,z],[X,Z]),L=F.L,g=Math.min(gy(x,z),gy(X,Z));for(const o of[-w,w])for(const q of[0])F.box(0,L,o-.2,o+.2,h-.1,h+.55,[43,9,47][i%3]);for(const t of[0,L])F.box(t-.2,t+.2,-w,w,h-.1,h+.55,[43,9,47][i%3]);
const C=F.P(L*.5,0);box6(...F.P(L*.12,0).flatMap((v,k)=>k?[h,v]:[v]),3.4,2.3,3.4,43);
near(()=>{if(i%3)for(let t=L*.25;t<L-5;t+=3.1)for(const o of[-2.4,2.4])quad4(...[[t,o-1.3,.25],[t+2.6,o-1.3,.25],[t,o+1.3,.8],[t+2.6,o+1.3,.8]].map(([a,b,c])=>{const p=F.P(a,b);return[p[0],h+c,p[1]]}),51);else{const p=[F.P(L*.25,-w+1.2),F.P(L-3,-w+1.2),F.P(L-3,w-1.2),F.P(L*.25,w-1.2)];lid([p],h+.12,12)}
// tall pale-framed windows on the ends, and a band at every other floor
for(const[a,b]of[[F.P(0,-w),F.P(0,w)],[F.P(L,w),F.P(L,-w)]]){let E_=front(a,b);const c=E_.P(E_.L/2,1),m=F.P(L/2,0),d=F.P(a[0]==F.P(0,-w)[0]?0:L,0);if(Math.hypot(c[0]-m[0],c[1]-m[1])<L/2)E_=front(b,a);for(let k=1;k<f;k++)E_.q(E_.L*.36,E_.L*.64,.12,g+k*3.05+1,g+k*3.05+3,22)}})});
for(const[i,e]of[[9,1],[20,1],[6,1],[15,0]]){const q=D.leaz.w[i],F=front(q.slice(0,2),q.slice(2,4)),t=e?F.L:0,p=F.P(t,0),g=gy(...p);F.box(Math.min(t,t+(e?1:-1)*2.6),Math.max(t,t+(e?1:-1)*2.6),-q[6],q[6],g+3.4,g+3.9,47);for(const o of[-5,5]){const c=F.P(t+(e?2.1:-2.1),o);box6(c[0],g-.5,c[1],.5,4,.5,47)}}
{const[x,z]=D.leaz.hub,y=gy(x,z);taper(x,z,5,5,y-.6,y+.35,40,18);taper(x,z,4.6,4.6,y+.2,y+.55,12,18);D.trees.push(x,z,y+.4,6)}}
{// ---------- the Keelmen's Hospital, 1701: dark brick round a garden, pantiles, scrolled dormers and the white clock tower
const f0=[237,-356.7],f1=[270.5,-381],b1=[242,-418.5],b0=[208.5,-394.2],B=22.9,E=29,K=32.6,W=8,br=2,mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],tri=(a,b,c,s)=>raw([...a,...b,...c],s);
const win=(F,x,y,o=0)=>{F.q(x-.75,x+.75,o+.04,y-.12,y+1.62,33);F.q(x-.62,x+.62,o+.08,y,y+1.5,22);near(()=>{for(const d of[-.31,0,.31])F.q(x+d-.035,x+d+.035,o+.11,y,y+1.5,33);for(const d of[.5,1])F.q(x-.62,x+.62,o+.11,y+d-.035,y+d+.035,33);F.q(x-.85,x+.85,o+.06,y+1.62,y+1.85,1)})};
// one side of the square: outer wall, courtyard wall, and a tiled roof between; gabled where it runs through to the corner
const range=(a,b,gab,xs)=>{const F=front(a,b),L=F.L,I=front(F.P(L,-W),F.P(0,-W)),lo=Math.min(gy(...a),gy(...b),B)-1.6;for(const[G,m]of[[F,1],[I,0]]){G.q(0,L,0,m?lo:B-2,E,br);G.box(0,L,0,.1,B+3,B+3.18,45);G.box(-.1,L+.1,-.1,.28,E-.12,E+.1,24);const n=xs&&m?xs:Array.from({length:Math.round(L/4.4)},(_,i,_n)=>(i+.5)/Math.round(L/4.4));for(const t of n)for(const y of[B+.95,B+4])win(G,L*t,y)}
const s=gab?0:-W*.5+.2,p=(x,o,y)=>v3(F.P(x,o),y),e0=gab?-.12:0,e1=gab?L+.12:L;quad4(p(e0,.32,E-.02),p(e1,.32,E-.02),p(e0,-W/2,K),p(e1,-W/2,K),6);quad4(p(e1,-W-.32,E-.02),p(e0,-W-.32,E-.02),p(e1,-W/2,K),p(e0,-W/2,K),6);
if(gab)for(const[x,o]of[[0,-1],[L,1]]){const A=o<0?F.P(0,-W):F.P(L,0),Z_=o<0?F.P(0,0):F.P(L,-W),G=front(A,Z_);G.q(0,W,0,lo,E,br);tri(v3(G.P(0,0),E),v3(G.P(W,0),E),v3(G.P(W/2,0),K+.35),br);for(const d of[0,W]){const q=[G.P(d,0),G.P(W/2,0),G.P(d,-.45),G.P(W/2,-.45)];quad4(v3(q[0],E+.35),v3(q[1],K+.7),v3(q[2],E+.35),v3(q[3],K+.7),40);quad4(v3(q[0],E-.05),v3(q[1],K+.3),v3(q[0],E+.35),v3(q[1],K+.7),40)}G.box(0,W,0,.1,B+3,B+3.18,45);for(const y of[B+.95,B+4])for(const t of[.28,.72])win(G,W*t,y);G.q(W/2-.5,W/2+.5,.06,E+.7,E+2,24)}
return F};
const F=range(f0,f1,true,[.05,.155,.265,.385,.615,.72,.83,.945]),Q=range(b1,b0,true);const L=F.L,LB=Q.L;
const side=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);return[mix(a,b,W/d),mix(a,b,1-W/d)]};const[s0,s1]=side(f1,b1),[s2,s3]=side(b0,f0),R=range(s0,s1,false),S=range(s2,s3,false);
// dormers with curly gables, two to the street and one on each other side
const dorm=(F,x)=>{const y0=E-.2,h=2.5,w=1.75,G=front(F.P(x-w,.12),F.P(x+w,.12)),l=w*2,top=y0+h;G.q(0,l,0,y0,top,br);G.box(-.1,l+.1,0,.14,y0+.05,y0+.25,45);
const o=[[0,0],[0,.35],[.32,.62],[.7,.75],[.72,1.15],[1.05,1.5],[w,1.72]],P_=(u,v)=>v3(G.P(u,.02),top+v);for(let i=0;i<o.length-1;i++)for(const m of[0,1]){const f=u=>m?l-u:u,a=o[i],b=o[i+1];if(a[0]!=b[0])quad4(P_(f(a[0]),0),P_(f(b[0]),0),P_(f(a[0]),a[1]),P_(f(b[0]),b[1]),br);const q=(u,v,d)=>v3(G.P(f(u),d),top+v);quad4(q(...a,.1),q(...b,.1),q(a[0],a[1]+.16,.1),q(b[0],b[1]+.16,.1),45);quad4(q(a[0],a[1]+.16,.1),q(b[0],b[1]+.16,.1),q(a[0],a[1]+.16,-.35),q(b[0],b[1]+.16,-.35),45)}
G.q(w-.45,w+.45,.06,y0+.75,y0+1.75,24);near(()=>{for(const[u,v]of[[w,.75],[w-.6,.3],[w+.6,.3]]){for(let i=0;i<8;i++){const a=i/8*6.2832,b=(i+1)/8*6.2832,c=(t,r)=>P_(u+Math.cos(t)*r,v+Math.sin(t)*r).map((q,k)=>q);const n=front(F.P(0,0),F.P(1,0)),z=p=>[p[0]+(F.P(0,1)[0]-F.P(0,0)[0])*.08,p[1],p[2]+(F.P(0,1)[1]-F.P(0,0)[1])*.08];quad4(z(c(a,.18)),z(c(b,.18)),z(c(a,.3)),z(c(b,.3)),45)}}});
const c=(u,d,y)=>v3(G.P(u,-d),y);for(const u of[0,l])raw([...c(u,0,y0),...c(u,0,top),...c(u,3.1,top)],br);quad4(c(-.12,0,top-.1),c(-.12,3.1,top-.1),c(w,.1,top+.95),c(w,4,top+.95),6);quad4(c(l+.12,0,top-.1),c(l+.12,3.1,top-.1),c(w,.1,top+.95),c(w,4,top+.95),6)};
dorm(F,L*.21);dorm(F,L*.79);dorm(Q,LB/2);dorm(R,R.L/2);dorm(S,S.L/2);
for(const[G,x]of[[F,L*.09],[F,L*.4],[F,L*.66],[Q,LB*.25],[Q,LB*.75],[R,R.L*.25],[S,S.L*.7]]){const p=G.P(x,-W/2+.3);box6(p[0],K-1,p[1],1.5,2.9,1,br);box6(p[0],K+1.8,p[1],1.7,.2,1.2,45)}
// the tower: door and pediment, plaque, sundial, little window, clock, lead dome and a boat for a vane
{const c=L*.5,w=2.15,y1=37.1;F.box(c-w,c+w,-3.6,.55,B-2.4,y1-2.9,33);const cx=F.P(c,-1.5),oct=k=>Array.from({length:8},(_,i)=>{const p=[[-1,-.55],[-.55,-1],[.55,-1],[1,-.55],[1,.55],[.55,1],[-.55,1],[-1,.55]][i];return F.P(c+p[0]*w*k,-1.52+p[1]*2.07*k)});const O=oct(1);for(let i=0;i<8;i++)sheer(O[i],O[(i+1)%8],y1-2.95,y1,33);lid([O],y1,33);for(let i=0;i<8;i++)sheer(oct(1.04)[i],oct(1.04)[(i+1)%8],y1-.1,y1+.18,40);
const N=14,M=5,s=(i,j)=>{const a=i/N*6.2832,b=j/M*Math.PI/2,r=Math.cos(b)*1.95;return[cx[0]+Math.cos(a)*r,y1+.15+Math.sin(b)*1.75,cx[1]+Math.sin(a)*r]};for(let i=0;i<N;i++)for(let j=0;j<M;j++)quad4(s(i,j),s(i+1,j),s(i,j+1),s(i+1,j+1),47);box6(cx[0],y1+1.8,cx[1],.12,2,.12,24);const v=front(cx,F.P(c+1,-1.5));quad4(v3(v.P(-.6),y1+3),v3(v.P(.6),y1+3),v3(v.P(-.85),y1+3.35),v3(v.P(.85),y1+3.35),24);
const D_=(r,o,sl,n=18)=>{for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=t=>v3(F.P(c+Math.cos(t)*r,o),y1-1.45+Math.sin(t)*r);raw([...p(a),...p(b),...v3(F.P(c,o),y1-1.45)],sl)}};D_(1.32,.6,24);D_(1.2,.64,4);D_(1.12,.67,24);near(()=>{for(let i=0;i<12;i++){const a=i/12*6.2832,p=(t,r)=>v3(F.P(c+Math.cos(t)*r,.7),y1-1.45+Math.sin(t)*r);quad4(p(a-.06,.85),p(a+.06,.85),p(a-.05,1.08),p(a+.05,1.08),33)}F.q(c-.05,c+.05,.71,y1-1.5,y1-.6,33);F.q(c-.1,c+.7,.71,y1-1.5,y1-1.38,33)});
for(const u of[-1.9,1.9])F.box(c+u-.22,c+u+.22,.55,.72,B-.5,y1-3.1,33);F.box(c-w-.1,c+w+.1,.5,.8,B+3.6,B+3.85,40);F.box(c-w-.1,c+w+.1,.5,.8,E+.9,E+1.15,40);
F.q(c-.95,c+.95,.6,B-.3,B+2.5,40);F.q(c-.8,c+.8,.64,B-.3,B+2.3,16);tri(v3(F.P(c-1.3,.8),B+2.65),v3(F.P(c+1.3,.8),B+2.65),v3(F.P(c,.8),B+3.4),40);F.q(c-.35,c+.35,.6,y1-4.1,y1-3.1,22);
F.q(c-1,c+1,.6,E+1.35,E+2.95,3);near(()=>{F.q(c-1,c+1,.63,E+1.35,E+1.43,43);F.q(c-1,c+1,.63,E+2.87,E+2.95,43);const p=(u,h)=>v3(F.P(c+u,.66),E+h);raw([...p(-.5,1.6),...p(-.38,1.6),...p(.5,2.7)],24);F.q(c-1.1,c+1.1,.6,B+4.1,B+5.7,3);for(let i=0;i<5;i++)F.q(c-.8+.1*(i%2),c+.8-.12*(i%3),.63,B+4.35+i*.26,B+4.43+i*.26,24)})}
F.q(L*.6675-.65,L*.6675+.65,.06,B+3.6,B+5.5,3);
// terrace, retaining wall of old stone under a red brick one, railings, and steps down to the street
{const T_=22,o=4.4,e=L-1.5,p=(x,d)=>F.P(x,d);lid([[p(-6,o),p(e,o),p(e,-.1),p(-6,-.1)]],T_,13);F.q(-6,e,o,14.6,19.3,21);F.box(-6,e,o-.45,o,19.2,T_+.15,21);for(const[x0,x1]of[[-6,L*.42]]){F.q(x0,x1,o+.02,T_-1,T_+.9,1);F.q(x0,x1,o-.4,T_-1,T_+.9,1);F.box(x0-.05,x1+.05,o-.5,o+.12,T_+.88,T_+1.05,45)}F.box(L*.42,e,o-.5,o+.12,T_+.1,T_+.3,45);
near(()=>{for(let x=L*.42+.3;x<e;x+=.55)F.q(x-.05,x+.05,o-.2,T_+.3,T_+1.5,24);F.q(L*.42,e,o-.2,T_+1.4,T_+1.5,24)});
const E1=front(p(e,o),p(e,-.1));E1.q(0,E1.L,0,14.6,T_+.15,21);F.box(L*.5-1.6,L*.5+1.6,.5,1.9,T_-.2,B-.32,40);for(let i=0;i<4;i++)F.box(L*.5-1.6,L*.5+1.6,1.9+i*.35,2.25+i*.35,T_-.2,T_+.5-i*.15,40);
const n=20,h=(T_-16.3)/n;for(let i=0;i<n;i++)F.box(e+.05+i*.42,e+.47+i*.42,1.4,4.2,14.8,T_-h*i,40);for(const d of[1.2,4.4])quad4(v3(p(e,d),14.8),v3(p(e+n*.42,d),14.8),v3(p(e,d),T_+1),v3(p(e+n*.42,d),17.2),21)}
crowd(...F.P(L*.3,2.4),2,2,22.05);const m=mix(mix(f0,f1,.5),mix(b0,b1,.5),.5);for(const[u,v]of[[-7,-8],[6,5],[-3,7]])D.trees.push(m[0]+u,m[1]+v,22.6,6.5)}

{// ---------- Manors Metro: a red-brick forecourt in the hollow, steps down from New Bridge Street, a low wall and the yellow M at the top
const T_=[72.6,-701.5],B_=[67.4,-683.6],y0=35.75,y1=31.55,F=front(T_,B_),L=F.L,n=26;
for(let i=0;i<n;i++){const y=y0-(y0-y1)*(i+1)/n;F.box(L*i/n,L*(i+1)/n,-1.7,1.7,y-2.6,y,i==12||i==13?43:40)}
for(const s of[-1.85,1.85]){const k=(x,d)=>v3(F.P(x,s),y0-(y0-y1)*x/L+d);quad4(k(0,-3),k(L,-3),k(0,1),k(L,1),2);quad4(v3(F.P(0,s-.18),y0+1),v3(F.P(L,s-.18),y1+1),v3(F.P(0,s+.18),y0+1),v3(F.P(L,s+.18),y1+1),40);near(()=>{quad4(k(0,1.6),k(L,1.6),k(0,1.68),k(L,1.68),24);for(let x=.5;x<L;x+=2)quad4(k(x-.04,.9),k(x+.04,.9),k(x-.04,1.65),k(x+.04,1.65),24)})}
const C_=[[47,-683],[66,-682.6],[69.2,-682],[62.4,-657],[47,-655]];for(let i=0;i<9;i++)for(let j=0;j<11;j++){const p=(u,v)=>{const a=47+(1-v)*0,b=69.2-6.8*v;const x=a+(b-a)*u,z=-682.6+27*v;return[x,gy(x,z)+.14,z]};quad4(p(i/9,j/11),p(i/9,(j+1)/11),p((i+1)/9,j/11),p((i+1)/9,(j+1)/11),63)}
const x=76,z=-706.5,y=gy(x,z);box6(x,y-.3,z,.22,4,.22,24);box6(x,y+3.6,z,1.5,1.5,1.5,32);
crowd(56,-668,7,8);crowd(70,-707,3,3);for(const[a,b]of[[50,-660],[50,-676]])D.trees.push(a,b,gy(a,b),4.5)
{// the spiral stair in Oxford Street, at the far end of the motorway footbridge
const c=[-121,-729.9],y1=44.92,g=gy(c[0],c[1])-.1,n=46,T_=2.02*6.2832,r0=.55,r1=3.45,p=(a,r,y)=>[c[0]+Math.cos(a)*r,y,c[1]+Math.sin(a)*r];taper(c[0],c[1],.6,.6,g-1,y1+1.1,21,10);
for(let i=0;i<n;i++){const a=-T_*i/n+.18,b=-T_*(i+1)/n+.18,y=y1-(y1-g)*(i+1)/n,h=(y1-g)/n;quad4(p(a,r0,y),p(b,r0,y),p(a,r1,y),p(b,r1,y),43);quad4(p(a,r0,y),p(a,r1,y),p(a,r0,y+h),p(a,r1,y+h),9);quad4(p(a,r0,y-.35),p(b,r0,y-.35),p(a,r1,y-.35),p(b,r1,y-.35),4);if(i>1&&i<n-2){quad4(p(a,r1,y-.4),p(b,r1,y-.4-h),p(a,r1,y+1.25),p(b,r1,y+1.25-h),4);quad4(p(a,r1-.16,y-.4),p(b,r1-.16,y-.4-h),p(a,r1-.16,y+1.25),p(b,r1-.16,y+1.25-h),4);quad4(p(a,r1-.16,y+1.25),p(b,r1-.16,y+1.25-h),p(a,r1,y+1.25),p(b,r1,y+1.25-h),21)}}}

{// the landing of the motorway footbridge on the bank by Manors
const a=30.2,b=40.5,n=-716.4,s=-709,y=35.9,q=[[a,n],[b,n],[b,s],[a,s]],lo=30;lid([q],y,13);for(let i=0;i<4;i++)sheer(q[i],q[(i+1)%4],i==1?y-1.2:lo,y,21);
const wall=(x,z,X,Z)=>{const l=Math.hypot(X-x,Z-z);box6((x+X)/2,y-.05,(z+Z)/2,Math.abs(X-x)+.35,1.05,Math.abs(Z-z)+.35,21);box6((x+X)/2,y+1,(z+Z)/2,Math.abs(X-x)+.5,.16,Math.abs(Z-z)+.5,40)};wall(a+.1,s-.1,b,s-.1);wall(a+.1,s-.1,a+.1,-711.8);wall(a+.1,-715.1,a+.1,n)}
}

{// ---------- St Dominic's, 1869-73: a tall narrow nave of squared sandstone, steep slates, a wheel window to the street and a round apse
const A=[514.4,-713.6],d=[.3475,.9377],n=[-.9377,.3475],P=(t,o)=>[A[0]+d[0]*t+n[0]*o,A[1]+d[1]*t+n[1]*o],g=34.2,S=21,tri=(a,b,c,s)=>raw([...a,...b,...c],s);
const slope=(t0,t1,o0,y0,o1,y1,s=5)=>quad4(v3(P(t0,o0),y0),v3(P(t1,o0),y0),v3(P(t0,o1),y1),v3(P(t1,o1),y1),s);
// a lancet: pointed, with a pale stone surround
const lan=(F,x,y,w,h,o=0,s=22,m=1)=>{const t=(e,k,sl)=>{F.q(x-w/2-e,x+w/2+e,o+k,y-e*.6,y+h,sl);tri(v3(F.P(x-w/2-e,o+k),y+h),v3(F.P(x+w/2+e,o+k),y+h),v3(F.P(x,o+k),y+h+w*.95+e*1.5),sl)};if(m)t(.22,.05,40);t(0,.09,s)};
const E=49.4,R=57,W=5,N0=-1.3,N1=45;
// nave walls and roof
for(const s of[-1,1]){const F=s>0?front(P(N0,W),P(N1,W)):front(P(N1,-W),P(N0,-W)),X=t=>s>0?t-N0:N1-t;F.q(0,F.L,0,g,E,S);F.box(-.1,F.L+.1,-.1,.35,E-.35,E+.05,40);slope(N0-.2,N1,s*(W+.4),E-.15,0,R);
for(let i=0;i<7;i++){const t=2.4+i*4.6;for(const k of[-1.05,0,1.05])lan(F,X(t+k),46,.62,k?1.7:2.1,0);F.box(X(t+2.3)-.3,X(t+2.3)+.3,0,.55,g,E-.5,S)}
// aisles
const w=W+4.3,a0=1.2,a1=33.6,G=s>0?front(P(a0,w),P(a1,w)):front(P(a1,-w),P(a0,-w)),Y=t=>s>0?t-a0:a1-t;G.q(0,G.L,0,g,41.6,S);G.box(-.1,G.L+.1,-.1,.3,41.35,41.75,40);slope(a0-.1,a1+.1,s*(w+.35),41.55,s*W,45.4);for(const t of[a0,a1]){quad4(v3(P(t,s*W),g),v3(P(t,s*w),g),v3(P(t,s*W),45.4),v3(P(t,s*w),41.6),S)}
for(let i=0;i<7;i++){const t=2.9+i*4.6;for(const k of s<0?[0]:[-.75,.75])if(t+k<a1-.6)lan(G,Y(t+k),37.6,.7,1.9);if(i<6)G.box(Y(t+2.3)-.35,Y(t+2.3)+.35,0,.8,g,40.6,S)}
// the cross wing
const c=37.6,h=3.7,k=11,e=50.6,r=55.2,ga=front(...(s>0?[P(c-h,k),P(c+h,k)]:[P(c+h,-k),P(c-h,-k)]));ga.q(0,ga.L,0,g,e,S);tri(v3(ga.P(0,0),e),v3(ga.P(ga.L,0),e),v3(ga.P(ga.L/2,0),r),S);for(const q of[-1,1]){sheer(P(c+q*h,s*W),P(c+q*h,s*k),g,e,S);quad4(v3(P(c+q*(h+.35),s*1),e-.3),v3(P(c+q*(h+.35),s*(k+.3)),e-.3),v3(P(c,s*1),r+.1),v3(P(c,s*(k+.3)),r+.1),5)}for(const x of[-1.3,0,1.3])lan(ga,ga.L/2+x,43.4,.8,x?3.4:4.4);F.box(0,.01,0,.01,g,g+.1,S)}
// the street front
{const F=front(P(N0,-W),P(N0,W)),L=F.L,m=L/2,tp=(x,y)=>v3(F.P(x,0),y);F.q(0,L,0,g,E,S);tri(tp(0,E),tp(L,E),tp(m,R),S);for(const s of[-1,1]){quad4(v3(F.P(m+s*(m+.35),.35),E-.1),v3(F.P(m,.35),R+.45),v3(F.P(m+s*(m+.35),-.5),E-.1),v3(F.P(m,-.5),R+.45),40);quad4(v3(F.P(m+s*(m+.35),.35),E-.55),v3(F.P(m,.35),R),v3(F.P(m+s*(m+.35),.35),E-.1),v3(F.P(m,.35),R+.45),40)}
const p=F.P(m,-.1);box6(p[0],R+.3,p[1],.2,1.9,.2,40);const q=front(F.P(0,-.1),F.P(L,-.1));q.box(m-.55,m+.55,-.1,.1,R+1.35,R+1.6,40);
const cy=48.4,disc=(r,o,s,k=22)=>{for(let i=0;i<k;i++){const a=i/k*6.2832,b=(i+1)/k*6.2832,z=t=>v3(F.P(m+Math.cos(t)*r,o),cy+Math.sin(t)*r);tri(z(a),z(b),v3(F.P(m,o),cy),s)}};disc(3.05,.06,40);disc(2.7,.1,22);disc(.85,.2,40);disc(.5,.24,22,12);
for(let i=0;i<12;i++){const a=i/12*6.2832,z=(t,r)=>v3(F.P(m+Math.cos(t)*r,.16),cy+Math.sin(t)*r);quad4(z(a-.09,.8),z(a+.09,.8),z(a-.035,2.72),z(a+.035,2.72),40);near(()=>{const b=a+.2618;for(let j=0;j<6;j++){const u=j/6*6.2832,w=(j+1)/6*6.2832,y=t=>v3(F.P(m+Math.cos(b)*2.28+Math.cos(t)*.36,.18),cy+Math.sin(b)*2.28+Math.sin(t)*.36);quad4(y(u),y(w),v3(F.P(m+Math.cos(b)*2.28+Math.cos(u)*.48,.18),cy+Math.sin(b)*2.28+Math.sin(u)*.48),v3(F.P(m+Math.cos(b)*2.28+Math.cos(w)*.48,.18),cy+Math.sin(b)*2.28+Math.sin(w)*.48),40)}})}
for(let i=0;i<7;i++)if(i!=3)lan(F,m+(i-3)*1.2,41.6,.72,1.8,0,45);F.box(m-.75,m+.75,0,.5,41.2,44.2,40);tri(v3(F.P(m-.95,.5),44.1),v3(F.P(m+.95,.5),44.1),v3(F.P(m,.5),45.3),40);F.q(m-.4,m+.4,.55,41.6,43.8,45);F.box(m-.2,m+.2,.55,.75,41.7,43.2,40);F.box(0,L,0,.18,45.45,45.7,40);
for(const[x,w,t]of[[.1,.9,51.2],[L-.2,1.35,53.4]]){F.box(x-w,x+w,-1.6,.75,g,t-2.2,S);const a=F.P(x,-.4);taper(a[0],a[1],w*1.15,.05,t-2.2,t+1,x<1?S:5,8);F.box(x-.4,x+.4,.75,.85,46,47.8,40)}
// the later porch
F.box(m-4.2,m+4.2,0,2.8,g,39.7,46);F.box(m-4.35,m+4.35,0,2.95,39.7,40,40);F.q(m-1.2,m+1.2,2.86,35.6,38.4,20);F.q(m-.05,m+.05,2.9,35.6,38.4,24);for(const x of[-3,-2.1,2.1,3])F.q(m+x-.25,m+x+.25,2.86,36.6,38.6,22)}
// apse, nine high lancets, and the low walk round it
{const N=9,arc=(r,i)=>{const a=-Math.PI/2+i/N*Math.PI;return P(N1+Math.cos(a)*r*.92,-Math.sin(a)*r)},top=v3(P(N1-.5,0),R);for(let i=0;i<N;i++){const a=arc(W,i),b=arc(W,i+1),F=front(b,a);F.q(0,F.L,0,g,E,S);lan(F,F.L/2,44.4,.62,3);tri(v3(arc(W+.4,i),E-.1),v3(arc(W+.4,i+1),E-.1),top,5);const c=arc(W+2.9,i),e=arc(W+2.9,i+1);sheer(c,e,g,40.3,S);quad4(v3(c,40.3),v3(e,40.3),v3(a,42.2),v3(b,42.2),5)}}
// vestries on the west side
{const q=[P(42,9),P(42,17.5),P(49,17.5),P(49,9)];for(let i=0;i<4;i++)sheer(q[i],q[(i+1)%4],g,42.4,S);lid([q],42.4,9)}
// the gate tower: arch below, blind arcade, a hipped cap with four little gables; a wing joins it to the church
{const c=[502.4,-707.2],h=2.9,q=(a,b)=>[c[0]+d[0]*a+n[0]*b,c[1]+d[1]*a+n[1]*b],y=47.2,K=[[-h,-h],[-h,h],[h,h],[h,-h]].map(p=>q(...p));
for(let i=0;i<4;i++){const F=front(K[i],K[(i+1)%4]),L=F.L;F.q(0,L,0,g,y,S);F.box(-.15,L+.15,-.1,.25,y-.3,y+.1,40);F.box(-.05,L+.05,0,.15,43.1,43.35,40);for(let k=0;k<4;k++)lan(F,L*(k+.5)/4,43.8,.7,1.7,0,45);for(const x of[.3,L-.3])F.box(x-.4,x+.4,0,.35,g,42.6,S);tri(v3(F.P(-.3,.3),y),v3(F.P(L+.3,.3),y),v3(q(0,0),51.4),5);tri(v3(F.P(L/2-.8,.2),y+.5),v3(F.P(L/2+.8,.2),y+.5),v3(F.P(L/2,.2),y+2.1),40);tri(v3(F.P(L/2-.8,.2),y+.5),v3(F.P(L/2,.2),y+2.1),v3(F.P(L/2,-1.6),y+2),5);tri(v3(F.P(L/2+.8,.2),y+.5),v3(F.P(L/2,.2),y+2.1),v3(F.P(L/2,-1.6),y+2),5);
if(i==0){lan(F,L/2,35.4,2.9,2.7,0,24);lan(F,L/2,41,.6,1,0,45)}}
const w=[P(1.2,W+4.3),P(7.4,W+4.3),q(h,-h),q(-h,-h)];for(let i=0;i<4;i++)sheer(w[i],w[(i+1)%4],g,43.4,S);lid([w],43.4,5)}}
{// ---------- the Laing Art Gallery, 1904: pale ashlar, a rusticated ground floor, Ionic pavilions, and the domed tower on the corner
const S=0,T=40,y0=38.6,C_=54.2,H=55.9,tri=(a,b,c,s)=>raw([...a,...b,...c],s);
const arc=(F,x,y,w,h,o,s)=>{F.q(x-w/2,x+w/2,o,y,y+h,s);for(let i=0;i<8;i++){const a=i/8*Math.PI,b=(i+1)/8*Math.PI,p=t=>v3(F.P(x+Math.cos(t)*w/2,o),y+h+Math.sin(t)*w/2);tri(p(a),p(b),v3(F.P(x,o),y+h),s)}};
const rust=(F,x0,x1,o,y1)=>{for(let y=40.3;y<y1;y+=.95)F.box(x0,x1,o-.1,o+.16,y,y+.8,S)};
const ion=(F,x,o)=>{const p=F.P(x,o);taper(p[0],p[1],.42,.36,46.8,52.6,T,10);F.box(x-.6,x+.6,o-.5,o+.5,46.3,46.8,T);F.box(x-.62,x+.62,o-.5,o+.5,52.6,53.1,T)};
const ring=[[-195,-761],[-196.4,-791.6],[-226.4,-791.6],[-222.9,-761]];for(let i=0;i<4;i++)sheer(ring[i],ring[(i+1)%4],y0,H-.6,S);lid([ring],54.9,9);
for(let i=0;i<4;i++){const a=ring[i],b=ring[(i+1)%4],F=front(...(i==0?[a,b]:[a,b]));F.box(0,F.L,-.45,.05,H-1.2,H,T)}
// roof lights running round the galleries
for(const[a,b,w]of[[[-199.6,-764.5],[-200.6,-788.5],4.4],[[-220,-764.5],[-222.6,-788.5],4.4],[[-203,-763.9],[-217.6,-763.9],3.6],[[-204,-788.8],[-219,-788.8],3.6]]){const F=front(a,b),L=F.L;for(const s of[-1,1])quad4(v3(F.P(0,s*w/2),54.9),v3(F.P(L,s*w/2),54.9),v3(F.P(0,0),57),v3(F.P(L,0),57),35);for(const x of[0,L])tri(v3(F.P(x,-w/2),54.9),v3(F.P(x,w/2),54.9),v3(F.P(x,0),57),43);near(()=>{for(let x=1.5;x<L;x+=1.5)for(const s of[-1,1])quad4(v3(F.P(x-.06,s*w/2),55),v3(F.P(x+.06,s*w/2),55),v3(F.P(x-.06,0),57.08),v3(F.P(x+.06,0),57.08),43)})}
// Higham Place: five bays
{const F=front(ring[0],ring[1]),L=F.L,m=L/2;rust(F,0,L,.05,45.6);F.box(-.05,L+.05,0,.45,45.7,46.3,T);F.box(-.1,L+.1,0,.35,53.1,53.7,T);F.box(-.2,L+.2,0,1,C_,C_+.5,T);near(()=>{for(let x=.4;x<L;x+=.8)F.box(x-.15,x+.15,.1,.85,C_-.3,C_,T)});
for(const[c,blind]of[[3.9,1],[L-3.9,0]]){F.box(c-3.5,c+3.5,0,.35,46.3,53.7,S);for(const x of[-2.9,2.9])ion(F,c+x,.75);F.box(c-3.6,c+3.6,0,1.3,53.1,C_,T);F.box(c-3.7,c+3.7,0,1.6,C_,C_+.55,T);arc(F,c,41.4,2.1,2,.24,T);arc(F,c,41.6,1.7,1.7,.28,22);for(const[x,w]of[[-1.45,.75],[0,1.5],[1.45,.75]]){F.q(c+x-w/2-.15,c+x+w/2+.15,.4,47.6,51.4,T);F.q(c+x-w/2,c+x+w/2,.44,47.8,51.2,blind?S:22)}F.box(c-2.3,c+2.3,.35,.75,51.5,51.85,T)}
for(const x of[m-5.4,m+5.4]){arc(F,x,41.4,2.1,2,.24,T);arc(F,x,41.6,1.7,1.7,.28,22);F.box(x-.9,x+.9,0,.4,48,51,T);F.q(x-.55,x+.55,.45,48.4,50.6,S)}
// the great doorway: twisted columns, a broken pediment and the city arms
for(const s of[-1,1])for(const k of[2,2.8]){const p=F.P(m+s*k,.8);taper(p[0],p[1],.33,.3,40.6,45.4,T,8);F.box(m+s*k-.4,m+s*k+.4,.4,1.2,45.4,45.9,T)}arc(F,m,40.2,2.9,3,.3,T);arc(F,m,40.2,2.4,3,.36,24);near(()=>{for(let i=-2;i<=2;i++)F.q(m+i*.45-.04,m+i*.45+.04,.42,40.2,43.4,16)});F.box(m-3.4,m+3.4,0,1.4,45.9,46.4,T);for(const s of[-1,1]){quad4(v3(F.P(m+s*3.5,1.4),46.4),v3(F.P(m+s*1,1.4),48.2),v3(F.P(m+s*3.5,0),46.4),v3(F.P(m+s*1,0),48.2),T);tri(v3(F.P(m+s*3.5,1.4),46.4),v3(F.P(m+s*1,1.4),46.4),v3(F.P(m+s*1,1.4),48.2),T)}F.box(m-.7,m+.7,0,.9,46.4,49,T);F.box(m-1.2,m+1.2,0,.35,49.9,52.5,T);F.q(m-.55,m+.55,.4,50.2,52.1,31);for(let i=0;i<4;i++)F.box(m-2-i*.2,m+2+i*.2,.2,1.5+i*.4,38.8,40.5-i*.2,T)}
// the tower
{const Q=[[-202.6,-754.4],[-194.7,-754.4],[-195,-761.6],[-202.9,-761.6]].map(p=>p),c=[-198.8,-758],yt=61.6;for(let i=0;i<4;i++){const F=front(Q[i],Q[(i+1)%4]),L=F.L,m=L/2;F.q(0,L,0,y0,yt,S);if(i<2)rust(F,0,L,.02,45.6);F.box(-.1,L+.1,0,.4,45.7,46.3,T);F.box(-.2,L+.2,0,.9,C_,C_+.5,T);for(const x of[.55,L-.55])F.box(x-.5,x+.5,0,.3,54.7,yt-.6,T);
F.box(m-2.2,m+2.2,0,.3,55.2,58.6,T);for(const x of[-1.25,0,1.25]){F.q(m+x-.48,m+x+.48,.36,55.7,58.1,22)}F.box(.9,L-.9,0,.28,59,60.7,T);near(()=>{for(const x of[-2.1,-.0,2.1]){F.box(m+x-.25,m+x+.25,.28,.55,59.1,60.2,S);F.box(m+x-.14,m+x+.14,.28,.55,60.2,60.55,S)}for(const s of[-1,1])quad4(v3(F.P(m,.5),59.7),v3(F.P(m+s*1.1,.42),60.5),v3(F.P(m,.5),60.1),v3(F.P(m+s*1.1,.42),60.65),S)});F.box(-.3,L+.3,0,.75,yt-.6,yt,T)}lid([Q],yt,T);
for(const p of Q){const x=p[0]+(c[0]-p[0])*.12,z=p[1]+(c[1]-p[1])*.12;box6(x,yt,z,.9,1.3,.9,T);taper(x,z,.5,.05,yt+1.3,yt+2.2,T,6)}
taper(c[0],c[1],3.2,3.1,yt,yt+.9,T,8);taper(c[0],c[1],2,2,yt+.9,yt+4.4,24,8);for(let i=0;i<8;i++){const a=(i+.5)/8*6.2832,x=c[0]+Math.cos(a)*2.75,z=c[1]+Math.sin(a)*2.75;taper(x,z,.32,.28,yt+.9,yt+4.4,T,8)}for(let i=0;i<4;i++){const a=i*Math.PI/2,F=front([c[0]+Math.cos(a)*2.2-Math.sin(a)*1,c[1]+Math.sin(a)*2.2+Math.cos(a)*1],[c[0]+Math.cos(a)*2.2+Math.sin(a)*1,c[1]+Math.sin(a)*2.2-Math.cos(a)*1]);for(const x of[.15,F.L-.15])F.box(x-.18,x+.18,-.3,.5,yt+.9,yt+3.7,T);F.box(-.1,F.L+.1,-.3,.7,yt+3.7,yt+4.3,T);tri(v3(F.P(-.2,.7),yt+4.3),v3(F.P(F.L+.2,.7),yt+4.3),v3(F.P(F.L/2,.7),yt+5.2),T)}
taper(c[0],c[1],3.35,3.35,yt+4.4,yt+4.95,T,16);const n=16,M=6,s=(i,j)=>{const a=i/n*6.2832,b=j/M*Math.PI/2,r=Math.cos(b)*2.95;return[c[0]+Math.cos(a)*r,yt+4.95+Math.sin(b)*3.4,c[1]+Math.sin(a)*r]};for(let i=0;i<n;i++)for(let j=0;j<M;j++)quad4(s(i,j),s(i+1,j),s(i,j+1),s(i+1,j+1),T);taper(c[0],c[1],.55,.45,yt+8.2,yt+8.9,T,8);taper(c[0],c[1],.1,.42,yt+8.9,yt+9.3,S,8);taper(c[0],c[1],.42,.1,yt+9.3,yt+9.8,S,8)}
// the newer way in from the Blue Carpet: plain stone and a curved glass front
{const q=[[-203.4,-761],[-203.8,-753.4],[-206.6,-752.2],[-208,-748.6],[-210.6,-747.2],[-213.4,-747.8],[-215.6,-750],[-216.8,-753.2],[-221.2,-754.6],[-221.8,-761]],h=52.4;for(let i=0;i<9;i++){const g=i>1&&i<7,F=front(q[i+1],q[i]);if(g){F.q(0,F.L,0,y0,50.6,22);F.box(0,F.L,-.2,.12,50.6,h,T);F.box(0,F.L,0,.1,45,45.35,43);near(()=>{for(const x of[.05,F.L/2,F.L-.05])F.box(x-.07,x+.07,0,.14,39.6,50.6,43);for(const y of[42.4,47.8])F.q(0,F.L,.08,y,y+.12,43)})}else{F.q(0,F.L,0,y0,h,S);F.box(0,F.L,0,.15,h-.5,h,T)}}lid([q],h-.2,9);const F=front(q[4],q[3]);F.q(F.L/2-.9,F.L/2+.9,.12,39.6,42.3,24)}
crowd(-206,-738,6,7)}
{// ---------- Gateshead Stadium Metro: a glass and steel ticket hall over the track, stairs and a long ramp down to the island platform
const C0=[1119,1126.5],d=[.791,.612],n=[-.612,.791],P=(t,o)=>[C0[0]+d[0]*t+n[0]*o,C0[1]+d[1]*t+n[1]*o],F=front(P(0,0),P(76,0)),y=37.78,f=41.45;
// F runs along the platform; its outward side (+o) faces the town
const sg=(()=>{const a=F.P(0,1),b=P(0,1);return Math.hypot(a[0]-b[0],a[1]-b[1])<1?1:-1})(),B=(t0,t1,o0,o1,y0,y1,s)=>F.box(t0,t1,Math.min(o0*sg,o1*sg),Math.max(o0*sg,o1*sg),y0,y1,s),pt=(t,o,h)=>v3(P(t,o),h);
const w=[[-2,1.2,2.2],[2,-1.9,5.6],[72,-1.9,5.6],[76,.8,3]];for(let i=0;i<3;i++){const[a,a0,a1]=w[i],[b,b0,b1]=w[i+1];quad4(pt(a,a0,y),pt(a,a1,y),pt(b,b0,y),pt(b,b1,y),43);for(const[u,v,q]of[[a0,b0,1],[a1,b1,-1]]){sheer(P(a,u),P(b,v),35.6,y,21);quad4(pt(a,u+q*.55,y+.03),pt(a,u+q*.75,y+.03),pt(b,v+q*.55,y+.03),pt(b,v+q*.75,y+.03),33)}}
for(const[t,o0,o1]of[[-2,1.2,2.2],[76,.8,3]])sheer(P(t,o0),P(t,o1),35.6,y,21);
// the ticket hall
const t0=4.2,t1=13.4,o0=2.4,o1=15.4;B(t0,t1,o0,o1,f-.45,f,43);B(t0,t1,o0,o1,f+3.1,f+4.1,31);B(t0+.2,t1-.2,o0+.2,o1-.2,f+4.1,f+4.3,9);B(t0-.3,t1+.3,o0-.3,o1+.6,f+3.9,f+4.15,24);B(t0+.25,t1-.25,o0+.25,o1-.25,f,f+3.1,22);
const K=[P(t0,o0),P(t1,o0),P(t1,o1),P(t0,o1)];for(const p of[...K,P((t0+t1)/2,o1),P((t0+t1)/2,o0)])box6(p[0],f-.1,p[1],.4,3.3,.4,31);near(()=>{for(let o=o0+1.6;o<o1;o+=1.6)for(const t of[t0+.18,t1-.18]){const p=P(t,o);box6(p[0],f,p[1],.14,3.1,.14,33)}for(let t=t0+1.5;t<t1;t+=1.5)for(const o of[o0+.18,o1-.18]){const p=P(t,o);box6(p[0],f,p[1],.14,3.1,.14,33)}B(t0+.1,t1-.1,o0+.1,o1-.1,f+1,f+1.12,33)});
B((t0+t1)/2-1.6,(t0+t1)/2+1.6,o1-.4,o1+.1,f,f+2.6,24);B((t0+t1)/2-2.2,(t0+t1)/2+2.2,o1+.55,o1+.7,f+3.15,f+3.85,33);B((t0+t1)/2-1.8,(t0+t1)/2-1.1,o1+.7,o1+.78,f+3.25,f+3.75,32);
for(const[t,o]of[[t0+.6,4.6],[t1-.6,4.6],[t0+.6,11.6],[t1-.6,11.6]]){const p=P(t,o);box6(p[0],35.8,p[1],.8,f-36.2,.8,43)}
// landing, stairs one way and ramp the other
const rail_=(a,ya,b,yb,o)=>{for(const h of[1.05,.6])quad4(pt(a,o,ya+h),pt(b,o,yb+h),pt(a,o,ya+h+.09),pt(b,o,yb+h+.09),32);near(()=>{const m=Math.ceil(Math.abs(b-a)/2);for(let i=0;i<=m;i++){const q=P(a+(b-a)*i/m,o);box6(q[0],ya+(yb-ya)*i/m,q[1],.09,1.15,.09,32)}})};
B(9.4,14.4,-.4,2.4,f-.35,f,43);for(const t of[9.8,14]){const p=P(t,1);box6(p[0],y-.2,p[1],.45,f-y,.45,43)}rail_(9.4,f,14.4,f,-.4);
{const m=11,L=7.4;for(let i=0;i<m;i++){const h=f-(f-y)*(i+1)/m,a=9.4-L*i/m,b=9.4-L*(i+1)/m;B(b,a,-.4,1.8,Math.max(y-.1,h-.5),h,40)}for(const o of[-.4,1.8])rail_(9.4,f,2,y,o)}
{const a=14.4,b=57;for(const[o,s]of[[-.1,1],[2.3,1]])sheer(P(a,o),P(b,o),y-.05,y,43);quad4(pt(a,-.1,f),pt(a,2.3,f),pt(b,-.1,y+.04),pt(b,2.3,y+.04),43);for(const o of[-.1,2.3]){quad4(pt(a,o,f-.4),pt(b,o,y-.1),pt(a,o,f),pt(b,o,y+.04),4);rail_(a,f,b,y,o)}for(let t=18;t<42;t+=6){const p=P(t,1.1);box6(p[0],y-.1,p[1],.4,(f-y)*(1-(t-a)/(b-a))-.25,.4,43)}}
// shelter, lamps, signs, seats
B(60,69,.3,3.6,y+2.7,y+2.95,24);for(const t of[60.4,64.5,68.6]){const p=P(t,1.9);box6(p[0],y,p[1],.18,2.7,.18,33)}B(60.4,68.6,1.85,1.97,y+.4,y+2.4,22);
for(const t of[20,32,44,56,71]){const p=P(t,4);box6(p[0],y,p[1],.17,4.6,.17,24);B(t-.2,t+.2,3.1,4.9,y+4.5,y+4.68,33)}
for(const t of[26,50])for(const o of[3.6]){const p=P(t-1.5,o),q=P(t+1.5,o);for(const k of[p,q])box6(k[0],y,k[1],.12,2.7,.12,24);B(t-1.8,t+1.8,o-.06,o+.06,y+1.75,y+2.55,33);B(t-1.8,t-1.1,o-.09,o+.09,y+1.85,y+2.45,32)}
for(const t of[36,47,66]){B(t-1.1,t+1.1,2.9,3.4,y+.4,y+.55,24);B(t-1,t-.8,2.95,3.35,y,y+.4,24);B(t+.8,t+1,2.95,3.35,y,y+.4,24)}
// the yellow M outside
{const p=P(15.6,18.6),g=gy(...p);box6(p[0],g-.3,p[1],.24,4.4,.24,24);box6(p[0],g+3.9,p[1],1.6,1.6,1.6,32);near(()=>{const G=front([p[0]-.8,p[1]+.81],[p[0]+.8,p[1]+.81]);for(const x of[.3,1.3])G.q(x-.12,x+.12,.03,g+4.25,g+5.15,24);for(const s of[-1,1])quad4(v3(G.P(.8+s*.55,.03),g+5.15),v3(G.P(.8+s*.32,.03),g+5.15),v3(G.P(.8+s*.1,.03),g+4.55),v3(G.P(.8-s*.05,.03),g+4.55),24)})}
for(const[t,o]of[[28,4.2],[39,4.4],[53,3.9],[63,4.6],[24,4.6]]){const p=P(t,o);crowd(p[0],p[1],.7,1,y)}crowd(...P(9,20),4,5)}

{// ---------- the Holy Jesus Hospital, 1681: thirty arches to a sunken yard, a long pantiled roof with its stacks, a curly gable to the roundabout, the soup kitchen of 1880 beside it and the friary tower behind
const F=front([-117.3,-387.3],[-65.34,-406.79]),L=55.5,W=6.9,B=22.95,E=30.3,K=33.9,br=82,tri=(a,b,c,s)=>raw([...a,...b,...c],s),bx=(F,a,b,o,O,y,Y,s)=>{F.box(a,b,o,O,y,Y,s);F.q(b,a,o,y,Y,s)},p=(x,o,y)=>v3(F.P(x,o),y);
const win=(G,x,y,w=1.2,h=1.3,n=3,fr=33,o=0)=>{G.q(x-w/2-.1,x+w/2+.1,o+.04,y-.1,y+h+.1,fr);G.q(x-w/2,x+w/2,o+.08,y,y+h,22);near(()=>{for(let i=1;i<n;i++){const u=x-w/2+w*i/n;G.q(u-.04,u+.04,o+.11,y,y+h,fr)}for(const d of[.33,.67])G.q(x-w/2,x+w/2,o+.11,y+h*d-.03,y+h*d+.03,33)})};
// the arcade: square piers, round heads, and the shaded walk behind
{const n=30,s=L/n,r=.6,ys=B+1.65,yt=B+2.75;F.q(0,L,-2.3,B-.6,yt,45);lid([[F.P(0,0),F.P(L,0),F.P(L,-2.3),F.P(0,-2.3)]],B+.06,13);
for(let i=0;i<n;i++){const c=(i+.5)*s,a=c-r,b=c+r;F.q(i*s,a,0,B-.6,yt,br);F.q(b,(i+1)*s,0,B-.6,yt,br);const M=6,A=k=>{const t=Math.PI*(1-k/M);return[c+Math.cos(t)*r,ys+Math.sin(t)*r]};for(let k=0;k<M;k++){const u=A(k),v=A(k+1);quad4(p(u[0],0,u[1]),p(v[0],0,v[1]),p(u[0],0,yt),p(v[0],0,yt),br)}
near(()=>{for(let k=0;k<M;k++){const u=A(k),v=A(k+1),g=(q,m)=>[c+(q[0]-c)*m,ys+(q[1]-ys)*m];const x=g(u,1.22),y=g(v,1.22);quad4(p(u[0],.03,u[1]),p(v[0],.03,v[1]),p(x[0],.03,x[1]),p(y[0],.03,y[1]),42);quad4(p(u[0],0,u[1]),p(v[0],0,v[1]),p(u[0],-.5,u[1]),p(v[0],-.5,v[1]),br)}
for(const e of[a,b])quad4(p(e,0,B),p(e,-.5,B),p(e,0,ys),p(e,-.5,ys),br);F.box(a-.62,a+.02,-.02,.06,ys-.12,ys,42);if(i%2)F.q(c-.45,c+.45,-2.26,B,B+2,24)})}}
F.q(0,L,0,B+2.75,E,br);F.box(-.05,L+.05,0,.12,B+2.8,B+3,42);F.box(-.05,L+.05,0,.12,B+5,B+5.2,42);F.box(-.1,L+.1,-.05,.24,E-.3,E,45);near(()=>{for(let x=.2;x<L;x+=.5)F.box(x,x+.24,.1,.2,E-.48,E-.3,42)});
for(let i=0;i<15;i++){const x=L*(i+.5)/15;if(i!=7)win(F,x,B+3.35);win(F,x,B+(i==7?6:5.65),1.2,i==7?1:1.3)}
// the founders' stone over the middle: a half-round pediment on its brackets
{const c=L/2,y=B+3.95,n=14,arc=(r,o,s)=>{for(let i=0;i<n;i++){const a=Math.PI*i/n,b=Math.PI*(i+1)/n;tri(p(c-Math.cos(a)*r,o,y+Math.sin(a)*r),p(c-Math.cos(b)*r,o,y+Math.sin(b)*r),p(c,o,y),s)}};arc(1.95,.2,45);arc(1.6,.24,44);F.box(c-2.2,c+2.2,.1,.4,y-.2,y,45);for(const u of[-2.1,2.1])F.box(c+u-.2,c+u+.2,.02,.3,B+2.95,B+5,42);F.q(c-1.2,c+1.2,.1,B+3.05,B+3.7,44);near(()=>{for(let i=0;i<3;i++)F.q(c-1+.1*i,c+1-.15*i,.13,B+3.16+i*.18,B+3.21+i*.18,24);for(const u of[-.7,0,.7])F.box(c+u-.12,c+u+.12,.24,.32,y+.2,y+(u?.75:1.1),45)})}
// back wall, roof, skylights and eight broad stacks
{const Q=front(F.P(L,-W),F.P(0,-W));Q.q(0,L,0,B-1.4,E,br);Q.box(0,L,0,.1,B+5,B+5.18,42);for(let i=0;i<11;i++){const x=9.5+i*3.3;for(const y of[B+3.35,B+5.7])if((i*7+(y>B+5))%4)win(Q,x,y,1,1.05,2)}
quad4(p(0,.34,E-.02),p(L+.05,.34,E-.02),p(0,-W/2,K),p(L+.05,-W/2,K),6);quad4(p(L+.05,-W-.3,E-.02),p(0,-W-.3,E-.02),p(L+.05,-W/2,K),p(0,-W/2,K),6);F.box(0,L,-W/2-.14,-W/2+.14,K-.08,K+.1,42);
for(let i=0;i<8;i++){const x=3.6+i*6.85;bx(F,x-.5,x+.5,-W/2-1.05,-W/2+1.05,K-1.3,K+1.05,br);bx(F,x-.62,x+.62,-W/2-1.17,-W/2+1.17,K+1.05,K+1.3,45);if(i<7){const u=x+3.4,f=o=>E+(K-E)*(-o)/(W/2)+.12;quad4(p(u-.4,-1.1,f(-1.1)),p(u+.4,-1.1,f(-1.1)),p(u-.4,-1.75,f(-1.75)+.18),p(u+.4,-1.75,f(-1.75)+.18),24)}}}
// a shaped gable: G runs across it, w wide, springing at y, h high
const curl=(G,w,y,h,s)=>{const o=[[0,.06],[.14,.06],[.16,.2],[.24,.33],[.38,.42],[.44,.45],[.56,.53],[.68,.63],[.75,.75],[.77,.82],[.83,.91],[.91,.98],[1,1]].map(q=>[q[0]*w/2,q[1]*h]);for(let i=0;i<o.length-1;i++)for(const m of[0,1]){const a=o[i],b=o[i+1],P=(u,d,v)=>v3(G.P(m?w-u:u,d),y+v);quad4(P(a[0],0,0),P(b[0],0,0),P(a[0],0,a[1]),P(b[0],0,b[1]),s);quad4(P(a[0],-.45,0),P(b[0],-.45,0),P(a[0],-.45,a[1]),P(b[0],-.45,b[1]),s);
for(const d of[.1,-.5])quad4(P(a[0],d,a[1]-.04),P(b[0],d,b[1]-.04),P(a[0],d,a[1]+.2),P(b[0],d,b[1]+.2),45);quad4(P(a[0],.1,a[1]+.2),P(b[0],.1,b[1]+.2),P(a[0],-.5,a[1]+.2),P(b[0],-.5,b[1]+.2),45)}};
{const G=front(F.P(0,-W),F.P(0,0));G.q(0,W,0,B-1,E,br);curl(G,W,E-.02,4.75,br);for(const[x,y,w,h,n]of[[1.35,28.25,.8,1.6,2],[4.15,28.25,2,1.6,4],[W/2+.1,E+.75,.95,1.3,2]]){win(G,x,y,w,h,n,45);G.box(x-w/2-.3,x+w/2+.3,0,.18,y+h+.1,y+h+.28,45)}}
// the soup kitchen
{const a=-W,b=-W-7.1,e=28.9,k=32.1,l=10.8,G=front(F.P(0,b),F.P(0,a));G.q(0,7.1,0,B-1,e,br);curl(G,7.1,e-.02,4.2,br);G.q(2.1,5,.05,e+.35,e+1.75,45);G.q(2.25,4.85,.08,e+.48,e+1.62,44);near(()=>{for(const[y,u]of[[e+1.32,.75],[e+.98,1.05],[e+.64,.4]])for(let x=3.55-u;x<3.55+u;x+=.2)G.q(x,x+.12,.11,y,y+.2,24)});
const N=front(F.P(l,b),F.P(0,b)),Z=front(F.P(l,a),F.P(l,b));N.q(0,l,0,B-1.6,e,br);for(const x of[2,5.4,8.6]){win(N,x,B+4,1.1,1.3,2);win(N,x,B+.9,1.1,1.5,2)}Z.q(0,7.1,0,B-1.6,e,br);tri(v3(Z.P(0),e),v3(Z.P(7.1),e),v3(Z.P(3.55),k),br);win(Z,3.55,e-1.6,1.2,1.4);
quad4(p(0,a,e),p(l+.1,a,e),p(0,(a+b)/2,k),p(l+.1,(a+b)/2,k),7);quad4(p(l+.1,b-.3,e-.05),p(0,b-.3,e-.05),p(l+.1,(a+b)/2,k),p(0,(a+b)/2,k),7);bx(F,.5,1.5,(a+b)/2-.8,(a+b)/2+.8,k-.5,k+2.1,br);bx(F,.4,1.6,(a+b)/2-.9,(a+b)/2+.9,k+2.1,k+2.3,45)}
// the plain gable at the railway end, on its old stone foot
{const G=front(F.P(L,0),F.P(L,-W));G.q(0,W,0,B-1,B+3,21);G.q(0,W,0,B+3,E+.5,br);G.box(0,W,0,.12,B+5,B+5.18,42);tri(v3(G.P(.5),E+.5),v3(G.P(W-.5),E+.5),v3(G.P(W/2),K+.75),br);for(const m of[0,1]){const q=d=>m?W-d:d;quad4(v3(G.P(q(0),.06),E+.5),v3(G.P(q(W/2),.06),K+.8),v3(G.P(q(0),-.4),E+.5),v3(G.P(q(W/2),-.4),K+.8),45)}
win(G,W*.48,B+5.7,1.7,1.3,3);win(G,W*.82,B+5.7,.9,1.1,2);win(G,W*.82,B+3.4,.9,1.1,2);win(G,W/2,E+1,1.1,1.2,2)}
// the tower of the Austin Friars
{const a=50.7,b=57.5,c=-6.6,d=-13.1,y1=34.75,S=[[a,c],[b,c],[b,d],[a,d]].map(q=>F.P(...q));for(let i=0;i<4;i++)sheer(S[i],S[(i+1)%4],B-1.6,y1,21);F.box(a+.35,b-.35,d+.35,c-.35,y1-.7,y1-.45,9);for(const[x0,x1,o0,o1]of[[a,b,c-.35,c+.02],[a,b,d-.02,d+.35],[a-.02,a+.35,d,c],[b-.35,b+.02,d,c]])bx(F,x0,x1,o0,o1,y1-.1,y1+.14,40);
const G=front(F.P(b,c),F.P(b,d)),m=G.L/2+.2;G.box(0,G.L,0,.12,B+2.4,B+2.6,45);win(G,m,B+2.95,.95,2,2);win(G,m,B+5.9,.9,1.6,2);{const q=(u,v)=>v3(G.P(m+u,.06),B+7.5+v);raw([...q(-.52,0),...q(.52,0),...q(.32,.6),...q(-.52,0),...q(.32,.6),...q(-.32,.6),...q(-.32,.6),...q(.32,.6),...q(0,.95)],33)}win(G,m,B+9.35,.85,1.4,2);G.q(m-.3,m+.3,.05,B+1,B+1.9,24);
const N=front(F.P(b,d),F.P(a,d));for(const[x,y]of[[4.9,B+9.6],[4.7,B+6],[4.4,B+3.9]])N.q(x-.16,x+.16,.05,y,y+.6,24)}
// the old pant in the yard
{const[x,z]=F.P(L/2+1.6,3.4);taper(x,z,1.25,1.15,B-.2,B+.3,46,8);taper(x,z,.85,.85,B+.3,B+1.25,45,8);taper(x,z,.9,1.4,B+1.25,B+1.55,46,8);taper(x,z,1.4,1.4,B+1.55,B+1.85,46,8);near(()=>{for(let i=0;i<8;i++){const a=(i+.5)/8*6.2832,G=front([x+Math.cos(a+.2)*.82,z+Math.sin(a+.2)*.82],[x+Math.cos(a-.2)*.82,z+Math.sin(a-.2)*.82]);G.q(0,G.L,.03,B+.4,B+1.1,24)}})}
// the wall up to the pavement, its strip of footway and the railings along it
{const w=D.holy.w,nr=(i)=>{const a=w[Math.max(0,i-1)],b=w[Math.min(w.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/l,(b[0]-a[0])/l]};for(let i=0;i<w.length-1;i++){const a=w[i],b=w[i+1],n=nr(i),m=nr(i+1);const q=(P,N,d,y)=>[P[0]+N[0]*d,y,P[1]+N[1]*d];if(i>3)quad4([a[0],B-.8,a[1]],[b[0],B-.8,b[1]],[a[0],a[2]+.15,a[1]],[b[0],b[2]+.15,b[1]],21);if(i>3)quad4(q(a,n,0,a[2]+.12),q(b,m,0,b[2]+.12),q(a,n,1.5,a[2]+.1),q(b,m,1.5,b[2]+.1),36);if(i>3)quad4(q(a,n,0,a[2]+.17),q(b,m,0,b[2]+.17),q(a,n,.35,a[2]+.17),q(b,m,.35,b[2]+.17),45);
near(()=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.round(l/.5));for(const h of[.6,1.15])quad4(q(a,n,.18,a[2]+h),q(b,m,.18,b[2]+h),q(a,n,.18,a[2]+h+.07),q(b,m,.18,b[2]+h+.07),24);for(let j=0;j<k;j++){const u=j/k,x=a[0]+(b[0]-a[0])*u+n[0]*.18,z=a[1]+(b[1]-a[1])*u+n[1]*.18,y=a[2]+(b[2]-a[2])*u,e=[(b[0]-a[0])/l*.03,(b[1]-a[1])/l*.03];quad4([x-e[0],y+.15,z-e[1]],[x+e[0],y+.15,z+e[1]],[x-e[0],y+1.2,z-e[1]],[x+e[0],y+1.2,z+e[1]],24)}})}}
crowd(...F.P(L*.72,2.6),1.8,2,B+.06);
// Manors multi-storey: open decks between concrete fins
for(const[a,b]of[[[-127.8,-431.8],[-94.4,-432.7]],[[-94.4,-432.7],[-78.9,-436.5]]]){const G=front(a,b),l=G.L;for(let k=0;k<4;k++){G.q(0,l,.1,30.4+k*2.85,31.5+k*2.85,43);G.q(0,l,.08,31.5+k*2.85,33.25+k*2.85,24)}const n=Math.round(l/3.7);for(let i=0;i<=n;i++)G.box(l*i/n-.25,l*i/n+.25,0,.7,30.2,41.9,43)}}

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

{// ---------- petrol stations: canopy on slim posts, pumps, shop, price sign; drive-throughs, and Morrisons in Byker. Colours only, no badges
const FU=D.fuel,rc=(cx,cz,l,w,ux,uz)=>{const n=Math.hypot(ux,uz),u=[ux/n,uz/n],v=[-u[1],u[0]];return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[cx+u[0]*a*l/2+v[0]*b*w/2,cz+u[1]*a*l/2+v[1]*b*w/2])};
const sides=q=>[0,1,2,3].map(i=>front(q[(i+1)%4],q[i])),slab=(q,y0,y1,s,t=s)=>{for(const F of sides(q))F.q(0,F.L,0,y0,y1,s);lid([q],y1,t);lid([q],y0,s);const a=q.map(p=>[p[0],y0,p[1]]);quad4(a[0],a[1],a[3],a[2],s);quad4(a[1],a[0],a[2],a[3],s)};
const grow=(c,k)=>rc(c[0],c[1],c[2]+k,c[3]+k,c[4],c[5]);
// a low modern building: glass towards the pumps, plain panels elsewhere, a coloured band round the top
const shop=(c,y,h,to,col,o={})=>{const q=rc(...c.slice(0,6)),S=sides(q);let best=0,bv=-1e9;S.forEach((F,i)=>{const m=F.P(F.L/2,1),k=F.P(F.L/2,0),v=(m[0]-k[0])*(to[0]-c[0])+(m[1]-k[1])*(to[1]-c[1]);if(v>bv){bv=v;best=i}});
S.forEach((F,i)=>{const L=F.L;F.q(0,L,0,y-1.5,y+h,o.wall??52);F.q(0,L,.04,y-1.5,y+.35,o.base??65);if(i==best||o.glass?.includes((i-best+4)%4)){F.q(.5,L-.5,.05,y+.35,y+h-1.15,23);near(()=>{const n=Math.max(2,Math.round(L/1.7));for(let k=0;k<=n;k++){const x=.5+(L-1)*k/n;F.q(x-.05,x+.05,.09,y+.3,y+h-1.15,33)}if(i==best){F.q(L/2-1.1,L/2+1.1,.1,y,y+2.4,24);F.q(L/2-1,L/2-.06,.13,y+.1,y+2.3,22);F.q(L/2+.06,L/2+1,.13,y+.1,y+2.3,22);for(let k=0;k<n;k++)if(k%2&&Math.abs(.5+(L-1)*(k+.5)/n-L/2)>1.6)F.q(.5+(L-1)*(k+.5)/n-.45,.5+(L-1)*(k+.5)/n+.45,.08,y+.6,y+1.5,[62,76,61,33][k&3])}})}
F.box(-.12,L+.12,0,.22,y+h-1.05,y+h+.15,col[0]);F.q(-.1,L+.1,.25,y+h-1.0,y+h-.78,col[1])});lid([q],y+h,9);near(()=>{const k=rc(c[0],c[1],2.4,1.6,c[4],c[5]);slab(k,y+h,y+h+.9,65)});return S[best]};
for(const s of FU.st){const c=s.ca,y=s.y,q=rc(...c),[A,B]=s.c,d=s.sd,v=[-d[1],d[0]],H=y+4.7;
// canopy: white soffit with lights, coloured fascia with a stripe
{const S=sides(q),a=q.map(p=>[p[0],H,p[1]]);quad4(a[0],a[1],a[3],a[2],52);quad4(a[1],a[0],a[2],a[3],52);lid([q],H+1.05,56);for(const F of S){F.q(0,F.L,0,H,H+1.15,A);F.q(0,F.L,.04,H+.12,H+.36,B)}
near(()=>{for(const e of[-.3,0,.3])for(const f of[-.28,.28]){const x=c[0]+d[0]*c[2]*e+v[0]*c[3]*f,z=c[1]+d[1]*c[2]*e+v[1]*c[3]*f;slab(rc(x,z,1.1,.6,...d),H-.06,H-.01,33)}})}
for(const[x,g,z]of s.pu){slab(rc(x,z,4.2,1.15,...d),g-.4,g+.17,8,49);slab(rc(x,z,.32,.32,...d),g,H,52);
for(const e of[-1.2,1.2]){const X=x+d[0]*e,Z=z+d[1]*e,P=rc(X,Z,.95,.55,...d);slab(P,g+.15,g+1.55,67);slab(rc(X,Z,.99,.59,...d),g+1.55,g+1.95,A);near(()=>{const S=sides(P);for(const i of[0,2]){S[i].q(.2,.75,.03,g+1.0,g+1.42,33);S[i].q(.12,.24,.05,g+.45,g+.95,B);S[i].q(.7,.82,.05,g+.45,g+.95,24)}})}}
shop(s.sh,s.sy,3.7,c,s.c);
if(s.wa){const w=s.wa,Q=rc(...w.slice(0,6)),g=w[6],S=sides(Q);for(const i of[0,2]){S[i].q(0,S[i].L,0,g-1,g+3.6,56);S[i].q(0,S[i].L,.04,g+1.2,g+1.7,77)}for(const i of[1,3]){const F=S[i],m=F.L/2;F.q(0,F.L,0,g+2.8,g+3.6,56);F.q(0,m-1.7,0,g-1,g+2.8,56);F.q(m+1.7,F.L,0,g-1,g+2.8,56);F.q(m-1.7,m+1.7,-.5,g-.5,g+2.8,24);for(let k=0;k<5;k++)F.q(m-1.6+k*.66,m-1.6+k*.66+.45,-.4,g+.2,g+2.6,[77,62,77,33,77][k])}lid([Q],g+3.6,9)}
// price sign by the road
{const[x,g,z]=s.sg,Q=rc(x,z,.34,1.9,...d);slab(Q,g-1,g+.5,65);slab(Q,g+.5,g+4.1,67);slab(rc(x,z,.38,1.94,...d),g+4.1,g+6.1,A);slab(rc(x,z,.4,1.96,...d),g+4.1,g+4.35,B);const S=sides(rc(x,z,.36,1.92,...d));near(()=>{for(const i of[1,3])for(let k=0;k<4;k++){const y=g+.8+k*.8;S[i].q(.2,.75,.03,y,y+.5,[33,76,16,62][k]);for(let j=0;j<3;j++)S[i].q(.9+j*.3,1.1+j*.3,.03,y+.05,y+.45,33)}})}}
// drive-throughs: low panelled box, a coloured feature wall higher than the rest, a hatch, marked bays and a tall sign
for(const t of FU.dt){const k=t.k,y=k[6],h=t.h,dy=h-4.3,F=shop(k,y,h,t.to,t.c,{wall:t.w,base:t.b,glass:[1]}),S=sides(rc(...k.slice(0,6)));
for(const G of S){near(()=>{for(let x=.4;x<G.L-.3;x+=.8)G.q(x,x+.05,.06,y+2.9+dy,y+3.25+dy,67)})}
const n=F.L,T=F.P(n*.8,-1.2),a=rc(T[0],T[1],3.6,3.6,k[4],k[5]);slab(a,y-1,y+6.4+dy,t.t[0]);for(const G of sides(a)){for(let j=0;j<3;j++)G.q(.5+j*1.0,1.05+j*1.0,.05,y+4.7+dy,y+6.1+dy,t.t[1])}
const w=t.hv?S.reduce((A,B)=>{const v=G=>{const m=G.P(0,1),k=G.P(0,0);return(m[0]-k[0])*t.hv[0]+(m[1]-k[1])*t.hv[1]};return v(B)>v(A)?B:A}):S.find(G=>G!==F&&G.P(0,1)[0]-G.P(0,0)[0]<-.8)??S[3];w.box(w.L*.35,w.L*.65,0,1.1,y+2.7,y+3.0,t.t[0]);w.q(w.L*.4,w.L*.6,.1,y+1,y+2.3,22);
{const[x,g,z]=t.ks;slab(rc(x,z,.4,.4,1,0),g-1,g+7,65);slab(rc(x,z,.5,2.6,.9,.4),g+5.2,g+8.2,t.t[0]);near(()=>{for(const G of sides(rc(x,z,.52,2.62,.9,.4)))if(G.L>1)for(let j=0;j<3;j++)G.q(.45+j*.65,.8+j*.65,.03,g+5.6,g+7.8,t.t[1])})}
// marked bays
near(()=>{const[ux,uz,wx,wz]=t.bd;for(const[x,,z]of t.bay){const p=(a,b)=>{const X=x+ux*a+wx*b,Z=z+uz*a+wz*b;return[X,gy(X,Z)+.05,Z]};for(const s of[0,2.7])quad4(p(s-.06,-2.4),p(s+.06,-2.4),p(s-.06,2.4),p(s+.06,2.4),33),quad4(p(s+.06,-2.4),p(s-.06,-2.4),p(s+.06,2.4),p(s-.06,2.4),33)}})}
{// Morrisons: one big pale shed, dark glass and a yellow band towards the car park, running off the edge of the map
const{p,y}=FU.mor,h=8.4,n=p.length;let A=0;for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];A+=a[0]*b[1]-b[0]*a[1]}const q=A>0?p:[...p].reverse(),pr=q;
for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n],F=front(b,a),L=F.L;if(L<.5)continue;const edge=a[0]>1271&&b[0]>1271;F.q(0,L,0,y-2,y+h,57);if(edge)continue;F.q(0,L,.05,y-2,y+1,65);F.box(0,L,0,.3,y+h-1.5,y+h+.4,16);F.q(0,L,.34,y+h-1.75,y+h-1.45,76);
near(()=>{for(let x=1.2;x<L-.5;x+=1.2)F.q(x-.03,x+.03,.04,y+1,y+h-1.75,56)});
if(a[1]<-1005&&b[1]<-1005){F.q(2,L-1,.08,y,y+4.4,23);near(()=>{for(let x=2;x<=L-1;x+=2.2)F.q(x-.07,x+.07,.12,y,y+4.4,33)});F.box(L*.2,L*.62,0,3.6,y+4.4,y+4.9,33);F.box(L*.28,L*.54,0,.6,y+4.9,y+h+1.6,76);for(const x of[L*.21,L*.61])F.box(x-.15,x+.15,3.1,3.4,y-1,y+4.4,65);F.q(L*.36,L*.46,.2,y,y+2.9,22)}
else if(L>40){for(const x of[L*.3,L*.36,L*.42])F.q(x-1.8,x+1.8,.08,y,y+3.6,56);near(()=>{for(const x of[L*.3,L*.36,L*.42])for(let j=1;j<6;j++)F.q(x-1.8,x+1.8,.11,y+j*.6,y+j*.6+.05,65)});for(const x of[L*.62,L*.72,L*.82,L*.92])F.q(x-2,x+2,.08,y+1.4,y+4,23)}}
lid([q],y+h,56);const u=[.24,.97];for(let k=0;k<4;k++){const c=[1249+k*4.2,-1002+k*15];slab(rc(c[0],c[1],7,3,...u),y+h,y+h+.5,59)}for(const[x,z]of[[1262,-1008],[1263,-990],[1266,-972]])slab(rc(x,z,3,2.2,...u),y+h,y+h+1.6,65)}
}
{// ---------- concrete side walls where a road dips under the railway
const both=(a,b,c,e,s)=>quad4(a,b,c,e,s);for(const U of D.under)for(const[,R]of U)for(let i=0;i<R.length-1;i++){const[x,z,y,t,X,Z,g]=R[i],[a,b,c,d,A,B,h]=R[i+1],T=t+.35,V=d+.35;both([x,y-1.2,z],[a,c-1.2,b],[x,T,z],[a,V,b],4);const m=(p,q,P,Q)=>[p+(P-p)*.14,q+(Q-q)*.14],k=m(x,z,X,Z),l=m(a,b,A,B);both([x,T,z],[a,V,b],[k[0],T,k[1]],[l[0],V,l[1]],49);both([k[0],T-.1,k[1]],[l[0],V-.1,l[1]],[X,g+.04,Z],[A,h+.04,B],36);both([k[0],T,k[1]],[l[0],V,l[1]],[k[0],T-.4,k[1]],[l[0],V-.4,l[1]],8)}}
{// ---------- the concrete barrier down the middle of the A189 over the railway
const b=D.redg,both=(a,b,c,e,s)=>quad4(a,b,c,e,s);for(let i=0;i<b.length-3;i+=3){const p=b.slice(i,i+3),q=b.slice(i+3,i+6),L=Math.hypot(q[0]-p[0],q[2]-p[2]),n=[-(q[2]-p[2])/L,(q[0]-p[0])/L],P=(v,o,h)=>[v[0]+n[0]*o,v[1]+h,v[2]+n[1]*o];for(const s of[-1,1])both(P(p,.3*s,-.3),P(q,.3*s,-.3),P(p,.12*s,.85),P(q,.12*s,.85),8);both(P(p,-.12,.85),P(q,-.12,.85),P(p,.12,.85),P(q,.12,.85),49)}}
for(const[a,b,c,d,lo,hi,ex,ez]of D.abut){const both=(a,b,c,e,s)=>quad4(a,b,c,e,s);both([a,lo,b],[c,lo,d],[a,hi,b],[c,hi,d],21);for(const[x,z]of[[a,b],[c,d]])both([x,lo,z],[x+ex,lo,z+ez],[x,hi,z],[x+ex,hi,z+ez],21)}// abutments with side walls running back into the bank
{// ---------- the way in to Eldon Square car park: a lane off Percy Street into the foot of the round tower
const c=[-601-17.3*.707,-892+17.3*.707],g=gy(c[0]-1.5,c[1]+1.5)+.2,F=front([c[0]-3.2,c[1]-3.2],[c[0]+3.2,c[1]+3.2]),L=F.L,B=(x0,x1,o0,o1,y0,y1,s)=>F.box(x0,x1,o0,o1,g+y0,g+y1,s);
rib([[-622.5,-903],[-627,-892],[-625,-884],[-618,-879],[-608,-884]],5.6,11,.24);
F.q(-1,L+1,-3.6,g-.5,g+3.6,67);for(const x of[0,L])B(x-.3,x+.3,-.5,.5,-1,3.3,33);B(-.3,L+.3,-.45,.45,3.3,4.7,61);
B(L/2-.45,L/2+.45,-1.5,1.6,-.5,.35,8);B(L/2-.2,L/2+.2,.7,1.1,.35,1.7,32);// island and ticket machine
for(const[x,X]of[[.4,L/2-.5],[L/2+.5,L-.4]]){B(x,X,.2,.34,2.75,3.0,32);for(let k=0;k<6;k++)B(x+(X-x)*k/6,x+(X-x)*(k+1)/6,.5,.6,.95,1.15,k%2?31:33)}
near(()=>{const P=(x,y,h,s)=>{F.q(x,x+h*.18,.48,g+y,g+y+h,s);F.q(x,x+h*.6,.48,g+y+h*.82,g+y+h,s);F.q(x,x+h*.6,.48,g+y+h*.42,g+y+h*.6,s);F.q(x+h*.45,x+h*.62,.48,g+y+h*.42,g+y+h,s)};P(L/2-.3,3.45,1.1,33);for(let k=0;k<9;k++){F.q(.6+k*.36,.8+k*.36,.48,g+3.85,g+4.2,33);F.q(L-3.7+k*.36,L-3.5+k*.36,.48,g+3.85,g+4.2,33)}});
const x=-632,z=-893,h=gy(x,z);box6(x,h-1,z,.25,5,.25,65);box6(x,h+3,z,1.7,1.9,.3,61);near(()=>{for(const s of[-1,1]){const G=s>0?front([x-.85,z+.17],[x+.85,z+.17]):front([x+.85,z-.17],[x-.85,z-.17]);G.q(.5,.72,.02,h+3.3,h+4.6,33);G.q(.5,1.2,.02,h+4.38,h+4.6,33);G.q(.5,1.2,.02,h+3.85,h+4.05,33);G.q(1,1.22,.02,h+3.85,h+4.6,33)}})}
const up=(a,b,c,e,s)=>(b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0])<0?quad4(a,b,c,e,s):quad4(b,a,e,c,s);
{// ---------- the wall along Skinnerburn Road, and the bank behind it
const W=D.skin,both=(a,b,c,e,s)=>quad4(a,b,c,e,s);for(let i=0;i<W.length-1;i++){const A=W[i],B=W[i+1];for(let j=1;j<A.length-1;j++)up(A[j],B[j],A[j+1],B[j+1],10);if(A[0][1]&&B[0][1])continue;
const a=A[1],b=B[1],l=Math.hypot(b[0]-a[0],b[2]-a[2]),n=[(b[2]-a[2])/l,-(b[0]-a[0])/l],k=A[2][0]*n[0]+A[2][2]*n[1]>a[0]*n[0]+a[2]*n[1]?-1:1,o=(p,d,y)=>[p[0]+n[0]*d*k,y,p[2]+n[1]*d*k],p=a[1]+.55,q=b[1]+.55;
both(o(a,0,A[0][0]),o(b,0,B[0][0]),o(a,0,p),o(b,0,q),21);both(o(a,-.55,a[1]-.6),o(b,-.55,b[1]-.6),o(a,-.55,p),o(b,-.55,q),21);both(o(a,.12,p),o(b,.12,q),o(a,-.65,p),o(b,-.65,q),46);both(o(a,.12,p-.32),o(b,.12,q-.32),o(a,.12,p),o(b,.12,q),46);
if(i%4==0&&a[1]-A[0][0]>3)near(()=>{const u=[(b[0]-a[0])/l,(b[2]-a[2])/l],P=(s,d,y)=>[a[0]+u[0]*s+n[0]*d*k,y,a[2]+u[1]*s+n[1]*d*k];both(P(0,.5,A[0][0]),P(1,.5,A[0][0]),P(0,.5,p-1.1),P(1,.5,p-1.1),21);for(const s of[0,1])both(P(s,0,A[0][0]),P(s,.5,A[0][0]),P(s,0,p-.8),P(s,.5,p-1.1),21);both(P(0,.5,p-1.1),P(1,.5,p-1.1),P(0,0,p-.8),P(1,0,p-.8),46)})}}
// the ground carried over a tunnel mouth
for(const{s}of D.tun)if(s)for(let i=0;i<s.length-1;i++){const n=s[0].length-1;for(let j=0;j<n;j++)up(s[i][j],s[i+1][j],s[i][j+1],s[i+1][j+1],10);if(s.length>19)for(const i of[0,s.length-1])for(let j=1;j<n-1;j++){const a=s[i][j],b=s[i][j+1];if(Math.min(Math.abs(j-n/2),Math.abs(j+1-n/2))<4)continue;quad4([a[0],a[1]-5,a[2]],a,[b[0],b[1]-5,b[2]],b,21)}if(s.length<20)for(const j of[0,n]){const a=s[i][j],b=s[i+1][j];quad4([a[0],a[1]-5,a[2]],a,[b[0],b[1]-5,b[2]],b,10)}}

{// ---------- the Cooperage: stone below, two jettied timber floors, a tall black and white gable and a pantiled roof
const F=front([-286.1,17.4],[-278.2,11.1]),L=F.L,g=Math.min(F.g,2.3),O=[0,.35,.7],Y=[3.3,6.1,8.9],E=g+Y[2],H=4.5,W=33,K=20,D_=15,p3=(x,o,y)=>v3(F.P(x,o),y);
F.box(0,L,-D_,0,g-1.5,g+Y[0],21);F.box(0,L,-D_,O[1],g+Y[0],g+Y[1],W);F.box(0,L,-D_,O[2],g+Y[1],E,W);
// a timber lying in the wall, from one point to another
const bar=(o,x0,y0,x1,y1,w=.3)=>{const l=Math.hypot(x1-x0,y1-y0)||1,a=(y1-y0)/l*w/2,b=(x1-x0)/l*w/2;quad4(p3(x0+a,o,y0-b),p3(x1+a,o,y1-b),p3(x0-a,o,y0+b),p3(x1-a,o,y1+b),K)};
// ground floor: a wide door and shuttered openings in the stone
for(const[x,w,y0,y1,s]of[[1.7,1.9,.9,2.6,22],[4.3,1.5,.1,2.6,24],[6.5,1.5,.9,2.6,22],[8.6,1.5,.9,2.6,22]]){F.q(x-w/2-.16,x+w/2+.16,.03,g+y0-.16,g+y1+.18,K);F.q(x-w/2,x+w/2,.06,g+y0,g+y1,s)}
for(const[k,o]of[[0,O[1]],[1,O[2]]]){const y=g+Y[k],t=g+Y[k+1]-.3;F.box(-.08,L+.08,o-.5,o+.1,y-.18,y+.26,K);near(()=>{for(let x=.3;x<L;x+=.72)F.box(x-.11,x+.11,o-.4,o+.02,y-.42,y-.16,K)});
// close studs, with a long band of small windows between them
const n=14,w=L/n;for(let i=0;i<n;i++)if(i>0&&i<n-1&&i%5!=(k?2:3))F.q(i*w+.1,(i+1)*w-.1,o+.04,y+.95,t-.3,22);
F.q(0,L,o+.06,t-.26,t,K);near(()=>{F.q(0,L,o+.06,y+.72,y+.92,K)});for(let i=0;i<=n;i++)if(i%2==0)F.q(Math.max(0,i*w-.12),Math.min(L,i*w+.12),o+.07,y+.2,t,K);near(()=>{for(let i=1;i<n;i+=2)F.q(i*w-.1,i*w+.1,o+.07,y+.2,t,K)})}
// the gable
{const o=O[2],m=L/2,e=.45,top=E+H,yy=x=>E+H*(1-Math.abs(x-m)/(m+e));raw([...p3(-e,o,E),...p3(L+e,o,E),...p3(m,o,top)],W);F.box(-.1,L+.1,o-.4,o+.12,E-.3,E+.1,K);
const c=E+2.35,hw=(m+e)*(1-2.35/H)-.25;bar(o+.06,m-hw,c,m+hw,c,.28);for(const x of[-1.15,1.15])F.q(m+x-.15,m+x+.15,o+.07,E,c,K);
F.q(m-1,m+1,o+.05,E+1,c-.15,22);near(()=>{F.q(m-.05,m+.05,o+.08,E+1,c-.15,K);F.q(m-1,m+1,o+.07,E+.86,E+1.02,K)});
for(const s of[-1,1]){F.q(...[m+s*2.3,m+s*2.85].sort((a,b)=>a-b),o+.05,E+.95,E+1.75,22);for(const x of[2.16,3])F.q(m+s*x-.12,m+s*x+.12,o+.07,E,Math.min(c,yy(m+s*x)-.3),K);near(()=>{bar(o+.065,m+s*2.16,E+.85,m+s*3,E+.85,.18);bar(o+.065,m+s*2.16,E+1.85,m+s*3,E+1.85,.18);for(const x of[.42,1.25])F.q(m+s*x-.1,m+s*x+.1,o+.07,c,yy(m+s*x)-.3,K)});
let a=[m+s*(m-.1),E];for(let i=1;i<=5;i++){const t=i/5,b=[m+s*(m-.1-t*t*2.1-t*.2),E+t*1.95];bar(o+.08,...a,...b,.27);a=b}}
// roof, with heavy bargeboards
const r=(x,y,d)=>p3(x,d,y);for(const s of[-1,1]){const X=m+s*(m+e);quad4(r(X,E-.05,o+.35),r(X,E-.05,-D_-.2),r(m,top+.22,o+.35),r(m,top+.22,-D_-.2),6);bar(o+.34,X,E-.12,m,top+.02,.32);near(()=>{for(let i=1;i<7;i++){const t=i/7;const q=(d,k)=>r(X+(m-X)*t,E+(top+.27-E)*t+k,d);quad4(q(o+.3,-.02),q(-D_,-.02),q(o+.3,.06),q(-D_,.06),2)}})}
raw([...p3(L,-D_,E),...p3(0,-D_,E),...p3(m,-D_,top)],1);F.box(m-.12,m+.12,-D_-.2,o+.35,top+.12,top+.34,6)}
// the side up the Long Stairs: stone, then brick between the timbers
{const a=F.P(L,O[1]),b=F.P(L,-D_),S=front(a,b),l=S.L;S.q(0,l,.05,g-1.5,g+4.6,21);S.q(0,l,.05,g+4.6,E-.1,1);for(const y of[4.6,6.1,8.7])S.q(0,l,.09,g+y-.14,g+y+.14,K);for(let x=.15;x<l;x+=1.5)S.q(x-.13,x+.13,.09,g+4.6,E-.1,K);for(const x of[3.2,7.7,12.2])S.q(x-.5,x+.5,.08,g+6.7,g+8,22)}
{const p=F.P(1.3,-6);box6(p[0],E,p[1],1.1,4.6,1.1,1);taper(p[0],p[1],.22,.18,E+4.6,E+5.4,42,8)}
// its neighbour: a plain white rendered front, a few small windows, a dark red shopfront
{const N=front([-292.7,23.7],[-286.5,17.9]),l=N.L,q=N.g,h=9.2;N.box(0,l,-9,0,q-1.5,q+h,33);N.box(-.1,l+.1,-.3,.14,q+h-.25,q+h+.12,8);hat(N,0,l,-9,0,q+h,3.6,2.5,5);shopf(N,.25,l-.25,.05,31,{hang:0,frame:31,riser:31,h:3,fh:.6});for(const[y,t]of[[4.6,.95],[6.6,1.15],[8.1,.6]]){N.q(l*.5-.8,l*.5+.8,.04,q+y-.1,q+y+t+.1,24);N.q(l*.5-.7,l*.5+.7,.07,q+y,q+y+t,22);near(()=>N.q(l*.5-.04,l*.5+.04,.1,q+y,q+y+t,33))}}
}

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

{// ---------- the last of the Elswick Lead Works: a tall pale rendered wall holding up the bank on Skinnerburn Road, its upper floor gone
const F=front([-1091.9,706.7],[-1050.3,679.9]),L=F.L,g=F.g,T=13.45,D_=16.5,N=26,w=L/N,rnd=i=>{const s=Math.sin(i*91.7)*4373.1;return s-Math.floor(s)},y0=g-1.5,
top=i=>T+[.5,1.5,1.4,.4,.2,.9,1,.3,.15,.2,.7,.2,.15,1.2,1.3,.5,.2,.2,.6,.25,.15,.8,1.6,1.7,1.1,.3][i];
for(let i=0;i<N;i++){const a=i*w,b=a+w,t=top(i),s=i>19&&i<24?79:33;F.q(a,b,0,y0,t,i%9==4?52:44);F.q(b,a,-.45,T-.1,t,79);lid([[F.P(a,0),F.P(b,0),F.P(b,-.45),F.P(a,-.45)]],t,45);for(const[x,o]of[[a,-1],[b,1]]){const u=F.P(x,0),v=F.P(x,-.45),k=top(Math.max(0,Math.min(N-1,i+o)));if(k<t)o<0?sheer(v,u,k-.05,t,79):sheer(u,v,k-.05,t,79)}}
// thin buttresses, and a stained foot
for(let i=0;i<=13;i++){const x=Math.min(L-.25,Math.max(.25,i*L/13));F.box(x-.2,x+.2,0,.22,y0,T-.4,i%3?44:43)}
for(let i=0;i<N;i++)F.q(i*w,i*w+w,.03,y0,g+.5+rnd(i)*.9,43);
// render fallen away to the brick, mostly toward the bridge
for(const[x,y,a,b]of[[30.5,4.2,4.6,3.6],[33.6,2.2,2.4,3.4],[36.5,5.6,3.4,2.2],[12.6,7.6,2.8,1.8],[21.4,1.4,2.6,2.2],[5.4,8.4,2.4,1.4],[41.5,7.4,3,2],[46,3,2.4,3]])if(x+a/2<L)for(const[u,v,p,q]of[[0,0,a,b],[a*.18,b*.5,a*.7,b*.86],[-a*.16,-b*.2,a*.62,b*.52]])F.q(x-p/2+u*.4,x+p/2+u*.4,.05+u*.004+Math.abs(v)*.004,g+y+v*.5,g+y+v*.5+q,79);
// what is left of the openings: small, high, mostly black; some boarded or bricked up
for(const[x,y,a,b,s]of[[3.2,7.6,1.3,1.3,24],[9.7,7.6,1.3,1.3,24],[16,7.6,1.3,1.3,42],[19.4,7.6,1.3,1.3,24],[25.9,7.6,1.3,1.3,24],[32.2,7.8,1.3,1.1,24],[38.8,7.6,1.3,1.3,20],[45.2,7.6,1.3,1.3,24],[6.4,3.6,1.2,1.9,24],[13,3.6,1.2,1.9,20],[28.8,3.6,1.2,1.9,24],[35.4,0,2.3,3.1,24],[22.7,0,1.3,2.3,20]])if(x+a/2<L){F.q(x-a/2-.12,x+a/2+.12,.1,g+y-.12,g+y+b+.15,43);F.q(x-a/2,x+a/2,.13,g+y,g+y+b,s);if(s==24&&y)near(()=>{F.q(x-.04,x+.04,.16,g+y,g+y+b*.7,33);F.q(x-a/2,x-a/2+.35,.16,g+y+b*.5,g+y+b,43)})}
// graffiti: fat rounded letters in two colours, as high as an arm reaches, and a few along the top
near(()=>{const tag=(x,y,h,c,d,k)=>{let X=x;for(let j=0;j<k;j++){const a=rnd(x*3+j),b=rnd(x*5+j*1.7),W=h*(.5+.45*a),H=h*(.75+.55*b),l=(a-.5)*h*.5,Y=y+(b-.5)*h*.35,o=.24+j*.012,Q=(m,e,t)=>{const p=(u,v)=>v3(F.P(X+u*W+l*v,o+e),Y+v*H);quad4(p(m,m),p(1-m,m),p(m,1-m),p(1-m,1-m),t)};Q(0,0,d);Q(.1,.004,c);a<.35?Q(.38,.008,d):b<.5&&F.q(X+W*.42+l*.3,X+W*.58+l*.3,o+.008,Y+H*.1,Y+H*.5,d);X+=W*(.72+.3*b)}};
tag(1.2,g+.7,1.6,59,24,5);tag(9,g+.9,1.3,33,62,6);tag(16.2,g+.6,1.9,74,24,4);tag(25.4,g+1,1.2,38,24,4);tag(38,g+.7,1.6,76,62,5);tag(4,T-1.7,.9,24,24,4);tag(28.5,T-1.9,.8,61,24,5)});
// the floor left open to the sky, strewn with rubble, and the broken stubs of the back rooms
lid([[F.P(0,-.3),F.P(L,-.3),F.P(L,-D_),F.P(0,-D_)]],T,49);
{const a=F.P(0,0),b=F.P(0,-D_),c=F.P(L,0),d=F.P(L,-D_);sheer(b,a,y0,T,44);sheer(c,d,y0,T,44)}
for(const[x,o,X,O,h]of[[0,-16.3,7,-15.9,1.7],[0,-16.3,.4,-11,1.3],[L-6,-16.3,L,-15.9,2],[L-.4,-16.3,L,-9,1.2],[14,-9,14.4,-3,.8],[27,-13,33,-12.6,1]]){F.box(x,X,o,O,T-.1,T+h,79);F.q(X,x,o,T-.1,T+h,79)}
for(let i=0;i<46;i++){const x=1+rnd(i)*(L-2),o=-1.5-rnd(i+99)*(D_-3),p=F.P(x,o),r=.3+rnd(i+7)**2*1.3;taper(p[0],p[1],r,r*.6,T-.05,T+.12+r*.16,[79,43,45,79,43][i%5],6)}
for(let i=0;i<9;i++){const p=F.P(2+rnd(i+31)*(L-4),-2.5-rnd(i+57)*(D_-4));const k=.5+rnd(i)*.5;taper(p[0],p[1],k*.7,k,T-.1,T+k*.6,19,7);taper(p[0],p[1],k,k*.45,T+k*.6,T+k*1.3,19,7)}
{const a=F.P(L-9,-.25),b=F.P(L-15,-.25),H=new Kit;for(const y of[.9,1.5])H.beam(V(a[0],T+y,a[1]),V(b[0],T+y,b[1]),.07,.07);for(let i=0;i<5;i++){const x=a[0]+(b[0]-a[0])*i/4,z=a[1]+(b[1]-a[1])*i/4;H.beam(V(x,T,z),V(x,T+1.5,z),.07,.07)}for(const q of H.g)put(q,20)}}
{// ---------- Cormorant Drive and Dunston Promenade: brick semis and short terraces under pitched roofs, with small blocks of flats at the corners
const tri=(a,b,c,s)=>raw([...a,...b,...c],s);D.semi.forEach(([ax,az,bx,bz,dep,n,gr,e,r,gab,kind,tone],ri)=>{const F=front([ax,az],[bx,bz]),K=front(F.P(F.L,-dep),F.P(0,-dep)),L=F.L,lo=gr-1.2,p=(x,o,y)=>v3(F.P(x,o),y),BR=[1,79,81,45],RF=[7,5,45];
const win=(G,x,y,w,h,o=0)=>{G.q(x-w/2-.08,x+w/2+.08,o+.05,y-.08,y+h+.08,33);G.q(x-w/2,x+w/2,o+.08,y,y+h,22);near(()=>{G.q(x-.04,x+.04,o+.11,y,y+h,33);G.q(x-w/2,x+w/2,o+.11,y+h*.68,y+h*.68+.07,33);G.box(x-w/2-.15,x+w/2+.15,o,o+.14,y-.2,y-.08,44);G.q(x-w/2-.1,x+w/2+.1,o+.06,y+h+.08,y+h+.3,40)})};
if(kind==1){const s=BR[ri%2],fl=Math.round((e-gr)/2.7),f=(e-gr)/fl;for(const G of[F,K]){G.q(0,L,0,lo,e,s);G.q(0,L,.03,lo,gr+.5,42);const m=Math.max(2,Math.round(L/3.2));for(let k=0;k<fl;k++)for(let i=0;i<m;i++){const x=(i+.5)*L/m;if(!k&&G==F&&i==m>>1){G.q(x-.7,x+.7,.06,gr,gr+2.2,31);G.box(x-1.1,x+1.1,0,.9,gr+2.35,gr+2.55,33)}else win(G,x,gr+k*f+.85,1.35,1.25)}G.box(0,L,0,.3,e-.25,e,33)}
for(const[a,b]of[[F.P(L,0),F.P(L,-dep)],[F.P(0,-dep),F.P(0,0)]]){const G=front(a,b),l=G.L,m=Math.max(1,Math.round(l/4));G.q(0,l,0,lo,e,s);for(let k=0;k<fl;k++)for(let i=0;i<m;i++)win(G,(i+.5)*l/m,gr+k*f+.85,1.2,1.25);G.box(0,l,0,.3,e-.25,e,33)}
const q=Math.min(L,dep)/2+.38,wide=L>=dep,h=.4,A=p(-h,h,e),B=p(L+h,h,e),Cc=p(L+h,-dep-h,e),Dd=p(-h,-dep-h,e),U=wide?p(q-h,-dep/2,r):p(L/2,h-q,r),V_=wide?p(L+h-q,-dep/2,r):p(L/2,-dep-h+q,r),c=6;
if(wide){quad4(A,B,U,V_,c);quad4(Cc,Dd,V_,U,c);tri(B,Cc,V_,c);tri(Dd,A,U,c)}else{tri(A,B,U,c);quad4(B,Cc,U,V_,c);tri(Cc,Dd,V_,c);quad4(Dd,A,V_,U,c)}return}
const w=L/n,hip=kind==2,roof=hip?(tone?45:6):tone?45:RF[ri%3],h=.35,two=e-gr>3.9,br=i=>tone?[1,81,45][tone-1]:hip?1:BR[((i>>1)+ri)%4];for(let i=0;i<n;i++){const a=i*w,b=a+w,s=br(i),fl=i%2,X=t=>fl?b-t*w:a+t*w;F.q(a,b,0,lo,e,s);K.q(L-b,L-a,0,lo,e,s);
const wd=p=>Math.min(p,w*.36);F.q(X(.24)-.62,X(.24)+.62,.05,gr,gr+2.25,33);F.q(X(.24)-.47,X(.24)+.47,.08,gr+.05,gr+2.1,[31,16,59,20,24,77][(i*5+ri)%6]);
F.box(X(.24)-.85,X(.24)+.85,0,.95,gr+2.38,gr+2.52,33);win(F,X(.68),gr+.85,wd(1.9),1.25);if(two)for(const t of[.26,.72])win(F,X(t),e-1.75,wd(1.25),1.15);if(e-gr>7.3)for(const t of[.26,.72])win(F,X(t),(gr+.85+e-1.75)/2+.1,wd(1.25),1.15);
near(()=>{F.q(a,b,.03,lo,gr+.35,42);if(two&&!hip)F.q(a,b,.04,gr+2.72,gr+2.88,40);F.q(a-.05,a+.05,.09,gr,e-.1,33);for(const o of[-.05,.05])F.box(a-.04+o,a+.04+o,-.1,0,gr,gr+.1,33)});
K.q(L-X(.7)-.95,L-X(.7)+.95,.06,gr+.1,gr+2.15,33);K.q(L-X(.7)-.85,L-X(.7)+.85,.09,gr+.15,gr+2.05,22);win(K,L-X(.25),gr+1,1,1.05);if(two)for(const t of[.27,.73])win(K,L-X(t),e-1.7,wd(1.15),1.1);if(e-gr>7.3)for(const t of[.27,.73])win(K,L-X(t),(gr+1+e-1.7)/2+.1,wd(1.15),1.1);
if(!tone)near(()=>{const u=K.P(L-a,0),v=K.P(L-a,6);sheer(u,v,lo,gr+1.6,20);sheer(v,u,lo,gr+1.6,20);const c=K.P(L-b,6);sheer(c,v,lo,gr+1.6,20);sheer(v,c,lo,gr+1.6,20);if(i==n-1){const d=K.P(0,0);sheer(c,d,lo,gr+1.6,20);sheer(d,c,lo,gr+1.6,20)}});
// a gable facing the street, and one at the back
if(gab.includes(i))for(const[G,u]of[[F,a],[K,L-b]]){const c=u+w/2,t=Math.min(r-.15,e+w*.5),P=(x,o,y)=>v3(G.P(x,o),y);G.box(u+.1,u+w-.1,0,.5,lo,e,s);tri(P(u+.1,.5,e),P(u+w-.1,.5,e),P(c,.5,t),s);win(G,c,e-1.75,1.5,1.25,.5);win(G,c,gr+.85,1.5,1.25,.5);const bk=-dep/2*(t-e)/(r-e);
quad4(P(u-.15,.8,e-.15),P(c,.8,t),P(u-.15,0,e-.15),P(c,bk,t),roof);quad4(P(c,.8,t),P(u+w+.15,.8,e-.15),P(c,bk,t),P(u+w+.15,0,e-.15),roof);for(const m of[-1,1]){const x=c+m*(w/2+.15);quad4(...(m<0?[P(x,.82,e-.4),P(c,.82,t-.25),P(x,.82,e-.13),P(c,.82,t+.03)]:[P(c,.82,t-.25),P(x,.82,e-.4),P(c,.82,t+.03),P(x,.82,e-.13)]),33)}}}
const s0=br(0),s1=br(n-1),m=-dep/2;
if(hip){for(const[a,b]of[[F.P(0,-dep),F.P(0,0)],[F.P(L,0),F.P(L,-dep)]]){const G=front(a,b);sheer(a,b,lo,e,s0);win(G,G.L/2,e-1.75,.9,1.1)}
const i=Math.min(L/2-.4,dep/2),A=p(-h,h,e-.1),B=p(L+h,h,e-.1),Cc=p(L+h,-dep-h,e-.1),Dd=p(-h,-dep-h,e-.1),U=p(i,m,r),V_=p(L-i,m,r);quad4(A,B,U,V_,roof);quad4(Cc,Dd,V_,U,roof);tri(B,Cc,V_,roof);tri(Dd,A,U,roof);
for(const G of[F,K])G.box(-h,L+h,h-.1,h+.05,e-.24,e-.04,33);const q=F.P(L/2,m);box6(q[0],r-.9,q[1],1.5,2.1,.8,s0);near(()=>{for(const t of[-.45,0,.45]){const v=F.P(L/2+t,m);taper(v[0],v[1],.15,.12,r+1.15,r+1.6,42,6)}});return}
sheer(F.P(0,-dep),F.P(0,0),lo,e,s0);tri(p(0,-dep,e),p(0,0,e),p(0,m,r-.05),s0);sheer(F.P(L,0),F.P(L,-dep),lo,e,s1);tri(p(L,0,e),p(L,-dep,e),p(L,m,r-.05),s1);
const ey=e-h*(r-e)/(dep/2);quad4(p(-h,h,ey),p(L+h,h,ey),p(-h,m,r),p(L+h,m,r),roof);quad4(p(L+h,-dep-h,ey),p(-h,-dep-h,ey),p(L+h,m,r),p(-h,m,r),roof);
F.box(-h,L+h,h-.1,h+.05,ey-.16,ey+.02,33);K.box(-h,L+h,h-.1,h+.05,ey-.16,ey+.02,33);for(const[x,o]of[[-h,0],[L+h,1]])for(const[a,b]of[[h,m],[-dep-h,m]]){const A=p(x,a,ey-.2),B=p(x,b,r-.2),A1=p(x,a,ey+.02),B1=p(x,b,r+.02);(a>b)==(o==1)?quad4(A,B,A1,B1,33):quad4(B,A,B1,A1,33)}
if(ri%3==1)for(let i=0;i<n;i+=4){const q=F.P(Math.min(L-.5,i*w+w*.98),m);box6(q[0],r-.6,q[1],.7,1.6,.7,s0)}})}

// ---------- shops on the ends of Arthur's Hill's terraces
D.shopend.forEach(([ax,az,bx,bz,g],i)=>{const F=front([ax,az],[bx,bz]);shopf(F,.1,F.L-.1,.06,[31,16,59,32,12,62,24,76][i%8],{h:3.1})});

{// ---------- Gateshead Civic Centre, D W Robson, 1978-87: four tiled squares round courtyards, tied to a taller middle one; brick in long bands under deep eaves, and a clock in a small white gable over each door
const c=[161.5,954],U=[.93124,-.3644],W=[.3644,.93124],P=(u,v)=>[c[0]+U[0]*u+W[0]*v,c[1]+U[1]*u+W[1]*v],p3=(u,v,y)=>v3(P(u,v),y),B=1,TL=6,E=70.3,R=73.1,lo=56.5;
// one wall, seen from outside, left to right: three bands of brick, three of glass
const wall=(a,b,g,e=E,n=3)=>{const F=front(a,b),L=F.L,f=(e-.35-g)/n;F.q(0,L,0,lo,e,B);for(let k=0;k<n;k++){const y=g+k*f+f*.42,h=f*.5;F.q(.5,L-.5,.06,y,y+h,22);F.box(.3,L-.3,0,.16,y-.14,y,45);near(()=>{const m=Math.max(1,Math.round((L-1)/1.55));for(let i=0;i<=m;i++){const x=.5+(L-1)*i/m;F.q(x-.05,x+.05,.1,y,y+h,i%3?33:45)}F.q(.5,L-.5,.1,y+h*.66,y+h*.66+.06,33)})}F.box(-.05,L+.05,0,.5,e-.34,e,24);return F};
const quad=(a,b,d,e)=>quad4(a,b,e,d,TL);
// a hipped ring of roof round a court: u0..u1, v0..v1 outside, c0..c1, d0..d1 the court
for(const[u0,u1,v0,v1,c0,c1,d0,d1,G]of[[-57,-10.6,-57.5,-12.5,-41.5,-28.5,-41,-30,[62.5,62.2]],[7,53,-57.5,-12.5,23.5,35.5,-41.5,-29.5,[62.6,61.6]],[-57,-10.6,7.5,53.5,-41,-28.5,23.5,35,[60.6,62.8]],[7,53,7.5,53.5,23.5,36,23.5,36.5,[60.6,62.7]]]){
const g=u=>v=>v<0?G[0]:G[1],gn=v0<0?62.5:59.4,gs=v0<0?59.6:62.8,gm=(gn+gs)/2;
wall(P(u1,v0),P(u0,v0),gn);wall(P(u0,v1),P(u1,v1),gs);wall(P(u0,v0),P(u0,v1),gm);wall(P(u1,v1),P(u1,v0),gm);
wall(P(c0,d0),P(c1,d0),gm);wall(P(c1,d1),P(c0,d1),gm);wall(P(c1,d0),P(c1,d1),gm);wall(P(c0,d1),P(c0,d0),gm);lid([[P(c0,d0),P(c1,d0),P(c1,d1),P(c0,d1)]],gm-.1,12);
const o=1.1,i=.6,q=(a,b,d,e)=>(a+b)/2,O=[[u0-o,v0-o],[u1+o,v0-o],[u1+o,v1+o],[u0-o,v1+o]],M=[[(u0+c0)/2,(v0+d0)/2],[(u1+c1)/2,(v0+d0)/2],[(u1+c1)/2,(v1+d1)/2],[(u0+c0)/2,(v1+d1)/2]],I=[[c0+i,d0+i],[c1-i,d0+i],[c1-i,d1-i],[c0+i,d1-i]];
for(let k=0;k<4;k++){const n=(k+1)%4,a=p3(...O[k],E),b=p3(...O[n],E),d=p3(...M[n],R),e=p3(...M[k],R),x=p3(...I[k],E),y=p3(...I[n],E);quad4(b,a,d,e,TL);quad4(x,y,e,d,TL)}
// ribs along the hips and ridge
near(()=>{const H=new Kit;for(let k=0;k<4;k++){const n=(k+1)%4,a=p3(...O[k],E+.05),m=p3(...M[k],R+.06),m2=p3(...M[n],R+.06);H.beam(V(...a),V(...m),.3,.16);H.beam(V(...m),V(...m2),.3,.16)}for(const h of H.g)put(h,42)})}
// solar panels on the slopes that face the sun
near(()=>{for(const[u0,u1,v1]of[[-50,-18,53.5],[14,46,53.5],[-38,-16,-12.5]]){const t=(a,f)=>p3(a,v1+1.1-9.2*f,E+(R-E)*f+.12);for(let a=u0;a<u1-2;a+=3.1)quad4(t(a,.22),t(a+2.9,.22),t(a,.7),t(a+2.9,.7),60)}});
// the middle: higher, its ridge a square round a sunk roof with a glass pyramid over the chamber
{const u0=-32,u1=28,v0=-30,v1=26,e=70.9,r=77.4,M=[[-16,-15],[11,-15],[11,11],[-16,11]],O=[[u0-1,v0-1],[u1+1,v0-1],[u1+1,v1+1],[u0-1,v1+1]],I=[[-9,-8.5],[5,-8.5],[5,4.5],[-9,4.5]];
wall(P(u1,v0),P(u0,v0),62.2,e);wall(P(u0,v1),P(u1,v1),62.6,e);wall(P(u0,v0),P(u0,v1),59.5,e,4);wall(P(u1,v1),P(u1,v0),59.5,e,4);
for(let k=0;k<4;k++){const n=(k+1)%4;quad4(p3(...O[n],e),p3(...O[k],e),p3(...M[n],r),p3(...M[k],r),TL);quad4(p3(...I[k],75.2),p3(...I[n],75.2),p3(...M[k],r),p3(...M[n],r),TL);sheer(P(...I[k]),P(...I[n]),73,75.2,B)}
lid([I.map(q=>P(...q))],74.4,9);{const q=[[-5,-5],[1,-5],[1,1],[-5,1]],t=p3(-2,-2,77.9);for(let k=0;k<4;k++)raw([...p3(...q[(k+1)%4],74.9),...p3(...q[k],74.9),...t],59);for(let k=0;k<4;k++)sheer(P(...q[(k+1)%4]),P(...q[k]),74.3,74.9,33)}
// the long rooflights
for(const[a,b]of[[-25.5,-21.5],[16.5,20.5]]){const h=a<0?u=>e+(r-e)*(u-u0+1)/(M[0][0]-u0+1):u=>e+(r-e)*(u1+1-u)/(u1+1-M[1][0]);quad4(p3(a,6,h(a)+.25),p3(b,6,h(b)+.25),p3(a,-9,h(a)+.25),p3(b,-9,h(b)+.25),23)}
// each door: three storeys of glass with tiled hoods between, and the white gable with its clock
for(const[a,b,g]of[[P(7,v0),P(-10.6,v0),62.2],[P(-10.6,v1),P(7,v1),62.7]]){const F=front(a,b),L=F.L,m=L/2,f=2.65;F.q(0,L,.08,g,e-.3,B);
for(let k=0;k<3;k++){const y=g+k*f;F.q(.2,L-.2,.12,y+(k?.75:.05),y+f-.35,22);near(()=>{for(let x=.2;x<=L-.1;x+=(L-.4)/12)F.q(x-.05,x+.05,.16,y+(k?.75:.05),y+f-.35,33)});if(k<2){const q=(x,o,h)=>v3(F.P(x,o),h);quad4(q(0,2.1,y+f-.25),q(L,2.1,y+f-.25),q(0,.1,y+f+.65),q(L,.1,y+f+.65),TL);F.box(0,L,1.95,2.15,y+f-.45,y+f-.23,45)}}
F.q(m-1.6,m+1.6,.2,g,g+2.3,24);near(()=>{F.q(m-1.5,m-.05,.24,g+.05,g+2.2,23);F.q(m+.05,m+1.5,.24,g+.05,g+2.2,23)});
{const y=e+.5,w=3.3,h=1.75,q=(x,o,z)=>v3(F.P(x,o),z);raw([...q(m-w,-.6,y),...q(m+w,-.6,y),...q(m,-.6,y+h)],33);quad4(q(m-w-.3,-.3,y-.1),q(m,-.3,y+h+.15),q(m-w-.3,-5.5,y-.1),q(m,-7,y+h+.15),TL);quad4(q(m,-.3,y+h+.15),q(m+w+.3,-.3,y-.1),q(m,-7,y+h+.15),q(m+w+.3,-5.5,y-.1),TL);F.box(m-w-.3,m+w+.3,-.65,-.2,y-.25,y,33);
near(()=>{const n=14,cy=y+.68,r=.56,C=(k,R)=>q(m+Math.cos(k*Math.PI*2/n)*R,-.5,cy+Math.sin(k*Math.PI*2/n)*R),C2=(k,R)=>q(m+Math.cos(k*Math.PI*2/n)*R,-.45,cy+Math.sin(k*Math.PI*2/n)*R);for(let k=0;k<n;k++){raw([...q(m,-.5,cy),...C(k,r+.1),...C(k+1,r+.1)],24);raw([...q(m,-.45,cy),...C2(k,r),...C2(k+1,r)],33)}F.q(m-.05,m+.05,-.4,cy,cy+.42,24);F.q(m-.02,m+.3,-.4,cy-.04,cy+.05,24)})}}}
// the two paved courts: pale slabs crossed by lines of red brick, and the paths that lead to them
const pave=(a,b,dy=.12)=>{for(let i=0;i<a.length-1;i++){const n=4;for(let k=0;k<n;k++){const t=(q,f)=>[q[0][0]+(q[1][0]-q[0][0])*f,q[0][1]+(q[1][1]-q[0][1])*f],L=[a[i],a[i+1]],M=[b[i],b[i+1]],A=P(...t(L,k/n)),B_=P(...t(M,k/n)),C_=P(...t(L,(k+1)/n)),D_=P(...t(M,(k+1)/n)),y=q=>gy(...q)+dy;quad4(v3(A,y(A)),v3(C_,y(C_)),v3(B_,y(B_)),v3(D_,y(D_)),13)}}};
const line=(a,b,w,s=42,dy=.2)=>{const A=P(...a),B_=P(...b),l=Math.hypot(B_[0]-A[0],B_[1]-A[1]),n=Math.ceil(l/5),d=[(B_[0]-A[0])/l,(B_[1]-A[1])/l],o=[-d[1]*w/2,d[0]*w/2],q=k=>[A[0]+(B_[0]-A[0])*k/n,A[1]+(B_[1]-A[1])*k/n];for(let k=0;k<n;k++){const a=q(k),b=q(k+1),ya=gy(...a)+dy,yb=gy(...b)+dy;quad4([a[0]+o[0],ya,a[1]+o[1]],[b[0]+o[0],yb,b[1]+o[1]],[a[0]-o[0],ya,a[1]-o[1]],[b[0]-o[0],yb,b[1]-o[1]],s)}};
pave([[-10.4,-30],[-10.4,-58],[-15,-74],[-11,-92]],[[6.8,-30],[6.8,-58],[8,-74],[-1,-92]]);pave([[6.8,26],[6.8,54],[9,66],[9,76]],[[-10.4,26],[-10.4,54],[-13,66],[-13,76]]);
near(()=>{for(const v of[-36,-43,-50,-57,-64])line([-10,v],[6.5,v],.5);for(const u of[-7,-1.8,3.4])line([u,-31],[u,-66],.5);for(const v of[32,39,46,53,60])line([-10,v],[6.5,v],.5);for(const u of[-7,-1.8,3.4])line([u,27],[u,64],.5)});
// paths round the outside, and the diagonal one up from High West Street
for(const q of[[[-62,-63],[-62,60]],[[58,-63],[58,58]],[[-62,-63],[-14,-63]],[[8,-63],[58,-63]],[[-62,59],[-13,62]],[[-6,-90],[-40,-104]],[[-4,-90],[30,-106]],[[58,-20],[74,-30]]])line(q[0],q[1],2.2,13,.14);
// planting either side of the court, benches, flagpole
for(const[a,b,d,e]of[[-10.2,-7.6,-56,-46],[4,6.6,-56,-46],[-10.2,-7.6,40,52],[4,6.6,40,52]]){const q=[P(a,d),P(b,d),P(b,e),P(a,e)],y=Math.max(...q.map(t=>gy(...t)))+.55;lid([q],y,12);for(let k=0;k<4;k++)sheer(q[(k+1)%4],q[k],y-1.3,y,42)}
near(()=>{const f=P(11.5,-66),y=gy(...f);taper(f[0],f[1],.11,.06,y-.3,y+9.5,33,6);const F=front([f[0],f[1]],[f[0]+2,f[1]+.5]);F.q(0,2,0,y+8,y+9.3,31);F.q(2,0,0,y+8,y+9.3,31);for(const[u,v]of[[-3,-40],[-3,-52],[-2,38],[-2,48]]){const p=P(u,v);box6(p[0],gy(...p)+.45,p[1],1.9,.16,.6,20);box6(p[0],gy(...p)+.2,p[1],1.5,.4,.4,46)}});
// the turning circle in front of the south door, with the tree on its island
{const q=P(-2,90),n=22,y=gy(...q)+.28,r=[];for(let k=0;k<n;k++){const t=-k/n*Math.PI*2;r.push(P(-2+Math.cos(t)*6.5,92+Math.sin(t)*13.5))}lid([r],y,12);for(let k=0;k<n;k++){const a=r[k],b=r[(k+1)%n];sheer(a,b,y-.8,y,46);sheer(b,a,y-.8,y,46)}}
}
{// ---------- the Town Moor: Grandstand Road's bridge over the A167, the cattle path bridge, the Palace of Arts, cows, golf flags and allotment huts
// road bridges: a flat deck with kerbs and parapets, on one row of piers where the gap is wide
for(const[ax,az,ya,bx_,bz,yb,hw,hW]of[[-2096.5,-2281,96.42,-2061.6,-2346.5,97.15,7,10.6],...D.spans]){const a=[ax,az],b=[bx_,bz],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[-u[1],u[0]],P=(t,o,y)=>[a[0]+u[0]*t+n[0]*o,y,a[1]+u[1]*t+n[1]*o],Y=t=>ya+(yb-ya)*t/L,Q=(t,T_,o,O,d,s)=>quad4(P(t,o,Y(t)+d),P(t,O,Y(t)+d),P(T_,o,Y(T_)+d),P(T_,O,Y(T_)+d),s),brick=hW<9;
for(let t=0;t<L-.01;t+=L/6){const T_=t+L/6;Q(t,T_,-hw,hw,.06,11);for(const s of[-1,1]){const o=s>0?[hw,hW]:[-hW,-hw];Q(t,T_,...o,.22,13);const A=P(t,s*hW,0),B=P(T_,s*hW,0),p=[A[0],A[2]],q=[B[0],B[2]];const w=(p,q)=>{sheer(p,q,Y(t)-1.5,Y(t)+.25,brick?43:49);sheer(p,q,Y(t)+.25,Y(t)+(brick?1.5:1.25),brick?2:43)};w(p,q);w(q,p);const c=P(t,s*hw,0),d=P(T_,s*hw,0);sheer([c[0],c[2]],[d[0],d[2]],Y(t)-.1,Y(t)+.22,21);sheer([d[0],d[2]],[c[0],c[2]],Y(t)-.1,Y(t)+.22,21)}
quad4(P(t,hW,Y(t)-1.5),P(t,-hW,Y(t)-1.5),P(T_,hW,Y(T_)-1.5),P(T_,-hW,Y(T_)-1.5),4)}
for(let t=3;t<L-3;t+=7){const H=new Kit;H.beam(V(...P(t,0,Y(t)+.1)),V(...P(t+3,0,Y(t+3)+.1)),.25,.05);for(const g of H.g)put(g,33)}
if(L>50)for(const o of[-8.4,-4.2,0,4.2,8.4]){const p=P(L*.5,o,0);taper(p[0],p[2],.75,.75,88.5,Y(L/2)-1.4,49,10)}}
// the footbridge the cattle path takes over the same road
{const a=[-1516.5,-1967.5],b=[-1482,-2026],H=new Kit,y=77.5;H.beam(V(a[0],y,a[1]),V(b[0],y,b[1]),2.6,.7);const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L*1.25,(b[0]-a[0])/L*1.25];for(const s of[-1,1])for(const k of[.75,1.5])H.beam(V(a[0]+n[0]*s,y+k,a[1]+n[1]*s),V(b[0]+n[0]*s,y+k,b[1]+n[1]*s),.1,.1);for(const g of H.g)put(g,49);for(const f of[.27,.52,.77]){const x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f;box6(x,70.5,z,1.1,y-70.7,1.1,49)}
for(const[p,q]of[[a,[-1524,-1955]],[b,[-1470,-2026]]]){const K_=new Kit;K_.beam(V(p[0],y-.1,p[1]),V(q[0],gy(...q)+.05,q[1]),2.6,.5);for(const g of K_.g)put(g,49)}}
// the Palace of Arts of 1929, now Wylam Brewery: a low square hall with an eight-sided drum and shallow dome, its portico toward the lake
{const x0=-684.6,x1=-645.2,z0=-2071.4,z1=-2032,g=58.4,t=65,S=[front([x0,z1],[x1,z1]),front([x1,z1],[x1,z0]),front([x1,z0],[x0,z0]),front([x0,z0],[x0,z1])],c=[-665.3,-2051.7];
S.forEach((F,k)=>{const L=F.L;F.q(0,L,0,g-1.5,t,44);F.box(0,L,0,.25,g-.5,g+.9,49);for(const[o,y0,y1]of[[.35,t-.1,t+.35],[.2,t+.35,t+.7],[.05,t+.7,t+1.05]])F.box(-o,L+o,-.6,o,y0,y1,49);F.box(0,L,0,.18,t-1.3,t-.6,49);
if(k){const n=20;for(let i=0;i<n;i++){const x=(i+.5)*L/n;F.box(x-.42,x+.42,0,.3,g+.9,t-1.3,49);near(()=>{for(const d of[-.18,.18])F.q(x+d-.05,x+d+.05,.33,g+1.1,t-1.5,43)})}}else for(const m of[0,1])for(let i=0;i<3;i++){const x=m?L-2.2-i*3.3:2.2+i*3.3;F.q(x-.85,x+.85,.04,g+1.9,g+5,43);F.box(x-1,x+1,0,.2,g+5,g+5.25,49)}});
lid([[[x0,z1],[x1,z1],[x1,z0],[x0,z0]]],t+.3,49);
{const F=S[0],m=F.L/2,w=9.6,o=3.4;for(let i=0;i<7;i++)F.box(m-w-.3-(6-i)*.25,m+w+.3+(6-i)*.25,0,o+.5+(6-i)*.4,g-1.2,g-.35+i*.17,21);F.q(m-w+.4,m+w-.4,.06,g+.6,t-1.2,22);for(const d of[-5,0,5])F.q(m+d-1.1,m+d+1.1,.1,g+.7,g+4.2,31);for(let i=0;i<10;i++){const x=m-w+.6+i*(2*w-1.2)/9;F.box(x-.48,x+.48,o-1,o,g+.7,t-1.2,44);near(()=>{for(const d of[-.2,0,.2])F.q(x+d-.045,x+d+.045,o+.03,g+.8,t-1.4,43)})}
F.box(m-w-.2,m+w+.2,0,o+.25,t-1.2,t+.3,44);for(const[e,y0,y1]of[[.45,t+.3,t+.6],[.2,t+.6,t+.95]])F.box(m-w-e,m+w+e,0,o+.2+e,y0,y1,49)}
taper(c[0],c[1],10.6,10.6,t,t+2.2,44,8);taper(c[0],c[1],10.9,10.9,t+2.2,t+2.6,49,8);taper(c[0],c[1],8.6,8.3,t+2.6,t+5,22,8);taper(c[0],c[1],8.9,8.9,t+5,t+5.4,49,8);taper(c[0],c[1],8.6,5.6,t+5.4,t+8,43,8);taper(c[0],c[1],5.6,1.2,t+8,t+9.4,43,8);taper(c[0],c[1],.5,.3,t+9.4,t+10.6,49,6)}
// the freemen's cattle, in loose herds facing much the same way
{const rn=i=>{const s=Math.sin(i*127.1+3.7)*43758.5;return s-Math.floor(s)};let q=0;for(const[X,Z,n,R,dir]of[[-1120,-2590,12,60,.6],[-1330,-2250,9,45,2.1],[-1840,-2960,10,55,3.6],[-2480,-2170,8,40,1.2],[-790,-3200,8,35,5],[-900,-2400,7,40,2.8],[-1950,-1890,9,45,.2]])for(let i=0;i<n;i++){q++;const r=R*Math.sqrt(rn(q)),t=rn(q+500)*6.283,x=X+r*Math.cos(t),z=Z+r*Math.sin(t),y=gy(x,z),h=dir+(rn(q+900)-.5)*1.7,c=Math.cos(h),s=Math.sin(h),S=[45,24,45,33,20][rn(q+70)*5|0],W=(u,v,k)=>V(x+c*u-s*v,y+k,z+s*u+c*v),H=new Kit;
H.beam(W(-1,0,1.15),W(.95,0,1.2),.75,.85);H.beam(W(.9,0,1.3),W(1.5,0,rn(q+33)<.6?.45:1.55),.38,.42);for(const g of H.g)put(g,S);if(S==24)near(()=>{const K_=new Kit;K_.beam(W(-.35,0,1.16),W(.25,0,1.18),.79,.89);for(const g of K_.g)put(g,33)});near(()=>{const K_=new Kit;for(const u of[-.8,.75])for(const v of[-.25,.25])K_.beam(W(u,v,-.1),W(u,v,.85),.17,.17);for(const g of K_.g)put(g,S)})}}
// flags on the greens of the city's golf course
for(let i=0;i<D.pins.length;i+=3){const[x,y,z]=D.pins.slice(i,i+3);taper(x,z,.07,.05,y-.2,y+3.2,33,4);quad4([x,y+2.3,z],[x+1.3,y+2.45,z+.5],[x,y+3.2,z],[x+1.3,y+2.9,z+.5],62);quad4([x+1.3,y+2.45,z+.5],[x,y+2.3,z],[x+1.3,y+2.9,z+.5],[x,y+3.2,z],62)}
// allotment huts
for(let i=0;i<D.huts.length;i+=3){const[x,y,z]=D.huts.slice(i,i+3),k=(i*7)%5;box6(x,y-.5,z,2.3,2.5,1.9,[20,45,16,20,60][k]);box6(x,y+2,z,2.7,.15,2.3,[7,5,43,7,5][k])}}
{// ---------- Byker out to Chillingham Road: the two Metro stations, and the Byker Wall where it faces the bypass
for(const[x,z,ux,uz,y,L]of[[1645,-898.2,.964,-.266,43.05,90],[2192.5,-1677,.887,-.462,36.1,90]]){const nx=-uz,nz=ux,P=(t,o,h)=>v3([x+ux*t+nx*o,z+uz*t+nz*o],y+h);
for(const s of[-1,1]){const a=s*3.45,b=s*7.2,T=-L/2,E=L/2,w=(p,q,lo,hi,c)=>{quad4([p[0],lo,p[2]],[q[0],lo,q[2]],[p[0],hi,p[2]],[q[0],hi,q[2]],c);quad4([q[0],lo,q[2]],[p[0],lo,p[2]],[q[0],hi,q[2]],[p[0],hi,p[2]],c)},f=(o,O,h,c)=>{const q=[P(T,o,h),P(T,O,h),P(E,o,h),P(E,O,h)];s>0?quad4(...q,c):quad4(q[1],q[0],q[3],q[2],c)};
f(a,b,.95,13);f(a+s*.45,a+s*.7,.97,32);w(P(T,a,0),P(E,a,0),y-.6,y+.95,21);w(P(T,b,0),P(E,b,0),y-2,y+1.1,21);w(P(T,a,0),P(T,b,0),y-1,y+.95,21);w(P(E,a,0),P(E,b,0),y-1,y+.95,21);
// shelters in the system's cream and black, with a flat roof, and a rail along the back
for(const t of[-20,18]){const c=(m,o,h)=>P(t+m,a+s*(1.3+o),h);w(c(-7,2,0),c(7,2,0),y+.95,y+3.2,22);for(const m of[-7,7])w(c(m,.3,0),c(m,2,0),y+.95,y+3.2,22);const H=new Kit;H.beam(V(...P(t-7.8,a+s*2.2,3.35)),V(...P(t+7.8,a+s*2.2,3.35)),3.2,.3);for(const g of H.g)put(g,33);near(()=>w(c(-7.02,2.02,0),c(7.02,2.02,0),y+2.7,y+3,32))}
near(()=>{const H=new Kit;for(const h of[1.5,2])H.beam(V(...P(T,b,h)),V(...P(E,b,h)),.07,.07);for(let t=T;t<=E;t+=3)H.beam(V(...P(t,b,.9)),V(...P(t,b,2)),.07,.07);for(const g of H.g)put(g,24)});
crowd&&crowd(...(()=>{const p=P(s*12,a+s*1.7,0);return[p[0],p[2],9,s>0?5:4]})())}}
msign(1663,-919);msign(2205,-1661);
// footbridge at the end of the Chillingham Road platforms, and the path that crosses the two lines west of it
for(const[a,b,h]of[[[2215,-1700],[2226,-1680],43.2]]){const H=new Kit,L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L*1.1,(b[0]-a[0])/L*1.1];H.beam(V(a[0],h,a[1]),V(b[0],h,b[1]),2.3,.5);for(const s of[-1,1])for(const k of[.6,1.3])H.beam(V(a[0]+n[0]*s,h+k,a[1]+n[1]*s),V(b[0]+n[0]*s,h+k,b[1]+n[1]*s),.1,.1);for(const g of H.g)put(g,59);for(const p of[a,b])box6(p[0],gy(...p)-1,p[1],1.2,h-gy(...p)+.9,1.2,4)}
// the Wall: patterned brick and few windows to the road, painted timber balconies to the sun
const hz=(a,b)=>{const s=Math.sin(a*12.9+b*78.2)*43758.5;return s-Math.floor(s)},BR=[1,74,79,2,81,45],TB=[59,16,31,32,77,60];
for(const[g,t,r]of D.wallb){let A=0;const n=r.length/2;for(let i=0;i<n;i++){const j=(i+1)%n;A+=r[i*2]*r[j*2+1]-r[j*2]*r[i*2+1]}const R=Array.from({length:n},(_,i)=>[r[i*2],r[i*2+1]]);if(A<0)R.reverse();// clockwise seen from above, so each front faces out
lid([R],t,9);const fl=Math.max(1,Math.round((t-g)/2.7)),f=(t-g)/fl;
for(let i=0;i<n;i++){const F=front(R[(i+1)%n],R[i]),L=F.L;if(L<.6)continue;const o=F.P(0,1),q=F.P(0,0),south=(o[1]-q[1])>.25,m=Math.max(1,Math.round(L/6));
for(let k=0;k<m;k++){const x0=k*L/m,x1=x0+L/m,h=hz(R[i][0]+k*3.1,R[i][1]),c=BR[h*6|0],c2=BR[(h*6+1+hz(k,h)*3|0)%6],s1=g+f*Math.ceil(fl*(.25+.5*hz(h,3)));F.q(x0,x1,0,g-2,s1,c);if(s1<t)F.q(x0,x1,0,s1,t+.5,c2);else F.q(x0,x1,0,t-.01,t+.5,c2);
for(let j=0;j<fl;j++){const y=g+j*f,z=hz(x0+j*7.7,h);if(south){if(j&&z<.72){const col=TB[(h*6+j)%6|0];F.box(x0+.5,x1-.5,0,1.5,y-.15,y,20);F.box(x0+.5,x1-.5,1.42,1.5,y,y+1,col)}F.q(x0+.9,x1-.9,.04,y+.3,y+2.15,j%2?22:33);near(()=>F.q((x0+x1)/2-.5,(x0+x1)/2+.5,.07,y+.05,y+2.1,TB[(z*6)|0]))}
else if(z<.62&&x1-x0>2.4){const w=.35+.3*hz(z,j);F.q((x0+x1)/2-w-.9,(x0+x1)/2+w-.9,.04,y+1.1,y+2,22);if(z<.3)F.q((x0+x1)/2+.9-w,(x0+x1)/2+.9+w,.04,y+1.1,y+2,22)}}}
F.box(0,L,0,.25,t+.45,t+.65,TB[hz(R[i][0],1)*3|0])}}}

{// ---------- terraces, house by house: [front left, front right, back right, back left, ground, eaves, ridge, offshoot length and height]
// w wall, d dressings, b basement height and slot, bay storeys (0 none), f floor height, wide = door in the middle, dm dormers, band = coloured course under the eaves
const SY=[{w:44,d:33,b:1.1,bs:44,bay:9,f:3.5,dm:1},{w:81,d:40,b:1.5,bs:40,bay:9,f:3.5,wide:1,band:1,dm:1},{w:79,d:44,b:.7,bs:44,bay:2,f:3.4,dm:1},{w:79,d:44,b:.3,bs:40,bay:1,f:3.1},{w:80,d:44,b:.5,bs:40,bay:2,f:3.2},{w:1,d:44,b:.8,bs:40,bay:9,f:3.4,dm:1},{w:82,d:44,b:1.7,bs:44,bay:0,f:3.3,rail:1},{w:82,d:44,b:1.4,bs:44,bay:0,f:3.2,rail:1},{w:44,d:33,b:.9,bs:43,bay:0,f:3.2,rail:1,par:1},{w:1,d:40,b:.3,bs:1,bay:1,f:3},{w:1,d:40,b:.3,bs:1,bay:1,f:3,dm:1},{w:81,d:40,b:.3,bs:42,bay:0,f:3},{w:81,d:40,b:.75,bs:40,bay:0,f:3.5,str:1,wall:5},{w:81,d:40,b:.9,bs:40,bay:0,f:3.7,str:1,pil:1,wall:7,xs:[.5,.1,.3,.7,.9]}],tri=(a,b,c,s)=>raw([...a,...b,...c],s);const cub=(F,a,b,o,O,y,Y,s)=>{F.box(a,b,o,O,y,Y,s);F.q(b,a,o,y,Y,s)};
for(const T of D.terr){const S=SY[T.s];let xs_=.5;T.u.forEach((u,i)=>{const[ax,az,bx,bz,cx,cz,dx,dz,g,e,r,ol,oh]=u,F=front([ax,az],[bx,bz]),L=F.L,lo=g-1.2,y0=g+S.b,n=Math.max(2,Math.round((e-y0-.2)/S.f)),fh=(e-y0-.15)/n,fl=i%2,X=t=>fl?L-t:t,top=S.par?e+.5:e;
const far=T.s>8&&T.s<12?near:f=>f(),bw_=T.s>8&&T.s<12?S.w:S.d;const v=(p,y)=>[p[0],y,p[1]],A=[ax,az],B=[bx,bz],Cc=[cx,cz],Dd=[dx,dz],m=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],M0=m(A,Dd),M1=m(B,Cc);
sheer(A,B,g+S.b,top,S.w);F.q(0,L,.07,lo,g+S.b,S.bs);sheer(Cc,Dd,lo,e,S.w);
if(i==0)sheer(Dd,A,lo,e,S.w),tri(v(Dd,e),v(A,e),v(M0,r),S.w);if(i==T.u.length-1)sheer(B,Cc,lo,e,S.w),tri(v(B,e),v(Cc,e),v(M1,r),S.w);
const P0=S.par?F.P(0,-.4):F.P(0,.3),P1=S.par?F.P(L,-.4):F.P(L,.3);quad4(v(P0,e),v(P1,e),v(M0,r),v(M1,r),7);quad4(v(Cc,e-.05),v(Dd,e-.05),v(M1,r),v(M0,r),7);if(S.par)quad4(v(A,top),v(B,top),v(P0,top),v(P1,top),S.d);
F.box(0,L,0,.26,e-.32,e-.05,S.par?33:T.s>8&&T.s<12?45:S.d);if(S.band){F.q(0,L,.05,e-.75,e-.36,32);F.q(0,L,.06,e-.62,e-.5,31)}
// where one house steps above the next, brick closes the gap; the plainer rows have back yards
if(i<T.u.length-1){const q=T.u[i+1],e2=q[9],r2=q[10],N1=[(q[0]+q[6])/2,(q[1]+q[7])/2],f=F.P(L,.3);if(Math.abs(e2-e)+Math.abs(r2-r)>.05)for(const[a,b]of[[[...f],M1],[Cc,M1]]){quad4(v(a,e-.05),v(b,r),v(a,e2-.05),v(b,r2),S.w);quad4(v(b,r),v(a,e-.05),v(b,r2),v(a,e2-.05),S.w)}}
if(T.s>8&&T.s<12&&T.u.length>9){const K=front(Cc,Dd),l=K.L,o=Math.max(6.2,ol+.8);for(const q of[o,o+.25])K.q(q>o?0:l,q>o?l:0,q,lo,g+1.9,S.w);K.box(0,l,o-.04,o+.29,g+1.9,g+2,45);near(()=>{K.q(l*.3,l*.3+.9,o+.28,lo,g+1.75,[16,31,20,77][(i*5+T.u.length)%4]);for(const x of i?[0]:[0,l]){const a=K.P(x,0),b=K.P(x,o);sheer(a,b,lo,g+1.8,S.w);sheer(b,a,lo,g+1.8,S.w)}})}
// a sash with its stone head and sill
const win=(G,x,y,w,h,o=0,s=S.d)=>{far(()=>G.q(x-w/2-.14,x+w/2+.14,o+.04,y-.14,y+h+.26,s));G.q(x-w/2,x+w/2,o+.08,y,y+h,22);near(()=>{for(const c of[-w/2+.05,0,w/2-.05])G.q(x+c-.045,x+c+.045,o+.11,y,y+h,33);for(const c of[0,h/2-.05,h-.09])G.q(x-w/2,x+w/2,o+.11,y+c,y+c+.09,33);G.box(x-w/2-.2,x+w/2+.2,o,o+.18,y-.2,y-.08,s)})};
const wh=k=>fh*(k==n-1&&n>2?.48:.58),wy=k=>y0+k*fh+fh*.24;
const door=x=>{far(()=>F.q(x-.95,x+.95,.1,y0-.1,y0+3.05,S.d));F.q(x-.55,x+.55,.14,y0,y0+2.15,[16,31,22,24,20][(i*7+T.s)%5]);F.q(x-.55,x+.55,.14,y0+2.25,y0+2.7,22);F.box(x-1.1,x+1.1,.05,.5,y0+3.02,y0+3.25,S.d);if(S.b>.5){const k=Math.round(S.b/.3);for(let j=0;j<k;j++)F.box(x-.85,x+.85,.1,.75+j*.32,lo,y0-j*S.b/k-.03,40)}};
if(S.bay){const bw=Math.min(3.1,L*.42),bn=Math.min(S.bay,n),bc=S.wide?X(L*.8):X(L*.68),dc=S.wide?L/2:X(L*.2),pr=.95,yt=y0+bn*fh-.12,q=[[bc-bw/2,0],[bc-bw*.3,pr],[bc+bw*.3,pr],[bc+bw/2,0]];door(dc);
for(let j=0;j<3;j++){const a=F.P(...q[j]),b=F.P(...q[j+1]),G=front(a,b);sheer(a,b,lo,yt,bw_);for(let k=0;k<bn;k++)j==1?win(G,G.L/2,wy(k),G.L*.66,wh(k),0,S.w==44?43:S.d):G.q(G.L*.2,G.L*.8,.05,wy(k),wy(k)+wh(k),22);G.box(-.06,G.L+.06,0,.14,yt-.22,yt,45);near(()=>{for(let k=1;k<bn;k++)G.box(-.03,G.L+.03,0,.08,y0+k*fh-.1,y0+k*fh+.1,45)})}
lid([q.map(p=>F.P(...p))],yt,5);
for(let k=0;k<n;k++){if(k>=bn){win(F,bc-.72,wy(k),.95,wh(k));win(F,bc+.72,wy(k),.95,wh(k))}if(k||S.wide)win(F,dc,wy(k),1.05,wh(k));if(S.wide){win(F,X(L*.17),wy(k),1.2,wh(k))}}if(S.wide&&n)0}
else{xs_=S.xs&&L>9?.5:L>6.2?.19:.27;const xs=S.xs&&L>9?S.xs:L>6.2?[.19,.5,.81]:[.27,.73];door(X(L*xs[0]));for(let k=0;k<n;k++)xs.forEach((t,j)=>{if(k||j)win(F,X(L*t),wy(k),1.05,wh(k))});far(()=>F.q(0,L,.05,y0+fh-.12,y0+fh+.06,S.d));if(S.b>1)near(()=>{for(const t of xs.slice(1))F.q(X(L*t)-.5,X(L*t)+.5,.1,g+.15,g+S.b-.35,22)});
if(S.rail)near(()=>{const d=X(L*xs[0]);for(const[a,b]of[[0,d-.95],[d+.95,L]])if(b-a>.4){F.q(a,b,1.75,g+.95,g+1.03,24);F.q(a,b,1.75,g+.2,g+.26,24);for(let x=a+.1;x<b;x+=.38)F.q(x-.025,x+.025,1.75,g-.1,g+1.15,24)}})}
if(S.dm&&r-e>1.4){const t=.36,c=X(L*(S.wide?.5:.62)),yb=e+(r-e)*.22,h=1.55,back=Math.hypot(ax-dx,az-dz)/2,o0=-back*.2,o1=-back*.8;F.box(c-.85,c+.85,o1,o0,yb-.4,yb+h,5);F.q(c-.62,c+.62,o0+.04,yb+.1,yb+h-.15,33);F.q(c-.5,c+.5,o0+.07,yb+.2,yb+h-.25,22);near(()=>F.q(c-.04,c+.04,o0+.1,yb+.2,yb+h-.25,33))}
// stacks on the party walls, with pots
if(i%2==0||i==T.u.length-1){const x=i%2==0?0.45:L-.45,hd=Math.hypot(ax-dx,az-dz)/2,k=S.w==80||S.w==79||S.w==44?79:S.w;cub(F,x-.42,x+.42,-hd-1.15,-hd+1.15,r-.7,r+1.25,k);cub(F,x-.52,x+.52,-hd-1.25,-hd+1.25,r+1.25,r+1.42,45);near(()=>{for(const q of[-.8,-.27,.27,.8]){const p=F.P(x,-hd+q);taper(p[0],p[1],.15,.12,r+1.4,r+2,42,6)}})}
if(ol){const K=front(Cc,Dd),l=K.L,w=l*.46,s=fl?l-w:0,q=[K.P(s,0),K.P(s+w,0),K.P(s+w,ol),K.P(s,ol)],hh=Math.max(g+2.8,oh-.9),bk=S.w==44||S.w==80?79:S.w;sheer(q[3],q[2],lo,hh,bk);sheer(q[2],q[1],lo,hh+.9,bk);sheer(q[0],q[3],lo,hh+.9,bk);const Y=fl?[hh,hh+.9]:[hh+.9,hh];quad4(v(q[0],hh+.9),v(q[1],hh+.9),v(q[3],hh),v(q[2],hh),7);const G=front(q[3],q[2]);for(let y=g+.9;y+1.6<hh;y+=3)win(G,w/2,y,1,1.4,0,43)}
if(S.str){F.box(0,L,0,.12,y0+fh+fh*.24-.22,y0+fh+fh*.24-.02,S.d);F.q(0,L,.07,e-.95,e-.34,S.d);if(S.pil)for(const x of i?[L]:[0,L])F.box(x-.3,x+.3,0,.16,g,e-.95,S.w),F.box(x-.4,x+.4,0,.24,e-1.25,e-.95,S.d);
near(()=>{const w=S.wall,d=X(L*xs_),G=gy(...F.P(L/2,w));for(const[a,b]of[[0,d-.75],[d+.75,L]]){F.box(a,b,w-.16,w+.16,G-1,G+1,S.d);F.q(b,a,w-.16,G-1,G+1,S.d);F.box(a,b,w-.24,w+.24,G+1,G+1.14,40)}for(const x of[d-.9,d+.9]){const p=F.P(x,w);box6(p[0],G+.7,p[1],.55,1.9,.55,S.d)}})}
{const K=front(Cc,Dd),l=K.L;for(let k=0;k<n;k++)win(K,ol?(fl?l*.25:l*.75):l*.5,wy(k),1,wh(k)*.9,0,43)}})}}
{// ---------- Jesmond Old Cemetery, John Dobson 1836: high stone walls, the arch between two towers with a chapel each side, the pylon gate on Sandyford Road, and a great many stones
const tri=(a,b,c,s)=>raw([...a,...b,...c],s),H=2.6;const cub=(F,a,b,o,O,y,Y,s)=>{F.box(a,b,o,O,y,Y,s);F.q(b,a,o,y,Y,s)};
for(const w of D.cem.w)for(let i=0;i<w.length-1;i++){const a=w[i],b=w[i+1],F=front(a,b),L=F.L,q=(x,o,y)=>v3(F.P(x,o),y),y=t=>a[2]+(b[2]-a[2])*t;for(const o of[-.28,.28])quad4(q(0,o,y(0)-1),q(L,o,y(1)-1),q(0,o,y(0)+H),q(L,o,y(1)+H),21);quad4(q(0,-.4,y(0)+H+.14),q(L,-.4,y(1)+H+.14),q(0,.4,y(0)+H+.14),q(L,.4,y(1)+H+.14),45);for(const o of[-.4,.4])quad4(q(0,o,y(0)+H-.04),q(L,o,y(1)+H-.04),q(0,o,y(0)+H+.14),q(L,o,y(1)+H+.14),45);if(i%4==0)cub(F,-.5,.5,-.48,.48,a[2]-1,a[2]+H+.4,21);if(i==w.length-2)cub(F,L-.5,L+.5,-.48,.48,b[2]-1,b[2]+H+.4,21)}
// the gate: F faces Jesmond Road
{const[cx,cz]=D.cem.gate,d=[-.8575,.515],F=front([cx-d[0]*12,cz-d[1]*12],[cx+d[0]*12,cz+d[1]*12]),c=12,B=gy(cx,cz),st=0,p=(x,o,y)=>v3(F.P(x,o),y);
for(const s of[-1,1]){const x0=s<0?c-11.7:c+4.1,x1=x0+7.6,o0=-6.6,o1=6.6,e=B+5.1,k=B+7,xm=(x0+x1)/2;cub(F,x0,x1,o0,o1,B-1.2,e,st);cub(F,x0-.12,x1+.12,o0-.12,o1+.12,B-1.2,B+.7,46);cub(F,x0-.2,x1+.2,o0-.2,o1+.2,e-.45,e,40);quad4(p(x0-.3,o0-.3,e),p(x0-.3,o1+.3,e),p(xm,o0-.3,k),p(xm,o1+.3,k),7);quad4(p(x1+.3,o1+.3,e),p(x1+.3,o0-.3,e),p(xm,o1+.3,k),p(xm,o0-.3,k),7);for(const o of[o0-.05,o1+.05]){tri(p(x0,o,e),p(x1,o,e),p(xm,o,k-.1),st);for(const[u,z]of[[x0-.3,x1+.3]])for(const m of[0,1]){const a=m?z:u;quad4(p(a,o*1.03,e),p(xm,o*1.03,k),p(a,o*1.03,e+.32),p(xm,o*1.03,k+.32),40)}}
for(const o of[o1]){for(const x of[x0+.5,x0+1.5,x1-1.5,x1-.5])cub(F,x-.3,x+.3,o,o+.16,B+.7,e-.45,40);F.q(xm-1,xm+1,o+.06,B+1,B+3.9,45)}
const G=front(F.P(x1,o0),F.P(x0,o0)),w=x1-x0;for(const x of[.5,w-.5])cub(G,x-.35,x+.35,0,.16,B+.7,e-.45,40);G.q(w/2-.95,w/2+.95,.06,B,B+3.4,45);G.q(w/2-.6,w/2+.6,.1,B,B+2.5,5);
near(()=>{for(let y=B+1.2;y<e-.6;y+=.55)for(const o of[o0-.02,o1+.02])F.q(x0,x1,o,y,y+.05,45)});
// the tower on this side of the arch
const t0=s<0?c-4.1:c+1.9,t1=t0+2.2;cub(F,t0,t1,-1.3,1.3,B-1.2,B+6,st);cub(F,t0+.1,t1-.1,-1.1,1.1,B+6,B+8.7,st);cub(F,t0-.12,t1+.12,-1.42,1.42,B+8.2,B+8.5,40);cub(F,t0,t1,-1.3,1.3,B+8.7,B+9.05,40);for(const o of[-1.14,1.14])F.q(t0+.65,t1-.65,o,B+7,B+7.8,24);for(const o of[-1.34,1.34])F.q(t0+.55,t1-.55,o,B-.1,B+2.3,5)}
const r=1.9,ys=B+2.7,yt=B+5.4,M=10,A=k=>{const t=Math.PI*(1-k/M);return[c+Math.cos(t)*r,ys+Math.sin(t)*r]};for(let k=0;k<M;k++){const u=A(k),v=A(k+1);for(const o of[-1,1]){quad4(p(u[0],o,u[1]),p(v[0],o,v[1]),p(u[0],o,yt),p(v[0],o,yt),st);const g=(q,m)=>[c+(q[0]-c)*m,ys+(q[1]-ys)*m],x=g(u,1.16),y=g(v,1.16);quad4(p(u[0],o*1.04,u[1]),p(v[0],o*1.04,v[1]),p(x[0],o*1.04,x[1]),p(y[0],o*1.04,y[1]),40)}quad4(p(u[0],-1,u[1]),p(v[0],-1,v[1]),p(u[0],1,u[1]),p(v[0],1,v[1]),40)}
cub(F,c-2,c+2,-1.15,1.15,yt,yt+.35,40);cub(F,c-1.95,c+1.95,-1,1,yt+.35,yt+1,st);
// iron gates standing open
for(const s of[-1,1])for(let i=0;i<7;i++){const o=.9+i*.26;cub(F,c+s*1.78-.03,c+s*1.78+.03,o-.03,o+.03,B,B+2.7,24)}for(const s of[-1,1])for(const y of[.35,2.2])cub(F,c+s*1.78-.03,c+s*1.78+.03,.8,2.6,B+y,B+y+.09,24);
// the walls run forward each side to square piers
for(const s of[-1,1]){const x=s<0?c-11.7:c+11.7;cub(F,x-.3,x+.3,6.6,9.6,B-1,B+H,21);cub(F,x-.55,x+.55,9.4,10.5,B-1,B+H+.7,st);cub(F,x-.7,x+.7,9.25,10.65,B+H+.7,B+H+.95,40)}}
// Sandyford Road: two pylons with a door through each, sarcophagus tops, and the little temple-fronted lodge
{const[cx,cz]=D.cem.south,d=[.396,.918],F=front([cx+d[0]*8,cz+d[1]*8],[cx-d[0]*8,cz-d[1]*8]),c=8,B=gy(cx,cz);for(const s of[-1,1]){const x=c+s*3.6;cub(F,x-1.5,x+1.5,-.9,.9,B-1,B+3.7,0);cub(F,x-1.65,x+1.65,-1.05,1.05,B+3.4,B+3.7,40);cub(F,x-1.15,x+1.15,-.75,.75,B+3.7,B+4.6,0);const p=(a,o,y)=>v3(F.P(x+a,o),y);for(const m of[-1,1])quad4(p(-1.3,m*.85,B+4.6),p(1.3,m*.85,B+4.6),p(-1.3,0,B+5.2),p(1.3,0,B+5.2),40);for(const m of[-1.3,1.3])tri(p(m,-.85,B+4.6),p(m,.85,B+4.6),p(m,0,B+5.2),40);for(const o of[-.93,.93])F.q(x-.5,x+.5,o,B,B+2.2,24);for(let i=0;i<6;i++)cub(F,c+s*(1.95-i*.02)-.03,c+s*(1.95-i*.02)+.03,-1-i*.3,-.95-i*.3,B,B+2.4,24)}
const G=front([472.6,-1711.5],[474.6,-1704.5]),L=7.2,y=gy(470,-1708),e=y+4,q=(x,o,h)=>v3(G.P(x,o),h);{const o0=-6,o1=0;cub(G,0,L,o0,o1,y-1,e,0);cub(G,-.2,L+.2,o0-.2,o1+.2,e-.35,e,40);for(const o of[o0,o1])tri(q(0,o,e),q(L,o,e),q(L/2,o,e+1.7),0);quad4(q(-.3,o0-.2,e),q(-.3,o1+.3,e),q(L/2,o0-.2,e+1.8),q(L/2,o1+.3,e+1.8),7);quad4(q(L+.3,o1+.3,e),q(L+.3,o0-.2,e),q(L/2,o1+.3,e+1.8),q(L/2,o0-.2,e+1.8),7);for(const x of[.4,2.3,L-2.3,L-.4])cub(G,x-.28,x+.28,0,.2,y,e-.35,40);G.q(L/2-1,L/2+1,.06,y+1,y+2.9,22)}}
// the stones: slabs, crosses, obelisks, table tombs and a few big pedestals; most only drawn close to
D.cem.s.forEach(([x,z,y,k,h,t],i)=>{const go=()=>{const c=Math.cos(t+.5),s=Math.sin(t+.5),F=front([x-.45*c,z+.45*s],[x+.45*c,z-.45*s]),sl=[21,46,43,45,47,40][(i*7)%6],m=.45;
if(k==0)cub(F,m-.34,m+.34,-.07,.07,y-.2,y+h*.95,sl);else if(k==1){cub(F,m-.3,m+.3,-.2,.2,y-.2,y+.25,sl);cub(F,m-.09,m+.09,-.08,.08,y+.2,y+h*1.45,sl);cub(F,m-.34,m+.34,-.08,.08,y+h*.95,y+h*1.13,sl)}else if(k==2){cub(F,m-.42,m+.42,-.42,.42,y-.2,y+.7,sl);taper(x,z,.3,.12,y+.7,y+1.6+h*1.3,sl,4)}else if(k==3)cub(F,m-.45,m+.45,-1,1,y-.2,y+.6,sl);else{cub(F,m-.7,m+.7,-.7,.7,y-.2,y+.5,sl);cub(F,m-.5,m+.5,-.5,.5,y+.5,y+1.9,sl);cub(F,m-.62,m+.62,-.62,.62,y+1.9,y+2.1,45)}};i%5==0||k==4||k==2?go():near(go)})}
}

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
/*END GATES*/
{// ---------- the Law Courts, 1990: red Dumfriesshire sandstone, giant columns, a wall of dark glass and lead-grey roofs with rows of slots
const R=73,F=front([145.5,-184.2],[205.4,-228.4]),L=F.L,g=Math.max(F.g,gy(175,-200)),cx=L*.47;
const body=Q[257][2],low=Q[256][2];blk(low,g-3,12.4,(a,b,y0,y1)=>{const n=nor(b,a);sheer(a,b,y0,y1,R);const l=Math.hypot(b[0]-a[0],b[1]-a[1]);near(()=>{for(let i=0;i<Math.floor(l/3.4);i++)for(const y of[g+1.6,g+5.4]){const t=(i+.5)/Math.floor(l/3.4),c=[a[0]+(b[0]-a[0])*t+n[0]*.06,a[1]+(b[1]-a[1])*t+n[1]*.06],d=[(b[0]-a[0])/l*.5,(b[1]-a[1])/l*.5];sheer([c[0]-d[0],c[1]-d[1]],[c[0]+d[0],c[1]+d[1]],y,y+1,22)}})},43,.3);
blk(body,11,23,(a,b,y0,y1)=>{const n=nor(b,a);sheer(a,b,y0,y1,R);if(n[1]<.3){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.floor(l/3.2);near(()=>{for(let i=0;i<m;i++)for(const y of[13.2,17,20.4]){const t=(i+.5)/m,c=[a[0]+(b[0]-a[0])*t+n[0]*.06,a[1]+(b[1]-a[1])*t+n[1]*.06],d=[(b[0]-a[0])/l*.55,(b[1]-a[1])/l*.55];sheer([c[0]-d[0],c[1]-d[1]],[c[0]+d[0],c[1]+d[1]],y,y+1.2,22)}})}},5,.3);
const H=12.6;F.box(3,L-3,-6,-2.4,g-3,g+20,24);F.q(3,L-3,-2.3,g+.4,g+H,22);near(()=>{for(let y=2.6;y<H;y+=2.4)F.q(3,L-3,-2.2,g+y,g+y+.14,24);for(let x=4;x<L-3;x+=1.5)F.q(x-.05,x+.05,-2.18,g+.4,g+H,24)});
F.box(0,L,-3,2.2,g-3,g+.9,R,4);F.box(cx-9,cx+9,2.2,5,g-3,g+.3,R,4);for(const[a,b]of[[4.2,cx-7],[cx+7,L-5]]){F.box(a-1.2,b+1.2,-2.4,1.2,g+H,g+H+1.6,R);F.box(a-1.2,b+1.2,-2.4,-.9,g+H+1.6,g+H+4.8,22);const m=3;for(let i=0;i<=m;i++){const x=a+(b-a)*i/m;for(const k of i==0||i==m?[0]:[-.9,.9]){const p=F.P(x+k,.3);taper(p[0],p[1],.62,.56,g-.5,g+H,R,10)}F.box(x-.5,x+.5,-1,-.6,g+H+1.6,g+H+4.8,R);F.box(x-.7,x+.7,-2.3,-1.7,g,g+H,R)}F.box(a-1.2,b+1.2,-2.4,1.2,g+H+4.8,g+H+5.9,R);
// lead slope with groups of four slots
const y0=g+H+5.9,y1=y0+5.4,o0=1,o1=-1.6;quad4(v3(F.P(a-1.2,o0),y0),v3(F.P(b+1.2,o0),y0),v3(F.P(a-1.2,o1),y1),v3(F.P(b+1.2,o1),y1),8);lid([[F.P(a-1.2,o1),F.P(b+1.2,o1),F.P(b+1.2,-9),F.P(a-1.2,-9)]],y1,8);for(const x of[a-1.2,b+1.2])raw([...v3(F.P(x,o0),y0),...v3(F.P(x,o1),y1),...v3(F.P(x,-9),y1),...v3(F.P(x,o0),y0),...v3(F.P(x,-9),y1),...v3(F.P(x,-9),y0)],8);for(let i=0;i<4;i++)for(let k=0;k<4;k++){const x=a+(b-a)*(i+.5)/4+(k-1.5)*1.05,q=(u,d)=>v3(F.P(x+d,o0+(o1-o0)*u+.07),y0+5.4*u+.03);quad4(q(.2,-.36),q(.2,.36),q(.75,-.36),q(.75,.36),22)}}
// the glass entrance bay under a barrel roof
F.box(cx-6.4,cx+6.4,-3,1.8,g-1,g+20.4,24);F.q(cx-6.1,cx+6.1,1.86,g+.4,g+20.2,22);near(()=>{for(let y=1.9;y<20;y+=1.5)F.q(cx-6.1,cx+6.1,1.92,g+y,g+y+.09,43);for(let x=-5.6;x<6;x+=1.12)F.q(cx+x-.04,cx+x+.04,1.92,g+.4,g+20.2,43)});for(const x of[-6.2,-2.1,2.1,6.2]){const p=F.P(cx+x,2.3);taper(p[0],p[1],.6,.56,g-1,g+20.2,R,10)}
const ar=k=>[2.9-9*(1-Math.cos(k/8*1.5708)),g+20.3+5.6*Math.sin(k/8*1.5708)];for(let k=0;k<8;k++){const[a,y]=ar(k),[b,z]=ar(k+1);quad4(v3(F.P(cx-7,a),y),v3(F.P(cx+7,a),y),v3(F.P(cx-7,b),z),v3(F.P(cx+7,b),z),k%2?43:8);for(const s of[-7,7])raw([...v3(F.P(cx+s,a),y),...v3(F.P(cx+s,b),z),...v3(F.P(cx+s,-6),g+20.3)],8)}
for(let k=1;k<9;k++)quad4(v3(F.P(cx-7,-6.1),g+25.9),v3(F.P(cx+7,-6.1),g+25.9),v3(F.P(cx-7,-10),g+25.4),v3(F.P(cx+7,-10),g+25.4),43);
// end towers, one square, one round
F.box(-1,4,-6,1.6,g-3,g+19.4,R,43);F.q(1,2.2,1.66,g+15.4,g+16.6,22);const p=F.P(L-1.8,-1.4);taper(p[0],p[1],3.7,3.7,g-3,g+19.4,R,16);for(const y of[H,H+4.8,19])taper(p[0],p[1],3.85,3.85,g+y,g+y+.4,40,16);
// upper hall
{const r=Q[258][2];blk(r,22.6,28.6,(a,b,y0,y1)=>{sheer(a,b,y0,y0+1.4,43);sheer(a,b,y0+1.4,y0+3,22);sheer(a,b,y0+3,y1,43)},5,.2);const c=mid(r),s=r.map(q=>[c[0]+(q[0]-c[0])*.86,c[1]+(q[1]-c[1])*.7]);r.forEach((q,i)=>{const j=(i+1)%r.length;quad4(v3(q,28.6),v3(r[j],28.6),v3(s[i],31.4),v3(s[j],31.4),65)});lid([s],31.4,43)}
// steps and flagpole
const f0=F.P(cx,5),f1=F.P(cx,8.5);flight(f0,f1,7,6,g+.3,gy(...f1)+.1,{s:R,r:21,side:R,deep:3});const fp=F.P(cx-14,7),fy=gy(...fp);taper(fp[0],fp[1],.09,.05,fy,fy+13,33,6);sheer(fp,[fp[0]+2.4,fp[1]-1.2],fy+11,fy+12.6,31)}
{// ---------- Malmaison: the Co-operative Wholesale Society warehouse, 1900, in white ferro-concrete
const P=[[357.9,-281.9],[382.3,-293.4],[366.4,-326.9],[342,-316.6]];P.forEach((a,i)=>{const b=P[(i+1)%4],F=front(a,b),L=F.L,g=Math.min(gy(...P[0]),gy(...P[1])),H=29.5;F.box(0,L,-9,.3,g-1,g+H,3,43);const c=i%2?5:4;for(let k=0;k<c;k++){const x=L*(k+.5)/c,w=L/c;arch(F,x,g+.8,Math.min(w-1.6,3.4),2.2,.36,40);arch(F,x,g+.9,Math.min(w-2,3),2.1,.42,22);if(i==0&&k%2==0)quad4(v3(F.P(x-1.6,.4),g+4.2),v3(F.P(x+1.6,.4),g+4.2),v3(F.P(x-1.6,2),g+3),v3(F.P(x+1.6,2),g+3),16);for(let r=0;r<6;r++)for(const d of[-1,1])sash(F,x+d*w*.2,g+7+r*3.35,1.3,2,.3,33);if(k)F.box(L*k/c-.35,L*k/c+.35,.3,.65,g+6,g+26.2,33)}
F.box(0,1.6,.3,.7,g-1,g+26.2,33);F.box(L-1.6,L,.3,.7,g-1,g+26.2,33);F.box(-.2,L+.2,.3,1.3,g+26.2,g+27.2,33);F.box(0,L,.3,.7,g+5.6,g+6.1,40);F.box(-.1,L+.1,0,.8,g+H-.4,g+H+.1,40);if(i==0){arch(F,L/2,g+H,9,.2,.72,33);const S_=11;for(let k=0;k<8;k++){const p=t=>[L/2+Math.cos(t)*4.7,g+H+.2+Math.sin(t)*4.7],u=p(k*.3927),v=p((k+1)*.3927);quad4(v3(F.P(u[0],1),u[1]),v3(F.P(u[0],-1),u[1]),v3(F.P(v[0],1),v[1]),v3(F.P(v[0],-1),v[1]),40)}words(F.at(.76),L/2-width('MALMAISON',.95)/2,g+H+1,.95,24,'MALMAISON');}});lid([P],P.reduce((m,p)=>Math.max(m,gy(...p)),0)+29.4,43);}
{// ---------- the new Quayside of the 1990s: buff stone round big windows, under roofs that sail out past the walls
const over=(r,y,s=65,k=1.4)=>{const c=mid(r),e=r.map(p=>{const l=Math.hypot(p[0]-c[0],p[1]-c[1]);return[c[0]+(p[0]-c[0])*(1+k/l),c[1]+(p[1]-c[1])*(1+k/l)]});lid([e],y+.55,s);lid([e],y,43);cw(e).forEach((a,i,A)=>sheer(a,A[(i+1)%A.length],y,y+.55,24))};
const buff=(id,top,roof=1)=>{const[lo,,r]=Q[id],g=mid(r),y0=gy(...g);blk(r,lo-1,top,(a,b,u,v)=>{sheer(a,b,u,v,66);const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=nor(b,a),c=Math.floor(L/3.6),p=(t,d)=>[a[0]+(b[0]-a[0])*t/L+n[0]*d,a[1]+(b[1]-a[1])*t/L+n[1]*d],st=Math.max(2,Math.round((top-y0-1)/3.8)),fl=(top-y0-1)/st;sheer(p(.1,.12),p(L-.1,.12),y0+4.1,y0+4.6,40);for(let i=0;i<c;i++){const x=L*(i+.5)/c,w=L/c;sheer(p(x-w*.24,.06),p(x+w*.24,.06),y0+1,y0+3,22);sheer(p(x-w*.36,.05),p(x+w*.36,.05),y0+5.2,top-fl-.5,23);near(()=>{for(let k=1;k<st-1;k++)sheer(p(x-w*.36,.1),p(x+w*.36,.1),y0+4.9+k*fl,y0+5.2+k*fl,24);sheer(p(x-.06,.1),p(x+.06,.1),y0+5.2,top-fl-.5,24)});sheer(p(x-w*.42,.06),p(x+w*.42,.06),top-fl+.4,top-.7,22)}},5,.4);if(roof)over(r,top,65)};
buff('751',23.6);buff('1154',21.6);buff('1335',17);{const r=Q['1336'][2];blk(r,16.6,27.6,(a,b,u,v)=>{sheer(a,b,u,v,66);const n=nor(b,a);seam([a[0]+n[0]*.14,a[1]+n[1]*.14],[b[0]+n[0]*.14,b[1]+n[1]*.14],u+.8,v-.9,48,2.6,3.4)},5,.3);over(r,27.6,65,1.2)}{const r=Q['1155'][2];blk(r,21.9,25,(a,b,u,v)=>seam(a,b,u,v,48,2.4,3),5,.2);over(r,25,65,1)}
for(const[i,y]of[[1374,26.6],[1385,24.9],[1534,10.2],[851,18.1]]){const r=[],q=D.b[i][4];for(let k=0;k<q.length;k+=2)r.push([q[k],q[k+1]]);over(r,y,i==1534?5:65,i==1534?1.8:1.3)}}
{// ---------- along the water: railings, lamps, trees, moored boats and the sculptures
const E=[[-120,-14],[-105.6,-21.5],[-72,-34],[-39.7,-46],[-1.4,-64.4],[27.8,-79.8],[60,-96.6],[105,-117.5],[145,-136.8],[174.4,-156.4],[222,-178.5],[269.6,-199.8],[320,-223.5]],E2=[[392,-256],[440,-277],[470.7,-290.5],[510,-303.5],[556.5,-317.6],[596,-329.5],[636,-340.6],[685,-351],[731,-356],[808,-360.5],[900,-359]];
const inland=(p,n)=>{let d=14;for(;d>-16;d-=.6)if(gy(p[0]+n[0]*d,p[1]+n[1]*d)<-.6)break;return d};let tot=0;for(const L of[E,E2]){const P=[];for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.ceil(l/9),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];for(let j=0;j<k;j++){const m=lerp(a,b,j/k),d=inland(m,n)+2.4;P.push([m[0]+n[0]*d,m[1]+n[1]*d,n])}}
for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1];if(Math.hypot(a[0]-b[0],a[1]-b[1])>14)continue;const y=gy(a[0],a[1]),Y=gy(b[0],b[1]);const l=Math.hypot(a[0]-b[0],a[1]-b[1]);tot+=l;const K=new Kit,n=a[2];K.beam(V(a[0],y-.5,a[1]),V(a[0],y+2,a[1]),.34,.34);for(const f of[.33,.67]){const m=lerp(a,b,f),h=y+(Y-y)*f;K.beam(V(m[0],h-.5,m[1]),V(m[0],h+1.8,m[1]),.16,.16)}for(const h of[.7,1.25,1.8])K.beam(V(a[0],y+h,a[1]),V(b[0],Y+h,b[1]),.09,.09);if(i%3==1){const p=[a[0]+n[0]*1.5,a[1]+n[1]*1.5],h=y;K.beam(V(p[0],h,p[1]),V(p[0],h+6,p[1]),.15,.15);taper(p[0],p[1],.2,.75,h+6,h+6.5,24,8);taper(p[0],p[1],.35,.35,h+5.5,h+6,32,6)}for(const q of K.g)put(q,24);if(L===E2&&i<30||a[0]>58&&a[0]<140){if(i%(L===E2?1:2)==0){const q=[a[0]+n[0]*(L===E2?9:4.5),a[1]+n[1]*(L===E2?9:4.5)];D.trees.push(q[0],q[1],gy(...q),L===E2?8:5.5)}}}}
// boats at the visitor moorings
[[66,-91.5],[79,-97.6],[92,-103.6],[108,-111],[121,-117]].forEach(([x,z],i)=>{const n=[.44,.9],u=[.9,-.44],o=[x+n[0]*1.5,z+n[1]*1.5],y=0,l=4+hash(i,3)*1.6,w=1.35,P=(a,b)=>[o[0]+u[0]*a+n[0]*b,o[1]+u[1]*a+n[1]*b],R=[P(-l,-w),P(l*.45,-w),P(l,0),P(l*.45,w),P(-l,w)],B=[P(-l+.2,-w*.7),P(l*.4,-w*.7),P(l*.8,0),P(l*.4,w*.7),P(-l+.2,w*.7)];R.forEach((p,k)=>{const j=(k+1)%5;quad4(v3(B[k],y-.4),v3(B[j],y-.4),v3(R[k],y+1.1),v3(R[j],y+1.1),i==2?61:33)});lid([R],y+1.1,39);const C=[P(-l*.5,-w*.65),P(l*.25,-w*.65),P(l*.25,w*.65),P(-l*.5,w*.65)];C.forEach((p,k)=>{sheer(p,C[(k+1)%4],y+1.1,y+1.6,33);sheer(p,C[(k+1)%4],y+1.6,y+2.3,22)});lid([C],y+2.3,33)});
// the Wesley obelisk, the River God and the Blacksmiths' Needle
{const p=[226.8,-198.2],h=gy(...p);box6(p[0],h,p[1],2.6,1.6,2.6,21);taper(p[0],p[1],.8,.35,h+1.6,h+7,21,4);taper(p[0],p[1],.35,.03,h+7,h+7.7,21,4)}{const p=[347,-258.8],h=gy(...p);taper(p[0],p[1],.35,.25,h,h+6,24,8);box6(p[0],h+6,p[1],1.1,1.3,.8,24);taper(p[0],p[1],.35,.3,h+7.3,h+8,24,6)}{const p=[535,-329.5],h=gy(...p);taper(p[0],p[1],2.2,2.2,h,h+.5,21,12);for(let k=0;k<6;k++)taper(p[0],p[1],1.5-k*.22,1.3-k*.22,h+.5+k*1.35,h+1.8+k*1.35,k%2?14:46,6);taper(p[0],p[1],.2,.02,h+8.6,h+9.8,24,6)}}
{// ---------- Leazes Terrace, 1829-34: honey stone outside, brick to the yard, one long cornice and iron balconies
const hull=[[-1009.6,-1016.3],[-980.5,-1062.1],[-957,-1025.6],[-899,-945],[-875.9,-913.4],[-920.5,-884.7]],ins=(p)=>{let c=0;for(let i=0,j=hull.length-1;i<hull.length;j=i++){const a=hull[i],b=hull[j];if(a[1]>p[1]!=b[1]>p[1]&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c^=1}return c},T_=73.2;
for(const id of['201','1013'])blk(Q[id][2],56,T_,(a,b,y0,y1)=>{const n=nor(b,a),L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=lerp(a,b,.5),g=(gy(a[0]+n[0]*2,a[1]+n[1]*2)+gy(b[0]+n[0]*2,b[1]+n[1]*2))/2,yard=ins([m[0]+n[0]*4,m[1]+n[1]*4]);wallq(a,b,y0,y1,yard?45:0,hash(a[0],b[1])+10,g);if(yard||L<5)return;const p=(t,d)=>[a[0]+(b[0]-a[0])*t/L+n[0]*d,a[1]+(b[1]-a[1])*t/L+n[1]*d];
const strip=(d,u,v,s)=>{sheer(p(-.2,d),p(L+.2,d),u,v,s);quad4(v3(p(-.2,d),v),v3(p(L+.2,d),v),v3(p(-.2,-.1),v),v3(p(L+.2,-.1),v),s)};strip(.95,y1-1.5,y1-1.05,40);strip(.5,y1-2.1,y1-1.5,41);strip(.3,g+4,g+4.35,40);strip(.3,y1-1.05,y1+.1,0);strip(.2,g-1,g+.7,21);
if(L>20){near(()=>{const e=6,y=g+4.35;raw([...v3(p(e,.95),y),...v3(p(L-e,.95),y),...v3(p(e,.95),y+1),...v3(p(e,.95),y+1),...v3(p(L-e,.95),y),...v3(p(L-e,.95),y+1)],69,[0,0,L-2*e,0,0,1,0,1,L-2*e,0,L-2*e,1],[0,1]);quad4(v3(p(e,0),y),v3(p(L-e,0),y),v3(p(e,.95),y),v3(p(L-e,.95),y),43)});for(const s of[0,L-13]){const c=5;for(let i=0;i<c;i++){const t=s+13*i/(c-1);sheer(p(Math.max(0,t-.4),.35),p(Math.min(L,t+.4),.35),g+4.35,y1-2.1,41);for(const k of[-.4,.4])sheer(p(t+k,0),p(t+k,.35),g+4.35,y1-2.1,41)}}}},5,.2);
const roof=(a,b,w,e0=1,e1=1)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[-d[1],d[0]],h=w/2,P=(x,o,y)=>[a[0]+d[0]*x+n[0]*o,y,a[1]+d[1]*x+n[1]*o],y=T_-.1,r=T_+3.6,x0=e0?h:0,x1=l-(e1?h:0);for(const s of[-h,h])quad4(P(0,s,y),P(l,s,y),P(x0,0,r),P(x1,0,r),7);for(const[x,u]of[[0,x0],[l,x1]])raw([...P(x,-h,y),...P(x,h,y),...P(u,0,r)],7);for(let x=x0+2;x<x1;x+=11)for(const s of[0]){const p=P(x,s,r);box6(p[0],r-1,p[2],1.3,2.8,2,21);for(const k of[-.5,.5])taper(p[0],p[2]+k,.22,.2,r+1.8,r+2.5,58,6)}};
roof([-1003.8,-1018.4],[-915.5,-889.2],12.2);roof([-1003.8,-1014.8],[-975.8,-1058],11.4);roof([-985.4,-1058],[-963.2,-1023.6],11.4,1,0);roof([-923.6,-890.6],[-880.6,-917.8],11.4);roof([-881.6,-910.8],[-902.2,-939],11,1,0);roof([-959.4,-1021.4],[-903,-943],10.4,0,0)}
}
/*END QUAY*/
/*STREET*/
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
{// ---------- HMS Calliope and St George's: the map hatches military land, so the tracer missed both ----------
const wins=(F,x0,x1,o,ys,w,h,p,fr=33)=>{const c=Math.max(1,Math.round((x1-x0)/p));for(const y of ys)for(let i=0;i<c;i++)sash(F,x0+(x1-x0)*(i+.5)/c,F.g+y,w,h,o,fr)};
const line=(P,Y,h,s)=>{const K=new Kit;for(let i=0;i<P.length-1;i++){const[a,b]=[P[i],P[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/2.4);for(const y of[h*.5,h])K.beam(V(a[0],Y+y,a[1]),V(b[0],Y+y,b[1]),.09,.09);for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,z=a[1]+(b[1]-a[1])*k/n;K.beam(V(x,Y-.2,z),V(x,Y+h,z),.1,.1)}}for(const g of K.g)put(g,s)};
const bk=(F,x0,x1,o,y0,y1,s)=>{const B=front(F.P(x1,o),F.P(x0,o));B.q(0,B.L,0,y0,y1,s)};
{// the long training shed on the river: dark walls, glazed bays, pale ribbed roof
const F=front([331,-91.2],[236.5,-53.5]),L=F.L,g=F.g=2.6,D_=17,e=6.6,r=9.9;F.box(0,L,-D_,0,g-3,g+e,5);bk(F,0,L,-D_,g-3,g+e,5);
for(const[a,b]of[[.4,-D_/2],[-D_-.4,-D_/2]])quad4(v3(F.P(-.1,a),g+e-.1),v3(F.P(L+.4,a),g+e-.1),v3(F.P(-.1,b),g+r),v3(F.P(L+.4,b),g+r),8);
for(const x of[0,L])raw([...v3(F.P(x,0),g+e),...v3(F.P(x,-D_),g+e),...v3(F.P(x,-D_/2),g+r)],5);
F.box(-.1,L+.4,.1,.5,g+e-.45,g+e,33);const m=17;for(let i=0;i<m;i++){const a=L*i/m,w=L/m;F.box(a-.12,a+.12,0,.45,g-.5,g+e-.4,33);if(i%4==1){F.q(a+.5,a+w-.5,.08,g+1.5,g+5.7,33);near(()=>{for(let y=1.8;y<5.6;y+=.5)F.q(a+.5,a+w-.5,.12,g+y,g+y+.18,43)})}else if(i==6)F.q(a+.6,a+w-.6,.08,g,g+5.2,23);else{F.q(a+.6,a+w-.6,.06,g+1.1,g+3,22);F.q(a+.6,a+w-.6,.06,g+3.9,g+5.7,22);near(()=>{for(const t of[.33,.66])F.q(a+w*t-.06,a+w*t+.06,.1,g+1.1,g+5.7,33)})}}
// the landward side
const B=front([244,-37.6],[337,-74.8]);B.g=2.6;wins(B,3,B.L-3,.5,[3.4],2,1.6,5.4);
// boat store at the upstream end
const A=front([239.5,-46],[222.5,-38.8]);A.g=2.6;A.box(0,A.L,-9.5,0,-.5,7.2,5,8);bk(A,0,A.L,-9.5,-.5,7.2,5);A.box(-.1,A.L+.1,-9.6,.15,6.9,7.4,33,8);bk(A,-.1,A.L+.1,-9.6,6.9,7.4,33);for(const x of[4.6,13])A.q(x-3,x+3,.08,2.6,6.2,33)}
{// the headquarters block: three storeys round a small court open to the river
const F=front([363,-104],[331,-91.2]),g=F.g=2.6,h=10.8,B=[[27.6,34.8,-22,1],[9.3,34.8,-19,-12],[9.3,17.5,-19,-7.5]];
for(const[a,b,c,d]of B){F.box(a,b,c,d,g-3,g+h,5);bk(F,a,b,c,g-3,g+h,5);bk(F,a-.45,b+.45,c-.45,g+h,g+h+.55,33);F.box(a-.45,b+.45,c-.45,d+.45,g+h,g+h+.55,33,43)}
const Y=[1.3,4.7,8];wins(F,27.8,30.6,1.02,Y,1.6,1.7,3);F.q(31,34.4,1.1,g+.2,g+h-.3,23);near(()=>{for(let y=1.4;y<h-.4;y+=1.35)F.q(31,34.4,1.15,g+y,g+y+.1,33);for(const x of[32.1,33.3])F.q(x-.05,x+.05,1.15,g+.2,g+h-.3,33)});
wins(F,17.8,27.4,-11.96,Y,1.6,1.7,3);wins(F,9.6,17.2,-7.46,Y,1.6,1.7,2.6);
const side=(x,o0,o1,s,w=1.6)=>{const W=s<0?front(F.P(x,o0),F.P(x,o1)):front(F.P(x,o1),F.P(x,o0));W.g=g;wins(W,.4,W.L-.4,.04,Y,w,1.7,3.1);return W};side(9.3,-19,-7.5,-1);side(27.6,-11.5,1,-1);
const R=front(F.P(34.8,-22),F.P(9.3,-19));R.g=Math.max(g,gy(...R.P(R.L/2,3)));wins(front(F.P(34.8,-22),F.P(27.6,-22)),.4,6.8,.04,[4.7,8].map(y=>y+2.6-gy(...F.P(31,-24))),1.6,1.7,3);
// name on the court wall, ensign and rail along the quay
near(()=>words(F.at(-11.85),17.9,g+9.88,.8,33,'HMS CALLIOPE'));
const m=F.P(5,1);box6(m[0],g-.3,m[1],.16,11.5,.16,33);const q=(a,b,y,Y_,o,s)=>{const f=front(m,[m[0]-9,m[1]+3.6]);for(const k of[-1,1])f.q(a,b,o*k,g+y,g+Y_,s)};q(.15,3.6,9,11,.02,44);q(.15,3.6,9.85,10.15,.04,31);q(1.7,2.05,9,11,.04,31);q(.15,1.7,10.15,11,.03,61);
line([[383,-114.2],[338,-97],[236,-56.8]],2.55,1.15,33)}
{// St George's Army Reserve Centre: green metal roof round a court, and a long row of garages
const Q=[[62.8,-1352.4],[96,-1368.8],[82.8,-1395.8],[49.4,-1379.7]],T_=Math.max(...Q.map(p=>gy(...p))),h=6.4;
for(let i=0;i<4;i++){const F=front(Q[i],Q[(i+1)%4]);F.g=T_;wins(F,1,F.L-1,.05,[1,4],1.5,1.5,3.4)}
const F=front(Q[0],Q[1]),D_=29.9,g=T_;F.box(0,F.L,-D_,0,g-3,g+h,42);bk(F,0,F.L,-D_,g-3,g+h,42);bk(F,-1,F.L+1,-D_-1,g+h-.1,g+h+.35,38);F.box(-1,F.L+1,-D_-1,1,g+h-.1,g+h+.35,38);hat(F,-1,F.L+1,-D_-1,1,g+h+.35,8,2.8,38);F.q(17,20,.09,g,g+3,24);F.box(16,21,0,1.8,g+3,g+3.3,33);
F.box(13,24,-20,-10,g+h+3.1,g+h+3.5,38,43);
const gar=(a,b,d,h,x0,x1,p)=>{const F=front(a,b),y=F.g;F.box(x0,x1,-d,0,y-2,y+h,42,8);bk(F,x0,x1,-d,y-5,y+h,42);bk(F,x0-.1,x1+.1,-d-.1,y+h,y+h+.35,33);F.box(x0-.1,x1+.1,-d-.1,.2,y+h,y+h+.35,33,8);const n=Math.round((x1-x0)/p);for(let i=0;i<n;i++){const u=x0+(x1-x0)*i/n;F.q(u+.45,u+(x1-x0)/n-.45,.06,y,y+3.1,16)}};
gar([108.7,-1294.9],[78.5,-1355.5],17,4.3,0,53,4.4);gar([108.7,-1294.9],[78.5,-1355.5],10.3,4.1,53,67.6,4.8);gar([112.3,-1278.5],[106.8,-1289.5],10,3.6,0,12.2,4);gar([114.3,-1262.6],[108.4,-1276.3],6,3.4,0,14.8,5)}
}
{// ---------- the rest of the Calliope compound: helipad, pontoon and patrol boats, stores ----------
const y=2.62,bk=(F,x0,x1,o,y0,y1,s)=>{const B=front(F.P(x1,o),F.P(x0,o));B.q(0,B.L,0,y0,y1,s)},shed=(a,b,d,h,s,t=8)=>{const F=front(a,b);F.box(0,F.L,-d,0,1.5,2.4+h,s,t);bk(F,0,F.L,-d,1.5,2.4+h,s);near(()=>{F.q(F.L*.3,F.L*.3+2,.06,2.5,4.9,24)});return F};
shed([195.5,-37.5],[190.5,-37],14,3.4,43);shed([200,-34],[197.6,-33.5],9,3,8);shed([207,-42.5],[202.5,-42],7.5,3,43);shed([126,7],[117.5,11.5],4.5,10.4,8);
{const c=[171,-19.5],P=(r,t)=>[c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r],Y=p=>Math.max(2.5,gy(p[0],p[1]))+.22;for(let i=0;i<32;i++){const a=i*Math.PI/16,b=(i+1)*Math.PI/16,q=[P(7.6,a),P(8.3,a),P(7.6,b),P(8.3,b)].map(p=>v3(p,Y(p)));quad4(...q,33)}
const R=(u,v,U,W)=>{const g=(a,b)=>{const p=[c[0]+a*.91+b*.41,c[1]-a*.41+b*.91];return v3(p,Y(p))};quad4(g(u,v),g(U,v),g(u,W),g(U,W),33)};R(-2.2,-3,-1.4,3);R(1.4,-3,2.2,3);R(-1.4,-.4,1.4,.4)}
{const F=front([163,-41],[116.5,-18]);F.box(0,F.L,-6,0,-.6,.7,43,13);bk(F,0,F.L,-6,-.6,.7,43);const K=new Kit;K.beam(V(153,2.6,-24),V(151,.8,-31),1.5,.16);for(const g of K.g)put(g,59);
// two grey patrol boats alongside, bow to the sea
for(const t of[2,25]){const o=.9,w=4.4,L=20,g=(x,z_)=>F.P(t+L-x,o+z_),D0=0,Dk=2;const S=[[0,0],[14,0],[20,w/2],[14,w],[0,w]].map(p=>g(...p)),B=[[.3,.5],[13,.6],[17.6,w/2],[13,w-.6],[.3,w-.5]].map(p=>g(...p));for(let i=0;i<5;i++){const j=(i+1)%5;quad4(v3(B[i],-.3),v3(B[j],-.3),v3(S[i],Dk+(i==2?.7:0)),v3(S[j],Dk+(j==2?.7:0)),i==4?43:8)}lid([S],Dk,43);
F.box(t+7.5,t+15,o+.8,o+w-.8,Dk,Dk+2.1,33,8);F.box(t+9,t+12.5,o+1.1,o+w-1.1,Dk+2.1,Dk+3.9,33,8);near(()=>{F.q(t+9.2,t+12.3,o+w-1.05,Dk+2.7,Dk+3.5,22);F.q(t+8,t+14.5,o+w-.75,Dk+.8,Dk+1.4,22)});const m=F.P(t+12,o+w/2);box6(m[0],Dk+3.9,m[1],.18,3.4,.18,24)}}
}
{// ---------- By the River Brew Co: pub and terrace towards the Swing Bridge, market hall on the far side of the Tyne Bridge ----------
const bk=(F,x0,x1,o,y0,y1,s)=>{const B=front(F.P(x1,o),F.P(x0,o));B.q(0,B.L,0,y0,y1,s)},H=2.6,Y0=2.45;
const fine=near;
// a young birch: thin pale stem, a wisp of leaves
const birch=(x,z,y,h)=>{taper(x,z,.07,.04,y,y+h,33,5);for(let i=0;i<4;i++){const a=hash(x+i,z)*6.3,r=.35+.12*i%.4;taper(x+Math.cos(a)*r*.6,z+Math.sin(a)*r*.6,.12,.5,y+h*(.4+i*.14),y+h*(.5+i*.14),19,6);taper(x+Math.cos(a)*r*.6,z+Math.sin(a)*r*.6,.5,.08,y+h*(.5+i*.14),y+h*(.62+i*.14),19,6)}};
// one container lying along a front: corrugated steel, corner posts, or a glazed side
const can=(F,x,o,y,L,s,gl)=>{F.box(x,x+L,o-2.44,o,y,y+H-.05,s);bk(F,x,x+L,o-2.44,y,y+H-.05,s);const d=s==75?24:75;fine(()=>{if(!gl)for(let u=.5;u<L-.3;u+=.55)F.q(x+u,x+u+.08,o+.03,y+.16,y+2.38,d);for(const u of[0,L-.18])F.q(x+u,x+u+.18,o+.06,y,y+H-.05,d)});if(gl){F.q(x+.25,x+L-.25,o+.04,y+.55,y+2.25,22);fine(()=>{const n=Math.round(L/1.5);for(let k=0;k<=n;k++)F.q(x+.22+(L-.5)*k/n,x+.3+(L-.5)*k/n,o+.09,y+.55,y+2.25,s);F.q(x+.25,x+L-.25,o+.09,y+1.55,y+1.63,s)})}};
// F runs upriver from the Tyne Bridge to the Swing Bridge along the edge of the quay
const F=front([24,58],[-50,108]),y=F.g=Y0,at=(x,o,h=0)=>{const p=F.P(x,o);return V(p[0],y+h,p[1])};
{// the pub and restaurant: two storeys of rust-red containers, windows to the river, open glass at the terrace end
const a=6.4,b=38.6,o=-8.7,w=(b-a)/3;for(let i=0;i<3;i++){can(F,a+i*w,o,y,w,74,1);can(F,a+i*w,o,y+H,w,74,i==2)}
F.box(a,b,-17.7,o-2.4,y-.5,y+2*H-.05,75);bk(F,a,b,-17.7,y-.5,y+2*H-.05,75);F.box(a-.1,b+.1,-17.8,o+.1,y+2*H-.05,y+2*H+.25,33,8);bk(F,a-.1,b+.1,-17.8,y+2*H-.05,y+2*H+.25,33);
// the end that looks at the Swing Bridge
const E=front(F.P(b,o),F.P(b,-17.7));E.g=y;for(const l of[0,1]){E.q(0,9,.02,y+l*H,y+l*H+2.55,74);E.q(.2,2.4,.06,y+l*H+.4,y+l*H+2.3,22)}E.q(5.4,8.4,.06,y,y+2.2,22);E.q(3,4.4,.06,y,y+2.2,24);
fine(()=>{for(let u=2.7;u<9;u+=.55)E.q(u,u+.08,.05,y+H+.15,y+2*H-.2,75);for(const l of[0,1])for(const h of[1,1.65])E.q(.2,2.4,.1,y+l*H+h,y+l*H+h+.07,74);for(const u of[0,1.3,2.4,4.7,8.8])E.q(u,u+.14,.1,y,y+2*H-.05,75);E.q(3.2,8.2,.1,y+2.3,y+2.36,33);words(F.at(o+.14),a+1.4,y+H+.75,1.05,33,'TRAKOL')});
// the big letters stood up on the roof, and the vents
const S=front(F.P(b-1,-11),F.P(b-6.5,-11)),R=(t,h,z)=>fine(()=>words(F.at(-11.4),b-6.2,y+h,z,33,t));R('BY THE',8.2,.8);R('RIVER',7.2,.8);R('BREW CO',6.2,.8);const K=new Kit;for(const u of[-6.4,-1.4])K.beam(at(b+u,-11.5,5.4),at(b+u,-11.5,9.2),.1,.1);K.beam(at(b-6.4,-11.5,9.1),at(b-1.4,-11.5,9.1),.1,.1);for(const g of K.g)put(g,59);for(let i=0;i<5;i++){const p=F.P(a+3+i*4.6,-13);taper(p[0],p[1],.35,.35,y+5.4,y+6,8,8);taper(p[0],p[1],.55,.1,y+6,y+6.35,8,8)}
// stores along the back
for(let i=0;i<2;i++)can(F,a+i*9.5,-18.6,y+.4,9.3,74);
// the bar in front of it, serving the terrace
const B=front(F.P(b+4.6,-6.4),F.P(b+4.6,-13.6));B.g=y;can(B,0,0,y,B.L,74);B.q(1.2,6,.09,y+1,y+2.2,22);B.box(1.2,6,.1,.9,y+2.25,y+2.33,32);B.box(1.2,6,0,.35,y+.9,y+1,33)}
{// the terrace: a timber deck, three long rows of trestle tables, tubs with young birches, lamps on wires
const y=Y0+.42,at=(x,o,h=0)=>{const p=F.P(x,o);return V(p[0],y+h,p[1])},d=[45.5,86.5];for(const e of[45.5,86.5]){const A=F.P(e,-.4),B=F.P(e,-15);sheer(A,B,y-1.2,y+.14,20)}sheer(F.P(45.5,-15),F.P(86.5,-15),y-1.2,y+.14,20);quad4(...[[d[0],-15],[d[0],-.4],[d[1],-15],[d[1],-.4]].map(([x,o])=>{const p=F.P(x,o);return[p[0],y+.14,p[1]]}),20);
const T_=new Kit,L_=new Kit,G_=new Kit;fine(()=>{for(let o=-14.4;o<-.6;o+=.9)F.box(d[0],d[1],o,o+.05,y+.14,y+.17,24)});
for(const[o,w]of[[-2.9,2.2],[-7.4,4.4],[-12.6,2.2]])for(let x=d[0]+1.6;x<d[1]-1;x+=2.05){if(o==-7.4&&hash(x,3)<.06)continue;const Q=(u0,u1,o0,o1,h,s)=>F.box(u0,u1,o0,o1,y+h-.07,y+h,s);Q(x-.36,x+.36,o-w/2,o+w/2,.95,58);Q(x-.78,x-.52,o-w/2,o+w/2,.6,58);Q(x+.52,x+.78,o-w/2,o+w/2,.6,58);fine(()=>{for(const e of[-1,1])T_.beam(at(x,o+e*(w/2-.35),.14),at(x,o+e*(w/2-.35),.9),.9,.08)})}
const tub=(x,o,h)=>{const p=F.P(x,o);taper(p[0],p[1],.5,.78,y+.1,y+1,58,10);taper(p[0],p[1],.86,.86,y+1,y+1.25,58,10);birch(p[0],p[1],y+1.1,h)};for(let k=0;k<5;k++){tub(d[0]+3+k*8.6,-1.1,3.2+k%2*.7);tub(d[0]+5+k*8.4,-14.4,3+k%3*.6)}
const lamp=(A,B)=>{const q=t=>A.clone().lerp(B,t).add(V(0,-Math.sin(Math.PI*t)*1.1,0));for(let k=0;k<8;k++)G_.beam(q(k/8),q((k+1)/8),.05,.05);for(let k=1;k<9;k++){const p=q(k/9);L_.beam(p,p.clone().add(V(0,-.26,0)),.22,.22)}};
for(let k=0;k<5;k++){const x=d[0]+1+k*9.8;for(const o of[-1.3,-14.6])G_.beam(at(x,o,0),at(x,o,4.4),.12,.12);lamp(at(x,-1.3,4.3),at(x,-14.6,4.3));if(k<4)for(const o of[-1.3,-14.6])lamp(at(x,o,4.3),at(x+9.8,o,4.3))}
F.box(d[0],d[1],-.42,-.34,y-.6,y+1,39,39);bk(F,d[0],d[1],-.42,y-.6,y+1,39);
fine(()=>{for(const g of T_.g)put(g,16);for(const g of L_.g)put(g,32)});for(const g of G_.g)put(g,24);
for(const[x,o,n]of[[50,-5,4],[58,-10,5],[66,-5,5],[74,-10,4],[81,-5,3]]){const p=F.P(x,o);crowd(p[0],p[1],3.2,n,y+.15)}
for(let k=0;k<7;k++){const a=46+k*5.6,b=a+5.6,g=(x,o)=>F.P(x,o);drape(g(a,-15.4),g(b,-15.4),g(b,-21),g(a,-21),12,.16)}
for(const[x,z,h]of[[2,103,8],[9,99,9],[16,95,7.5],[-5,108,7],[-12,113,8],[6,110,7],[-20,117,6]])D.trees.push(x,z,gy(x,z),h);
// posts and chain along the open quay beside the pub
const P_=new Kit;for(let x=0;x<=44;x+=3.4)P_.beam(at(x,-.6,-.3),at(x,-.6,1.15),.2,.2);for(const h of[.5,.95])P_.beam(at(0,-.6,h),at(44.2,-.6,h),.06,.06);for(const g of P_.g)put(g,24);const p=F.P(24,-4.5);crowd(p[0],p[1],3,4,y)}
{// the market hall: dark containers two high under one long roof carried on posts
const M=front([74.5,25],[41.5,45.5]),L=M.L,g=M.g=Y0,D_=15.5,e=6.4,r=8.7;
for(const[u,v]of[[.7,-D_/2],[-D_-.7,-D_/2]]){quad4(v3(M.P(-.8,u),g+e-.15),v3(M.P(31.5,u),g+e-.15),v3(M.P(-.8,v),g+r),v3(M.P(31.5,v),g+r),5);for(let i=0;i<6;i++){const x=2.6+i*5,c=.06,w_=t=>u+(v-u)*t,h=t=>g+e-.15+(r-e+.15)*t+c;quad4(v3(M.P(x,w_(.12)),h(.12)),v3(M.P(x+.8,w_(.12)),h(.12)),v3(M.P(x,w_(.92)),h(.92)),v3(M.P(x+.8,w_(.92)),h(.92)),8)}}
for(const x of[-.6,31.3])raw([...v3(M.P(x,.5),g+e-.1),...v3(M.P(x,-D_-.5),g+e-.1),...v3(M.P(x,-D_/2),g+r-.05)],24);
const K=new Kit;for(const x of[.2,7,13.6,22,31])for(const o of[-.2,-D_+.2])K.beam(V(M.P(x,o)[0],g,M.P(x,o)[1]),V(M.P(x,o)[0],g+e,M.P(x,o)[1]),.22,.22);for(const g_ of K.g)put(g_,24);
for(const l of[0,1]){can(M,.3,0,g+l*H,6.4,75);can(M,13.8,0,g+l*H,12.1,75);can(M,26,0,g+l*H,L-26.1,75)}
const B=front(M.P(L,-D_),M.P(0,-D_));B.g=g;for(const l of[0,1])for(let i=0;i<3;i++)can(B,i*L/3+.05,.1,g+l*H,L/3-.1,75);
// stalls inside, seen through the gap, under big letters
M.box(6.8,13.6,-9,-8.6,g,g+5,24);const N='HWKRMRKT';fine(()=>words(M.at(-8.5),7.1,g+2.9,1,33,N));for(let i=0;i<2;i++){M.box(7+i*3.3,10+i*3.3,-8.5,-7.4,g,g+1.1,[62,32][i]);M.box(7+i*3.3,10+i*3.3,-8.5,-6.9,g+2.5,g+2.6,[33,61][i])}
const c=M.P(10.2,-3);crowd(c[0],c[1],2.6,4,g);
// the end wall by the bridge, with its big blue disc
const E=front(M.P(L,0),M.P(L,-D_));E.g=g;for(const l of[0,1])can(E,0,.12,g+l*H,E.L,75);const Q=t=>v3(E.P(4+Math.cos(t)*2.05,.22),g+2.8+Math.sin(t)*2.05);for(let i=0;i<20;i++){const t=i*Math.PI/10,u=t+Math.PI/10;raw([...v3(E.P(4,.22),g+2.8),...Q(t),...Q(u)],60)}
// far end, the yard: loose containers, tubs and the quay posts
const A=front([102.5,14.5],[98.5,6.5]);can(A,0,0,Y0,8.8,74);const C_=front([112,20],[104,24.6]);can(C_,0,0,Y0+.1,9.2,75);can(C_,0,-2.8,Y0+.1,9.2,74);
for(const[x,z]of[[77.5,21.8],[86,17],[92,14]]){taper(x,z,.45,.7,Y0,Y0+1.1,58,9);birch(x,z,Y0+1,3.4)}crowd(86,25,5,4,Y0);
const P_=new Kit,W=[[36.5,46],[73,23],[95,7.6],[109,-1]];for(let i=0;i<3;i++){const[a,b]=[W[i],W[i+1]],n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/3.4),q=(t,h)=>V(a[0]+(b[0]-a[0])*t,h,a[1]+(b[1]-a[1])*t);for(let k=0;k<=n;k++)P_.beam(q(k/n,2.1),q(k/n,3.6),.2,.2);for(const h of[2.95,3.4])P_.beam(q(0,h),q(1,h),.06,.06)}for(const g_ of P_.g)put(g_,24)}
}
{// ---------- Centre for Life: a blue egg round Times Square, gold and cream inside, copper-green shell to the south ----------
const YL=76,BL=77,fine=near,crv=(P,n)=>new T.CatmullRomCurve3(P.map(p=>V(p[0],0,p[1])),false,'centripetal').getSpacedPoints(n).map(v=>[v.x,v.z]);
const off=(P,d)=>P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z)||1;return[p[0]-z/l*d,p[1]+x/l*d]});
const wall=(P,y0,y1,s)=>{for(let i=0;i<P.length-1;i++)sheer(P[i],P[i+1],y0,y1,s)};
const band_=(P,Q,y,s,Y=y)=>{for(let i=0;i<P.length-1;i++)quad4(v3(P[i],y),v3(Q[i],Y),v3(P[i+1],y),v3(Q[i+1],Y),s)};
// blue wall: long window slots, louvred steel canopy sailing over the top. d: which side is the street
const blue=(O,d,g0,top,skip=()=>false)=>{wall(O,g0,top,BL);const w=off(O,.07*d),m=off(O,.13*d);for(let f=0;f<4;f++){const y=top-3.4-f*4.3;for(let i=1;i<O.length-2;i++){if(skip(i,f)||(i+f*3)%13>10)continue;sheer(w[i],w[i+1],y,y+1.45,22)}fine(()=>{for(let i=1;i<O.length-2;i++){if(skip(i,f)||(i+f*3)%13>10)continue;sheer(m[i],m[i+1],y-.14,y,33);sheer(m[i],m[i+1],y+1.45,y+1.6,33);const p=m[i],q=m[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]);for(const t of[0,.5])sheer([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],[p[0]+(q[0]-p[0])*(t+.09/l),p[1]+(q[1]-p[1])*(t+.09/l)],y,y+1.45,33)}})}
const a=off(O,-1.2*d),b=off(O,2.5*d);band_(a,b,top+1.1,5,top+2);band_(a,b,top+1.45,43,top+2.35);wall(b,top+2,top+2.35,43);fine(()=>{for(let i=0;i<O.length;i+=2)quad4(v3(O[i],top-.6),v3(O[i],top-.35),v3(b[i],top+1.9),v3(b[i],top+2.05),43)})};
const drum=(x,z,y0,y1)=>{taper(x,z,3.1,3.1,y0,y1,59,16);disc(x,z,3.1,y1,43,16);fine(()=>{for(let i=0;i<16;i++){const a=i*Math.PI/8,p=[x+Math.cos(a)*3.14,z+Math.sin(a)*3.14],q=[x+Math.cos(a+.05)*3.14,z+Math.sin(a+.05)*3.14];sheer(p,q,y0,y1,5)}for(let y=y0+4.2;y<y1;y+=4.2)taper(x,z,3.17,3.17,y,y+.18,5,16)})};
const T0=56.6;
{// west and north wing
const O=crv([[-1000.5,40],[-1004.7,36.5],[-1008.8,26],[-1011.3,13],[-1012.4,-2],[-1011.4,-13],[-1007.6,-24.5],[-1000.8,-34.7],[-991.3,-41.8],[-979.7,-44.6],[-968,-44.2],[-958,-42.2],[-951.5,-40]],52),I=[[-951.5,-31],[-956,-29.5],[-956.3,-21],[-984,-21.5],[-987.5,-18],[-988,30],[-993,30.5],[-994,39]];
blue(O,-1,30,T0);lid([[...O,...I]],T0,8);wall([O.at(-1),...I,O[0]],30,T0,39);
// the courtyard front: a cream stone grid of big windows above a gold plinth
for(const[a,b]of[[[-956.3,-21],[-984,-21.5]],[[-987.5,-18],[-988,30]]]){const F=front(b,a),g=Math.min(F.g,34),n=Math.round(F.L/3.9);F.q(0,F.L,.1,g-1,g+3.6,YL);F.box(0,F.L,0,.9,g+3.5,g+4,43);for(let f=0;f<4;f++)for(let i=0;i<n;i++){const x=F.L*(i+.5)/n,w=F.L/n/2-.42,y=g+4.9+f*4.35;F.q(x-w,x+w,.08,y,y+2.9,22);fine(()=>{for(const t of[-.33,.33])F.q(x+w*t-.06,x+w*t+.06,.13,y,y+2.9,33);F.q(x-w,x+w,.13,y+2,y+2.1,33);F.q(x-w-.1,x+w+.1,.16,y-.28,y,33)})}fine(()=>{for(let i=0;i<n;i+=2)F.q(F.L*(i+.25)/n,F.L*(i+.75)/n,.15,g,g+2.7,22)})
F.box(-.3,F.L+.3,-1,1.7,T0+.2,T0+.55,43)}
// plant on the roof
for(const[x,z,w,d]of[[-1000,4,9,34],[-972,-33,26,8]]){box6(x,T0,z,w,1.9,d,43);box6(x+1,T0+1.9,z+1,w*.5,.9,d*.55,8)}}
{// east wing: blue to the street, gold to the square with one huge window, its roof swooping down to the south
const O=crv([[-930.5,-25.5],[-921.3,-19.2],[-911.3,-10.2],[-905.2,-.5],[-903.4,9.5],[-905,21],[-909,32]],26);blue(O,-1,30,T0-.6,(i,f)=>f>2&&i>17);
const W=x=>[-934.4,x],zs=[-22,32];lid([[...O,W(32),W(-22)]],T0-.6,8);wall([W(-22),O[0]],30,T0-.6,YL);wall([W(-22),W(32)],30,T0-.6,YL);box6(-918,T0-.6,6,12,2.2,26,43);box6(-912,T0+1.6,11.5,8,2.2,9,59);
const R=z=>z<32?T0-.6:46+(T0-46.6)*(.5+.5*Math.cos(Math.PI*Math.min(1,(z-32)/27))),E=z=>-909-6.5*Math.min(1,(z-32)/24);for(let z=32;z<62;z+=3){const a=z,b=z+3;quad4([-934.4,R(a),a],[E(a),R(a),a],[-934.4,R(b),b],[E(b),R(b),b],8);for(const e of[()=>-934.4,E])quad4([e(a),30,a],[e(a),R(a),a],[e(b),30,b],[e(b),R(b),b],YL);for(const e of[()=>-934.4,E])quad4([e(a)-.6,R(a)+.05,a],[e(a)+.6,R(a)+.05,a],[e(b)-.6,R(b)+.05,b],[e(b)+.6,R(b)+.05,b],33)}
// the big window
const F=front(W(-22),W(38)),g=36;F.q(5,53.4,.08,g+4,T0-5,23);F.q(4.2,54.2,.05,g+3.3,T0-4.3,24);fine(()=>{for(let x=5;x<=53.5;x+=2.15)F.q(x-.07,x+.07,.14,g+4,T0-5,33);for(let y=g+4;y<T0-4.8;y+=1.95)F.q(5,53.4,.14,y-.06,y+.06,33);for(let k=0;k<20;k++){const x=5+Math.floor(hash(k,7)*22)*2.15,y=g+4+Math.floor(hash(k,3)*5)*1.95;F.q(x+.1,x+2.05,.11,y+.1,y+1.85,22)}});F.box(0,54,-.5,3,T0-.4,T0-.05,5);for(let i=0;i<7;i++)F.q(13+i*6,16.4+i*6,.1,g-.5,g+2.6,22);
// the spine carries on south as a gold wall between the shell and the white hall
box6(-932.9,28,100,3,18.4,80,YL);for(let i=0;i<9;i++)box6(-923.5,45.6,68+i*6.6,i%2?9:7,1.9+hash(i,2),4,i%3?43:33)}
{// the glass screen across the north gate, with the name hung in it
const a=[-951.5,-38.5],b=[-930.5,-25.8];drum(-952.5,-37,30,T0+.6);drum(-931.5,-24.5,30,T0+.3);const K=new Kit,at=(t,y)=>V(a[0]+(b[0]-a[0])*t,y,a[1]+(b[1]-a[1])*t);for(let i=1;i<10;i++)K.beam(at(i/10,40.5),at(i/10,T0-.5),.1,.1);for(let y=40.5;y<T0;y+=2)K.beam(at(.1,y),at(.9,y),.1,.1);for(const y of[40.5,T0-.3])K.beam(at(.06,y),at(.94,y),.35,.35);for(const g of K.g)put(g,43);
const O=[at(0,0),at(1,0)].map(v=>[v.x,v.z]),q=off(O,2),r=off(O,-1.2);band_(q,r,T0+1.5,5,T0+.9);
// link bridge
const c=[[-953,-31],[-934.4,-19.8]],d=off(c,2.8);for(const P of[c,d]){sheer(P[0],P[1],44.6,48,23);fine(()=>{for(let i=0;i<=8;i++){const p=[P[0][0]+(P[1][0]-P[0][0])*i/8,P[0][1]+(P[1][1]-P[0][1])*i/8];box6(p[0],44.6,p[1],.14,3.4,.14,38)}})}band_(c,d,44.6,43);band_(c,d,48,38);
const L=front(b,a);[['L',61],['I',38],['F',31],['E',YL]].forEach(([ch,s],i)=>words(L.at(.5),5+i*3.9,46.6,5,s,ch))}
{// the long low hall down the east side: glass and steel, then a white ribbed wall round to the south door
const O=crv([[-905,3],[-898,7.5],[-891.3,15],[-884.7,31],[-881.2,46],[-879.9,63],[-880.4,81],[-883.9,99.5],[-891.3,116],[-901.3,128.5],[-911.3,135.8],[-923,140],[-931.4,141]],60),n=O.length,h=44.8,cut=38;
lid([[...O,[-931.4,62],[-915.5,56],[-909,32],[-904.5,20]]],h,8);wall(O.slice(0,cut+1),26,h,43);wall(O.slice(cut),26,h,33);const o=off(O,-.08),p=off(O,-.14);for(let i=1;i<cut-1;i++){if(i%6==5)continue;sheer(o[i],o[i+1],38.5,42.6,23);sheer(o[i],o[i+1],34.4,37.2,22)}fine(()=>{for(let i=1;i<cut;i++)sheer(p[i],[p[i][0]+(p[i+1][0]-p[i][0])*.06,p[i][1]+(p[i+1][1]-p[i][1])*.06],34,42.6,33);for(let i=cut;i<n-1;i++)for(let k=0;k<5;k++){const t=k/5,a=[p[i][0]+(p[i+1][0]-p[i][0])*t,p[i][1]+(p[i+1][1]-p[i][1])*t],b=[p[i][0]+(p[i+1][0]-p[i][0])*(t+.05),p[i][1]+(p[i+1][1]-p[i][1])*(t+.05)];sheer(a,b,26,h,43)}});wall(off(O,-.3),h-.1,h+.4,43);band_(off(O,.8),off(O,-.3),h+.4,33);
// name and a row of thin slots on the white wall, letter by letter round the curve
const at=d=>{let i=n-1;for(;i>1;i--){const l=Math.hypot(O[i][0]-O[i-1][0],O[i][1]-O[i-1][1]);if(d<=l){const t=d/l;return[O[i][0]+(O[i-1][0]-O[i][0])*t,O[i][1]+(O[i-1][1]-O[i][1])*t]}d-=l}return O[1]};
['L','I','F','E'].forEach((c,i)=>{const F=front(at(6+i*3.4),at(9.4+i*3.4));words(F.at(.35),F.L/2,39.4,4.2,[61,38,31,YL][i],c)});fine(()=>{for(let i=0;i<14;i++){const F=front(at(5+i*1.3),at(5.4+i*1.3));F.q(0,F.L,.25,31+hash(i,1)*1.2,34+hash(i,2),[24,31,38,YL][i%4])}});
lid([[[-914,45],[-884,45],[-882.3,86],[-912,86]]],h+.06,43)}
{// the copper-green shell: a quarter vault springing from the pavement up to the gold wall
const Wr=crv([[-976.5,86.5],[-975.2,95],[-971.6,106],[-967,116],[-958,129],[-946.5,137.3]],16),Er=v=>[-934.4,69.5+61*v],m=16,k=12,g=31,top=v=>47.2+2.6*Math.sin(Math.PI*v*.85),S=(i,j)=>{const v=i/m,t=j/k*Math.PI/2,s=Math.sin(t),e=Er(v),w=Wr[i];return[e[0]+(w[0]-e[0])*s,g+(top(v)-g)*Math.cos(t)**.92,e[1]+(w[1]-e[1])*s]};
for(let i=0;i<m;i++)for(let j=0;j<k;j++)quad4(S(i,j),S(i+1,j),S(i,j+1),S(i+1,j+1),38);
fine(()=>{const K=new Kit;for(let i=0;i<=m;i+=2)for(let j=0;j<k;j++)K.beam(V(...S(i,j)),V(...S(i,j+1)),.12,.14);for(let j=2;j<k;j+=2)for(let i=0;i<m;i++)K.beam(V(...S(i,j)),V(...S(i+1,j)),.08,.1);for(const q of K.g)put(q,16)});
// white rooflight
const u=(a,b)=>{const p=S(a,b);return[p[0],p[1]+.25,p[2]]};for(const[i,j]of[[6,3],[7,3],[8,3],[6,4],[7,4],[8,4],[7,5],[8,5]])quad4(u(i,j),u(i+1,j),u(i,j+1),u(i+1,j+1),33);
// the tail that runs out to the street on the north-west
{const A=S(0,7),B=S(0,k),C_=[-985.5,33,65];raw([...A,...B,...C_],38);raw([B[0],28,B[2],...B,...C_],38);raw([...A,A[0],28,A[2]+.5,...C_],16)}
// both mouths: a fan of glass, a steel hoop standing clear of it on timber struts
for(const[i,n,lean]of[[0,[-.395,-.918],7.5],[m,[.5,.866],5]]){const E=[];for(let j=0;j<=k;j++)E.push(S(i,j));const b=[E[0][0],29,E[0][2]];for(let j=0;j<k;j++){const a=E[j],c=E[j+1];raw([...a,...c,a[0],29,a[2],a[0],29,a[2],...c,c[0],29,c[2]],23)}
fine(()=>{const K=new Kit;for(let j=1;j<k;j++)K.beam(V(E[j][0]+n[0]*.1,29,E[j][2]+n[1]*.1),V(E[j][0]+n[0]*.1,E[j][1],E[j][2]+n[1]*.1),.12,.12);for(let y=33;y<48;y+=2.6){let q=-1;for(let j=0;j<=k;j++)if(E[j][1]>y)q=j;if(q>0)K.beam(V(E[0][0]+n[0]*.1,y,E[0][2]+n[1]*.1),V(E[q][0]+n[0]*.1,y,E[q][2]+n[1]*.1),.1,.1)}for(const g_ of K.g)put(g_,24)});
const H=new Kit,Q=new Kit,hp=t=>{const a=Math.PI*t,e=E[0],w=E[k],c=[(e[0]+w[0])/2,(e[2]+w[2])/2],h=(e[1]-31)*1.04;return V(c[0]+(w[0]-c[0])*Math.cos(a)*1.02+n[0]*(1+lean*Math.sin(a)),31+h*Math.sin(a)**.75,c[1]+(w[2]-c[1])*Math.cos(a)*1.02+n[1]*(1+lean*Math.sin(a)))};
for(let j=0;j<20;j++)H.beam(hp(j/20),hp((j+1)/20),.55,.55);for(let j=1;j<k;j++){const p=V(...E[j]);Q.beam(p,hp(.04+.55*(1-j/k)+.02),.24,.3)}for(const g_ of H.g)put(g_,43);for(const g_ of Q.g)put(g_,58)}
box6(-932.9,28,141.2,3.4,19.2,1.6,YL)}
{// in the square: the market keeper's clock tower and the steel DNA spiral
const x=-968.5,z=45,y=39;box6(x,y,z,2.6,6.2,2.6,39);box6(x,y+6.2,z,3.1,.4,3.1,40);taper(x,z,1.9,.1,y+6.6,y+8.6,38,4);for(const[a,b]of[[1.33,0],[-1.33,0],[0,1.33],[0,-1.33]])box6(x+a,y+3.9,z+b,a?.06:1.3,1.3,b?.06:1.3,33);
const X=-952,Z=33,g=gy(X,Z),K=new Kit;for(const s of[0,Math.PI]){for(let i=0;i<18;i++){const f=t=>{const a=s+t*4.2,r=1.25*Math.sin(Math.PI*(.12+t*.8));return V(X+Math.cos(a)*r,g+1.1+t*5,Z+Math.sin(a)*r)};K.beam(f(i/18),f((i+1)/18),.42,.12)}}for(let i=1;i<13;i++){const t=i/13,a=t*4.2,r=1.2*Math.sin(Math.PI*(.12+t*.8));K.beam(V(X+Math.cos(a)*r,g+1.1+t*5,Z+Math.sin(a)*r),V(X-Math.cos(a)*r,g+1.1+t*5,Z-Math.sin(a)*r),.07,.07)}for(const q of K.g)put(q,59);taper(X,Z,1.7,1.1,g,g+1.3,59,6);crowd(-960,12,22,16);crowd(-945,55,8,5)}
}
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
{// ---------- Newcastle Helix: the buildings round Science Square ----------
const HX=D.helix||{},fine=near,ring=n=>{const r=HX[n][2],o=[];for(let i=0;i<r.length;i+=2)o.push([r[i],r[i+1]]);let a=0;for(let i=0;i<o.length;i++){const q=o[(i+1)%o.length];a+=o[i][0]*q[1]-q[0]*o[i][1]}return a>0?o:o.reverse()},mid=R=>[R.reduce((s,p)=>s+p[0],0)/R.length,R.reduce((s,p)=>s+p[1],0)/R.length];
const around=(R,step)=>{const o=[];R.forEach((a,i)=>{const b=R[(i+1)%R.length],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/step));for(let k=0;k<n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])});return o};
const grow=(R,k)=>{const c=mid(R);return R.map(p=>{const l=Math.hypot(p[0]-c[0],p[1]-c[1]);return[p[0]+(p[0]-c[0])/l*k,p[1]+(p[1]-c[1])/l*k]})};
// a smoothed copy of a corner-cut outline
const soft=(R,n=3)=>{for(;n--;)R=R.flatMap((a,i)=>{const b=R[(i+1)%R.length];return[[a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]]});return R};
if(HX.catalyst){// dark glass leaning out over the square, wrapped in a gold lattice
const[lo,hi]=HX.catalyst,R=soft(ring('catalyst')),N=48,L=[0];let s=0;R.forEach((p,i)=>{const q=R[(i+1)%R.length];s+=Math.hypot(q[0]-p[0],q[1]-p[1]);L.push(s)});const pt=(u,y)=>{u=((u%1)+1)%1*s;let i=0;while(L[i+1]<u)i++;const a=R[i],b=R[(i+1)%R.length],t=(u-L[i])/(L[i+1]-L[i]),c=mid(R),k=1+(.13*(y-lo)/(hi-lo)-.07),x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;return[c[0]+(x-c[0])*k,y,c[1]+(z-c[1])*k]};
const g=lo+1.5;for(let i=0;i<N;i++){quad4(pt(i/N,lo),pt((i+1)/N,lo),pt(i/N,g+5),pt((i+1)/N,g+5),23);quad4(pt(i/N,g+5),pt((i+1)/N,g+5),pt(i/N,hi),pt((i+1)/N,hi),22)}
lid([Array.from({length:N},(_,i)=>{const p=pt(i/N,hi);return[p[0],p[2]]})],hi,5);const K=new Kit,F=5,h=(hi-g-.6)/F,o=(u,y)=>{const p=pt(u,y),c=mid(R),l=Math.hypot(p[0]-c[0],p[2]-c[1]);return V(p[0]+(p[0]-c[0])/l*.35,y,p[2]+(p[2]-c[1])/l*.35)},M=26;for(let f=0;f<F;f++)for(let i=0;i<M;i++){const a=(i+(f%2)*.5)/M;K.beam(o(a,g+f*h),o(a+.5/M,g+(f+1)*h),.42,.42);K.beam(o(a,g+f*h),o(a-.5/M,g+(f+1)*h),.42,.42)}for(const q of K.g)put(q,76);
fine(()=>{const Q=new Kit;for(let f=1;f<=5;f++)for(let i=0;i<N;i++)Q.beam(V(...pt(i/N,g+f*h)),V(...pt((i+1)/N,g+f*h)),.22,.3);for(const q of Q.g)put(q,24)});box6(mid(R)[0],hi,mid(R)[1],15,2.4,11,5)}
const finned=(n,slots,step,w,d,top)=>{const[lo,hi]=HX[n],R=ring(n),O=around(R,step),g=lo+1.5;for(let i=0;i<R.length;i++){const a=R[i],b=R[(i+1)%R.length];sheer(a,b,lo,g+4.2,23);sheer(a,b,g+4.2,hi,22)}lid([R],hi,top);const o=grow(R,.12);for(let i=0;i<R.length;i++)sheer(o[i],o[(i+1)%R.length],hi-.9,hi+.7,slots[0]);
O.forEach((p,i)=>{const c=mid(R),l=Math.hypot(p[0]-c[0],p[1]-c[1]),s=slots[Math.floor(hash(i,3)*slots.length)];const q=O[(i+1)%O.length],dx=q[0]-p[0],dz=q[1]-p[1],L=Math.hypot(dx,dz)||1,nx=dz/L,nz=-dx/L,e=[p[0]+dx/L*w,p[1]+dz/L*w];sheer([p[0]+nx*d,p[1]+nz*d],[e[0]+nx*d,e[1]+nz*d],g+3.8,hi-.6,s);sheer(p,[p[0]+nx*d,p[1]+nz*d],g+3.8,hi-.6,s);sheer([e[0]+nx*d,e[1]+nz*d],e,g+3.8,hi-.6,s)});
fine(()=>{for(let y=g+8;y<hi-2;y+=4.1)for(let i=0;i<R.length;i++){const a=grow(R,.08);sheer(a[i],a[(i+1)%R.length],y,y+.35,43)}});const c=mid(R);box6(c[0],hi,c[1],14,2.2,9,43)};
if(HX.douglass)finned('douglass',[43,43,59,61,43,77],2.6,1.15,.45,8);
if(HX.spark){// teal glass, dark ground floor, red corner blocks at the top
const[lo,hi]=HX.spark,R=ring('spark'),g=lo+1.5;for(let i=0;i<R.length;i++){const a=R[i],b=R[(i+1)%R.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]);sheer(a,b,lo,g+4.4,24);sheer(a,b,g+4.4,hi,78);const k=Math.max(1,Math.round(L/3)),o=grow(R,.1),p=o[i],q=o[(i+1)%R.length];for(let y=g+4.4;y<hi;y+=3.9)sheer(p,q,y,y+.55,38);fine(()=>{for(let j=0;j<=k;j++){const t=j/k,x=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];sheer(x,[x[0]+(q[0]-p[0])/L*.22,x[1]+(q[1]-p[1])/L*.22],g+4.4,hi,16)}});if(L>16)for(const t of[[0,.12],[.88,1]])sheer([p[0]+(q[0]-p[0])*t[0],p[1]+(q[1]-p[1])*t[0]],[p[0]+(q[0]-p[0])*t[1],p[1]+(q[1]-p[1])*t[1]],hi-3.2,hi+.4,62)}lid([R],hi,8);const c=mid(R);box6(c[0],hi,c[1],20,3,9,24)}
if(HX.biosphere){// a skin of diamond panels in three greys over a glass ground floor
const[lo,hi]=HX.biosphere,R=ring('biosphere'),g=lo+1.5;for(let i=0;i<R.length;i++){const a=R[i],b=R[(i+1)%R.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/3.4)),m=Math.max(1,Math.round((hi-g-4)/3.4)),h=(hi-g-4)/m,P=(u,y)=>[a[0]+(b[0]-a[0])*u/n,y,a[1]+(b[1]-a[1])*u/n];sheer(a,b,lo,g+4,23);for(let j=0;j<n;j++)for(let k=0;k<m;k++){const s=t=>{const v=hash(j*2+t+i*31,k);return v<.16?22:v<.45?5:v<.75?43:8},y=g+4+k*h,f=(j+k)%2;raw([...P(j,y),...P(j+1,y),...P(f?j+1:j,y+h)],s(0));raw([...P(f?j+1:j,y+h),...P(f?j:j+1,y+h),...P(f?j:j+1,y)],s(1))}}lid([R],hi,8);const c=mid(R);box6(c[0],hi,c[1],22,2.4,10,43)}
crowd(-1203,-594,17,26);crowd(-1262,-535,10,10);for(const[x,z]of[[-1212,-612],[-1190,-612],[-1181,-598],[-1220,-586]])D.trees.push(x,z,gy(x,z),6)
// Leazes Park's two stone lions on the terrace, and the bandstand lawn benches
for(const[x,z]of[[-1249,-1057],[-1172,-1012]]){const y=gy(x,z);box6(x,y-.2,z,2.6,1.2,1.4,21);box6(x,y+1,z,2,.8,.8,40);box6(x+.8,y+1.5,z,.8,.9,.8,40)}
}
}
/*END STREET*/
}
{// ---------- Eldon Square over Blackett Street: white frames, stepped blue glass and a pointed gable at each end ----------
const Y=50.1,Z0=-693.4,Z1=-678.4,zc=-686,B=(x0,x1,z0,z1,y0,y1,s,top=s)=>{const R=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];R.forEach((a,i)=>sheer(a,R[(i+1)%4],y0,y1,s));lid([R],y1,top)};
B(-690.5,-645.5,Z0,Z1,Y,56.6,3,5);lid([[[-690.5,Z0],[-645.5,Z0],[-645.5,Z1],[-690.5,Z1]]],Y,24);B(-677,-650.5,Z0,Z1,56.6,63.2,65,5);
for(const[X,I,s]of[[-690.5,-677,-1],[-645.5,-650.5,1]]){const f=(o,z,y)=>[X+s*o,y,z],q=(o,z0,z1,y0,y1,k)=>quad4(f(o,z0,y0),f(o,z1,y0),f(o,z0,y1),f(o,z1,y1),k),w=5.1,g=4.7,yt=61.3,pk=66.8;
B(Math.min(X,I),Math.max(X,I),zc-w,zc+w,56.6,yt,3,5);
// the gable and its roof
raw([...f(0,zc-g,yt),...f(0,zc+g,yt),...f(0,zc,pk)],3);for(const t of[-1,1]){quad4(f(-.05,zc+t*(g+.35),yt-.25),[I,yt-.25,zc+t*(g+.35)],f(-.05,zc,pk+.1),[I,pk+.1,zc],8);quad4(f(.12,zc+t*(g+.35),yt-.25),f(.12,zc,pk+.1),f(.12,zc+t*(g-.35),yt-.25),f(.12,zc,pk-.7),33)}
// glass in one-metre panes, stepping up to the point
const pane=(z,y,u,h)=>q(.1,z+.05,z+u-.05,y+.05,y+h-.05,[61,29,48,61,48,22][Math.floor(hash(z*3.7+X,y*2.3)*6)]),rowp=(half,y,h)=>{q(.06,zc-half,zc+half,y,y+h,24);const m=Math.round(half*2/1.02);for(let i=0;i<m;i++)pane(zc-half+half*2*i/m,y,half*2/m,h)};
for(const y of[51.3,52.3,53.3])rowp(6.4,y,1);for(const y of[54.4,55.4,56.4,57.4,58.4,59.3])rowp(4.1,y,.95);for(const[h,y]of[[2.05,60.25],[1.05,61.2],[2.6,62.1],[1.55,63.05],[1.02,64],[.51,64.95]])rowp(h,y,.92);
// the oval frame, and white bands
{const K=new Kit,n=20,p=i=>V(X+s*.35,55.9+Math.sin(i/n*6.2832)*.75,zc+Math.cos(i/n*6.2832)*3.6);for(let i=0;i<n;i++)K.beam(p(i),p(i+1),.14,.14);for(const g_ of K.g)put(g_,33)}q(.15,Z0,Z1,Y,Y+.35,43)}
// columns, soffit lights and people beneath
for(let x=-688;x<=-647;x+=8.2){const zr=-688.0+(x+690)*.0757;for(const o of[-5.5,5.6]){const z=zr+o;if(z>Z0+.4&&z<Z1-.3){const g=gy(x,z);box6(x,g-.5,z,.8,Y-g+.5,.8,4)}}}for(const z of[-690,-686,-682])for(let x=-687;x<-648;x+=5)box6(x,Y-.12,z,2,.1,.25,33);
for(const[x,z]of[[-684,-680.5],[-675,-680.8],[-668,-680.4],[-655,-680.2],[-650,-691]])D.folk.push(x,gy(x,z),z)}
}
