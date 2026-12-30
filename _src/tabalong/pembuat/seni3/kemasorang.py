"""kemasorang.py: mengemas ulang orang dan hewan saja -> jaring2/o/<nama>.bin (sikap dasar), <nama>-2.bin (sikap tambahan, dimuat saat dibutuhkan), dan bagian 'o' di daftar.json"""
import json, glob, os, gzip, sys, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import mampat, orang_kemas
from multiprocessing import Pool
OR = os.environ.get('OR3', '/home/claude/tabalong/data/orang3b'); JR = os.environ.get('JR3', '/home/claude/tabalong/keluar/jaring2')
def simpan(f, b): q = gzip.compress(b, 9, mtime=0); open(f, 'wb').write(q); return len(q)
def olah(n):
    j = json.load(open(f'{OR}/{n}.json')); b = open(f'{OR}/{n}.bin', 'rb').read(); v, nf = j['v'], len(j['f']); nb = j.get('nb', nf)
    c, P, N2, tn, H = orang_kemas.rapikan(np.frombuffer(b, 'u1', v * 4).reshape(-1, 4), np.frombuffer(b, 'u2', v * nf * 4, v * 4).reshape(nf, v, 4)[:, :, :3] / 65535 * np.array(j['d']) + np.array(j['a']), np.frombuffer(b, 'u2', j['t'] * 3, v * 4 + v * nf * 8).reshape(-1, 3))
    P = np.maximum(P - np.array(j['a']), 0); N2 = orang_kemas.okt(N2); HH = np.concatenate(H); d, v2, st = mampat.orang(c, P[:nb], N2[:nb], tn, HH); e = dict(v=v2, q=[len(H[0]), len(H[0]), len(H[1]), len(H[0]) + len(H[1]), len(H[2])], s=round(st, 4), f=j['f'][:nb], a=j['a'], d=j['d']); x = None
    if nf > nb: x, s2 = mampat.gerak(P[nb:], N2[nb:], HH); assert abs(s2 - st) < 1e-9, (n, s2, st); e['g'] = j['f'][nb:]
    return n, d, x, e
if __name__ == '__main__':
    NO = sys.argv[1:] or sorted(os.path.basename(f)[:-5] for f in glob.glob(OR + '/*.json')); dj = json.load(open(JR + '/daftar.json')); JO = dj['o']; t1 = t2 = 0; os.makedirs(JR + '/o', exist_ok=True)
    with Pool(int(os.environ.get('INTI', 2))) as pl:
        for n, d, x, e in pl.imap(olah, NO, 1):
            t1 += simpan(f'{JR}/o/{n}.bin', d); JO[n] = e
            if x: t2 += simpan(f'{JR}/o/{n}-2.bin', x)
    json.dump(dj, open(JR + '/daftar.json', 'w'), separators=(',', ':')); print('orang dan hewan', len(NO), 'dasar', t1 >> 10, 'KB, tambahan', t2 >> 10, 'KB')
