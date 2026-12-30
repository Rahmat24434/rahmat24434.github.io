"""Petak 4 km: foto satelit 400x400, tabir (jarak air, pohon, ladang), ketinggian 81x81, dan bangunan.  python petak.py [i j]"""
import sys, os, io, json, struct
from dasar import *
from danau import terap
import rasterio
from rasterio.warp import reproject, Resampling
from rasterio.transform import from_origin
from rasterio.features import rasterize
from rasterio.crs import CRS
from scipy import ndimage as nd
from shapely.ops import unary_union
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
K = '/home/claude/tabalong/keluar/'; os.makedirs(K + 'petak', exist_ok=True)
LOK = CRS.from_proj4(f'+proj=eqc +lat_ts={LAT0} +lat_0={LAT0} +lon_0={LON0} +a=6378137 +b=6378137 +units=m')
# skala eqc bola vs KX/KY sedikit beda -> pakai transform berskala
SX = 111319.49079327358 * math.cos(math.radians(LAT0)) / KX; SY = 111319.49079327358 / KY
LW, LH = NX * CH, NY * CH

def lapis(sumber, res, cara, tipe='float32', pita=1, src=None):
    """raster sumber -> kisi lokal seluruh dunia, piksel `res` m, baris 0 = utara"""
    w, h = LW // res, LH // res; o = np.zeros((h, w), tipe)
    tr = from_origin(X0 * SX, (Y0 + LH) * SY, res * SX, res * SY)
    reproject(sumber, o, src_transform=src[0], src_crs=src[1], dst_transform=tr, dst_crs=LOK, resampling=cara)
    return o

