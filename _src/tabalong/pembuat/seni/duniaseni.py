"""duniaseni.py <kelompok|nama,...> <folder> : gambar papan untuk dunia 3D (kamera elevasi 48, azimut 0, matahari sama dengan dunia).
Setiap benda: <nama>.png (RGBA) + <nama>-b.png (bayangan dari atas) + json {w,h,x,y,ppm, bx,by,bw}. Kendaraan: <nama>-<arah>.png (bayangan ikut)."""
import sys, math, os, json, bpy, random, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import alat as A, lintasan as LT
from math import pi, sin, cos
from mathutils import Vector, Matrix
s = A.bersih(); s.render.film_transparent = True; s.cycles.samples = int(os.environ.get('SAMPEL', '48'))
import tumbuh as H
EL = math.radians(48); G = random.Random(3)
A.langit('#c6defa', 1.0); mt = A.matahari(4.9, (.4, .34, -1), '#ffeccb', 5); s.view_settings.exposure = .62
al = A.lantai(-60, -60, 60, 60, 0, A.bahan('l', '#8f9a68', .95)); al.is_shadow_catcher = True
D = {}; info = {}


def daftar(f): D[f.__name__.rstrip('_')] = f; return f


def kam_hapus():
    for c in [x for x in bpy.data.objects if x.type == 'CAMERA']: bpy.data.objects.remove(c)


def batas(o_list):
    import numpy as np
    dg = bpy.context.evaluated_depsgraph_get(); P = []
    for o in o_list:
        if o.type not in ('MESH', 'CURVE', 'FONT') or o.hide_render: continue
        e = o.evaluated_get(dg); me = e.to_mesh(); v = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', v); M = np.array(o.matrix_world); P.append(v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]); e.to_mesh_clear()
    return np.concatenate(P)


