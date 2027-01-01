"""Makes the page that loads the city in squares, from the finished page of the ordinary model: the part that draws buildings is taken out, and stream.js put in its place."""
import os,json,re
H=os.path.dirname(os.path.abspath(__file__));s=open(H+'/site/index.html').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]);s=s.replace(a,b)
r('<script type="module">','<script type="module">\nconst PAGE0=performance.timeOrigin?0:performance.now(),WORK='+json.dumps(open(H+'/work.js').read())+';')
# data
a=s.index("const[D,...pics]=await");b=s.index("U.ground.value=pics[0]",a)
s=s[:a]+"""const[D,...pics]=await Promise.all([new Promise((ok,no)=>{const w=new Worker(URL.createObjectURL(new Blob([WORK],{type:'text/javascript'})));w.onmessage=e=>{w.terminate();e.data.core?ok(e.data.core):no()};w.postMessage({id:0,u:new URL('core.bin',location.href).href})}),...['over_a.webp','over_b.webp','over_c.webp'].map(pic)]).catch(()=>{$('msg').textContent='The city did not load. Try reloading the page.';throw 0});
"""+s[b:]
a=s.index("land=new Float32Array(HW*HH)");b=s.index("const ground2=(x,z)=>",a);s=s[:a]+"land=D.land,roofs=D.roofs;\n"+s[b:]
r('const sc=new T.Scene,F={};','const sc=new T.Scene,F=Object.fromEntries(Object.entries(D.F).map(([k,v])=>[k,V(...v)]));')
# the drawing of the city itself
a=s.index("// geometry goes into tiles so that");b=s.index("const tb=tyne(ground)");c=s.index("// where the sheet is cut: the ground in section");d=s.index("// parked cars and people stand still, so they go into pieces")
fr=s[s.index('const roads=[];for(const e of D.net)'):s.index('const gx1=x=>')]
s=s[:a]+fr+"const gx1=x=>Math.max(X0,Math.min(X1,x)),gz1=z=>Math.max(Z0,Math.min(Z1,z));const hash=(x,z)=>{const s=Math.sin(x*12.9898+z*78.233)*43758.5453;return s-Math.floor(s)};\n"+s[b:c]+open(H+'/stream.js').read()+s[d:]
r("$('msg').remove();","");r("thin();cam.updateMatrixWorld();","thin();if(!LD.first)return;cam.updateMatrixWorld();");r("U.look.value,lodK].join()","U.look.value,lodK,fresh].join()");r("window.__sc=sc;","window.__sc=sc;window.__ld={LD,segs,D};")
r("$('v').append(ren.domElement);","$('v').append(ren.domElement);ren.domElement.style.cssText='opacity:0;transition:opacity .5s';")
r("let show=true;$('names').onclick","{const c=[(CUT[0]+CUT[2])/2,(CUT[1]+CUT[3])/2];for(const[x,z]of[[c[0],CUT[1]],[CUT[2],c[1]],[c[0],CUT[3]],[CUT[0],c[1]]]){const e=document.createElement('span');e.textContent='Rough sketch beyond this line';e.className='rim';$('tags').append(e);tags.push({e,p:V(x,ground2(x,z)+12,z)})}}\nlet show=true;$('names').onclick")
r('#bare{position:sticky','#tags .rim{background:#7b2f2b;color:#fff}#bare{position:sticky')
r('</header>','<p id="test">Test copy, loading in pieces</p></header>')
r('</style>','#test{opacity:.75;font-size:13px!important}</style>')
open(H+'/out/index.html','w').write(s);print('page',len(s))
