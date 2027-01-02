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
