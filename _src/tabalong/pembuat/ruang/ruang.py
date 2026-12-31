"""Ruangan: fungsi yang menyusun isinya. x kanan, y ke dalam (kamera di selatan), satuan meter."""
from barangtoko import *
RUANG = {}
def ruang(f): RUANG[f.__name__] = f; return f
def waktu(w, L, s):
    """siang: cahaya dari jendela dan matahari; malam: lampu saja"""
    for o in L:
        d = o.data; e = o.get('e0') or d.energy; o['e0'] = e
        if o.get('jendela'): d.energy = e * (1.0 if w == 'siang' else .035)
        elif o.get('malam'): d.energy = e * (.0 if w == 'siang' else 1.6)
        elif d.type == 'SUN': d.energy = e if w == 'siang' else 0
        else: d.energy = e * (.30 if w == 'siang' else 1.0)
# ---------- rumah ----------
def _rumah(gaya):
    ky = gaya == 'kayu'; w, d, t = 11, 8, 2.9; dp = papan('#d9b98c', '#c9a676', '#8d6a43', (3, .19), 'xz') if ky else m('#f4ede0', .85); ds = papan('#d9b98c', '#c9a676', '#8d6a43', (3, .19), 'yz') if ky else m('#efe6d6', .85); dm = {'u': dp, 's': dp, 't': ds, 'b': ds}
    if not ky: dm['b'] = m('#8fb0a4', .85)
    kamar(w, d, t, papan('#b98652', '#a47242', '#6a4526', (1.5, .15)) if ky else ubin('#efe9dd', '#e6dfd1', '#c9c0ae', .6), dm, jendela=[('u', -4.1, 1.0, 1.15, 1.1), ('u', 3.0, 1.6, 1.0, 1.25), ('b', .2, 1.7, .9, 1.35), ('t', .2, 1.5, 1.0, 1.2)], pintu=('b', -2.7, .95))
    # kamar mandi: ubin sendiri di pojok kanan depan
    jaring([(2.1, -4, .006), (5.5, -4, .006), (5.5, -1.2, .006), (2.1, -1.2, .006)], [(0, 1, 2, 3)], ubin('#cfe3e4', '#bfd8da', '#f3f8f8', .3), False); [jaring(V, [(0, 1, 2, 3)], ubin('#eaf4f4', '#e0eeee', '#c4d6d6', .2, .006, 'yz'), False) for V in ([(5.49, -1.2, 0), (5.49, -4, 0), (5.49, -4, 1.9), (5.49, -1.2, 1.9)],)]
    b = papan('#c79a66', '#b58954', '#7a5836', (.16, 3), 'xz') if ky else m('#f6f0e4', .8)
    sekat(2.1, -4, 2.1, -2.35, b=b); sekat(2.1, -1.2, 5.5, -1.2, b=b); sekat(1.35, .75, 1.35, 4, b=b); sekat(2.5, .75, 5.5, .75, b=b) if 0 else sekat(1.35, .75, 2.3, .75, b=b); sekat(3.5, .75, 5.5, .75, b=b); sekat(-1.1, 1.0, .1, 1.0, b=b)
    grup(lambda: mandi(3.3, 2.7), 3.8, -2.6)
    # ruang keluarga
    grup(lambda: karpet(2.9, 2.1, m('#b8503f', .95) if ky else m('#d8cbb2', .95), .1, m('#e8d2a6', .95) if ky else m('#a8917a', .95)), -2.4, -1.35)
    grup(lambda: (rakTV(1.75, False), grup(lambda: tv(1.25, 1.04), 0, .02), titik('tv', 0, -1.2, 90)), -2.4, .62, 0, bagian='tv'); grup(lambda: (grup(konsol, .0, .0, 0, .5), titik('konsol', -.55, -1.2, 90)), -1.55, .6, 0, 0, bagian='konsol')
    grup(lambda: sofa(1.95, m('#5f8a7f', .92) if ky else m('#8a94a8', .92)), -2.4, -2.75, 180, bagian='sofa'); grup(lambda: (keping(.95, .5, .035, kayu('#b98552', '#8f6034'), .34, .05), kaki4(.95, .5, .34, kayu('#8f6034', '#6a4424'), .02), halang(0, 0, .95, .5), label((.2, .05, .375), (.2, .14, .03), 52)), -2.4, -1.35)
    grup(lambda: rakbuku(1.15), .75, .78 - .15 if 0 else -3.0, -90, bagian='rakbuku') if 0 else grup(lambda: rakbuku(1.15), -5.3, 1.35, 90, bagian='rakbuku'); grup(akuarium, .55, .76, 0, bagian='akuarium'); grup(lambda: (pot(1.25), 0), -5.05, -.75, bagian='foto'); grup(lambda: (pemandangan((-.55, 3.96, 1.75), .8, .55), bingkai((.35, 3.96, 1.8), .42, .55, sel=5)), 0, 0, bagian='foto'); grup(radio, -5.2, 2.2, 90, 0) if 0 else None
    grup(lambda: sajadah(), .75, -1.9, 0); grup(lambda: (kotak((0, 0, .36), (.5, .34, .72), kayu(), .012, 1), grup(radio, 0, 0, 0, .72), halang(0, 0, .5, .36), titik('radio', 0, -.6, 90)), .8, -3.55, 180)
    # dapur dan meja makan
    grup(lambda: dapur(2.9, True, '#e9e3d6' if not ky else '#c9d6c4'), -3.4, 3.66, 0, bagian='dapur'); grup(lambda: kulkas('#d9dee2' if not ky else '#a8cfc8'), -1.5, 3.62, 0, bagian='kulkas')
    def makan(): mejabundar(.62, .74, None, '#6a4a2c'); [grup(lambda: kursi(None, '#d8654a', 'makan'), math.cos(a) * .92, math.sin(a) * .92, math.degrees(a) + 90) for a in (PI / 2 + .1, PI, 0, -PI / 2)]; tabung((0, 0, .78), .13, .05, m('#e9e1d3', .5), 20, r2=.17); [bola((x, y, .84), .045, m(c, .5), 10) for x, y, c in ((-.05, .02, '#e8a01c'), (.05, .03, '#d8432f'), (0, -.05, '#8ab83a'))]
    grup(makan, -.55, 2.35); grup(lambda: mesincuci(), .85, 3.62, 0, bagian='mesincuci')
    # kamar tidur
    grup(lambda: ranjang(1.7, 2.05, None, '#eef2f6', ('#3f6f8f', '#f4efe2') if ky else ('#b8606a', '#f6ece4')), 3.1, 2.92); grup(nakas, 1.85, 3.72); grup(nakas, 4.35, 3.72); grup(lambda: lemari(1.5), 5.15, 1.75, -90, bagian='lemari'); grup(lambda: karpet(1.3, .8, m('#e8d9b8', .95), .1, m('#c08a5a', .95)), 3.0, 1.35); grup(boks, 1.95, 1.55, 90, bagian='boks'); grup(mainan, -.6, -2.6, bagian='boks')
    if not ky: grup(lambda: pot(.8), 5.1, .3)
    for x, y, e in ((-2.4, -1.4, 62), (-2.4, 2.4, 62), (3.4, 2.3, 52), (3.8, -2.6, 46), (.9, -1.6, 30)): lampuk(x, y, t, e)
    sn = B.matahari((.62, -.55, -.72), 2.6, '#ffe9c8', 1.5); return {'waktu': ['siang', 'malam'], 'sasaran': {'siang': .52, 'malam': .40}}
