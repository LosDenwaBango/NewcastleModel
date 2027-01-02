// ---------- shops on the ends of Arthur's Hill's terraces
D.shopend.forEach(([ax,az,bx,bz,g],i)=>{const F=front([ax,az],[bx,bz]);shopf(F,.1,F.L-.1,.06,[31,16,59,32,12,62,24,76][i%8],{h:3.1})});
