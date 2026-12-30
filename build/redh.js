function redheugh(b){const g=mid(b),{L,y,g:gd}=g.userData,K=new Kit,R=new Kit,p=[21,181];
  // the deck follows the survey: straight over the river, then bending left into Scotswood Road at the Newcastle end
  const O=b.o,off=u=>{const t=u+L/2;let i=0;while(i<O.length-2&&t>O[i+1][0])i++;const[a,A]=O[i],[c,C]=O[i+1];return-(A+(C-A)*(t-a)/(c-a))},dep=u=>2.8+5.5*Math.max(0,...p.map(q=>1-Math.abs(u-q)/60))**2;
  const us=[];for(let t=O[0][0];t<L;t+=t<110?4:16)us.push(t-L/2);us.push(L/2);const at=us.map((u,i)=>{const a=us[Math.max(0,i-1)],c=us[Math.min(us.length-1,i+1)],dz=(off(c)-off(a))/(c-a),q=Math.hypot(1,dz);return{u,z:off(u),nx:-dz/q,nz:1/q,y:y(u)+(i?.04:-.25)}}),P=(k,o,h)=>V(k.u+k.nx*o,k.y+h,k.z+k.nz*o);
  const bag=()=>{const v=[];return{v,q4(a,b,c,d){for(const t of[a,b,c,b,d,c,a,c,b,b,c,d])v.push(t.x,t.y,t.z)}}},ro=bag(),st=bag();
  for(let i=0;i<at.length-1;i++){const a=at[i],c=at[i+1],W=8;ro.q4(P(a,-W,0),P(a,W,0),P(c,-W,0),P(c,W,0));
    for(const s of[-W,W]){st.q4(P(a,s,-.9),P(c,s,-.9),P(a,s,1.05),P(c,s,1.05));const t=s*.965;st.q4(P(a,t,0),P(c,t,0),P(a,t,1.05),P(c,t,1.05));st.q4(P(a,s,1.05),P(c,s,1.05),P(a,t,1.05),P(c,t,1.05))}
    const da=-.9-dep(a.u),dc=-.9-dep(c.u);st.q4(P(a,-W,-.9),P(a,W,-.9),P(c,-W,-.9),P(c,W,-.9));for(const s of[-4.5,4.5])st.q4(P(a,s,da),P(c,s,dc),P(a,s,-.9),P(c,s,-.9));st.q4(P(a,-4.5,da),P(a,4.5,da),P(c,-4.5,dc),P(c,4.5,dc))}
  {const a=at[0];for(const s of[-8,8])st.q4(P(a,s,-3),P(at[3],s,-3),P(a,s,-.9),P(at[3],s,-.9))}
  for(let u=-250;u<L/2-20;u+=1){if(!p.includes(u)&&!((u+250)%62==0&&(u<-30||u>240)))continue;const h=Math.max(-6,gd(u)-3),t=y(u)-1-dep(u),w=off(u);if(t>gd(u)+3&&(p.includes(u)||[-3.5,0,3.5].every(z=>free(g.position.x+u*Math.cos(g.rotation.y)+(z+w)*Math.sin(g.rotation.y),g.position.z-u*Math.sin(g.rotation.y)+(z+w)*Math.cos(g.rotation.y),1.5,t))))K.box(u,h,w,p.includes(u)?6:3,t-h+.5,p.includes(u)?9:7)}
  const mk=(b_,m_)=>{const k=new T.BufferGeometry;k.setAttribute('position',new T.Float32BufferAttribute(b_.v,3));k.computeVertexNormals();const q=new Kit;q.g.push(k);return q.mesh(m_)};
  g.add(K.mesh(pale),mk(ro,road),mk(st,pale));return g}