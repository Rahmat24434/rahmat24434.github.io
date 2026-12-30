# ---------- kebun, rumah, petualangan ----------
def tnm(n, p, l, m, benih, r=.12, tegak=.7, lk=.5, seg=4):
    """rumpun daun (untuk tanaman kebun)"""
    g = random.Random(benih); V, F = H.helai(p, l, seg, lk); B = []
    for i in range(n): a = i * 2.4 + g.uniform(-.3, .3); e = g.uniform(tegak * .5, 1.35); q = r * math.sqrt(g.random()); B.append((V, F, Matrix.Translation((q * cos(a), q * sin(a), g.uniform(0, .04))) @ H.arah((cos(a) * cos(e), sin(a) * cos(e), sin(e)), g.uniform(-.4, .4)) @ Matrix.Scale(g.uniform(.7, 1.15), 4), g.random()))
    return H.rangkai(B, 'tnm', m)


def jajar(f, nx=3, ny=3, s=.6):
    """isi satu petak 2x2 m dengan tanaman"""
    g = random.Random(5)
    for i in range(nx):
        for j in range(ny):
            sb = set(bpy.data.objects); f(i * ny + j)
            for o in set(bpy.data.objects) - sb:
                if o.parent is None: o.location.x += (i - (nx - 1) / 2) * s + g.uniform(-.05, .05); o.location.y += (j - (ny - 1) / 2) * s + g.uniform(-.05, .05)


def buahb(w, r, z, n, R_, bn, uk=(1, 1, 1)):
    g = random.Random(bn); m = A.bahan('buah' + w, w, .28, lapis=.4)
    for i in range(n): a = g.uniform(0, 2 * pi); elips((r * uk[0], r * uk[1], r * uk[2]), (R_ * cos(a), R_ * sin(a), g.uniform(z * .5, z)), m, seg=12)


HJ = lambda: daun('hjk', '#4f8f2f', '#8fbf4a'); HT = lambda: daun('hjt', '#3c7a2c', '#6fa53a')
def tiangk(t, bn=0): A.tabung(.018, t, m=kayu('#9a7448'), seg=6)
def batangt(t, w='#6f9a3a'): A.tabung(.022, t, m=A.bahan('btg' + w, w, .7), seg=7)


@daftar
def bedeng0():
    m = A.bahan('tanahk', '#8a6238', .97, bercak=.55, skala=5, benjol=.9, warna2='#6b4826')
    for i in range(3): o = elips((1.0, .3, .13), (0, -.64 + .64 * i, 0), m, seg=30)
    A.kotak((2.0, 2.0, .05), (0, 0, .0), m, .02); return 46
@daftar
def bedeng1():
    m = A.bahan('tanahb', '#53351c', .42, bercak=.55, skala=5, benjol=.7, warna2='#3b2412')
    for i in range(3): elips((1.0, .3, .13), (0, -.64 + .64 * i, 0), m, seg=30)
    A.kotak((2.0, 2.0, .05), (0, 0, .0), m, .02); return 46
