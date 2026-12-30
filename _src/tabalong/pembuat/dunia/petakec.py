"""petakec.py: peta 12 kecamatan untuk halaman /tabalong/ (gambar per kecamatan + SVG kabupaten). Batas kecamatan tidak digambar karena tidak ada di data peta."""
import json, math, sys
from dasar import *
from shapely.ops import unary_union
from PIL import Image, ImageDraw, ImageFont, ImageFilter
K = '/home/claude/tabalong/keluar/'; TJ = '/home/claude/hub/_src/tabalong/gbr/'; TP = json.load(open(K + 'tempat.json')); KEC = TP['kec']; NO, E, NM, UTAMA = pickle.load(open('jalan.pkl', 'rb'))
from danau import terap
sd = terap(np.load('/home/claude/tabalong/data/lapis.npz')['sd']);
D_ = [(d[9], d[10], d[1], d[0], d[5]) for d in TP['desa']]
S6 = '/tmp/huruf/'; F = lambda n, u: ImageFont.truetype(S6 + n + '.ttf', u)
WR = dict(luar=(214, 222, 200), dalam=(236, 240, 219), air=(98, 160, 172), jb=(255, 255, 255), jt=(178, 160, 128), tk=(32, 48, 28), merah=(206, 62, 38), kuning=(240, 172, 48))
LB = {0: 9, 1: 8, 2: 6.5, 3: 5, 4: 3.4, 5: 2, 6: 1.4, 7: 1}
def peta(k):
    U_ = [(a, b) for a, b, q, *_ in D_ if q == k] + [(w[9], w[10]) for w in TP['wisata'] if TP['desa'][w[1]][1] == k]; x0, y0, x1, y1 = min(a for a, b in U_), min(b for a, b in U_), max(a for a, b in U_), max(b for a, b in U_); m = max(x1 - x0, y1 - y0) * .07 + 500; x0 -= m; x1 += m; y0 -= m; y1 += m
    if (x1 - x0) / (y1 - y0) < 1.15: q = ((y1 - y0) * 1.15 - (x1 - x0)) / 2; x0 -= q; x1 += q
    if (x1 - x0) / (y1 - y0) > 1.7: q = ((x1 - x0) / 1.7 - (y1 - y0)) / 2; y0 -= q; y1 += q
    L = 2400; s = L / (x1 - x0); H = round((y1 - y0) * s); X = lambda p: ((p[0] - x0) * s, (y1 - p[1]) * s); im = Image.new('RGB', (L, H), WR['luar']); d = ImageDraw.Draw(im)
    # air dari raster jarak
    c0, c1, r0, r1 = [int(v) for v in ((x0 - X0) // 10, (x1 - X0) // 10 + 1, (Y0 + NY * CH - y1) // 10, (Y0 + NY * CH - y0) // 10 + 1)]; c0, r0 = max(0, c0), max(0, r0); a = sd[r0:r1, c0:c1].astype('float32') / 4 - 32
    d.polygon([X(p) for p in T.exterior.coords], fill=WR['dalam'])
    A = Image.fromarray(np.clip(a * 40 + 128, 0, 255).astype('uint8')).resize((round(a.shape[1] * 10 * s), round(a.shape[0] * 10 * s)), Image.BICUBIC).point(lambda v: 255 if v > 128 else 0).filter(ImageFilter.GaussianBlur(1)); im.paste(WR['air'], tuple(round(v) for v in X((X0 + c0 * 10, Y0 + NY * CH - r0 * 10))), A)
    kt = box(x0, y0, x1, y1); R = [(e[2], [X(p) for p in e[4]]) for e in E if e[2] <= 6 and LineString(e[4]).intersects(kt)]; R.sort(key=lambda r: -r[0]); f = max(.8, min(1.9, 26000 / (x1 - x0)))
    for w in (1, 0):
        for kl, P_ in R:
            if kl > 4 and w: continue
            d.line(P_, fill=WR['jt'] if w else (WR['jb'] if kl <= 4 else (203, 190, 160)), width=max(1, round(LB[kl] * f + (4 if w else 0))), joint='curve')
    d.line([X(p) for p in T.exterior.coords], fill=(120, 140, 96), width=6, joint='curve')
    # nama: desa, lalu wisata
    pk = []; fk, fw = F('nunito800', 34), F('nunito600', 30)
    def label(x, y, t, ft, wr, r=0, tb=6):
        b = d.textbbox((0, 0), t, font=ft); w_, h_ = b[2] - b[0], b[3] - b[1]
        for dx, dy in ((r + 10, -h_ / 2), (-w_ - r - 10, -h_ / 2), (-w_ / 2, r + 8), (-w_ / 2, -h_ - r - 10), (r + 6, r), (-w_ - r - 6, r), (r + 6, -h_ - r), (-w_ - r - 6, -h_ - r)):
            q = (x + dx - 5, y + dy - 4, x + dx + w_ + 5, y + dy + h_ + 5)
            if q[0] < 8 or q[1] < 8 or q[2] > L - 8 or q[3] > H - 8 or any(not (q[2] < p[0] or q[0] > p[2] or q[3] < p[1] or q[1] > p[3]) for p in pk): continue
            pk.append(q); d.text((x + dx - b[0], y + dy - b[1]), t, font=ft, fill=wr, stroke_width=tb, stroke_fill=(246, 248, 236)); return True
        return False
    DS = [q for q in D_ if q[2] == k]; WS = [(i, w) for i, w in enumerate(TP['wisata']) if TP['desa'][w[1]][1] == k]
    for a_, b_, *_ in DS: x, y = X((a_, b_)); pk.append((x - 11, y - 11, x + 11, y + 11))
    for n_, (i, w) in enumerate(WS): x, y = X((w[9], w[10])); pk.append((x - 24, y - 24, x + 24, y + 24))
    for a_, b_, k_, n, kl in D_:
        if k_ != k: x, y = X((a_, b_)); d.ellipse((x - 7, y - 7, x + 7, y + 7), fill=(140, 152, 124)); pk.append((x - 7, y - 7, x + 7, y + 7))
    for a_, b_, k_, n, kl in DS: x, y = X((a_, b_)); d.ellipse((x - 11, y - 11, x + 11, y + 11), fill=WR['tk'], outline=(255, 255, 255), width=3)
    gagal = 0
    for a_, b_, k_, n, kl in sorted(DS, key=lambda q: -q[1]): x, y = X((a_, b_)); gagal += not (label(x, y, n, fk, WR['tk'], 11) or label(x, y, n, F('nunito800', 28), WR['tk'], 26) or label(x, y, n, F('nunito800', 26), WR['tk'], 48))
    for a_, b_, k_, n, kl in D_:
        if k_ != k: x, y = X((a_, b_)); label(x, y, n, F('nunito600', 26), (122, 134, 108), 7, 4)
    fn = F('lilita', 30)
    for n_, (i, w) in enumerate(WS): x, y = X((w[9], w[10])); d.ellipse((x - 24, y - 24, x + 24, y + 24), fill=WR['merah'], outline=(255, 255, 255), width=4); d.text((x, y), str(n_ + 1), font=fn, fill=(255, 255, 255), anchor='mm')
    # skala dan utara
    km = 1 if (x1 - x0) < 12000 else 2 if (x1 - x0) < 26000 else 5; w = km * 1000 * s; d.rounded_rectangle((36, H - 96, 36 + w + 48, H - 30), 14, fill=(255, 255, 255)); d.line((60, H - 48, 60 + w, H - 48), fill=WR['tk'], width=6); d.text((60 + w / 2, H - 72), f'{km} km', font=F('nunito800', 28), fill=WR['tk'], anchor='mm')
    sl = KEC[k].lower().replace(' ', '-'); im = im.resize((1200, round(H / 2)), Image.LANCZOS); im.save(TJ + f'peta-{sl}.webp', quality=80, method=6); print(KEC[k], im.size, 'desa', len(DS), 'wisata', len(WS), 'gagal', gagal); return im.size
UKR = {KEC[k].lower().replace(' ', '-'): peta(k) for k in range(12)} if len(sys.argv) < 2 else peta(int(sys.argv[1]))
if len(sys.argv) < 2:
    # SVG kabupaten
    bx = T.bounds; s = 1000 / (bx[3] - bx[1]); X = lambda p: (round((p[0] - bx[0]) * s, 1), round((bx[3] - p[1]) * s, 1)); jl = lambda C: 'M' + 'L'.join(f'{a:g} {b:g}' for a, b in (X(p) for p in C)) ; o = dict(w=round((bx[2] - bx[0]) * s), h=1000, kec=[], jalan=[], sungai=[])
    o['batas'] = jl(T.simplify(140).exterior.coords) + 'Z'
    for k in range(12): t_ = [t for t in TP['titik'] if t[1] == 'kec' and t[4] == k][0][-1]; o['kec'].append([KEC[k], *X(t_[:2])])
    R = unary_union([LineString(e[4]) for e in E if e[2] <= 1]).simplify(120); from shapely.ops import linemerge; R = linemerge(R) if R.geom_type != 'LineString' else R; o['jalan'] = ''.join(jl(l.coords) for l in (R.geoms if hasattr(R, 'geoms') else [R]) if l.length > 500 and T.buffer(300).intersects(l))
    pw = pickle.load(open(D + 'osm.pkl', 'rb'))[0]; RV = [LineString([xy(*q) for q in p]) for i, t, p, r in pw if t.get('waterway') == 'river' and len(p) > 1]; RV = linemerge(unary_union(RV)); RV = RV.intersection(T).simplify(120); o['sungai'] = ''.join(jl(l.coords) for l in (RV.geoms if hasattr(RV, 'geoms') else [RV]) if l.geom_type == 'LineString' and l.length > 900)
    o['ukuran'] = UKR; json.dump(o, open('/home/claude/hub/_src/tabalong/peta.json', 'w'), ensure_ascii=False); print({k: len(v) if isinstance(v, (str, list)) else v for k, v in o.items()})
