# ---------- kota: kuliner, olahraga, kantor, toko, dan layanan lain ----------
def lblt(n): return A.bahan('lblt' + n, '#ffffff', .5, gambar=os.path.join(A.SINI, 'label', n + '.png'))
def papanl(l, t, x, y, z, n, w='#ffffff'): return [A.kotak((l + .18, .16, t + .18), (x, y, z), tembok(w), .04), A.bidang(l, t, (x, y - .095, z), lblt(n))]
def dalam_(l, t, x, y, z): return [A.kotak((l, .06, t), (x, y, z), A.bahan('dalam', '#2a2622', .9), 0)]
def kacamuka(l, t, x, y, z, n=4, m='#f4f5f6', k='#a8d4e0'): return [A.kotak((l, .08, t), (x, y, z), bukaan(k), .01)] + [A.kotak((.09, .14, t + .05), (x - l / 2 + l * i / n, y - .02, z), tembok(m), 0) for i in range(n + 1)] + [A.kotak((l + .1, .14, .09), (x, y - .02, zz), tembok(m), 0) for zz in (z - t / 2, z + t / 2)]
def trotoar(l, d, x, y, w='#c9c4b8'): return [A.kotak((l, d, .14), (x, y, .07), A.bahan('trtr' + w, w, .8, bercak=.2, skala=5), .02)]
def awning(l, d, x, y, z, w1, w2, n=None):
    n = n or max(4, int(l / .55)); return [A.kotak((l / n + .004, d, .05), (x - l / 2 + l * (i + .5) / n, y - d / 2 * .96, z - d * .16), A.bahan('awn' + (w1 if i % 2 else w2), w1 if i % 2 else w2, .65), 0, putar=(.33, 0, 0)) for i in range(n)]
def mejak(x, y, w='#d8432f', n=4, r=.42, t=.74):
    q = [A.tabung(r, .04, (x, y, t), A.bahan('mj' + w, w, .45)), A.tabung(.035, t, (x, y, 0), krom()), A.tabung(.24, .03, (x, y, 0), hitam())]
    for i in range(n): a = 2 * pi * i / n + .5; u, v = x + cos(a) * .82, y + sin(a) * .82; q += [A.kotak((.34, .34, .05), (u, v, .45), A.bahan('krs' + w, w, .5), .03, putar=(0, 0, a)), A.kotak((.05, .32, .38), (u + cos(a) * .16, v + sin(a) * .16, .68), A.bahan('krs' + w, w, .5), .02, putar=(0, 0, a))] + [A.tabung(.02, .45, (u + sx * .13, v + sy * .13, 0), krom(), 6) for sx in (-1, 1) for sy in (-1, 1)]
    return q
def payungm(x, y, w, w2, r=1.25, z=2.3): return [A.tabung(.03, z, (x, y, 0), kayu('#7a5a38')), A.bubut([(r, z - .42), (r * .52, z - .08), (.02, z + .1)], 8, A.bahan('pym' + w, w, .7), letak=(x, y, 0), tutup=False), A.bubut([(r * .5, z - .1), (.03, z + .12)], 8, A.bahan('pym' + w2, w2, .7), letak=(x, y, .012), tutup=False)]
def lampugantung(x0, x1, y, z, n=7): return [A.pipa([(x0 + (x1 - x0) * i / 12, y, z - .38 * sin(pi * i / 12)) for i in range(13)], .012, hitam(), 4)] + [elips((.075, .075, .09), (x0 + (x1 - x0) * (i + .5) / n, y, z - .38 * sin(pi * (i + .5) / n) - .08), A.bahan('lblt-bola', '#ffdf9a', .3, nyala=.9), seg=10) for i in range(n)]
def atapdatar(w, d, x, y, z, lis, bn=1, t=.55):
    """atap beton datar: tembok pinggir berwarna, lantai abu-abu, AC, tandon"""
    m = tembok(lis); g_ = random.Random(bn); l = A.bahan('dakbeton', '#b4b0a6', .92, bercak=.35, warna2='#8d8a80', skala=2.2); q = [A.kotak((w - .3, d - .3, .12), (x, y, z + .06), l, 0)] + [A.kotak((w, .2, t), (x, y + sd * (d / 2 - .1), z + t / 2), m, .02) for sd in (-1, 1)] + [A.kotak((.2, d - .4, t), (x + sd * (w / 2 - .1), y, z + t / 2), m, .02) for sd in (-1, 1)]
    for i in range(2 if w > 9 else 1): u, v = x - w * .28 + i * 1.6, y + d * .22; q += [A.kotak((1.0, .5, .75), (u, v, z + .5), tembok('#eef0ee'), .04), A.tabung(.26, .03, (u - .1, v - .25, z + .5), hitam(), 18, putar=(pi / 2, 0, 0))]
    u, v = x + w * .28, y + d * .2; q += [A.kotak((1.3, 1.3, .3), (u, v, z + .27), beton(), .02), A.bubut([(.5, 0), (.52, .3), (.5, .6), (.52, .9), (.44, 1.1), (.16, 1.2), (0, 1.22)], 20, A.bahan('trndak', g_.choice(['#e07a2a', '#2f73b8']), .45), letak=(u, v, z + .42))]
    q += [A.kotak((.06, d * .7, .02), (x - .4 + 1.4 * i, y, z + .13), A.bahan('sambungan', '#8d8a80', .9), 0) for i in range(int(w / 3))]; return q


@daftar
def rumahmakan():
    m = tembok('#f3e2bd'); q = gedung(12, 7, 3.4, m, 0, 1.6, .2) + atap_pelana(12, 7, 3.6, 1.6, atapm('#a8442c'), .5, y=1.6, dinding=m) + dalam_(10.8, 2.5, 0, -1.93, 1.5) + [A.kotak((.2, .2, 2.7), (x, -1.96, 1.5), kayu('#7a4a2c'), .01) for x in (-5.5, -1.9, 1.9, 5.5)]
    q += trotoar(12.6, 4.0, 0, -3.8) + [A.kotak((.12, .12, 2.7), (x, -5.4, 1.35), kayu('#7a4a2c'), .01) for x in (-5.9, 0, 5.9)] + [A.kotak((12.6, 3.9, .07), (0, -3.7, 2.86), seng('#3f8f6f'), .01, putar=(.11, 0, 0))] + papanl(8.4, 1.9, 0, -2.1, 4.35, 'rm') + papanl(6.6, 1.14, 0, -5.55, 2.35, 'rm-menu')
    q += [A.kotak((3.0, .7, .95), (-3.6, -2.35, .62), tembok('#ffffff'), .02), A.kotak((2.9, .5, .7), (-3.6, -2.3, 1.45), bukaan('#cfe6ea'), .02)] + barang_tumpuk(-3.6, -2.35, 1.16, 2.6, .36, 4) + barang_tumpuk(-3.6, -2.35, 1.5, 2.6, .36, 6)
    q += mejak(.2, -3.8, '#d8432f') + mejak(3.1, -3.7, '#d8432f') + mejak(5.0, -4.2, '#d8432f', 3) + pot(-6.6, -4.9, .45, 3) + pot(6.7, -5.1, .45, 5); return [20, -18, 18]
@daftar
def kafe():
    m = A.bahan('ktr', '#2b2d30', .7, bercak=.15); q = gedung(9.4, 6.4, 3.5, m, 0, 1.6, .2) + atapdatar(9.7, 6.7, 0, 1.6, 3.7, '#8a5a34', 2) + kacamuka(6.4, 2.5, -1.2, -1.65, 1.55, 5, '#1a1a1a', '#f0c987') + pintu(3.2, -1.63, .2, 1.1, 2.3, '#8a5a34')
    q += [A.kotak((9.6, 4.4, .16), (0, -3.9, .08), kayu('#a9764a'), .01)] + [A.kotak((9.6, .03, .165), (0, -1.9 - .42 * i, .085), hitam(), 0) for i in range(10)] + papanl(4.2, 1.28, -.9, -1.85, 3.5, 'kopi', '#1d1a18') + [A.bidang(.85, 1.0, (3.4, -3.5, .72), lblt('kopi-menu'), (-.16, 0, 0)), A.kotak((.92, .06, 1.1), (3.4, -3.44, .7), kayu(), .02, putar=(-.16, 0, 0))]
    q += mejak(-3.1, -3.9, '#a9764a', 3) + mejak(-.2, -4.3, '#a9764a', 3) + payungm(-3.1, -3.9, '#e9dfc8', '#c98a4a') + payungm(-.2, -4.3, '#e9dfc8', '#c98a4a') + lampugantung(-4.7, 4.7, -5.6, 3.1, 9) + [A.tabung(.05, 3.2, (x, -5.6, 0), hitam()) for x in (-4.7, 4.7)] + pot(4.4, -2.6, .5, 7) + pot(-4.5, -2.4, .5, 8) + pot(4.4, -5.0, .4, 9); return [20, -18, 18]