@daftar
def bibit(): jajar(lambda k: tnm(5, .13, .05, HJ(), k, .01, .5)); return 46
@daftar
def kangkung1(): jajar(lambda k: tnm(14, .24, .06, HJ(), k, .06, .8)); return 46
@daftar
def kangkung2(): jajar(lambda k: tnm(30, .38, .085, HJ(), k, .12, .8)); return 46
@daftar
def cabai1(): jajar(lambda k: (batangt(.22), tnm(16, .2, .08, HT(), k, .05, .6))); return 46
@daftar
def cabai2(): jajar(lambda k: (batangt(.4), setattr(tnm(34, .24, .09, HT(), k, .1, .5), 'location', (0, 0, .24)))); return 46
@daftar
def cabai3(): jajar(lambda k: (batangt(.42), setattr(tnm(34, .24, .09, HT(), k, .1, .5), 'location', (0, 0, .26)), buahb('#d8261c', .028, .52, 11, .2, k, (1, 1, 2.6)))); return 46
@daftar
def tomat1(): jajar(lambda k: (tiangk(.8), tnm(16, .24, .12, HT(), k, .05, .7))); return 46
@daftar
def tomat2(): jajar(lambda k: (tiangk(1.0), setattr(tnm(36, .28, .14, HT(), k, .12, .5), 'location', (0, 0, .3)))); return 46
@daftar
def tomat3(): jajar(lambda k: (tiangk(1.0), setattr(tnm(36, .28, .14, HT(), k, .12, .5), 'location', (0, 0, .3)), buahb('#e2402a', .065, .62, 7, .22, k))); return 46
@daftar
def jagung1(): jajar(lambda k: (batangt(.35), tnm(9, .5, .07, HJ(), k, .02, .9))); return 40
@daftar
def jagung2(): jajar(lambda k: (batangt(1.2), tnm(8, .7, .09, HJ(), k, .02, .9), setattr(tnm(7, .6, .085, HJ(), k + 9, .02, .9), 'location', (0, 0, .6)))); return 40
@daftar
def jagung3(): jajar(lambda k: (batangt(1.6), tnm(8, .75, .09, HJ(), k, .02, .9), setattr(tnm(8, .65, .09, HJ(), k + 9, .02, .9), 'location', (0, 0, .7)), setattr(tnm(10, .28, .018, daun('mlai', '#d8b45a', '#efd68a'), k + 20, .02, 1.2), 'location', (0, 0, 1.55)), elips((.05, .05, .15), (.09, -.05, .85), A.bahan('jgg', '#f2c53a', .5), (0, .5, 0)))); return 40
@daftar
def timun1(): jajar(lambda k: tnm(12, .2, .15, HJ(), k, .1, .4), 3, 3); return 46
@daftar
def timun2(): jajar(lambda k: tnm(30, .28, .2, HJ(), k, .24, .35), 3, 3); return 46
@daftar
def timun3(): jajar(lambda k: (tnm(28, .28, .2, HJ(), k, .24, .35), buahb('#5c9a36', .045, .16, 5, .28, k, (3.2, 1, 1)), buahb('#f2d23a', .03, .24, 3, .2, k + 30)), 3, 3); return 46
@daftar
def singkong1(): jajar(lambda k: (batangt(.3, '#a07a52'), setattr(tnm(10, .3, .06, HT(), k, .02, .5), 'location', (0, 0, .2)))); return 42
@daftar
def singkong2(): jajar(lambda k: (batangt(.8, '#a07a52'), setattr(tnm(22, .42, .07, HT(), k, .04, .4), 'location', (0, 0, .6)))); return 42
@daftar
def singkong3(): jajar(lambda k: (batangt(1.2, '#a07a52'), setattr(tnm(34, .5, .08, HT(), k, .05, .3), 'location', (0, 0, .95)), elips((.05, .05, .2), (.12, -.1, .06), A.bahan('sgk', '#8a5f3c', .9), (1.1, 0, .6)))); return 42
@daftar
def padi1(): jajar(lambda k: rumput_(26, .07, .32, .018, HJ(), k), 4, 4, .48); return 46
@daftar
def padi2(): jajar(lambda k: rumput_(44, .11, .6, .02, HJ(), k), 4, 4, .48); return 46
@daftar
def padi3(): jajar(lambda k: rumput_(52, .12, .66, .024, daun('pdk', '#c9a63c', '#e8cf6a'), k), 4, 4, .48); return 46
@daftar
def semangka1(): jajar(lambda k: tnm(12, .22, .14, HT(), k, .1, .35), 2, 2, .95); return 46
@daftar
def semangka2(): jajar(lambda k: tnm(44, .28, .17, HT(), k, .36, .3), 2, 2, .95); return 46
@daftar
def semangka3():
    def f(k): tnm(38, .28, .17, HT(), k, .4, .3); m = A.bahan('smk', '#3f8a35', .3, lapis=.5, bercak=.9, serat=(9, 9, .6), skala=2, warna2='#1f5a22'); elips((.21, .17, .17), (.1, -.16, .16), m, seg=20)
    jajar(f, 2, 2, .95); return 46
