import sys,http.server,threading,functools,os,time
from playwright.sync_api import sync_playwright
from PIL import Image
d,out,port=sys.argv[1],sys.argv[2],int(sys.argv[3]);W,Hh=[int(v) for v in os.environ.get('size','980,690').split(',')]
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=d)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Q,directory=d));threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    g=b.new_page(viewport={'width':W,'height':Hh},reduced_motion='reduce');g.on('pageerror',lambda e:print('E',e,getattr(e,'stack','')[:400]));g.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and print('C',m.text[:300]))
    def r(route):
        u=route.request.url
        if 'three@0.170.0/' in u: route.fulfill(path='/home/claude/node/node_modules/three/'+u.split('three@0.170.0/')[1],content_type='text/javascript')
        elif '127.0.0.1' in u: route.continue_()
        else: route.abort()
    g.route('**/*',r);g.add_init_script('window.__hold=1');g.goto(f'http://127.0.0.1:{port}/');g.wait_for_function('window.__t',timeout=90000)
    if 'stn' in os.environ: g.evaluate("document.getElementById('stname').click()")
    if 'night' in os.environ: g.evaluate("document.getElementById('night').click()")
    im=[]
    for i,v in enumerate(sys.argv[4:]):
        if v[0]=='@': g.evaluate(f"__t.go({v[1:]!r})")
        else: x=[float(a) for a in v.split()];g.evaluate(f"__t.release();__t.cam.position.set({x[0]},{x[1]},{x[2]});__t.ctl.target.set({x[3]},{x[4]},{x[5]});__t.ctl.update()")
        g.evaluate("(async()=>{for(let i=0;i<900;i++){__t.frame(.016);if(!window.__ld&&i>2)break;await new Promise(r=>setTimeout(r,15));if(window.__ld&&i>12&&__ld.LD.first&&!__ld.LD.want)break}__t.frame(.016)})()")
        if 'bare' in os.environ: g.evaluate("document.body.classList.add('bare')")
        f=f'/tmp/_{port}_{i}.png';g.screenshot(path=f);im.append(Image.open(f).convert('RGB'))
    if out!='-':
        n=len(im);c=2;S=Image.new('RGB',(W*c+4,(Hh+4)*((n+1)//2)),'white')
        for i,a in enumerate(im): S.paste(a,((i%2)*(W+4),(i//2)*(Hh+4)))
        S.save(out,quality=85)
    print(g.evaluate("window.__ld?JSON.stringify(__ld.LD):''"))
