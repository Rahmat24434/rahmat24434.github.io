"""rumah.py <gaya kayu|beton> <siang|malam> <bagian> <folder> [skala] [sampel]: bagian dalam rumah pemain, kamera sama dengan warung"""
import sys, math, os, json, bpy, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import alat as A, warung as W, tumbuh as T, barang as B, adegan as D
from math import pi
from mathutils import Vector, Matrix
K = A.kotak; PUSAT, LEBAR = (.95, 1.12), 9.5
X0, X1, Y0, Y1, Z = -2.9, 3.35, -.55, 3.75, .14


def catat(f):
    a = set(bpy.data.objects); f(); return list(set(bpy.data.objects) - a)


def bangun(gaya):
    s = A.bersih(); M = W.bahan2(); kayu = gaya == 'kayu'; cat = A.bahan('catdinding', '#e9d9b6' if gaya == 'beton' else '#c79a68', .8, bercak=.12, warna2='#cbb88f', skala=2); lis = A.bahan('lis', '#ffffff', .5, lapis=.2); lw, lh = X1 - X0, 2.75
    A.lantai(-12, -12, 12, 12, -.02, A.bahan('luar', '#2b2622', .95)); K((lw + .3, Y1 - Y0 + .3, Z), ((X0 + X1) / 2, (Y0 + Y1) / 2, Z / 2 - .01), M['balok-rebah'], .02)
    if kayu:
        for i in range(24): K((lw / 24 - .006, Y1 - Y0, .03), (X0 + (i + .5) * lw / 24, (Y0 + Y1) / 2, Z), M['kayu'], .004)
        A.papan(lw, .16, .04, lh, M['kayu'], ((X0 + X1) / 2, Y1, Z)); A.papan(Y1 - Y0, .16, .04, lh, M['kayu'], (X0, (Y0 + Y1) / 2, Z), pi / 2)
        for x, y in ((X0, Y0), (X0, Y1), (X1, Y1)): K((.13, .13, lh), (x, y, Z), M['balok'], .012, dasar=True)
    else:
        A.lantai(X0, Y0, X1, Y1, Z + .01, M['keramik']); K((lw, .12, lh), ((X0 + X1) / 2, Y1 + .06, Z), cat, .01, dasar=True); K((.12, Y1 - Y0 + .12, lh), (X0 - .06, (Y0 + Y1) / 2 + .06, Z), cat, .01, dasar=True); K((lw, .03, .12), ((X0 + X1) / 2, Y1 - .01, Z), lis, .005, dasar=True); K((.03, Y1 - Y0, .12), (X0 + .01, (Y0 + Y1) / 2, Z), lis, .005, dasar=True)
    # jendela di dinding belakang dan pintu di dinding kiri
    lg = A.bahan('langitjdl', '#bfe3f7', .5, nyala=1.6); lg.name = 'langitjdl'
    K((1.5, .04, 1.15), (.35, Y1 - .035, Z + 1.55), lg, 0); [K((.06, .09, 1.2), (.35 + x, Y1 - .05, Z + 1.55), lis, .005) for x in (-.75, 0, .75)]; [K((1.56, .09, .06), (.35, Y1 - .05, Z + z), lis, .005) for z in (.98, 2.12)]; K((1.7, .2, .05), (.35, Y1 - .1, Z + .94), M['balok-rebah'], .01)
    kr = A.bahan('tirai', '#3d8f86' if kayu else '#c96a4a', .85, bercak=.1); [A.pipa([(.35 + sx * (.62 + .05 * i), Y1 - .12 - .03 * (i % 2), Z + 2.3), (.35 + sx * (.64 + .05 * i), Y1 - .12 - .03 * (i % 2), Z + .86)], .04, kr, 8) for sx in (-1, 1) for i in range(5)]; A.pipa([(-.75, Y1 - .12, Z + 2.33), (1.45, Y1 - .12, Z + 2.33)], .018, M['logam'])
    K((.05, .95, 2.1), (X0 + .04, .0, Z), M['balok'], .01, dasar=True); K((.04, .8, 1.98), (X0 + .075, .0, Z), M['kayu'], .02, dasar=True); A.tabung(.025, .06, (X0 + .1, .33, Z + 1.0), M['logam'], putar=(0, pi / 2, 0))
    # kasur atau ranjang di kanan belakang
    sp = A.bahan('seprai', '#f2ead8', .9, bercak=.1); sl = A.bahan('selimut', gambar=A.SINI + '/tekstur/sasir1.png', kasar=.9, uvskala=(1.2, 1.2))
    if kayu: K((1.9, 1.25, .18), (2.25, 3.0, Z), sp, .07, 3, dasar=True); zk = .2
    else: K((2.05, 1.4, .3), (2.25, 2.95, Z), M['balok-rebah'], .02, dasar=True); K((1.95, 1.3, .22), (2.25, 2.95, Z + .3), sp, .08, 3, dasar=True); K((.08, 1.4, .95), (3.28, 2.95, Z), M['balok'], .03, dasar=True); zk = .54
    K((1.15, 1.34 if not kayu else 1.22, .07), (1.9, 2.95 if not kayu else 3.0, Z + zk), A.bahan('selimut0', '#a8325a', .9), .03, 3, dasar=True); A.lantai(1.36, 2.32 if not kayu else 2.42, 2.44, 3.58, Z + zk + .073, sl); A.bantal(.42, .62, .15, sp, (2.92, 2.95, Z + zk + .1), (0, 0, pi / 2), 10)
    # tikar atau permadani, jam, meja kecil
    K((2.36, 1.56, .016), (-.55, 1.0, Z + .012), A.bahan('tepikarpet', '#7a2f2a' if not kayu else '#a8803f', .95), .006); A.lantai(-1.65, .28, .55, 1.72, Z + .024, A.bahan('permadani', gambar=A.SINI + '/tekstur/' + ('gedek' if kayu else 'sasir3') + '.png', kasar=.95, uvskala=(.9, .9)))
    A.tabung(.17, .04, (-1.7, Y1 - .03, Z + 2.0), lis, 32, putar=(pi / 2, 0, 0)); K((.012, .01, .1), (-1.7, Y1 - .08, Z + 2.04), M['gelap'], 0); K((.08, .01, .012), (-1.67, Y1 - .08, Z + 2.0), M['gelap'], 0)
    K((.5, .42, .5), (1.0, 3.35, Z), M['kayu'], .015, dasar=True); A.bubut([(.09, 0), (.04, .03), (.03, .2), (.0, .2)], 16, M['logam'], letak=(1.0, 3.35, Z + .5)); A.bubut([(.17, 0), (.1, .19)], 20, A.bahan('kap', '#ffe2a8', .7, nyala=1.2), letak=(1.0, 3.35, Z + .68), tutup=False)
    H = {}
    def dapur():
        K((.62, 2.1, .85), (-2.52, 2.55, Z), M['kayu'], .015, dasar=True); K((.68, 2.16, .05), (-2.52, 2.55, Z + .85), A.bahan('meja-dapur', '#d9d5cb', .25, lapis=.4), .01, dasar=True); K((.36, .62, .1), (-2.5, 2.2, Z + .9), M['logam'], .02, dasar=True); [A.tabung(.09, .03, (-2.5, 2.04 + .32 * i, Z + 1.0), M['gelap']) for i in range(2)]; A.bubut([(.0, 0), (.13, 0), (.15, .13), (.15, .15), (0, .15)], 24, M['logam'], letak=(-2.5, 2.36, Z + 1.03)); A.bubut([(0, 0), (.08, 0), (.17, .06), (.16, .065), (.07, .012), (0, .012)], 24, M['gelap'], letak=(-2.5, 2.04, Z + 1.03)); K((.3, 1.5, .04), (-2.7, 2.6, Z + 1.75), M['balok'], .008); [A.tabung(.05, .13, (-2.68, 2.05 + .17 * i, Z + 1.77), A.bahan('toplesd' + str(i % 3), ['#c96a4a', '#e6c46a', '#5f8f5a'][i % 3], .3, lapis=.4)) for i in range(7)]; [K((.02, .4, .5), (-2.2, 1.9 + .5 * i, Z + .42), M['balok'], .008) for i in range(3)]; B.galon().location = (-2.45, 3.28, Z + .9)
    def lemari():
        K((1.15, .55, 2.0), (-.9, 3.42, Z), M['kayu'], .02, dasar=True); [K((.53, .03, 1.8), (-.9 + sx * .28, 3.13, Z + .1), M['balok'], .02, dasar=True) for sx in (-1, 1)]; K((.36, .01, 1.3), (-.62, 3.11, Z + .4), A.bahan('cermin', '#dfe8ea', .03, 1), .004, dasar=True); [A.tabung(.018, .05, (-.9 + sx * .06, 3.08, Z + 1.05), M['logam'], putar=(pi / 2, 0, 0)) for sx in (-1, 1)]; K((.7, .4, .22), (-.9, 3.4, Z + 2.0), A.bahan('koper', '#7a4a34', .5), .04, dasar=True)
    def tv():
        K((.46, 1.15, .42), (-2.62, 1.0, Z), M['kayu'], .02, dasar=True); [K((.02, .34, .26), (-2.38, 1.0 + .37 * i, Z + .08), M['balok'], .01, dasar=True) for i in (-1, 0, 1)]; K((.06, 1.02, .62), (-2.66, 1.0, Z + .5), M['gelap'], .012, dasar=True); K((.01, .95, .54), (-2.626, 1.0, Z + .54), A.bahan('layartv', '#3f86c4', .1, nyala=.9, lapis=.6), 0, dasar=True); K((.2, .3, .03), (-2.62, 1.0, Z + .43), M['gelap'], .01, dasar=True)
    def sofa():
        m = A.bahan('sofa', '#2f7f7a', .85, bercak=.12); K((.8, 1.7, .4), (1.25, .9, Z + .05), m, .09, 4, dasar=True); K((.24, 1.7, .5), (1.58, .9, Z + .38), m, .09, 4, dasar=True); [K((.8, .2, .28), (1.25, .9 + t * .8, Z + .4), m, .08, 4, dasar=True) for t in (-1, 1)]; [A.bantal(.4, .4, .14, A.bahan('btl' + w, w, .9), (1.38, .55 + .7 * i, Z + .66), (0, 1.1, 0), 10) for i, w in enumerate(['#f0b429', '#e8e0cc'])]
    def kulkas(): b = W.isi(); W.kulkas(M, b, -2.45, 3.32, Z, t=1.8) if False else (K((.72, .7, 1.75), (-1.75, 3.32, Z), A.bahan('kulkasr', '#dfe5e8', .25, lapis=.6), .05, 3, dasar=True), K((.7, .02, .02), (-1.75, 2.965, Z + 1.2), M['gelap'], 0), [K((.03, .04, .34), (-1.48, 2.94, Z + z), M['logam'], .008) for z in (1.42, .9)])
    def foto():
        [ (K((l, .03, t), (x, Y1 - .03, Z + z), M['balok'], .008), A.bidang(l - .07, t - .07, (x, Y1 - .052, Z + z), A.bahan('ft' + str(i), gambar=A.SINI + '/label/' + f, kasar=.4) if f else A.bahan('ftk' + str(i), ['#d8c39a', '#9fb8a8', '#c9a08a'][i], .5))) for i, (l, t, x, z, f) in enumerate([(.6, .5, 2.2, 1.75, 'foto-album.png'), (.34, .42, 2.78, 1.72, None), (.34, .42, 1.66, 1.72, None)])]
        T.semak(.32, 90, .5, .13, M['daun1'], pipih=1.3, benih=3).location = (3.0, 1.9, Z + .3); A.bubut([(.13, 0), (.19, .3), (.2, .32), (0, .32)], 20, A.bahan('potr', '#e8e2d4', .4, lapis=.4), letak=(3.0, 1.9, Z)); A.pipa([(-1.0, .8, Z + 2.72), (-1.0, .8, Z + 2.2)], .01, M['gelap'])
    for n, f in (('dapur', dapur), ('lemari', lemari), ('tv', tv), ('sofa', sofa), ('kulkas', kulkas), ('foto', foto)): H[n] = catat(f)
    A.kamera(D.titik_dunia(*PUSAT), LEBAR, 30, 40, px=D.PX); return s, M, H


