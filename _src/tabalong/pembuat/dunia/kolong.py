"""kolong.py: jembatan yang di peta tidak punya air di bawahnya diberi alur air pendek (parit atau anak sungai).
Hasil: kolong.json (alur lebar, digabung ke lapis air oleh danau.terap) dan tambahan pita air kecil di pita.bin. Bentuk alurnya perkiraan."""
import json, math, random, sys
from dasar import *
from danau import terap
from shapely.strtree import STRtree
from scipy.spatial import cKDTree
NO, E, Nm, ut = pickle.load(open('jalan.pkl', 'rb')); G = [LineString(e[4]) for e in E]; TR = STRtree(G); LY = set(json.load(open('layang.json'))); B, _ = pickle.load(open('bangunan.pkl', 'rb')); B = np.asarray(B, 'float64'); TB = cKDTree(B[:, :2]); RB = np.maximum(B[:, 2], B[:, 3]) * .55
json.dump([], open('kolong.json', 'w')); sd = terap(np.load(D + 'lapis.npz')['sd']); z = np.load(D + 'lapis.npz')['z']
def air(x, y): r, c = int((Y0 + NY * CH - y) // 10), int((x - X0) // 10); return sd[r, c] / 4 - 32 if 0 <= r < sd.shape[0] and 0 <= c < sd.shape[1] else -32
def tg(x, y): r, c = int((Y0 + NY * CH - y) // 25), int((x - X0) // 25); return float(z[min(z.shape[0] - 1, max(0, r)), min(z.shape[1] - 1, max(0, c))])
def ruang(x, y, lupa):
    """jarak bebas dari jalan lain dan bangunan"""
    p = Point(x, y); d = 60.0
    for q in TR.query(p.buffer(45)):
        if q not in lupa: d = min(d, G[q].distance(p) - LEBAR[E[q][2]] / 2 - 1.5)
    for q in TB.query_ball_point((x, y), 45): d = min(d, math.hypot(B[q, 0] - x, B[q, 1] - y) - RB[q] - 1.5)
    return d
SG = [LineString([xy(*a) for a in p]) for i, t, p, r in W if t.get('waterway') in ('stream', 'canal', 'ditch', 'drain') and len(p) > 1]; TS = STRtree(SG); K_, PT = [], []; C = dict(basah=0, lebar=0, kecil=0, sempit=0)
for i, e in enumerate(E):
    if not e[7] or i in LY: continue
    l = G[i]; L = l.length; mx = max(air(*l.interpolate(t / 20, normalized=True).coords[0]) for t in range(21))
    if mx > 1.2: C['basah'] += 1; continue
    g = random.Random(f'kolong{round(l.centroid.x)}{round(l.centroid.y)}'); c = l.interpolate(.5, normalized=True); a, b = l.interpolate(L / 2 - 2), l.interpolate(L / 2 + 2); h0 = math.atan2(b.y - a.y, b.x - a.x) + math.pi / 2; hw = max(1.1, min(14.5, L * .33)); besar = L >= 17; sl = [q for q in TS.query(l) if SG[q].intersects(l)]
    if sl and not besar: C['kecil'] += 1; continue
    lupa = {i} | {q for q in range(0)} | {q for q in TR.query(l.buffer(6)) if {E[q][0], E[q][1]} & {e[0], e[1]}}; R = min(170, 45 + L * 2.6) if besar else 46; sisi = []
    for t in (1, -1):
        x, y, h = c.x, c.y, h0 + (0 if t > 0 else math.pi); P = [(x, y)]; r = 0; hr = h
        while r < R:
            st = 7 if besar else 5; best = None
            for dh in (-.42, -.21, 0, .21, .42):
                if r < LEBAR[e[2]] / 2 + 5 and dh: continue
                u, v = x + math.cos(h + dh) * st, y + math.sin(h + dh) * st; f = ruang(u, v, lupa if r < 26 else {i}); n = min(f, hw * 1.3 + 5) * 1.0 - abs(math.remainder(h + dh - hr, 2 * math.pi)) * 3.0 - abs(dh) * 1.2 - (tg(u, v) - tg(x, y)) * .8 + g.uniform(-1.3, 1.3)
                if best is None or n > best[0]: best = (n, u, v, h + dh, f)
            if best[4] < (hw * .45 + .8 if besar else hw * .6 + .3) and r > LEBAR[e[2]] / 2 + 6: break
            _, x, y, h, _ = best; P.append((x, y)); r += st
            if air(x, y) > .5: r = R + 1                                    # bertemu air asli: alurnya menyambung
        sisi.append((P, r > R))
    if besar:
        S = []
        for P, smb in sisi:
            n = len(P) - 1
            for j, (x, y) in enumerate(P):
                f = ruang(x, y, lupa if j < 4 else {i}); w = hw * (1 if smb else (1 - (j / (n + .6)) ** 3) ** .5) * (1 + .12 * math.sin(j * .9 + g.random())); w = max(1.5, min(w, max(f, hw * .5 if j * 7 < LEBAR[e[2]] / 2 + 8 else 1.5))); S.append((round(x, 1), round(y, 1), round(w, 1)))
            S.append(None)
        K_.append(dict(P=[q for q in S], L=round(L))); C['lebar'] += 1
    else:
        P = sisi[1][0][::-1][:-1] + sisi[0][0]
        if LineString(P).length < 9: C['sempit'] += 1
        PT.append((0, max(1.5, L * .46), P)); C['kecil'] += 1
json.dump(K_, open('kolong.json', 'w')); print(C, len(K_), len(PT))
# pita air kecil ditambahkan ke berkas asli
import os, shutil
A = '/home/claude/tabalong/keluar/pita.bin'; O = '/home/claude/tabalong/dunia/pita0.bin'
if not os.path.exists(O): shutil.copy('/home/claude/hub/tabalong/pita.bin', O)
b0 = open(O, 'rb').read(); n = p = s = 0
while True:
    c = b0[p]; p += 1; n |= (c & 127) << s; s += 7
    if c < 128: break
def zz(v): return (v << 1) ^ (v >> 31)
def vi(b, v):
    v &= 0xffffffff
    while v > 127: b.append(v & 127 | 128); v >>= 7
    b.append(v)
o = bytearray(); vi(o, n + len(PT)); o += b0[p:]
for k, w, q in PT:
    o.append(k); vi(o, round(w * 4)); vi(o, len(q)); x = y = 0
    for a in q: u, v = round(a[0] * 4), round(a[1] * 4); vi(o, zz(u - x)); vi(o, zz(v - y)); x, y = u, v
open(A, 'wb').write(o); shutil.copy(A, '/home/claude/hub/tabalong/pita.bin'); print('pita', n, '+', len(PT), len(o))
Q = set()
for k in K_:
    for s_ in k['P']:
        if s_:
            for dx in (-40, 40):
                for dy in (-40, 40): Q.add((int((s_[0] + dx - X0) // CH), int((s_[1] + dy - Y0) // CH)))
json.dump(sorted(Q), open('/tmp/petak_ulang.json', 'w')); print(len(Q), 'petak')
