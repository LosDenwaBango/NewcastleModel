"""Survey heights and ordinary OpenStreetMap views for the parts added to the map, laid in the model's own frame. Run by hand: python3 frames.py moor|heaton. Needs the survey tiles and the views; writes G.npy, S.npy, osm.png and meta.json for that part."""
import numpy as np,cv2,json,glob,sys,os
sys.path.insert(0,'/home/claude/seg')
from pyproj import Transformer
s=.4284906;m=json.load(open('/home/claude/city3/meta.json'));n=256*2**18*.8;Cw=2*np.pi*6378137;t_=Transformer.from_crs(3857,27700,always_xy=True)
def osgb(x,z):                       # model metres to the National Grid
    u=np.asarray(x,float)/s+m['CX']+m['x0'];v=np.asarray(z,float)/s+m['CY']+m['y0'];return t_.transform(u/n*Cw-Cw/2,Cw/2-v/n*Cw)
def lay(win,x0,z0,x1,z1,st):         # part of a survey sheet (420-430 km E, 560-570 km N) on a grid in model metres, 2.4 m lower as the model is
    gx=np.linspace(x0,x1,40);gz=np.linspace(z0,z1,40);X,Z=np.meshgrid(gx,gz);E,N=osgb(X,Z);P=np.c_[np.ones(X.size),X.ravel(),Z.ravel(),X.ravel()*Z.ravel()]
    a=np.linalg.lstsq(P,E.ravel()-420000,rcond=None)[0];b=np.linalg.lstsq(P,570000-N.ravel(),rcond=None)[0]
    x=np.arange(x0,x1,st)[None];z=np.arange(z0,z1,st)[:,None];return cv2.remap(win,(a[0]+a[1]*x+a[2]*z+a[3]*x*z-.5).astype(np.float32),(b[0]+b[1]*x+b[2]*z+b[3]*x*z-.5).astype(np.float32),1)-2.4
V={'moor':dict(box=(-3190,-3590,-180,-1430),v=[('1adrf9',-2660,-3280),('kcdyd5',-2660,-2690),('mlz5nz',-2660,-2100),('zh31tw',-2660,-1790),('2y4uf8',-1700,-3280),('i565dw',-1700,-2690),('7010a2',-1700,-2100),('0fy8aq',-1700,-1790),('d4dg96',-740,-3280),('pfeau2',-740,-2690),('ymbl2m',-740,-2100),('cw1a51',-740,-1790)]),
   'heaton':dict(box=(1190,-1830,2420,-650),v=[('7thpfs',1790,-1530),('0l3cyz',1790,-960)])}
if __name__=='__main__':
    import sketch
    k=sys.argv[1];x0,z0,x1,z1=V[k]['box'];O=f'/home/claude/city5/{k}/';os.makedirs(O,exist_ok=True)
    for nm,q in(('G','dtm'),('S','dsm')):
        w=sketch.whole(q);bad=np.isnan(w);a=lay(np.where(bad,-99,w).astype(np.float32),x0,z0,x1,z1,s)
        if nm=='S': a=np.where(a<-20,g,a)
        else: g=a
        np.save(O+nm+'.npy',a.astype(np.float32));print(nm,a.shape,'missing',(a<-20).mean())
    H,W=a.shape;json.dump(dict(CX=-x0/s,CY=-z0/s,W=W,H=H),open(O+'meta.json','w'));M=np.full((H,W,3),255,np.uint8);got=np.zeros((H,W),bool)
    for c,x,z in V[k]['v']:
        im=cv2.imread(glob.glob(f'/tmp/claude-tool-results/*/*-{c}-*.png')[0]);h,w=im.shape[:2];f=w/1920;px=s*2*.8/f       # metres in one pixel of the picture
        ok=np.ones((h,w),np.uint8);ok[:46]=0;ok[:86,:282]=0;ok[46:335,1490:]=0;ok[770:,1175:]=0;ok[750:,:80]=0;ok[:,-3:]=0;ok[-3:]=0
        T=np.float32([[px/s,0,(x-x0)/s-w/2*px/s],[0,px/s,(z-z0)/s-(h+55*f)/2*px/s]])
        I=cv2.warpAffine(im,T,(W,H),flags=cv2.INTER_CUBIC);K=cv2.warpAffine(ok,T,(W,H),flags=0)>0
        if (K&got).any():
            r=K&got;ys,xs=np.where(r);q=np.s_[ys.min():ys.max(),xs.min():xs.max()];best=min((float(np.minimum(np.abs(np.roll(I[q][...,1].astype(int),(dy,dx),(0,1))-M[q][...,1])[::4,::4],60)[r[q][::4,::4]].mean()),dx,dy) for dx in range(-8,9) for dy in range(-8,9));print(c,(w,h),'nudge',best);T[:,2]+=best[1:];I=cv2.warpAffine(im,T,(W,H),flags=cv2.INTER_CUBIC);K=cv2.warpAffine(ok,T,(W,H),flags=0)>0
        q=K&~got;M[q]=I[q];got|=K
    print('covered',got.mean());cv2.imwrite(O+'osm.png',M)
