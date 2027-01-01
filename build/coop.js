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
