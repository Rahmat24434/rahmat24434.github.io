# ---------- rumah dan toko (atap merah jenuh supaya bisa diganti warna di permainan) ----------
AM = '#c23a22'; ARAH8 = [-78.75 + 22.5 * i for i in range(8)]
def seng(w=AM): return atapm(w, .66)
def papanw(w): return A.bahan('ppn' + w, w, .75, bercak=.28, serat=(.35, .35, 9), skala=2.4, warna2='#a79f8f')
def tangga(x, y0, y1, z, l, m): n = 5; return [A.kotak((l, (y1 - y0) / n + .04, .1), (x, y0 + (y1 - y0) * (i + .5) / n, z * (i + 1) / n - .04), m, .01) for i in range(n)]
def jemuran(x, y): return [A.pipa([(x, y, 0), (x, y, 1.5)], .03, krom()), A.pipa([(x + 2, y, 0), (x + 2, y, 1.5)], .03, krom()), A.pipa([(x, y, 1.45), (x + 2, y, 1.45)], .012, krom())] + [A.kotak((.38, .03, .62), (x + .35 + .45 * i, y, 1.12), A.bahan('jm' + w, w, .9), .01) for i, w in enumerate(['#3f77b5', '#e8e4d8', '#c9a23a', '#7fa865'])]
def torn(x, y, z=2.6, w='#e07a2a'): return [A.kotak((1.2, 1.2, .08), (x, y, z), kayu(), .01)] + [A.kotak((.09, .09, z), (x + a * .5, y + b * .5, z / 2), kayu(), 0) for a in (-1, 1) for b in (-1, 1)] + [A.bubut([(.5, 0), (.52, .3), (.5, .6), (.52, .9), (.44, 1.1), (.16, 1.2), (0, 1.22)], 20, A.bahan('trn' + w, w, .45), letak=(x, y, z + .04))]


@daftar
def rm_limas():
    m = tembok('#f3efe2'); q = gedung(9, 7.5, 3.1, m) + atap_limas(9, 7.5, 3.5, 2.3, seng(), .8) + teras(-4.3, .6, -5.6, -3.7, .35, 2.9, 3, tembok('#ffffff')) + atap_pelana(5.2, 2.6, 3.3, 1.3, seng(), .45, x=-1.85, y=-4.6, muka=True); q += pintu(-1.2, -3.78, .35) + jendela(-3.2, -3.78, 1.95, 1.3, 1.25) + jendela(2.6, -3.78, 1.95, 1.7, 1.25, daunj=3) + pot(3.6, -4.6, .4, 2) + pot(1.4, -4.7, .35, 3); return [24, *ARAH8]
@daftar
def rm_pelana():
    m = papanw('#dfe6df'); q = gedung(8, 7, 2.9, m) + atap_pelana(8, 7, 3.2, 2.1, seng(), .7, dinding=m) + teras(-3.9, 3.9, -5.0, -3.5, .35, 2.4, 4, tembok('#f6f3ea'), r=.07) + [A.kotak((8.2, 1.9, .07), (0, -4.4, 2.85), seng(), 0, putar=(.2, 0, 0))] + pintu(0, -3.53, .35, .95, 2.0, '#4a6b8a') + jendela(-2.4, -3.53, 1.75, 1.3, 1.1, daunj=3) + jendela(2.4, -3.53, 1.75, 1.3, 1.1, daunj=3) + pot(-3, -5.6, .35, 7) + jemuran(4.6, -2.5); return [24, *ARAH8]
@daftar
def rm_panggung():
    k = papanw('#a98a64'); q = [A.kotak((9, 6.4, 2.8), (0, 0, 2.7), k, .02), A.kotak((9.3, 8.6, .16), (0, -1.0, 1.25), kayu('#6d543e'), .01)] + [A.kotak((.18, .18, 1.25), (x, y, .62), kayu('#5a4635'), 0) for x in (-4.3, -1.5, 1.5, 4.3) for y in (-5.1, -3, 0, 3)] + atap_pelana(9, 6.4, 4.05, 2.2, seng(), .7, dinding=k) + [A.kotak((9.3, 2.4, .07), (0, -4.2, 3.75), seng(), 0, putar=(.18, 0, 0))] + [A.kotak((.12, .12, 2.3), (x, -5.1, 2.45), kayu('#5a4635'), 0) for x in (-4.4, -1.4, 1.4, 4.4)] + pagar_e(-4.4, -.8, -5.15, 1.33) + pagar_e(.8, 4.4, -5.15, 1.33) + tangga(0, -7.0, -5.2, 1.3, 1.3, kayu('#6d543e')) + pintu(0, -3.24, 1.32, .95, 2.0, '#5f7f5a') + jendela(-2.6, -3.24, 2.75, 1.2, 1.1, kayu('#5f7f5a')) + jendela(2.6, -3.24, 2.75, 1.2, 1.1, kayu('#5f7f5a')); return [24, *ARAH8]


def pagar_e(x0, x1, y, z, h=.75):
    m = kayu('#6d543e'); n = max(2, int((x1 - x0) / .3)); return [A.kotak((.05, .05, h), (x0 + (x1 - x0) * i / n, y, z + h / 2), m, 0) for i in range(n + 1)] + [A.kotak((x1 - x0, .07, .07), ((x0 + x1) / 2, y, z + h), m, 0)]


@daftar
def rm_panggung2():
    k = papanw('#cfe0d8'); q = [A.kotak((7, 7.6, 2.7), (0, 0, 2.5), k, .02), A.kotak((7.3, 9.4, .16), (0, -.9, 1.1), kayu('#6d543e'), .01)] + [A.kotak((.18, .18, 1.1), (x, y, .55), kayu('#5a4635'), 0) for x in (-3.3, 0, 3.3) for y in (-5.4, -3.6, 0, 3.6)] + atap_pelana(7, 7.6, 3.8, 2.4, seng(), .65, dinding=k, muka=True) + [A.kotak((7.3, 2.1, .07), (0, -4.8, 3.45), seng(), 0, putar=(.2, 0, 0))] + [A.kotak((.12, .12, 2.1), (x, -5.5, 2.2), tembok('#f6f3ea'), 0) for x in (-3.4, 3.4)] + pagar_e(-3.4, .4, -5.5, 1.18) + tangga(1.9, -7.2, -5.6, 1.15, 1.2, kayu('#6d543e')) + pintu(1.6, -3.84, 1.16, .95, 2.0, '#8a4a34') + jendela(-1.5, -3.84, 2.5, 1.6, 1.1, daunj=3); return [24, *ARAH8]
@daftar
def rm_minimalis():
    m = tembok('#ecebe6'); g = tembok('#8d9297'); q = gedung(8.5, 8, 3.3, m) + atap_pelana(8.5, 8, 3.6, 1.9, seng(), .55, muka=True, dinding=m) + gedung(3.4, 1.6, 3.6, g, -2.4, -4.6) + [A.kotak((4.6, 4.2, .2), (1.9, -5.4, 3.1), g, .03), A.kotak((.18, .18, 3.1), (4, -7.2, 1.55), g, .01), A.kotak((4.6, 4.4, .1), (1.9, -5.6, .06), A.bahan('carport', '#c4beb2', .85, bercak=.2), 0)] + jendela(-2.4, -5.42, 2.0, 1.9, 1.7, daunj=3) + pintu(.3, -4.03, .35) + jendela(2.7, -4.03, 1.9, 1.7, 1.4, daunj=3) + pagar_(-4.6, 4.6, -8, A.bahan('besi', '#33383d', .5, .4), .95, (.4, 3.6)) + pot(-3.9, -6.4, .4, 9); return [24, *ARAH8]