@daftar
def langsatb(): H.pohon(4.8, 2.4, daun('dr2', '#3d6e2b', '#84a441'), batang(), 19, 2800, .34, .18, 8); g = random.Random(4); m = A.bahan('lgs', '#e6cf8a', .5); [elips((.09, .09, .09), (2.1 * cos(a) + g.uniform(-.15, .15), -abs(2.1 * sin(a)) + g.uniform(-.15, .15), 3.0 + 1.3 * g.random()), m, seg=8) for a in [g.uniform(0, 2 * pi) for _ in range(170)]]; return 28
@daftar
def pagarx(): m = papanw('#c9a878'); [A.kotak((.12, .1, 1.0), (x, 0, .5), m, .01) for x in (-.95, 0, .95)]; [A.kotak((2.0, .05, .14), (0, -.06, z), m, .01) for z in (.35, .75)]; return 40
@daftar
def pagary(): m = papanw('#c9a878'); [A.kotak((.1, .12, 1.0), (0, y, .5), m, .01) for y in (-.95, 0, .95)]; [A.kotak((.05, 2.0, .14), (-.06, 0, z), m, .01) for z in (.35, .75)]; return 40
@daftar
def sumur(): b = batu('#a5a296'); [A.kotak((.34, .22, .2), (.85 * cos(a), .85 * sin(a), .1 + .21 * k), b, .04, putar=(0, 0, a + pi / 2)) for k in range(4) for a in [2 * pi * (i + .5 * (k % 2)) / 16 for i in range(16)]]; A.tabung(.8, .5, m=airkolam()); [A.kotak((.12, .12, 2.3), (x, 0, 1.15), kayu(), .01) for x in (-1, 1)]; A.pipa([(-1, 0, 1.75), (1, 0, 1.75)], .05, kayu()); A.pipa([(0, 0, 1.75), (0, 0, .95)], .015, kayu('#b89a6a')); A.tabung(.14, .22, (0, 0, .78), krom()); atap_pelana(2.2, 1.6, 2.25, .7, seng(), .25, n=4); return [32, 18]
@daftar
def kandangayam(): m = papanw('#c9b48c'); [A.kotak((.1, .1, .6), (x, y, .3), kayu(), 0) for x in (-1.3, 1.3) for y in (-.9, .9)]; A.kotak((2.8, 2.0, 1.3), (0, 0, 1.25), m, .02); atap_pelana(2.8, 2.0, 1.95, .9, seng(), .3, n=5, dinding=m); A.kotak((.7, .08, .8), (-.6, -1.02, 1.1), hitam(), 0); A.kotak((1.2, .06, .5), (.6, -1.03, 1.4), A.bahan('kawat', '#8d949a', .5, .6), 0); [A.kotak((.7, .12, .05), (-.6, -1.2 - .16 * i, .62 - .11 * i), kayu(), 0) for i in range(5)]; return [32, 20]
@daftar
def kandang(): m = papanw('#a8432f'); gedung(6.4, 4.4, 2.7, m, z=.1); atap_pelana(6.4, 4.4, 2.8, 1.8, atapm('#7d8790'), .5, dinding=m); A.kotak((2.4, .1, 2.2), (0, -2.24, 1.2), hitam(), 0); [A.kotak((.1, .14, 2.3), (x, -2.28, 1.2), tembok('#ffffff'), 0) for x in (-1.2, 1.2)]; A.kotak((2.5, .14, .12), (0, -2.28, 2.35), tembok('#ffffff'), 0); [A.kotak((2.4, .12, .1), (0, -2.32, z), tembok('#ffffff'), 0) for z in (.5, .95)]; elips((.9, .6, .4), (3.9, -1.6, .2), A.bahan('jerami', '#d8b85a', .95, bercak=.5, benjol=.9)); return [28, -18]
@daftar
def kolamikan(): [A.kotak((l, w, .34), (x, y, .17), batu('#b0aca0'), .05) for l, w, x, y in ((5.2, .4, 0, -1.9), (5.2, .4, 0, 1.9), (.4, 3.6, -2.4, 0), (.4, 3.6, 2.4, 0))]; A.kotak((4.6, 3.6, .1), (0, 0, .16), airkolam(), 0); [elips((.32, .26, .02), (x, y, .23), HT(), seg=14) for x, y in ((-1.4, .8), (1.2, 1.0), (1.6, -.9))]; return [30, 14]
@daftar
def kotakjual(): m = papanw('#b98a5a'); A.kotak((1.7, 1.2, .9), (0, 0, .5), m, .03); A.kotak((1.8, 1.3, .1), (0, .1, 1.0), papanw('#8f6238'), .02, putar=(.25, 0, 0)); A.kotak((1.0, .04, .4), (0, -.62, .55), tembok('#f3d26a'), 0); barang_tumpuk(0, -.25, .92, 1.3, .3, 3); return [40, 18]
@daftar
def tandon(): torn(0, 0, 2.4, '#e8772a'); return 30
@daftar
def kayutumpuk(): m = kayu('#b98a5a'); [A.kotak((2.4, .22, .1), (0, -.5 + .25 * i, .06 + .11 * j), m, .01) for i in range(5 - 0) for j in range(4)]; return [36, 22]
@daftar
def batabata(): m = A.bahan('bata', '#b5533a', .9, ragam=.18, bercak=.3); [A.kotak((.24, .11, .08), (-.6 + .25 * i, -.3 + .12 * j, .05 + .085 * k), m, .006) for i in range(6 - 0) for j in range(6) for k in range(6 - (i > 3) * 2)]; [A.bantal(.5, .74, .2, A.bahan('smn', '#9aa3a8', .9), (1.4, -.2 + .1 * i, .1 + .18 * i), (0, 0, .3 * i), 6) for i in range(3)]; return [40, 20]
@daftar
def perancah():
    k = kayu('#c49a64'); [A.kotak((.14, .14, 3.2), (x, y, 1.6), k, 0) for x in (-4, -1.4, 1.4, 4) for y in (-3.2, 0, 3.2)]; [A.kotak((8.4, .12, .16), (0, y, z), k, 0) for y in (-3.2, 0, 3.2) for z in (1.7, 3.2)]; [A.kotak((.12, 6.6, .16), (x, 0, 3.25), k, 0) for x in (-4, -1.4, 1.4, 4)]; A.kotak((8.4, 7, .25), (0, 0, .12), beton(), .02); m = A.bahan('bata', '#b5533a', .9, ragam=.18, bercak=.3); [A.kotak((8.2, .16, .22), (0, 3.2, .36 + .24 * i), m, .01) for i in range(6)]; [A.kotak((.16, 6.4, .22), (-4, 0, .36 + .24 * i), m, .01) for i in range(5)]
    [balok((x, sy * 3.4, 3.3), (x, 0, 5.2), .08, k) for x in (-4, -1.4, 1.4, 4) for sy in (-1, 1)]; balok((-4.2, 0, 5.2), (4.2, 0, 5.2), .09, k); return [24, 18]
