from dasar import *
import math
import collections, struct, json, gzip, sys
B = T.buffer(2500); Pb = prep(B); R = []; pakai = collections.Counter()
for i, t, p, rf in W:
    k = KELAS.get(t.get('highway'))
    if k is None: continue
    q = [xy(*a) for a in p]
    if not Pb.intersects(LineString(q) if len(q) > 1 else Point(q[0])): continue
    if len(q) < 2: continue
    R.append((k, t.get('name', ''), q, rf, t)); 
    for r in set(rf): pakai[r] += 1
    pakai[rf[0]] += 1; pakai[rf[-1]] += 1
print(len(R), 'jalan')
sim = {}; NO = []; E = []
def nod(r, c):
    if r not in sim: sim[r] = len(NO); NO.append(c)
    return sim[r]
def rdp(P, e):
    if len(P) < 3: return P
    return list(LineString(P).simplify(e, preserve_topology=False).coords)
nm = {}; Nm = ['']
def nama(s):
    if not s: return 0
    if s not in nm: nm[s] = len(Nm); Nm.append(s)
    return nm[s]
for k, n, q, rf, t in R:
    a = 0
    for j in range(1, len(rf)):
        if pakai[rf[j]] > 1 or j == len(rf) - 1:
            g = rdp(q[a:j + 1], 1.0 if k < 4 else 1.6); L = LineString(q[a:j + 1]).length
            if L > .5: E.append((nod(rf[a], q[a]), nod(rf[j], q[j]), k, nama(n), g, L, t.get('surface', ''), t.get('bridge') == 'yes'))
            a = j
# gabung ruas yang bersambung lurus (simpul berderajat 2, sifat sama) lalu haluskan tikungan
JK = lambda sf: sf in ('unpaved', 'gravel', 'dirt', 'ground', 'earth', 'sand', 'mud', 'compacted')
def gabung(E):
    T = collections.defaultdict(set)
    for i, e in enumerate(E): T[e[0]].add(i); T[e[1]].add(i)
    E = {i: list(e) for i, e in enumerate(E)}
    for n in list(T):
        if len(T[n]) != 2: continue
        i, j = T[n]; a, b = E[i], E[j]
        if a[0] == a[1] or b[0] == b[1] or (a[2], a[3], JK(a[6]), a[7]) != (b[2], b[3], JK(b[6]), b[7]) or {a[0], a[1]} == {b[0], b[1]}: continue
        ga = list(a[4]) if a[1] == n else list(a[4])[::-1]; gb = list(b[4]) if b[0] == n else list(b[4])[::-1]; u = a[0] if a[1] == n else a[1]; v = b[1] if b[0] == n else b[0]
        if a[5] + b[5] > 1800: continue
        E[i] = [u, v, a[2], a[3], ga + gb[1:], a[5] + b[5], a[6], a[7]]; T[v].discard(j); T[v].add(i); T[n] = set(); del E[j]
    return [tuple(e) for e in E.values()]
def halus(P, k):
    if len(P) < 3 or k > 6: return P
    for _ in range(2):
        Q = [P[0]]
        for i in range(1, len(P) - 1):
            a, b, c = P[i - 1], P[i], P[i + 1]; la, lc = math.dist(a, b), math.dist(b, c)
            if la < .5 or lc < .5: Q.append(b); continue
            ca = ((b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])) / la / lc
            if ca > .996: Q.append(b); continue
            q = min(9, la * .3, lc * .3); Q.append((b[0] + (a[0] - b[0]) * q / la, b[1] + (a[1] - b[1]) * q / la)); Q.append((b[0] + (c[0] - b[0]) * q / lc, b[1] + (c[1] - b[1]) * q / lc))
        Q.append(P[-1]); P = Q
    return rdp(P, .22)
