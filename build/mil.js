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
