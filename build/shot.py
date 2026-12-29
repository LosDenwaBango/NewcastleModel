import sys,http.server,threading,functools,os
from playwright.sync_api import sync_playwright
os.chdir('/home/claude/lowry')
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='site');H.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8127),H);threading.Thread(target=s.serve_forever,daemon=True).start()
W,Hh=int(sys.argv[1]),int(sys.argv[2])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':W,'height':Hh},reduced_motion=__import__('os').environ.get('RM','reduce'))
    g.on('console',lambda m:print('C',m.text[:1200]));g.on('pageerror',lambda e:print('E',e))
    def r(route):
        u=route.request.url
        if 'three@0.170.0/' in u: route.fulfill(path='/home/claude/node/node_modules/three/'+u.split('three@0.170.0/')[1],content_type='text/javascript')
        elif '127.0.0.1' in u: route.continue_()
        else: route.abort()
    g.route('**/*',r);g.add_init_script('window.__hold=1')
    g.goto('http://127.0.0.1:8127/');g.wait_for_function('window.__t',timeout=60000)
    for a in sys.argv[3:]:
        n,js=a.split('=',1)
        g.evaluate(js+';__t.frame();__t.frame()');g.screenshot(path=n+'.jpg',type='jpeg',quality=80,timeout=90000);print(n)
    print(g.evaluate('JSON.stringify(__t.ren.info.render)'))
