# ---------- kendaraan (menghadap +x) ----------
def cat(n, w, k=.32, l=.7): return A.bahan('cat-' + n + w, w, k, lapis=l)
def hitam(): return A.bahan('karet', '#17181a', .75)
def krom(): return A.bahan('krom', '#d5d8dc', .22, 1)
def gelapk(): return A.bahan('kacagelap', '#16222b', .08, lapis=.8)
def lampuk(): return A.bahan('lampudepan', '#fdfbef', .15, nyala=.6)
def lampum(): return A.bahan('lampubelakang', '#c81a16', .3, nyala=.35)


def elips(uk, letak, m, putar=(0, 0, 0), seg=28):
    o = A.bubut([(sin(pi * i / 14), -cos(pi * i / 14)) for i in range(15)], seg, m, letak=letak, putar=putar); o.scale = uk; return o


def roda(x, y, r, l, bintang=5, w=None):
    q = [A.bubut([(r * .55, -l / 2), (r * .93, -l / 2), (r, -l * .3), (r, l * .3), (r * .93, l / 2), (r * .55, l / 2)], 30, hitam(), letak=(x, y, r), putar=(pi / 2, 0, 0)), A.tabung(r * .6, l * .7, m=w or krom(), letak=(x, y + l * .35, r), putar=(pi / 2, 0, 0))]
    return q


def wadah(q):
    e = bpy.data.objects.new('wadah', None); s.collection.objects.link(e)
    for o in q:
        if o.parent is None: o.parent = e
    return e


def buatmotor(w='#d42a22', w2='#f4f2ec', kotakb=None):
    m, m2, h = cat('motor', w), cat('motor', w2), hitam(); q = roda(.64, 0, .285, .1) + roda(-.6, 0, .285, .11); K_ = A.kotak
    q += [K_((.075, .36, .6), (.37, 0, .66), m, .03, 3, (0, -.32, 0)), K_((.05, .27, .5), (.415, 0, .68), m2, .02, 2, (0, -.32, 0)), elips((.17, .15, .115), (.45, 0, 1.0), m), elips((.06, .1, .065), (.585, 0, .985), lampuk()), K_((.46, .3, .07), (.12, 0, .33), h, .02), K_((.66, .27, .3), (-.38, 0, .56), m, .09, 3, (0, .1, 0)), K_((.3, .2, .16), (-.68, 0, .68), m, .07, 3, (0, .25, 0)), K_((.74, .27, .1), (-.33, 0, .775), A.bahan('jok', '#1d1d20', .55), .045, 3, (0, .04, 0)), K_((.04, .16, .06), (-.84, 0, .7), lampum(), .015), K_((.34, .2, .22), (-.42, 0, .33), A.bahan('mesin', '#5a5e63', .4, .6), .03), A.tabung(.05, .5, (-.35, -.19, .3), krom(), putar=(0, -pi / 2 - .12, 0)), K_((.02, .2, .13), (-.87, 0, .52), h, .006)]
    q += [A.pipa([(.3, -.34, 1.03), (.36, -.2, 1.05), (.37, 0, 1.04), (.36, .2, 1.05), (.3, .34, 1.03)], .016, krom()), A.pipa([(.64, 0, .285), (.45, 0, .9)], .035, krom())]
    for t in (-1, 1): q += [A.pipa([(.3, .34 * t, 1.03), (.27, .43 * t, 1.02)], .022, h), A.pipa([(.33, .24 * t, 1.05), (.3, .3 * t, 1.24)], .008, h), elips((.015, .07, .045), (.3, .31 * t, 1.27), h), A.pipa([(.64, .06 * t, .285), (.56, .06 * t, .6)], .022, krom())]
    q += [A.pipa([(.64 + .33 * cos(a), 0, .285 + .33 * sin(a)) for a in [radians_(d) for d in range(20, 150, 12)]], .055, m)]
    if kotakb: q += [K_((.44, .46, .36), (-.74, 0, 1.05), A.bahan('boks' + kotakb, kotakb, .5), .03), K_((.46, .48, .05), (-.74, 0, 1.24), A.bahan('tutupboks', '#f3f0e6', .5), .02), K_((.45, .2, .16), (-.74, 0, 1.06), A.bahan('labelboks', '#f7e6b0', .5), .004)]
    return q


def radians_(d): return d * pi / 180


def helm(b, r, w='#f3f1ea'):
    import tokoh as K
    h = r.pose.bones['head']; p = (r.matrix_world @ h.head).lerp(r.matrix_world @ h.tail, .62); m = cat('helm', w); a = A.bubut([(sin(pi * i / 16) * .148, -cos(pi * i / 16) * .15) for i in range(6, 17)], 30, m, letak=(p.x, p.y + .012, p.z + .012), tutup=False); a.scale = (1, 1.12, 1.04)
    v = A.bubut([(sin(pi * i / 16) * .15, -cos(pi * i / 16) * .15) for i in range(6, 10)], 30, gelapk(), letak=(p.x, p.y - .012, p.z + .005), tutup=False); v.scale = (.94, 1.1, 1.02); K.tempel(a, r, 'head'); K.tempel(v, r, 'head'); return [a, v]