def siapkan():
    f = '/home/claude/tabalong/data/lapis.npz'
    if os.path.exists(f): return np.load(f)
    r = rasterio.open(D + 'medan/tinggi.tif'); z = r.read(1).astype('float32')
    z = nd.minimum_filter(nd.gaussian_filter(z, .7), 3); z = lapis(z, 25, Resampling.bilinear, src=(r.transform, r.crs))
    z = nd.gaussian_filter(z, 2.6)
    r = rasterio.open(D + 'medan/lahan.tif'); L = lapis(r.read(1), 10, Resampling.nearest, 'uint8', src=(r.transform, r.crs))
    # air
    A = []
    for i, t, p, ref in W:
        if (t.get('natural') == 'water' or t.get('waterway') == 'riverbank') and len(p) > 3 and p[0] == p[-1]: A.append(Polygon([xy(*q) for q in p]).buffer(0))
    for i, t, o in AR:
        if t.get('natural') == 'water':
            for a in o: A.append(Polygon([xy(*q) for q in a[0]], [[xy(*q) for q in l] for l in a[1]] if len(a) > 1 else None).buffer(0))
    P = unary_union(A); LEB = {'Sungai Tabalong': 22, 'Sungai Tabalong Kanan': 15, 'Sungai Tabalong Kiwa': 15, 'Sungai Balangan': 20, 'Sungai Uya': 9, 'Sungai Ayu': 9}
    G = [LineString([xy(*q) for q in p]).simplify(1).buffer(LEB.get(t.get('name'), 7.5)) for i, t, p, ref in W if t.get('waterway') == 'river']
    G = unary_union([P] + G); sd = np.zeros((LH // 10, LW // 10), 'uint8'); w80 = nd.binary_opening(L == 80, iterations=2)
    for j in range(NY):                                          # per baris petak, bertumpuk 200 m, supaya hemat memori
        a, b = j * 400 - 20, (j + 1) * 400 + 20; tr = from_origin(X0, Y0 + LH - a * 10, 5, 5); kotak = G.intersection(box(X0, Y0 + LH - b * 10, X0 + LW, Y0 + LH - a * 10))
        air = rasterize([(kotak, 1)], ((b - a) * 2, LW // 5), transform=tr, fill=0, dtype='uint8') if not kotak.is_empty else np.zeros(((b - a) * 2, LW // 5), 'uint8')
        w = np.zeros((b - a, LW // 10), 'float32'); u, v = max(a, 0), min(b, LH // 10); w[u - a:v - a] = w80[u:v]; w = np.repeat(np.repeat(w, 2, 0), 2, 1); air |= nd.gaussian_filter(w, 2.4) > .5
        s = nd.distance_transform_edt(air, sampling=5).astype('float32') - nd.distance_transform_edt(air == 0, sampling=5).astype('float32'); s = nd.gaussian_filter(s, .8)
        s = (s[::2, ::2] + s[1::2, ::2] + s[::2, 1::2] + s[1::2, 1::2]) / 4; sd[j * 400:(j + 1) * 400] = np.clip(s[20:-20] * 4 + 128, 0, 255)
    k = lambda m, s: np.clip(nd.gaussian_filter(m.astype('float32'), s) * 255, 0, 255).astype('uint8')[::2, ::2]
    np.savez(f, z=z, sd=sd, pohon=k(L == 10, 1.1), ladang=k(L == 40, 1.1), L=L); return np.load(f)

def satelit():
    f = '/home/claude/tabalong/data/sat.npy'
    if os.path.exists(f): return np.load(f, mmap_mode='r')
    m = json.load(open(D + 'satelit/satelit.json')); g = np.concatenate([np.asarray(Image.open(D + f'satelit/s2_{a:05d}.jpg')) for a in (0, 4096, 8192, 12288)])
    s = from_origin(m['l'], m['t'], m['r'], m['r']); o = np.stack([lapis(g[:, :, b], 10, Resampling.cubic, 'uint8', src=(s, CRS.from_epsg(32650))) for b in range(3)], -1)
    np.save(f, o); return np.load(f, mmap_mode='r')

def gradasi(a):
    """foto satelit -> warna permainan: lebih terang, hangat, dan jenuh"""
    a = a.astype('float32') / 255; a = np.clip((a - .035) / .80, 0, 1) ** .80; l = a @ np.array([.3, .59, .11], 'float32')
    a = l[..., None] + (a - l[..., None]) * 1.28; a *= np.array([1.05, 1.0, .88], 'float32'); return (np.clip(a, 0, 1) * 255).astype('uint8')

def bungkus(im, q, **k):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6, **k); return b.getvalue()

if __name__ == '__main__':
    M = siapkan(); S = satelit(); z, sd, ph, ld = (M[k] for k in ('z', 'sd', 'pohon', 'ladang')); sd = terap(sd); print('lapis siap', z.shape, sd.shape, S.shape, float(z.min()), float(z.max()))
    J = json.load(open(K + 'jenis.json')) if os.path.exists(K + 'jenis.json') else None; B, _ = pickle.load(open('bangunan.pkl', 'rb')); B = np.asarray(B, 'float64')
    jn = np.asarray(J, 'uint8') if J else np.zeros(len(B), 'uint8')
    TB = T.buffer(1000); daftar = []; tot = [0, 0, 0, 0]
    pilih = [tuple(map(int, sys.argv[1:3]))] if len(sys.argv) > 2 else [(i, j) for j in range(NY) for i in range(NX) if TB.intersects(box(X0 + i * CH, Y0 + j * CH, X0 + (i + 1) * CH, Y0 + (j + 1) * CH))]
    bi = ((B[:, 0] - X0) // CH).astype(int); bj = ((B[:, 1] - Y0) // CH).astype(int)
    for i, j in pilih:
        x0, y0 = X0 + i * CH, Y0 + j * CH; n = f'{i}_{j}'; r0 = (LH // 10) - (j + 1) * 400; c0 = i * 400
        R, C = np.clip(np.arange(r0 - 1, r0 + 401), 0, S.shape[0] - 1), np.clip(np.arange(c0 - 1, c0 + 401), 0, S.shape[1] - 1)       # tepi 1 piksel dari petak tetangga supaya tidak bergaris
        s = gradasi(np.asarray(S[R[0]:R[-1] + 1, C[0]:C[-1] + 1])[np.ix_(R - R[0], C - C[0])]); a = bungkus(Image.fromarray(s), 86); open(K + f'petak/s{n}.webp', 'wb').write(a)
        t = np.zeros((404, 604), 'uint8'); t[:402, :402] = sd[np.ix_(R, C)]; r2, c2 = r0 // 2, c0 // 2; R2, C2 = np.clip(np.arange(r2 - 1, r2 + 201), 0, ph.shape[0] - 1), np.clip(np.arange(c2 - 1, c2 + 201), 0, ph.shape[1] - 1); t[:202, 402:] = ph[np.ix_(R2, C2)]; t[202:, 402:] = ld[np.ix_(R2, C2)]
        b = bungkus(Image.fromarray(t).convert('RGB'), 60)
        # tinggi: 81x81 titik tiap 50 m, baris 0 = selatan; satuan 0,25 m
        gx = np.clip((np.arange(81) * 50 + x0 - X0) / 25 - .5, 0, z.shape[1] - 1); gy = np.clip((Y0 + LH - (np.arange(81) * 50 + y0)) / 25 - .5, 0, z.shape[0] - 1)
        h = nd.map_coordinates(z, np.meshgrid(gy, gx, indexing='ij'), order=1); q = np.clip(np.round((h + 20) * 4), 0, 65535).astype('int32')
        d = q.copy(); d[:, 1:] = q[:, 1:] - q[:, :-1]; d[1:, 0] = q[1:, 0] - q[:-1, 0]; hb = bytearray()
        for v in d.ravel().tolist():
            v = (v << 1) ^ (v >> 31)
            while v > 127: hb.append(v & 127 | 128); v >>= 7
            hb.append(v)
        m = np.nonzero((bi == i) & (bj == j))[0]; bb = bytearray()
        for k in m:
            x, y, p, l, u, _ = B[k]; bb += struct.pack('<HHBBBB', int((x - x0) * 16), int((y - y0) * 16), min(255, max(1, round(p * 4))), min(255, max(1, round(l * 4))), int(round(u / math.pi * 256)) % 256, int(jn[k]))
        kepala = struct.pack('<4I', len(b), len(hb), len(m), 0); isi = kepala + b + bytes(hb) + bytes((-len(b) - len(hb)) % 4) + bytes(bb)
        open(K + f'petak/k{n}.bin', 'wb').write(isi); daftar.append([i, j]); tot[0] += len(a); tot[1] += len(b); tot[2] += len(hb); tot[3] += len(bb)
    if len(pilih) > 1: json.dump(daftar, open(K + 'petak.json', 'w'))
    print(len(daftar), 'petak; satelit, tabir, tinggi, bangunan (KB):', [v // 1024 for v in tot])