def isi_dunia(): return [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE', 'FONT') and o != al]


def potret(nama, ke, ppm, tepi=.1, alas=None):
    """papan tegak, bayangan ikut; titik (0,0,0) = pusat di tanah"""
    O = isi_dunia(); bpy.context.view_layer.update(); P = batas(O); X, Y, Z = P[:, 0], P[:, 1], P[:, 2]; U = Z * cos(EL) + Y * sin(EL); Zp = np.maximum(Z, 0); BX, BU = X + Zp * .4, (Y + Zp * .34) * sin(EL)
    x0, x1, u0, u1 = float(min(X.min(), BX.min())) - tepi, float(max(X.max(), BX.max())) + tepi * 2, min(float(U.min()), float(BU.min()), 0) - tepi, float(max(U.max(), BU.max())) + tepi; w, h = max(8, math.ceil((x1 - x0) * ppm)), max(8, math.ceil((u1 - u0) * ppm)); lw, lh = w / ppm, h / ppm
    kam_hapus(); cx, cu = x0 + lw / 2, u0 + lh / 2; A.kamera((cx, cu / sin(EL), 0), max(lw, lh), 48, 0, 160, px=(w, h)); al.hide_render = False; H_ = LT.render(f'{ke}/{nama}'); info[nama] = dict(w=w, h=h, x=-x0 / lw, y=1 + u0 / lh, ppm=ppm, t=round(H_, 2))


def berputar(nama, ke, ppm, sudut):
    e = bpy.data.objects.new('poros', None); s.collection.objects.link(e)
    for o in [o for o in bpy.data.objects if o.parent is None and o not in (al, e) and o.type in ('MESH', 'CURVE', 'FONT', 'EMPTY')]: o.parent = e
    for i, a in enumerate(sudut): e.rotation_euler.z = math.radians(a); potret(f'{nama}-{i}', ke, ppm)


def putaran(nama, ke, induk, n, ppm, kotak):
    """kendaraan: n arah; arah 0 = menghadap timur (+x), berlawanan jarum jam. kotak = (setengah lebar, bawah, atas) m di layar"""
    a, b, c = kotak; w, h = round(2 * a * ppm), round((b + c) * ppm); kam_hapus(); A.kamera((0, (c - b) / 2 / sin(EL), 0), max(w, h) / ppm, 48, 0, 160, px=(w, h)); al.hide_render = False
    X = os.environ.get('BINGKAI')
    for i in range(n):
        if X and str(i) not in X.split(','): continue
        induk.rotation_euler.z = 2 * pi * i / n; bpy.context.view_layer.update(); LT.render(f'{ke}/{nama}-{i:02d}', 4.0)
    info[nama] = dict(w=w, h=h, x=.5, y=c / (b + c), ppm=ppm, n=n, t=4.0)


def animasi(nama, ke, n, ppm, kotak, f):
    """n bingkai dengan kotak kamera tetap; f(i) menyusun adegan"""
    a, b, c = kotak; w, h = round(2 * a * ppm), round((b + c) * ppm); X = os.environ.get('BINGKAI')
    for i in range(n):
        if X and str(i) not in X.split(','): continue
        f(i); bpy.context.view_layer.update(); kam_hapus(); A.kamera((0, (c - b) / 2 / sin(EL), 0), max(w, h) / ppm, 48, 0, 160, px=(w, h)); al.hide_render = False; LT.render(f'{ke}/{nama}-{i:02d}', 4.0)
    info[nama] = dict(w=w, h=h, x=.5, y=c / (b + c), ppm=ppm, n=n, t=4.0)


# ---------- tumbuhan ----------
def daun(n, a, b, **k): return H.bahan_daun(n, a, b, **k)
def batang(n='batang', w='#7b6a55'): return A.bahan(n, w, .9, bercak=.5, warna2='#4c4034', skala=9, benjol=.4)


def besar(o, sk): o.scale = (sk,) * 3; return o


@daftar
def kelapa1(): besar(H.kelapa(4.6, daun('dk', '#4f7a2c', '#7f9c3c'), batang('bk', '#93836c'), 1, .5), 2.0); return 25
@daftar
def kelapa2(): besar(H.kelapa(3.5, daun('dk', '#4f7a2c', '#7f9c3c'), batang('bk', '#93836c'), 5, -.9), 2.0); return 25
@daftar
def karet1(): H.pohon(11, 2.6, daun('dkr', '#3f6b2c', '#6f9440'), batang('bkr', '#a79a86'), 2, 3000, .36, .17, 8, rb=.016); return 25
@daftar
def karet2(): H.pohon(9.5, 2.3, daun('dkr', '#3f6b2c', '#6f9440'), batang('bkr', '#a79a86'), 7, 2600, .36, .17, 7, rb=.016); return 25
@daftar
def rindang1(): H.pohon(6.4, 3.5, daun('dr', '#2f5f28', '#5d8a36'), batang(), 3, 4200, .4, .19, 11); return 26
@daftar
def rindang2(): H.pohon(5.2, 2.7, daun('dr2', '#3d6e2b', '#84a441'), batang(), 9, 3200, .36, .19, 9); return 26
@daftar
def hutan1(): H.pohon(13, 5.2, daun('dh', '#2b5526', '#557f34'), batang('bh', '#6d5e4d'), 4, 9000, .46, .23, 13, rb=.024); return 24
@daftar
def hutan2(): H.pohon(10.5, 4.2, daun('dh2', '#34622b', '#6b8f3a'), batang('bh', '#6d5e4d'), 8, 7000, .42, .21, 11, rb=.024); return 24
@daftar
def pisang1():
    for i, (x, y, t) in enumerate([(0, .3, 2.6), (.9, -.3, 2.0), (-.8, -.2, 1.7)]): o = H.pisang(t, daun('dp', '#5d8f2f', '#8fb344'), batang('bp', '#8a9a58'), i + 1, 8 - i); o.location = (x, y, 0); o.rotation_euler.z = i * 1.9
    return 32
@daftar
def pisang2():
    for i, (x, y, t) in enumerate([(0, 0, 2.2), (-.7, .4, 1.5)]): o = H.pisang(t, daun('dp', '#5d8f2f', '#8fb344'), batang('bp', '#8a9a58'), i + 6, 7); o.location = (x, y, 0); o.rotation_euler.z = 1 + i * 2.1
    return 32
@daftar
def semak1(): H.semak(.75, 520, .26, .12, daun('ds', '#3f6f2a', '#74993a'), benih=2); return 36
@daftar
def semak2():
    for x, y, r, b in [(0, 0, .6, 4), (.75, .2, .45, 5), (-.6, .25, .4, 6)]: H.semak(r, 300, .22, .1, daun('ds2', '#55802f', '#9ab24a'), benih=b).location = (x, y, 0)
    return 36
@daftar
def bunga():
    H.semak(.62, 420, .2, .1, daun('ds3', '#38682b', '#5f8a35'), benih=11); H.semak(.68, 170, .13, .11, daun('dbg', '#d23a6e', '#f58fb0', kilap=.7), benih=12, isi=.92); return 36
@daftar
def bunga2():
    H.semak(.55, 380, .2, .1, daun('ds3', '#38682b', '#5f8a35'), benih=14); H.semak(.6, 120, .12, .1, daun('dbk', '#f2a313', '#ffd65a', kilap=.7), benih=15, isi=.92); return 36


def rumput_(n, r, p, l, m, benih=0, tegak=.8):
    g = random.Random(benih); V, F = H.helai(p, l, 4, .55); B = []
    for i in range(n):
        a = g.uniform(0, 2 * pi); q = r * math.sqrt(g.random()); an = a + g.uniform(-.8, .8); e = g.uniform(tegak * .55, 1.45); B.append((V, F, Matrix.Translation((q * cos(a), q * sin(a), 0)) @ H.arah((cos(an) * cos(e), sin(an) * cos(e), sin(e)), g.uniform(-.6, .6)) @ Matrix.Scale(g.uniform(.6, 1.15), 4), g.random()))
    return H.rangkai(B, 'rumput', m)


@daftar
def ilalang(): rumput_(230, .7, .9, .035, daun('di', '#7d9440', '#b3b45c'), 3); return 36
@daftar
def rumput(): rumput_(150, .5, .42, .03, daun('di2', '#5f8a34', '#8fa84a'), 4); return 40
@daftar
def padi():
    for i in range(9): rumput_(46, .12, .62, .022, daun('dpd', '#7da339', '#b9c04f'), 20 + i).location = ((i % 3 - 1) * .42, (i // 3 - 1) * .42, 0)
    return 36
@daftar
def sawit():
    m = daun('dsw', '#3c6a2a', '#6a8c38'); g = random.Random(5); A.bubut([(0, 0), (.42, 0), (.36, 1.2), (.4, 3.0), (0, 3.3)], 14, batang('bsw', '#5a4b39')); B = []; V, F = H.helai(.9, .075, 2, .5, .1, 1.2)
    for i in range(26):
        a = i * 2.4; el = g.uniform(-.25, 1.15); pj = g.uniform(3.0, 4.0); d = Vector((cos(a) * cos(el), sin(a) * cos(el), sin(el))); sm = d.cross(Vector((0, 0, 1))).normalized()
        for j in range(24):
            t = j / 23; tk = Vector((0, 0, 3.1)) + d * pj * t + Vector((0, 0, -1)) * pj * .6 * t * t; tg = (d + Vector((0, 0, -1)) * 1.2 * t).normalized(); sk = .4 + .8 * sin(pi * min(1, t * .9 + .12))
            for sd in (-1, 1): B.append((V, F, Matrix.Translation(tk) @ H.arah(sm * sd * .9 + tg * .5 + Vector((0, 0, -.2)), 0) @ Matrix.Scale(sk, 4), g.random()))
    H.rangkai(B, 'daunsawit', m); return 25
@daftar
def bambu():
    g = random.Random(6); m = daun('dbm', '#6f9434', '#a9b84e'); bt = batang('bbm', '#8f9a4c'); V, F = H.helai(.34, .05, 2, .4); B = []
    for i in range(20):
        a = g.uniform(0, 2 * pi); q = g.uniform(0, .5); t = g.uniform(5, 8); c = g.uniform(1.0, 2.6); P = [Vector((q * cos(a) + c * cos(a) * (k / 9) ** 2.3, q * sin(a) + c * sin(a) * (k / 9) ** 2.3, t * (k / 9) * (1 - .12 * (k / 9) ** 2))) for k in range(10)]; A.pipa([tuple(p) for p in P], .035, bt, 6)
        for j in range(120): k = g.uniform(2.5, 9); u = int(min(8, k)); p = P[u].lerp(P[u + 1], min(1, k - u)); an = g.uniform(0, 2 * pi); B.append((V, F, Matrix.Translation(p + Vector((g.uniform(-.35, .35), g.uniform(-.35, .35), g.uniform(-.2, .25)))) @ H.arah((cos(an), sin(an), g.uniform(-.7, .35)), g.uniform(-.6, .6)), g.random()))
    H.rangkai(B, 'daunbambu', m); return 25
@daftar
def pinang():
    m = daun('dpn', '#4b7a2d', '#7c9c3c'); o = H.kelapa(5.6, m, batang('bpn', '#a59c86'), 8, .1); besar(o, 1.5); return 25


POHON = list(D)
if os.path.exists(os.path.join(A.SINI, 'duniaseni2.py')): exec(open(os.path.join(A.SINI, 'duniaseni2.py')).read())
if __name__ == '__main__':
    apa, ke = sys.argv[1], sys.argv[2]; os.makedirs(ke, exist_ok=True); L = globals().get(apa.upper()) or apa.split(',')
    for n in L:
        for o in [o for o in bpy.data.objects if o.type in ("MESH", "CURVE", "FONT", "ARMATURE", "EMPTY") and o != al]: bpy.data.objects.remove(o)
        r = D[n](); print('gambar', n, flush=True)
        if isinstance(r, dict): animasi(n, ke, **r)
        elif isinstance(r, tuple): putaran(n, ke, *r)
        elif isinstance(r, list): berputar(n, ke, r[0], r[1:])
        else: potret(n, ke, r)
    json.dump(info, open(f'{ke}/{apa if len(apa) < 30 else "campur"}.json', 'w'))
