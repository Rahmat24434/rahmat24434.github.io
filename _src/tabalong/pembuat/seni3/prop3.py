"""prop3.py: benda kecil untuk kegiatan warga, dibentuk langsung dari kotak dan pipa (tanpa Blender) -> jaring2/m/<nama>.bin + daftar.json.
Bahan: (pola, kasar 0..255, logam 0..100, tanda). Pola: lihat tekstur3d.py"""
import json, gzip, os, sys, math, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import mampat
JR = os.environ.get('JR3', '/home/claude/tabalong/keluar/jaring2')
KY, KY2, BB, PL, AN, KT = (5, 205, 0, 0), (5, 190, 0, 0), (0, 165, 0, 0), (0, 95, 0, 0), (14, 225, 0, 0), (0, 235, 0, 0)
class B:
    def __init__(s): s.V, s.N, s.C, s.M, s.I = [], [], [], [], []
    def muka(s, P, c, m, n=None, ao=1):
        P = [np.array(p, 'f8') for p in P]; k = len(s.V)
        if n is None: n = np.cross(P[1] - P[0], P[2] - P[0]); n = n / (np.linalg.norm(n) + 1e-12)
        n = [n] * len(P) if np.ndim(n) == 1 else n; s.V += P; s.N += [np.array(x, 'f8') for x in n]; s.C += [(*c, int(255 * (a if np.ndim(ao) else ao))) for a in (ao if np.ndim(ao) else [ao] * len(P))]; s.M += [m] * len(P); s.I += [x for i in range(1, len(P) - 1) for x in (k, k + i, k + i + 1)]
    def kotak(s, x0, x1, y0, y1, z0, z1, c, m, bawah=False):
        a = .72 if z0 < .06 else .9; s.muka([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], c, m, ao=[a, a, 1, 1]); s.muka([(x1, y1, z0), (x0, y1, z0), (x0, y1, z1), (x1, y1, z1)], c, m, ao=[a, a, 1, 1]); s.muka([(x0, y1, z0), (x0, y0, z0), (x0, y0, z1), (x0, y1, z1)], c, m, ao=[a, a, 1, 1]); s.muka([(x1, y0, z0), (x1, y1, z0), (x1, y1, z1), (x1, y0, z1)], c, m, ao=[a, a, 1, 1]); s.muka([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], c, m)
        if bawah: s.muka([(x0, y1, z0), (x1, y1, z0), (x1, y0, z0), (x0, y0, z0)], c, m, ao=.6)
    def putar(s, pf, n, c, m, x=0, y=0, dua=False):
        """pf [(jari, z)] diputar mengelilingi sumbu tegak"""
        for (r0, z0), (r1, z1) in zip(pf, pf[1:]):
            for i in range(n):
                a, b = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n; p = lambda r, t, z: (x + r * math.cos(t), y + r * math.sin(t), z); dn = np.array([z1 - z0, r0 - r1]); dn = dn / (np.linalg.norm(dn) + 1e-9); nn = lambda t: (math.cos(t) * dn[0], math.sin(t) * dn[0], dn[1]); P = [p(r0, a, z0), p(r0, b, z0), p(r1, b, z1), p(r1, a, z1)]; Q = [nn(a), nn(b), nn(b), nn(a)]
                if r1 < 1e-4: P, Q = P[:3], Q[:3]
                if r0 < 1e-4: P, Q = [P[0], P[2], P[3]], [Q[0], Q[2], Q[3]]
                s.muka(P, c, m, Q)
                if dua: s.muka(P[::-1], tuple(int(v * .7) for v in c), m, [tuple(-v for v in q) for q in Q[::-1]])
    def pipa(s, p, q, r, c, m, n=6):
        p, q = np.array(p, 'f8'), np.array(q, 'f8'); d = (q - p) / np.linalg.norm(q - p); u = np.cross(d, (0, 0, 1) if abs(d[2]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); w = np.cross(d, u)
        for i in range(n): a, b = 2 * math.pi * i / n, 2 * math.pi * (i + 1) / n; A, D = u * math.cos(a) + w * math.sin(a), u * math.cos(b) + w * math.sin(b); s.muka([p + A * r, p + D * r, q + D * r, q + A * r], c, m, [A, D, D, A])
    def simpan(s, nama, DJ):
        P = np.array(s.V); a = P.min(0); d = P.max(0) - a; nm = np.clip(np.array(s.N) * 127, -127, 127).round().astype('i1'); T = np.array(s.I, 'u4').reshape(-1, 3); t = len(T); b, v, st = mampat.model(P - a, a, d, nm, np.array(s.C, 'u1'), np.array(s.M, 'u1'), None, T); r = float(np.hypot(max(abs(a[0]), abs(a[0] + d[0])), max(abs(a[1]), abs(a[1] + d[1]))))
        DJ['m'][nama] = dict(v=v, q=[t, 0, t, 0, t, 0, t, 0, t], s=round(st, 4), a=[round(float(x), 4) for x in a], d=[round(float(x), 4) for x in d], r=round(r, 2)); z = gzip.compress(b, 9, mtime=0); open(f'{JR}/m/{nama}.bin', 'wb').write(z); print(f'{nama:14s} titik {v:4d} segitiga {t:4d} {len(z):5d} bita')
def bangku(o, x0, x1, y, t=.44, l=.15, w=(148, 104, 66)):
    o.kotak(x0, x1, y - l, y + l, t - .045, t, w, KY, True)
    for x in (x0 + .12, x1 - .17): o.kotak(x, x + .05, y - l + .02, y - l + .07, 0, t - .045, (120, 82, 52), KY2); o.kotak(x, x + .05, y + l - .07, y + l - .02, 0, t - .045, (120, 82, 52), KY2)
def semua():
    DJ = json.load(open(JR + '/daftar.json')); os.makedirs(JR + '/m', exist_ok=True)
    o = B(); bangku(o, -.8, .8, 0); o.simpan('bangkupanjang', DJ)
    # meja makan warung: papan kayu, dua bangku, gelas, piring, dan botol kecap
    o = B(); o.kotak(-.75, .75, -.36, .36, .70, .74, (172, 124, 80), KY, True); [o.kotak(x, x + .06, y, y + .06, 0, .70, (128, 88, 56), KY2) for x in (-.68, .62) for y in (-.31, .25)]; bangku(o, -.72, .72, -.72); bangku(o, -.72, .72, .72)
    for x, y in ((-.42, -.20), (.36, -.18), (-.36, .20), (.42, .20)): o.putar([(.0, .748), (.075, .748), (.105, .765)], 9, (238, 236, 228), PL, x, y); o.putar([(.062, .752), (.045, .782), (0, .792)], 7, (246, 240, 222), KT, x, y); o.putar([(.028, .74), (.034, .85)], 7, (196, 120, 48), (0, 40, 0, 0), x + .17, y); o.putar([(.034, .85), (0, .85)], 7, (150, 84, 30), PL, x + .17, y)
    o.putar([(.032, .74), (.032, .88), (.013, .93), (.013, .97), (0, .97)], 7, (62, 32, 20), PL, 0, .04); o.putar([(.030, .74), (.030, .86), (.012, .90), (0, .92)], 7, (196, 44, 30), PL, .09, -.04); o.simpan('mejamakan', DJ)
    o = B(); o.putar([(.0, .012), (.125, .012), (.165, .27)], 12, (46, 116, 186), PL, dua=True); o.putar([(.165, .27), (.176, .268), (.176, .25)], 12, (58, 134, 206), PL); o.putar([(.15, .20), (0, .20)], 12, (188, 210, 214), (0, 20, 0, 0)); o.pipa((-.17, 0, .26), (0, .05, .37), .006, (200, 200, 198), (0, 90, 60, 0), 4); o.pipa((0, .05, .37), (.17, 0, .26), .006, (200, 200, 198), (0, 90, 60, 0), 4); o.simpan('ember', DJ)
    # nampan berisi mangkuk dan gelas
    o = B(); o.putar([(0, .0), (.20, .0), (.23, .025)], 14, (168, 60, 44), PL, dua=True)
    for x, y in ((-.08, .07), (.08, .07), (0, -.09)): o.putar([(.04, .01), (.075, .065)], 9, (240, 238, 230), PL, x, y, dua=True); o.putar([(.068, .055), (0, .06)], 9, (206, 150, 70), KT, x, y)
    o.simpan('nampan', DJ)
    # keranjang anyam berisi sayur
    o = B(); o.putar([(.0, .01), (.17, .01), (.235, .22)], 12, (186, 148, 92), (14, 220, 0, 0), dua=True); o.putar([(.235, .22), (.25, .215), (.245, .19)], 12, (160, 122, 72), (14, 215, 0, 0)); 
    for i in range(9): t = i * 2.4; r = .055 + .014 * i; o.putar([(.062, .19), (.070, .235), (.045, .275), (0, .285)], 6, [(86, 138, 52), (206, 66, 40), (110, 158, 60), (222, 178, 60)][i % 4], KT, math.cos(t) * r, math.sin(t) * r)
    o.simpan('keranjang', DJ)
    # layang-layang: menghadap -y, ekor pita
    o = B(); c1, c2, c3 = (214, 44, 38), (244, 196, 52), (40, 96, 176); at, bw, kr, kn, tg = (0, .0, .52), (0, 0, -.52), (-.42, .0, .14), (.42, 0, .14), (0, -.06, .14)
    for P, c in (([at, kr, tg], c1), ([at, tg, kn], c2), ([bw, tg, kr], c2), ([bw, kn, tg], c3)): o.muka(P, c, AN); o.muka(P[::-1], c, AN)
    for i in range(7): z = -.52 - i * .17; x = .07 * math.sin(i * 1.5); x2 = .07 * math.sin((i + 1) * 1.5); P = [(x - .035, 0, z), (x + .035, 0, z), (x2 + .035, 0, z - .17), (x2 - .035, 0, z - .17)]; c = (c1, c2)[i % 2]; o.muka(P, c, AN); o.muka(P[::-1], c, AN)
    o.simpan('layang', DJ)
    # gawang bambu kecil dan net voli kampung
    bm = (196, 172, 98); o = B(); [o.pipa((0, y, 0), (0, y, 1.15), .032, bm, BB, 7) for y in (-1.1, 1.1)]; o.pipa((0, -1.16, 1.12), (0, 1.16, 1.12), .030, bm, BB, 7); [o.pipa((0, y, 1.10), (.55, y, 0), .020, bm, BB, 5) for y in (-1.1, 1.1)]; o.simpan('gawangkecil', DJ)
    o = B(); [o.pipa((0, y, 0), (0, y, 2.45), .036, bm, BB, 7) for y in (-3.8, 3.8)]; tl = (232, 230, 220)
    o.kotak(-.012, .012, -3.8, 3.8, 2.20, 2.27, (240, 238, 230), AN, True); o.pipa((0, -3.8, 1.35), (0, 3.8, 1.35), .010, tl, AN, 4)
    for i in range(37): y = -3.6 + i * .2; o.kotak(-.004, .004, y - .005, y + .005, 1.35, 2.20, tl, AN)
    for z in (1.52, 1.69, 1.86, 2.03): o.kotak(-.004, .004, -3.8, 3.8, z - .005, z + .005, tl, AN)
    o.simpan('netvoli', DJ)
    json.dump(DJ, open(JR + '/daftar.json', 'w'), separators=(',', ':'))
if __name__ == '__main__': semua()
