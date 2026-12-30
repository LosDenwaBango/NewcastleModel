import http.server,threading,functools,sys
from playwright.sync_api import sync_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='site');H.log_message=lambda *a:None
s=http.server.ThreadingHTTPServer(('127.0.0.1',8125),H);threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for name,w,h in(('desktop',1000,650),('phone',390,780)):
        g=b.new_page(viewport={'width':w,'height':h},reduced_motion='reduce');errs=[]
        g.on('pageerror',lambda e:errs.append(str(e)));g.on('console',lambda m:errs.append(m.text[:200]) if m.type=='error' and 'ERR_FAILED' not in m.text else None)
        def r(route):
            u=route.request.url
            if 'three@0.170.0/' in u: route.fulfill(path='/home/claude/node/node_modules/three/'+u.split('three@0.170.0/')[1],content_type='text/javascript')
            elif '127.0.0.1' in u: route.continue_()
            else: route.abort()
        g.route('**/*',r);g.add_init_script('window.__hold=1');g.goto('http://127.0.0.1:8125/');g.wait_for_function('window.__t',timeout=90000)
        g.evaluate('document.documentElement.classList.remove("night")');F=lambda n=1:g.evaluate('n=>{for(let i=0;i<n;i++)__t.frame()}',n)
        F(2);views=g.locator('#views button:not(#bare)').all_inner_texts();pos=set()
        for i,v in enumerate(views):
            g.evaluate("i=>document.querySelectorAll('#views button:not(#bare)')[i].click()",i);F(1);pos.add(g.evaluate("__t.cam.position.toArray().map(Math.round).join()"))
        print(name,'views',len(views),'distinct',len(pos))
        for k,i,ax in(('tilt','Millennium Bridge','x'),('swing','Swing Bridge','y')):
            g.evaluate("n=>[...document.querySelectorAll('#views button:not(#bare)')].find(b=>b.textContent==n).click()",i)
            g.evaluate("k=>document.getElementById(k).click()",k);F(2);a=g.evaluate("([k,x])=>__t.mv[k][0].rotation[x]",[k,ax])
            g.screenshot(path=f'k_{name}_{k}.jpg',type='jpeg',timeout=120000)
            g.evaluate("k=>document.getElementById(k).click()",k);F(2);print(' ',k,'open',round(a,2),'closed',round(g.evaluate("([k,x])=>__t.mv[k][0].rotation[x]",[k,ax]),2))
        g.evaluate("document.querySelectorAll('#views button:not(#bare)')[0].click()")
        for k in('night','names','life'):
            g.evaluate("k=>document.getElementById(k).click()",k)
        F(2);print('  night',g.evaluate("document.documentElement.classList.contains('night')"),'names hidden',g.evaluate("getComputedStyle(document.getElementById('tags')).display"))
        g.screenshot(path=f'k_{name}_night.jpg',type='jpeg',timeout=120000)
        g.evaluate("document.getElementById('night').click()")
        print('  traffic',g.evaluate('''()=>{const t0=performance.now();let bad=0,wet=0,n=0,jump=0;const prev=new Map;for(let k=0;k<6000;k++){__t.drive(.1);if(k%50==0)for(const f of __t.fleet)for(const c of f.c){n++;if(!Number.isFinite(c.q.x+c.q.y+c.q.z+c.q.a))bad++;if(c.q.y<.7)wet++;if(Math.abs(c.q.p)>.35)jump++}}return JSON.stringify({ms_per_step:+((performance.now()-t0)/6000).toFixed(2),checks:n,bad,wet,tipped:jump,triangles:__info})}'''))
        print('  trains',g.evaluate('''()=>{let bad=0,n=0,off=0,seen=0;const m=__t.stock[0].o.matrix.clone();for(let k=0;k<4000;k++){__t.rolling(.25);if(k%20==0)for(const f of __t.stock)for(let i=0;i<f.n;i++){f.o.getMatrixAt(i,m);const e=m.elements;n++;if(!e.every(Number.isFinite))bad++;if(e[0]||e[2]){seen++;if(e[13]<20||e[13]>46)off++}}}return JSON.stringify({checks:n,shown:seen,bad,wrong_height:off})}'''))
        for v in('Central Station','Castle Keep'):
            g.evaluate("n=>[...document.querySelectorAll('#views button:not(#bare)')].find(b=>b.textContent==n).click()",v);F(2);g.screenshot(path=f'k_{name}_{v.split()[0]}.jpg',type='jpeg',timeout=120000)
        print('  sideways overflow',g.evaluate("document.documentElement.scrollWidth>innerWidth"),'errors',errs);g.close()
