# ---------- kendaraan petugas, angkutan, sepeda, dan lapak (arah 0 = timur) ----------
def lampu_(w, n, k=.9): return A.bahan('lblt_' + n, w, .25, nyala=k, lapis=.5)
def rotator(x, z, l=1.15, a='#e8261c', b='#2f6bff', y=0):
    """batang lampu isyarat di atap"""
    return [A.kotak((.30, l, .06), (x, y, z + .03), hitam(), .015), A.kotak((.26, l * .40, .12), (x, y - l * .27, z + .11), lampu_(a, 'iss' + a, 1.1), .035, 3), A.kotak((.26, l * .40, .12), (x, y + l * .27, z + .11), lampu_(b, 'iss' + b, 1.1), .035, 3), A.kotak((.2, l * .16, .09), (x, y, z + .10), krom(), .02)]
def tulisan(t, tg, m, x, z, y, sisi=(-1, 1), tebal=.006):
    """tulisan di kedua sisi badan kendaraan"""
    return [A.tulis(t, tg, m, (x, s_ * y, z), (pi / 2, 0, 0 if s_ < 0 else pi), tebal=tebal) for s_ in sisi]
def seri(nama, topi=False, **k):
    """pengendara berseragam: topinya diganti helm"""
    import pemeran as P
    P.TANPA_TOPI.append(1); q = pengendara(nama, **k); P.TANPA_TOPI.clear(); return q
putihc, birut, kuningr = '#f3f5f7', '#1f3566', '#f0c020'
@daftar
def mobil_polisi():
    b = cat('mobil', birut); q = mobil(putihc, L=4.5, l=1.78, h=1.8, hidung=1.05, r=.36) + [A.kotak((4.44, 1.815, .30), (0, 0, .60), b, .05), A.kotak((.92, 1.40, .02), (1.72, 0, 1.025), b, .01), A.kotak((1.2, 1.822, .035), (-.2, 0, .82), A.bahan('stkn', kuningr, .5), 0)] + rotator(-.15, 1.80) + tulisan('POLISI', .23, A.bahan('tplm', '#f6f7f8', .5), -.15, .50, .915) + [A.tulis('POLISI', .19, A.bahan('tplm', '#f6f7f8', .5), (1.76, 0, 1.04), (0, 0, pi / 2), tebal=.004)]; return wadah(q), 32, 28, (2.75, 2.15, 2.95)
@daftar
def motor_polisi():
    m, b = cat('motor', putihc), cat('motor', birut); q = buatmotor(putihc, birut) + seri('polantas', w='#f4f5f6') + [A.kotak((.42, .26, .34), (-.70, s_ * .34, .66), m, .05, 3) for s_ in (-1, 1)] + [A.kotak((.40, .02, .12), (-.70, s_ * .478, .68), b, 0) for s_ in (-1, 1)] + [A.kotak((.03, .44, .36), (.52, 0, 1.28), A.bahan('kacamtr', '#bcd3dc', .08, lapis=.8), .01, 2, (0, -.45, 0)), A.pipa([(-.86, .2, .8), (-.86, .2, 1.62)], .014, krom()), A.bubut([(.06, 0), (.06, .09), (.03, .12), (0, .12)], 14, lampu_('#2f6bff', 'issm', 1.2), letak=(-.86, .2, 1.62))]; return wadah(q), 32, 32, (1.5, .95, 1.85)
@daftar
def truk_damkar():
    q = mobildamkar_() + rotator(2.95, 2.50, 1.5) + tulisan('PEMADAM', .42, A.bahan('tpmd', '#c91f1a', .5), -1.4, 1.17, 1.13) + [A.tabung(.30, .16, (-2.6, s_ * 1.12, 1.25), A.bahan('gulsel', '#e9e2cf', .8, benjol=.3), 20, putar=(s_ * -pi / 2, 0, 0)) for s_ in (-1, 1)] + [A.kotak((.1, 2.0, .24), (-3.72, 0, .7), A.bahan('stkn', kuningr, .5), .01)]; return wadah(q), 32, 26, (4.2, 3.2, 3.9)
@daftar
def ambulans():
    p = cat('mobil', '#f8f9f9'); mr = A.bahan('ambm', '#d6231c', .5); q = mobil('#f8f9f9', L=4.9, l=1.80, h=2.2, hidung=.62, r=.34) + [A.kotak((2.35, 1.765, .92), (-1.10, 0, 1.52), p, .06), A.kotak((4.72, 1.835, .15), (-.02, 0, .86), mr, .01), A.kotak((2.36, 1.80, .06), (-1.10, 0, 1.10), A.bahan('ambk', '#f2a51c', .5), 0), A.kotak((.03, 1.5, .8), (-2.36, 0, 1.55), gelapk(), .01)] + rotator(.35, 2.18, 1.25) + tulisan('AMBULANS', .25, mr, -1.12, 1.45, .892) + [A.tulis('AMBULANS', .16, mr, (2.14, 0, .985), (0, 0, pi / 2), tebal=.004)]; return wadah(q), 32, 28, (2.95, 2.25, 3.25)