@daftar
def tenda(): m = A.bahan('tnd', '#d8662a', .8); gambarkan([(-1.6, -1.2), (1.6, -1.2), (1.6, 1.2), (-1.6, 1.2)], 0, 1.7, m, .03, [(-1.4, -.02), (1.4, -.02), (1.4, .02), (-1.4, .02)]); A.kotak((.02, 1.2, 1.2), (1.6, 0, .5), hitam(), 0); return [34, 28]
@daftar
def apiunggun(): [balok((.5 * cos(a), .5 * sin(a), .02), (0, 0, .42), .06, kayu('#5a3c26')) for a in [i * pi / 3 for i in range(6)]]; [elips((.13, .11, .09), (.62 * cos(a), .62 * sin(a), .05), batu()) for a in [i * pi / 5 for i in range(10)]]; nyala(0, 0, .1, .4); return 44
def orangduduk(n, h=False): return pengendara(n, xh=0, zh=.55, helmnya=h)
def rakit_(n): m = A.bahan('bmb', '#c9b45a', .6, bercak=.3, serat=(1, 9, 9)); return wadah([A.pipa([(-1.9, -.62 + .155 * i, .14), (1.9 - .1 * abs(i - 4), -.62 + .155 * i, .16)], .075, m) for i in range(9)] + [A.kotak((.1, 1.5, .08), (x, 0, .26), kayu('#8a6a3c'), 0) for x in (-1.3, 0, 1.3)] + [A.kotak((.5, .5, .3), (-.1, 0, .4), kayu('#9a7448'), .02), balok((.5, -.9, .1), (.2, .3, 1.5), .025, m)] + orangduduk(n))
@daftar
def rakit_l(): return rakit_('pemain_l'), 16, 36, (2.4, 1.6, 2.2)
@daftar
def rakit_p(): return rakit_('pemain_p'), 16, 36, (2.4, 1.6, 2.2)
@daftar
def batua(): bongkah(0, 0, .5, 1.5, 81, batu('#7d7f78'), .9); return 28
@daftar
def batub(): bongkah(0, 0, .4, 1.1, 82, batu('#8a8478'), .8); bongkah(1.2, -.5, .2, .6, 83, batu('#8a8478'), .8); return 30
@daftar
def batuc(): bongkah(0, 0, 1.2, 2.0, 84, batu('#74766f'), 1.3); return 26
@daftar
def dindinggoa(): bongkah(0, 0, 1.6, 2.1, 85, batu('#6a665c'), 1.5, .42); bongkah(1.2, -.9, .4, .8, 86, batu('#6a665c'), 1); return 26
@daftar
def dindinggoa2(): bongkah(0, 0, 1.4, 2.2, 87, batu('#625e55'), 1.3, .45); bongkah(-1.3, -.8, .4, .9, 88, batu('#625e55'), 1); return 26
@daftar
def stalagmit(): m = batu('#a09a88'); [A.bubut([(r, 0), (r * .7, t * .3), (r * .35, t * .7), (0, t)], 12, m, letak=(x, y, 0)) for x, y, r, t in ((0, 0, .42, 1.9), (.6, -.2, .26, 1.1), (-.5, -.15, .3, 1.3), (.2, -.5, .2, .7))]; return 30
@daftar
def kristal(): m = A.bahan('krs', '#58d6e8', .08, lapis=.8, nyala=1.6); [A.bubut([(r, 0), (r * 1.05, t * .7), (0, t)], 6, m, letak=(x, y, 0), putar=(ax, ay, 0)) for x, y, r, t, ax, ay in ((0, 0, .13, .9, 0, .1), (.2, -.1, .1, .6, .2, .5), (-.2, -.05, .1, .65, .1, -.5), (.05, -.25, .08, .42, .6, 0))]; bongkah(0, .05, 0, .4, 89, batu('#5d5f5c'), .5); return 40
@daftar
def peti(): m = kayu('#8a5430'); k = A.bahan('emas', '#e2b13c', .25, 1); A.kotak((1.0, .66, .5), (0, 0, .25), m, .02); o = A.bubut([(.33, -.5), (.33, .5)], 24, m, letak=(0, 0, .5), putar=(0, pi / 2, 0)); [A.kotak((.08, .7, .56), (x, 0, .27), k, .01) for x in (-.4, .4)]; A.kotak((.18, .06, .2), (0, -.35, .46), k, .02); return [46, 18]
@daftar
def lentera(): A.kotak((.26, .26, .05), (0, 0, .03), hitam(), .01); A.tabung(.1, .26, (0, 0, .06), A.bahan('kcl', '#ffd98a', .1, nyala=3)); A.kotak((.28, .28, .06), (0, 0, .36), hitam(), .02); A.pipa([(-.12, 0, .38), (0, 0, .56), (.12, 0, .38)], .012, hitam()); return 60
@daftar
def payung(): m = A.bahan('pyg', AM, .5, lapis=.3); A.bubut([(.62, 0), (.5, .13), (.28, .25), (0, .31)], 8, m, letak=(0, 0, 1.75), tutup=False); A.tabung(.012, 1.0, (0, 0, 1.05), krom()); return 44
@daftar
def kucing(): hewan(0, 0, '#d98a3c', .62, .3, None, True, .06); return [70, -30]
@daftar
def bangau(): p = tembok('#ffffff'); elips((.3, .14, .15), (0, 0, .62), p, (0, -.35, 0)); balok((.2, 0, .7), (.36, 0, 1.12), .035, p); elips((.08, .05, .05), (.4, 0, 1.15), p); balok((.44, 0, 1.15), (.66, 0, 1.1), .014, A.bahan('paruh', '#f0a51e', .35)); [balok((0, y, .5), (.02, y, 0), .012, hitam()) for y in (-.05, .05)]; return [54, -25]
@daftar
def bangauterbang(): p = tembok('#ffffff'); elips((.34, .1, .1), (0, 0, 0), p); balok((.3, 0, 0), (.6, 0, .05), .03, p); [A.kotak((.26, .8, .03), (0, t * .42, .1), p, .01, putar=(t * .35, 0, 0)) for t in (-1, 1)]; [balok((-.3, y, 0), (-.62, y, -.02), .012, hitam()) for y in (-.03, .03)]; return 50
@daftar
def bekantan(): m = A.bahan('bkt', '#b5723a', .9, bercak=.3); k = A.bahan('bktm', '#d99a70', .7); elips((.22, .2, .3), (0, 0, .34), m); elips((.15, .15, .16), (0, -.05, .78), m); elips((.1, .06, .1), (0, -.18, .76), k); elips((.035, .07, .06), (0, -.26, .72), k); [balok((x * .16, -.02, .52), (x * .2, -.26, .3), .045, m) for x in (-1, 1)]; [balok((x * .14, -.05, .2), (x * .22, -.32, .06), .055, m) for x in (-1, 1)]; A.pipa([(0, .15, .15), (.1, .4, .05), (.35, .55, .04)], .03, tembok('#e8dfd0')); return 56
@daftar
def penjor(): m = daun('jnr', '#e3cf6a', '#f4e7a0'); A.pipa([(0, 0, 0), (0, 0, 2.6), (.25, 0, 3.6), (.9, 0, 4.2), (1.5, 0, 4.0)], .04, A.bahan('bmb2', '#c9b45a', .6)); V, F = H.helai(.6, .05, 4, .7); g = random.Random(3); B = []; [B.append((V, F, Matrix.Translation((.05 + t * 1.4, 0, 3.2 + sin(t * 2.4) * 1.0)) @ H.arah((g.uniform(-.3, .3), g.uniform(-.6, .6), -1), 0), g.random())) for t in [i / 40 for i in range(41)]]; H.rangkai(B, 'jnr', m); H.semak(.3, 120, .12, .08, daun('dbk', '#f2a313', '#ffd65a', kilap=.7), benih=5).location = (0, 0, 1.4); return 32
@daftar
def pelaminan():
    A.kotak((7, 3.4, .4), (0, 0, .2), A.bahan('krpt', '#a8263a', .9), .03); A.kotak((7, .2, 3.6), (0, 1.5, 2.1), A.bahan('tirai1', '#f3e3b0', .7), .02)
    for i in range(7): x = -3 + i; A.kotak((.9, .1, 3.4), (x, 1.36, 2.1), A.bahan('tirai' + '#d8a92e#a8263a'[7 * (i % 2):7 * (i % 2) + 7], '#d8a92e' if i % 2 == 0 else '#a8263a', .6), .12)
    lengkung(0, 1.24, .4, 2.6, 3.2, A.bahan('emas', '#e2b13c', .25, 1)); lengkung(0, 1.18, .4, 2.2, 2.9, A.bahan('tirai1', '#f3e3b0', .7)); A.kotak((2.0, .8, .5), (0, .6, .7), A.bahan('sofa', '#d8a92e', .4, .3), .1, 3); A.kotak((2.0, .24, 1.0), (0, .95, 1.1), A.bahan('sofa', '#d8a92e', .4, .3), .1, 3)
    for sx in (-1, 1): H.semak(.55, 260, .16, .1, daun('dbg', '#d23a6e', '#f58fb0', kilap=.7), benih=8 + sx, isi=.9).location = (sx * 2.6, .2, .4); H.semak(.4, 160, .16, .1, daun('dbk', '#f2a313', '#ffd65a', kilap=.7), benih=18 + sx, isi=.9).location = (sx * 2.0, -.7, .4)
    return 28