@daftar
def rm_tingkat():
    m = tembok('#f4ecd8'); q = gedung(9.5, 7.5, 3.3, m) + gedung(9.5, 6.4, 3.0, m, 0, .5, 3.7, False) + [A.kotak((10, 8.2, .25), (0, -.1, 3.7), tembok('#ffffff'), .03)] + atap_limas(9.5, 6.4, 6.9, 2.2, seng(), .7, y=.5) + teras(-4.5, -.6, -5.6, -3.8, .35, 3.1, 2, tembok('#ffffff'), r=.17) + [A.kotak((4.2, 2.1, .2), (-2.5, -4.7, 3.6), tembok('#ffffff'), .03)] + pagar_e2(-4.5, -.5, -5.65, 3.7) + pintu(-2.5, -3.78, .35, 1.4, 2.2) + jendela(2.3, -3.78, 2.0, 2.4, 1.5, daunj=4) + jendela(-2.5, -2.73, 5.2, 1.7, 1.6, daunj=3) + jendela(2.4, -2.73, 5.2, 1.7, 1.4, daunj=3) + pot(4.2, -4.8, .45, 8); return [24, *ARAH8]


def pagar_e2(x0, x1, y, z): m = tembok('#ffffff'); n = 9; return [A.kotak((.08, .08, .8), (x0 + (x1 - x0) * i / n, y, z + .4), m, 0) for i in range(n + 1)] + [A.kotak((x1 - x0 + .1, .12, .1), ((x0 + x1) / 2, y, z + .85), m, 0)]


@daftar
def rm_kecil():
    m = papanw('#c9b48c'); q = gedung(5.4, 4.6, 2.5, m, z=.25) + atap_pelana(5.4, 4.6, 2.7, 1.4, seng(), .5, dinding=m) + pintu(-.9, -2.33, .25, .85, 1.9, '#6b4a30') + jendela(1.2, -2.33, 1.5, 1.1, .9) + jemuran(-3.2, -3.4) + [A.tabung(.28, .7, (2.4, -2.8, 0), A.bahan('drum', '#2f6fb4', .5))]; return [24, *ARAH8]
@daftar
def pondok(): q = [A.kotak((2.9, 2.4, .1), (0, 0, .6), kayu('#7a6148'), 0)] + [A.kotak((.1, .1, 2.2 if y < 0 else 2.0), (x, y, 1.1), kayu('#5a4635'), 0) for x in (-1.35, 1.35) for y in (-1.1, 1.1)] + [A.kotak((2.7, .06, .9), (0, 1.1, 1.05), papanw('#a98a64'), 0)] + atap_pelana(2.9, 2.4, 2.05, .9, A.bahan('rumbia', '#9c7f4c', .95, bercak=.5, ragam=.2), .45, n=6); return [26, *ARAH8[1::2]]


def tokob(x, l, y, z, h, bn, papan_=True):
    """satu petak toko: pintu gulung/etalase, tenda, papan nama"""
    g = random.Random(bn); W_ = ['#2f6fb4', '#d2452f', '#1f8f6a', '#e6a02a', '#7a4a9a', '#1b7f95']; w = g.choice(W_); q = []
    if bn % 3: q += [A.kotak((l - .5, .1, h - 1.0), (x, y - .02, z + (h - 1.0) / 2), A.bahan('dalam', '#2a2622', .9), 0)] + barang_tumpuk(x, y - .35, z + .75, l - .9, .4, bn) + [A.kotak((l - .7, .6, .75), (x, y - .35, z + .38), tembok('#e9e4d6'), .02)] + barang_tumpuk(x, y - .1, z + 1.45, l - .9, .2, bn + 7)
    else: q += [A.kotak((l - .4, .08, .13), (x, y - .03, z + .08 + .16 * i), A.bahan('rolling', '#8fa3ad', .4, .5), .01) for i in range(int((h - 1.0) / .16))]
    q.append(A.kotak((l - .1, 1.5, .05), (x, y - .75, z + h - .75), A.bahan('tnd' + w, w, .6, bercak=.15), 0, putar=(.3, 0, 0)))
    if papan_: q += [A.kotak((l - .3, .14, .8), (x, y - .1, z + h - .1), A.bahan('ppt' + w, g.choice(W_), .5), .02), A.kotak((l * .6, .04, .26), (x, y - .2, z + h - .04), tembok('#ffffff'), 0), A.kotak((l * .4, .04, .12), (x, y - .2, z + h - .34), tembok('#f6e3a0'), 0)]
    return q


@daftar
def tk_warung(): m = papanw('#d9d2bd'); q = gedung(5.6, 5, 2.9, m, z=.25) + atap_pelana(5.6, 5, 3.1, 1.3, seng(), .5, dinding=m) + tokob(0, 5.4, -2.55, .25, 3.0, 4) + [A.kotak((1.4, .4, .08), (-1.6, -4.1, .45), kayu('#7a6148'), 0), A.kotak((.08, .3, .45), (-2.1, -4.1, .22), kayu('#7a6148'), 0), A.kotak((.08, .3, .45), (-1.1, -4.1, .22), kayu('#7a6148'), 0)]; return [24, *ARAH8]
@daftar
def tk_ruko1(): m = tembok('#eee9dc'); q = gedung(9, 8, 3.7, m, z=.2) + atap_pelana(9, 8, 3.9, 1.5, seng(), .3, dinding=m) + [A.kotak((9, .2, 1.4), (0, -4.0, 4.0), m, .02)] + tokob(-2.25, 4.4, -4.05, .2, 3.6, 5) + tokob(2.25, 4.4, -4.05, .2, 3.6, 7); return [24, *ARAH8]
@daftar
def tk_ruko2():
    m = tembok('#f1ead8'); q = gedung(8.6, 10, 7.0, m, z=.2) + atap_limas(8.6, 10, 7.2, 1.5, seng(), .2, n=5) + [A.kotak((8.8, .5, .3), (0, -5.0, 3.75), tembok('#ffffff'), .02), A.kotak((8.7, .3, .9), (0, -5, 7.4), m, .02)] + tokob(-2.15, 4.2, -5.05, .2, 3.7, 8, False) + tokob(2.15, 4.2, -5.05, .2, 3.7, 6, False) + jendela(-2.15, -5.03, 5.4, 2.4, 1.5, daunj=3) + jendela(2.15, -5.03, 5.4, 2.4, 1.5, daunj=3) + [A.kotak((4.0, .12, .7), (-2.15, -5.3, 4.2), A.bahan('ppt#1b7f95', '#1b7f95', .5), .02), A.kotak((2.6, .04, .24), (-2.15, -5.38, 4.24), tembok('#ffffff'), 0), A.kotak((4.0, .12, .7), (2.15, -5.3, 4.2), A.bahan('ppt#e6a02a', '#e6a02a', .5), .02), A.kotak((2.6, .04, .24), (2.15, -5.38, 4.24), tembok('#ffffff'), 0)]; return [24, *ARAH8]
@daftar
def gudang(): m = A.bahan('dgd', '#b9c4c9', .45, .3, serat=(5, 5, .4), bercak=.25, skala=1.6); q = gedung(17, 11, 5, m, z=.2) + atap_pelana(17, 11, 5.1, 1.9, seng(), .4, dinding=m) + [A.kotak((4.2, .12, 3.8), (-3.4, -5.52, 2.1), A.bahan('rolling', '#8fa3ad', .4, .5), .02), A.kotak((3.0, .12, 1.0), (4.2, -5.52, 3.4), bukaan(), .02)]; return [22, *ARAH8]
@daftar
def walet():
    m = tembok('#cfcac0'); q = gedung(6.4, 9.5, 8.6, m, z=.15) + [A.kotak((6.8, 9.9, .3), (0, 0, 8.75), tembok('#b9b4aa'), .02), A.kotak((2.6, 2.8, 1.9), (0, -2.6, 9.7), m, .02), A.kotak((2.9, 3.1, .16), (0, -2.6, 10.7), seng(), 0), A.kotak((1.2, .1, .7), (0, -4.03, 9.8), hitam(), 0)] + [A.kotak((.26, .08, .2), (-2.2 + 1.45 * i, -4.77, 2.2 + 1.9 * j), hitam(), 0) for i in range(4) for j in range(4)] + [A.kotak((.08, .26, .2), (sx * 3.22, -3.4 + 1.7 * i, 2.2 + 1.9 * j), hitam(), 0) for i in range(5) for j in range(4) for sx in (-1, 1)] + pintu(-1.8, -4.78, .15, .9, 1.9, '#4a5a66'); return [23, *ARAH8]
