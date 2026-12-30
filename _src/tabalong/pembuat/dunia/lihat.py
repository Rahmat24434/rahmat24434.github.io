import sys,json,pickle
sys.path.insert(0,'/home/claude/tabalong/dunia')
from dasar import *
from PIL import Image, ImageDraw
x0,y0,x1,y1=map(float,sys.argv[1:5]); k=float(sys.argv[5]); out=sys.argv[6]
W_,H_=int((x1-x0)*k),int((y1-y0)*k); c=Image.new('RGB',(W_,H_),(40,60,40))
for i in range(int((x0-X0)//CH),int((x1-X0)//CH)+1):
    for j in range(int((y0-Y0)//CH),int((y1-Y0)//CH)+1):
        try: s=Image.open(f'/home/claude/tabalong/keluar/petak/s{i}_{j}.webp').convert('RGB').crop((1,1,401,401))
        except Exception: continue
        a,b=X0+i*CH,Y0+j*CH; s=s.resize((int(CH*k)+1,int(CH*k)+1),Image.BICUBIC); c.paste(s,(int((a-x0)*k),int((y1-b-CH)*k)))
d=ImageDraw.Draw(c); P=lambda x,y:((x-x0)*k,(y1-y)*k)
NO,E,NM,UT=pickle.load(open('/home/claude/tabalong/dunia/jalan.pkl','rb')); W2=['#ff5','#ff5','#fb4','#f84','#fff','#ccc','#9cf','#aaa','#888']
for e in E:
    q=e[4]
    if any(x0<a[0]<x1 and y0<a[1]<y1 for a in q): d.line([P(*a[:2]) for a in q],fill=W2[min(8,e[2])],width=2)
bt=[P(a,b) for a,b in T.exterior.coords]; d.line(bt,fill='#f0f',width=2)
R=pickle.load(open('/tmp/industri.pkl','rb'))
for t,x,y,a,p in R:
    if p and (t.get('landuse') in('quarry','industrial') or t.get('industrial') or t.get('power')=='plant' or t.get('leisure') in ('park','stadium')): d.line([P(*q) for q in p],fill='#0ff',width=2)
for a in sys.argv[7:]:
    x,y=map(float,a.split(',')[:2]); q=P(x,y); d.ellipse((q[0]-5,q[1]-5,q[0]+5,q[1]+5),outline='#f00',width=3)
g=1000 if x1-x0>5000 else 200 if x1-x0>1200 else 100
import math
for v in range(int(x0//g)*g,int(x1)+g,g): q=P(v,y0); d.text((q[0]+2,H_-12),str(v),fill='#fff'); d.line((q[0],0,q[0],H_),fill=(255,255,255) if v%(5*g)==0 else (110,120,110),width=1)
for v in range(int(y0//g)*g,int(y1)+g,g): q=P(x0,v); d.text((2,q[1]),str(v),fill='#fff'); d.line((0,q[1],W_,q[1]),fill=(255,255,255) if v%(5*g)==0 else (110,120,110),width=1)
c.save(out,quality=88); print(c.size)