@daftar
def mobil_satpol():
    w = '#6a6a44'; tr = A.bahan('trpsat', '#4d4e33', .85, bercak=.2); q = mobil(w, L=4.8, l=1.76, h=1.82, hidung=.92, bak=True, r=.36) + [A.kotak((1.78, 1.70, .05), (-1.46, 0, 2.02), tr, .02)] + [A.pipa([(x, s_ * .80, 1.0), (x, s_ * .80, 2.0)], .028, hitam()) for x in (-2.28, -.66) for s_ in (-1, 1)] + [A.kotak((1.6, .3, .07), (-1.46, s_ * .60, 1.22), kayu('#8a6a44'), .01) for s_ in (-1, 1)] + rotator(.32, 1.82, 1.1, '#f08a1c', '#2f6bff') + tulisan('SATPOL PP', .20, A.bahan('tstp', '#f3d35a', .5), .40, .60, .892); return wadah(q), 32, 28, (2.9, 2.25, 2.95)
@daftar
def mobil_dishub():
    b = A.bahan('dshb', '#1f5fa8', .5); q = mobil('#f2f4f6', L=4.7, l=1.74, h=1.78, hidung=.9, bak=True) + [A.kotak((4.5, 1.775, .16), (0, 0, .70), b, .01), A.kotak((4.5, 1.778, .05), (0, 0, .84), A.bahan('stkn', kuningr, .5), 0)] + rotator(.32, 1.78, 1.1, '#f08a1c', '#f08a1c') + tulisan('DISHUB', .20, b, .42, .42, .885) + [o for i in range(4) for o in (A.bubut([(.13, 0), (.03, .52)], 14, A.bahan('krc', '#ff6a1f', .5), letak=(-1.9 + .38 * i, .35 if i % 2 else -.35, .85)), A.kotak((.32, .32, .04), (-1.9 + .38 * i, .35 if i % 2 else -.35, .85), hitam(), .01))]; return wadah(q), 32, 28, (2.9, 2.25, 2.85)
@daftar
def truk_sampah():
    g = random.Random(21); q = []; hj = '#2f8a4c'
    for i in range(60): x, y = g.uniform(-2.8, 1.1), g.uniform(-.85, .85); w = g.choice(['#22252a', '#22252a', '#3a3f45', '#d9d4c4', '#4f7d3a', '#8a6a44', '#2f6fa8']); q.append(elips((g.uniform(.18, .34), g.uniform(.18, .34), g.uniform(.14, .26)), (x, y, 1.42 + .5 * (1 - (y / 1.0) ** 2) * g.uniform(.2, 1)), A.bahan('smp' + w, w, .55 if w == '#22252a' else .9, benjol=.5, skalab=8), seg=9))
    q += [A.kotak((4.5, .07, .55), (-.8, s_ * 1.09, 1.92), A.bahan('bk' + hj, hj, .7, bercak=.35), .01) for s_ in (-1, 1)] + [A.pipa([(-2.9 + .7 * i, -1.05, 2.2), (-2.6 + .7 * i, 0, 2.34), (-2.9 + .7 * i, 1.05, 2.2)], .012, A.bahan('jrgs', '#2f6fb4', .8)) for i in range(7)] + tulisan('KEBERSIHAN', .30, A.bahan('tkbs', '#ffe14d', .5), -.8, 1.18, 1.135); return truk_('#f0c020', hj, q)
@daftar
def angkot():
    hj = A.bahan('angh', '#2f9a5a', .45); q = mobil('#f6f5ef', L=4.2, l=1.62, h=1.9, hidung=.38, r=.30, atap='#f6f5ef') + [A.kotak((4.05, 1.655, .20), (0, 0, .74), hj, .01), A.kotak((4.05, 1.658, .06), (0, 0, .88), A.bahan('stkn', kuningr, .5), 0), A.kotak((.42, .9, .16), (.72, 0, 1.97), hj, .03)] + tulisan('ANGKUTAN GRATIS', .15, A.bahan('tplm', '#f6f7f8', .5), -.05, .685, .834); return wadah(q), 32, 28, (2.7, 2.1, 2.9)
def bus2_(w, g1, t, wt):
    m, b2 = cat('bus', w), cat('bus', g1); q = [gambarkan(kt(-4.6, 4.6, 1.2), .42, 3.0, m, .16, kt(-4.55, 4.35, 1.12)), A.kotak((9.0, 2.42, .30), (0, 0, .82), b2, .02), A.kotak((9.0, 2.424, .10), (0, 0, 1.10), A.bahan('stkn', kuningr, .5), 0), A.kotak((.05, 2.0, 1.0), (4.52, 0, 2.05), gelapk(), .02, 2, (0, -.09, 0)), A.kotak((3.0, 1.7, .16), (-.6, 0, 3.04), m, .05)]
    for s_ in (-1, 1):
        q += [A.kotak((8.1, .03, .82), (-.15, s_ * 1.17, 2.2), gelapk(), .01, 2, (s_ * -.03, 0, 0)), A.kotak((.05, .36, .2), (4.58, s_ * .85, .8), lampuk(), .02), A.kotak((.05, .2, .4), (-4.6, s_ * .98, 1.1), lampum(), .02)] + [A.kotak((.07, .035, .84), (-3.4 + i * 1.3, s_ * 1.178, 2.2), m, 0) for i in range(6)]
        for x in (3.0, -2.6): q += roda(x, s_ * 1.02, .48, .3)
    return q + tulisan(t, .26, A.bahan('tbs2' + wt, wt, .5), -.3, 1.32, 1.21)
