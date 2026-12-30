import json,sys,os
from PIL import Image
N=sys.argv[2].split(',') if len(sys.argv)>2 else list(json.load(open('/tmp/tinggi_alis.json'))); a=int(os.environ.get('A',0)); N=N[a:a+int(os.environ.get('B',35))]; w=int(os.environ.get('LB',222)); k=int(os.environ.get('K',7)); S=Image.new('RGB',(w*k,w*((len(N)+k-1)//k)))
for i,n in enumerate(N): S.paste(Image.open(f'/tmp/wj_{n}.png').convert('RGB').resize((w,w),Image.LANCZOS),(w*(i%k),w*(i//k)))
S.save(sys.argv[1],quality=88); print(N)