@daftar
def barak():
    m = tembok('#e8e2d0'); q = gedung(20, 5.6, 2.9, m) + atap_pelana(20, 7.0, 3.25, 1.8, seng(), .5, y=-.5, dinding=m) + teras(-9.8, 9.8, -4.4, -2.8, .3, 2.8, 6, tembok('#ffffff'), r=.08)
    for i in range(5): x = -8 + 4 * i; q += pintu(x - .8, -2.83, .35, .85, 1.95, ['#4a6b8a', '#8a4a34', '#5f7f5a'][i % 3]) + jendela(x + .8, -2.83, 1.8, 1.0, 1.0)
    return [22, *ARAH8]
RUMAH = ['rm_limas', 'rm_pelana', 'rm_panggung', 'rm_panggung2', 'rm_minimalis', 'rm_tingkat', 'rm_kecil', 'pondok', 'tk_warung', 'tk_ruko1', 'tk_ruko2', 'gudang', 'walet', 'barak']


# ---------- penanda wilayah ----------
def batu(w='#8d8f8a'): return A.bahan('batu' + w, w, .9, bercak=.5, warna2='#5d625a', skala=2.2, benjol=.8)
def beton(w='#d8d6cf'): return A.bahan('btn' + w, w, .85, bercak=.2, warna2='#b3afa5', skala=1.5)
def emas(): return A.bahan('emas', '#e2b13c', .25, 1)
def api(): return A.bahan('api', '#ff8a1c', .5, nyala=5)
def balok(a, b, r, m): return A.pipa([a, b], r, m, 4)


def kelopak(n, r0, z0, p, l, m, buka=.5, x=0, y=0):
    q = []
    for i in range(n):
        a = 2 * pi * i / n; V, F = H.helai(p, l, 7, -.55, .25, 1.2); o = H.rangkai([(V, F, Matrix.Translation((x + r0 * cos(a), y + r0 * sin(a), z0)) @ H.arah((cos(a) * buka, sin(a) * buka, 1), 0), .5)], 'kelopak', m); q.append(o)
    return q


def nyala(x, y, z, k=1): return [elips((.5 * k, .5 * k, 1.0 * k), (x, y, z + .9 * k), api()), elips((.28 * k, .28 * k, .9 * k), (x + .12 * k, y, z + 1.6 * k), A.bahan('api2', '#ffd45e', .5, nyala=7))]


def bundar(r, h, m1, m2, n=48):
    """tepi bundaran hitam putih"""
    return [A.kotak((.36, 2 * pi * r / n + .02, h), (r * cos(2 * pi * i / n), r * sin(2 * pi * i / n), h / 2), m1 if i % 2 else m2, .01, putar=(0, 0, 2 * pi * i / n)) for i in range(n)]


@daftar
def obor():
    m = beton('#dcdad2'); q = bundar(9.5, .5, hitam(), tembok('#ffffff')) + [A.tabung(9.3, .3, m=A.bahan('rmp', '#6f9a3d', .95, bercak=.4), seg=60), A.bubut([(5.2, 0), (5.2, .7), (4.4, .8), (4.4, 1.5), (3.9, 1.6), (4.4, 3.4), (4.2, 3.7), (0, 3.7)], 48, tembok('#f2efe6')), A.tabung(4.46, .5, (0, 0, 2.6), tembok('#2f7d57'), 48)]
    z0, z1, a, b = 3.7, 19, 2.5, 1.25; f = lambda z: a + (b - a) * (z - z0) / (z1 - z0); T = [z0, 7.4, 10.8, 13.9, 16.6, 19]
    for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1)): q.append(balok((sx * a, sy * a, z0), (sx * b, sy * b, z1), .34, m))
    for i in range(5):
        u, v = T[i], T[i + 1]; p, r = f(u), f(v)
        for A_, B_ in (((-1, -1), (1, -1)), ((1, -1), (1, 1)), ((1, 1), (-1, 1)), ((-1, 1), (-1, -1))): q += [balok((A_[0] * p, A_[1] * p, u), (B_[0] * r, B_[1] * r, v), .2, m), balok((B_[0] * p, B_[1] * p, u), (A_[0] * r, A_[1] * r, v), .2, m), balok((A_[0] * r, A_[1] * r, v), (B_[0] * r, B_[1] * r, v), .24, m)]
    q += [A.kotak((3.6, 3.6, .5), (0, 0, 19.2), m, .05), A.kotak((4.4, 4.4, .4), (0, 0, 20.4), m, .05)] + [A.kotak((.3, .3, 1.0), (x, y, 19.9), m, 0) for x in (-1.6, 1.6) for y in (-1.6, 1.6)] + kelopak(8, 1.5, 20.6, 3.0, 1.15, A.bahan('klp', '#d8a92e', .4, .6), .55) + kelopak(8, 1.0, 20.6, 2.6, .9, A.bahan('klp2', '#5f8f3a', .5), .2) + nyala(0, 0, 21.4, 1.25); return 22


@daftar
def masjidagung():
    k = beton('#e9dcc0'); km = A.bahan('krem', '#d9a24a', .45, bercak=.2); hj = atapm('#2c6b45', .3); q = [A.kotak((30, 28, .8), (0, 0, .4), beton('#cfc7b6'), .05), A.kotak((22, 21, 8.6), (0, 0, 5.1), k, .1), A.kotak((23, 22, .7), (0, 0, 9.5), km, .06), A.kotak((15, 14, 2.6), (0, 0, 11), k, .08), A.kotak((15.6, 14.6, .4), (0, 0, 12.4), km, .05), A.kotak((9, 5, 6.2), (0, -12.2, 3.9), k, .08), A.kotak((9.6, 5.6, .5), (0, -12.2, 7.1), km, .05)] + kubah(5.4, 12.8, hj)
    for x in (-8.4, -5.6, 5.6, 8.4): q += [lengkung(x, -10.62, 1.4, 1.9, 5.6, km), lengkung(x, -10.7, 1.6, 1.4, 5.0, bukaan('#4a5a52'))]
    for x in (-2.8, 0, 2.8): q += [lengkung(x, -14.82, .8, 2.2, 4.8, km), lengkung(x, -14.9, .8, 1.7, 4.3, kayu('#5a3d26'))]
    for sx, sy, t in ((-1, -1, 27), (1, -1, 27), (-1, 1, 27), (1, 1, 27)): q += menara(sx * 12.2, sy * 11.4, t, 1.45, k, km)
    return 18


@daftar
def tugu1des():
    h = A.bahan('granit', '#26282b', .25, bercak=.3, warna2='#4a4d50'); q = [A.kotak((9, 9, .25), (0, 0, .12), beton('#d9d4c8'), .03)] + [A.kotak((1.1, 1.1, .02), (-3.9 + 1.12 * i, -3.9 + 1.12 * j, .26), hitam(), 0) for i in range(8) for j in range(8) if (i + j) % 2] + [A.tabung(1.9, .6, (0, 0, .25), h, 32), A.bubut([(1.0, 0), (.95, 4.6), (1.25, 5.0), (1.3, 5.3), (0, 5.3)], 28, h, letak=(0, 0, .8)), A.tabung(1.35, .3, (0, 0, 3.2), emas(), 28)] + kelopak(7, .75, 6.0, 3.4, 1.3, emas(), .22) + kelopak(5, .4, 6.4, 3.4, 1.1, emas(), .06) + [A.kotak((2.8, .2, .8), (0, -2.2, .7), h, .03), A.kotak((2.2, .05, .16), (0, -2.32, .8), emas(), 0)]; return 28


