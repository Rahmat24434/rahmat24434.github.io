"""sungai.py : nama sungai, danau, dan embung dari OSM -> data/sungai.json (dipakai khusus.py untuk tempat.json)"""
exec(open('dasar.py').read()) if 'xy' not in globals() else None
import json, math
from collections import defaultdict
from shapely.geometry import LineString, Point
G = defaultdict(list)
for i, t, p, r in W:
    n = t.get('name'); w = t.get('waterway')
    if n and w in ('river', 'stream', 'canal') and len(p) > 1: G[n].append([xy(*q) for q in p])
H = []
for n, L in G.items():
    pj = 0; P = []
    for l in L:
        ls = LineString(l); pj += ls.length; k = max(1, round(ls.length / 450)); P += [ls.interpolate(j / k, normalized=True) for j in range(k + 1)]
    P = [(round(q.x), round(q.y)) for q in P if T.buffer(600).contains(q)]
    if P: H.append([n, round(pj), sorted(set(P))])
D_ = []
for i, t, p, r in W:
    if t.get('name') and (t.get('natural') == 'water' or t.get('water') or t.get('landuse') == 'reservoir') and t.get('waterway') is None:
        c = [xy(*q) for q in p]; x, y = sum(q[0] for q in c) / len(c), sum(q[1] for q in c) / len(c)
        if T.contains(Point(x, y)): D_.append([t['name'], round(x), round(y)])
for h in sorted(H, key=lambda h: -h[1]): print(h[0], h[1], len(h[2]))
print(D_); json.dump({'s': [[n, [v for q in P for v in q]] for n, l, P in sorted(H, key=lambda h: -h[1])], 'd': D_}, open('../data/sungai.json', 'w'), ensure_ascii=False, separators=(',', ':'))