@daftar
def bus_karyawan(): return wadah(bus2_('#eef0f1', '#e07a1f', 'ANTAR JEMPUT KARYAWAN', '#b3541a')), 32, 24, (5.1, 3.9, 4.9)
@daftar
def bus_sekolah(): return wadah(bus2_('#f5c21d', '#20242a', 'ANGKUTAN PELAJAR', '#20242a')), 32, 24, (5.1, 3.9, 4.9)
def buatsepeda(w='#c62a24', r_=.30, k=1.0, keranjang=None):
    m, h, c = cat('sepeda', w), hitam(), krom(); xd, xb = .50 * k, -.48 * k; q = []
    for x in (xd, xb): q += [A.bubut([(r_ + .022 * cos(a), .022 * sin(a)) for a in [pi * i / 5 for i in range(11)]], 28, h, letak=(x, 0, r_), putar=(pi / 2, 0, 0))] + [A.pipa([(x - (r_ - .01) * cos(a), 0, r_ - (r_ - .01) * sin(a)), (x + (r_ - .01) * cos(a), 0, r_ + (r_ - .01) * sin(a))], .004, c, 4) for a in [pi * i / 7 for i in range(7)]]
    pd = (0.0, 0, r_ - .02); sd = (-.16 * k, 0, r_ + .42 * k); st = (.36 * k, 0, r_ + .46 * k); q += [A.pipa([sd, st], .018, m), A.pipa([st, (.39 * k, 0, r_ + .36 * k), pd], .018, m), A.pipa([sd, pd], .018, m), A.pipa([pd, (xb, 0, r_)], .013, m), A.pipa([sd, (xb, 0, r_)], .013, m), A.pipa([(.34 * k, 0, r_ + .56 * k), st, (xd, 0, r_)], .016, c), A.pipa([sd, (sd[0] - .02, 0, sd[2] + .10)], .014, c), A.kotak((.24, .15, .05), (sd[0] - .03, 0, sd[2] + .12), A.bahan('sadel', '#1c1c1f', .5), .02, 3), A.pipa([(.24 * k, -.27, r_ + .62 * k), (.33 * k, -.12, r_ + .58 * k), (.33 * k, .12, r_ + .58 * k), (.24 * k, .27, r_ + .62 * k)], .013, c), A.tabung(.075, .02, (0, -.05, r_ - .02), c, 16, putar=(pi / 2, 0, 0))] + [A.pipa([(0, s_ * .06, r_ - .02), (s_ * .12, s_ * .10, r_ - .02 + s_ * -.09)], .010, c) for s_ in (-1, 1)]
    if keranjang: q += [A.bubut([(.13, 0), (.17, .22), (.165, .22), (.125, .01)], 14, A.bahan('krj', keranjang, .85, benjol=.6, skalab=20), letak=((.56) * k, 0, r_ + .30))]
    return q
def pesepeda(nama, zh=.80, xh=-.17, helmnya=False, topi=True):
    import tokoh as K, pemeran as P
    if not topi: P.TANPA_TOPI.append(1)
    b, r, o, kk = P.buat(nama); P.TANPA_TOPI.clear(); K.netral(r); q = helm(b, r) if helmnya else []; K.putar(r, 'spine_01', K.X, 14); pdk = nama in P.PENDEK
    for sd, t, pa, lu in (('l', 1, 78, 92), ('r', -1, 34, 52)): K.kaki(r, sd, t, pa, lu, 4, 5 if not pdk else 3); K.tangan(r, sd, t, (14, 46), (2, 12))
    K.jari(r, 50); K.putar(r, 'head', K.X, -10); r.rotation_euler.z = pi / 2; bpy.context.view_layer.update(); p = r.matrix_world @ r.pose.bones['pelvis'].head; r.location = (xh - p.x, -p.y, zh - p.z); bpy.context.view_layer.update(); return [r] + [x for x in o + [b] + q if x.parent is None]
def sp(q): return wadah(q), 32, 34, (1.25, .85, 1.7)
@daftar
def sepeda_a(): return sp(buatsepeda('#c62a24', .27, .88) + pesepeda('anak', .76))
@daftar
def sepeda_b(): return sp(buatsepeda('#2f8fb4', .29, .94, '#b98a52') + pesepeda('siswismp', .84))
@daftar
def sepeda_c(): return sp(buatsepeda('#26282c', .32, 1.02) + pesepeda('petani', .93) + [A.bantal(.42, .55, .24, A.bahan('krgb0', '#d9b06a', .9, bercak=.3), (-.52, 0, .92), (0, 0, 0), 8)])
def spp(w, r_, k, jk, zh, krj=None): return sp(buatsepeda(w, r_, k, krj) + pesepeda('pemain_' + jk, zh))
@daftar
def sepeda_d(): return spp('#2c3a30', .33, 1.02, 'l', .93)
@daftar
def sepeda_e(): return spp('#2c3a30', .33, 1.02, 'p', .93)
@daftar
def sepeda_f(): return spp('#2f8fb4', .30, 1.0, 'l', .91, '#b98a52')
@daftar
def sepeda_g(): return spp('#2f8fb4', .30, 1.0, 'p', .91, '#b98a52')
@daftar
def sepeda_h(): return spp('#d8362c', .33, 1.04, 'l', .95)
@daftar
def sepeda_i(): return spp('#d8362c', .33, 1.04, 'p', .95)
@daftar
def motor_sma(): return wadah(buatmotor('#26282c', '#d8432f') + pengendara('siswasma', '#22252b', -.10) + pengendara('siswisma', '#e8e4da', xh=-.52, zh=.93)), 32, 30, (1.6, 1.05, 1.95)
@daftar
def motor_sekolah(): return wadah(buatmotor('#2b8f6b', '#f4f2ec') + pengendara('acil3', '#d8486a', -.14) + pengendara('anak', '#2f6fd0', xh=-.55, zh=.92)), 32, 30, (1.6, 1.05, 1.9)
@daftar
def motor_pentol():
    q = buatmotor('#26282c', '#ffc21f') + seri('pedagang', w='#e8e4da', xh=-.05); ku = tembok('#ffc21f')
    q += [A.kotak((.72, 1.16, .52), (-.92, 0, .92), ku, .03), A.kotak((.66, 1.08, .34), (-.92, 0, 1.36), A.bahan('kcpt', '#cfe6ea', .1, lapis=.6), .02), A.kotak((.80, 1.24, .05), (-.92, 0, 1.56), tembok('#d8432f'), .02), A.pipa([(-.92, 0, 1.56), (-.92, 0, 2.05)], .018, krom()), A.bubut([(.72, 1.78), (.36, 1.98), (.02, 2.08)], 8, A.bahan('pym#d8432f', '#d8432f', .7), letak=(-.92, 0, 0), tutup=False), A.bubut([(.35, 1.97), (.03, 2.10)], 8, A.bahan('pym#ffffff', '#ffffff', .7), letak=(-.92, 0, .01), tutup=False)]
    return wadah(q + tulisan('PENTOL', .20, A.bahan('tpnt', '#c22a1a', .5), -.92, .82, .59)), 32, 30, (1.75, 1.2, 2.3)
