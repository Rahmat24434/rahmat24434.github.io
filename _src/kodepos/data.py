#!/usr/bin/env python3
"""Menyusun data.json untuk halaman kode pos dari github.com/cahyadsn/wilayah dan cahyadsn/wilayah_kodepos (lisensi MIT,
kode wilayah menurut Kepmendagri 300.2.2-2138/2025). Pakai: python3 -I data.py <folder yang berisi mentah/ dan urai.py>"""
import collections
import json
import math
import os
import re
import sys

sys.dont_write_bytecode = True
KP = os.path.abspath(sys.argv[1])
sys.path.insert(0, KP)
import urai  # noqa: E402

W, P = urai.W, dict(urai.P)
slug = lambda t: re.sub(r'[^a-z0-9]+', '-', t.lower().replace("'", '')).strip('-')
NAMA = {'Daerah Istimewa Yogyakarta': 'DI Yogyakarta', 'Daerah Khusus Ibukota Jakarta': 'DKI Jakarta', 'Daerah Khusus Jakarta': 'DKI Jakarta'}


def rapi(n):
    n = re.sub(r'\s+', ' ', n).strip()
    if n.isupper() and len(n) > 3:
        n = n.title()
    return n


# ---------- garis batas untuk gambar prangko ----------
def cincin(x):
    if not isinstance(x, list) or not x or not isinstance(x[0], list):
        return
    if isinstance(x[0][0], (int, float)):
        yield [q for q in x if len(q) == 2 and isinstance(q[0], (int, float))]
    else:
        for y in x:
            yield from cincin(y)


def sederhana(p, tol):
    if len(p) < 4:
        return p
    ambil, tumpuk = {0, len(p) - 1}, [(0, len(p) - 1)]
    while tumpuk:
        a, b = tumpuk.pop()
        (x1, y1), (x2, y2) = p[a], p[b]
        dx, dy = x2 - x1, y2 - y1
        d2, m, mi = dx * dx + dy * dy, 0, -1
        for i in range(a + 1, b):
            x, y = p[i]
            if d2:
                t = max(0, min(1, ((x - x1) * dx + (y - y1) * dy) / d2))
                d = math.hypot(x - x1 - t * dx, y - y1 - t * dy)
            else:
                d = math.hypot(x - x1, y - y1)
            if d > m:
                m, mi = d, i
        if m > tol:
            ambil.add(mi)
            tumpuk += [(a, mi), (mi, b)]
    return [p[i] for i in sorted(ambil)]


def luas(p):
    return abs(sum(p[i][0] * p[i - 1][1] - p[i - 1][0] * p[i][1] for i in range(len(p)))) / 2


def garis(path, lat0, batas):
    c = math.cos(math.radians(lat0))
    r = [[(q[1] * c, -q[0]) for q in z] for z in cincin(json.loads(path)) if len(z) > 3]
    r.sort(key=luas, reverse=True)
    besar = luas(r[0])
    r = [z for z in r if luas(z) > besar * .004][:40]
    xs, ys = [x for z in r for x, _ in z], [y for z in r for _, y in z]
    s = 100 / max(max(xs) - min(xs), max(ys) - min(ys))
    ox, oy = (100 - (max(xs) - min(xs)) * s) / 2, (100 - (max(ys) - min(ys)) * s) / 2
    r = [[((x - min(xs)) * s + ox, (y - min(ys)) * s + oy) for x, y in z] for z in r]
    tol = .3
    while True:
        h = [sederhana(z, tol) for z in r]
        if sum(map(len, h)) <= batas:
            break
        tol *= 1.35
    f = lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')
    o = ''
    for z in h:
        if len(z) < 4:
            continue
        o += 'M' + 'L'.join(f'{f(x)} {f(y)}' for x, y in z[:-1]) + 'Z'
    return o


INFO = {}
sql = open(os.path.join(KP, 'mentah/cahyadsn_wilayah_master_db_wilayah_level_1_2.sql'), encoding='utf-8').read()
for m in re.finditer(r"\('([\d.]+)','((?:[^'\\]|\\.|'')*)','((?:[^'\\]|\\.|'')*)',\s*([-\d.eE]+),\s*([-\d.eE]+),\s*[-\d.]+,\s*\d+,\s*([\d.eE]+|NULL),\s*([\d.eE]+|NULL),\s*'(\[[^']*\])'", sql):
    INFO[m[1]] = (m[3].replace("''", "'").replace("\\'", "'"), float(m[4]), None if m[6] == 'NULL' else float(m[6]), None if m[7] == 'NULL' else int(float(m[7])), m[8])
print('info', len(INFO))

kec = collections.defaultdict(list)
for c in W:
    if c.count('.') == 3:
        kec[c[:8]].append(c)
# empat desa di kabupaten dengan awalan kode milik daerah lain: pakai kode mayoritas kecamatannya
ganti = 0
for k, ds in kec.items():
    top, n = collections.Counter(P[d] for d in ds).most_common(1)[0]
    for d in ds:
        if P[d][:2] != top[:2] and n * 2 >= len(ds):
            P[d] = top
            ganti += 1
print('kode diganti', ganti)

out = []
for p in sorted(c for c in W if len(c) == 2):
    kab = []
    for b in sorted(c for c in W if len(c) == 5 and c.startswith(p)):
        n = rapi(W[b])
        s = slug(n.replace('Kabupaten Administrasi ', 'Kabupaten ').replace('Kota Administrasi ', 'Kota '))
        ibu, lat, lu, pd, path = INFO[b]
        ks = []
        for k in sorted(c for c in kec if c.startswith(b + '.')):
            ds = sorted(((rapi(W[d]), P[d]) for d in kec[k]), key=lambda x: x[0].lower())
            top, jml = collections.Counter(x[1] for x in ds).most_common(1)[0]
            ks.append([rapi(W[k]), top if jml > 1 or len(ds) == 1 else ds[0][1], [x[0] if x[1] == top else [x[0], x[1]] for x in ds]])
        kab.append({'k': b, 'n': n, 's': s, 'i': rapi(ibu), 'l': lu and round(lu, 1), 'o': pd, 'g': garis(path, lat, 150), 'c': ks})
    ibu, lat, lu, pd, path = INFO[p]
    n = NAMA.get(W[p], W[p])
    out.append({'k': p, 'n': n, 's': slug(n), 'i': rapi(ibu), 'l': lu and round(lu, 1), 'o': pd, 'g': garis(path, lat, 420), 'b': kab})
json.dump(out, open('data.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), sum(len(p['b']) for p in out), sum(len(b['c']) for p in out for b in p['b']), sum(len(c[2]) for p in out for b in p['b'] for c in b['c']), os.path.getsize('data.json') // 1024, 'KB')