n0 = len(E); E = gabung(E); E = [(a, b, k, n, g2 := halus(g, k), LineString(g2).length, sf, jb) for a, b, k, n, g, L, sf, jb in E]; dipakai = sorted({q for e in E for q in e[:2]}); pt = {q: i for i, q in enumerate(dipakai)}; NO = [NO[q] for q in dipakai]; E = [(pt[e[0]], pt[e[1]], *e[2:]) for e in E]; print('ruas', n0, '->', len(E))
# ---------- jalan yang bertemu air tetapi di peta tidak ditandai jembatan ----------
# pendek dan dalam -> jadi jembatan; panjang atau hanya menyerempet tepi -> diberi tanggul tanah (koridor.json, dipakai danau.terap)
import numpy as np
from shapely.ops import substring
from danau import terap
sd_ = terap(np.load(D + 'lapis.npz')['sd'], False); KOR = []; E1 = []; jbn = {}; baru = 0
def airdi(P):
    P = np.asarray(P); u = np.clip((P[:, 0] - X0) / 10 - .5, 0, sd_.shape[1] - 1.01); v = np.clip((Y0 + NY * CH - P[:, 1]) / 10 - .5, 0, sd_.shape[0] - 1.01); a = u.astype(int); b = v.astype(int); f = u - a; g = v - b; q = lambda i, j: sd_[j, i].astype('float32')
    return ((q(a, b) * (1 - f) + q(a + 1, b) * f) * (1 - g) + (q(a, b + 1) * (1 - f) + q(a + 1, b + 1) * f) * g) / 4 - 32
for e in E:
    if e[7]: jbn.setdefault(e[0], (e[2], e[3])); jbn.setdefault(e[1], (e[2], e[3]))
for e in E:
    a, b, k, n, g, L, sf, jb = e
    if jb: E1.append(e); continue
    l = LineString(g); m = max(2, int(l.length / 2) + 1); q = np.linspace(0, l.length, m); d = airdi([l.interpolate(s).coords[0] for s in q]); w = d > -.6
    if not w.any(): E1.append(e); continue
    G = []
    for s, y in zip(q, w):
        if y:
            if G and s - G[-1][1] < 14: G[-1][1] = s
            else: G.append([s, s])
    bag = []
    for s0, s1 in G:
        dm = float(d[(q >= s0) & (q <= s1)].max()); pj = s1 - s0; ujung = (s0 < 6 and a in jbn) or (s1 > l.length - 6 and b in jbn)
        if not ujung and (pj > 95 or (dm < 3 and pj > 14)): KOR.append(dict(P=[[round(c, 1) for c in p] for p in substring(l, max(0, s0 - 14), min(l.length, s1 + 14)).coords], w=LEBAR[k] / 2 + 4.5, j=round(pj), k=k)); continue
        if dm < .2 and pj < 5 and not ujung: continue                       # hanya menyentuh tepi
        s0, s1 = max(0, s0 - 5), min(l.length, s1 + 5); s0 = 0 if s0 < 4 else s0; s1 = l.length if s1 > l.length - 4 else s1
        if bag and s0 - bag[-1][1] < 6: bag[-1][1] = s1
        else: bag.append([s0, s1])
    if not bag: E1.append(e); continue
    ptg = sorted({0, l.length, *[v for x in bag for v in x]}); sm = [a] + [len(NO) + i for i in range(len(ptg) - 2)] + [b]; NO += [tuple(l.interpolate(v).coords[0]) for v in ptg[1:-1]]
    for i in range(len(ptg) - 1):
        o = list(substring(l, ptg[i], ptg[i + 1]).coords); J_ = any(x[0] <= ptg[i] + .01 and x[1] >= ptg[i + 1] - .01 for x in bag); nk = (k, n)
        if J_: baru += 1; nk = (jbn[a] if ptg[i] == 0 and a in jbn else jbn[b] if ptg[i + 1] == l.length and b in jbn else (k, n))
        E1.append((sm[i], sm[i + 1], nk[0], nk[1], o, LineString(o).length, sf, J_))
