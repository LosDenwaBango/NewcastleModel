// ---------- St James' Park: two tall steel stands, two low ones, roofs hung over open seating ----------
{const c=[-980.5,-839.6],U=[.4902,.8716],W=[-.8716,.4902],P=(a,b,y)=>[c[0]+a*U[0]+b*W[0],y,c[1]+a*U[1]+b*W[1]],pv=(...q)=>V(...P(...q)),gy=(a,b)=>{const p=P(a,b,0);return ground2(p[0],p[2])};
// a runs from the Leazes End (-) to the Gallowgate (+), b from the East Stand (-) to the Milburn (+)
const py=a=>62.55-.0139*(a+8),mk=(slot,f)=>{const K=new Kit;f(K);for(const g of K.g)put(g,slot)},bar=(K,p,q,w)=>K.beam(p,q,w,w);
const line=(a0,b0,a1,b1,na,nb,n)=>Array.from({length:n+1},(_,i)=>({a:a0+(a1-a0)*i/n,b:b0+(b1-b0)*i/n,na,nb})),arc=(a,b,t0,t1,n)=>Array.from({length:n+1},(_,i)=>{const t=(t0+(t1-t0)*i/n)*Math.PI/2;return{a,b,na:Math.cos(t),nb:Math.sin(t)}});
const at=(s,d,y)=>P(s.a+s.na*d,s.b+s.nb*d,y),gr=(s,d)=>gy(s.a+s.na*d,s.b+s.nb*d);
let run=0;const strip=(S,d0,y0,d1,y1,slot)=>{for(let i=0;i<S.length-1;i++){const g0=y0=='g',A=at(S[i],d0,g0?gr(S[i],d0)-2:y0),B=at(S[i+1],d0,g0?gr(S[i+1],d0)-2:y0);quad4(A,B,at(S[i],d1,y1),at(S[i+1],d1,y1),slot)}};
const seats=(S,d0,y0,d1,y1)=>{let l=0;const h=Math.hypot(d1-d0,y1-y0);for(let i=0;i<S.length-1;i++){const A=at(S[i],d0,y0),B=at(S[i+1],d0,y0),C=at(S[i],d1,y1),D_=at(S[i+1],d1,y1),w=Math.max(Math.hypot(B[0]-A[0],B[2]-A[2]),Math.hypot(D_[0]-C[0],D_[2]-C[2]));raw([...A,...B,...C,...C,...B,...D_],47,[l,0,l+w,0,l,h,l,h,l+w,0,l+w,h],[999,h],7);l+=w}};
const M_=line(46,46,-64,46,0,1,15),NW=arc(-64,46,1,2,10),L_=line(-64,46,-64,-26,-1,0,10),NE=arc(-64,-26,2,3,7),E_=line(-64,-26,46,-26,0,-1,15),SE=arc(46,-26,3,4,7),G_=line(46,-26,46,46,1,0,9),SW=arc(46,46,0,1,8),tall=[...M_,...NW.slice(1),...L_.slice(1)];
// the pitch, mown in stripes, with its slope
for(let i=0;i<14;i++)quad4(P(-60.5+i*7.5,-24,py(-60.5+i*7.5)+.2),P(-60.5+i*7.5,44,py(-60.5+i*7.5)+.2),P(-53+i*7.5,-24,py(-53+i*7.5)+.2),P(-53+i*7.5,44,py(-53+i*7.5)+.2),i%2?12:19);
{const Q=(a0,b0,a1,b1)=>quad4(P(a0,b0,py(a0)+.3),P(a0,b1,py(a0)+.3),P(a1,b0,py(a1)+.3),P(a1,b1,py(a1)+.3),33),k=.35,R=(a0,b0,a1,b1)=>{Q(a0,b0,a1,b0+k);Q(a0,b1-k,a1,b1);Q(a0,b0,a0+k,b1);Q(a1-k,b0,a1,b1)};R(-60.5,-24,44.5,44);R(-60.5,-10.2,-44,30.2);R(28,-10.2,44.5,30.2);R(-60.5,.8,-55,19.2);R(39,.8,44.5,19.2);Q(-8.2,-24,-7.8,44);
for(let i=0;i<28;i++){const t=i/28*6.2832,u=(i+1)/28*6.2832,p=(t,r)=>P(-8+Math.cos(t)*r,10+Math.sin(t)*r,py(-8+Math.cos(t)*r)+.32);quad4(p(t,9),p(t,9.35),p(u,9),p(u,9.35),33)}
mk(33,K=>{for(const a of[-60.5,44.5]){const y=py(a);for(const b of[6.3,13.7])bar(K,pv(a,b,y),pv(a,b,y+2.5),.22);bar(K,pv(a,6.3,y+2.5),pv(a,13.7,y+2.5),.22)}})}
for(const S of[M_,NW,L_,NE,E_,SE,G_,SW])strip(S,-1.5,62.2,0,63.5,43);
// ---- Milburn and Leazes: three banks of seats, boxes between, wall and boxes behind
seats(tall,0,63.5,22,72);strip(tall,22,72,22,75.6,22);strip(tall,22,75.6,23,75.6,33);seats(tall,23,75.6,40,87);strip(tall,40,87,40,90,43);seats(tall,40.5,90,57,101);
strip(tall,64,'g',64,72,14);strip(tall,64,72,58,72,43);strip(tall,58,72,58,104,43);for(const y of[75,80,85,90,95])strip(tall,58.12,y,58.12,y+2.1,22);strip(tall,64.12,66,64.12,68.4,22);
{const solid=S=>{strip(S,4,104.3,66,104.6,8);strip(S,4,105.2,66,105.5,8)};solid([...NW,...L_.slice(1)]);strip(M_,38,104.3,66,104.6,8);strip(M_,38,105.2,66,105.5,8);const mid=line(0,46,-20,46,0,1,2);strip(mid,4,104.3,38,104.6,8);strip(mid,4,105.2,38,105.5,8);strip(tall,4,104.2,4,105.6,33);strip(tall,66,104.2,66,105.6,33)}
mk(33,K=>{const ribs=[...line(46,46,-64,46,0,1,15),...arc(-64,46,1,2,13).slice(1,-1),...line(-64,46,-64,-26,-1,0,10)];
ribs.forEach((s,i)=>{const p=(d,y)=>V(...at(s,d,y)),g=Math.min(gr(s,66),gr(s,60))-1;bar(K,p(4,105.8),p(66,105.8),.38);bar(K,p(7,108.3),p(63,108.3),.38);bar(K,p(4,105.8),p(7,108.3),.3);bar(K,p(66,105.8),p(63,108.3),.3);for(let k=0;k<4;k++){const d=7+k*14;bar(K,p(d,k%2?105.8:108.3),p(d+14,k%2?108.3:105.8),.3)}
// legs outside the wall, braced, with a raking mast at the top
bar(K,p(67,g),p(67,105.4),.85);bar(K,p(60.5,72),p(60.5,105),.45);for(const[y,q]of[[72,83],[83,94],[94,105]]){bar(K,p(67,y),p(60.5,q),.34)}bar(K,p(67,98),p(72.5,111),.42);bar(K,p(72.5,111),p(63,108.3),.26);bar(K,p(72.5,111),p(67,86),.22)});
// glazing bars over the front of the Milburn roof
for(let d=8;d<38;d+=5)for(const[a0,a1]of[[46,0],[-20,-64]])bar(K,pv(a0,46+d,105.4),pv(a1,46+d,105.4),.22);for(const y of[72.4,83,94])for(let i=0;i<tall.length-1;i++)bar(K,V(...at(tall[i],67,y)),V(...at(tall[i+1],67,y)),.3)});
// stair towers along Barrack Road, and the round glass entrance
for(const a of[-82,-55,-28,14,40]){const b=113,g=gy(a,b+5)-2,q=[[a-4.5,b],[a-4.5,b+8],[a+4.5,b+8],[a+4.5,b]];for(let i=0;i<3;i++){quad4(P(...q[i],g),P(...q[i+1],g),P(...q[i],96),P(...q[i+1],96),14);const m=(t,y)=>P(q[i][0]+(q[i+1][0]-q[i][0])*t+(i==0?-.12:i==2?.12:0),q[i][1]+(q[i+1][1]-q[i][1])*t+(i==1?.12:0),y);for(let y=g+5;y<93;y+=4)quad4(m(.2,y),m(.8,y),m(.2,y+1.5),m(.8,y+1.5),22)}quad4(P(...q[0],96),P(...q[1],96),P(...q[3],96),P(...q[2],96),43)}
{const a=-6,b=112,g=gy(a,b+9)-1,S=arc(a,b,-.05,2.05,14).map(s=>({...s}));strip(S,10.5,'g',10.5,g+9,22);strip(S,10.5,g+9,0,g+14,14);mk(33,K=>{for(const s of S){bar(K,V(...at(s,10.6,g)),V(...at(s,10.6,g+9)),.22);bar(K,V(...at(s,10.6,g+9)),V(...at(s,.5,g+14)),.2)}for(const y of[3.4,6.4,9])for(let i=0;i<S.length-1;i++)bar(K,V(...at(S[i],10.6,g+y)),V(...at(S[i+1],10.6,g+y)),.2)})}
// ---- East Stand and its corners: one bank, a low roof on big grey tubes
{const e=[...NE,...E_.slice(1),...SE.slice(1)];seats(e,.5,63.5,24,75.5);strip(e,24,75.5,28,75.5,43);strip(e,28,'g',28,71,17);strip(e,28,71,28,77.6,43);strip(e,28.12,72.2,28.12,73.6,22);strip(e,1,82,29.5,78.2,8);strip(e,1,81.1,29.5,77.3,9);strip(e,1,81.1,1,82,33);strip(e,29.5,77.3,29.5,78.2,33);
mk(43,K=>{for(const s of[...arc(-64,-26,2,3,5),...line(-64,-26,46,-26,0,-1,18),...arc(46,-26,3,4,5)]){const g=gr(s,29)-1;bar(K,V(...at(s,29,g)),V(...at(s,29,78)),.6);bar(K,V(...at(s,29,72)),V(...at(s,26,78)),.3)}});mk(33,K=>{for(const s of line(-64,-26,46,-26,0,-1,18))bar(K,V(...at(s,1,82.4)),V(...at(s,29.5,78.6)),.3)})}
// ---- Gallowgate End
seats(G_,.5,63.3,20,72.4);strip(G_,20,72.4,20,75.4,22);seats(G_,21,75.4,42,87);strip(G_,44,'g',44,74,17);strip(G_,44,74,44,91,43);for(const y of[76,81,86])strip(G_,44.12,y,44.12,y+2,22);strip(G_,4,87.2,40,91.8,8);strip(G_,4,86.3,40,90.9,9);strip(G_,4,86.3,4,87.3,33);strip(G_,40,91.8,54,89.6,8);strip(G_,54,88.6,54,89.7,33);
mk(33,K=>{line(46,-26,46,46,1,0,9).forEach(s=>{const p=(d,y)=>V(...at(s,d,y)),g=gr(s,54)-1;bar(K,p(54,g),p(54,89.4),.62);bar(K,p(46,74),p(46,91),.42);bar(K,p(4,88),p(44,97),.42);bar(K,p(44,97),p(54,89.4),.42);bar(K,p(4,87.7),p(40,92.2),.3);for(const d of[14,24,34])bar(K,p(d,87.2+(d-4)*.128),p(d+5,88+(d+1)*.225),.24);bar(K,p(44,92),p(44,97),.3);for(const[y,q]of[[66,77],[77,89]]){bar(K,p(54,y),p(46,q),.3);bar(K,p(54,q),p(46,q),.3)}});for(const[d,y]of[[54,77],[54,66],[44,97],[54,89.4]])bar(K,pv(46+d,-26,y),pv(46+d,46,y),.34)});
seats(SW,.5,63.3,30,80);strip(SW,43,'g',43,73,17);strip(SW,43,73,43,84,43);strip(SW,43.12,75,43.12,77.4,22);strip(SW,43.12,79.4,43.12,81.4,22);strip(SW,3,86,30,87,8);strip(SW,3,85.1,30,86.1,9);strip(SW,30,87,45,84.4,8);strip(SW,3,85.1,3,86,33);strip(SW,45,83.5,45,84.5,33);mk(33,K=>{for(const s of arc(46,46,0,1,7))bar(K,V(...at(s,45,gr(s,45)-1)),V(...at(s,45,84)),.5)});
// the great end walls, where the tall stands stop
for(const[s,f]of[[M_[0],[49.5,null]],[L_.at(-1),[null,-29.5]]])for(const[d0,y0,d1,y1]of[[0,63,22,72],[22,75,40,87],[40,90,58,101]]){const q=(d,y)=>f[0]!=null?P(f[0],46+d,y):P(-64-d,f[1],y);quad4(q(d0,y0-6),q(d1,y1-6),q(d0,y0+1.6),q(d1,y1+1.6),43);quad4(q(d0,56),q(d1,56),q(d0,y0-5),q(d1,y1-5),43)}
{const q=(d,y)=>P(49.6,46+d,y),r=(d,y)=>P(-64-d,-29.6,y);for(const w of[q,r])quad4(w(40,91),w(66,72),w(47,104),w(66,104),17)}
// lettering: seats in the East Stand, and the name over the Gallowgate
const F_={S:'01111,10000,01110,00001,11110',T:'11111,00100,00100,00100,00100',J:'00111,00010,00010,10010,01100',A:'01110,10001,11111,10001,10001',M:'10001,11011,10101,10001,10001',E:'11111,10000,11110,10000,11111',P:'11110,10001,11110,10000,10000',R:'11110,10001,11110,10010,10001',K:'10001,10010,11100,10010,10001',N:'10001,11001,10101,10011,10001',W:'10001,10001,10101,11011,10001',C:'01111,10000,10000,10000,01111',L:'10000,10000,10000,10000,11111',"'":'00100,00100,00000,00000,00000',' ':'0,0,0,0,0'};
const word=(t,f)=>{const n=t.length*6-1;[...t].forEach((ch,k)=>F_[ch].split(',').forEach((row,j)=>{let i=0;while(i<row.length){if(row[i]!='1'){i++;continue}let e=i;while(row[e]=='1')e++;f((k*6+i)/n-.5,(k*6+e)/n-.5,4-j,5-j);i=e}}))};
word('NEWCASTLE',(x0,x1,j0,j1)=>{const q=(x,j)=>{const d=6+j*2.6;return at({a:-9+x*84,b:-26,na:0,nb:-1},d,63.5+(d-.5)*12/23.5+.35)};quad4(q(x0,j0),q(x1,j0),q(x0,j1),q(x1,j1),33)});
word("ST JAMES' PARK",(x0,x1,j0,j1)=>{const q=(x,j)=>P(100.6,10-x*56,79.5+j*1.05);quad4(q(x0,j0),q(x1,j0),q(x0,j1),q(x1,j1),24)});
{const q=(b,y)=>P(100.4,b,y);quad4(q(40.5,78.6),q(-20.5,78.6),q(40.5,85.8),q(-20.5,85.8),33)}}
// ---------- Monument Metro: stairs down from the pavement ----------
for(const[x,z,dx,dz]of D.mstairs){const l=Math.hypot(dx,dz),ux=dx/l,uz=dz/l,g=ground2(x,z)+.05,Q=(t,s,y)=>[x+ux*t-uz*s,g+y,z+uz*t+ux*s],w=2,L=9,D0=4.6;
for(let i=0;i<18;i++){const t=i*.36,y=-i*.2;quad4(Q(t,-w,y),Q(t,w,y),Q(t+.36,-w,y),Q(t+.36,w,y),i%6==5?43:9);quad4(Q(t+.36,-w,y),Q(t+.36,w,y),Q(t+.36,-w,y-.2),Q(t+.36,w,y-.2),5)}
quad4(Q(6.4,-w,-3.6),Q(6.4,w,-3.6),Q(L,-w,-3.6),Q(L,w,-3.6),5);for(const s of[-w,w])quad4(Q(-.1,s,-D0),Q(L,s,-D0),Q(-.1,s,.1),Q(L,s,.1),21);quad4(Q(L,-w,-D0),Q(L,w,-D0),Q(L,-w,.1),Q(L,w,.1),24);quad4(Q(L-.05,-w,-1.25),Q(L-.05,w,-1.25),Q(L-.05,-w,-.55),Q(L-.05,w,-.55),32);
// granite parapet, handrails and the yellow sign
const K=new Kit;for(const s of[-1,1]){K.beam(V(...Q(-.4,s*(w+.25),.5)),V(...Q(L+.4,s*(w+.25),.5)),.45,1.15)}K.beam(V(...Q(L+.25,-w-.4,.5)),V(...Q(L+.25,w+.4,.5)),.45,1.15);for(const q of K.g)put(q,46);
const H=new Kit;for(const s of[-1.75,0,1.75])H.beam(V(...Q(0,s,.95)),V(...Q(6.4,s,-2.6)),.08,.08);H.beam(V(...Q(0,0,0)),V(...Q(0,0,.95)),.08,.08);for(const q of H.g)put(q,33);
const S=new Kit;S.beam(V(...Q(L+.3,w+1,0)),V(...Q(L+.3,w+1,3.6)),.16,.16);for(const q of S.g)put(q,24);const p=Q(L+.3,w+1,0);box6(p[0],p[1]+3.3,p[2],1.1,1.1,1.1,32);box6(p[0],p[1]+3.62,p[2],1.14,.3,1.14,24)}
// ---------- the seam between two sheets of ground beside the castle, filled from underneath ----------
{const h=(x,z)=>ground2(x,z)-.06,s=1.2;for(let x=-334;x<-300;x+=s)for(let z=-108;z<-48;z+=s){const q=[[x,z],[x,z+s],[x+s,z],[x+s,z+s]].map(([a,b])=>[a,h(a,b),b]),y=q.map(p=>p[1]);if(Math.max(...y)<27.2&&Math.max(...y)-Math.min(...y)<.7)quad4(...q,10)}}
// ---------- a few steps where a walkway stops just above sloping ground ----------
for(const q of D.foot){const n=q.length;for(const[i,j]of[[0,3],[n-3,n-6]]){const x=q[i],y=q[i+1],z=q[i+2],l=Math.hypot(x-q[j],z-q[j+2])||1,ux=(x-q[j])/l,uz=(z-q[j+2])/l,d=y-ground2(x+ux*2.4,z+uz*2.4);if(d<.25||d>2.2||x==30.6)continue;
for(let k=1,t=1.7;k<17;k++,t+=.42){const X=x+ux*t,Z=z+uz*t,Y=y-.17*k,g=ground2(X,Z);if(Y<g+.05)break;const K=new Kit;K.beam(V(X,(Y+g-1)/2,Z),V(X+ux*.44,(Y+g-1)/2,Z+uz*.44),3.2,Y-g+1);for(const w of K.g)put(w,k%2?43:13)}}}
// ---------- cafes, bars and front doors round the foot of 55 Degrees North ----------
{const q=D.swanfront;let n=0;for(let i=0;i<q.length-1;i++){const[x,z]=q[i],[X,Z]=q[i+1],L=Math.hypot(X-x,Z-z),ux=(X-x)/L,uz=(Z-z)/L,m=Math.max(1,Math.floor(L/6.2)),w=L/m,ox=-uz,oz=ux,sg=((x+X)/2+ox*3+168)**2+((z+Z)/2+oz*3+395)**2>((x+X)/2-ox*3+168)**2+((z+Z)/2-oz*3+395)**2?1:-1;
for(let k=0;k<m;k++,n++){const p=(t,d,y)=>[x+ux*(k*w+t)+ox*sg*d,y,z+uz*(k*w+t)+oz*sg*d],c=p(w/2,1,0),g=ground2(c[0],c[2]),col=[24,16,31,24,32,17][n%6],B=(t0,t1,y0,y1,d0,d1,s)=>{const K=new Kit,a=p(t0,(d0+d1)/2,g+(y0+y1)/2),b=p(t1,(d0+d1)/2,g+(y0+y1)/2);K.beam(V(...a),V(...b),d1-d0,y1-y0);for(const e of K.g)put(e,s)};
B(.25,w-.25,-.6,3.3,.02,.22,24);B(.5,w*.36,.7,2.9,.2,.3,23);B(w*.64,w-.5,.7,2.9,.2,.3,23);B(w*.41,w*.59,0,2.7,.2,.34,n%2?23:col);B(.1,w-.1,3.1,3.9,.1,.5,col);if(n%3==0)B(w*.3,w*.7,3,3.2,.1,1.9,33)}}}
// ---------- the edges of the station's sheet of ground, backed so no crack shows ----------
{const f=D.cuts.find(c=>c.n=='wall'),ok=(i,j)=>i>=0&&j>=0&&i<f.nx&&j<f.nz&&f.h[j*f.nx+i]>-900,r=2.1;for(let j=0;j<f.nz;j++)for(let i=0;i<f.nx;i++){if(!ok(i,j)||(ok(i-1,j)&&ok(i+1,j)&&ok(i,j-1)&&ok(i,j+1)))continue;const x=f.x+i*f.s,z=f.z+j*f.s,q=[[x-r,z-r],[x-r,z+r],[x+r,z-r],[x+r,z+r]].map(([a,b])=>[a,ground2(a,b)-.05,b]),y=q.map(p=>p[1]);if(Math.max(...y)-Math.min(...y)<.8)quad4(...q,10)}}
