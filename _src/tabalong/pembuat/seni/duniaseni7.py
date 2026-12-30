# ---------- detail mikro khas lokal: pinggir jalan dan kendaraan bermuatan ----------
def bambu_(x, y, t, r=.035): return A.tabung(r, t, (x, y, 0), kayu('#b9a05a'), 8)
def spanduk_(n): return [bambu_(-2.15, 0, 2.7), bambu_(2.15, 0, 2.7), A.kotak((4.2, .02, 1.05), (0, .015, 1.95), tembok('#e8e4d8'), 0), A.bidang(4.2, 1.05, (0, -.01, 1.95), lblt(n))]
SPANDUK = ['sp-tahunbaru', 'sp-pengajian', 'sp-voli', 'sp-anak', 'sp-bibit', 'sp-kerja', 'sp-ramadan', 'sp-hutri', 'sp-harijadi']
for _n in SPANDUK: D[_n.replace('-', '')] = (lambda n: lambda: (spanduk_(n), 34)[1])(_n)
def botol(x, y, z, w='#c9d64a'): return [A.bubut([(.045, 0), (.05, .02), (.05, .2), (.018, .27), (.018, .31), (0, .31)], 10, A.bahan('btl' + w, w, .12, lapis=.6), letak=(x, y, z))]
@daftar
def kiosbensin():
    q = [A.kotak((1.7, .5, .05), (0, 0, z), kayu('#8c6239'), .01) for z in (.45, .95)] + [A.kotak((.06, .06, 1.9 if y > 0 else 1.0), (x, y, .95 if y > 0 else .5), kayu('#6d4a2c'), 0) for x in (-.8, .8) for y in (-.22, .22)]
    for z in (.48, .98):
        for i in range(8): q += botol(-.7 + .2 * i, -.06, z, '#7fc46a' if i % 4 == 3 else '#d6cf4a')
    q += [A.kotak((2.1, 1.0, .04), (0, .1, 1.95), seng('#9a6a4a'), 0, putar=(.12, 0, 0))] + papanl(1.3, .48, 0, -.3, 1.6, 'bensin') + [A.bubut([(.29 + .1 * cos(a), .1 * sin(a)) for a in [pi * i / 6 for i in range(13)]], 18, hitam(), letak=(1.25, -.1, .1 + .1 * k)) for k in range(4)]
    return 36
@daftar
def gerobakpentol():
    q = wadah(buatmotor('#26282c')); q.location = (-1.0, .1, 0)
    A.kotak((1.5, .8, .75), (.45, 0, .85), tembok('#f5f5f0'), .02); A.kotak((1.5, .82, .3), (.45, 0, .5), tembok('#d8432f'), .02); A.kotak((1.4, .5, .5), (.45, .05, 1.45), bukaan('#cfe6ea'), .02); A.kotak((1.8, 1.1, .05), (.45, 0, 2.2), A.bahan('trpp', '#d8432f', .6), .02, putar=(.08, 0, 0))
    for x in (-.25, 1.15):
        for y in (-.36, .36): A.kotak((.04, .04, 1.0), (x, y, 1.7), krom(), 0)
    papanl(1.5, .37, .45, -.56, 2.02, 'pentol', '#d8432f'); A.bubut([(.0, 0), (.24, .02), (.26, .2), (.2, .2), (0, .19)], 18, krom(), letak=(.2, -.1, 1.23))
    g = random.Random(2)
    for i in range(16): elips((.045, .045, .045), (.2 + g.uniform(-.16, .16), -.1 + g.uniform(-.16, .16), 1.44), A.bahan('pentolb', '#b99a7c', .5), seg=8)
    for i, w in enumerate(('#c22a1a', '#7a3a18', '#e0a02a')): A.tabung(.05, .26, (.7 + .14 * i, -.2, 1.23), A.bahan('saos' + w, w, .4), 10)
    for x in (.0, .9): A.tabung(.26, .08, (x, -.42, .28), hitam(), putar=(pi / 2, 0, 0))
    return 36
