#!/usr/bin/env python3
"""Mengganti angka nol bergaris pada Atkinson Hyperlegible Next (OFL 1.1, tanpa nama terlindung) menjadi nol polos,
supaya jumlah rupiah lebih mudah dibaca. Pakai: python3 nol_polos.py <asli.woff2> <hasil.woff2>"""
import math
import sys

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphCoordinates
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.varLib.models import normalizeLocation, piecewiseLinearMap

asal, hasil = sys.argv[1:3]
f = TTFont(asal)
ax = f['fvar'].axes[0]
tup = f['gvar'].variations['zero']
puncak = [t.axes.get('wght', (0, 0, 0)) for t in tup]


def ke_user(n):  # letak ternormalisasi -> nilai sumbu, dicari dengan bagi dua
    peta = f['avar'].segments['wght'] if 'avar' in f else {-1: -1, 0: 0, 1: 1}
    a, b = ax.minValue, ax.maxValue
    for _ in range(60):
        t = (a + b) / 2
        v = piecewiseLinearMap(normalizeLocation({'wght': t}, {'wght': (ax.minValue, ax.defaultValue, ax.maxValue)})['wght'], peta)
        if v < n:
            a = t
        else:
            b = t
    return (a + b) / 2


def lubang(user):  # batas gabungan kedua rongga nol pada tebal tertentu
    g = instantiateVariableFont(TTFont(asal), {'wght': user}, inplace=False) if user is not None else f
    p = RecordingPen()
    g.getGlyphSet()['zero'].draw(p)
    kontur, kini = [], []
    for x in p.value:
        kini.append(x)
        if x[0] in ('closePath', 'endPath'):
            kontur.append(kini)
            kini = []
    b = []
    for k in kontur[1:]:
        q = BoundsPen(None)
        for op, a in k:
            getattr(q, op)(*a)
        b.append(q.bounds)
    return min(x[0] for x in b), min(x[1] for x in b), max(x[2] for x in b), max(x[3] for x in b)


def elips(b):
    cx, cy, rx, ry = (b[0] + b[2]) / 2, (b[1] + b[3]) / 2, (b[2] - b[0]) / 2, (b[3] - b[1]) / 2
    o, k = [], 1 / math.cos(math.pi / 8)
    for i in range(16):  # berlawanan arah dengan kontur luar
        s, r = math.pi / 8 * i * ARAH, (k if i % 2 else 1)
        o.append((cx + rx * r * math.cos(s), cy + ry * r * math.sin(s)))
    return o


g = f['glyf']['zero']
titik, akhir, tanda = g.getCoordinates(f['glyf'])
n0 = akhir[0] + 1
luar = list(titik)[:n0]
luas = sum(luar[i][0] * luar[(i + 1) % n0][1] - luar[(i + 1) % n0][0] * luar[i][1] for i in range(n0))
ARAH = -1 if luas > 0 else 1
dasar = elips(lubang(None if ax.defaultValue is None else ax.defaultValue))
baru = Glyph()
baru.numberOfContours = 2
baru.coordinates = GlyphCoordinates([(round(x), round(y)) for x, y in luar + dasar])
baru.endPtsOfContours = [n0 - 1, n0 + 15]
baru.flags = bytearray(list(tanda)[:n0] + [1 if i % 2 == 0 else 0 for i in range(16)])
from fontTools.ttLib.tables import ttProgram  # noqa: E402
baru.program = ttProgram.Program()
baru.program.fromBytecode(b'')
# selisih tiap master untuk titik elips: dari puncak terdekat ke nol dulu
skala = lambda s, v: 0 if v <= s[0] and s[1] != v or v >= s[2] and s[1] != v else 1 if v == s[1] else (v - s[0]) / (s[1] - s[0]) if v < s[1] else (s[2] - v) / (s[2] - s[1])
urut = sorted(range(len(tup)), key=lambda i: (abs(puncak[i][1]) != 1, abs(puncak[i][1])))
selisih = {}
for i in urut:
    v = puncak[i][1]
    tuju = elips(lubang(ke_user(v)))
    d = [(tx - dx, ty - dy) for (tx, ty), (dx, dy) in zip(tuju, dasar)]
    for j, dj in selisih.items():
        s = skala(puncak[j], v)
        d = [(a - s * c, b - s * e) for (a, b), (c, e) in zip(d, dj)]
    selisih[i] = d
for i, t in enumerate(tup):
    lama = t.coordinates
    phantom = lama[-4:]
    t.coordinates = list(lama[:n0]) + [(round(x), round(y)) for x, y in selisih[i]] + list(phantom)
f['glyf']['zero'] = baru
baru.recalcBounds(f['glyf'])
f.flavor = 'woff2'
f.save(hasil)
print('sumbu', ax.minValue, ax.defaultValue, ax.maxValue, 'puncak', puncak)
