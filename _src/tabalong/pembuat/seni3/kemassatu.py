"""kemassatu.py <folder ekspor3d> <nama...>: menambah beberapa model ke jaring2 tanpa mengemas ulang semuanya (tanpa tulisan)"""
import json, os, gzip, sys, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import tingkat, mampat
DR = sys.argv[1]; JR = '/home/claude/tabalong/keluar/jaring2'; J = {n: json.load(open(f'{DR}/{n}.json')) for n in sys.argv[2:]}
def olah(n):
    j = J[n]; b = open(f'{DR}/{n}.bin', 'rb').read(); v, t, l = j['v'], j['t'], j['l']; p = 0
    ps = np.frombuffer(b, 'u2', v * 4, p).reshape(-1, 4); p += v * 8; nm = np.frombuffer(b, 'i1', v * 4, p).reshape(-1, 4); p += v * 4; wn = np.frombuffer(b, 'u1', v * 4, p).reshape(-1, 4); p += v * 4; bh = np.frombuffer(b, 'u1', v * 4, p).reshape(-1, 4).copy(); p += v * 4; uv = None
    if l: uv = np.frombuffer(b, 'f4', v * 2, p).reshape(-1, 2).copy(); p += v * 8
    ix = np.frombuffer(b, 'u4' if j['u'] else 'u2', t * 3, p)
    if l:
        nf = {i: f for f, i in j['lb']}; T = ix.reshape(-1, 3)[t - l:]; U = np.clip(uv, 0, 1); q = np.zeros((v, 2), 'f8')
        for k, li in zip(T, j['li']):
            if li not in nf: continue
            P, x, y, w, h = O[nf[li]]; bh[k, 0] = 16 + P; q[k, 0] = (x + U[k, 0] * w) / LB; q[k, 1] = (y + (1 - U[k, 1]) * h) / TG
        uv = (q * 65535).round().astype('u2')
    a, dd = j['a'], j['d']; r = float(np.hypot(max(abs(a[0]), abs(a[0] + dd[0])), max(abs(a[1]), abs(a[1] + dd[1])))); T = ix.reshape(-1, 3)
    # empat tingkat rincian (tingkat.py), lalu dikemas kecil (mampat.py); titik yang tidak terpakai dibuang
    P = ps[:, :3] / 65535 * np.array(dd); H = tingkat.simpanan(P, wn, T, r, bh, uv, 34 if j.get('rd') else None); q = [len(H[0])]; Z = [H[0]]; o = len(H[0])
    for i in (1, 2, 3, 4):
        if H[i] is H[i - 1]: q += [q[-2], q[-1]] if i > 1 else [0, q[0]]
        else: q += [o, len(H[i])]; Z.append(H[i]); o += len(H[i])
    d, v, st = mampat.model(P, a, dd, nm, wn, bh, uv, np.concatenate(Z)); e = dict(v=v, q=q, s=round(st, 4), a=a, d=dd, r=round(r, 2))
    if l: e['l'] = [int((bh[h[:, 0], 0] > 15).sum()) for h in H]
    if v > 65535: e['u'] = 1
    if j.get('rd'): e['w'] = j['rd']
    return d, e
def simpan(f, b):
    z = gzip.compress(b, 9, mtime=0)
    if os.environ.get('ZOPFLI'): from zopfli import gzip as zg; y = zg.compress(b, numiterations=9); z = min(z, y, key=len)
    open(f, 'wb').write(z); return len(z)

dj = json.load(open(JR + '/daftar.json'))
for n in J: d, e = olah(n); print(n, e['v'], simpan(f'{JR}/m/{n}.bin', d) >> 10, 'KB'); dj['m'][n] = e
json.dump(dj, open(JR + '/daftar.json', 'w'), separators=(',', ':'))