@daftar
def cepatsaji():
    m = tembok('#fbfbfa'); mr = tembok('#d9271c'); q = gedung(12, 8, 4.0, m, 0, 1.4, .2) + atapdatar(12.3, 8.3, 0, 1.4, 4.2, '#d9271c', 3, .9) + [A.kotak((12.34, 8.34, .18), (0, 1.4, 4.1), tembok('#ffd34d'), .01)] + kacamuka(7.6, 2.7, -1.6, -2.65, 1.75, 5) + kacamuka(2.0, 2.7, 4.2, -2.65, 1.75, 2) + papanl(6.6, 1.78, -.8, -2.9, 4.75, 'crispy', '#ffffff')
    q += [A.kotak((3.0, 1.9, .18), (4.2, -3.5, 3.35), mr, .03)] + trotoar(12.8, 3.6, 0, -4.3) + mejak(-4.1, -4.3, '#ffc52e', 3) + mejak(-1.2, -4.4, '#ffc52e', 3) + payungm(-4.1, -4.3, '#d9271c', '#ffffff') + payungm(-1.2, -4.4, '#d9271c', '#ffffff') + [A.kotak((.5, .3, 6.6), (6.9, -4.4, 3.3), mr, .05)] + papanl(2.2, .6, 6.9, -4.6, 6.0, 'crispy') + pot(5.4, -5.4, .4, 2); e = wadah(buatmotor('#d9271c', kotakb='#ffffff')); e.location = (2.0, -5.0, .1); e.rotation_euler.z = -1.2; return [20, -18, 18]
@daftar
def warungtenda():
    q = [A.kotak((7.0, 5.0, .05), (0, 0, .03), A.bahan('tikar', '#b9ab8e', .95, bercak=.25), 0)] + [A.kotak((.07, .07, 2.7 if y > 0 else 2.4), (x, y, 1.25), krom(), 0) for x in (-3.3, 0, 3.3) for y in (-2.3, 2.3)]
    t = A.bahan('trpl', '#2d6fb0', .55, bercak=.15); q += [gambarkan(kt(-3.6, 3.6, 2.6), 2.5, 2.62, t, .02), gambarkan(kt(-3.6, 3.6, 2.6), 2.6, 3.3, t, .02, kt(-3.4, 3.4, .06)), A.kotak((7.0, .04, 2.1), (0, 2.3, 1.25), tembok('#e8dfc8'), 0), A.bidang(6.7, 1.47, (0, -2.62, 1.98), lblt('tenda')), A.kotak((6.76, .03, 1.5), (0, -2.59, 1.98), tembok('#ffffff'), 0)]
    q += [A.kotak((2.6, .9, .9), (-1.9, -1.2, .45), tembok('#f5f5f0'), .02), A.kotak((2.4, .5, .55), (-1.9, -1.15, 1.2), bukaan('#cfe6ea'), .02)] + barang_tumpuk(-1.9, -1.2, .95, 2.2, .4, 3) + [A.kotak((3.0, .7, .05), (1.7, -.3, .72), tembok('#d8432f'), .01)] + [A.kotak((3.0, .3, .05), (1.7, -.3 + s_ * .75, .44), kayu('#9a7448'), .01) for s_ in (-1, 1)] + [A.tabung(.03, .7, (1.7 + a * 1.3, -.3, 0), hitam()) for a in (-1, 1)]
    q += [elips((.13, .13, .16), (x, -.6, 2.2), A.bahan('lblt-bola', '#ffdf9a', .3, nyala=.9)) for x in (-1.8, 1.8)] + [A.tabung(.3, .34, (-3.0, .8, .9), krom()), A.kotak((.7, .7, .9), (-3.0, .8, .45), baja(), .02)]; return [22, -18, 18]
@daftar
def angkringan():
    k = kayu('#7a4a2c'); q = [A.kotak((3.0, 1.2, .12), (0, 0, .95), k, .01), A.kotak((2.9, 1.0, .7), (0, 0, .55), kayu('#8c5a36'), .01), A.kotak((3.8, 2.4, .08), (0, 0, 2.45), k, .02, putar=(.06, 0, 0))] + [A.kotak((.08, .08, 1.55), (x, y, 1.7), k, 0) for x in (-1.4, 1.4) for y in (-.5, .5)] + [A.kotak((3.8, .03, .34), (0, -1.22, 2.26), A.bahan('trpa', '#e08a2a', .6), 0)] + barang_tumpuk(0, 0, 1.0, 2.6, .8, 11) + barang_tumpuk(0, .2, 1.1, 2.0, .5, 12)
    q += papanl(2.6, .58, 0, -1.3, 2.75, 'angkringan', '#3a2415') + [A.tabung(.34, .12, (x, -.62, .34), hitam(), putar=(pi / 2, 0, 0)) for x in (-1.0, 1.0)] + [A.bubut([(.05, 0), (.17, .04), (.2, .16), (.12, .26), (.06, .3)], 16, krom(), letak=(-1.0, 0, 1.02))]
    for x, y, w in ((-2.7, -2.5, '#b5402c'), (.4, -3.1, '#2f6fb4'), (3.1, -2.2, '#2f7d57')): q += [A.kotak((2.0, 1.5, .03), (x, y, .02), A.bahan('tkr' + w, w, .95, bercak=.3), 0), A.kotak((.9, .6, .05), (x, y, .3), kayu('#a9764a'), .01)] + [A.kotak((.05, .05, .28), (x + a * .4, y + b * .25, .15), kayu('#a9764a'), 0) for a in (-1, 1) for b in (-1, 1)] + barang_tumpuk(x, y, .33, .7, .3, int(x * 9) + 40)
    q += lampugantung(-3.4, 3.6, -3.9, 2.7, 9) + [A.tabung(.04, 2.8, (x, -3.9, 0), kayu()) for x in (-3.4, 3.6)] + [elips((.12, .12, .16), (0, -.6, 2.2), A.bahan('lblt-bola', '#ffdf9a', .3, nyala=.9))]; return [24, -18, 18]
@daftar
def tokokue():
    m = tembok('#f7e3cf'); q = gedung(7.6, 6, 3.4, m, 0, 1.2, .2) + atapdatar(7.9, 6.3, 0, 1.2, 3.6, '#b4672c', 4) + kacamuka(4.4, 2.0, -1.2, -1.85, 1.65, 3, '#8c4516', '#ffe3b4') + pintu(2.4, -1.83, .2, 1.1, 2.3, '#8c4516') + awning(7.8, 1.5, 0, -1.8, 3.15, '#ffffff', '#d9763f') + papanl(5.0, 1.2, 0, -2.0, 4.3, 'roti', '#b4672c') + trotoar(8, 2.6, 0, -3.1) + pot(-3.6, -3.2, .45, 4) + pot(3.7, -3.2, .45, 6) + mejak(-1.4, -3.6, '#8c4516', 2); return [22, -18, 18]
@daftar
def minimarket():
    m = tembok('#f8f9fa'); q = gedung(12, 9, 4.0, m, 0, 1.6, .2) + [A.kotak((12.3, 9.3, .25), (0, 1.6, 4.2), tembok('#1f73c4'), .02)] + atapdatar(12.3, 9.3, 0, 1.6, 4.3, '#e5322d', 5, .6) + kacamuka(9.6, 2.7, 0, -2.95, 1.7, 6, '#1f73c4', '#ffeec6') + papanl(8.4, 1.54, 0, -3.15, 4.15, 'mini') + trotoar(12.8, 3.2, 0, -4.6)
    q += [A.kotak((1.0, .7, 1.5), (-5.0, -3.7, .85), tembok('#e5322d'), .04), A.kotak((.8, .05, 1.0), (-5.0, -4.07, .95), bukaan('#cfe6ea'), .01), A.kotak((1.1, .7, 1.1), (5.0, -3.8, .6), tembok('#ffd34d'), .05)] + [A.kotak((.9, .05, .5), (5.0, -4.17, .7), tembok('#1f4f96'), .01)]
    e = wadah(buatmotor('#26282c')); e.location = (-1.6, -5.6, 0); e.rotation_euler.z = 1.2; e = wadah(buatmotor('#c62a24')); e.location = (.4, -5.6, 0); e.rotation_euler.z = 1.25; return [20, -18, 18]