def pengendara(nama, w='#f3f1ea', xh=-.2, zh=.9, helmnya=True):
    import tokoh as K, pemeran as P
    b, r, o, kk = P.buat(nama); K.netral(r); q = helm(b, r, w) if helmnya else []
    K.putar(r, 'spine_01', K.X, 7); pdk = nama in P.PENDEK
    for sd, t in (('l', 1), ('r', -1)): K.kaki(r, sd, t, 72, 84, -4, 7 if not pdk else 4); K.tangan(r, sd, t, (15, 40), (2, 20))
    K.jari(r, 50); K.putar(r, 'head', K.X, -4); r.rotation_euler.z = pi / 2; bpy.context.view_layer.update(); p = r.matrix_world @ r.pose.bones['pelvis'].head; r.location = (xh - p.x, -p.y, zh - p.z); bpy.context.view_layer.update()
    return [r] + [x for x in o + [b] + q if x.parent is None]


def bersihkan_tokoh():
    for o in list(bpy.data.objects):
        if o.type in ('ARMATURE', 'EMPTY') and o != al: bpy.data.objects.remove(o)


@daftar
def motor_l(): return wadah(buatmotor('#0f8c84', '#f4f2ec', '#e8702a') + pengendara('pemain_l')), 48, 46, (1.5, .95, 1.75)
@daftar
def motor_p(): return wadah(buatmotor('#0f8c84', '#f4f2ec', '#e8702a') + pengendara('pemain_p', '#f3c14b')), 48, 46, (1.5, .95, 1.75)
@daftar
def motor_a(): return wadah(buatmotor('#c62a24', '#1d1d20') + pengendara('utuh', '#22252b')), 32, 32, (1.5, .95, 1.75)
@daftar
def motor_b(): return wadah(buatmotor('#2b5fb0', '#f4f2ec') + pengendara('acil2', '#d8486a')), 32, 32, (1.5, .95, 1.75)
@daftar
def motor_c(): return wadah(buatmotor('#26282c', '#c9a23a') + pengendara('pns', '#f3f1ea')), 32, 32, (1.5, .95, 1.75)


def gambarkan(P, z0, z1, m, serong=.05, atas=None):
    """prisma dari denah P (x,y) alas z0 ke atap `atas` (denah) z1"""
    import bmesh
    bm = bmesh.new(); a = [bm.verts.new((*p, z0)) for p in P]; b = [bm.verts.new((*p, z1)) for p in (atas or P)]; n = len(P); bm.faces.new(a[::-1]); bm.faces.new(b)
    for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    if serong: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=serong, segments=3, affect='EDGES', profile=.6)
    o = A.dari_bm(bm, 'prisma', m, True); A.datar(o, 40); return o


kt = lambda x0, x1, y: [(x0, -y), (x1, -y), (x1, y), (x0, y)]


def mobil(w, L=4.2, l=1.66, h=1.66, hidung=.95, buritan=.12, kaca0=1.55, bak=False, r=.31, atap=None):
    """L panjang, hidung = panjang kap mesin, kaca0 = condong kaca depan"""
    m = cat('mobil', w, .28, .9); x1, x0 = L / 2, -L / 2; q = []; zb = .92; g = gelapk(); K_ = A.kotak; h_ = hitam(); xc1 = x1 - hidung; xc0 = x0 + buritan if not bak else x0 + 1.75
    q.append(gambarkan(kt(x0, x1, l / 2), .27, zb, m, .13, kt(x0 + .04, x1 - .1, l / 2 - .03)))
    if not bak: q.append(gambarkan(kt(xc1 - .1, x1 - .06, l / 2 - .1), zb - .06, zb + .1, m, .06, kt(xc1 - .1, x1 - .3, l / 2 - .2)))
    a0, a1 = kt(xc0, xc1 + .12, l / 2 - .05), kt(xc0 + .22, xc1 - .62, l / 2 - .2); q.append(gambarkan(a0, zb - .02, h - .05, g, .04, a1)); q.append(gambarkan(kt(xc0 + .17, xc1 - .55, l / 2 - .17), h - .07, h, cat('mobil', atap or w, .28, .9), .03))
    for t in (-1, 1):
        for (xa, xb) in ((xc1 + .1, xc1 - .6), (xc0 + .02, xc0 + .22), ((xc0 + xc1) / 2 + .22, (xc0 + xc1) / 2 + .1)): q.append(A.pipa([(xa, t * (l / 2 - .055), zb), (xb, t * (l / 2 - .19), h - .05)], .04, m))
        q += [K_((.1, .16, .1), (xc1 - .02, t * (l / 2 + .07), zb + .1), m, .03), K_((.07, .34, .15), (x1 - .035, t * (l / 2 - .27), .7), lampuk(), .03), K_((.06, .16, .3), (x0 + .02, t * (l / 2 - .12), .74), lampum(), .02)]
        for xd in ((xc0 + xc1) / 2 + .16, xc1 - .1, xc0 + .5): q.append(K_((.012, .01, .52), (xd, t * (l / 2 - .004), .62), h_, 0))
        for xr in (x1 - .78, x0 + .76): q += roda(xr, t * (l / 2 - .1), r, .2); q.append(A.tabung(r * 1.22, .03, (xr, t * (l / 2 - .0) + .015, r + .02), h_, putar=(pi / 2, 0, 0)))
    q += [K_((.06, .7, .16), (x1 - .02, 0, .52), h_, .02), K_((.03, .4, .12), (x1 + .01, 0, .42), A.bahan('plat', '#f1f1ee', .5), .004), K_((.03, .4, .12), (x0 - .01, 0, .52), A.bahan('plat', '#f1f1ee', .5), .004), K_((.08, l - .1, .14), (x0 + .02, 0, .36), h_, .03)]
    if bak:
        d = A.bahan('bak', '#3b3e42', .7); q += [K_((1.62, l - .12, .05), (x0 + .84, 0, .8), d, 0)] + [K_((1.7, .06, .42), (x0 + .86, t * (l / 2 - .04), 1.0), m, .02) for t in (-1, 1)] + [K_((.06, l - .06, .42), (x0 + .05, 0, 1.0), m, .02)]
    return q