def cahaya(w):
    for o in [o for o in bpy.data.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
    m = bpy.data.materials['langitjdl'].node_tree.nodes['Principled BSDF']
    if w == 'siang': A.langit('#cfe0f2', .75); A.matahari(3.4, (.42, .34, -1), '#ffe9c4', 5); A.lampu((.4, 1.4, 2.5), 26, '#ffdcae', .4); e = .35; m.inputs['Emission Strength'].default_value = 1.6
    else: A.langit('#3a4a7a', .3); A.lampu((.1, 1.2, 2.75), 215, '#ffd3a0', .25); A.lampu((1.0, 3.3, Z + .85), 18, '#ffbf73', .08); A.lampu((2.4, -.2, 2.6), 60, '#ffcf9a', .3); e = .62; m.inputs['Emission Strength'].default_value = .12
    bpy.context.scene.view_settings.exposure = e


if __name__ == '__main__':
    import numpy as np
    gaya, w, bg, ke = sys.argv[1:5]; q = float(sys.argv[5]) if len(sys.argv) > 5 else 1; sp = int(sys.argv[6]) if len(sys.argv) > 6 else 72; D.PX = (int(2048 * q), int(1152 * q)); os.makedirs(ke, exist_ok=True); s, M, H = bangun(gaya); cahaya(w); N = list(H); nm = f'{gaya}-{w}-{bg}'
    def tampil(k):
        for i, n in enumerate(N):
            for o in H[n]: o.hide_render = i >= k
    def baca(f): im = bpy.data.images.load(f); im.colorspace_settings.name = 'Non-Color'; a = np.empty(im.size[0] * im.size[1] * 4, 'f'); im.pixels.foreach_get(a); a = a.reshape(im.size[1], im.size[0], 4)[::-1].copy(); bpy.data.images.remove(im); return a
    if bg in ('dasar', 'semua'): tampil(0 if bg == 'dasar' else 9); A.render(f'{ke}/{nm}.png', sp)
    else:
        i = N.index(bg); r = s.render; r.resolution_percentage = 25; L = []
        for k in (i, i + 1): tampil(k); A.render(f'{ke}/_{k}.png', 24); L.append(baca(f'{ke}/_{k}.png')); os.remove(f'{ke}/_{k}.png')
        d = np.abs(L[0] - L[1])[..., :3].max(2); d = (d[:-1, :-1] + d[1:, :-1] + d[:-1, 1:] + d[1:, 1:]) / 4 > .035; ys, xs = np.where(d); x0, x1, y0, y1 = [int(v) for v in (np.percentile(xs, .4), np.percentile(xs, 99.6), np.percentile(ys, .4), np.percentile(ys, 99.6))]; g, f = 26, 4; W_, H_ = D.PX; x0, y0, x1, y1 = max(0, x0 * f - g), max(0, y0 * f - g), min(W_, x1 * f + g), min(H_, y1 * f + g); r.resolution_percentage = 100
        r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0 / W_, x1 / W_, 1 - y1 / H_, 1 - y0 / H_; A.render(f'{ke}/{nm}.png', sp); json.dump(dict(x=x0, y=y0, w=x1 - x0, h=y1 - y0, W=W_, H=H_), open(f'{ke}/{nm}.json', 'w'))
