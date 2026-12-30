import osmium, pickle, re, sys, collections
sys.path.insert(0,'/home/claude/tabalong/dunia')
from dasar import *
P=prep(T.buffer(60)); R=[]
KUNCI=('amenity','shop','office','leisure','tourism','healthcare','craft','sport','emergency','club','historic','aeroway','public_transport','building','landuse','man_made','religion')
def mau(t):
    n=t.get('name')
    if any(k in t for k in ('amenity','shop','office','leisure','tourism','healthcare','craft','sport','emergency','club','historic')): return True
    return bool(n) and ('building' in t or 'landuse' in t)
class H(osmium.SimpleHandler):
    def node(s,n):
        t={x.k:x.v for x in n.tags}
        if t and mau(t) and n.location.valid():
            q=xy(n.location.lon,n.location.lat)
            if P.contains(Point(*q)): R.append((t,q[0],q[1],0))
    def area(s,a):
        t={x.k:x.v for x in a.tags}
        if not mau(t): return
        for o in a.outer_rings():
            q=[xy(n.lon,n.lat) for n in o if n.location.valid()]
            if len(q)<4: continue
            g=Polygon(q); c=g.centroid
            if P.contains(c): R.append((t,c.x,c.y,g.area))
            break
h=H(); h.apply_file('/home/claude/tabalong/data/osm/tabalong.osm.pbf',locations=True); pickle.dump(R,open('/tmp/poi.pkl','wb')); print(len(R))
C=collections.defaultdict(list)
for t,x,y,a in R:
    for k in ('amenity','shop','office','leisure','tourism','healthcare','craft','club','historic'):
        if k in t: C[k+'='+t[k]].append((t.get('name') or t.get('operator') or t.get('brand') or '-',round(x),round(y)))
for k,L in sorted(C.items(),key=lambda q:-len(q[1])): print(k,len(L),'bernama',sum(n[0]!='-' for n in L),[n[0] for n in L if n[0]!='-'][:26])
