"""danau.py: danau wisata yang airnya tidak tercatat di peta dibuatkan di dekat titiknya. Bentuk dan luasnya perkiraan."""
import json, math
from dasar import *
from shapely.strtree import STRtree
from scipy.spatial import cKDTree
from shapely import affinity
# nama: (jari x, jari y, warna: 0 keruh alami, 1 biru toska bekas galian, 2 jernih)
DAFTAR = {'Danau Marido': (74, 50, 0), 'Danau Biru Maburai': (60, 44, 1), 'Danau Undan': (92, 58, 0), 'Danau Biru Pugaan': (54, 40, 1), 'Danau Cermin Purui': (50, 36, 2)}


def jari(th, s): return 1 + .11 * math.sin(2 * th + s) + .075 * math.sin(3 * th + s * 1.7) + .045 * math.sin(5 * th + s * 2.9)
def bentuk(cx, cy, rx, ry, s, n=72): return Polygon([(cx + rx * jari(a, s) * math.cos(a), cy + ry * jari(a, s) * math.sin(a)) for a in (i / n * 2 * math.pi for i in range(n))])


def tanggul(sd):
    """jalan panjang yang di peta melintasi genangan (jalan tambang, jalan tepi sungai) diberi tanggul: tanah selebar jalan ditambah bahu"""
    try: L = json.load(open('koridor.json'))
    except FileNotFoundError: return sd
    for K in L:
        l = LineString(K['P']); w = K['w']; x0, y0, x1, y1 = l.buffer(w + 40).bounds; c0, c1, r0, r1 = int((x0 - X0) // 10), int((x1 - X0) // 10), int((Y0 + NY * CH - y1) // 10), int((Y0 + NY * CH - y0) // 10)
        for r in range(max(0, r0), min(sd.shape[0], r1 + 1)):
            for c in range(max(0, c0), min(sd.shape[1], c1 + 1)):
                q = l.distance(Point(X0 + (c + .5) * 10, Y0 + NY * CH - (r + .5) * 10)) - w; v = min(255, max(0, q * 4 + 128)); sd[r, c] = min(sd[r, c], v)
    return sd


def alur(sd):
    """alur air di bawah jembatan yang tidak punya air di peta (kolong.json)"""
    try: L = json.load(open('kolong.json'))
    except FileNotFoundError: return sd
    for K in L:
        P = K['P']
        for a, b in zip(P, P[1:]):
            if not a or not b: continue
            (ax, ay, aw), (bx, by, bw) = a, b; m = max(aw, bw) + 34; c0, c1, r0, r1 = int((min(ax, bx) - m - X0) // 10), int((max(ax, bx) + m - X0) // 10), int((Y0 + NY * CH - max(ay, by) - m) // 10), int((Y0 + NY * CH - min(ay, by) + m) // 10); dx, dy = bx - ax, by - ay; l = dx * dx + dy * dy or 1
            for r in range(max(0, r0), min(sd.shape[0], r1 + 1)):
                for c in range(max(0, c0), min(sd.shape[1], c1 + 1)):
                    x, y = X0 + (c + .5) * 10, Y0 + NY * CH - (r + .5) * 10; t = max(0, min(1, ((x - ax) * dx + (y - ay) * dy) / l)); q = aw + (bw - aw) * t - math.hypot(ax + dx * t - x, ay + dy * t - y); sd[r, c] = max(sd[r, c], min(255, max(0, q * 4 + 128)))
    return sd


def terap(sd, koridor=True):
    """gabungkan danau ke lapis jarak air (10 m per sel); koridor = tanah di bawah jalan yang menyusuri atau membelah air"""
    sd = np.array(sd); sd = alur(tanggul(sd)) if koridor else sd
    try: L = json.load(open('danau.json'))
    except FileNotFoundError: return sd
    for d in L.values():
        cx, cy, rx, ry, s = d['x'], d['y'], d['rx'], d['ry'], d['s']; g = 60 + max(rx, ry) * 1.3; c0, c1 = int((cx - g - X0) // 10), int((cx + g - X0) // 10); r0, r1 = int((Y0 + NY * CH - cy - g) // 10), int((Y0 + NY * CH - cy + g) // 10); P_ = bentuk(cx, cy, rx, ry, s); b = P_.exterior
        for r in range(r0, r1 + 1):
            for c in range(c0, c1 + 1):
                p = Point(X0 + (c + .5) * 10, Y0 + NY * CH - (r + .5) * 10); q = b.distance(p) * (1 if P_.contains(p) else -1); sd[r, c] = max(sd[r, c], min(255, max(0, q * 4 + 128)))
    return sd


if __name__ == '__main__':
    TP = json.load(open('tempat.json')); B, _ = pickle.load(open('bangunan.pkl', 'rb')); B = np.asarray(B, 'float64'); NO, E, NM, UTAMA = pickle.load(open('jalan.pkl', 'rb')); garis = [LineString(e[4]) for e in E]; TG = STRtree(garis); TB = cKDTree(B[:, :2]); PT = prep(T.buffer(-10))
    sd = np.load('/home/claude/tabalong/data/lapis.npz')['sd']; air = lambda x, y: sd[int((Y0 + NY * CH - y) // 10), int((x - X0) // 10)] / 4 - 32; O = {}
    for w in TP['wisata']:
        n, i, x, y, kira, foto, ket, ax, ay = w[:9]
        if n not in DAFTAR: continue
        rx, ry, jn = DAFTAR[n]; s = sum(map(ord, n)) * .37; b = None
        for dg in range(-180, 180, 10):
            a = math.radians(dg)
            for t in (18, 24, 32, 42, 56, 74, 96, 125):
                R = 1 / math.hypot(math.cos(a) / rx, math.sin(a) / ry) * jari(a + math.pi, s); cx, cy = ax + math.cos(a) * (t + R), ay + math.sin(a) * (t + R); P_ = bentuk(cx, cy, rx, ry, s); k = t * .16 + (0 if -165 <= dg <= -15 else 16)
                g = P_.buffer(5)
                k += sum(12 + garis[q].intersection(g).length * .8 for q in TG.query(g) if garis[q].intersects(g)); k += 3 * sum(g.contains(Point(B[q, 0], B[q, 1])) for q in TB.query_ball_point((cx, cy), max(rx, ry) * 1.3)); k -= 14 * sum(air(cx + u * rx * .7, cy + v * ry * .7) > 1 for u in (-1, 0, 1) for v in (-1, 0, 1)) / 9
                if not PT.contains(P_): k += 60
                # tempat berteduh: di darat, delapan meter dari tepi
                gx, gy = ax + math.cos(a) * (t - 9), ay + math.sin(a) * (t - 9)
                if b is None or k < b[0]: b = (k, cx, cy, gx, gy, dg, t)
        k, cx, cy, gx, gy, dg, t = b; P_ = bentuk(cx, cy, rx, ry, s)
        # dermaga: tepi utara danau yang terdekat dengan tempat berteduh; dermaga menjulur ke selatan
        c = []
        for q in range(-9, 10):
            u = gx + q * 3 + (7 if q >= 0 else -7); l = P_.intersection(LineString([(u, cy - 400), (u, cy + 400)]))
            if l.is_empty: continue
            v = l.bounds[3]; c.append((math.dist((u, v), (gx, gy)), u, v + 2.7))
        dm = min(c)[1:] if c else (cx, P_.bounds[3] + 2.7)
        O[n] = dict(x=round(cx, 1), y=round(cy, 1), rx=rx, ry=ry, s=round(s, 3), j=jn, gx=round(gx, 1), gy=round(gy, 1), dx=round(dm[0], 1), dy=round(dm[1], 1)); print(n, 'biaya', round(k, 1), 'arah', dg, 'jarak', t, O[n])
    json.dump(O, open('danau.json', 'w'))