@daftar
def posronda():
    q = [A.kotak((3.0, 2.4, .12), (0, 0, .55), kayu('#9a7448'), .01)] + [A.kotak((.12, .12, 2.6), (x, y, 1.3), kayu('#5d4a34'), .01) for x in (-1.4, 1.4) for y in (-1.1, 1.1)] + [A.kotak((3.0, .05, .8), (0, 1.12, 1.0), kayu('#b08a5a'), 0)] + [A.kotak((.05, 2.3, .8), (x, 0, 1.0), kayu('#b08a5a'), 0) for x in (-1.42, 1.42)] + atap_pelana(3.0, 2.4, 2.55, .9, seng('#8a4a34'), .45) + papanl(2.3, .5, 0, -1.55, 2.45, 'ronda', '#1f7a4f')
    q += [A.tabung(.09, .7, (1.15, -1.25, 1.5), kayu('#7a5a30'), 12), elips((.1, .1, .12), (0, 0, 2.3), A.bahan('lblt-bola', '#ffdf9a', .3, nyala=.9), seg=10), A.kotak((.5, .4, .06), (-.4, 0, .65), kayu('#7a4a2c'), .01)]; return 30
@daftar
def jemurkerupuk():
    g = random.Random(3); q = []
    for j in range(2):
        y = .75 - 1.5 * j; q += [A.kotak((3.0, 1.2, .04), (0, y, .72), kayu('#b99a5e'), 0)] + [A.kotak((.06, .06, .7), (x, y + s_ * .5, .35), kayu('#8a6a3a'), 0) for x in (-1.4, 0, 1.4) for s_ in (-1, 1)]
        for a in range(17):
            for b in range(6): q.append(A.tabung(.075, .012, (-1.36 + .17 * a + g.uniform(-.015, .015), y - .47 + .19 * b, .745), A.bahan('krpk' + '01'[(a + b) % 2 & j], '#f3e4c4' if not (j and (a + b) % 2) else '#eeb8a0', .7), 8, serong=0))
    return 34
@daftar
def jemurpadi():
    g = random.Random(5); A.kotak((5.6, 3.4, .03), (0, 0, .02), A.bahan('trpd', '#2f6fb4', .7), 0); A.kotak((5.1, 2.9, .06), (0, 0, .045), A.bahan('gabah', '#d3a94e', .95, bercak=.5, warna2='#b98a36', skala=24, benjol=.6, skalab=60), .03)
    for i in range(9): A.kotak((5.0, .06, .035), (0, -1.3 + .32 * i, .085), A.bahan('gabah2', '#ddb75c', .95), .015)
    A.kotak((.9, .04, .2), (1.6, .3, .2), kayu('#8a6a3a'), 0, putar=(0, 0, .4)); A.pipa([(1.6, .3, .2), (2.6, -1.5, .8)], .02, kayu('#8a6a3a')); return 26
@daftar
def jemurkaret():
    g = random.Random(7); [bambu_(x, y, 1.75, .045) for x in (-1.9, 0, 1.9) for y in (-.45, .45)]; [A.pipa([(-2.1, y, 1.65), (2.1, y, 1.65)], .03, kayu('#b9a05a')) for y in (-.45, .45)]
    for y in (-.45, .45):
        for i in range(8): w = g.choice(['#e8dcb4', '#d9bf7e', '#c49a52', '#eee6cc']); A.kotak((.42, .03, 1.15), (-1.75 + .5 * i, y, 1.08), A.bahan('krt' + w, w, .45, tembus=.0, bercak=.3), .01, putar=(g.uniform(-.04, .04), 0, 0))
    return 32
@daftar
def jemuranbaju():
    [bambu_(x, 0, 1.9, .035) for x in (-1.8, 1.8)]; A.pipa([(-1.8, 0, 1.8), (0, 0, 1.66), (1.8, 0, 1.8)], .012, hitam())
    for i, w in enumerate(('#d8486a', '#f3f1ea', '#2b5fb0', '#e8a02a', '#2f8f6f', '#8a5ab0')):
        x = -1.45 + .56 * i; m = A.bahan('kn' + w, w, .9, bercak=.15); t = .78 if i % 2 else .62; A.kotak((.42, .025, t), (x, 0, 1.68 - t / 2), m, .01); (not i % 2) and [A.kotak((.2, .025, .2), (x + s_ * .28, 0, 1.54), m, .01, putar=(0, s_ * .5, 0)) for s_ in (-1, 1)]
    return 34
@daftar
def papangang(): [A.tabung(.04, 2.4, (0, 0, 0), baja(), 8)]; papanl(1.4, .4, .5, -.02, 2.2, 'gang', '#1f5fa8'); return 36
@daftar
def parkirmotor():
    for i, w in enumerate(('#c62a24', '#26282c', '#2b5fb0', '#f3f1ea', '#1f8f6a')): e = wadah(buatmotor(w)); e.location = (-1.9 + .95 * i, 0, 0); e.rotation_euler.z = 1.25
    return 32