def pusaka(w, atp, m, spire=5.0, tk=1.0):
    q = gedung(w, w, 3.6 * tk, m, z=.5) + atap_limas(w, w, 4.0 * tk, 2.6 * tk, atp, 1.6, rata=w * .5, n=8); w2 = w * .5
    q += gedung(w2, w2, 1.7 * tk, m, 0, 0, 6.4 * tk, False) + [A.kotak((w2 + .06, .05, .8 * tk), (0, -w2 / 2, 7.3 * tk), bukaan('#3b5a52'), 0), A.kotak((.05, w2 + .06, .8 * tk), (-w2 / 2, 0, 7.3 * tk), bukaan('#3b5a52'), 0), A.kotak((.05, w2 + .06, .8 * tk), (w2 / 2, 0, 7.3 * tk), bukaan('#3b5a52'), 0)] + atap_limas(w2, w2, 8.2 * tk, 1.6 * tk, atp, 1.0, rata=w2 * .5, n=5)
    w3 = w2 * .48; q += gedung(w3, w3, .9 * tk, m, 0, 0, 9.7 * tk, False) + atap_limas(w3, w3, 10.6 * tk, spire * tk, atp, .7, n=10) + [A.tabung(.06, 1.6, (0, 0, (10.5 + spire) * tk), krom()), elips((.2, .2, .2), (0, 0, (11.2 + spire) * tk), krom())]
    n = 7
    for i in range(n): x = -w / 2 - 1.1 + (w + 2.2) * i / (n - 1); q.append(A.kotak((.2, .2, 3.4 * tk), (x, -w / 2 - 1.1, 2.0 * tk), tembok('#ffffff'), .02))
    for i in range(5): x = -w * .36 + w * .18 * i; q += [lengkung(x, -w / 2 - .12, .6, 1.4, 2.6 * tk, kayu('#7a5a34') if i == 2 else bukaan('#4f7f86'))]
    return q
@daftar
def masjidpusaka(): m = tembok('#f4f6f0'); q = pusaka(16, atapm('#2f7a52'), m) + pagar_(-11, 11, -12, tembok('#ffffff'), 1.1, (-1.6, 1.6), 60) + teras(-3, 3, -10.4, -8, .4, 2.6, 2, m) + [A.kotak((6.6, 3, .2), (0, -9.4, 3.1), atapm('#2f7a52'), .03)]; return [21, -16]
@daftar
def nuruliman(): m = tembok('#ece4cd'); pusaka(12, atapm('#6b4a34', .7), m, 3.4, .92); return [22, 16]


@daftar
def balaiadat():
    k = papanw('#8a6444'); g = kayu('#5a3c26'); q = [A.kotak((18, 8, 3.2), (0, 0, 3.8), k, .02), A.kotak((18.6, 11, .2), (0, -1.2, 2.1), g, .01)] + [A.kotak((.28, .28, 2.1), (x, y, 1.05), g, 0) for x in (-8.6, -5.2, -1.8, 1.8, 5.2, 8.6) for y in (-6.4, -3.8, 0, 3.8)] + atap_pelana(18, 8, 5.4, 4.4, A.bahan('sirap', '#6f5138', .85, bercak=.5, ragam=.22), 1.0, dinding=k) + [A.kotak((18.6, 3.2, .1), (0, -5.2, 5.0), A.bahan('sirap', '#6f5138', .85, bercak=.5, ragam=.22), 0, putar=(.2, 0, 0))] + pagar_e(-9, -1.6, -6.6, 2.2, .9) + pagar_e(1.6, 9, -6.6, 2.2, .9) + tangga(0, -9.4, -6.6, 2.2, 2.4, g) + pintu(0, -4.04, 2.2, 1.8, 2.4, '#4a2f1e')
    for x in (-6.8, -3.6, 3.6, 6.8): q += jendela(x, -4.04, 3.7, 1.2, 1.3, kayu('#4a2f1e'), '#d8a43a')
    for sx in (-1, 1): q += [balok((sx * 9.9, -.6, 9.4), (sx * 10.1, 1.0, 11.3), .12, g), balok((sx * 9.9, .6, 9.4), (sx * 10.1, -1.0, 11.3), .12, g)]
    q += [A.tabung(.22, 6.5, (12.4, -6, 0), g), elips((.5, .35, .6), (12.4, -6, 6.8), k), A.kotak((1.6, .1, .3), (12.4, -6.1, 5.2), tembok('#c8352e'), 0), A.kotak((.05, .3, 1.2), (12.4, -6, 7.6), tembok('#f0b429'), 0)]; return [22, -20]


@daftar
def rumahbanjar():
    k = papanw('#b98a55'); g = kayu('#6a4629'); at = A.bahan('sirap2', '#7a5a3c', .85, bercak=.5, ragam=.22); q = [A.kotak((8, 8, 3.2), (0, 1, 3.5), k, .02), A.kotak((7.4, 7, 2.8), (0, -6, 3.1), k, .02), A.kotak((3.4, 8, 2.6), (-5.4, 1.4, 3.1), k, .02), A.kotak((3.4, 8, 2.6), (5.4, 1.4, 3.1), k, .02), A.kotak((8, 4.4, .2), (0, -10.6, 1.75), g, .01), A.kotak((15, 17, .2), (0, -1.4, 1.75), g, .01)] + [A.kotak((.28, .28, 1.7), (x, y, .85), g, 0) for x in (-6.8, -3.6, 0, 3.6, 6.8) for y in (-12.4, -9, -5, 0, 5)]
    q += atap_pelana(8, 8, 5.1, 7.4, at, .5, y=1, dinding=k) + atap_pelana(7.4, 8.4, 4.5, 1.8, at, .5, y=-6.4, muka=True, dinding=k) + [A.kotak((4.2, 9, .1), (sx * 5.7, 1.4, 4.7), at, 0, putar=(0, sx * .28, 0)) for sx in (-1, 1)] + [A.kotak((8.8, 3.6, .1), (0, -11.0, 4.0), at, 0, putar=(.18, 0, 0))] + [A.kotak((.16, .16, 2.2), (x, -12.5, 2.9), g, 0) for x in (-3.9, -1.3, 1.3, 3.9)] + pagar_e(-3.9, -1.2, -12.6, 1.85) + pagar_e(1.2, 3.9, -12.6, 1.85) + tangga(0, -15, -12.6, 1.8, 2.0, g) + pintu(0, -9.54, 1.85, 1.4, 2.3, '#5a3320')
    for sx in (-1, 1): q += [balok((sx * 4.6, .4, 12.4), (sx * 4.9, 1.9, 14.0), .1, g), balok((sx * 4.6, 1.6, 12.4), (sx * 4.9, .1, 14.0), .1, g)] + jendela(sx * 2.3, -9.54, 3.0, .9, 1.2, kayu('#2f6b4a'), '#e6c46a')
    return [22, 20]


def pilar(x, y, w='#c8432f'):
    q = [A.kotak((3.2, 2.6, 1.6), (x, y, .8), A.bahan('granit', '#26282b', .25, bercak=.3, warna2='#4a4d50'), .06), A.kotak((2.0, 1.5, 4.2), (x, y, 3.6), tembok(w), .04), A.kotak((1.2, .1, 3.0), (x, y - .8, 3.7), tembok('#f4efe2'), .02), A.kotak((.7, .08, 2.2), (x, y - .87, 3.7), hitam(), .02), elips((.3, .06, .5), (x, y - .92, 4.1), emas())]
    return q + atap_limas(2.4, 1.9, 5.8, 1.3, A.bahan('sirap', '#6f5138', .85, bercak=.5, ragam=.22), .5, n=5, x=x, y=y)