@daftar
def showroom():
    m = tembok('#f4f5f6'); gedung(15, 9, 4.4, m, z=.2); A.kotak((15.4, 9.4, .5), (0, 0, 4.8), tembok('#1f7f8f'), .04); A.kotak((13.6, .1, 3.2), (0, -4.52, 1.9), bukaan('#a8d4e0'), .02); [A.kotak((.14, .2, 3.4), (-6.8 + 2.72 * i, -4.56, 1.9), m, 0) for i in range(6)]; A.kotak((9, .3, 1.3), (0, -4.7, 5.6), tembok('#c8352e'), .04); A.kotak((6.4, .06, .5), (0, -4.88, 5.7), tembok('#ffffff'), 0); A.kotak((4, .06, .24), (0, -4.88, 5.3), tembok('#f3d26a'), 0); A.kotak((17, 5, .1), (0, -7.4, .05), beton(), .02)
    for x, w in ((-4.6, '#eceef0'), (4.8, '#7c1f24')): e = wadah(mobil(w)); e.location = (x, -7.4, .1); e.rotation_euler.z = -.5
    e = wadah(buatmotor('#1f8f6a')); e.location = (0, -7.2, .1); e.rotation_euler.z = -.7; return [22, 16]
@daftar
def tokobangunan():
    m = tembok('#e8dcc0'); gedung(12, 8, 3.8, m, z=.2); atap_pelana(12, 8, 4.0, 1.7, seng(), .4, dinding=m); A.kotak((11, .1, 2.8), (0, -4.03, 1.6), A.bahan('dalam', '#2a2622', .9), 0); A.kotak((9, .16, 1.0), (0, -4.2, 3.9), tembok('#2f6fb4'), .02); A.kotak((6, .04, .36), (0, -4.3, 3.95), tembok('#ffffff'), 0); b = A.bahan('bata', '#b5533a', .9, ragam=.18, bercak=.3); [A.kotak((.5, .24, .16), (-4.6 + .52 * i, -5.6, .1 + .17 * j), b, .01) for i in range(4) for j in range(5)]; [A.bantal(.5, .74, .2, A.bahan('smn', '#9aa3a8', .9), (-1.4 + .56 * i, -5.6, .12 + .19 * j), (0, 0, 0), 6) for i in range(3) for j in range(4)]; k = kayu('#c49a64'); [A.kotak((.12, 3.0, .12), (1.6 + .15 * i, -5.4, .1 + .13 * j), k, 0) for i in range(7) for j in range(4)]; p = A.bahan('pvc', '#d5dde0', .4); [A.pipa([(3.6 + .13 * i, -4.4, .1 + .12 * j), (3.6 + .13 * i, -6.6, .1 + .12 * j)], .06, p) for i in range(7) for j in range(3)]; return [22, 16]