def ruko_(w, atas, papan, lis, isi):
    m = tembok(w); q = gedung(8.8, 8, 6.9, m, 0, 1.4, .2) + atapdatar(9.0, 8.2, 0, 1.4, 7.1, lis, len(papan)) + [A.kotak((9.0, .4, .3), (0, -2.7, 3.75), tembok(lis), .02)] + jendela(-2.2, -2.62, 5.4, 2.6, 1.5, daunj=3) + jendela(2.2, -2.62, 5.4, 2.6, 1.5, daunj=3) + dalam_(7.6, 2.5, 0, -2.63, 1.5) + kacamuka(7.6, 2.5, 0, -2.66, 1.5, 4, lis, '#ffe9bd') + papanl(6.6, 1.45, 0, -2.95, 4.0, papan) + trotoar(9.2, 2.6, 0, -4.0) + isi; return [20, -18, 18]
@daftar
def tokohp(): return ruko_('#e9eef4', 1, 'elektronik', '#0e4d92', [A.kotak((1.4, .5, 1.0), (x, -3.6, .6), bukaan('#d8eef5'), .02) for x in (-2.6, 2.6)] + barang_tumpuk(-2.6, -3.6, .3, 1.1, .3, 5))
@daftar
def tokobaju():
    I = []
    for i, w in enumerate(('#e0457b', '#f0b429', '#3a8f8a', '#7a4a9a', '#d2452f', '#2f6fb4', '#f4efe2', '#6aa33a')): I += [A.kotak((.36, .07, .72), (-3.3 + .43 * i, -3.7, 1.15), A.bahan('bj' + w, w, .85, bercak=.3, skala=9), .04)]
    I += [A.pipa([(-3.6, -3.7, 0), (-3.6, -3.7, 1.6), (.1, -3.7, 1.6), (.1, -3.7, 0)], .025, krom())]
    for x, w in ((1.6, '#c23b6b'), (2.9, '#2f7d8f')): I += [elips((.19, .13, .34), (x, -3.6, 1.25), A.bahan('bj' + w, w, .85, bercak=.3, skala=9)), A.bubut([(.34, 0), (.24, .5), (.15, .9)], 16, A.bahan('bj' + w, w, .85), letak=(x, -3.6, .12)), elips((.09, .1, .12), (x, -3.6, 1.72), tembok('#e8d2b4'))]
    return ruko_('#f6e8ee', 1, 'busana', '#8d2f63', I)
@daftar
def bank():
    m = tembok('#eef2f5'); k = bukaan('#6fa9c9'); q = gedung(13, 9, 7.4, m, 0, 1.6, .25) + atapdatar(13.4, 9.4, 0, 1.6, 7.65, '#0d3f78', 6, .6) + [A.kotak((9.4, .1, 3.0), (1.0, -2.95, 5.5), k, .01)] + [A.kotak((.1, .16, 3.0), (-3.7 + 1.57 * i, -2.98, 5.5), m, 0) for i in range(7)] + kacamuka(7.4, 2.9, 1.0, -2.95, 1.75, 5, '#0d3f78') + papanl(5.4, 1.55, 1.0, -3.2, 3.95, 'bank', '#0d3f78')
    q += gedung(2.6, 1.8, 2.6, tembok('#0d3f78'), -5.0, -3.8, .15) + [A.kotak((1.7, .08, 1.9), (-5.0, -4.72, 1.2), bukaan('#cfe6ea'), .01)] + papanl(1.7, .8, -5.0, -4.78, 2.75, 'atm', '#0d3f78') + trotoar(13.6, 3.0, 0, -4.4) + [A.kotak((3.2, 2.2, .2), (1.0, -4.0, 3.05), tembok('#0d3f78'), .02)] + pot(4.8, -4.2, .45, 2) + pot(6.0, -4.2, .45, 3) + bendera(6.4, -5.6, 6.6); return [20, -18, 18]
def hotel_(w, d, lt, warna, lis, papan):
    m = tembok(warna); q = [];
    for i in range(lt): q += gedung(w, d, 3.1, m, 0, 0, .25 + 3.2 * i, i == 0) + [A.kotak((w + .24, d + .24, .2), (0, 0, .25 + 3.2 * (i + 1) - .06), tembok(lis), .01)]
    n = int(w / 2.6); y = -d / 2
    for i in range(1, lt):
        for j in range(n): x = -w / 2 + w * (j + .5) / n; q += jendela(x, y - .02, 1.95 + 3.2 * i, 1.5, 1.5, daunj=2) + ([A.kotak((1.9, .5, .08), (x, y - .3, .95 + 3.2 * i), tembok(lis), .01)] if i % 2 else [])
    z = .25 + 3.2 * lt; q += atapdatar(w + .1, d + .1, 0, 0, z, lis, lt, .7) + [A.kotak((3, 3, 1.8), (w * .02, d * .24, z + 1.0), m, .03), A.kotak((3.3, 3.3, .14), (w * .02, d * .24, z + 1.95), tembok(lis), .02)] + kacamuka(w * .62, 2.5, 0, y - .04, 1.6, 6, lis, '#ffe3b4') + [A.kotak((5.6, 3.4, .25), (0, y - 1.7, 3.05), tembok(lis), .03)] + [A.tabung(.14, 2.9, (x, y - 3.1, 0), tembok('#ffffff')) for x in (-2.5, 2.5)] + trotoar(w + 1, 3.8, 0, y - 1.9)
    return q + papan(z, y)
@daftar
def hotelbesar(): hotel_(20, 10, 6, '#ece6da', '#8a5a34', lambda z, y: papanl(7.0, 2.0, 0, y - .1, z + 1.5, 'hotel', '#20262e') + papanl(3.8, 1.1, 0, y - 3.45, 3.55, 'hotel', '#20262e') + pot(-6, y - 3.1, .6, 1) + pot(6, y - 3.1, .6, 2)); e = wadah(mobil('#eceef0')); e.location = (7.0, -7.4, 0); return [18, -18, 18]
@daftar
def hotelsedang(): hotel_(14, 9, 4, '#f3efe2', '#1f6f6b', lambda z, y: papanl(5.2, 1.5, 0, y - .1, z + 1.1, 'hotel', '#20262e') + pot(-5, y - 3.0, .5, 1) + pot(5, y - 3.0, .5, 2)); return [19, -18, 18]
@daftar
def penginapan():
    m = tembok('#f2e7d2'); q = gedung(12, 7, 3.1, m, 0, 1, .25) + gedung(12, 7, 3.0, m, 0, 1, 3.45, False) + atap_limas(12, 7, 6.6, 1.9, atapm('#8f3d2a'), .7, y=1) + [A.kotak((12.4, 1.6, .16), (0, -3.2, 3.4), tembok('#1f6f6b'), .02)] + [A.kotak((.12, .12, 3.2), (x, -3.85, 1.7), tembok('#ffffff'), .01) for x in (-6, -2, 2, 6)] + [A.kotak((12.2, .05, .06), (0, -3.9, 4.4), tembok('#1f6f6b'), 0)] + [A.kotak((.05, .05, .95), (-6 + .6 * i, -3.9, 3.95), tembok('#1f6f6b'), 0) for i in range(21)]
    for i in range(4): x = -4.5 + 3 * i; q += pintu(x - .6, -2.53, 3.45, .9, 2.0, '#7a4a2c') + jendela(x + .65, -2.53, 5.0, .9, 1.0) + (pintu(x - .6, -2.53, .25, .9, 2.0, '#7a4a2c') + jendela(x + .65, -2.53, 1.8, .9, 1.0) if i not in (1, 2) else [])
    q += kacamuka(4.4, 2.3, 0, -2.55, 1.5, 3, '#1f6f6b', '#ffe3b4') + papanl(5.6, 1.07, 0, -4.05, 3.0, 'inap', '#1f6f6b') + trotoar(12.6, 2.6, 0, -3.9) + pot(-6.6, -4.6, .5, 4) + pot(6.6, -4.6, .5, 5); return [20, -18, 18]