@daftar
def gapura(): pilar(0, 0); return 28
@daftar
def gapurabesar():
    q = pilar(-6.5, 0, '#e2a62e') + pilar(6.5, 0, '#e2a62e') + [A.kotak((14, 1.2, 1.7), (0, 0, 8.0), tembok('#1f7a5c'), .05), A.kotak((9, .06, .5), (0, -.64, 8.2), tembok('#ffffff'), 0), A.kotak((6, .06, .3), (0, -.64, 7.6), tembok('#f3d26a'), 0)] + atap_pelana(14, 1.6, 8.9, 1.2, atapm(MERAH), .4, n=5)
    for x in (-6.5, 6.5): q.append(A.kotak((.9, .9, 2.2), (x, 0, 7.0), tembok('#e2a62e'), .03))
    return 24


@daftar
def tugu(): q = [A.tabung(3.2 - .7 * i, .45, (0, 0, .45 * i), beton(), 8) for i in range(3)] + [A.bubut([(.95, 0), (.55, 6.4), (0, 7.4)], 4, tembok('#f4f1e6'), letak=(0, 0, 1.35), putar=(0, 0, pi / 4)), A.kotak((1.0, .1, .8), (0, -.75, 2.6), hitam(), .02), elips((.3, .3, .3), (0, 0, 8.8), emas())]; return 26
@daftar
def tuguburung():
    q = bundar(5.2, .45, hitam(), tembok('#ffffff'), 34) + [A.tabung(5, .25, m=A.bahan('rmp', '#6f9a3d', .95, bercak=.4), seg=48), A.bubut([(1.5, 0), (1.2, .8), (.75, 1.2), (.7, 5.2), (1.2, 5.7), (0, 5.8)], 24, tembok('#f2efe6'), letak=(0, 0, .2)), A.tabung(1.24, .3, (0, 0, 5.6), emas(), 24)]; h = hitam(); p = tembok('#ffffff'); kn = A.bahan('paruh', '#f0a51e', .35)
    q += [elips((.62, 1.25, .7), (0, .2, 7.1), h, (.5, 0, 0)), elips((.34, .5, .75), (0, -.75, 8.1), p, (.35, 0, 0)), elips((.38, .42, .4), (0, -1.0, 8.8), h), elips((.16, .75, .2), (0, -1.75, 8.65), kn, (.18, 0, 0)), elips((.15, .4, .26), (0, -1.25, 9.15), A.bahan('balung', '#d8432a', .35)), A.kotak((.8, 1.9, .08), (0, 1.7, 6.3), p, .03, putar=(-.5, 0, 0)), A.kotak((.82, .4, .09), (0, 1.9, 6.18), h, .03, putar=(-.5, 0, 0)), elips((.18, .95, .55), (-.62, .35, 7.2), h, (.4, 0, .1)), elips((.18, .95, .55), (.62, .35, 7.2), h, (.4, 0, -.1))]; return [26, 28]


@daftar
def kubahnafis(): m = tembok('#f6f6f1'); at = atapm('#3a8a74'); q = gedung(20, 11, 3.2, m) + atap_limas(20, 11, 3.6, 2.4, at, 1.0) + [A.tabung(2.7, 2.6, (6.6, 1.5, 4.4), m, 28)] + kubah(2.6, 7.0, atapm('#4a9a80', .35), 6.6, 1.5) + [A.kotak((.24, .24, 3.2), (-9.4 + 2.35 * i, -6.4, 1.9), m, .02) for i in range(9)] + [A.kotak((20.4, 1.4, .3), (0, -6.2, .3), beton(), .02)] + pintu(-4, -5.53, .35, 1.6, 2.4, '#7a4a2c'); return [21, 18]
@daftar
def cungkup(): kn = A.bahan('kuning', '#eab52c', .5); m = tembok('#e7d9b4'); at = A.bahan('sirap', '#6f5138', .85, bercak=.5, ragam=.22); q = [A.kotak((7, 7, .9), (0, 0, .45), m, .04)] + [A.kotak((.26, .26, 3.0), (x, y, 2.4), kn, .02) for x in (-3, 3) for y in (-3, 3)] + pagar_kk(3.05, .9, 1.5, kn) + atap_limas(6, 6, 3.9, 1.5, at, 1.1, rata=2.4, n=6) + gedung(2.2, 2.2, .7, kn, 0, 0, 5.3, False) + atap_limas(2.2, 2.2, 6.0, 1.0, at, .7, n=4) + [A.bubut([(.42, 0), (.3, .6), (.12, 2.6), (0, 3.2)], 12, tembok('#c98a6a'), letak=(0, 0, 6.9)), A.kotak((1.1, 2.4, .5), (0, 0, 1.2), tembok('#ffffff'), .05), A.kotak((1.14, 2.44, .2), (0, 0, 1.45), A.bahan('kainkuning', '#f2c531', .8), .03)]; return [26, 24]


def pagar_kk(r, z, h, m):
    q = []
    for sx, sy in ((0, -1), (0, 1), (-1, 0), (1, 0)):
        for i in range(17): t = -r + 2 * r * i / 16; q.append(A.kotak((.07, .07, h), (t if sy else sx * r, sy * r if sy else t, z + h / 2), m, 0))
        for zz in (z + .15, z + h): q.append(A.kotak((2 * r, .1, .1) if sy else (.1, 2 * r, .1), (0, sy * r, zz) if sy else (sx * r, 0, zz), m, 0))
    return q


def bongkah(x, y, z, r, bn, m, pipih=.8, kasar=.34):
    import bmesh; from mathutils import noise
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=5, radius=1); g = random.Random(bn); of = Vector((g.random() * 50, g.random() * 50, g.random() * 50))
    for v in bm.verts: n = noise.fractal(v.co * 1.3 + of, .9, 2.1, 5) + .35 * abs(noise.noise(v.co * 3.1 + of)); v.co *= 1 + kasar * n; v.co.z *= pipih
    o = A.dari_bm(bm, 'batu', m, True, letak=(x, y, z)); A.datar(o, 24); o.scale = (r, r, r); o.rotation_euler.z = g.uniform(0, 6); return o


def hijau_batu(n, r, z, bn, tinggi=1):
    g = random.Random(bn)
    for i in range(n): a = g.uniform(0, 2 * pi); q = r * math.sqrt(g.random()); H.semak(g.uniform(.5, 1.1), 220, .34, .15, daun('dgo', '#3a6a2b', '#6f9440'), benih=bn + i).location = (q * cos(a), q * sin(a) + 1, z * (1 - (q / r) ** 2) * tinggi)


@daftar
def goa():
    m = batu('#a3a59c'); q = [bongkah(-4.5, 2, 2, 5.4, 1, m, 1.1), bongkah(4.8, 2.4, 2, 5.2, 2, m, 1.2), bongkah(0, 4, 5, 6.4, 3, m, 1.0), bongkah(-7.5, -1, .6, 2.4, 4, m), bongkah(7.8, -.6, .5, 2.2, 5, m), bongkah(2.7, -3.2, .3, 1.0, 6, m), bongkah(-2.6, -3.4, .2, .8, 7, m)]; hij = hitam(); o = elips((2.9, 2.6, 3.3), (0, -1.4, 1.0), A.bahan('gelapgoa', '#0c0f0e', 1)); q.append(o)
    for i in range(7): q.append(A.bubut([(.22, 0), (.1, -.7), (0, -1.1 - .3 * (i % 3))], 7, m, letak=(-1.9 + .63 * i, -3.2, 4.0 - abs(i - 3) * .32)))
    hijau_batu(16, 7, 9, 30); H.pohon(7, 2.6, daun('dr', '#2f5f28', '#5d8a36'), batang(), 33, 2400, .36, .18, 8).location = (-6.5, 5, 3.6); H.pohon(6, 2.3, daun('dr2', '#3d6e2b', '#84a441'), batang(), 34, 2000, .36, .18, 7).location = (6.6, 5.4, 4); return 21