@daftar
def mobil_bpbd():
    b = A.bahan('bpb', '#1f2b45', .5); q = mobil('#e8741c', L=4.8, l=1.78, h=1.84, hidung=.95, bak=True, r=.37) + [A.kotak((4.6, 1.815, .13), (0, 0, .72), b, .01)] + rotator(.32, 1.84, 1.15, '#f08a1c', '#2f6bff') + tulisan('BPBD', .26, A.bahan('tplm', '#f6f7f8', .5), .42, .44, .90); q += [A.bantal(1.5, .62, .42, A.bahan('prhk', '#e9c31e', .5), (-1.45, .38, 1.12), (0, 0, 0), 10), A.bantal(1.5, .62, .42, A.bahan('prhk', '#e9c31e', .5), (-1.45, -.38, 1.12), (0, 0, 0), 10), A.kotak((1.2, .3, .05), (-1.45, 0, 1.28), kayu('#8a6a44'), .01)] + [A.pipa([(-.62, s_ * .8, 1.0), (-.62, s_ * .8, 1.95), (-2.25, s_ * .8, 1.95)], .03, hitam()) for s_ in (-1, 1)]; return wadah(q), 32, 28, (2.9, 2.25, 2.95)
@daftar
def pikap_bpk():
    mr = cat('bpk', '#c81e1a'); q = mobil('#c81e1a', L=4.6, l=1.74, h=1.78, hidung=.86, bak=True, r=.35) + rotator(.32, 1.78, 1.2) + tulisan('PEMADAM', .17, A.bahan('tplk', '#ffe14d', .5), .40, .50, .885); q += [A.tabung(.42, 1.25, (-.85, .32, 1.28), A.bahan('tgair', '#f1f3f3', .35, lapis=.5), 22, .06, putar=(0, -pi / 2, 0)), A.kotak((.5, .42, .40), (-1.75, -.42, 1.05), A.bahan('msnp', '#e9a91e', .4), .05, 3), A.tabung(.12, .26, (-1.42, -.42, 1.05), A.bahan('kuningan', '#d2a63c', .25, .9), 14, putar=(0, pi / 2, 0)), A.tabung(.30, .14, (-.95, -.45, .98), A.bahan('gulsel', '#e9e2cf', .8, benjol=.3), 20), A.tabung(.27, .13, (-.95, -.45, 1.12), A.bahan('gulsel2', '#cf4a2a', .8, benjol=.3), 20)] + [A.pipa([(x, s_ * .80, .95), (x, s_ * .80, 1.62), (x, 0, 1.70), (x, -s_ * .80, 1.62)], .024, krom()) for x in (-2.2, -.62) for s_ in (1,)] + [A.bubut([(.05, 0), (.15, .16)], 14, krom(), letak=(.62, .3, 1.95), putar=(0, pi / 2, 0), tutup=False)]; return wadah(q), 32, 28, (2.8, 2.2, 2.9)
@daftar
def mobil_pusling():
    b = cat('psl', '#2f6fb4'); q = mobil('#f4f5f3', L=5.0, l=1.86, h=2.35, hidung=.6, r=.35) + [A.kotak((4.82, 1.90, .30), (-.02, 0, .72), b, .02), A.kotak((2.7, 1.83, .9), (-1.05, 0, 1.62), cat('mobil', '#f4f5f3'), .05)] + tulisan('PERPUSTAKAAN KELILING', .15, A.bahan('tpsl', '#1f4f8f', .5), -1.05, 1.92, .925) + tulisan('ayo baca', .16, A.bahan('tpsk', '#ffe14d', .5), -1.0, .66, .955); g = random.Random(3)
    for s_ in (-1, 1):
        q += [A.kotak((2.0, .04, .5), (-1.05, s_ * .93, 1.38), kayu('#8c6239'), .005)]
        for i in range(26): w = g.choice(['#d8432f', '#2f8f5a', '#f2c51d', '#7a3a7a', '#1f8fb4', '#f4f1e6', '#e8842b']); t = g.uniform(.17, .22); q.append(A.kotak((.045, .05, t), (-1.95 + .036 * 2 * (i % 26), s_ * .955, 1.26 + t / 2 + (.0 if i % 2 else .0)), A.bahan('bku' + w, w, .7), .003))
    return wadah(q), 32, 28, (3.0, 2.35, 3.35)
