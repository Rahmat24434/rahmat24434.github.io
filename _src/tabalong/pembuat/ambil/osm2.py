import pickle, collections
from shapely.geometry import Polygon, Point, LineString
from shapely.prepared import prep
w,n,a=pickle.load(open('data/osm.pkl','rb'))
T=[Polygon(o[0][0]) for i,t,o in a if t.get('boundary')=='administrative' and t.get('name')=='Tabalong'][0]
print('batas',T.bounds,'luas km2',T.area*111.32*110.57*0.9993)
P=prep(T)
N=[x for x in n if P.contains(Point(x[0],x[1]))]
W=[x for x in w if P.contains(Point(*x[2][0]))]
print(len(N),len(W),'bangunan',sum('building' in t for _,t,_,_ in W),'jalan',sum('highway' in t for _,t,_,_ in W))
import math
L=collections.Counter()
for _,t,p,_ in W:
    if 'highway' in t: L[t['highway']]+=sum(math.hypot((p[i+1][0]-p[i][0])*111.25,(p[i+1][1]-p[i][1])*110.57) for i in range(len(p)-1))
print({k:round(v) for k,v in L.most_common()})
def nm(t): return t.get('name')
g=collections.defaultdict(list)
for x,y,t in N:
    for k in ('place','amenity','shop','tourism','historic','leisure','natural','office','man_made','healthcare','highway','power'):
        if k in t: g[k+'='+t[k]].append((nm(t),round(y,4),round(x,4))); break
for _,t,p,_ in W:
    if 'building' in t or any(k in t for k in ('amenity','shop','tourism','historic','leisure','natural','office','man_made','landuse','waterway')):
        if nm(t):
            for k in ('amenity','shop','tourism','historic','leisure','natural','office','man_made','landuse','waterway','building'):
                if k in t: g[k+'='+t[k]].append((nm(t),round(p[0][1],4),round(p[0][0],4))); break
for k,v in sorted(g.items(),key=lambda x:-len(x[1])):
    print('##',k,len(v),'; '.join(f'{a}@{b},{c}' for a,b,c in v if a)[:1500])
