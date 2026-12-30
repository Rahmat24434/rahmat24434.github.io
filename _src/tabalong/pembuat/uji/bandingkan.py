import sys,numpy as np
from PIL import Image
for n in sys.argv[1:]:
    a=np.asarray(Image.open(f'/tmp/s_ab_{n}_baru.png').convert('RGB')).astype(int); b=np.asarray(Image.open(f'/tmp/s_ab_{n}_lama.png').convert('RGB')).astype(int); d=np.abs(a-b).max(2); print(n,'rata',round(float(d.mean()),3),'>8:',int((d>8).sum()),'>30:',int((d>30).sum()),'maks',int(d.max())); Image.fromarray(np.clip(d*8,0,255).astype('u1')).save(f'/tmp/s_ab_{n}_beda.png')