@daftar
def bengkel(): m = tembok('#dfe3e2'); gedung(9, 6.5, 3.4, m, z=.15); atap_pelana(9, 6.5, 3.5, 1.4, atapm('#7d8790'), .4, dinding=m); A.kotak((7.6, .1, 2.6), (0, -3.28, 1.5), A.bahan('dalam', '#2a2622', .9), 0); A.kotak((6, .14, .8), (0, -3.45, 3.4), tembok('#e6a02a'), .02); A.kotak((4, .04, .3), (0, -3.54, 3.45), tembok('#2a2622'), 0); [A.bubut([(.17, -.06), (.3, -.06), (.3, .06), (.17, .06)], 20, hitam(), letak=(3.6, -4.2, .08 + .13 * i)) for i in range(5)]; e = wadah(buatmotor('#2b5fb0')); e.location = (-1.4, -4.4, 0); e.rotation_euler.z = .5; return [24, -18]
def motor2(n, w, w2, h='#d8342a'): q = buatmotor(w, w2) + pengendara(n, h); return q
@daftar
def motorb_l(): return wadah(motor2('pemain_l', '#8a8f94', '#5a4634', '#3b4048')), 48, 46, (1.4, .9, 1.75)
@daftar
def motorb_p(): return wadah(motor2('pemain_p', '#8a8f94', '#5a4634', '#e6d3b0')), 48, 46, (1.4, .9, 1.75)
def trail_(n):
    q = buatmotor('#e8e9e4', '#1f9a52'); g = cat('motor', '#1f9a52'); q += [A.kotak((.62, .16, .05), (.66, 0, .72), g, .02, 2, (0, -.16, 0)), A.kotak((.5, .2, .05), (-.72, 0, .82), g, .02, 2, (0, .25, 0)), A.kotak((.1, .5, .08), (.3, 0, 1.1), g, .02)]; return q + pengendara(n, '#1f9a52')
