import sys,http.server,threading,functools,os,gzip,time
from playwright.sync_api import sync_playwright
mode=sys.argv[1]
def serve(d,port):
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(s,*a): pass
        def do_GET(s):
            p=s.translate_path(s.path.split('?')[0]);p=p+'index.html' if p.endswith('/') else p
            if not os.path.exists(p): s.send_error(404);return
            b=open(p,'rb').read();z=p.endswith(('.json','.html','.js'));b=gzip.compress(b,6) if z else b;s.send_response(200)
            if z: s.send_header('content-encoding','gzip')
            s.send_header('content-type',{'html':'text/html; charset=utf-8','json':'application/json','webp':'image/webp','js':'text/javascript'}.get(p.split('.')[-1],'application/octet-stream'));s.send_header('cache-control','max-age=600');s.send_header('access-control-allow-origin','*');s.send_header('content-length',str(len(b)));s.end_headers()
            try: s.wfile.write(b)
            except Exception: pass
    http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Q,directory=d)).__class__
    h=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Q,directory=d));threading.Thread(target=h.serve_forever,daemon=True).start()
serve('/home/claude/node/node_modules/three',8170);serve('site',8171);serve('out',8172)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for name,port in(('live',8171),('test',8172)) if mode=='open' else(('test',8172),):
      for mb in((8,30) if mode=='open' else(20,)):
        c=b.new_context(viewport={'width':300,'height':220},reduced_motion='reduce' if mode=='open' else 'no-preference');g=c.new_page();g.on('pageerror',lambda e:print('E',e))
        def r(route):
            u=route.request.url
            if 'three@0.170.0/' in u: route.fulfill(path='/home/claude/node/node_modules/three/'+u.split('three@0.170.0/')[1],content_type='text/javascript')
            elif '127.0.0.1' in u: route.continue_()
            else: route.abort()
        g.route('**cdn.jsdelivr.net/**',r);g.route('**google**',lambda q:q.abort());g.add_init_script('window.__hold=1')
        s=c.new_cdp_session(g);s.send('Network.enable');s.send('Network.emulateNetworkConditions',dict(offline=False,latency=40,downloadThroughput=mb*125000,uploadThroughput=1e6))
        t=time.time();g.goto(f'http://127.0.0.1:{port}/',wait_until='commit');g.wait_for_function('window.__t',timeout=120000);tc=time.time()-t
        if name=='test': g.evaluate("(async()=>{while(!__ld.LD.first){__t.frame(.016);if(!__ld.LD.first)await new Promise(r=>setTimeout(r,20))}})()")
        else: g.evaluate("__t.frame(.016)")
        print(name,mb,'Mbit/s: first view',round(time.time()-t,1),'s','(code+data ready',round(tc,1),')',g.evaluate("window.__ld?(__ld.LD.b1/1e6).toFixed(1)+' MB':''"),flush=True)
        if mode=='fly':
            print(g.evaluate("""(async()=>{const out=[];let bare=0,rough=0,n=0,worst=0;const wait=ms=>new Promise(r=>setTimeout(r,ms));__t.release();
            const leg=async(a,b,sec,h)=>{for(let t=0;t<sec;t+=.05){const k=t/sec,x=a[0]+(b[0]-a[0])*k,z=a[1]+(b[1]-a[1])*k,dx=(b[0]-a[0]),dz=(b[1]-a[1]),l=Math.hypot(dx,dz);__t.cam.position.set(x,h,z);__t.ctl.target.set(x+dx/l*260,20,z+dz/l*260);const q=performance.now();__t.frame(.05);worst=Math.max(worst,performance.now()-q);
              const p=__t.eye.position;for(const s of __ld.segs){if(!s.m.B)continue;const d=Math.hypot(Math.max(0,Math.abs(p.x-s.x)-210),Math.max(0,Math.abs(p.z-s.z)-210));if(d>300)continue;n++;if(!s.lv.B?.ok){rough++;if(!s.lv.R?.ok)bare++}}await wait(50)}};
            await wait(10);await leg([-400,300],[1150,-900],12,110);await leg([1150,-900],[-2100,700],20,110);await leg([-2100,700],[-900,-1700],12,110);
            const g=__t.ren.info.memory;return JSON.stringify({squaresChecked:n,stillRough:rough,empty:bare,geometries:g.geometries,textures:g.textures,unique:(__ld.LD.bytes/1e6).toFixed(1),err:__ld.LD.err})})()"""))
        c.close()