@ruang
def kayu_(): return _rumah('kayu')
@ruang
def beton(): return _rumah('beton')
# ---------- toko ----------
def _toko(w, d, lantai, dinding, W=(240, 3.0), t=3.0, jendela=None, lampu=None, **k):
    kamar(w, d, t, lantai, dinding, jendela=jendela if jendela is not None else [('b', .9, 1.9, .55, 1.9)], pintu=('b', -d / 2 + 1.1, 1.05), **k); nx, ny = lampu or (max(2, round(w / 3.2)), max(2, round(d / 3.2)))
    for i in range(nx):
        for j in range(ny): lampuk((i + .5) * w / nx - w / 2, (j + .5) * d / ny - d / 2, t, 46, .7, '#fff0d8')
@ruang
def busana():
    _toko(9.5, 7.2, papan('#d8b688', '#caa677', '#a88457', (1.6, .18)), {'u': m('#2f4a52', .85), 't': m('#f1e7d8', .85), 'b': m('#f1e7d8', .85), 's': m('#f1e7d8', .85)}); grup(lambda: karpet(3.2, 2.2, m('#e6d4c0', .95), .1, m('#b8644a', .95)), -.6, -.6)
    grup(lambda: raklipat(2.6), -2.9, 3.35); grup(lambda: raklipat(2.6, W=['#5a1f2a', '#c98a3a', '#2a4a3a', '#7a3a5a', '#d8b06a', '#1f3a5a']), .2, 3.35); [bingkai((-1.35, 3.57, 2.35), .8, .5, sel=3), bingkai((-3.6, 3.57, 2.35), .8, .5, sel=2)]
    grup(gantungan, -2.4, .9); grup(gantungan, -2.4, -1.0); grup(lambda: gantungan(1.5, 13, 1.42, ['#5a1f2a', '#c98a3a', '#2a4a3a', '#7a3a5a']), .9, .9); grup(lambda: mejabundar(.5, .62), -.6 + 1.5, -1.0); [grup(lambda: [kotak((0, 0, .66 + u * .045), (.28, .26, .042), m(BJ[(i + u) % 10], .9), .015, 2) for u in range(4)], .9 + math.cos(a) * .27, -1 + math.sin(a) * .27, math.degrees(a)) for i, a in enumerate((.6, 2.7, 4.7))]
    grup(lambda: manekin('#d8432f', '#1f2a44'), -4.1, -.2, 40); grup(lambda: manekin('#e8b04a', '#7a4a8a', True), -4.1, -1.1 + 2.2, 50); grup(lambda: manekin('#2a4a3a', '#c98a3a', True), 2.6, 2.95, -20); grup(lambda: bilik(1.15), 4.1, 2.95, 0); grup(lambda: cermin(), 4.65, 1.3, -90); grup(lambda: kasir(1.7, '#f6f0e6', '#2f4a52'), 3.55, -1.7, -90); grup(lambda: pot(1.2), 4.3, -3.1); titik('baju', -.4, -.1, 90); return {}
@ruang
def sepeda_():
    _toko(9.5, 7, bintik('#c9c6bf', '#b9b6af', 14), {'u': m('#e8a51d', .85), 't': m('#f2efe8', .85), 'b': m('#f2efe8', .85), 's': m('#f2efe8', .85)}); grup(rodadinding, -2.2, 3.5); bingkai((.3, 3.47, 1.9), .9, .9, sel=4)
    for i, (c, j) in enumerate((('#d8432f', 'gunung'), ('#1c1e24', 'balap'), ('#5aa8a8', 'keranjang'))): grup(lambda: displaysepeda(c, j), -3.0 + i * 2.15, 1.35, -14)
    for i, (c, j) in enumerate((('#2f6a9a', 'gunung'), ('#e8587a', 'keranjang'), ('#e8b04a', 'balap'))): grup(lambda: displaysepeda(c, j), -3.0 + i * 2.15, -.85, -14)
    grup(lambda: rakhelm(1.8), 3.6, 3.3); grup(lambda: kasir(1.7, '#2b2f38', '#e8a51d'), 3.7, -1.4, -90); grup(lambda: (meja(1.6, .7, .85, kayu('#8a5a34', '#653e20')), kotak((-.4, 0, .93), (.36, .2, .14), m('#d8432f', .4), .015, 2), tabung((.3, .05, .9), .09, .1, m('#23262d', .5), 16)), -.2, 3.05); grup(lambda: alatdinding(), -.0, 3.6) if 0 else None; grup(lambda: pot(1.0), -4.3, 3.0); return {}
@ruang
def gim():
    _toko(9.5, 7, bintik('#3a3d4a', '#2f323d', 10), {'u': m('#1d2233', .8), 't': m('#252b40', .8), 'b': m('#252b40', .8), 's': m('#252b40', .8)}, jendela=[('b', .9, 1.7, .7, 1.6)]); [jaring([(x0, 3.488, 2.62), (x1, 3.488, 2.62), (x1, 3.488, 2.66), (x0, 3.488, 2.66)], [(0, 1, 2, 3)], m(c, pancar=5, warna_pancar=c), False) for x0, x1, c in ((-4.7, 0, '#ff4a8a'), (0, 4.7, '#3ab0ff'))]; [B.lampu((x, 3.3, 2.6), (x, 1.5, 1.2), (4, .2), 26, c) for x, c in ((-2.4, '#ff5a98'), (2.4, '#4ab8ff'))]
    for i, c in enumerate(('#ff4a8a', '#5aa8ff', '#6affb0')): grup(lambda: (demo(c), grup(lambda: tv(1.05, 1.62), 0, .22), grup(lambda: beanbag(('#d8432f', '#2f6a9a', '#3f8a5a')[i]), 0, -1.55)), -3.1 + i * 1.75, 3.0)
    grup(lambda: rakgim(1.7), 2.75, 3.25); grup(lambda: rakgim(1.7), 4.5, 1.9, -90); grup(lambda: etalase(1.7, 'hp'), -.9, -1.2); grup(lambda: etalase(1.7, 'hp'), -2.9, -1.2); grup(lambda: etalase(1.4, 'jam'), .95, -1.2); [grup(lambda: (kotak((0, 0, .5), (.34, .3, 1.0), m('#15171c', .5), .02, 2), [tabung((0, -.152, z), r, .01, m('#3a3f4a', .5), 20, putar=(PI / 2, 0, 0)) for z, r in ((.32, .12), (.7, .09))], halang(0, 0, .34, .3)), 4.4, y, -90) for y in (.4,)]; grup(lambda: kasir(1.8, '#23262f', '#5aa8ff'), 3.6, -1.9, -90); bingkai((3.6, 3.47, 2.25), .7, .7, sel=7) if 0 else None; titik('konsolbeli', 2.75, 2.55, 90); return {'sasar': .30}