E = gabung(E1); dipakai = sorted({q for e in E for q in e[:2]}); pt = {q: i for i, q in enumerate(dipakai)}; NO = [NO[q] for q in dipakai]; E = [(pt[e[0]], pt[e[1]], *e[2:]) for e in E]
json.dump(KOR, open('koridor.json', 'w')); print('jembatan baru', baru, 'tanggul', len(KOR), [(c['j'], c['k'], [round(v) for v in c['P'][len(c['P']) // 2]]) for c in KOR])
# jalan layang: jembatan yang di bawahnya lewat jalan lain
from shapely.strtree import STRtree
G_ = [LineString(e[4]) for e in E]; TR = STRtree(G_); LAYANG = []
for i, e in enumerate(E):
    if e[7] and e[5] > 12 and any(q != i and not {E[q][0], E[q][1]} & {e[0], e[1]} and G_[q].intersects(G_[i]) for q in TR.query(G_[i])): LAYANG.append(i)
print('jalan layang', [(round(E[i][5]), E[i][2], Nm[E[i][3]]) for i in LAYANG]); LG = {(E[i][0], E[i][1]) for i in LAYANG}
print(len(NO), 'simpul', len(E), 'ruas', sum(len(e[4]) for e in E), 'titik', round(sum(e[5] for e in E) / 1000), 'km', len(Nm), 'nama')
# komponen terbesar supaya GPS selalu punya jalan
par = list(range(len(NO)))
def f(a):
    while par[a] != a: par[a] = par[par[a]]; a = par[a]
    return a
for e in E: par[f(e[0])] = f(e[1])
c = collections.Counter(f(i) for i in range(len(NO))); print('komponen', c.most_common(4)); bs = c.most_common(1)[0][0]
import pickle; pickle.dump((NO, E, Nm, [f(i) == bs for i in range(len(NO))]), open('jalan.pkl', 'wb')); json.dump(LAYANG, open('layang.json', 'w'))
# berkas biner: titik dalam 0,25 m, selisih zigzag varint
def zz(v): return (v << 1) ^ (v >> 31)
def vi(b, v):
    v &= 0xffffffff
    while v > 127: b.append(v & 127 | 128); v >>= 7
    b.append(v)
o = bytearray(); s = 4
vi(o, len(NO)); px = py = 0
urut = sorted(range(len(NO)), key=lambda i: (int((NO[i][1] - Y0) // 1000), int((NO[i][0] - X0) // 1000))); ps = {a: b for b, a in enumerate(urut)}
for i in urut: x, y = round(NO[i][0] * s), round(NO[i][1] * s); vi(o, zz(x - px)); vi(o, zz(y - py)); px, py = x, y
E2 = sorted(E, key=lambda e: min(ps[e[0]], ps[e[1]])); vi(o, len(E2)); pa = 0
for a, b, k, n, g, L, sf, jb in E2:
    A, Bb = ps[a], ps[b]; vi(o, zz(A - pa)); vi(o, zz(Bb - A)); pa = A; o.append(k | (8 if jb else 0) | (32 if jb and (a, b) in LG else 0) | (16 if sf in ('unpaved', 'gravel', 'dirt', 'ground', 'earth', 'sand', 'mud', 'compacted') else 0)); vi(o, n); m = g[1:-1]; vi(o, len(m)); x, y = round(NO[a][0] * s), round(NO[a][1] * s)
    for q in m: u, v = round(q[0] * s), round(q[1] * s); vi(o, zz(u - x)); vi(o, zz(v - y)); x, y = u, v
open('jalan.bin', 'wb').write(o); json.dump(Nm, open('jalan-nama.json', 'w'), ensure_ascii=False, separators=(',', ':')); print('jalan.bin', len(o), 'gz', len(gzip.compress(bytes(o), 9)), 'nama', len(json.dumps(Nm, ensure_ascii=False)))