@daftar
def dinas1():
    m = tembok('#f5f0e2'); q = gedung(19, 8, 3.5, m, 0, .6) + atap_limas(19, 8, 3.9, 2.6, atapm('#2f6f5a'), 1.0, y=.6) + atap_pelana(6.4, 4.0, 3.75, 2.3, atapm('#2f6f5a'), .6, y=-3.6, muka=True, dinding=m) + teras(-3.2, 3.2, -6.2, -3.4, .35, 3.3, 4, tembok('#ffffff'), r=.14)
    for x in (-8, -5.6, 5.6, 8): q += jendela(x, -3.43, 2.05, 1.7, 1.4, daunj=3)
    q += [A.kotak((2.8, .1, 2.5), (0, -3.44, 1.6), bukaan(), .02), A.kotak((19.02, .06, .5), (0, -3.42, .65), tembok('#2f6f5a'), 0)] + [A.pipa([(sx * 3.7, -6.3, 4.0), (sx * .1, -6.3, 6.4), (-sx * .5, -6.3, 7.0)], .07, emas(), 6) for sx in (-1, 1)] + bendera(-7.2, -7.8, 7.6) + papanl(5.4, 1.03, 5.6, -8.2, 1.35, 'dinas', '#b5402c') + [A.kotak((.2, .2, 1.0), (5.6 + a * 2.3, -8.15, .45), tembok('#b5402c'), .02) for a in (-1, 1)] + pot(-4.2, -4.6, .5, 1) + pot(4.2, -4.6, .5, 2) + trotoar(8, 2.4, 0, -7.2); return [19, -18, 18]
@daftar
def dinas2():
    m = tembok('#eef1ec'); l = tembok('#4d6f8f'); q = []
    for i in range(2): q += gedung(18, 9, 3.5, m, 0, .8, .35 + 3.7 * i, i == 0) + [A.kotak((18.3, 9.3, .28), (0, .8, .35 + 3.7 * (i + 1) - .1), l, .02)] + [o for k in range(6) for o in (jendela(-7.4 + 2.96 * k, -3.73, 2.1 + 3.7 * i, 1.7, 1.5, daunj=3) if not (i == 0 and k in (2, 3)) else [])]
    q += atap_limas(18, 9, 7.8, 2.6, atapm('#7d3a2c'), .9, y=.8) + [A.kotak((6.6, 3.6, .3), (0, -5.4, 3.9), l, .03)] + [A.kotak((.36, .36, 3.7), (x, -6.9, 2.0), m, .03) for x in (-2.9, 2.9)] + [A.kotak((4.2, .1, 2.7), (0, -3.74, 1.7), bukaan(), .02)] + papanl(5.6, 1.07, 0, -7.3, 4.0, 'dinas', '#b5402c') + bendera(-7.0, -7.6, 8) + trotoar(9, 3.4, 0, -6.2) + pot(-4.4, -5.0, .55, 3) + pot(4.4, -5.0, .55, 4); e = wadah(mobil('#26282c')); e.location = (6.8, -6.8, 0); e.rotation_euler.z = .2; return [19, -18, 18]
@daftar
def polisi():
    m = tembok('#f1e9d8'); c = tembok('#5a4030'); q = gedung(17, 8, 3.5, m, 0, .8) + atap_limas(17, 8, 3.9, 2.4, atapm('#5a4030'), .9, y=.8) + [A.kotak((6.4, 4.2, .4), (0, -5.0, 3.6), c, .04)] + [A.kotak((.42, .42, 3.4), (x, -6.7, 1.9), m, .03) for x in (-2.8, 2.8)] + [A.kotak((2.6, .1, 2.4), (0, -3.24, 1.55), bukaan(), .02), A.kotak((17.02, .06, .6), (0, -3.22, .7), c, 0)] + papanl(5.0, 1.28, 0, -7.2, 4.1, 'polisi', '#3a2b20') + trotoar(8, 3.6, 0, -5.4)
    for x in (-7, -4.8, 4.8, 7): q += jendela(x, -3.23, 2.05, 1.5, 1.3, daunj=3)
    q += bendera(-6.6, -7.4, 7.4) + pot(-4.0, -4.6, .5, 1) + pot(4.0, -4.6, .5, 2); e = wadah(mobil('#f1f2f3') + [A.kotak((4.0, 1.7, .22), (0, 0, .7), cat('mobil', '#2a3a66'), .02), A.kotak((.3, 1.0, .14), (-.1, 0, 1.72), A.bahan('lampubelakang', '#c81a16', .3, nyala=.35), .03)]); e.location = (6.2, -6.8, 0); e.rotation_euler.z = -.35; return [19, -18, 18]
def mobildamkar_():
    m = cat('damkar', '#cf1f1a'); q = [gambarkan(kt(1.6, 3.6, 1.12), .5, 2.5, m, .12, kt(1.65, 3.4, 1.05)), A.kotak((.05, 1.8, .8), (3.52, 0, 1.9), gelapk(), .02, 2, (0, -.1, 0)), A.kotak((5.2, 2.2, 1.7), (-1.1, 0, 1.55), m, .08), A.kotak((5.24, 2.24, .22), (-1.1, 0, 1.3), tembok('#f7f7f5'), .01), A.kotak((.2, 2.2, .34), (3.6, 0, .72), tembok('#f7f7f5'), .03), A.kotak((.34, 1.5, .2), (2.4, 0, 2.62), A.bahan('sirenebiru', '#2f6fff', .2, nyala=.8), .05)]
    for t in (-1, 1): q += [A.kotak((1.0, .03, .6), (2.6, t * 1.1, 1.95), gelapk(), .01), A.kotak((3.4, .03, .8), (-1.4, t * 1.13, 1.9), baja('#cfd6da'), .01)] + [o for x in (2.5, -.9, -2.5) for o in roda(x, t * .95, .5, .3)]
    q += [balok((-3.2, y, 2.62), (1.4, y, 2.62), .05, krom()) for y in (-.35, .35)] + [balok((-3.0 + .5 * i, -.35, 2.62), (-3.0 + .5 * i, .35, 2.62), .035, krom()) for i in range(9)]; return q
@daftar
def damkar():
    m = tembok('#f4ede0'); mr = tembok('#c91f1a'); q = gedung(17, 9, 5.0, m, 0, 1.6, .2) + atapdatar(17.3, 9.3, 0, 1.6, 5.2, '#c91f1a', 7, .6) + [A.kotak((4.6, .1, 3.7), (x, -2.94, 2.1), A.bahan('dalam', '#2a2622', .9), 0) for x in (-5.0, .6)] + [A.kotak((4.9, .2, .3), (x, -2.98, 4.05), mr, .02) for x in (-5.0, .6)] + kacamuka(3.6, 2.4, 6.2, -2.94, 1.6, 3, '#c91f1a') + papanl(10.6, 1.74, 0, -3.15, 5.6, 'damkar', '#c91f1a') + [A.kotak((17.5, 5, .1), (0, -5.4, .05), beton(), .01)] + gedung(2.4, 2.4, 9.0, m, 7.4, 3.0, .2, False) + [A.kotak((2.8, 2.8, .3), (7.4, 3.0, 9.3), mr, .02)]
    e = wadah(mobildamkar_()); e.location = (-5.0, -5.4, .1); e.rotation_euler.z = -pi / 2; e = wadah(mobildamkar_()); e.location = (.6, -3.0, .1); e.rotation_euler.z = -pi / 2; return [19, -18, 18]
@daftar
def kantorpos():
    m = tembok('#fbf6ec'); o_ = tembok('#f07c1c'); q = gedung(12, 7.5, 3.8, m, 0, 1.2, .25) + atap_limas(12, 7.5, 4.1, 2.0, atapm('#c65a1c'), .7, y=1.2) + kacamuka(6.2, 2.5, 0, -2.58, 1.65, 4, '#f07c1c') + papanl(6.0, 1.32, 0, -3.5, 3.95, 'pos', '#ffffff') + jendela(-4.7, -2.58, 1.95, 1.4, 1.3) + jendela(4.7, -2.58, 1.95, 1.4, 1.3) + trotoar(12.6, 2.8, 0, -4.0) + [A.kotak((.62, .5, 1.2), (3.4, -4.3, .8), o_, .08, 3), A.kotak((.42, .05, .08), (3.4, -4.57, 1.15), hitam(), 0), A.tabung(.06, .3, (3.4, -4.3, 0), hitam())] + pot(-5.4, -4.1, .45, 3) + bendera(-6.6, -5.0, 6.6); e = wadah(buatmotor('#f07c1c', kotakb='#f07c1c')); e.location = (-2.2, -4.6, .14); e.rotation_euler.z = -.4; return [20, -18, 18]
