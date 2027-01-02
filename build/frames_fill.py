"""A coarse 24 m lie of the land for the corners of the sheet that are only sketched, run by hand once; writes fill.json."""
import json,sys,numpy as np,cv2
import frames;import sketch
w=sketch.whole('dtm');w=np.where(np.isnan(w),0,w).astype(np.float32);w=cv2.blur(w,(15,15));x0,z0=-3300,-3700;a=frames.lay(w,x0,z0,2520,1400,24.);json.dump(dict(x=x0,z=z0,st=24,nx=a.shape[1],nz=a.shape[0],h=[int(round(float(v)*10)) for v in a.ravel()]),open('fill.json','w'),separators=(',',':'));print(a.shape,a.min(),a.max())