def airputih(): return A.bahan('airputih', '#f2fafc', .3, bercak=.35, warna2='#bfe0ea', serat=(6, 6, .5), skala=3, nyala=.12)
def airkolam(): return A.bahan('airkolam', '#4fa7a5', .08, bercak=.4, warna2='#2f7f86', skala=1.2, lapis=.6)
@daftar
def airterjun():
    m = batu('#7f8279'); q = [bongkah(-6, 3, 3, 5.0, 11, m, 1.5), bongkah(6, 3, 3, 5.0, 12, m, 1.5), bongkah(0, 6.6, 3.6, 5.6, 13, m, 1.35), bongkah(-3.6, -2.6, .2, 1.5, 14, m), bongkah(4.2, -2.2, .2, 1.7, 15, m), bongkah(1.0, -5.0, .1, 1.0, 16, m), bongkah(-6.6, -3.2, .3, 1.8, 17, m), bongkah(7.4, -2.8, .3, 1.7, 18, m)]
    q += [elips((7.2, 4.6, .3), (0, -2.0, 0), airkolam(), seg=40)] + [A.pipa([(x, 3.2 + .1 * k, 9.4), (x * 1.02, 1.5, 8.9), (x * 1.06, .7, 6), (x * 1.12, .4, 3), (x * 1.15, .1, .2)], r, airputih(), 8) for k, (x, r) in enumerate([(-1.0, .5), (0, .62), (1.05, .5), (-.5, .55), (.55, .55)])] + [elips((2.7, 1.3, .45), (0, -.2, .15), A.bahan('buih', '#ffffff', .8, nyala=.2)), elips((1.7, .8, .3), (.6, -1.5, .15), A.bahan('buih', '#ffffff', .8, nyala=.2))]
    hijau_batu(14, 8, 9, 50); H.pohon(8, 3, daun('dh', '#2b5526', '#557f34'), batang(), 53, 2800, .4, .2, 9).location = (-7.4, 5.5, 6); H.pohon(7, 2.8, daun('dr', '#2f5f28', '#5d8a36'), batang(), 54, 2600, .4, .2, 9).location = (7.6, 5.8, 6); return 21
@daftar
def riam():
    m = batu('#8b8f88'); q = [elips((9, 5.2, .25), (0, 0, 0), airkolam(), seg=48)] + [bongkah(x, y, .1, r, 60 + i, m, .7) for i, (x, y, r) in enumerate([(-6, 2.4, 1.7), (-3.4, 3.2, 1.2), (5.6, 2.2, 1.8), (2.4, 3.2, 1.1), (-1.0, .6, .9), (3.0, -.4, .8), (-4.4, -1.2, 1.0), (.8, -2.4, 1.0), (6.4, -1.8, 1.2), (-7, -1.6, 1.3)])] + [elips((1.5 * k, .28, .14), (x, y, .24), A.bahan('buih', '#ffffff', .8, nyala=.2), (0, 0, a)) for x, y, a, k in [(-2.2, .2, .2, 1), (1.6, .8, -.2, 1.1), (4.2, -1.2, .1, .8), (-5.6, .4, .1, .8), (-.4, -1.4, .15, 1.2), (2.4, -3.0, 0, .8)]]
    H.semak(1.0, 300, .32, .14, daun('dgo', '#3a6a2b', '#6f9440'), benih=71).location = (-8, 3, 0); H.semak(1.1, 300, .32, .14, daun('dgo', '#3a6a2b', '#6f9440'), benih=72).location = (8, 3, 0); return 22


@daftar
def pompa():
    b = A.bahan('besibiru', '#2b6cb0', .45, .2); k = A.bahan('besikuning', '#e6b022', .45, .1); h = hitam(); q = [A.kotak((8.4, 2.6, .4), (0, 0, .2), beton('#b8b5ac'), .03), balok((-1, -.8, .4), (.2, 0, 4.4), .16, b), balok((-1, .8, .4), (.2, 0, 4.4), .16, b), balok((1.6, -.8, .4), (.2, 0, 4.4), .16, b), balok((1.6, .8, .4), (.2, 0, 4.4), .16, b), A.kotak((6.4, .4, .55), (.2, 0, 4.7), k, .04, putar=(0, .16, 0)), A.bubut([(1.0, -.25), (1.0, .25)], 24, k, letak=(-3.2, 0, 5.0), putar=(pi / 2, 0, 0)), balok((-3.9, 0, 5.0), (-3.9, 0, .5), .05, krom()), A.tabung(.22, 1.4, (-3.9, 0, .3), A.bahan('sumur', '#c0392b', .5)), A.kotak((1.5, 1.3, 1.3), (2.9, 0, 1.0), b, .06), balok((3.2, -.5, 4.2), (2.9, -.9, 1.4), .1, k), balok((3.2, .5, 4.2), (2.9, .9, 1.4), .1, k), A.kotak((1.3, .4, 1.8), (2.7, -1.0, 1.7), h, .1), A.kotak((1.3, .4, 1.8), (2.7, 1.0, 1.7), h, .1)] + pagar_(-6, 6, -3.2, A.bahan('besi', '#33383d', .5, .4), 1.0, None, 40); return [26, 20]
@daftar
def gazebo(): m = kayu('#7a5636'); q = [A.tabung(2.6, .5, m=beton(), seg=8)] + [A.kotak((.2, .2, 2.6), (2.2 * cos(a), 2.2 * sin(a), 1.8), m, 0) for a in [pi / 8 + pi * i / 4 for i in range(8)]] + [A.bubut([(3.2, 0), (2.2, .75), (1.1, 1.5), (.02, 2.2)], 8, atapm(MERAH), letak=(0, 0, 3.0), putar=(0, 0, pi / 8)), A.tabung(1.9, .1, (0, 0, .95), m, 8)] + papan_nama(4.6, -1.5, 1.3, 2.6, 1.1, '#7a4a24'); return 28
@daftar
def panggung():
    q = [A.kotak((13, 7, 1.0), (0, 0, .5), kayu('#7a5636'), .03), A.kotak((13, .2, 4.6), (0, 3.4, 3.3), tembok('#b5342a'), .02), A.kotak((9, .08, 1.0), (0, 3.26, 4.2), tembok('#f3d26a'), 0), A.kotak((6, .08, .5), (0, 3.26, 3.0), tembok('#ffffff'), 0)] + [A.kotak((.3, .3, 6), (x, y, 3), kayu('#5a3c26'), 0) for x in (-6.4, 6.4) for y in (-3.3, 3.3)] + atap_pelana(13.4, 7.4, 6, 1.8, A.bahan('sirap', '#6f5138', .85, bercak=.5, ragam=.22), .5)
    for i in range(14): q.append(A.kotak((.5, .03, .55), (-6.2 + .95 * i, -3.6, 5.6), tembok(['#d2452f', '#f0b429', '#2f7d57', '#ffffff'][i % 4]), 0, putar=(0, pi / 4, 0)))
    return [23, -14]


