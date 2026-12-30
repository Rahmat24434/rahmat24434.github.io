import osmium, collections, json, sys
class H(osmium.SimpleHandler):
    def __init__(s): super().__init__(); s.w=[]; s.n=[]; s.a=[]
    def node(s,n):
        if len(n.tags)>0:
            t=dict(n.tags)
            if any(k in t for k in ('name','amenity','shop','tourism','historic','leisure','place','man_made','natural','office','highway','power','healthcare')): s.n.append((n.location.lon,n.location.lat,t))
    def way(s,w):
        t=dict(w.tags)
        if not t: return
        try: p=[(x.lon,x.lat) for x in w.nodes]
        except osmium.InvalidLocationError: return
        s.w.append((w.id,t,p,[x.ref for x in w.nodes]))
    def area(s,a):
        t=dict(a.tags)
        if not a.from_way():
            try: o=[([(x.lon,x.lat) for x in r],[[(x.lon,x.lat) for x in q] for q in a.inner_rings(r)]) for r in a.outer_rings()]
            except osmium.InvalidLocationError: return
            s.a.append((a.orig_id(),t,o))
h=H(); h.apply_file('data/osm/tabalong.osm.pbf',locations=True)
import pickle; pickle.dump((h.w,h.n,h.a),open('data/osm.pkl','wb'))
print(len(h.w),'way',len(h.n),'node',len(h.a),'area')
c=collections.Counter(t.get('highway') for _,t,_,_ in h.w if 'highway' in t); print(c.most_common(25))
print(collections.Counter(t.get('building') for _,t,_,_ in h.w if 'building' in t).most_common(20))
print(collections.Counter(k+'='+t[k] for _,t,_,_ in h.w for k in ('landuse','natural','waterway','leisure') if k in t).most_common(40))
for i,t,o in h.a:
    if t.get('boundary')=='administrative': print(t.get('admin_level'),t.get('name'),len(o),sum(len(r) for r,_ in o))