KENDARAAN2 = ['mobil_polisi', 'motor_polisi', 'truk_damkar', 'ambulans', 'mobil_satpol', 'mobil_dishub', 'truk_sampah', 'angkot', 'bus_karyawan', 'bus_sekolah', 'sepeda_a', 'sepeda_b', 'sepeda_c', 'motor_sma', 'motor_sekolah', 'motor_pentol', 'mobil_bpbd', 'pikap_bpk', 'mobil_pusling']


# ---------- benda ----------
def tiangr(t=2.5): return [A.tabung(.035, t, (0, 0, 0), baja('#a9b0b5'), 10)]
def rambu_(n, u=.62, z=2.25): return lambda: (tiangr(z + .1) + [A.bidang(u, u, (0, -.045, z), lblt(n)), A.kotak((u * .5, .02, u * .5), (0, -.02, z), baja('#a9b0b5'), .004)], 40)[1]
for _n in ('sekolah', 'tikungkanan', 'tikungkiri', 'jembatan', 'simpang', 'tiga', 'lampu', 'licin', '40', 'stop', 'zebra', 'masjid'): D['rb' + _n] = rambu_('rb-' + _n)
RAMBU = ['rb' + n for n in ('sekolah', 'tikungkanan', 'tikungkiri', 'jembatan', 'simpang', 'tiga', 'lampu', 'licin', '40', 'stop', 'zebra', 'masjid')]
@daftar
def pospolisi():
    m, b = tembok('#f4f5f3'), tembok('#23406e'); A.kotak((3.0, 2.6, .18), (0, 0, .09), beton(), .02); A.kotak((2.5, 2.1, .95), (0, 0, .65), m, .02); A.kotak((2.52, 2.12, .22), (0, 0, .42), b, 0)
    for x in (-1.2, 1.2):
        for y in (-1.0, 1.0): A.kotak((.11, .11, 1.6), (x, y, 1.9), m, .01)
    for y in (-1.0, 1.0): A.kotak((2.3, .03, 1.1), (0, y, 1.68), A.bahan('kcps', '#9fc3cf', .1, lapis=.6), 0)
    for x in (-1.2, 1.2): A.kotak((.03, 1.9, 1.1), (x, 0, 1.68), A.bahan('kcps', '#9fc3cf', .1, lapis=.6), 0)
    A.kotak((3.2, 2.8, .16), (0, 0, 2.78), b, .03); papanl(2.5, .62, 0, -1.42, 3.05, 'pospol', '#23406e'); A.bubut([(.10, 0), (.10, .14), (.05, .2), (0, .2)], 16, lampu_('#2f6bff', 'issm', 1.2), letak=(0, .4, 2.88)); return 32
@daftar
def sandalmasjid():
    g = random.Random(5); W_ = ['#1f6fb4', '#2a2a2c', '#8a5a34', '#d8432f', '#2f8f5a', '#e9e2d2', '#4a3a6a', '#c9a35c']
    for i in range(26):
        x, y, a = -1.5 + .24 * (i % 13) + g.uniform(-.04, .04), (.16 if i < 13 else -.24) + g.uniform(-.05, .05), g.uniform(-.3, .3) + (g.random() < .15) * 1.4; m = A.bahan('sdl' + W_[i % 8], W_[(i * 5) % 8], .7)
        for s_ in (-1, 1): A.kotak((.075, .215, .022), (x + s_ * .048, y + g.uniform(-.02, .02), .012), m, .01, 2, (0, 0, a)); A.pipa([(x + s_ * .048 - .03, y + .02, .025), (x + s_ * .048, y + .055, .055), (x + s_ * .048 + .03, y + .02, .025)], .006, A.bahan('tldl', '#1b1b1d', .6), 4)
    return 46
def mejal(w='#8c6239', l=1.7, d=.75, z=.78): return [A.kotak((l, d, .05), (0, 0, z), kayu(w), .01)] + [A.kotak((.06, .06, z), (x, y, z / 2), kayu('#6d4a2c'), 0) for x in (-l / 2 + .06, l / 2 - .06) for y in (-d / 2 + .06, d / 2 - .06)]
@daftar
def lapakikan():
    g = random.Random(6); mejal('#9fb0b4', 2.0, .9, .74); A.kotak((1.95, .86, .02), (0, 0, .78), A.bahan('dpis', '#4f8a34', .7), 0); payungm(.0, .55, '#1f6fb4', '#f4f4ef', 1.5, 2.5); papanl(1.5, .36, 0, -.50, .52, 'ikan', '#f4f6f4')
    for i in range(38): w = g.choice(['#8d979c', '#6f7a7d', '#a9b2b4', '#5a5f52', '#9a8a6a']); x, y = -.88 + .098 * (i % 19) + g.uniform(-.02, .02), (-.2 if i < 19 else .2) + g.uniform(-.05, .05); elips((.036, .15, .034), (x, y, .82), A.bahan('ikn' + w, w, .25, .3, lapis=.6), (0, 0, g.uniform(-.25, .25)), 10)
    A.bubut([(.0, 0), (.24, 0), (.28, .34), (.26, .34)], 18, A.bahan('embr', '#d8432f', .4), letak=(1.35, -.1, 0)); A.kotak((.7, .5, .42), (-1.45, .1, .21), A.bahan('sterofom', '#f4f6f6', .9), .03); return 38