@daftar
def pesawat():
    p = cat('pswt', '#f4f6f8'); b = cat('pswt', '#1f7f9a'); q = [A.bubut([(0, -9), (.5, -8.6), (1.05, -7), (1.25, -4), (1.25, 5), (.9, 7.6), (.3, 9.6), (0, 9.8)], 28, p, letak=(0, 0, 2.1), putar=(0, -pi / 2, 0)), A.kotak((2.6, 20, .22), (.6, 0, 3.4), p, .08), A.kotak((1.6, 6.4, .16), (-8.6, 0, 5.6), p, .06), A.kotak((2.2, .2, 3.4), (-8.6, 0, 4.1), b, .08, putar=(0, -.35, 0)), A.kotak((15, 2.54, .24), (-.6, 0, 1.75), b, .02), A.kotak((.7, 1.5, .5), (7.6, 0, 2.7), gelapk(), .1, 3, (0, .3, 0))]
    for t in (-1, 1): q += [A.bubut([(0, -1.6), (.5, -1.2), (.55, 1), (.2, 1.7), (0, 1.8)], 20, p, letak=(1.2, 3.6 * t, 3.0), putar=(0, pi / 2, 0)), A.kotak((.05, .22, 3.4), (3.05, 3.6 * t, 3.0), hitam(), .01), A.kotak((.05, 3.4, .22), (3.05, 3.6 * t, 3.0), hitam(), .01)] + [A.kotak((.42, .06, .42), (-5 + 1.2 * i, t * 1.2, 2.45), gelapk(), .04) for i in range(9)] + roda(.2, 1.6 * t, .45, .3)
    q += roda(6.4, 0, .35, .25); return [24, 24]
@daftar
def menara_():
    m, p = tembok('#d23a2c'), tembok('#f4f4f2'); q = [A.kotak((6, 6, .5), (0, 0, .25), beton(), .03)]; N_ = 9; f = lambda i: 2.4 - 2.0 * i / N_
    for i in range(N_):
        a, b, u, v = f(i), f(i + 1), .5 + 3.4 * i, .5 + 3.4 * (i + 1); w = m if i % 2 == 0 else p
        for A_, B_ in (((-1, -1), (1, -1)), ((1, -1), (1, 1)), ((1, 1), (-1, 1)), ((-1, 1), (-1, -1))): q += [balok((A_[0] * a, A_[1] * a, u), (A_[0] * b, A_[1] * b, v), .1, w), balok((A_[0] * a, A_[1] * a, u), (B_[0] * b, B_[1] * b, v), .06, w), balok((B_[0] * a, B_[1] * a, u), (A_[0] * b, A_[1] * b, v), .06, w)]
    q += [balok((0, 0, 31), (0, 0, 35), .08, m), A.bubut([(1.0, 0), (.9, .3), (0, .55)], 20, p, letak=(1.1, -.6, 22), putar=(pi / 2, 0, .5)), A.bubut([(.8, 0), (.7, .25), (0, .45)], 20, p, letak=(-1.0, -.6, 17), putar=(pi / 2, 0, -.5))]; return 20
@daftar
def bendungan():
    b = beton('#c9c6bb'); q = [A.kotak((26, 2.4, 3.2), (0, 0, 1.6), b, .05), A.kotak((27, 1.6, .4), (0, 0, 5.6), b, .03)] + [A.kotak((1.0, 3.4, 5.4), (-12 + 4 * i, 0, 2.7), b, .05) for i in range(7)] + [A.kotak((2.8, .3, 2.4), (-10 + 4 * i, -.6, 3.6), A.bahan('pintuair', '#2f6f9a', .5, .2), .03) for i in range(6)] + [A.kotak((2.7, .5, 3.2), (-10 + 4 * i, -1.4, 1.5), airputih(), .1, putar=(-.25, 0, 0)) for i in range(6)] + [elips((13.6, 3.0, .28), (0, -3.4, 0), airkolam(), seg=40)] + [elips((1.3, .7, .3), (-10 + 4 * i, -2.0, .1), A.bahan('buih', '#ffffff', .8, nyala=.2)) for i in range(6)] + pagar_e2(-13, 13, -.6, 5.8); return [22, 14]


# ---------- benda kecil ----------
@daftar
def tiang(): m = A.bahan('betontiang', '#c3c0b8', .85); q = [A.bubut([(.17, 0), (.11, 9)], 10, m), A.kotak((2.0, .12, .12), (0, 0, 8.4), m, 0)] + [A.tabung(.05, .22, (x, 0, 8.45), tembok('#8a4a34')) for x in (-.9, 0, .9)]; return 26
@daftar
def lampujalan(): m = A.bahan('tianglampu', '#6d7880', .5, .5); q = [A.pipa([(0, 0, 0), (0, 0, 6), (.25, 0, 6.8), (1.4, 0, 7.1)], .07, m), A.kotak((.8, .26, .1), (1.6, 0, 7.08), lampuk(), .03), A.kotak((.4, .4, .5), (0, 0, .25), beton(), .02)]; return 26
@daftar
def bendera_(): bendera(0, 0, 7); return 30
@daftar
def papandesa(): q = papan_nama(0, 0, 1.75, 2.8, 1.15, '#1f7a4f') + [A.kotak((3.0, .5, .08), (0, 0, 2.42), atapm(MERAH), .01)]; return 32
@daftar
def gerobak():
    q = [A.kotak((1.7, .9, .8), (0, 0, .95), tembok('#2f8f7a'), .02), A.kotak((1.7, .06, .3), (0, -.47, 1.0), tembok('#f3d26a'), 0)] + [A.kotak((.05, .05, 1.0), (x, y, 1.8), kayu(), 0) for x in (-.8, .8) for y in (-.4, .4)] + [A.kotak((2.1, 1.4, .06), (0, 0, 2.32), tembok('#d2452f'), .01, putar=(.08, 0, 0)), A.kotak((1.6, .8, .5), (0, .05, 1.6), A.kaca(), 0)] + roda(-.6, -.46, .32, .06) + roda(.6, -.46, .32, .06) + barang_tumpuk(0, 0, 1.36, 1.4, .6, 5); return [36, 20]
@daftar
def jukung():
    import bmesh
    bm = bmesh.new(); L_ = []; N_ = 12
    for i in range(N_ + 1): t = i / N_ * 2 - 1; w = .48 * (1 - abs(t) ** 2.6); z = .18 + .5 * abs(t) ** 3; L_.append([bm.verts.new((t * 3, -w, z + .32)), bm.verts.new((t * 3, 0, z - .12)), bm.verts.new((t * 3, w, z + .32))])
    for i in range(N_):
        for k in range(2): bm.faces.new((L_[i][k], L_[i + 1][k], L_[i + 1][k + 1], L_[i][k + 1]))
    bmesh.ops.solidify(bm, geom=bm.faces[:], thickness=.06); A.dari_bm(bm, 'jukung', kayu('#7a5636'), True); [A.kotak((.2, .8, .05), (x, 0, .48), kayu('#9a7448'), 0) for x in (-1.2, .4)]; balok((-1, -.7, .5), (1.4, -1.1, .55), .03, kayu('#9a7448')); return [32, 18]


def hewan(b, k, w, p=1.5, t=1.0, tanduk=None, ekor=True, leher=.35):
    m = A.bahan('bulu' + w, w, .85, bercak=.3); h = A.bahan('kuku', '#2a2320', .8); q = [elips((p * .42, p * .2, p * .22), (0, 0, t * .78), m), elips((p * .16, p * .1, p * .11), (p * .56, 0, t * .9 + leher), m, (0, .5, 0)), balok((p * .32, 0, t * .85), (p * .5, 0, t * .88 + leher), p * .075, m), elips((p * .07, p * .07, p * .06), (p * .68, 0, t * .82 + leher), h)]
    for x in (-.28, .28):
        for y in (-.1, .1): q.append(balok((p * x, p * y, t * .7), (p * x * 1.05, p * y, .03), p * .042, m))
    for y in (-1, 1): q.append(elips((p * .02, p * .06, p * .035), (p * .5, y * p * .13, t * 1.0 + leher), m))
    if tanduk:
        for y in (-1, 1): q += [balok((p * .5, y * p * .05, t * 1.02 + leher), (p * .44, y * p * .14, t * 1.02 + leher + tanduk), p * .018, h), balok((p * .46, y * p * .11, t * 1.02 + leher + tanduk * .6), (p * .56, y * p * .15, t * 1.02 + leher + tanduk * .9), p * .014, h)]
    if ekor: q.append(balok((-p * .4, 0, t * .9), (-p * .5, 0, t * .5), p * .02, m))
    return q
