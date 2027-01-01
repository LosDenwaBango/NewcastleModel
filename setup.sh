#!/bin/bash
# Recreates the working folders the build scripts expect, under /home/claude.
# Needs: python3 with numpy, opencv-python-headless, scipy, shapely; node (syntax check only).
set -e
R="$(cd "$(dirname "$0")" && pwd)"; W=/home/claude; mkdir -p $W/city2/site $W/city3
[ -e $W/lowry ] || ln -s "$R/build" $W/lowry
[ -e $W/lowry/site ] || ln -s "$R/docs/whole" $W/lowry/site
cp "$R/data/meta2.json" $W/city2/meta.json; cp "$R/data/meta3.json" $W/city3/meta.json; cp "$R/data/base2.html" $W/city2/site/index.html
python3 - "$R" <<'P'
import sys,cv2,numpy as np
for c in (2,3):
    for n in 'GS':
        b=cv2.imread(f'{sys.argv[1]}/data/{n}{c}.png',-1)
        a=(b.astype(np.float32)/100-50); a[b==0]=np.nan
        np.save(f'/home/claude/city{c}/{n}.npy',a)
P
echo "Ready. Now run: bash build/g.sh"