@ruang
def motor():
    _toko(11, 7.6, ubin('#eceae6', '#e2dfd9', '#c6c1b8', .8), {'u': m('#a8201c', .8), 't': m('#f4f2ee', .85), 'b': m('#f4f2ee', .85), 's': m('#f4f2ee', .85)}, jendela=[('b', 1.0, 2.4, .4, 2.1)]); kotak((-2.6, 3.76, 2.1), (3.2, .04, .9), m('#ffffff', .6), .01, 1); lembar((-3.4, 3.73, 2.1), .86, .86, 6, 4, gbr('poster')); lembar((-1.9, 3.73, 2.1), .86, .86, 14, 4, gbr('poster'))
    for i, (n, id_) in enumerate((('motorb_k', 'motor'), ('motor_k', 'matic'), ('trail_k', 'trail'))): grup(lambda: (keping(2.35, 1.15, .1, m('#d8d4cc', .4), 0, .2), keping(2.15, .95, .012, m('#23262d', .6), .1, .15), model(n, 0, 0, 0, .112), halang(0, 0, 2.3, 1.05), titik('kend', 0, -.95, 90, isi=id_)), -3.7 + i * 2.75, .9, -24)
    grup(lambda: rakhelm(2.2), 3.8, 3.6); grup(lambda: (meja_kantor(1.5), TTK.append({'id': 'penjaga', 'x': 0, 'y': .75, 'h': -90}), titik('kasir', 0, -.8, 90), [grup(lambda: kursi(None, '#a8201c'), i * .4, -1.05, 180) for i in (-1, 1)]), 3.6, -1.6, -90); grup(lambda: kursitunggu(3, '#a8201c'), -2.4, -2.6, 180); grup(lambda: pot(1.3), -5.0, 3.2); grup(lambda: pot(1.3), 5.0, 3.2 - .9); return {}
@ruang
def mobil():
    _toko(16, 10.5, ubin('#e6e7e8', '#dcdedf', '#bfc3c6', 1.0), {'u': m('#1c2738', .8), 't': m('#eef0f2', .85), 'b': m('#eef0f2', .85), 's': m('#eef0f2', .85)}, jendela=[('b', 1.2, 4.2, .3, 2.5)], t=3.6); [jaring([(x, 5.24, 2.9), (x + 3.6, 5.24, 2.9), (x + 3.6, 5.24, 2.96), (x, 5.24, 2.96)], [(0, 1, 2, 3)], m('#ffffff', pancar=6, warna_pancar='#ffffff'), False) for x in (-7.4, -1.8, 3.8)]
    for i, (n, id_) in enumerate((('mobil_b', 'bekas'), ('mobil_a', 'keluarga'), ('pikap', 'pikap'))): grup(lambda: (tabung((0, 0, .05), 2.75, .1, m('#cfd3d6', .4), 56, .02), tabung((0, 0, .103), 2.55, .008, m('#3a4250', .5), 56), model(n, 0, 0, 0, .108), halang(0, 0, 4.6, 2.0), titik('kend', 0, -1.6, 90, isi=id_)), -4.7 + i * 5.0 - (.4 if i == 2 else 0), 1.5, 24)
    grup(lambda: (meja_kantor(1.7), TTK.append({'id': 'penjaga', 'x': 0, 'y': .75, 'h': -90}), titik('kasir', 0, -.8, 90)), 4.9, -3.0, -60); grup(lambda: sofa(2.3, m('#2c3a52', .9), ('#d8dde4', '#c83a32'), 'duduk'), -1.6, -4.2, 180); grup(lambda: mejabundar(.4, .42), -1.6, -2.9); [grup(lambda: pot(1.5), x, y) for x, y in ((-7.4, 4.6), (7.4, 4.6), (7.3, -4.5))]; return {}
@ruang
def mini():
    _toko(10, 7.6, ubin('#f1f3f2', '#e8ebe9', '#cdd3d0', .5), {'u': m('#1f8a52', .8), 't': m('#f6f8f6', .85), 'b': m('#f6f8f6', .85), 's': m('#f6f8f6', .85)}, jendela=[('b', .9, 2.2, .5, 2.0)]); grup(lambda: kulkasminum(3), -3.2, 3.4); grup(lambda: rakgondola(2.6, [40, 24, 32, 32], 1.7, False), -.4, 3.5); grup(lambda: rakgondola(1.9, [24, 28, 24, 30], 1.7, False), 2.05, 3.5); lembar((-.6, 3.785, 2.3), .7, .7, 1, 4, gbr('poster')); lembar((1.6, 3.785, 2.3), .7, .7, 0, 4, gbr('poster'))
    grup(lambda: rakgondola(2.6, [0, 4, 16, 20]), -2.3, .95); grup(lambda: rakgondola(2.6, [8, 12, 16, 20]), -2.3, -1.1); grup(lambda: rakgondola(1.7, [36, 32, 4, 0]), .75, .95); grup(lambda: rakgondola(1.7, [20, 22, 16, 17]), .75, -1.1)
    grup(lambda: kasir(1.9, '#f6f8f6', '#1f8a52'), 3.7, -1.3, -90); grup(lambda: rakgondola(1.4, [40, 44, 40, 44], 1.6, False, 'obat'), 4.75, 1.5, -90); [grup(lambda: peti(c), x, 2.95 if 0 else -3.2, 0) for x, c in ((-.4, '#e8a01c'), (.25, '#d8432f'), (.9, '#8ab83a'))]; titik('buah', .25, -2.6, -90); return {}
@ruang
def mebel():
    _toko(11, 8, papan('#c79a66', '#b98b57', '#8a6238', (1.6, .18)), {'u': m('#e9dfcf', .85), 't': m('#b8c4b4', .85), 'b': m('#e9dfcf', .85), 's': m('#e9dfcf', .85)}); grup(lambda: ranjang(1.7, 2.0, None, '#f4f1ea', ('#7a8a6a', '#f4efe2')), -3.9, 2.8); grup(nakas, -2.6, 3.7); grup(lambda: lemari(1.5), -1.3, 3.65); grup(lambda: (dapur(2.3, True, '#dfe6e2'),), 1.4, 3.65); grup(lambda: kulkas('#c8504a'), 3.1, 3.6); grup(lambda: rakbuku(1.1, 1.8, 5, .6), 4.6, 3.75)
    grup(lambda: karpet(3.0, 2.2, m('#e8dcc4', .95), .1, m('#8a9a84', .95)), -2.3, -1.3); grup(lambda: sofa(2.1, m('#c8784a', .92), ('#f0e6d0', '#7a8a6a'), 'duduk'), -2.3, -2.3, 180); grup(lambda: (rakTV(1.6, False), grup(lambda: tv(1.1, .96), 0, .02)), -2.3, .1); grup(akuarium, -.75, .15)
    def set_(): mejabundar(.6, .74); [grup(lambda: kursi(None, c), math.cos(a) * .92, math.sin(a) * .92, math.degrees(a) + 90) for a, c in ((PI / 2, '#d8654a'), (PI, '#5a8a6a'), (0, '#e8b04a'))]
    grup(set_, 1.5, .2); grup(lambda: mesincuci(), 4.9, 1.9, -90); grup(lambda: kasir(1.7, '#f6f0e6', '#c8784a'), 4.1, -1.6, -90); grup(lambda: pot(1.4), 5.0, .8) if 0 else grup(lambda: pot(1.4), 1.6, -3.3); [lampugantung(x, .2, 2.05, c) for x, c in ((1.5, '#c8784a'),)]; [titik('perabot', x, y, 90) for x, y in ((-2.2, 1.6), (1.4, 2.4), (3.6, 2.5), (.1, -1.6))]; return {}