@daftar
def lapaksayur():
    g = random.Random(7); A.kotak((2.7, 1.5, .02), (0, 0, .01), A.bahan('trpl', '#2f6fb4', .7, bercak=.2), 0)
    for i, (x, y) in enumerate([(-1.0, .4), (-.35, .42), (.3, .4), (.95, .42), (-1.0, -.3), (-.35, -.32), (.3, -.3), (.95, -.3)]):
        w, r_, n = [('#4f8f2f', .10, 16), ('#d8432f', .05, 26), ('#e8842b', .055, 24), ('#76ad3a', .09, 18), ('#6a3a7a', .06, 20), ('#c9281c', .035, 40), ('#e6d9b0', .06, 22), ('#3f7a2f', .10, 14)][i]; A.bubut([(0, .02), (.24, .02), (.30, .10), (.28, .10)], 14, kayu('#b08a52'), letak=(x, y, 0))
        for k in range(n): a, q = g.uniform(0, 6.28), g.uniform(0, .22); elips((r_, r_ * (1.6 if i in (4, 6) else 1), r_ * .8), (x + q * cos(a), y + q * sin(a), .10 + r_ * .6 + (.22 - q) * .35 * g.random()), A.bahan('syr' + w, w, .7), (0, 0, a), 8)
    return 40
@daftar
def lapakbuah():
    g = random.Random(8); mejal('#8c6239', 2.2, 1.0, .7); payungm(0, .6, '#2f8f3a', '#ffe14d', 1.6, 2.6); papanl(1.5, .36, 0, -.56, .45, 'buah', '#2f8f3a')
    for i, (w, r_, n) in enumerate([('#d9bf72', .035, 90), ('#c8281e', .045, 60), ('#f08a1c', .055, 40), ('#3f7d3a', .13, 6), ('#e9c83a', .05, 34)]):
        x = -.88 + .44 * i
        for k in range(n): a, q = g.uniform(0, 6.28), .19 * math.sqrt(g.random()); elips((r_, r_, r_ * .95), (x + q * cos(a), .0 + 1.6 * q * sin(a), .76 + r_ + (.19 - q) * .9 * g.random()), A.bahan('bh' + w, w, .5, bercak=.3 if w == '#3f7d3a' else 0, warna2='#1f4d22'), (0, 0, a), 9)
    return 38
def gerobakd(n, w, w2, isi=None):
    q = [A.kotak((1.7, .8, .72), (0, 0, .78), tembok(w), .03), A.kotak((1.72, .82, .1), (0, 0, 1.16), tembok(w2), .01), A.kotak((1.0, .7, .55), (-.32, .02, 1.48), A.bahan('kcgr', '#cfe6ea', .1, lapis=.6), .01), A.kotak((2.0, 1.15, .06), (0, 0, 2.28), tembok(w2), .02, putar=(.06, 0, 0))] + [A.kotak((.045, .045, 1.1), (x, y, 1.74), krom(), 0) for x in (-.8, .8) for y in (-.36, .36)] + papanl(1.5, .37, 0, -.52, 2.06, n, w2) + [o for x in (-.45, .45) for o in (A.tabung(.27, .07, (x, -.42, .28), hitam(), putar=(pi / 2, 0, 0)), A.tabung(.27, .07, (x, .47, .28), hitam(), putar=(pi / 2, 0, 0)))] + [A.pipa([(.85, s_ * .3, .95), (1.25, s_ * .3, 1.0)], .025, kayu()) for s_ in (-1, 1)]; isi and isi(); return 38
@daftar
def gerobakbakso():
    def isi(): A.bubut([(0, 0), (.24, .02), (.25, .24), (.22, .24), (0, .22)], 18, krom(), letak=(.48, 0, 1.21)); g = random.Random(3); [elips((.05,) * 3, (.48 + g.uniform(-.15, .15), g.uniform(-.15, .15), 1.45), A.bahan('bksb', '#b9a08a', .5), seg=8) for _ in range(14)]
    return gerobakd('bakso', '#f4f5f2', '#1f6fb4', isi)
@daftar
def gerobakes():
    def isi(): [A.bubut([(.09, 0), (.10, .28), (.05, .32), (.05, .36), (0, .36)], 14, A.bahan('sirup' + w, w, .1, lapis=.7), letak=(.28 + .22 * i, 0, 1.21)) for i, w in enumerate(('#d8245a', '#2fae4d', '#f2a51c'))]
    return gerobakd('es', '#eafaf8', '#12a3a0', isi)
@daftar
def gerobakgoreng():
    def isi(): A.bubut([(0, .02), (.20, .04), (.30, .12), (.29, .12), (.18, .06), (0, .05)], 20, A.bahan('wajan', '#25272a', .4, .6), letak=(.45, 0, 1.21)); g = random.Random(4); [elips((.06, .05, .03), (.45 + g.uniform(-.16, .16), g.uniform(-.16, .16), 1.32), A.bahan('grg', '#d9932f', .7), seg=8) for _ in range(12)]
    return gerobakd('gorengan', '#fff1c9', '#d8432f', isi)
@daftar
def gerobakmartabak():
    def isi(): A.tabung(.30, .06, (.45, 0, 1.21), A.bahan('wajan', '#25272a', .4, .6), 22); A.tabung(.25, .03, (.45, 0, 1.27), A.bahan('mtb', '#e2a63a', .7), 22)
    return gerobakd('martabak', '#c8281e', '#ffd23f', isi)
