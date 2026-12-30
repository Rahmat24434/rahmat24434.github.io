from dasar import *
import csv, gzip, collections, json, sys
from scipy.spatial import cKDTree
Pb = prep(T.buffer(1200)); G = []
for r in csv.reader(gzip.open(D + 'bangunan/bangunan.csv.gz', 'rt')):
    la, lo, luas, yk, p, l, a = map(float, r)
    if yk < .66 or luas < 14: continue
    x, y = xy(lo, la)
    if Pb.contains(Point(x, y)): G.append((x, y, p, l, math.radians(a), 0))
print('google', len(G)); t = cKDTree([(g[0], g[1]) for g in G]); O = []; khusus = []
for i, tg, p, rf in W:
    if 'building' not in tg or len(p) < 4: continue
    x, y = xy(*p[0])
    if not Pb.contains(Point(x, y)): continue
    P = Polygon([xy(*a) for a in p])
    if not P.is_valid or P.area < 14: continue
    q = P.minimum_rotated_rectangle; c = list(q.exterior.coords); e1 = (c[1][0] - c[0][0], c[1][1] - c[0][1]); e2 = (c[2][0] - c[1][0], c[2][1] - c[1][1]); l1, l2 = math.hypot(*e1), math.hypot(*e2)
    if l1 < l2: e1, l1, l2 = e2, l2, l1
    ce = q.centroid; jn = tg.get('building'); g = (ce.x, ce.y, l1, l2, math.atan2(e1[1], e1[0]) % math.pi, 0); O.append(g)
    if jn not in ('yes', 'house', 'roof', 'residential', 'garage', 'hut') or any(k in tg for k in ('amenity', 'office', 'shop', 'tourism', 'leisure')): khusus.append((len(O) - 1, tg))
print('osm', len(O), 'khusus', len(khusus))
# gabung: pakai OSM lebih dulu (tapak digambar orang), Google untuk yang belum ada
to = cKDTree([(g[0], g[1]) for g in O]); jr, _ = to.query([(g[0], g[1]) for g in G], k=1); beda = [g for g, j in zip(G, jr) if j > max(5, .55 * g[3])]
S = O + beda; print('gabungan', len(S), 'dalam batas', sum(prep(T).contains(Point(g[0], g[1])) for g in S))
import numpy as np
ar = np.array([g[2] * g[3] for g in S]); print('luas', np.percentile(ar, [5, 25, 50, 75, 95, 99, 99.9]))
pickle.dump((S, khusus), open('bangunan.pkl', 'wb'))