@daftar
def trail_l(): return wadah(trail_('pemain_l')), 48, 46, (1.4, .9, 1.75)
@daftar
def trail_p(): return wadah(trail_('pemain_p')), 48, 46, (1.4, .9, 1.75)
@daftar
def motorb_k(): return wadah(buatmotor('#8a8f94', '#5a4634')), 16, 46, (1.3, .8, 1.3)
@daftar
def trail_k(): q = buatmotor('#e8e9e4', '#1f9a52'); g = cat('motor', '#1f9a52'); return wadah(q + [A.kotak((.62, .16, .05), (.66, 0, .72), g, .02, 2, (0, -.16, 0)), A.kotak((.5, .2, .05), (-.72, 0, .82), g, .02, 2, (0, .25, 0)), A.kotak((.1, .5, .08), (.3, 0, 1.1), g, .02)]), 16, 46, (1.3, .8, 1.3)
@daftar
def motor_k(): return wadah(buatmotor('#0f8c84', '#f4f2ec', '#e8702a')), 16, 46, (1.3, .8, 1.3)
@daftar
def dermaga():
    m = papanw('#a98a62'); [A.kotak((2.3, .24, .07), (0, -3.6 + i * .27, .62), m, .012) for i in range(28)]; [A.tabung(.07, 1.9, (x, y, -.7), kayu()) for x in (-1.05, 1.05) for y in (-3.6, -1.6, .4, 2.6)]; [A.kotak((.09, .09, .95), (x, y, 1.1), kayu(), 0) for x in (-1.1, 1.1) for y in (-3.6, -1.6, .4)]; [A.kotak((.07, 4.2, .07), (x, -1.6, 1.5), kayu(), 0) for x in (-1.1, 1.1)]; return 32