@daftar
def terminal():
    m = baja('#dfe4e6'); q = [A.kotak((26, 15, .16), (0, 0, .08), A.bahan('aspalt', '#6d6f70', .9, bercak=.25, skala=6), .01)] + [A.kotak((24, 7, .3), (0, 2.4, .2), beton(), .03)] + [A.tabung(.18, 4.6, (x, y, .2), m) for x in (-11, -5.5, 0, 5.5, 11) for y in (-.6, 5.2)] + atap_pelana(24, 7, 4.9, 1.7, atapm('#15613a'), 1.0, y=2.3) + papanl(11, 1.65, 0, -2.4, 5.6, 'terminal', '#15613a') + [A.kotak((3.0, .5, .08), (-9 + 4.5 * i, 1.6, .75), kayu('#a9764a'), .01) for i in range(5)] + [A.kotak((.08, .4, .45), (-10.3 + 4.5 * i + 2.6 * k, 1.6, .5), hitam(), 0) for i in range(5) for k in (0, 1)] + gedung(3.6, 2.4, 2.6, tembok('#f7f3e8'), 8.6, 3.4, .3) + [A.kotak((2.2, .08, 1.0), (8.6, 2.16, 1.9), bukaan(), .01)]
    for w, x in (('#e9ecef', -7.6), ('#e9ecef', 3.4)):
        b = wadah([o for o in bus_()]); b.location = (x, -4.6, .16)
    return [18, -18, 18]
def bus_():
    m = cat('bus', '#e9ecef'); b2 = cat('bus', '#1f9a8d'); q = [gambarkan(kt(-4.6, 4.6, 1.2), .42, 3.0, m, .16, kt(-4.55, 4.35, 1.12)), A.kotak((9.0, 2.42, .34), (0, 0, .95), b2, .02), A.kotak((.05, 2.0, 1.0), (4.52, 0, 2.05), gelapk(), .02, 2, (0, -.09, 0)), A.kotak((3.0, 1.7, .16), (-.6, 0, 3.04), m, .05)]
    for t in (-1, 1): q += [A.kotak((8.1, .03, .82), (-.15, t * 1.17, 2.2), gelapk(), .01, 2, (t * -.03, 0, 0))] + [A.kotak((.07, .035, .84), (-3.4 + i * 1.3, t * 1.178, 2.2), m, 0) for i in range(6)] + [o for x in (3.0, -2.6) for o in roda(x, t * 1.02, .48, .3)]
    return q
@daftar
def futsal():
    p = pelat('#d9dfe2'); q = [A.kotak((22, 13, 4.4), (0, 1.6, 2.4), p, .04)]
    prof = [(-7.0, 4.4)] + [(7.0 * -cos(pi * i / 14), 4.4 + 3.4 * sin(pi * i / 14)) for i in range(1, 14)] + [(7.0, 4.4)]; o = profil([(a, b) for a, b in prof], -11.3, 11.3, A.bahan('atapfut', '#2f8f5a', .5, .2, serat=(.4, .4, 6), bercak=.2), .02); o.rotation_euler.z = pi / 2; o.location = (0, 1.6, 0); q.append(o)
    q += [A.kotak((3.6, .12, 2.8), (-5.4, -4.94, 1.5), A.bahan('dalam', '#2a2622', .9), 0)] + [A.kotak((2.4, .1, 1.1), (x, -4.94, 3.2), bukaan(), .01) for x in (1.0, 4.2, 7.4)] + papanl(6.6, 1.65, 3.6, -6.0, 4.3, 'futsal', '#ffffff') + trotoar(22.6, 3.0, 0, -6.4) + pot(-8.6, -6.0, .5, 1) + pot(-2.6, -6.0, .5, 2); e = wadah(buatmotor('#2b5fb0')); e.location = (6.4, -6.6, .1); e.rotation_euler.z = 1.2; e = wadah(buatmotor('#26282c')); e.location = (8.0, -6.6, .1); e.rotation_euler.z = 1.3; return [17, -18, 18]
@daftar
def gor():
    m = tembok('#eceff1'); b = tembok('#1c56a6'); q = gedung(24, 15, 7.0, m, 0, 2, .3) + atap_pelana(24, 15, 7.2, 3.0, atapm('#1c56a6'), .8, y=2, dinding=m) + [A.kotak((.5, .7, 7.0), (-11.6 + 3.87 * i, -5.6, 3.8), b, .03) for i in range(7)] + [A.kotak((2.9, .1, 1.5), (-9.7 + 3.87 * i, -5.54, 5.4), bukaan(), .01) for i in range(6)] + [A.kotak((7.2, .12, 3.0), (0, -5.55, 1.9), bukaan(), .02), A.kotak((8.6, 3.2, .35), (0, -7.0, 3.9), b, .04)] + [A.tabung(.18, 3.7, (x, -8.3, .1), m) for x in (-3.8, 3.8)] + papanl(9.6, 1.5, 0, -8.7, 4.6, 'gor', '#1c56a6') + trotoar(25, 4.6, 0, -7.9) + pot(-7, -7.4, .6, 1) + pot(7, -7.4, .6, 2) + bendera(-11, -9.6, 8); return [17, -18, 18]
@daftar
def gym():
    m = A.bahan('gmm', '#3a3f45', .7, bercak=.2); q = gedung(9.6, 7.4, 4.2, m, 0, 1.4, .2) + atapdatar(9.9, 7.7, 0, 1.4, 4.4, '#ff5a2e', 8) + kacamuka(8.0, 2.8, 0, -2.35, 1.7, 5, '#16181c', '#ffd9a0') + papanl(5.2, 1.56, 0, -2.6, 4.2, 'gym', '#ff5a2e') + trotoar(10, 2.8, 0, -3.8) + [A.tabung(.4, .14, (x, -3.6, .54), hitam(), putar=(0, pi / 2, 0)) for x in (3.2, 3.5, 4.2)] + pot(-4.4, -3.8, .45, 4); return [20, -18, 18]
@daftar
def kolamrenang():
    ub = A.bahan('ubinkolam', '#d9d2c3', .5, bercak=.12, skala=7); air_ = A.bahan('airkolam', '#25a9d6', .05, lapis=1.0); q = [A.kotak((30, 17, .3), (0, 0, .15), ub, .03), A.kotak((23, 10.4, .12), (0, -1, .34), tembok('#f4f8fa'), .02), A.kotak((22, 9.4, .06), (0, -1, .395), air_, 0)]
    for i in range(1, 5): q += [elips((.12, .1, .07), (-10.7 + .43 * k, -5.7 + 1.88 * i, .46), tembok('#e5322d' if k % 6 < 3 else '#ffffff'), seg=8) for k in range(50)]
    q += [A.kotak((.7, .7, .7), (-11.3, -4.8 + 1.88 * i, .7), tembok('#1c56a6'), .04) for i in range(5)] + [A.kotak((.5, 1.9, .16), (x, 5.6, .5), tembok('#ffffff'), .03, putar=(-.12, 0, 0)) for x in (-9, -7.6, -3, -1.6, 3, 4.4)] + payungm(-8.3, 5.9, '#1597c9', '#ffffff', 1.3, 2.6) + payungm(-2.3, 5.9, '#e5722d', '#ffffff', 1.3, 2.6) + payungm(3.7, 5.9, '#1597c9', '#ffffff', 1.3, 2.6)
    q += gedung(7, 3.2, 3.0, tembok('#f7fbfd'), 10.4, 6.2, .3, False) + [A.kotak((7.4, 3.6, .2), (10.4, 6.2, 3.4), tembok('#1597c9'), .02), A.kotak((2.0, .1, 1.9), (10.4, 4.56, 1.3), bukaan(), .01)] + papanl(7.6, 1.4, 0, 7.6, 3.0, 'renang', '#0b6c97') + [A.tabung(.08, 2.4, (x, 7.7, 0), krom()) for x in (-3.4, 3.4)] + [A.pipa([(12.2, -3 + d_, 0), (12.2, -3 + d_, 2.3), (11.0, -3 + d_, 2.3)], .05, krom()) for d_ in (0, .8)] + [A.kotak((2.6, .8, .1), (11.0, -2.6, 2.32), tembok('#e5322d'), .02)] + pagar_(-15, 15, -8.4, baja('#c3cbd0'), 1.1, n=60); return [17, -18, 18]
