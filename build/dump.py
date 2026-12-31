"""Take every upward-facing surface out of the finished page, so roads can be checked against what is really drawn."""
import sys,http.server,threading,functools,os,base64
import numpy as np
from playwright.sync_api import sync_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='site');H.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8131),H);threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':300,'height':200},reduced_motion='reduce')
    def r(route):
        u=route.request.url
        if 'three@0.170.0/' in u: route.fulfill(path='/home/claude/node/node_modules/three/'+u.split('three@0.170.0/')[1],content_type='text/javascript')
        elif '127.0.0.1' in u: route.continue_()
        else: route.abort()
    g.route('**/*',r);g.add_init_script('window.__hold=1');g.on('pageerror',lambda e:print('E',e))
    g.goto('http://127.0.0.1:8131/');g.wait_for_function('window.__t',timeout=90000)
    print(g.evaluate('''()=>{const o=[],info={};__t.sc_.updateMatrixWorld(true);__t.sc_.traverse(m=>{if(!m.isMesh||m.isInstancedMesh)return;const G=m.geometry,P=G.attributes.position;info[Object.keys(G.attributes)+(G.index?'i':'')]=(info[Object.keys(G.attributes)+(G.index?'i':'')]||0)+1;const I=G.index,n=I?I.count:P.count,e=m.matrixWorld.elements,sl=G.attributes.slot||G.attributes.s||null;const v=k=>{const i=I?I.getX(k):k,x=P.getX(i),y=P.getY(i),z=P.getZ(i);return[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]};for(let k=0;k<n;k+=3){const a=v(k),b=v(k+1),c=v(k+2),ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2],nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;if(Math.abs(ny)>.35*Math.hypot(nx,ny,nz)&&Math.abs(ny)>.02)o.push(...a,...b,...c)}});window.__d=new Float32Array(o);return JSON.stringify(info)+' '+o.length/9}''')[:1500])
    n=g.evaluate('__d.length');out=[]
    for i in range(0,n,3000000): out.append(np.frombuffer(base64.b64decode(g.evaluate('i=>{const b=new Uint8Array(__d.slice(i,i+3000000).buffer);let s="";for(let k=0;k<b.length;k+=32768)s+=String.fromCharCode(...b.subarray(k,k+32768));return btoa(s)}',i)),'<f4'))
    np.save('/tmp/tri.npy',np.concatenate(out).reshape(-1,3,3))
