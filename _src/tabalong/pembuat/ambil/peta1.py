import pickle, numpy as np, rasterio, gzip, csv, math
from PIL import Image, ImageDraw, ImageFont
from shapely.geometry import Polygon
w,n,a=pickle.load(open('data/osm.pkl','rb'))
T=[o[0][0] for i,t,o in a if t.get('boundary')=='administrative' and t.get('name')=='Tabalong'][0]
W,S,E,N=115.10,-2.40,115.80,-1.28; K=1500/(E-W); H=int((N-S)*K)
f=lambda p:((p[0]-W)*K,(N-p[1])*K)
d=rasterio.open('data/medan/tinggi.tif'); from rasterio.windows import from_bounds
z=d.read(1,window=from_bounds(W,S,E,N,d.transform),out_shape=(H,1500),resampling=rasterio.enums.Resampling.bilinear).astype(float)
gy,gx=np.gradient(z,25); sh=np.clip(.75+.9*(gx+gy)*-1,0.35,1.25)
l=rasterio.open('data/medan/lahan.tif'); c=l.read(1,window=from_bounds(W,S,E,N,l.transform),out_shape=(H,1500),resampling=rasterio.enums.Resampling.mode)
print('tinggi',z.min(),z.max(), {int(k):int(v) for k,v in zip(*np.unique(c,return_counts=True))})
C={10:(98,140,84),20:(150,170,100),30:(178,196,120),40:(222,210,130),50:(214,120,100),60:(200,180,150),80:(90,150,200),90:(110,170,160),95:(60,120,90),100:(180,200,150)}
im=np.zeros((H,1500,3)); 
for k,v in C.items(): im[c==k]=v
im=np.clip(im*sh[...,None],0,255).astype('uint8'); I=Image.fromarray(im); D=ImageDraw.Draw(I)
for r in csv.reader(gzip.open('data/bangunan/bangunan.csv.gz','rt')):
    x,y=f((float(r[1]),float(r[0]))); 
    if 0<=x<1500 and 0<=y<H: D.point((x,y),fill=(120,30,20))
LB={'trunk':(5,(230,90,30)),'primary':(4,(240,150,40)),'secondary':(3,(250,200,60)),'tertiary':(2,(255,240,150)),'unclassified':(1,(255,255,255)),'residential':(1,(240,240,240))}
for _,t,p,_ in w:
    if t.get('waterway') in('river',): D.line([f(q) for q in p],fill=(60,120,190),width=3)
for _,t,p,_ in w:
    k=LB.get(t.get('highway'))
    if k: D.line([f(q) for q in p],fill=k[1],width=k[0])
D.line([f(q) for q in T],fill=(20,20,20),width=4)
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',15)
for x,y,t in n:
    if t.get('place') in('village','town') and t.get('name'):
        q=f((x,y)); D.text(q,t['name'],font=F,fill=(0,0,0),stroke_width=2,stroke_fill=(255,255,255),anchor='mm')
I.save('/tmp/peta1.png'); print(I.size)