@daftar
def sapi(): hewan(0, 0, '#8a5a34', 2.1, 1.25, .16, leher=.1); return [36, -24]
@daftar
def kambing(): hewan(0, 0, '#e8e2d4', 1.2, .72, .12, leher=.18); return [44, 200]
@daftar
def rusa(): hewan(0, 0, '#a86f3e', 1.4, .95, .5, leher=.32); return [40, -30]
@daftar
def ayam(): m = A.bahan('buluayam', '#a8431f', .7); q = [elips((.2, .13, .15), (0, 0, .3), m, (0, -.3, 0)), elips((.07, .06, .08), (.17, 0, .5), m), elips((.06, .015, .05), (.17, 0, .59), A.bahan('jengger', '#d8261c', .5)), A.bubut([(.02, 0), (0, .07)], 6, A.bahan('paruh', '#f0a51e', .35), letak=(.23, 0, .5), putar=(0, pi / 2, 0)), elips((.13, .03, .16), (-.2, 0, .44), hitam(), (0, -.7, 0))] + [balok((0, y, .2), (.01, y, 0), .012, A.bahan('paruh', '#f0a51e', .35)) for y in (-.05, .05)]; return [60, -20]
@daftar
def boks(): q = [A.kotak((.6, .6, .5), (0, 0, .25), A.bahan('kardus', '#c39a63', .85, bercak=.2), .01), A.kotak((.62, .12, .51), (0, 0, .25), A.bahan('lakban', '#e2c68c', .4), 0)]; return [60, 25]
@daftar
def warungku():
    m = papanw('#b98a5a'); q = gedung(7.6, 6, 3.1, m, z=.25) + atap_pelana(7.6, 6, 3.3, 1.9, seng('#c9502f'), .7, dinding=m) + tokob(.8, 5.6, -3.05, .25, 3.1, 4, False) + [A.kotak((7.4, 2.2, .06), (0, -4.0, 2.75), seng('#c9502f'), 0, putar=(.26, 0, 0))] + [A.kotak((.13, .13, 2.5), (x, -4.9, 1.25), kayu('#6d4a30'), 0) for x in (-3.5, 3.5)]
    pp = A.bidang(2.5, 1.86, (0, -4.2, 4.35), A.bahan('lab-papan', gambar=A.SINI + '/label/papan.png', kasar=.5)); q += [pp, A.kotak((2.66, .1, 2.0), (0, -4.12, 4.35), kayu('#5a3c26'), .02)] + [A.kotak((.8, .7, .95), (-3.0, -3.6, .7), tembok('#f4f6f8'), .05), A.kotak((.82, .02, .4), (-3.0, -3.96, .75), tembok('#2f8fd0'), 0), A.kotak((1.7, .45, .07), (2.6, -5.6, .5), kayu('#7a6148'), 0), A.kotak((.08, .4, .5), (2.0, -5.6, .25), kayu('#7a6148'), 0), A.kotak((.08, .4, .5), (3.2, -5.6, .25), kayu('#7a6148'), 0)]
    for i in range(3): q.append(A.bubut([(.2, 0), (.22, .1), (.22, .42), (.12, .55), (.1, .66), (0, .66)], 14, A.bahan('tabunghijau', '#5fae3a', .4), letak=(3.2 + .42 * (i % 2), -3.5 - .3 * i, .05)))
    for i in range(9): q.append(A.kotak((.36, .02, .3), (-3.2 + .8 * i, -5.0, 2.45), tembok(['#d2452f', '#f0b429', '#2f7d57'][i % 3]), 0, putar=(0, pi / 4, 0)))
    q += bendera(4.8, -4.4, 5.5) + pot(-4.4, -4.4, .45, 21) + pot(-3.6, -5.0, .4, 22); return [28, -16, 0, 16]
LANDMARK = ['warungku', 'obor', 'masjidagung', 'tugu1des', 'masjidpusaka', 'nuruliman', 'balaiadat', 'rumahbanjar', 'gapura', 'gapurabesar', 'tugu', 'tuguburung', 'kubahnafis', 'cungkup', 'goa', 'airterjun', 'riam', 'pompa', 'gazebo', 'panggung', 'pesawat', 'menara', 'bendungan']
KECIL = ['tiang', 'lampujalan', 'bendera', 'papandesa', 'gerobak', 'jukung', 'sapi', 'kambing', 'rusa', 'ayam', 'boks']


@daftar
def sutt():
    m = A.bahan('bajasutt', '#aeb6bb', .45, .5); q = [A.kotak((1, 1, .5), (sx * 2.4, sy * 2.4, .25), beton(), .02) for sx in (-1, 1) for sy in (-1, 1)]; f = lambda z: 2.4 * (1 - z / 30) + .5 * z / 30; T = [0, 5, 9.5, 13.5, 17, 20, 23, 26, 29]
    for i in range(8):
        a, b, u, v = f(T[i]), f(T[i + 1]), T[i], T[i + 1]
        for A_, B_ in (((-1, -1), (1, -1)), ((1, -1), (1, 1)), ((1, 1), (-1, 1)), ((-1, 1), (-1, -1))): q += [balok((A_[0] * a, A_[1] * a, u), (A_[0] * b, A_[1] * b, v), .1, m), balok((A_[0] * a, A_[1] * a, u), (B_[0] * b, B_[1] * b, v), .055, m), balok((B_[0] * a, B_[1] * a, u), (A_[0] * b, A_[1] * b, v), .055, m)]
    for z, l in ((20, 5.2), (23.4, 4.4), (26.8, 3.8)):
        for t in (-1, 1): q += [balok((0, 0, z + .7), (t * l, 0, z), .08, m), balok((0, 0, z), (t * l, 0, z), .08, m), A.tabung(.09, 1.3, (t * l, 0, z - 1.3), tembok('#7a4a34'))]
    return 20
@daftar
def tangki(): m = tembok('#e9ebe8'); q = [A.tabung(6, 7, m=m, seg=48, serong=.1), A.bubut([(6.1, 0), (3, .7), (0, .95)], 48, tembok('#d9dcd8'), letak=(0, 0, 7)), A.tabung(6.03, .9, (0, 0, 4.6), tembok('#2f8f7a'), 48)] + [balok((6.0 * cos(a) , 6.0 * sin(a), 1.0 + i * .62), (6.9 * cos(a), 6.9 * sin(a), 1.0 + i * .62), .05, krom()) for i, a in enumerate([-2.2 + i * .11 for i in range(10)])] + [A.pipa([(5.5 * cos(2 * pi * i / 32), 5.5 * sin(2 * pi * i / 32), 8.0) for i in range(33)], .05, krom())]; return 20
@daftar
def lampumerah(): h = hitam(); q = [A.tabung(.08, 4.6, m=h), balok((0, 0, 4.5), (2.4, 0, 4.7), .06, h)] + [A.kotak((.42, .3, 1.15), (x, -.05, z), h, .04) for x, z in ((0, 3.4), (2.4, 4.3))] + [elips((.13, .06, .13), (x, -.22, z + .35 - .35 * i), A.bahan('lmp' + w, w, .4, nyala=n)) for x, z in ((0, 3.4), (2.4, 4.3)) for i, (w, n) in enumerate([('#ff2a1c', 2.5), ('#6b5a1a', .1), ('#1f5a34', .1)])]; return 30
TAMBAHAN = ['sutt', 'tangki', 'lampumerah']
if os.path.exists(os.path.join(A.SINI, 'duniaseni4.py')): exec(open(os.path.join(A.SINI, 'duniaseni4.py')).read())
