"""Runs the finished model once and writes out every ready-made piece of it, tile by tile (raw/*.bin, raw/index.json)."""
import http.server,threading,functools,os,json,sys
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__));src=os.path.join(here,'site');out=os.path.join(here,'raw')
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=src,**k)
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path!='/': return super().do_GET()
        h=open(os.path.join(src,'index.html')).read();a='window.__sc=sc;';assert h.count(a)==1
        h=h.replace(a,a+'window.__bk={fixed,land,roofs,chim,stands,topcars,HW,HH,F,D};').encode();s.send_response(200);s.send_header('content-type','text/html; charset=utf-8');s.end_headers();s.wfile.write(h)
    def do_POST(s):
        n=int(s.headers['content-length']);open(os.path.join(out,os.path.basename(s.path)),'wb').write(s.rfile.read(n));s.send_response(200);s.end_headers()
for f in os.listdir(out): os.remove(os.path.join(out,f))
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8141),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
JS='''async()=>{const t=__t,w=new Map(t.lod.map(l=>[l.m,l.w])),I=[];let i=0;
for(const m of t.sc_.children){const g=m.geometry;if(!(m.isMesh&&!m.isInstancedMesh&&g&&g.attributes.cnt&&g.attributes.normal.array instanceof Int16Array))continue;
const a=g.attributes,n=a.position.count,ix=Uint32Array.from(g.index.array),q=__bk.fixed.find(l=>l.m==m),e={x:q.x,z:q.z,f:i+++'.bin',n,m:ix.length,w:w.get(m)||'',kind:m.material.defines.KIND,edge:m.material.defines.EDGE||0};
const L=[a.position.array,a.cell.array,a.seed.array,ix,a.normal.array,a.cnt.array,a.slot.array];let s=0;for(const x of L)s+=x.byteLength;const b=new Uint8Array(s);let o=0;for(const x of L){b.set(new Uint8Array(x.buffer,x.byteOffset,x.byteLength),o);o+=x.byteLength}
await fetch('/'+e.f,{method:'POST',body:b});I.push(e)}const k=__bk;
const kids=t.sc_.children,last=kids.findIndex(m=>m.type=='Group'&&kids.indexOf(m)>=0),grp=kids.map((m,k)=>m.type=='Group'?k:-1).filter(k=>k>=0),jet=grp[grp.length-1]+1;let odd=0;
for(const[k,m]of kids.entries()){const g0=m.geometry;if(!m.isMesh||m.isInstancedMesh||k==jet||!g0.attributes.slot||g0.attributes.normal.array instanceof Int16Array)continue;m.updateMatrixWorld();const g=g0.clone().applyMatrix4(m.matrixWorld),a=g.attributes,n=a.position.count,ix=g.index?Uint32Array.from(g.index.array):Uint32Array.from({length:n},(_,i)=>i),F=(q,s)=>Float32Array.from({length:n*s},(_,i)=>q?q.array[i]:0),N=new Int16Array(n*4);for(let i=0;i<n;i++)for(let j=0;j<3;j++)N[i*4+j]=Math.round(a.normal.array[i*3+j]*32767);
const L=[F(a.position,3),F(a.cell,2),F(a.seed,1),ix,N,Int16Array.from(F(a.cnt,2)),Uint8Array.from(F(a.slot,1))];let s=0;for(const x of L)s+=x.byteLength;const b=new Uint8Array(s);let o=0;for(const x of L){b.set(new Uint8Array(x.buffer,x.byteOffset,x.byteLength),o);o+=x.byteLength}const e={f:'odd'+odd+++'.bin',n,m:ix.length,w:'',kind:m.material.defines.KIND,edge:m.material.defines.EDGE||0,x:null,z:null};await fetch('/'+e.f,{method:'POST',body:b});I.push(e)}
await fetch('/land.f4',{method:'POST',body:k.land});await fetch('/roofs.f4',{method:'POST',body:k.roofs});await fetch('/small.json',{method:'POST',body:JSON.stringify({chim:k.chim,stands:k.stands,folk:k.D.folk,parked:k.D.parked,net:k.D.net,tracks:k.D.tracks,hid:k.D.hid,bo:k.D.bo,nn:k.D.nn,topcars:k.topcars,F:Object.fromEntries(Object.entries(k.F).map(([a,v])=>[a,[v.x,v.y,v.z]])),HW:k.HW,HH:k.HH})});return JSON.stringify(I)}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':600,'height':400},reduced_motion='reduce');g.on('pageerror',lambda e:print('E',e))
    def r(route):
        u=route.request.url
        if 'three@0.170.0/' in u: route.fulfill(path='/home/claude/node/node_modules/three/'+u.split('three@0.170.0/')[1],content_type='text/javascript')
        elif '127.0.0.1' in u: route.continue_()
        else: route.abort()
    g.route('**/*',r);g.add_init_script('window.__hold=1');g.goto('http://127.0.0.1:8141/');g.wait_for_function('window.__t',timeout=90000)
    open(os.path.join(out,'index.json'),'w').write(g.evaluate(JS));b.close()