@daftar
def tikarkeluarga():
    A.kotak((2.4, 1.6, .02), (0, 0, .01), A.bahan('tikarp', '#b5402c', .95), 0); [A.kotak((.16, 1.6, .022), (-1.0 + .5 * i, 0, .012), A.bahan('tikarp2', '#e0b44a', .95), 0) for i in range(5)]
    for i in range(3): A.tabung(.13, .1, (.5, .1, .02 + .11 * i), krom(), 16)
    A.pipa([(.38, .1, .34), (.5, .1, .5), (.62, .1, .34)], .01, krom()); A.tabung(.07, .28, (.1, .4, .02), A.bahan('trms', '#2f7dbf', .3), 12); A.bantal(.5, .32, .16, A.bahan('bntl', '#e9e4da', .9), (-.8, .4, .1), (0, 0, .2), 8); A.kotak((.4, .24, .3), (.95, -.4, .16), A.bahan('tasb', '#7a3a5a', .8), .05); return 38
@daftar
def jagungbakar():
    q = [A.kotak((1.7, .6, .7), (0, 0, .45), tembok('#f2a61f'), .02), A.kotak((1.5, .45, .12), (0, 0, .85), baja(), .01), A.kotak((1.4, .36, .03), (0, 0, .92), A.bahan('lblt-bara', '#ff6a1c', .8, nyala=.7), 0)] + papanl(1.8, .4, 0, -.36, .5, 'jagungbakar') + payungm(.1, .5, '#d8432f', '#ffd34d', 1.4, 2.5)
    for i in range(7): q.append(A.tabung(.035, .3, (-.55 + .18 * i, -.15, .97), A.bahan('jgb', '#e8b52a', .6), 8, putar=(-pi / 2, 0, 0)))
    return 36
@daftar
def tiangtrafo():
    m = A.bahan('betontiang', '#c3c0b8', .85); [A.bubut([(.17, 0), (.12, 9)], 10, m, letak=(x, 0, 0)) for x in (-.8, .8)]; A.kotak((2.4, .5, .12), (0, 0, 5.0), baja(), 0); A.tabung(.45, 1.1, (0, 0, 5.06), A.bahan('trafo', '#7d8a8c', .5), 20); [A.kotak((.06, 1.1, .8), (x, 0, 5.6), A.bahan('trafo', '#7d8a8c', .5), 0) for x in (-.3, -.1, .1, .3)]; [A.tabung(.06, .3, (x, 0, 6.15), tembok('#8a4a34'), 8) for x in (-.25, 0, .25)]; A.kotak((2.0, .12, .12), (0, 0, 8.4), m, 0); return 26

# kendaraan bermuatan: arah 0 = timur
def km(q): return wadah(q), 32, 28, (1.7, 1.25, 2.1)
@daftar
def motor_karet(): return km(buatmotor('#26282c', '#8a8a84') + pengendara('petani') + [A.bantal(.62, 1.0, .5, A.bahan('krgk', '#e7e2d2', .9, bercak=.4, warna2='#a8977a'), (-.72, 0, .98), (0, 0, 0), 10)] + [A.bantal(.6, .55, .34, A.bahan('krgk', '#e7e2d2', .9, bercak=.4, warna2='#a8977a'), (-.62, s_ * .42, .55), (pi / 2, 0, 0), 10) for s_ in (-1, 1)])
@daftar
def motor_sayur():
    g = random.Random(8); q = buatmotor('#2b5fb0', '#f4f2ec') + pengendara('pakrt') + [A.kotak((.5, .46, .5), (-.66, s_ * .48, .62), kayu('#a9834a'), .02) for s_ in (-1, 1)] + [A.kotak((.6, 1.3, .08), (-.7, 0, .92), kayu('#a9834a'), .01)]
    for i in range(34): w = g.choice(['#4f8f2f', '#76ad3a', '#d8432f', '#f0932b', '#e8d24a', '#7a3a7a']); q.append(elips((g.uniform(.06, .11), g.uniform(.06, .11), g.uniform(.05, .1)), (-.7 + g.uniform(-.24, .24), g.uniform(-.62, .62), 1.02 + g.uniform(0, .16)), A.bahan('syr' + w, w, .7), seg=8))
    return km(q + [A.pipa([(-.9, s_ * .6, .95), (-.9, s_ * .6, 1.5)], .012, krom()) for s_ in (-1, 1)] + [A.bantal(.2, .3, .08, A.bahan('plsk', '#e9eef0', .3), (-.92, -.55 + .27 * i, 1.35), (pi / 2, 0, pi / 2), 6) for i in range(5)])
