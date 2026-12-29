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