def lapangan_(l, d, w, tepi): return [A.kotak((l + 3, d + 3, .1), (0, 0, .05), A.bahan('lap' + tepi, tepi, .85, bercak=.12, skala=3), .01), A.kotak((l, d, .04), (0, 0, .115), A.bahan('lap' + w, w, .75, bercak=.1, skala=3), 0)]
def garisl(x0, y0, x1, y1, g=.07): return A.kotak((abs(x1 - x0) + g, abs(y1 - y0) + g, .012), ((x0 + x1) / 2, (y0 + y1) / 2, .143), tembok('#fafafa'), 0)
def lingkar(x, y, r, a0=0, a1=2 * pi, n=40): return A.pipa([(x + r * cos(a0 + (a1 - a0) * i / n), y + r * sin(a0 + (a1 - a0) * i / n), .143) for i in range(n + 1)], .035, tembok('#fafafa'), 4)
def kotakg(x0, y0, x1, y1): return [garisl(x0, y0, x1, y0), garisl(x0, y1, x1, y1), garisl(x0, y0, x0, y1), garisl(x1, y0, x1, y1)]
def jaring(x0, y0, z0, x1, y1, z1, n=14, k=5): m = A.bahan('jaring', '#f2f4f4', .9); return [balok((x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, z0), (x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, z1), .012, m) for i in range(n + 1)] + [balok((x0, y0, z0 + (z1 - z0) * j / k), (x1, y1, z0 + (z1 - z0) * j / k), .012, m) for j in range(k + 1)]
@daftar
def lapbasket():
    q = lapangan_(26, 14, '#2f6f9f', '#b5533a') + kotakg(-13, -7, 13, 7) + [garisl(0, -7, 0, 7), lingkar(0, 0, 1.8)]
    for t in (-1, 1): q += [garisl(min(t * 12.9, t * 7.2), -2.45, max(t * 12.9, t * 7.2), -2.45), garisl(min(t * 12.9, t * 7.2), 2.45, max(t * 12.9, t * 7.2), 2.45), garisl(t * 7.2, -2.35, t * 7.2, 2.35)] + [lingkar(t * 7.2, 0, 1.8), lingkar(t * 11.4, 0, 6.2, pi / 2 if t > 0 else -pi / 2, 3 * pi / 2 if t > 0 else pi / 2), A.pipa([(t * 14.2, 0, 0), (t * 14.0, 0, 3.2), (t * 12.2, 0, 3.5)], .11, baja('#3b4248')), A.kotak((.06, 1.8, 1.1), (t * 12.0, 0, 3.6), tembok('#fafafa'), .02), A.kotak((.07, .62, .46), (t * 11.98, 0, 3.4), tembok('#d8281e'), 0), A.pipa([(t * 11.72 + .23 * cos(a), .23 * sin(a), 3.05) for a in [2 * pi * i / 18 for i in range(18)]], .02, tembok('#e2571e'), 6, siklik=True)]
    return [17, -18, 18]
@daftar
def laptenis():
    q = lapangan_(23.8, 11, '#2f7f5a', '#9a4a34') + kotakg(-11.9, -5.5, 11.9, 5.5) + [garisl(-11.8, y, 11.8, y) for y in (-4.1, 4.1)] + [garisl(-6.4, -4.0, -6.4, 4.0), garisl(6.4, -4.0, 6.4, 4.0), garisl(-6.3, 0, 6.3, 0)] + jaring(0, -6.1, .1, 0, 6.1, 1.05, 34, 5) + [A.kotak((.04, 12.2, .08), (0, 0, 1.06), tembok('#ffffff'), 0)] + [A.tabung(.06, 1.15, (0, y, 0), hitam()) for y in (-6.1, 6.1)] + [A.pipa([(x, 7.4, 0), (x, 7.4, 3.0)], .05, baja('#5d7a66')) for x in (-13, -6.5, 0, 6.5, 13)] + jaring(-13, 7.4, 0, 13, 7.4, 3.0, 46, 6) + [A.kotak((.7, .7, 1.7), (.0, -7.0, .85), kayu('#7a5a38'), .02)]; return [17, -18, 18]
@daftar
def lapvoli():
    q = lapangan_(18, 9, '#c98a3a', '#2f7f5a') + kotakg(-9, -4.5, 9, 4.5) + [garisl(0, -4.5, 0, 4.5), garisl(-3, -4.5, -3, 4.5), garisl(3, -4.5, 3, 4.5)] + jaring(0, -4.9, 1.45, 0, 4.9, 2.43, 30, 5) + [A.kotak((.04, 9.8, .08), (0, 0, 2.44), tembok('#ffd34d'), 0)] + [A.tabung(.07, 2.55, (0, y, 0), baja('#c62a22')) for y in (-4.9, 4.9)] + [A.kotak((3.2, .4, .08), (x, 6.2, .5), kayu('#a9764a'), .01) for x in (-5, 5)] + [A.kotak((.08, .36, .45), (x + a, 6.2, .24), hitam(), 0) for x in (-5, 5) for a in (-1.4, 1.4)]; return [19, -18, 18]
@daftar
def gawang():
    w = tembok('#fafafa'); q = [A.pipa([(-3.66, 0, 0), (-3.66, 0, 2.44), (3.66, 0, 2.44), (3.66, 0, 0)], .07, w)] + [A.pipa([(x, 0, 2.44), (x, 1.0, 2.3), (x, 1.9, 0)], .035, w) for x in (-3.66, 3.66)] + jaring(-3.66, 1.6, 0, 3.66, 1.6, 2.2, 30, 9) + jaring(-3.66, .8, 2.38, 3.66, .8, 2.42, 30, 1); return [22, *range(0, 360, 30)]
