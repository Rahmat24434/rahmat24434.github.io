"""perbarui titik di json yang sudah dipanggang tanpa memanggang ulang: titik.py <folder> <ruang>"""
import sys, json, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, perabot as P, barangtoko, bl3 as B, ruang
D, n = sys.argv[1:3]; B.mulai('#ffffff', .0); P.reset(); ruang.RUANG[n](); f = f'{D}/{n}.json'; J = json.load(open(f))
b = [{a: (round(b, 3) if isinstance(b, float) else b) for a, b in t.items() if b is not None} for t in P.TTK]; k = lambda L: [(t['id'], round(t['x'], 2), round(t['y'], 2)) for t in L]
print('TITIK', n, len(b), 'sama letak' if k(J['titik']) == k(b) else 'BEDA'); J['titik'] = b; json.dump(J, open(f, 'w'), separators=(',', ':'))