@daftar
def mejawadai():
    g = random.Random(9); mejal('#8c6239', 2.4, .9, .76); A.kotak((2.42, .92, .3), (0, 0, .62), A.bahan('tplk', '#d8432f', .8), .01); papanl(1.8, .44, 0, -.50, .50, 'wadai', '#f7e9c8')
    for i in range(10):
        x, y = -1.0 + .5 * (i % 5), -.2 if i < 5 else .22; w = ['#4f9a3a', '#f2d9a0', '#e58fb0', '#f4f1e6', '#c98a3a', '#7a3a1c', '#e9c83a', '#8fc28a', '#f2a51c', '#ffffff'][i]; A.tabung(.19, .02, (x, y, .79), krom(), 18)
        for k in range(9): a = 6.28 * k / 9; A.kotak((.075, .055, .045), (x + .12 * cos(a) * (k > 0), y + .12 * sin(a) * (k > 0), .83), A.bahan('wd' + w, w, .6), .008, putar=(0, 0, a))
    return 40
@daftar
def tendaposyandu():
    m = krom(); [A.tabung(.035, 2.3, (x, y, 0), m, 10) for x in (-2.2, 2.2) for y in (-1.6, 1.6)]; k = A.bahan('tdps', '#e46a9a', .75); atap_pelana(4.4, 3.2, 2.3, .9, k, .25); papanl(2.6, .64, 0, -1.78, 2.35, 'posyandu', '#ffffff'); T = tembok('#ffffff')
    A.kotak((1.7, .7, .05), (-.9, .5, .75), T, .01); [A.kotak((.05, .05, .74), (x, y, .37), m, 0) for x in (-1.65, -.15) for y in (.22, .78)]; [A.kotak((.42, .42, .05), (x, -.35, .44), A.bahan('krpl', '#2f8fb4', .5), .02) for x in (-1.6, -1.0, -.4)]; [A.kotak((.42, .05, .42), (x, -.12, .68), A.bahan('krpl', '#2f8fb4', .5), .02) for x in (-1.6, -1.0, -.4)]
    A.pipa([(1.3, .2, 0), (1.3, .2, 1.9), (.7, .2, 1.9)], .03, kayu()); A.pipa([(.7, .2, 1.9), (.7, .2, 1.35)], .01, krom()); A.bubut([(.0, 0), (.16, .03), (.22, .16), (.20, .16)], 16, A.bahan('srg', '#3f8fd0', .8), letak=(.7, .2, 1.05)); return 30
@daftar
def tikarhidang():
    A.kotak((6.2, 1.9, .02), (0, 0, .01), A.bahan('tikarp', '#b5402c', .95), 0); [A.kotak((.2, 1.9, .022), (-2.8 + .8 * i, 0, .012), A.bahan('tikarp2', '#e0b44a', .95), 0) for i in range(8)]
    for i in range(7): x = -2.6 + .87 * i; A.tabung(.20, .02, (x, 0, .03), tembok('#ffffff'), 18); [A.kotak((.08, .06, .05), (x + .09 * cos(a), .09 * sin(a), .07), A.bahan('wdh' + str((i + k) % 4), ['#4f9a3a', '#f2d9a0', '#e58fb0', '#c98a3a'][(i + k) % 4], .6), .01) for k, a in enumerate([6.28 * j / 6 for j in range(6)])]; A.tabung(.035, .09, (x + .32, .2, .02), A.bahan('glst', '#c98a4a', .1, lapis=.7), 10); A.tabung(.035, .09, (x + .32, -.2, .02), A.bahan('glst', '#c98a4a', .1, lapis=.7), 10)
    return 34
@daftar
def pompaapi():
    A.kotak((.9, .6, .06), (0, 0, .12), baja(), .01); A.kotak((.5, .42, .42), (-.1, 0, .38), A.bahan('msnp', '#d8281e', .4), .05, 3); A.tabung(.12, .3, (.26, 0, .36), A.bahan('kuningan', '#d2a63c', .25, .9), 16, putar=(0, pi / 2, 0)); A.pipa([(.42, 0, .36), (.8, .1, .18), (1.5, .4, .06), (2.2, .2, .05)], .045, A.bahan('selangapi', '#e9e2cf', .8, benjol=.2)); A.pipa([(.26, .1, .36), (.2, .7, .15), (-.4, 1.4, .05), (-1.2, 1.8, .05)], .055, A.bahan('selanghisap', '#2a2c30', .6)); [A.pipa([(x, -.32, .14), (x, -.32, .72), (x, .32, .72), (x, .32, .14)], .018, krom()) for x in (-.4, .36)]; return 44
@daftar
def tanggalistrik():
    m = A.bahan('tgal', '#d9a02a', .5); [A.pipa([(x, -1.5, 0), (x, -.1, 6.2)], .035, m) for x in (-.22, .22)]; [A.pipa([(-.22, -1.5 + 1.4 * i / 17, 6.2 * i / 17), (.22, -1.5 + 1.4 * i / 17, 6.2 * i / 17)], .02, m) for i in range(1, 17)]; A.kotak((.6, .4, .3), (.9, -1.4, .15), A.bahan('ktkal', '#c22a1a', .5), .03); return 28
@daftar
def apilahan():
    g = random.Random(11); A.bubut([(1.5, .005), (0, .012)], 24, A.bahan('hangus', '#1d1a17', .98, bercak=.5, warna2='#3a332b', skala=8), tutup=False); [A.pipa([(x, y, 0), (x + g.uniform(-.2, .2), y + g.uniform(-.2, .2), g.uniform(.2, .6))], .012, A.bahan('rantinghg', '#26211c', .95), 4) for x, y in [(g.uniform(-1.2, 1.2), g.uniform(-1.2, 1.2)) for _ in range(40)]]; return 34