@ruang
def olahraga():
    _toko(9.5, 7, papan('#d9b47e', '#cfa86f', '#b08a52', (2.4, .09)), {'u': m('#1a4ac0', .8), 't': m('#f2f4f6', .85), 'b': m('#f2f4f6', .85), 's': m('#f2f4f6', .85)}); grup(lambda: raksepatu(2.6), -2.9, 3.3); grup(rakraket, .3, 3.49); lembar((2.1, 3.485, 1.85), .85, .85, 4, 4, gbr('poster')); grup(rakjoran, 3.9, 3.2)
    grup(lambda: (kotak((0, 0, .3), (1.5, .8, .08), kayu(), .01, 1), kaki4(1.5, .8, .3, m('#23262d'), .02), [bola_(c, -.55 + (i % 5) * .275, -.2 + (i // 5) * .38, .45) for i, c in enumerate(('#ffffff', '#e8602a', '#ffe04a', '#ffffff', '#3d7be0', '#e8602a', '#ffffff', '#4aa85a', '#ffe04a', '#ffffff'))], halang(0, 0, 1.5, .85), titik('bolabeli', 0, -.8, 90)), -2.6, .6); grup(lambda: gantungan(1.5, 12, 1.42, ['#d8201a', '#ffffff', '#1a4ac0', '#ffe04a', '#0f5a2a']), .3, .9); grup(lambda: gantungan(1.5, 12, 1.42, ['#23262d', '#ffffff', '#e8602a', '#2ab0b0']), .3, -1.0)
    grup(lambda: (kotak((0, 0, .45), (1.3, .4, .06), m('#23262d', .6), .02, 2), kaki4(1.3, .4, .43, m('#8d949a', .3), .02), halang(0, 0, 1.3, .45), titik('duduk', 0, -.5, -90, lx=0, ly=0, lz=.02, lh=-90)), -2.6, -1.3); grup(lambda: kasir(1.7, '#f2f4f6', '#1a4ac0'), 3.6, -1.5, -90); grup(lambda: manekin('#d8201a', '#ffffff'), -4.2, 2.0 - .6, 45); grup(lambda: rakgondola(1.3, [60, 61, 60, 63], 1.5, False, 'pancing'), 4.55, 1.2, -90); return {}
@ruang
def makan():
    _toko(10.5, 7.8, ubin('#c8643c', '#bb5a34', '#8a4226', .4), {'u': m('#f6e4bc', .85), 't': m('#f6e4bc', .85), 'b': m('#f6e4bc', .85), 's': m('#f6e4bc', .85)}, bawah={'u': papan('#a87246', '#986338', '#6a4424', (.14, 3), 'xz'), 't': papan('#a87246', '#986338', '#6a4424', (.14, 3), 'yz'), 'b': papan('#a87246', '#986338', '#6a4424', (.14, 3), 'yz'), 's': papan('#a87246', '#986338', '#6a4424', (.14, 3), 'xz')}, tb=1.0, jendela=[('b', .9, 1.9, 1.1, 1.3), ('t', .4, 1.9, 1.1, 1.3)])
    grup(lambda: etalase(2.3, 'lauk', 1.1), -2.6, 2.35); grup(lambda: dapur(2.9, False, '#d8dce0', m('#c8ccd0', .3)), -2.6, 3.55); TTK.append({'id': 'penjaga', 'x': -2.0, 'y': 2.9, 'h': -90}); grup(lambda: kasir(1.3, '#a87246', '#e8b04a'), .3, 2.9); lembar((.4, 3.885, 2.15), .95, .95, 8, 4, gbr('poster')); grup(lambda: kulkasminum(1), 1.9, 3.5); pemandangan((3.6, 3.88, 2.0), 1.3, .75); grup(lambda: tv(.95, 2.15), -4.6, 3.8) if 0 else None
    def set_(c): meja(1.3, .8, .74, kayu('#a8703c', '#824f26')); [grup(lambda: kursi(kayu('#8a5a30', '#653e1c'), c, 'makan'), x, y, a) for x, y, a in ((-.33, -.72, 180), (.33, -.72, 180), (-.33, .72, 0), (.33, .72, 0))]; tabung((.0, .1, .79), .035, .1, m('#d8322a', .4), 12); tabung((.1, .12, .78), .03, .08, m('#3a1f12', .4), 12); kotak((-.12, .1, .775), (.12, .08, .06), m('#ffffff', .6), .01, 1); keping(.3, .22, .012, m('#2f6a4a', .6), .74, .03, -.35, -.18); keping(.3, .22, .012, m('#2f6a4a', .6), .74, .03, .35, -.18)
    for i, (x, y) in enumerate(((-3.2, -.2), (-.6, -.2), (2.0, -.2), (-1.9, -2.5), (.8, -2.5), (4.0, 1.2), (3.6, -2.3))): grup(lambda: set_(('#e8b04a', '#d8654a')[i % 2]), x, y)
    grup(lambda: pot(1.2), 4.9, 3.4); [lampugantung(x, y, 2.05, '#a8322a', 14) for x, y in ((-3.2, -.2), (-.6, -.2), (2, -.2))]; return {}
@ruang
def kafe():
    bt = ubin('#a8543a', '#96472f', '#cbb9a4', (.24, .08), .008, 'xz', .5, .5); _toko(10, 7.4, papan('#9a7048', '#8a623c', '#5a3e24', (1.6, .17)), {'u': bt, 't': m('#33443c', .85), 'b': m('#33443c', .85), 's': m('#33443c', .85)}, jendela=[('b', .9, 2.4, .5, 1.95), ('t', -.6, 2.2, .7, 1.7)]); grup(lambda: barkopi(3.3), -2.6, 1.9); [kotak((-2.6, 3.52, z), (3.2, .3, .04), kayu('#c89a62', '#9f7040'), .006, 1) for z in (1.5, 2.0)]; [tabung((-3.95 + i * .27, 3.5, 1.52 + .11 + (i % 3) * .0), .055, .2, m(BJ[(i * 3) % 10], .3), 12, .01) for i in range(11)]; [label((-3.9 + i * .3, 3.5, 2.02), (.2, .14, .26), (4, 5, 6, 7)[i % 4]) for i in range(10)]; lembar((.35, 3.69, 1.9), .95, .95, 9, 4, gbr('poster')); [grup(lambda: bangkubar(), x, .95) for x in (-3.9, -2.1)] if 0 else None
    def set_(c, r=.38): mejabundar(r, .72, kayu('#c89a62', '#9f7040')); [grup(lambda: kursi(m('#23262d', .5), c, 'duduk'), math.cos(a) * .72, math.sin(a) * .72, math.degrees(a) + 90) for a in (.25, PI - .25)]; tabung((.1, .02, .77), .035, .07, m('#ffffff', .4), 14); tabung((-.08, -.06, .765), .03, .055, m('#e8a04a', .4), 14)
    [grup(lambda: set_(c), x, y) for x, y, c in ((-3.4, -.6, '#d8a04a'), (-1.2, -.6, '#6a8a6a'), (-2.3, -2.5, '#d8654a'), (1.0, -1.0, '#d8a04a'))]; grup(lambda: karpet(2.6, 1.9, m('#a8523a', .95), .1, m('#e0c090', .95)), 3.3, -1.9); grup(lambda: sofa(2.0, m('#8a5a34', .7), ('#e8d2a6', '#33443c'), 'duduk'), 3.3, -2.9, 180); grup(lambda: mejabundar(.42, .42, kayu('#c89a62', '#9f7040')), 3.3, -1.75)
    grup(lambda: (keping(2.6, 1.7, .2, papan('#8a5a34', '#7a4c2a', '#4a2e18', (1.3, .14)), 0, .08), grup(panting, .5, .1, 12, .2), grup(lambda: (pipa([(0, 0, 0), (0, 0, 1.35)], .012, m('#23262d', .4), 6), bola((0, 0, 1.4), .04, m('#8d949a', .3), 10), tabung((0, 0, .01), .14, .02, m('#23262d', .4), 18)), -.25, -.35, 0, .2), grup(lambda: bangkubar(), -.2, .25, 0, .2), kotak((-1.0, .3, .5), (.34, .3, .6), m('#15171c', .5), .02, 2), halang(0, 0, 2.6, 1.7), titik('panggung', 0, -1.1, 90)), 3.3, 2.6); grup(lambda: pot(1.3), 4.5, .6); grup(lambda: pot(1.0), .6, 3.2)
    for i in range(9): x = -4.4 + i * 1.1; z = 2.62 + .1 * math.cos(i * 1.6); bola((x, .1, z), .035, m('#fff0cf', pancar=7, warna_pancar='#ffd090'), 8); B.lampu((x, .1, z - .05), (x, .1, 0), .1, 5, '#ffcf90', sebar=170)
    return {'sasar': .40}
@ruang
def salon():
    _toko(8.5, 6.6, ubin('#f4f4f2', '#2a2c33', '#d8d8d4', .5, .006, 'xy', .5), {'u': m('#2f5a5a', .85), 't': m('#f0ece4', .85), 'b': m('#f0ece4', .85), 's': m('#f0ece4', .85)}); [grup(lambda: (grup(mejacermin, 0, 1.45), grup(kursicukur, 0, .25, 180)), -2.6 + i * 1.8, 1.55) for i in range(3)]; lembar((3.0, 3.285, 1.9), .9, .9, 10, 4, gbr('poster')); grup(lambda: kursitunggu(4, '#2f5a5a'), -1.2, -2.7, 180); grup(lambda: kasir(1.4, '#f6f0e6', '#2f5a5a'), 3.2, -1.2, -90); grup(lambda: rakgondola(1.2, [24, 28, 24, 28], 1.5, False, 'rak'), 3.4, 2.95) if 0 else None; grup(lambda: pot(1.2), 3.7, 2.6); return {}
@ruang
def bunga_():
    _toko(8, 6.4, papan('#cdb08a', '#bfa27b', '#94794f', (1.4, .16)), {'u': m('#dfe8d8', .85), 't': m('#f4efe6', .85), 'b': m('#f4efe6', .85), 's': m('#f4efe6', .85)}); W = ['#e8587a', '#f2c53a', '#ffffff', '#b058c0', '#e8602a', '#f0a0b8', '#d8322a', '#8a6ad8']
    [kotak((-1.4, 2.95 - j * .34, .22 + (2 - j) * .3), (4.6, .36, .04), kayu('#c8a070', '#a87f50'), .006, 1) for j in range(3)]; [grup(lambda: bunga(W[(i + j * 3) % 8], .46, 9, ('#8fb6c8', '#d8c8a8', '#b8c8a0')[j]), -3.4 + i * .56, 2.95 - j * .34, 0, .24 + (2 - j) * .3) for i in range(8) for j in range(3)]; halang(-1.4, 2.6, 4.7, 1.1); titik('bunga', -2.4, 1.75, 90); titik('bunga', -.4, 1.75, 90); [grup(lambda: bunga(W[i], .55, 12), -3.4 + (i % 2) * .5, -.4 - (i // 2) * .5) for i in range(4)]
    grup(lambda: (meja(1.7, .8, .82), grup(lambda: bunga('#e8587a', .3, 7, '#f4efe6'), -.5, .1, 0, .82), kotak((.2, 0, .85), (.5, .36, .02), m('#e9d2b0', .9)), pipa([(.55, -.2, .84), (.55, .2, .84)], .03, m('#e8a0b0', .6), 10)), -.6, -.3); grup(lambda: kasir(1.4, '#f4efe6', '#6a9a5a'), 3.0, -1.0, -90); [grup(lambda: pot(q), x, y) for q, x, y in ((1.5, 3.4, 2.6), (1.1, 2.7, 2.7), (1.2, 2.2, -2.6))]; pemandangan((2.3, 3.18, 1.9), 1.0, .7); return {}
@ruang
def bangunan():
    _toko(10.5, 7.6, bintik('#b9b5ac', '#a8a49b', 8), {'u': m('#e0cfa0', .85), 't': m('#e8e4da', .85), 'b': m('#e8e4da', .85), 's': m('#e8e4da', .85)}); grup(alatdinding, -3.4, 3.77); lembar((-.6, 3.785, 1.8), .9, .9, 5, 4, gbr('poster')); grup(lambda: (karungs(12), titik('semen', 0, -.7, 90)), -3.4, 1.2); grup(lambda: (kayutumpuk(12), titik('kayu', 0, -.7, 90)), -3.4, -.6); grup(lambda: ([kotak((-.9 + (i % 6) * .26, (i // 6 % 2) * .13 - .06, .05 + (i // 12) * .085), (.24, .11, .075), m('#b8583a', .9), .006, 1) for i in range(48)], halang(-.25, 0, 1.7, .3), titik('bata', -.25, -.65, 90)), -.4, 1.2); grup(lambda: (kaleng(), titik('cat', 0, -.6, 90)), -.6, 3.4); grup(lambda: rakgondola(2.6, [56, 59, 57, 59], 1.7, False, 'alat'), 2.4, 3.5); grup(lambda: rakgondola(1.9, [59, 57, 56, 59], 1.5, True, 'alat'), .4, -1.1); grup(lambda: kasir(1.9, '#e0cfa0', '#c0281c'), 3.7, -1.3, -90); grup(lambda: (tabung((0, 0, .5), .02, 1.0, m('#8d949a')), torus((0, 0, .3), .3, .05, m('#2f6a9a', .5), 24, 8, (0, 0, 0)), torus((0, 0, .42), .28, .05, m('#e8b04a', .5), 24, 8), halang(0, 0, .6, .6)), 4.6, 1.6); return {}
@ruang
def kantor():
    _toko(11, 8, ubin('#ece9e2', '#e3dfd6', '#c4beb2', .6), {'u': m('#1a5aa8', .8), 't': m('#f3f1ec', .85), 'b': m('#f3f1ec', .85), 's': m('#f3f1ec', .85)}, jendela=[('b', .9, 2.0, .9, 1.5), ('t', .6, 2.0, .9, 1.5)]); kotak((-.9, 3.96, 1.9), (3.4, .05, .8), m('#ffffff', .6), .01, 1)
    for i in range(3): x = -3.1 + i * 2.2; grup(lambda: (kotak((0, 0, .53), (2.0, .55, 1.06), papan('#c89a62', '#bb8b54', '#94693a', (.2, 3), 'xz'), .01, 1), keping(2.1, .7, .04, m('#f4f1ea', .4), 1.06, .05), kotak((.4, .1, 1.24), (.44, .03, .28), m('#15171c', .3), .01, 1), kotak((-.4, .05, 1.105), (.3, .22, .03), m('#ffffff', .9)), kotak((0, .0, 2.55), (.5, .04, .26), m('#1a5aa8', .5, pancar=.3, warna_pancar='#3a8ae8'), .01, 1), halang(0, 0, 2.15, .72), titik('loket', 0, -.75, 90, isi=i), TTK.append({'id': 'penjaga', 'x': 0, 'y': .75, 'h': -90}), grup(lambda: kursi(m('#23262d', .5), '#2f6a9a'), 0, 1.1, 0)), x, 1.9)
    grup(lambda: kursitunggu(4, '#2f6a9a'), -2.6, -.9, 180); grup(lambda: kursitunggu(4, '#2f6a9a'), .2, -.9, 180); grup(lambda: kursitunggu(4, '#2f6a9a'), -2.6, -2.3, 180); grup(lambda: kursitunggu(4, '#2f6a9a'), .2, -2.3, 180); grup(bendera, 3.6, 3.5); grup(lambda: pot(1.3), 4.9, 3.4); grup(lambda: (kotak((0, 0, .6), (.4, .34, 1.2), m('#f4f6f8', .4), .03, 2), kotak((0, -.174, 1.0), (.3, .01, .22), m('#4a9ad8', pancar=.8, warna_pancar='#7cc4ff')), halang(0, 0, .42, .36), titik('antre', 0, -.6, 90)), -4.7, .9 if 0 else -.3, 90); lembar((3.0, 3.985, 1.9), .9, .9, 11, 4, gbr('poster')) if 0 else None; grup(lambda: (rakbuku(1.2, 1.7, 5, .8), 0), 5.25, -2.6, -90); lembar((4.4, 3.985, 2.0), .8, .8, 5, 4, gbr('poster')); return {}
@ruang
def klinik():
    _toko(9.5, 7, ubin('#eef4f3', '#e4edec', '#c6d4d2', .5), {'u': m('#5ab0a8', .8), 't': m('#f6faf9', .85), 'b': m('#f6faf9', .85), 's': m('#f6faf9', .85)}); grup(lambda: rakgondola(2.6, [40, 44, 40, 44], 1.8, False, 'obat'), -.6, 3.2); grup(lambda: rakgondola(2.0, [44, 40, 44, 40], 1.8, False, 'obat'), -3.2, 3.2); grup(lambda: kasir(2.4, '#f6faf9', '#5ab0a8'), -1.4, 1.35); grup(lambda: kursitunggu(4, '#5ab0a8'), -1.6, -2.0, 180); sekat(1.7, -.3, 1.7, 3.5, b=m('#f6faf9', .8)); grup(lambda: (kotak((0, 0, .5), (.85, 1.9, .12), m('#ffffff', .6), .04, 3), kaki4(.8, 1.85, .46, m('#8d949a', .3), .02), bantal((0, .72, .62), (.5, .32, .13), m('#ffffff', .9)), kotak((0, -.25, .565), (.87, 1.2, .02), m('#9fd8d0', .9), .008, 1), halang(0, 0, .9, 1.95), titik('periksa', -.75, 0, 0, lx=0, ly=.0, lz=.57, lh=90)), 3.6, 2.2); grup(lambda: (meja_kantor(1.3), TTK.append({'id': 'penjaga2', 'x': 0, 'y': .75, 'h': -90})), 3.4, -.6, -90); grup(cermin, 1.0, -9) if 0 else None; grup(lambda: pot(1.2), 4.2, -2.8); lembar((3.2, 3.485, 1.9), .9, .9, 12, 4, gbr('poster')); return {}
@ruang
def bengkel():
    _toko(10.5, 7.6, bintik('#8d8a84', '#7a7772', 6), {'u': m('#d8dadc', .85), 't': m('#d8dadc', .85), 'b': m('#d8dadc', .85), 's': m('#d8dadc', .85)}, bawah=m('#c8322a', .7), tb=1.1, jendela=[('b', 1.0, 2.2, 1.2, 1.3)]); grup(alatdinding, -3.4, 3.77); grup(alatdinding, -.7, 3.77); grup(lambda: (keping(2.2, .8, .06, m('#2f6a9a', .5), .5, .05), kaki4(2.0, .7, .5, m('#23262d', .5), .04), model('motorb_k', 0, 0, 0, .56), halang(0, 0, 2.2, .85), titik('servis', 0, -.8, 90)), -2.8, .7); grup(lambda: (model('motor_k', 0, 0, 0), halang(0, 0, 1.9, .7), titik('modif', 0, -.8, 90)), .3, .7, 16); [(torus((4.6, 2.2 - i * .0, .12 + i * .2), .28, .1, m('#1a1a1c', .9), 24, 8)) for i in range(5)]; halang(4.6, 2.2, .75, .75); grup(lambda: rakgondola(2.2, [59, 34, 59, 34], 1.6, False, 'suku'), 2.2, 3.5); grup(lambda: (kotak((0, 0, .45), (.7, .45, .8), m('#d8322a', .4), .02, 2), [kotak((0, -.23, .2 + i * .17), (.62, .02, .14), m('#b8281f', .4), .006, 1) for i in range(4)], halang(0, 0, .72, .5)), -4.7, 1.9, 90); grup(lambda: kasir(1.7, '#e8e4da', '#c8322a'), 3.7, -1.5, -90); grup(lambda: kursitunggu(3, '#c8322a'), -1.6, -2.7, 180); return {}
RUANG['kayu'] = RUANG.pop('kayu_'); RUANG['sepeda'] = RUANG.pop('sepeda_'); RUANG['bunga'] = RUANG.pop('bunga_')

# ---------- kebun dan peternakan ----------
def _pagar(x0, y0, x1, y1, b, t=.95):
    L = math.hypot(x1 - x0, y1 - y0); n = max(1, round(L / 1.9)); a = math.degrees(math.atan2(y1 - y0, x1 - x0))
    for i in range(n + 1): f = i / n; kotak((x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, t / 2), (.11, .11, t), b, .02, 1)
    for z in (.38, .74): kotak(((x0 + x1) / 2, (y0 + y1) / 2, z), (L, .045, .10), b, .01, 1, (0, 0, math.radians(a)))
    halang((x0 + x1) / 2, (y0 + y1) / 2, L + .1, .16, a)
def _atap(w, d, z, t, bs, ov=.45):
    """atap pelana, bubungan searah x"""
    for s_ in (-1, 1):
        n = 14; X = np.linspace(-w / 2 - ov, w / 2 + ov, n * 4 + 1); g = .022 * np.cos(X / .16 * TAU / 2); a = np.stack([X, np.full_like(X, s_ * (d / 2 + ov)), z - ov * t / (d / 2) + g], -1); b = np.stack([X, np.zeros_like(X), z + t + g], -1); muka(np.stack([b, a] if s_ < 0 else [a, b], 0), bs)
    kotak((0, 0, z + t + .03), (w + 2 * ov, .3, .05), bs, .02, 1)
def _semak(x, y, r=.7, w=('#4c7f2f', '#6ea23f')):
    b = bintik(*w, 9)
    for i in range(5): a = R.uniform(0, TAU); q = r * R.uniform(.5, .8); o = bola((x + math.cos(a) * r * .5, y + math.sin(a) * r * .4, q * .7), q, b, 14, (1, 1, .85))
def _pohonlatar(x, y, h):
    pipa([(x, y, 0), (x + .1, y, h * .5)], [.2, .13], m('#6b4a2c', .9), 8); b = bintik('#3f7430', '#6a9c42', 6)
    for i in range(8): a = i * 2.4; r = h * R.uniform(.17, .25); bola((x + math.cos(a) * h * .2 * (i % 3) / 2, y + math.sin(a) * h * .2 * (i % 3) / 2, h * (.58 + .08 * (i % 5))), r, b, 14, (1, 1, .85))
@ruang
def kebun():
    w, d = 30, 19; BAG['uk'] = (w, d, 3); ky = kayu('#b07a48', '#7d5230', dunia=True); kp = kayu('#efe6d4', '#d3c7b0'); mr = papan('#b5442e', '#9d3826', '#6e2418', (.22, 3), 'xz'); my = papan('#b5442e', '#9d3826', '#6e2418', (.22, 3), 'yz'); sg = m('#8d9aa3', .35, .6); tn = bintik('#a97b4d', '#c29563', 7); rp = bintik('#6d9b3d', '#88b24c', 3.5)
    jaring([(-w / 2 - 3, -d / 2 - 2, 0), (w / 2 + 3, -d / 2 - 2, 0), (w / 2 + 3, d / 2 + 3, 0), (-w / 2 - 3, d / 2 + 3, 0)], [(0, 1, 2, 3)], rp, False, 'lantai')
    def jalur(P, lb):  # jalan tanah
        for (a, b), (c, e) in zip(P, P[1:]): L = math.hypot(c - a, e - b); o = keping(L + lb, lb, .012, tn, .0, lb * .45); o.location = ((a + c) / 2, (b + e) / 2, .002 + R.random() * .004); o.rotation_euler = (0, 0, math.atan2(e - b, c - a))
    jalur([(-14.6, -3.4), (-6.2, -3.4), (-6.2, 1.7), (8, 1.7)], 1.5); jalur([(5.2, 1.7), (5.2, -8.2)], 1.2); jalur([(-9.5, -3.4), (-9.5, 3.0)], 1.4)
    keping(11.4, 6.6, .02, bintik('#8a5f3a', '#a2744a', 5), .0, .4, -.6, -4.4)  # tanah kebun
    # kandang besar: sapi, kerbau, kambing, kuda
    def lumbung():
        kotak((0, 2.0, 1.35), (7, .1, 2.7), mr, .01, 1); kotak((-3.5, 0, 1.35), (.1, 4, 2.7), my, .01, 1); kotak((3.5, 0, 1.35), (.1, 4, 2.7), my, .01, 1); jaring([(-3.5, -2, .02), (3.5, -2, .02), (3.5, 2, .02), (-3.5, 2, .02)], [(0, 1, 2, 3)], bintik('#d8b45e', '#c49a44', 14), False)
        for x in (-3.5, -1.17, 1.17, 3.5): kotak((x, -2, 1.35), (.16, .16, 2.7), kp, .02, 1)
        for x in (-1.17, 1.17): _pagar(x, 1.9, x, -.2, kp, 1.1)
        kotak((0, 1.7, .35), (6.6, .5, .1), ky, .02, 1); kotak((0, 1.45, .45), (6.6, .06, .35), ky, .01, 1); _atap(7, 4, 2.7, 1.25, sg)
        for x in (-2.4, 2.4): tabung((x, -2.02, 3.1), .0, .0) if 0 else None
        halang(0, 1.7, 7, .9); halang(-3.5, 0, .3, 4); halang(3.5, 0, .3, 4)
    grup(lumbung, -9.6, 6.7); [tabung((x, y, .32 + z), .32, .8, bintik('#dcb95f', '#c39a45', 18), 20, .03, (0, PI / 2, .2)) for x, y, z in ((-14.1, 7.8, 0), (-14.1, 7.1, 0), (-14.1, 7.45, .55))]; halang(-14.1, 7.5, .9, 1.5)
    _pagar(-14.4, 4.6, -14.4, -1.6, kp); _pagar(-14.4, -1.6, -10.4, -1.6, kp); _pagar(-8.6, -1.6, -4.9, -1.6, kp); _pagar(-4.9, -1.6, -4.9, 4.6, kp); keping(1.7, .55, .32, m('#8a9298', .5), .0, .1, -13, -.9); keping(1.5, .38, .01, m('#4d8fb0', .08), .32, .1, -13, -.9); halang(-13, -.9, 1.7, .55)
    titik('kandang', -9.6, 3.9, 90); titik('tempatmakan', -11.8, -.1, -120)
    # kandang ayam
    def kd():
        for x in (-1.2, 1.2):
            for y in (-.7, .7): kotak((x, y, .3), (.1, .1, .6), ky, .01, 1)
        kotak((0, .7, 1.05), (2.5, .06, .95), mr, .01, 1); kotak((-1.25, 0, 1.05), (.06, 1.45, .95), my, .01, 1); kotak((1.25, 0, 1.05), (.06, 1.45, .95), my, .01, 1); kotak((.45, -.7, 1.05), (1.6, .06, .95), mr, .01, 1); kotak((0, 0, .58), (2.5, 1.45, .06), ky, .01, 1); kotak((-.8, -1.15, .3), (.42, 1.15, .04), ky, .01, 1, (math.radians(31), 0, 0)); _atap(2.5, 1.45, 1.5, .55, sg, .25); halang(0, 0, 2.7, 1.6)
    grup(kd, -1.6, 7.6); _pagar(-4.1, 3.1, -4.1, 9.0, ky, .7); _pagar(-4.1, 3.1, -1.9, 3.1, ky, .7); _pagar(-.7, 3.1, 2.6, 3.1, ky, .7); _pagar(2.6, 3.1, 2.6, 9.0, ky, .7); titik('ayam', -1.3, 5.6, 90); keping(.9, .26, .1, m('#b0683a', .6), 0, .08, 1.2, 4.6)
    # kolam itik
    P = [(3.1 * math.cos(a) * (1 + .09 * math.sin(3 * a)), 2.1 * math.sin(a) * (1 + .07 * math.cos(2 * a))) for a in np.linspace(0, TAU, 40, endpoint=False)]; Z = [(x * 1.12, y * 1.14, .03) for x, y in P]; o = jaring([(*q, .045) for q in P], [tuple(range(40))], m('#4f9db4', .08), False); o.location = (9.6, 6.2, 0); o = jaring(Z, [tuple(range(40))], bintik('#b99a63', '#cbb07a', 8), False); o.location = (9.6, 6.2, -.005)
    for i in range(22): a = i / 22 * TAU + .1; r = R.uniform(.13, .24); bola((9.6 + 3.5 * math.cos(a), 6.2 + 2.45 * math.sin(a), r * .4), r, m(('#a39c90', '#8d877c', '#b8b0a2')[i % 3], .9), 10, (1.2, 1, .7))
    [pipa([(9.6 + x, 6.2 + y, 0), (9.6 + x + R.uniform(-.1, .1), 6.2 + y, R.uniform(.7, 1.1))], [.04, .02], m('#6fa544', .8), 6) for x, y in [(2.2 + R.uniform(-.4, .4), 1.6 + R.uniform(-.3, .3)) for _ in range(14)] + [(-2.6 + R.uniform(-.3, .3), 1.0 + R.uniform(-.3, .3)) for _ in range(9)]]; titik('kolam', 9.4, 3.2, 90); halang(9.6, 6.2, 5.4, 3.4)
    # sumur, kotak jual, papan beli ternak
    def smr(): tabung((0, 0, .4), .62, .8, ubin('#a9a298', '#97907f', '#7a7466', (.3, .16), .015, 'xz'), 24); tabung((0, 0, .81), .5, .02, m('#254a5a', .05), 24); torus((0, 0, .8), .58, .06, m('#8f8a80', .8), 24, 8); [kotak((x, 0, 1.2), (.09, .09, 2.0), ky, .01, 1) for x in (-.66, .66)]; pipa([(-.7, 0, 1.75), (.7, 0, 1.75)], .05, ky, 8); _atap(1.5, .9, 2.1, .4, sg, .12); tabung((.1, 0, 1.2), .12, .22, m('#9a6a3a', .8), 14); halang(0, 0, 1.4, 1.3); titik('sumur', 0, -1.1, 90)
    grup(smr, -8.0, -5.2)
    def jl(): kotak((0, 0, .45), (1.3, .8, .9), ky, .03, 1); kotak((0, .1, .95), (1.4, .9, .08), m('#d8a33c', .6), .03, 1, (.2, 0, 0)); [bola((x, -.1, 1.02), .09, m(c, .4), 10) for x, c in ((-.4, '#d8432e'), (-.2, '#e8892b'), (.02, '#5a9a3a'), (.25, '#d8432e'))]; halang(0, 0, 1.4, .9); titik('jual', 0, -.95, 90)
    grup(jl, -11.4, -5.6); grup(lambda: (kotak((-.5, 0, .7), (.09, .09, 1.4), ky, .01, 1), kotak((.5, 0, .7), (.09, .09, 1.4), ky, .01, 1), kotak((0, -.03, 1.15), (1.5, .07, .75), kp, .02, 1), kotak((0, -.075, 1.38), (1.3, .02, .16), m('#b5442e', .6)), [kotak((-.32, -.075, 1.12 - i * .13), (.6, .02, .04), m('#7a6a52', .8)) for i in range(3)], bola((.4, -.08, 1.05), .16, m('#f0ead8', .7), 12, (1, .15, .8)), halang(0, 0, 1.3, .2), titik('pasarternak', 0, -.9, 90)), -13.2, -6.9)
    # bibit dan alat
    grup(lambda: (keping(1.3, .6, .05, ky, .62, .04), kaki4(1.3, .6, .62, ky, .035), [tabung((-.45 + i * .3, .05, .78), .09, .2, m('#b0683a', .8), 14) for i in range(4)], [bola((-.45 + i * .3, .05, .95), .1, m('#6aa23a', .8), 10) for i in range(4)], halang(0, 0, 1.3, .6), titik('bibit', 0, -.8, 90)), -8.0, -7.6)
    # keliling
    _pagar(-14.9, 9.3, 14.9, 9.3, ky); _pagar(14.9, 9.3, 14.9, -9.2, ky); _pagar(-14.9, 9.3, -14.9, -2.4, ky); _pagar(-14.9, -4.4, -14.9, -9.2, ky); titik('keluar', -14.4, -3.4, 180); [kotak((-14.9, y, 1.2), (.2, .2, 2.4), ky, .02, 1) for y in (-2.4, -4.4)]; kotak((-14.9, -3.4, 2.35), (.14, 2.6, .34), kp, .02, 1)
    for x in np.arange(-16, 17, 2.3): _pohonlatar(x + R.uniform(-.7, .7), 11.0 + R.uniform(0, .9), R.uniform(3.2, 5.0))
    for y in np.arange(-7, 9, 3.2): _pohonlatar(16.9 + R.uniform(-.4, .5), y, R.uniform(3, 4.6)); _pohonlatar(-17.0 + R.uniform(-.5, .4), y + 1, R.uniform(3, 4.6)) if y > 3 else None
    for x, y in ((-3.6, 9.9), (3.6, 8.6), (13.9, 8.5), (14.1, 1.0), (-14.2, -8.6), (14.0, -8.4)): _semak(x, y, .55)
    for i in range(26): x, y = R.uniform(4, 14), R.uniform(-9, 1); c = ('#f4f0e6', '#f2c832', '#e88aa8')[i % 3]; bola((x, y, .13), .045, m(c, .7), 8, (1, 1, .6))
    B.matahari((.45, .62, -.95), 4.6, '#fff0d2', 1.5); e = B.lampu((0, -4, 16), (0, 0, 0), (34, 24), 5200, '#bfd8ff', sebar=175); e['jendela'] = 1
    for x, y in ((-9.6, 4.2), (-1.6, 5.8), (-8, -4.4), (5.2, 1.2)): l = B.lampu((x, y, 2.6), (x, y, 0), .5, 130, '#ffc476', sebar=170); l['malam'] = 1
    return {'waktu': ('siang', 'malam'), 'sasaran': {'siang': .4, 'malam': .13}, 'skala': 1750}
