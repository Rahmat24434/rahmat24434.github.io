import osmium, pickle, re, sys, json
sys.path.insert(0,'/home/claude/tabalong/dunia')
from dasar import *
P=prep(T.buffer(1500)); R=[]
K=dict(landuse={'quarry','industrial','recreation_ground','landfill','reservoir','brownfield','construction','commercial'},leisure={'park','garden','playground','stadium','sports_centre','nature_reserve','track'},man_made={'works','petroleum_well','storage_tank','chimney','silo','wastewater_plant','water_works','surveillance','conveyor','gasometer'},power={'plant','substation','generator'},office={'company','energy_supplier','government','telecommunication'},tourism={'attraction','hotel','viewpoint','theme_park','museum','zoo','picnic_site'},natural={'cliff'},industrial=None)
def cek(t):
    for k,v in K.items():
        if k in t and (v is None or t[k] in v): return True
    n=t.get('name',''); return bool(re.search(r'\b(PT|Adaro|Tutupan|Wara|Conch|PLTU|Pertamina|Tambang|RTH|Taman|Hutan Kota|Pama|BUMA|Workshop|Saptaindra|SIS|Mess|Camp|Pit)\b',n))
class H(osmium.SimpleHandler):
    def node(s,n):
        t={x.k:x.v for x in n.tags}
        if t and cek(t) and n.location.valid():
            q=xy(n.location.lon,n.location.lat)
            if P.contains(Point(*q)): R.append((t,q[0],q[1],0,None))
    def area(s,a):
        t={x.k:x.v for x in a.tags}
        if not cek(t): return
        for o in a.outer_rings():
            q=[xy(n.lon,n.lat) for n in o if n.location.valid()]
            if len(q)<4: continue
            g=Polygon(q); c=g.centroid
            if P.contains(c): R.append((t,c.x,c.y,g.area/1e4,[(round(a),round(b)) for a,b in g.simplify(12).exterior.coords]))
    def way(s,w):
        t={x.k:x.v for x in w.tags}
        if w.is_closed() or not cek(t): return
        q=[xy(n.lon,n.lat) for n in w.nodes if n.location.valid()]
        if len(q)>1:
            g=LineString(q); c=g.centroid
            if P.contains(c): R.append((t,c.x,c.y,-g.length/1000,None))
h=H(); h.apply_file(sys.argv[1],locations=True); pickle.dump(R,open('/tmp/industri.pkl','wb'))
buang={'building','source','addr:street','addr:city','addr:postcode'}
for t,x,y,a,p in sorted(R,key=lambda r:-abs(r[3])):
    if t.get('man_made')=='petroleum_well' or t.get('power')=='generator': continue
    print(round(a,1),round(x),round(y),{k:v for k,v in t.items() if k not in buang and not k.startswith(('addr','name:','building'))})