@daftar
def halte():
    m = baja('#c9d0d4'); q = [A.kotak((4.6, 1.8, .16), (0, 0, .08), beton(), .02), A.kotak((4.8, 2.0, .10), (0, .05, 2.62), tembok('#1f5fa8'), .02, putar=(-.05, 0, 0)), A.kotak((3.8, .42, .06), (0, .35, .56), kayu('#a9764a'), .01), A.kotak((4.2, .03, 1.3), (0, .74, 1.55), A.bahan('kchl', '#bcd6df', .1, lapis=.6), 0)] + [A.tabung(.045, 2.5, (x, y, .16), m, 10) for x in (-2.15, 2.15) for y in (-.6, .76)] + [A.kotak((.06, .36, .4), (x, .35, .36), m, 0) for x in (-1.6, 0, 1.6)] + papanl(1.9, .46, 0, -.86, 2.62, 'halte', '#1f5fa8'); return 32
@daftar
def pangkalanojek():
    q = [A.kotak((3.4, 2.2, .12), (0, 0, .06), beton(), .01)] + [A.kotak((.1, .1, 2.4), (x, y, 1.2), kayu('#6d4a2c'), .01) for x in (-1.5, 1.5) for y in (-.95, .95)] + atap_pelana(3.4, 2.3, 2.4, .8, seng('#2f7a4f'), .4) + [A.kotak((2.6, .5, .07), (0, .55, .5), kayu('#a9764a'), .01)] + [A.kotak((.08, .45, .46), (x, .55, .25), kayu('#6d4a2c'), 0) for x in (-1.1, 1.1)] + papanl(2.2, .54, 0, -1.55, 2.35, 'ojek', '#2f8f3a'); e = wadah(buatmotor('#26282c')); e.location = (-2.9, -.3, 0); e.rotation_euler.z = -1.2; e = wadah(buatmotor('#c62a24')); e.location = (2.8, -.2, 0); e.rotation_euler.z = -1.7; return 32
@daftar
def tendaposko():
    k = A.bahan('tdpk', '#e8741c', .8); m = krom(); [A.tabung(.04, 2.2, (x, y, 0), m, 10) for x in (-2.5, 2.5) for y in (-1.8, 1.8)]; atap_pelana(5.0, 3.6, 2.2, 1.0, k, .25); A.kotak((5.0, .03, 1.9), (0, 1.8, 1.15), k, 0); papanl(3.0, .78, 0, -1.98, 2.35, 'posko', '#1f2b45'); A.kotak((1.8, .7, .05), (-.9, -.3, .75), kayu('#c9b08a'), .01); [A.kotak((.05, .05, .74), (x, y, .37), m, 0) for x in (-1.7, -.1) for y in (-.6, 0)]; A.kotak((.36, .3, .22), (-1.2, -.3, .9), A.bahan('rdio', '#25282d', .5), .02); A.pipa([(-1.32, -.3, 1.0), (-1.32, -.3, 1.5)], .008, krom()); [A.tabung(.20, .55, (1.2 + .5 * i, .2, 0), A.bahan('jrgn', '#2f6fb4', .4), 14) for i in range(3)]; A.tabung(.30, .16, (1.4, -.7, 0), A.bahan('gulsel', '#e9e2cf', .8, benjol=.3), 20); return 28
@daftar
def menarabts():
    t = 40.0; mr, pt = A.bahan('mnr', '#d23a2a', .6), A.bahan('mnp', '#eef0ee', .6); A.kotak((5.4, 5.4, .3), (0, 0, .15), beton(), .02); lb = lambda z: 1.7 - 1.25 * z / t
    for i in range(8):
        z0, z1 = t * i / 8, t * (i + 1) / 8; m = mr if i % 2 == 0 else pt; a, b_ = lb(z0), lb(z1); S_ = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
        for k in range(4): (x, y), (u, v) = S_[k], S_[(k + 1) % 4]; A.pipa([(x * a, y * a, z0), (x * b_, y * b_, z1)], .10, m, 6); A.pipa([(x * a, y * a, z0), (u * b_, v * b_, z1)], .045, m, 4); A.pipa([(u * a, v * a, z0), (x * b_, y * b_, z1)], .045, m, 4); A.pipa([(x * b_, y * b_, z1), (u * b_, v * b_, z1)], .055, m, 4)
    for z in (33, 37):
        for k in range(3): c, s_ = cos(k * 2.094), sin(k * 2.094); A.kotak((.35, .9, 2.0), (1.1 * c, 1.1 * s_, z), pt, .03, putar=(0, 0, k * 2.094))
    A.bubut([(0, 0), (.55, .04), (.6, .24)], 20, pt, letak=(-.9, -.9, 27), putar=(pi / 2, 0, -.6)); A.pipa([(0, 0, t), (0, 0, t + 2.6)], .05, mr); A.bubut([(.0, 0), (.22, .1), (.22, .3), (0, .4)], 12, lampu_('#ff3a2a', 'lmnr', 1.5), letak=(0, 0, t + 2.5)); A.kotak((1.6, 1.0, 1.7), (2.9, -1.6, 1.15), baja('#dfe4e6'), .03); return 13
LAPAK2 = ['pospolisi', 'sandalmasjid', 'lapakikan', 'lapaksayur', 'lapakbuah', 'gerobakbakso', 'gerobakes', 'gerobakgoreng', 'gerobakmartabak', 'mejawadai', 'tendaposyandu', 'tikarhidang', 'pompaapi', 'tanggalistrik', 'apilahan', 'halte', 'pangkalanojek', 'tendaposko', 'menarabts']