@daftar
def mobil_a(): return wadah(mobil('#eceef0')), 32, 28, (2.75, 2.15, 2.75)
@daftar
def mobil_b(): return wadah(mobil('#7c1f24', hidung=.9)), 32, 28, (2.75, 2.15, 2.75)
@daftar
def mobil_c(): return wadah(mobil('#3d4650', L=4.5, l=1.78, h=1.8, hidung=1.05, r=.36)), 32, 28, (2.75, 2.15, 2.75)
@daftar
def taksi(): return wadah(mobil('#f1b51c', L=4.3, l=1.68, h=1.95, hidung=.35, r=.32, atap='#f6e9b8') + [A.kotak((.5, .3, .16), (.7, 0, 2.02), A.bahan('tandataksi', '#f7f4ea', .4), .03)]), 32, 28, (2.75, 2.15, 2.85)
@daftar
def pikap():
    q = mobil('#f3f3f0', L=4.6, l=1.72, h=1.76, hidung=.9, bak=True); g = random.Random(4); kr = A.bahan('karungbk', '#c9a368', .9, bercak=.3); hj = A.bahan('sayurbk', '#5f8f35', .8, ragam=.3)
    for i in range(11): q.append(A.bantal(.5, .74, .24, kr if i % 3 else hj, (-2.1 + .5 * (i % 4) + g.uniform(-.04, .04), -.45 + .45 * (i % 3), .95 + .17 * (i // 4)), (0, 0, g.uniform(-.2, .2)), 8))
    return wadah(q), 32, 28, (2.9, 2.25, 2.85)


@daftar
def truk():
    m = cat('truk', '#d9b31f'); q = []; K_ = A.kotak; g = gelapk(); d = A.bahan('sasis', '#24262a', .7); ky = A.bahan('kayubak', '#2f7d6e', .7, bercak=.3); q += [gambarkan(kt(1.55, 3.1, 1.02), .62, 2.25, m, .12, kt(1.6, 2.85, .95)), K_((.05, 1.66, .62), (3.0, 0, 1.78), g, .02, 2, (0, -.16, 0)), K_((6.1, .9, .22), (0, 0, .68), d, .02), K_((.1, 2.05, .3), (3.12, 0, .62), d, .03), K_((.06, 1.5, .3), (3.1, 0, 1.12), d, .02)]
    for t in (-1, 1):
        q += [K_((.8, .03, .55), (2.35, t * 1.005, 1.8), g, .01, 2, (t * -.06, 0, 0)), K_((.06, .3, .18), (3.12, t * .78, .92), lampuk(), .02), K_((.05, .2, .16), (-3.05, t * .85, .72), lampum(), .01), K_((4.5, .06, .85), (-.8, t * 1.08, 1.35), ky, .01)]
        for i in range(6): q.append(K_((.07, .05, .9), (-2.95 + i * .86, t * 1.13, 1.36), cat('truk', '#e8e2cf'), .008))
        for x in (2.35, -1.4, -2.35): q += roda(x, t * .92, .46, .28)
    q += [K_((4.5, 2.2, .1), (-.8, 0, .92), ky, .01), K_((.06, 2.2, .9), (1.42, 0, 1.4), ky, .01), K_((.06, 2.2, .85), (-3.03, 0, 1.36), ky, .01)]; q.append(gambarkan(kt(-3.0, 1.38, 1.05), 1.3, 2.15, A.bahan('terpal', '#2c62a8', .55, bercak=.25), .22, kt(-2.75, 1.1, .7))); return wadah(q), 32, 26, (3.8, 3.0, 3.6)


@daftar
def bus():
    m = cat('bus', '#e9ecef'); b2 = cat('bus', '#1f9a8d'); q = [gambarkan(kt(-4.6, 4.6, 1.2), .42, 3.0, m, .16, kt(-4.55, 4.35, 1.12)), A.kotak((9.0, 2.42, .34), (0, 0, .95), b2, .02), A.kotak((.05, 2.0, 1.0), (4.52, 0, 2.05), gelapk(), .02, 2, (0, -.09, 0)), A.kotak((3.0, 1.7, .16), (-.6, 0, 3.04), m, .05)]
    for t in (-1, 1):
        q += [A.kotak((8.1, .03, .82), (-.15, t * 1.17, 2.2), gelapk(), .01, 2, (t * -.03, 0, 0)), A.kotak((.05, .36, .2), (4.58, t * .85, .8), lampuk(), .02), A.kotak((.05, .2, .4), (-4.6, t * .98, 1.1), lampum(), .02)] + [A.kotak((.07, .035, .84), (-3.4 + i * 1.3, t * 1.178, 2.2), m, 0) for i in range(6)]
        for x in (3.0, -2.6): q += roda(x, t * 1.02, .48, .3)
    return wadah(q), 32, 24, (5.1, 3.9, 4.9)


KENDARAAN = ['motor_a', 'motor_b', 'motor_c', 'mobil_a', 'mobil_b', 'mobil_c', 'taksi', 'pikap', 'truk', 'bus']
PEMAIN = ['motor_l', 'motor_p']


# ---------- bangunan ----------
def tembok(w='#f2efe6'): return A.bahan('tbk' + w, w, .82, bercak=.12, warna2='#cfc8b8', skala=1.4)
def atapm(w='#b5402c', k=.5): return A.bahan('atp' + w, w, k, bercak=.3, skala=1.8, ragam=.09)
def kayu(w='#5b4030'): return A.bahan('kyu' + w, w, .7, bercak=.45, serat=(1.4, 1.4, 14), skala=3, ragam=.12)
def bukaan(w='#8fc4d6'): return A.bahan('jdl' + w, w, .12, lapis=.7)


def atap_limas(w, d, z, h, m, lebih=.8, rata=0, n=None, x=0, y=0, tepi='#f4f1e8'):
    """atap limas/perisai bertingkat halus; rata = panjang bubungan datar (0 = otomatis)"""
    q = []; W2, D2 = w / 2 + lebih, d / 2 + lebih; n = n or max(4, round(math.hypot(min(W2, D2), h) / .42)); r = max(0, W2 - D2) if not rata else rata / 2; r2 = max(0, D2 - W2); zl = z
    for i in range(n):
        f, f2 = i / n, (i + 1) / n; g = lambda t: (W2 + (r - W2) * t, D2 + (r2 - D2) * t); a, b = g(f), g(min(1, f2 + .0)); zz = z + h * f
        q.append(gambarkan([(x - a[0], y - a[1]), (x + a[0], y - a[1]), (x + a[0], y + a[1]), (x - a[0], y + a[1])], zz, zz + h / n + .035, m, 0, [(x - b[0] - .001, y - b[1] - .001), (x + b[0] + .001, y - b[1] - .001), (x + b[0] + .001, y + b[1] + .001), (x - b[0] - .001, y + b[1] + .001)]))
    P = [(x - W2, y - D2, z + .05), (x + W2, y - D2, z + .05), (x + W2, y + D2, z + .05), (x - W2, y + D2, z + .05)]; T = [(x - r, y - r2, z + h + .05), (x + r, y - r2, z + h + .05), (x + r, y + r2, z + h + .05), (x - r, y + r2, z + h + .05)]
    for i in range(4): q.append(A.pipa([P[i], T[i]], .085, m, 6))
    if r > .05 or r2 > .05: q.append(A.pipa([T[0], T[2]], .11, m, 6))
    q.append(A.kotak((2 * W2, 2 * D2, .16), (x, y, z - .05), tembok(tepi), .02)); return q


def atap_pelana(w, d, z, h, m, lebih=.7, n=None, x=0, y=0, dinding=None, muka=False):
    """bubungan sejajar x (muka=False) atau sejajar y (muka=True)"""
    q = []; W2, D2 = w / 2 + lebih, d / 2 + lebih
    if muka: W2, D2 = d / 2 + lebih, w / 2 + lebih
    n = n or max(4, round(math.hypot(D2, h) / .42)); t = math.atan2(h, D2); L = math.hypot(D2, h)
    for sd in (-1, 1):
        for i in range(n):
            f = (i + .5) / n; o = A.kotak((2 * W2, L / n + .06, .06), (0, sd * D2 * (1 - f), z + h * f + .04), m, 0, putar=(-sd * (t + .045), 0, 0)); q.append(o)
    q.append(A.pipa([(-W2, 0, z + h + .07), (W2, 0, z + h + .07)], .1, m, 6)); pm = dinding or tembok(); a = D2 - lebih
    for sx in (-1, 1): q.append(gambarkan([(sx * (W2 - lebih) - .07, -a), (sx * (W2 - lebih) + .07, -a), (sx * (W2 - lebih) + .07, a), (sx * (W2 - lebih) - .07, a)], z - .1, z + h * (1 - lebih / D2 * .4), pm, 0, [(sx * (W2 - lebih) - .07, -.02), (sx * (W2 - lebih) + .07, -.02), (sx * (W2 - lebih) + .07, .02), (sx * (W2 - lebih) - .07, .02)]))
    e = bpy.data.objects.new('atap', None); s.collection.objects.link(e)
    for o in q: o.parent = e
    e.location = (x, y, 0); e.rotation_euler.z = pi / 2 if muka else 0; return [e]


def jendela(x, y, z, l=1.1, t=1.2, m=None, bk='#f7f5ee', sisi=0, daunj=2):
    q = [A.kotak((l + .16, .1, t + .16), (x, y, z), tembok(bk), .015), A.kotak((l, .12, t), (x, y - .01, z), m or bukaan(), .01)] + [A.kotak((.05, .14, t), (x - l / 2 + l * i / daunj, y - .012, z), tembok(bk), 0) for i in range(1, daunj)]
    q.append(A.kotak((l + .3, .3, .06), (x, y - .1, z - t / 2 - .1), tembok(bk), .01)); return q


def pintu(x, y, z, l=1.0, t=2.1, w='#7a4a2c'): return [A.kotak((l + .18, .1, t + .1), (x, y, z + t / 2), tembok(), .015), A.kotak((l, .13, t), (x, y - .01, z + t / 2), kayu(w), .015), A.kotak((.05, .08, .05), (x + l * .36, y - .09, z + t * .48), krom(), .01)]


def gedung(w, d, h, m, x=0, y=0, z=.35, alas=True):
    q = [A.kotak((w, d, h), (x, y, z + h / 2), m, .03)]
    if alas: q.append(A.kotak((w + .7, d + .7, z), (x, y, z / 2), A.bahan('alas', '#a9a297', .9, bercak=.2), .03))
    return q


def teras(x0, x1, y0, y1, z, h, n, m, lt='#c9c2b3', r=.11):
    q = [A.kotak((x1 - x0, y1 - y0, z), ((x0 + x1) / 2, (y0 + y1) / 2, z / 2), A.bahan('teras' + lt, lt, .6), .03)]
    for i in range(n): xx = x0 + .2 + (x1 - x0 - .4) * i / (n - 1); q += [A.kotak((2 * r, 2 * r, h), (xx, y0 + .2, z + h / 2), m, .02), A.kotak((2.9 * r, 2.9 * r, .3), (xx, y0 + .2, z + .15), m, .02)]
    return q


def bendera(x, y, t=6.5, k=1):
    q = [A.tabung(.045, t, (x, y, 0), A.bahan('tiangb', '#eceae4', .4, .3)), A.kotak((.9, .9, .3), (x, y, .15), tembok(), .03)]
    import bmesh
    for j, w in ((0, '#d01f26'), (1, '#f7f7f5')):
        bm = bmesh.new(); V = [[bm.verts.new((i * .13 * k, .1 * sin(i * .8) * (i / 9), -a * .46 * k)) for i in range(10)] for a in (j, j + 1)]
        for i in range(9): bm.faces.new((V[0][i], V[0][i + 1], V[1][i + 1], V[1][i]))
        q.append(A.dari_bm(bm, 'kain', A.bahan('bdr' + w, w, .8), True, letak=(x + .04, y, t - .1)))
    return q


def papan_nama(x, y, z, l, t, w='#1d6b4a', w2='#f6f3e8', kaki=True, baris=2):
    q = [A.kotak((l, .1, t), (x, y, z), A.bahan('papan' + w, w, .5), .02)] + [A.kotak((l * (.74 - .2 * i), .02, t * .13), (x, y - .06, z + t * (.2 - .32 * i)), A.bahan('hrf' + w2, w2, .5), 0) for i in range(baris)]
    if kaki: q += [A.tabung(.05, z + t / 2, (x + s_ * l * .42, y + .06, 0), A.bahan('tiangb', '#eceae4', .4, .3)) for s_ in (-1, 1)]
    return q


def pagar_(x0, x1, y, m, h=.9, pintu_=None, n=None):
    n = n or int((x1 - x0) / .28); q = []
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        if pintu_ and pintu_[0] < x < pintu_[1]: continue
        q.append(A.kotak((.05, .05, h), (x, y, h / 2), m, 0))
    for a, b in ([(x0, pintu_[0]), (pintu_[1], x1)] if pintu_ else [(x0, x1)]): q += [A.kotak((b - a, .06, .07), ((a + b) / 2, y, z), m, 0) for z in (h * .25, h * .85)]
    return q


def pot(x, y, r=.45, bn=1, m=None): o = H.semak(r, 150, .16, .08, m or daun('dpot', '#4b7a2d', '#8fae45'), benih=bn); o.location = (x, y, .2); return [o]


BIRU, MERAH, HIJAU, COKLAT = '#2f73b8', '#b5402c', '#2f7d57', '#7d4a34'


def kantor_(w=13, d=7, warna='#f1ead4', atp=BIRU, lis='#7c2f3a', camat=False):
    m = tembok(warna); q = gedung(w, d, 3.3, m) + atap_limas(w, d, 3.7, 2.2, atapm(atp), .9); y = -d / 2
    n = 4 if not camat else 6
    for i in range(n):
        x = -w / 2 + w * (i + .5) / n
        if abs(x) > 1.6: q += jendela(x, y - .03, 2.0, 1.5, 1.25, daunj=3)
    q += pintu(-.55, y - .03, .35, .95, 2.2, '#3a5f8a') + pintu(.55, y - .03, .35, .95, 2.2, '#3a5f8a') + [A.kotak((w + .02, .06, .5), (0, y - .02, .62), tembok(lis), 0)] + teras(-2.6, 2.6, y - 2.6, y, .35, 3.0, 2 if not camat else 4, tembok('#ffffff')) + atap_pelana(4.6, 3.2, 3.45, 1.35, atapm(atp), .5, x=0, y=y - 1.25, muka=True)
    q += bendera(-w * .36, y - 4.4, 7) + papan_nama(w * .32, y - 4.2, 1.35, 3.6, 1.3) + pot(-3.4, y - 1, .45, 3) + pot(3.4, y - 1, .45, 4); return q


@daftar
def kdesa(): kantor_(); return [22, -50, -18, 18, 50]
@daftar
def kdesa2(): kantor_(12, 7, '#e9f0e0', MERAH, '#3f7a4c'); return [22, -50, -18, 18, 50]
@daftar
def kcamat(): kantor_(20, 9, '#f4efe2', MERAH, '#8a4a34', True); return [22, -50, -18, 18, 50]
@daftar
def kantor(): kantor_(18, 8, '#f3f3ee', '#4d5a66', '#4a6f8f', True); return [22, -50, -18, 18, 50]


@daftar
def sekolah():
    m = tembok('#f3e6b8'); w = 24; q = gedung(w, 6.5, 3.2, m) + atap_limas(w, 8.6, 3.6, 2.2, atapm('#b5402c'), .5, y=-.9)
    for k in range(3):
        x = -8 + 8 * k; q += pintu(x - 2.8, -3.28, .35, 1.0, 2.1, '#a33a2c') + jendela(x - .4, -3.28, 2.0, 1.9, 1.15, daunj=4) + jendela(x + 2.2, -3.28, 2.0, 1.9, 1.15, daunj=4)
    q += [A.kotak((w + .02, .05, .7), (0, -3.27, .72), tembok('#b8453a'), 0)] + teras(-12.2, 12.2, -5.2, -3.2, .32, 3.1, 7, tembok('#ffffff'), r=.09) + bendera(0, -10, 7.5) + papan_nama(8.6, -10.6, 1.5, 4.4, 1.4, '#8a2f2a')
    q += [A.kotak((26, 6.6, .06), (0, -9.4, .03), A.bahan('lapangan', '#b9b1a2', .95, bercak=.25), 0)] + pot(-9, -6.4, .5, 5) + pot(9, -6.4, .5, 6); return [22, -50, -18, 18, 50]


def kubah(r, z, m, x=0, y=0, emas=True):
    q = [A.bubut([(r * .96, 0), (r * 1.05, r * .28), (r, r * .62), (r * .74, r * 1.02), (r * .36, r * 1.28), (.02, r * 1.46)], 36, m, letak=(x, y, z)), A.tabung(r * .98, .25, (x, y, z - .2), tembok('#ffffff'))]
    if emas: g = A.bahan('emas', '#e2b13c', .25, 1); q += [A.tabung(.05, r * .7, (x, y, z + r * 1.4), g), elips((.14 * r, .14 * r, .14 * r), (x, y, z + r * 1.62), g), A.bubut([(.16 * r + .03 * cos(a), .03 * sin(a)) for a in [2 * pi * i / 8 for i in range(8)]], 20, g, letak=(x, y, z + r * 2.0), putar=(pi / 2, 0, 0))]
    return q


def menara(x, y, t, r, m, m2, z=0):
    q = [A.bubut([(r, 0), (r, t * .55), (r * .92, t * .56), (r * .92, t * .74)], 8, m, letak=(x, y, z)), A.tabung(r * 1.45, .25, (x, y, z + t * .55), m2, 16), A.tabung(r * 1.35, .22, (x, y, z + t * .74), m2, 16)] + [A.kotak((.1, .1, t * .1), (x + r * .8 * cos(a), y + r * .8 * sin(a), z + t * .8), m, 0) for a in [pi * i / 4 for i in range(8)]]
    q += [A.tabung(r * 1.05, .18, (x, y, z + t * .85), m2, 16), A.bubut([(r * .95, 0), (r * .8, r * .8), (r * .3, r * 2.0), (.02, r * 2.9)], 20, m2, letak=(x, y, z + t * .86)), A.tabung(.04, r * 1.4, (x, y, z + t * .86 + r * 2.7), A.bahan('emas', '#e2b13c', .25, 1))]; return q


def lengkung(x, y, z, l, t, m):
    import bmesh
    P = [(-l / 2, 0), (l / 2, 0), (l / 2, t - l * .5)] + [(l / 2 * cos(a), t - l * .5 + l * .62 * sin(a)) for a in [pi * i / 10 for i in range(1, 10)]] + [(-l / 2, t - l * .5)]; bm = bmesh.new(); a = [bm.verts.new((p[0], 0, p[1])) for p in P]; b = [bm.verts.new((p[0], .1, p[1])) for p in P]; bm.faces.new(a); bm.faces.new(b[::-1])
    for i in range(len(P)): bm.faces.new((a[i], b[i], b[(i + 1) % len(P)], a[(i + 1) % len(P)]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return A.dari_bm(bm, 'lengkung', m, letak=(x, y, z))


@daftar
def masjid1():
    m = tembok('#f6f4ea'); hj = atapm('#2c7a4b', .35); q = gedung(12, 11, 4.2, m) + atap_limas(12, 11, 4.55, 1.5, atapm('#2f7d57'), .9, n=5) + [A.tabung(2.6, 1.5, (0, 0, 5.6), m, 28)] + kubah(2.5, 7.0, hj) + teras(-5.6, 5.6, -8.1, -5.4, .4, 3.4, 6, m, r=.13) + [A.kotak((11.8, 3.2, .3), (0, -6.8, 3.95), m, .04)]
    for x in (-4.4, -2.2, 2.2, 4.4): q.append(lengkung(x, -5.62, .9, 1.2, 2.5, bukaan('#3f8f6a')))
    q.append(lengkung(0, -5.62, .4, 1.7, 3.0, kayu('#6d4427'))); q += menara(8.2, -4.2, 15, .85, m, hj) + pot(-7, -8, .5, 1); return [22, -50, -18, 18, 50]
@daftar
def masjid2():
    m = tembok('#eef3f4'); b = atapm('#2f73b8', .35); q = gedung(11, 10, 4, m) + atap_limas(11, 10, 4.3, 2.0, atapm('#2f73b8'), .9) + atap_limas(4.4, 4.4, 6.9, 2.6, atapm('#2f73b8'), .5, n=6) + gedung(4.2, 4.2, 1.2, m, 0, 0, 5.8, False) + kubah(.7, 9.4, A.bahan('perakk', '#dfe4e6', .2, .9)) + teras(-5.2, 5.2, -7.4, -4.9, .4, 3.2, 5, m, r=.13) + [A.kotak((11, 3.0, .28), (0, -6.2, 3.7), m, .04)]
    for x in (-3.9, -2.0, 2.0, 3.9): q.append(lengkung(x, -5.12, .9, 1.1, 2.4, bukaan('#5fa8c8')))
    q.append(lengkung(0, -5.12, .4, 1.6, 2.8, kayu('#6d4427'))); q += menara(-7.4, -4, 12.5, .7, m, b); return [22, -50, -18, 18, 50]
@daftar
def langgar():
    m = tembok('#f3f6ea'); q = gedung(7, 6.5, 3, m) + atap_limas(7, 6.5, 3.4, 1.7, atapm('#2f7d57'), .8) + kubah(.85, 4.9, atapm('#3b9a63', .3)) + teras(-3.4, 3.4, -5, -3.2, .35, 2.8, 4, m) + [A.kotak((7.2, 2.2, .2), (0, -4.2, 3.2), atapm('#2f7d57'), .03)]
    for x in (-2.1, 2.1): q.append(lengkung(x, -3.37, .9, 1.0, 1.9, bukaan('#5fa86a')))
    q.append(lengkung(0, -3.37, .35, 1.3, 2.4, kayu('#6d4427'))); return [22, -50, -18, 18, 50]
@daftar
def gereja():
    m = tembok('#f5f1e6'); at = atapm('#8a3b2a'); q = gedung(8, 13, 4.2, m) + atap_pelana(8, 13, 4.5, 3.4, at, .6, muka=True, dinding=m) + gedung(2.8, 2.4, 7.6, m, 0, -7) + atap_limas(2.8, 2.4, 8.0, 3.0, at, .35, x=0, y=-7) + [A.kotak((.14, .14, 1.7), (0, -7, 11.7), tembok('#ffffff'), 0), A.kotak((.9, .14, .14), (0, -7, 12.0), tembok('#ffffff'), 0), lengkung(0, -8.23, .35, 1.5, 2.6, kayu('#6d4427')), lengkung(0, -8.23, 4.6, .9, 1.7, bukaan('#d98f4a'))]
    for x in (-2.7, 2.7): q.append(lengkung(x, -6.55, 1.2, .9, 2.1, bukaan('#5b8fc0')))
    return [22, -50, -18, 18, 50]


@daftar
def puskesmas():
    m = tembok('#f6f8f5'); q = gedung(17, 8, 3.4, m) + atap_limas(17, 8, 3.8, 2.2, atapm('#2f8f7a'), .9) + teras(-3, 3, -7.2, -4, .3, 3.0, 2, tembok('#ffffff'), r=.16) + [A.kotak((6.8, 4, .35), (0, -5.8, 3.45), tembok('#2f8f7a'), .04), A.kotak((1.0, .1, .3), (0, -7.86, 3.45), tembok('#ffffff'), 0), A.kotak((.3, .1, 1.0), (0, -7.88, 3.5), tembok('#ffffff'), 0)]
    for x in (-7, -4.8, 4.8, 7): q += jendela(x, -4.03, 2.0, 1.5, 1.25, daunj=3)
    q += [A.kotak((2.6, .12, 2.4), (0, -4.03, 1.55), bukaan(), .02), A.kotak((17.02, .05, .4), (0, -4.02, .6), tembok('#2f8f7a'), 0)] + bendera(-6.5, -8.6, 7) + papan_nama(6.4, -8.8, 1.4, 3.8, 1.3, '#1f7f8f'); return [22, -50, -18, 18, 50]
@daftar
def rsud():
    m = tembok('#f4f6f6'); q = []
    for lt in range(3): q += gedung(30, 11, 3.6, m, 0, 0, .35 + lt * 3.7, lt == 0) + [A.kotak((30.4, 11.4, .3), (0, 0, .35 + 3.7 * (lt + 1) - .1), tembok('#2f8f7a'), .03)] + [o for i in range(9) for o in (jendela(-13.4 + i * 3.35, -5.53, 2.3 + lt * 3.7, 2.2, 1.5, daunj=3) if not (lt == 0 and 3 <= i <= 5) else [])]
    q += [A.kotak((30.2, 11.2, .9), (0, 0, 11.7), m, .04), A.kotak((9, 5, .5), (0, -8, 4.0), tembok('#2f8f7a'), .05), A.kotak((8, .14, 2.9), (0, -5.54, 1.9), bukaan(), .02), A.kotak((2.2, .2, .7), (0, -5.75, 10.2), tembok('#d02f35'), 0), A.kotak((.7, .22, 2.2), (0, -5.75, 10.2), tembok('#d02f35'), 0)] + [A.kotak((.4, .4, 3.6), (x, -10.1, 1.9), m, .03) for x in (-4, 4)] + bendera(-11, -10, 8); return [22, -50, -18, 18, 50]


def barang_tumpuk(x, y, z, l, d, bn):
    g = random.Random(bn); W_ = ['#d9452f', '#f0b429', '#6aa33a', '#8f4a9a', '#e8772a', '#c9d15a', '#f3ead2', '#7a4a2c']; q = []
    for i in range(3):
        w = g.choice(W_); m = A.bahan('brg' + w, w, .55, ragam=.2)
        for k in range(12): q.append(elips((.1, .1, .09), (x - l / 2 + l * (i + .2 + .6 * g.random()) / 3, y + g.uniform(-d * .4, d * .4), z + .06 + g.random() * .1), m, seg=10))
    return q


def lapak_(terpal, bn, l=3):
    m = kayu('#8a6a48'); t = A.bahan('trp' + terpal, terpal, .6, bercak=.2); q = [A.kotak((l, 1.3, .08), (0, 0, .85), m, .01)] + [A.kotak((.07, .07, 2.5 if y > 0 else 2.2), (x, y, 1.2), m, 0) for x in (-l / 2, l / 2) for y in (-.6, .6)] + [A.kotak((l + .8, 2.5, .05), (0, -.1, 2.42), t, .02, 2, (.16, 0, 0)), A.kotak((l, .05, .75), (0, -.63, .48), A.bahan('tirai' + terpal, '#e9dfc4', .9), 0)]
    return q + barang_tumpuk(0, 0, .9, l * .92, 1.1, bn)
@daftar
def lapak1(): lapak_('#2f6fb4', 1); return [30, -30, 0, 30]
@daftar
def lapak2(): lapak_('#d2452f', 2); return [30, -30, 0, 30]
@daftar
def lapak3(): lapak_('#e6a02a', 3, 2.4); return [30, -30, 0, 30]
@daftar
def pasar():
    m = tembok('#efe7d0'); at = atapm('#2f8f7a'); q = [A.kotak((26, 14, .3), (0, 0, .15), A.bahan('lantaip', '#b7afa1', .9, bercak=.3), .03)] + atap_pelana(26, 7, 4.6, 1.9, at, .8, y=2.6) + atap_pelana(26, 6, 4.0, 1.5, atapm('#b5402c'), .6, y=-3.8) + [A.kotak((.3, .3, 4.2), (-12.4 + i * 4.13, y, 2.1), m, .02) for i in range(7) for y in (-6.6, -.8, 5.8)]
    for i in range(6): e = wadah(lapak_(['#2f6fb4', '#d2452f', '#e6a02a'][i % 3], 10 + i, 2.9)); e.location = (-10.4 + i * 4.13, -5.0, .3)
    q += [A.kotak((8, .2, 1.3), (0, -7.1, 5.0), tembok('#1f7a5c'), .03), A.kotak((6, .05, .35), (0, -7.24, 5.2), tembok('#ffffff'), 0), A.kotak((4, .05, .22), (0, -7.24, 4.75), tembok('#f3d26a'), 0)]; return [22, -50, -18, 18, 50]
@daftar
def spbu():
    m = tembok('#f4f4f2'); mr = tembok('#c8352e'); q = [A.kotak((22, 13, .12), (0, -1, .06), A.bahan('betonsp', '#b9b8b3', .85, bercak=.15), 0), A.kotak((15, 7.5, .7), (0, -2.6, 5.2), m, .05), A.kotak((15.1, 7.6, .28), (0, -2.6, 5.3), mr, .02)] + [A.tabung(.22, 5, (x, -2.6, 0), m) for x in (-5, 5)] + gedung(12, 4, 3.2, m, 0, 5, .2) + [A.kotak((12.6, 4.6, .4), (0, 5, 3.6), mr, .04), A.kotak((9, .12, 1.9), (0, 2.96, 1.5), bukaan(), .02)]
    for x in (-5, 0, 5): q += [A.kotak((1.6, 3.2, .22), (x, -2.6, .22), m, .04)] + [A.kotak((.7, .5, 1.5), (x, y, 1.05), mr, .05) for y in (-3.4, -1.8)] + [A.kotak((.5, .52, .4), (x, y, 1.35), bukaan('#22303a'), .02) for y in (-3.4, -1.8)]
    q += [A.kotak((1.7, .4, 5.4), (9.6, -6, 2.9), m, .05), A.kotak((1.5, .44, 1.2), (9.6, -6, 4.6), mr, .03)] + [A.kotak((1.2, .44, .3), (9.6, -6, 3.5 - .5 * i), tembok('#24303a'), .01) for i in range(3)]; return [22, -50, -18, 18, 50]
KHUSUS = ['kdesa', 'kdesa2', 'kcamat', 'kantor', 'sekolah', 'masjid1', 'masjid2', 'langgar', 'gereja', 'puskesmas', 'rsud', 'lapak1', 'lapak2', 'lapak3', 'pasar', 'spbu']
if os.path.exists(os.path.join(A.SINI, 'duniaseni3.py')): exec(open(os.path.join(A.SINI, 'duniaseni3.py')).read())