@daftar
def motor_galon():
    q = buatmotor('#1f8f6a') + pengendara('utuh'); b = A.bahan('gln', '#8fc8ea', .1, lapis=.7)
    for x in (-.55, -.92):
        for s_ in (-1, 1): q.append(A.bubut([(.12, 0), (.14, .03), (.14, .36), (.05, .44), (.05, .5), (0, .5)], 16, b, letak=(x, s_ * .36, .42)))
    return km(q + [A.kotak((.8, .95, .04), (-.74, 0, .4), baja(), 0)])
@daftar
def motor_gas():
    q = buatmotor('#c62a24') + pengendara('ojek'); b = A.bahan('gasm', '#6fae3a', .45)
    for x in (-.55, -.9):
        for s_ in (-1, 1): q += [A.bubut([(0, 0), (.13, .02), (.16, .12), (.16, .22), (.1, .32), (.09, .4), (0, .4)], 16, b, letak=(x, s_ * .38, .4))]
    return km(q + [A.kotak((.8, 1.0, .04), (-.74, 0, .38), baja(), 0)])
@daftar
def motor_anak(): return km(buatmotor('#d8486a', '#f4f2ec') + pengendara('acil', '#f3c14b', -.12) + pengendara('anak2', xh=-.5, zh=.9, helmnya=False) + pengendara('anak', xh=.12, zh=.84, helmnya=False))
@daftar
def tossa():
    q = buatmotor('#2f6fb4') + pengendara('pakrt'); m = cat('tossa', '#2f6fb4'); q += [A.kotak((1.7, 1.25, .06), (-1.75, 0, .62), m, 0)] + [A.kotak((1.7, .05, .42), (-1.75, s_ * .62, .82), m, .01) for s_ in (-1, 1)] + [A.kotak((.05, 1.25, .42), (x, 0, .82), m, .01) for x in (-2.6, -.92)] + [A.kotak((1.0, .1, .1), (-.9, 0, .4), baja(), 0)]; [q.extend(roda(-1.9, s_ * .55, .27, .14)) for s_ in (-1, 1)]; g = random.Random(4)
    for i in range(9): q.append(A.bantal(.5, .7, .24, A.bahan('krgb' + str(i % 2), '#e7e2d2' if i % 2 else '#d9b06a', .9, bercak=.3), (-2.3 + .52 * (i % 3), -.3 + .6 * (i // 3 % 2), .78 + .2 * (i // 5)), (0, 0, g.uniform(-.2, .2)), 8))
    return wadah(q), 32, 28, (2.9, 2.1, 2.6)
@daftar
def colt():
    q = mobil('#e9eef0', L=4.6, l=1.72, h=2.0, hidung=.5, r=.33, atap='#e9eef0') + [A.kotak((3.9, 1.75, .13), (-.2, 0, .82), cat('coltg', '#d8432f'), .02)] + [A.pipa([(-2.0, s_ * .7, 2.08), (1.2, s_ * .7, 2.08)], .02, krom()) for s_ in (-1, 1)]; g = random.Random(9)
    for i in range(12): w = g.choice(['#d9b06a', '#2f6fb4', '#7a3a5a', '#3f7d4a', '#e7e2d2']); q.append(A.kotak((g.uniform(.4, .7), g.uniform(.35, .6), g.uniform(.25, .4)), (-1.75 + .5 * (i % 6), -.35 + .7 * (i // 6), 2.24), A.bahan('brg' + w, w, .85), .06, putar=(0, 0, g.uniform(-.3, .3))))
    return wadah(q), 32, 28, (2.9, 2.25, 3.15)
def truk_(w, bak, isi):
    m = cat('truk' + w, w); g = gelapk(); d = A.bahan('sasis', '#24262a', .7); K_ = A.kotak; q = [gambarkan(kt(1.55, 3.1, 1.02), .62, 2.25, m, .12, kt(1.6, 2.85, .95)), K_((.05, 1.66, .62), (3.0, 0, 1.78), g, .02, 2, (0, -.16, 0)), K_((6.1, .9, .22), (0, 0, .68), d, .02), K_((.1, 2.05, .3), (3.12, 0, .62), d, .03), K_((.06, 1.5, .3), (3.1, 0, 1.12), d, .02)]
    for t in (-1, 1):
        q += [K_((.8, .03, .55), (2.35, t * 1.005, 1.8), g, .01, 2, (t * -.06, 0, 0)), K_((.06, .3, .18), (3.12, t * .78, .92), lampuk(), .02), K_((.05, .2, .16), (-3.05, t * .85, .72), lampum(), .01)]
        for x in (2.35, -1.4, -2.35): q += roda(x, t * .92, .46, .28)
        if bak: q += [K_((4.5, .06, .75), (-.8, t * 1.08, 1.3), A.bahan('bk' + bak, bak, .7, bercak=.35), .01)] + [K_((.08, .06, 1.1), (-2.95 + i * .86, t * 1.12, 1.45), kayu('#e8e2cf'), 0) for i in range(6)]
    if bak: q += [K_((4.5, 2.2, .1), (-.8, 0, .92), A.bahan('bk' + bak, bak, .7), .01), K_((.06, 2.2, 1.0), (1.42, 0, 1.45), A.bahan('bk' + bak, bak, .7), .01), K_((.06, 2.2, .75), (-3.03, 0, 1.3), A.bahan('bk' + bak, bak, .7), .01)]
    return wadah(q + isi), 32, 26, (3.8, 3.0, 3.9)
@daftar
def truksawit():
    g = random.Random(12); q = []
    for i in range(46): x, y = g.uniform(-2.8, 1.2), g.uniform(-.9, .9); w = g.choice(['#5a1c0c', '#7a2c10', '#2e120a', '#93471a']); q.append(elips((.3, .26, .24), (x, y, 1.35 + .55 * (1 - (y / 1.0) ** 2) * g.uniform(.3, 1)), A.bahan('tbs' + w, w, .85, benjol=1.4, skalab=9, bercak=.6, warna2='#3c160c'), seg=10))
    return truk_('#d8432f', '#7a5a3a', q)
@daftar
def trukkayu():
    g = random.Random(13); q = []
    for k in range(4):
        for i in range(8 - k): r = g.uniform(.12, .15); q.append(A.tabung(r, 4.4, (1.35, -.92 + .26 * i + .13 * k, 1.12 + .25 * k), A.bahan('kykr', '#a8957a', .9, bercak=.6, warna2='#6d5e4a'), 10, putar=(0, -pi / 2, 0)))
    return truk_('#2f8f6f', '#3a4a5a', q)
@daftar
def truktangki():
    m = A.bahan('tgkp', '#eceef0', .3, lapis=.6); q = [A.tabung(1.0, 4.5, (1.42, 0, 1.85), m, 28, .12, putar=(0, -pi / 2, 0)), A.kotak((4.4, 1.2, .14), (-.8, 0, .9), baja(), 0), A.kotak((3.8, .3, .1), (-.8, 0, 2.86), baja(), .01)] + [A.kotak((3.9, .02, .22), (-.8, s_ * 1.0, 1.85), cat('garis', '#c62a24'), 0) for s_ in (-1, 1)] + [A.tabung(.24, .14, (x, 0, 2.84), krom(), 14) for x in (-2, -.8, .4)]; return truk_('#eceef0', None, q)
@daftar
def pikaplangsat():
    g = random.Random(6); q = mobil('#2f3a44', L=4.6, l=1.72, h=1.76, hidung=.9, bak=True); q += [A.kotak((.52, .48, .3), (-2.0 + .55 * (i % 3), -.5 + .5 * (i // 3 % 3), .98 + .31 * (i // 9)), kayu('#c49a64'), .01) for i in range(9)]
    for i in range(80): q.append(elips((.045, .045, .045), (g.uniform(-2.2, -.65), g.uniform(-.7, .7), 1.16 + g.uniform(0, .1)), A.bahan('lgst', '#d9bf72', .6), seg=8))
    return wadah(q), 32, 28, (2.9, 2.25, 2.85)
MIKRO = [n.replace('-', '') for n in SPANDUK] + ['kiosbensin', 'gerobakpentol', 'posronda', 'jemurkerupuk', 'jemurpadi', 'jemurkaret', 'jemuranbaju', 'papangang', 'parkirmotor', 'tikarkeluarga', 'jagungbakar', 'tiangtrafo']
MUATAN = ['motor_karet', 'motor_sayur', 'motor_galon', 'motor_gas', 'motor_anak', 'tossa', 'colt', 'truksawit', 'trukkayu', 'truktangki', 'pikaplangsat']
if os.path.exists(os.path.join(A.SINI, 'duniaseni8.py')): exec(open(os.path.join(A.SINI, 'duniaseni8.py')).read())