EKSTRA = ['motorb_k', 'trail_k', 'motor_k', 'dermaga']
KEBUN = ['bedeng0', 'bedeng1', 'bibit', 'kangkung1', 'kangkung2', 'cabai1', 'cabai2', 'cabai3', 'tomat1', 'tomat2', 'tomat3', 'jagung1', 'jagung2', 'jagung3', 'timun1', 'timun2', 'timun3', 'singkong1', 'singkong2', 'singkong3', 'padi1', 'padi2', 'padi3', 'semangka1', 'semangka2', 'semangka3', 'langsatb', 'pagarx', 'pagary', 'sumur', 'kandangayam', 'kandang', 'kolamikan', 'kotakjual', 'tandon', 'kayutumpuk', 'batabata', 'perancah']
TUALANG = ['tenda', 'apiunggun', 'batua', 'batub', 'batuc', 'dindinggoa', 'dindinggoa2', 'stalagmit', 'kristal', 'peti', 'lentera', 'payung', 'kucing', 'bangau', 'bangauterbang', 'bekantan', 'penjor', 'pelaminan', 'showroom', 'tokobangunan', 'bengkel']
if os.path.exists(os.path.join(A.SINI, 'duniaseni5.py')): exec(open(os.path.join(A.SINI, 'duniaseni5.py')).read())
