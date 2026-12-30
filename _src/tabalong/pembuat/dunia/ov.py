"""Tempat dari Overture Maps Places di dalam batas Tabalong -> data/ov.pkl"""
import gzip, json, pickle, collections
from dasar import *
P = prep(T.buffer(60)); L = []
for s in gzip.open(D + 'tempat/tempat.jsonl.gz', 'rt', encoding='utf8'):
    s = s.strip('\x1e \n')
    if not s: continue
    a = json.loads(s); g = a['geometry']['coordinates']; x, y = xy(*g[:2])
    if not P.contains(Point(x, y)): continue
    p = a['properties']; tx = p.get('taxonomy') or {}
    L.append(dict(n=(p.get('names') or {}).get('primary') or '', x=x, y=y, c=p.get('confidence') or 0, b=p.get('basic_category'), h=tx.get('hierarchy') or [], alt=tx.get('alternates') or [], op=p.get('operating_status'), al=[q.get('freeform') for q in p.get('addresses') or []], sb=[q.get('dataset') for q in p.get('sources') or []], sos=bool(p.get('socials')), web=p.get('websites')))
pickle.dump(L, open(D + 'ov.pkl', 'wb')); print(len(L), 'di dalam batas'); C = collections.Counter(a['b'] or 'None' for a in L); print(C.most_common(200)); print(collections.Counter(tuple(sorted(set(a['sb']))) for a in L).most_common(10)); print(collections.Counter(a['op'] for a in L))
