"""The 35 standard places in the ordinary model and in this one, side by side: how different are they?"""
import subprocess,sys,re,numpy as np
from PIL import Image,ImageFilter
V=[v for v in re.findall(r"'([^']+)'|\"([^\"]+)\"",'') ]
names=["City centre","St James' Park","Grey's Monument"]+"Tyne Bridge|Millennium Bridge|Swing Bridge|High Level Bridge|Central Station|Monument Metro|Haymarket Metro|St James Metro|Manors Metro|Jesmond Metro|Gateshead Metro|Gateshead Stadium Metro|Royal Victoria Infirmary|Newcastle University|Northumbria University|Castle Keep|St Nicholas Cathedral|Theatre Royal|The Glasshouse|Baltic|Discovery Museum|Hancock Museum|Centre for Life|Civic Centre|Bessie Surtees House|The Guildhall|Town wall|Keelmen’s Hospital|Holy Jesus Hospital|Laing Art Gallery|Dunston Staiths|From above".split('|')
a=['@'+n for n in names];import os;e={**os.environ,'bare':'1'}
p=[subprocess.Popen(['python3','ph.py',d,'-',str(q),*a],env=e,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL) for d,q in(('site',8161),('out',8162))]
for x in p: print(x.communicate()[0].decode()[:600])
R=[]
for i,n in enumerate(names):
    A,B=[np.asarray(Image.open(f'/tmp/_{q}_{i}.png').convert('RGB').filter(ImageFilter.GaussianBlur(2)),float) for q in(8161,8162)];d=abs(A-B).max(2);R.append((round((d>28).mean()*100,2),n,i))
R.sort(reverse=True);print(R)
im=[]
for _,n,i in R[:5]: im.append(np.hstack([np.asarray(Image.open(f'/tmp/_{q}_{i}.png').convert('RGB')) for q in(8161,8162)]))
Image.fromarray(np.vstack(im)).save('/tmp/cmp.jpg',quality=82)