@daftar
def tribun():
    b = beton('#cfcdc6'); q = [A.kotak((30, 1.1, .55 + .5 * i), (0, -2.4 + 1.1 * i, (.55 + .5 * i) / 2), b, .02) for i in range(7)] + [A.kotak((.42, .42, .1), (-14.2 + .72 * k, -2.3 + 1.1 * i, .65 + .5 * i), A.bahan('krsi' + w, w, .45), .04) for i in range(7) for k in range(40) for w in [('#d8281e', '#f7f7f5', '#1c56a6')[(k // 7) % 3]]] + [A.tabung(.16, 7.6, (x, 5.0, 0), baja('#dfe4e6')) for x in (-14, -7, 0, 7, 14)] + [A.kotak((30.6, 6.0, .16), (0, 3.6, 7.7), atapm('#1c56a6', .45), .02, putar=(.10, 0, 0))] + [balok((x, 5.0, 5.6), (x, .8, 7.3), .08, baja('#dfe4e6')) for x in (-14, -7, 0, 7, 14)] + [A.kotak((30, .08, .9), (0, -3.0, .6), tembok('#d8281e'), .01)]; return [16, -8, 8]
@daftar
def panjattebing():
    q = [A.kotak((7.6, 1.6, 9.0), (0, .9, 4.5), baja('#6a747b'), .04)]; W_ = ['#e2571e', '#d9d4c8', '#1f73c4']; g = random.Random(3)
    for i, w in enumerate(W_): q.append(A.kotak((2.5, .3, 9.2), (-2.55 + 2.55 * i, -.05 - .25 * (i == 1), 4.7), A.bahan('panel' + w, w, .7, bercak=.15), .03, putar=(.045 * (i - 1), 0, 0)))
    for i in range(60): w = g.choice(['#ffd34d', '#2f8f4a', '#e0337a', '#22262b', '#6fe7ff']); q.append(elips((.14, .1, .11), (g.uniform(-3.7, 3.7), -.42, g.uniform(.6, 9)), A.bahan('peg' + w, w, .5), seg=8))
    q += papanl(5.0, 1.28, 0, -.3, 10.0, 'panjat', '#e2571e') + [A.kotak((8.4, 3.2, .3), (0, -1.9, .15), A.bahan('matras', '#1f4f96', .7), .06)] + [balok((x, -.5, 9.0), (x + .3, -1.6, .4), .02, A.bahan('tali', '#ffd34d', .8)) for x in (-2.4, 0, 2.4)]; return [20, -18, 18]
@daftar
def benderagolf():
    q = [A.bubut([(4.6, 0), (4.4, .09), (2.0, .16), (0, .18)], 44, A.bahan('green', '#6fb43f', .9, bercak=.12, skala=9))]; o = A.bubut([(1.9, .02), (1.7, .1), (0, .06)], 30, A.bahan('bunker', '#ecdcae', .95, bercak=.2, skala=12), letak=(5.4, -1.6, 0)); o.scale = (1.3, .8, 1); q += [o, A.tabung(.025, 2.4, (.4, .3, .15), tembok('#fafafa')), A.kotak((.8, .02, .46), (.82, .3, 2.28), tembok('#d8281e'), 0), A.tabung(.07, .02, (.4, .3, .17), hitam()), elips((.06, .06, .06), (-1.2, -1.0, .22), tembok('#ffffff'))]; return 24
@daftar
def apotek():
    m = tembok('#f6fbf8'); q = gedung(8, 6.4, 3.5, m, 0, 1.2, .2) + atapdatar(8.3, 6.7, 0, 1.2, 3.7, '#12905a', 9) + kacamuka(6.6, 2.3, 0, -2.05, 1.5, 4, '#12905a', '#fff3cf') + papanl(5.2, 1.27, 0, -2.3, 3.75, 'apotek', '#12905a') + trotoar(8.6, 2.4, 0, -3.2) + pot(-3.8, -3.3, .4, 2) + pot(3.8, -3.3, .4, 3); e = wadah(buatmotor('#1f8f6a')); e.location = (1.4, -4.0, 0); e.rotation_euler.z = 1.2; return [21, -18, 18]
@daftar
def klinik():
    m = tembok('#f4f8fa'); q = gedung(11, 7.5, 3.5, m, 0, 1.2, .25) + atap_limas(11, 7.5, 3.9, 1.8, atapm('#2f7f9a'), .7, y=1.2) + kacamuka(4.4, 2.4, 0, -2.58, 1.6, 3, '#156b86') + jendela(-4, -2.58, 1.95, 1.5, 1.2) + jendela(4, -2.58, 1.95, 1.5, 1.2) + [A.kotak((5.4, 2.4, .22), (0, -3.8, 3.1), tembok('#156b86'), .03)] + [A.tabung(.1, 2.9, (x, -4.8, .1), m) for x in (-2.4, 2.4)] + papanl(4.6, 1.12, 0, -5.05, 3.65, 'klinik', '#156b86') + trotoar(11.6, 3.0, 0, -4.1) + pot(-4.6, -4.2, .45, 1) + pot(4.6, -4.2, .45, 2); return [20, -18, 18]
@daftar
def cucikendaraan():
    q = [A.kotak((13, 8.4, .14), (0, 0, .07), A.bahan('lantaicuci', '#9fb0b8', .25, lapis=.7), .01)] + [A.tabung(.13, 3.6, (x, y, 0), baja('#dfe4e6')) for x in (-6, -2, 2, 6) for y in (-1.0, 3.4)] + [A.kotak((13.4, 5.4, .16), (0, 1.5, 3.85), atapm('#1678c8', .45), .02, putar=(.07, 0, 0))] + papanl(8.2, 1.43, 0, -1.3, 4.3, 'cuci', '#ffffff') + [A.kotak((13, .14, 2.6), (0, 3.6, 1.3), tembok('#eef4f7'), .01)] + [A.bubut([(.42, 0), (.46, .5), (.42, 1.0), (0, 1.1)], 20, A.bahan('trnb', '#1678c8', .45), letak=(5.4, 2.6, .1))]
    e = wadah(mobil('#7c1f24')); e.location = (-3.6, -2.3, .1); e.rotation_euler.z = pi / 2 * .96; e = wadah(buatmotor('#d42a22')); e.location = (1.4, -2.7, .1); e.rotation_euler.z = 1.2; g = random.Random(5); q += [elips((r, r, r * .7), (-3.6 + g.uniform(-1.1, 1.1), -2.3 + g.uniform(-2, 2), 1.0 + g.uniform(.2, .8)), A.bahan('busa', '#ffffff', .6), seg=8) for r in [g.uniform(.08, .22) for _ in range(38)]]; return [20, -18, 18]
@daftar
def pangkas():
    m = tembok('#f2ede2'); q = gedung(6, 5.6, 3.2, m, 0, 1.0, .2) + atap_pelana(6, 5.6, 3.4, 1.2, seng(), .4, y=1.0, dinding=m) + kacamuka(3.4, 2.1, -.8, -1.84, 1.5, 3, '#1f4f96', '#ffe3b4') + pintu(1.9, -1.82, .2, .95, 2.1, '#1f4f96') + papanl(4.6, 1.02, 0, -2.5, 3.5, 'pangkas', '#d42a22') + trotoar(6.4, 1.8, 0, -2.7)
    for i in range(12): q.append(A.bubut([(.15, 0), (.15, .13)], 14, tembok(['#d42a22', '#ffffff', '#1f4f96'][i % 3]), letak=(2.75, -2.05, 1.0 + .13 * i), tutup=False))
    q += [A.tabung(.18, .12, (2.75, -2.05, z), krom()) for z in (.88, 2.56)]; return [22, -18, 18]
@daftar
def kampus():
    m = tembok('#efe9dc'); b = tembok('#27418c'); q = []
    for i in range(3): q += gedung(24, 10, 3.5, m, 0, 1.4, .3 + 3.7 * i, i == 0) + [A.kotak((24.3, 10.3, .26), (0, 1.4, .3 + 3.7 * (i + 1) - .1), b, .02)] + [o for k in range(8) for o in (jendela(-10.5 + 3 * k, -3.64, 2.1 + 3.7 * i, 2.0, 1.5, daunj=3) if not (i == 0 and k in (3, 4)) else [])]
    q += atap_limas(24, 10, 11.5, 2.6, atapm('#8f3d2a'), .7, y=1.4) + [A.kotak((7.4, 3.6, .35), (0, -5.3, 3.9), b, .03)] + [A.kotak((.4, .4, 3.7), (x, -6.7, 2.0), m, .03) for x in (-3.2, 3.2)] + [A.kotak((5.0, .1, 2.8), (0, -3.65, 1.8), bukaan(), .02)] + papanl(5.6, 1.3, 0, -7.2, 4.4, 'kampus', '#27418c') + trotoar(12, 3.6, 0, -6.4) + pot(-5.6, -5.4, .6, 1) + pot(5.6, -5.4, .6, 2) + bendera(-9.5, -7.6, 9); return [17, -18, 18]
@daftar
def perpus():
    m = tembok('#f6efdd'); b = tembok('#2f6f9c'); q = gedung(16, 9, 6.4, m, 0, 1.4, .3) + atap_limas(16, 9, 6.9, 2.2, atapm('#2f6f9c'), .8, y=1.4) + [A.kotak((1.9, .12, 4.6), (-6.1 + 2.44 * i, -3.14, 3.2), bukaan('#cfe0ea'), .02) for i in (0, 1, 4, 5)] + [A.kotak((4.0, .12, 3.0), (0, -3.14, 1.9), bukaan(), .02)] + papanl(7.4, 1.36, 0, -4.1, 6.2, 'perpus', '#2f6f9c') + trotoar(16.6, 3.0, 0, -4.8)
    z = .16
    for i, w in enumerate(('#b5402c', '#2f7d57', '#e0a030', '#27418c')): q += [A.kotak((2.6 - .22 * i, 1.7, .42), (6.0, -5.0, z + .21), A.bahan('sampul' + w, w, .5), .04, putar=(0, 0, .12 * (i % 2) - .05)), A.kotak((2.5 - .22 * i, 1.72, .3), (6.0, -5.02, z + .21), tembok('#fbf6e6'), 0, putar=(0, 0, .12 * (i % 2) - .05))]; z += .43
    q += pot(-6, -4.8, .55, 1) + pot(-3.6, -4.8, .45, 2) + bendera(-8.4, -6.0, 7); return [19, -18, 18]
@daftar
def serbaguna():
    m = tembok('#f3ead6'); b = tembok('#7a2230'); q = gedung(20, 11, 5.0, m, 0, 1.6, .3) + atap_pelana(20, 11, 5.3, 3.0, atapm('#7a2230'), .9, y=1.6, dinding=m) + atap_pelana(8, 4.4, 4.3, 2.4, atapm('#7a2230'), .5, y=-5.6, muka=True, dinding=m) + [A.kotak((.34, .34, 4.1), (x, -7.6, 2.2), tembok('#ffffff'), .03) for x in (-3.7, -1.3, 1.3, 3.7)] + [A.kotak((4.4, .12, 3.0), (0, -3.95, 1.9), kayu('#6d4122'), .02)] + papanl(7.6, 1.23, 0, -8.0, 3.95, 'serbaguna', '#7a2230') + trotoar(11, 4.2, 0, -6.4)
    for x in (-8.2, -5.8, 5.8, 8.2): q += jendela(x, -3.93, 2.7, 1.5, 2.2, daunj=2)
    q += pot(-5.2, -6.4, .55, 1) + pot(5.2, -6.4, .55, 2); return [18, -18, 18]
@daftar
def bioskop():
    m = tembok('#4a2f63'); q = gedung(15, 10, 6.4, m, 0, 1.6, .3) + atapdatar(15.4, 10.4, 0, 1.6, 6.7, '#ff6fa8', 10, .6) + [A.kotak((9.0, 3.2, .4), (0, -4.6, 3.9), tembok('#ffd34d'), .04)] + papanl(7.0, 1.71, 0, -4.4, 5.2, 'bioskop', '#ffd34d') + kacamuka(7.0, 2.8, 0, -3.44, 1.8, 5, '#241433', '#ffd9a0') + [A.kotak((1.6, .1, 2.2), (x, -3.45, 2.2), A.bahan('lbltposter' + w, w, .5), .02) for x, w in ((-6.0, '#2f8f9a'), (6.0, '#e2571e'))] + [A.kotak((1.0, .05, .9), (x, -3.52, 2.4), tembok('#ffe9b0'), .3) for x in (-6.0, 6.0)] + trotoar(15.6, 3.6, 0, -5.2) + [elips((.08, .08, .08), (-4.4 + .55 * i, -6.24, 3.9), A.bahan('lblt-bola', '#ffdf9a', .3, nyala=.9), seg=8) for i in range(17)]; return [19, -18, 18]
@daftar
def tokomebel():
    k = kayu('#a9764a'); I = [A.kotak((1.8, .8, .5), (-2.6, -4.0, .4), A.bahan('sofa', '#3a8f8a', .9), .1, 3), A.kotak((1.8, .25, .9), (-2.6, -3.6, .6), A.bahan('sofa', '#3a8f8a', .9), .1, 3), A.kotak((1.4, .8, .07), (.2, -4.0, .72), k, .02)] + [A.kotak((.08, .08, .7), (.2 + a * .6, -4.0 + b * .3, .36), k, 0) for a in (-1, 1) for b in (-1, 1)] + [A.kotak((1.3, .6, 2.0), (2.8, -3.6, 1.1), kayu('#7a4a2c'), .02), A.kotak((.04, .04, 1.6), (2.8, -3.92, 1.1), emas(), 0)]
    return ruko_('#f1e4cc', 1, 'mebel', '#6d4122', I)
@daftar
def tokobunga():
    m = tembok('#fbeff3'); q = gedung(6.4, 5.4, 3.1, m, 0, 1.2, .2) + atap_pelana(6.4, 5.4, 3.3, 1.3, atapm('#a02457'), .4, y=1.2, dinding=m) + dalam_(4.8, 2.1, 0, -1.54, 1.35) + awning(6.6, 1.5, 0, -1.5, 3.0, '#ffffff', '#e06a96') + papanl(4.4, .98, 0, -1.8, 3.55, 'bunga', '#a02457') + trotoar(7.4, 2.8, 0, -3.0); W_ = ['#d23a6e', '#ffd34d', '#ffffff', '#e2571e', '#8f4a9a', '#ff9dbf']; g = random.Random(6)
    for i in range(9):
        x, y = -3.0 + .75 * i, -3.2 - .5 * (i % 2); w = W_[i % 6]; q += [A.bubut([(.2, 0), (.26, .42)], 14, baja('#aebcc2'), letak=(x, y, .14))] + [elips((.09, .09, .08), (x + g.uniform(-.2, .2), y + g.uniform(-.2, .2), .7 + g.uniform(0, .26)), A.bahan('bng' + w, w, .7), seg=8) for _ in range(11)] + pot(x, y, .2, i + 3)
    return [23, -18, 18]
@daftar
def karaoke(): return ruko_('#3a2a5a', 1, 'karaoke', '#6fe7ff', [A.kotak((1.0, .1, 1.6), (x, -3.3, 1.1), A.bahan('lbltk' + w, w, .4), .03) for x, w in ((-3.0, '#ff6fa8'), (3.0, '#6fe7ff'))])
@daftar
def panti():
    m = tembok('#f5efd9'); q = gedung(14, 7.4, 3.3, m, 0, 1.4) + atap_limas(14, 7.4, 3.7, 2.2, atapm('#2f8f7a'), .9, y=1.4) + teras(-6.6, 6.6, -4.0, -2.3, .32, 3.0, 6, tembok('#ffffff'), r=.09) + papanl(5.0, 1.05, 0, -4.2, 3.35, 'panti', '#2f8f7a') + pintu(0, -2.33, .35, 1.1, 2.2, '#7a4a2c')
    for x in (-5.4, -2.9, 2.9, 5.4): q += jendela(x, -2.33, 1.95, 1.4, 1.2)
    q += [A.pipa([(-6.2, -7.0, 0), (-5.6, -7.0, 2.2), (-3.0, -7.0, 2.2), (-2.4, -7.0, 0)], .06, tembok('#e2571e'))] + [A.kotak((.5, .24, .05), (x, -7.0, .6), tembok('#1f73c4'), .02) for x in (-4.9, -3.7)] + [balok((x + a * .2, -7.0, .62), (x + a * .2, -7.0, 2.2), .012, hitam()) for x in (-4.9, -3.7) for a in (-1, 1)] + [A.kotak((.7, 2.6, .08), (3.4, -6.4, 1.0), tembok('#ffd34d'), .03, putar=(.62, 0, 0)), A.kotak((.6, .5, 1.7), (3.4, -5.1, .85), tembok('#e2571e'), .03)] + pot(6.8, -5.6, .5, 2); return [20, -18, 18]
@daftar
def dealer():
    m = tembok('#f4f5f6'); q = gedung(17, 9, 5.0, m, 0, 1.6, .2) + atapdatar(17.4, 9.4, 0, 1.6, 5.2, '#c8352e', 11, .8) + [A.kotak((15.6, .1, 3.5), (0, -2.94, 2.05), bukaan('#a8d4e0'), .02)] + [A.kotak((.14, .2, 3.6), (-7.8 + 2.6 * i, -2.98, 2.05), m, 0) for i in range(7)] + papanl(6.8, 1.5, 0, -3.2, 5.3, 'dealer', '#ffffff') + [A.kotak((19, 5.4, .1), (0, -5.9, .05), beton(), .02)]
    for x, w, a in ((-6.0, '#eceef0', -.5), (6.0, '#3d4650', -.5), (0, '#7c1f24', -.6)): e = wadah(mobil(w)); e.location = (x, -5.9, .1); e.rotation_euler.z = a
    for i, w in enumerate(('#1f8f6a', '#d42a22', '#2b5fb0')): e = wadah(buatmotor(w)); e.location = (-3.4 + .9 * i, -5.6, .1); e.rotation_euler.z = -.9
    q += umbul_(['#c8352e', '#ffffff']) if False else []; return [18, -18, 18]
KOTA = ['rumahmakan', 'kafe', 'cepatsaji', 'warungtenda', 'angkringan', 'tokokue', 'minimarket', 'tokohp', 'tokobaju', 'bank', 'hotelbesar', 'hotelsedang', 'penginapan', 'dinas1', 'dinas2', 'polisi', 'damkar', 'kantorpos', 'terminal', 'futsal', 'gor', 'gym', 'kolamrenang', 'lapbasket', 'laptenis', 'lapvoli', 'gawang', 'tribun', 'panjattebing', 'benderagolf', 'apotek', 'klinik', 'cucikendaraan', 'pangkas', 'kampus', 'perpus', 'serbaguna', 'bioskop', 'tokomebel', 'tokobunga', 'karaoke', 'panti', 'dealer']
if os.path.exists(os.path.join(A.SINI, 'duniaseni7.py')): exec(open(os.path.join(A.SINI, 'duniaseni7.py')).read())
