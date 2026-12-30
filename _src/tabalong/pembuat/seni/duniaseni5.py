# ---------- tambang, industri, RTH, dan acara ----------
def lbl(n, k=.5): return A.bahan('lbl' + n, '#ffffff', k, gambar=os.path.join(A.SINI, 'label', n + '.png'))
def kuningt(): return cat('tambang', '#eda51a', .38, .5)
def baja(w='#8b959c'): return A.bahan('baja' + w, w, .42, .55, bercak=.22, skala=2)
def pelat(w='#b9c2c6'): return A.bahan('pelat' + w, w, .5, .25, bercak=.22, skala=1.2, serat=(4, 4, .5))
def arang(): return A.bahan('arang', '#1d1d20', .55, bercak=.5, warna2='#37373b', skala=6, benjol=1.0)


def profil(P, y0, y1, m, serong=.04):
    """prisma dari profil samping P (x,z) sepanjang y0..y1"""
    import bmesh
    bm = bmesh.new(); a = [bm.verts.new((p[0], y0, p[1])) for p in P]; b = [bm.verts.new((p[0], y1, p[1])) for p in P]; n = len(P); bm.faces.new(a); bm.faces.new(b[::-1])
    for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    if serong: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=serong, segments=2, affect='EDGES', profile=.6)
    o = A.dari_bm(bm, 'profil', m, True); A.datar(o, 40); return o


def gundukan(r, t, bn, m, uk=(1, 1), n=34):
    """gunungan batu bara atau tanah"""
    import bmesh
    g = random.Random(bn); bm = bmesh.new(); G = []
    for j in range(9):
        f = j / 8; q = r * (1 - f) + .02; G.append([bm.verts.new((q * uk[0] * cos(a) * (1 + .10 * sin(3 * a + bn) + g.uniform(-.05, .05)), q * uk[1] * sin(a) * (1 + .10 * sin(3 * a + bn) + g.uniform(-.05, .05)), t * (f ** .92) + (g.uniform(-.06, .06) * t if 0 < j < 8 else 0))) for a in [2 * pi * i / n for i in range(n)]])
    for j in range(8):
        for i in range(n): bm.faces.new((G[j][i], G[j][(i + 1) % n], G[j + 1][(i + 1) % n], G[j + 1][i]))
    bm.faces.new(G[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return A.dari_bm(bm, 'gunung', m, True)


def truktambang_(isi):
    k = kuningt(); h = hitam(); b = baja('#5d666d'); g = gelapk(); K_ = A.kotak; q = [K_((8.4, 1.7, .8), (-.1, 0, 1.5), b, .05), K_((1.0, 3.0, 1.9), (4.0, 0, 1.85), k, .10, 3), K_((.08, 2.4, 1.5), (4.52, 0, 1.85), h, .03), K_((1.0, 5.5, .3), (4.1, 0, 1.05), b, .05), K_((2.5, 5.6, .16), (3.1, 0, 2.95), k, .03)]
    for t in (-1, 1):
        q += roda(2.75, t * 2.25, 1.22, .92, w=k) + roda(-2.1, t * 1.9, 1.22, 1.75, w=k) + [K_((.10, .42, .3), (4.56, t * 1.62, 1.5), lampuk(), .03), K_((.10, .42, .3), (4.62, t * 2.3, 1.12), lampuk(), .03), K_((.08, .3, .26), (-4.3, t * 1.1, 1.7), lampum(), .02), K_((1.7, .25, .5), (2.7, t * 2.62, 2.5), k, .05)]
    q += [K_((1.55, 1.6, 1.5), (3.15, 1.75, 3.75), k, .08, 3), K_((1.2, 1.64, .78), (3.35, 1.75, 3.95), g, .03), K_((.08, 1.3, .8), (3.95, 1.75, 3.93), g, .02), K_((1.7, 1.75, .12), (3.15, 1.75, 4.55), k, .03), K_((.05, 2.0, .05), (4.3, -1.3, 3.9), k, 0), K_((.9, 1.1, .8), (3.2, -1.5, 3.4), b, .05)]
    q += [balok((4.3, y, 3.0), (4.3, y, 3.9), .03, k) for y in (-2.5, -1.7, -.9, -.1, .7)] + [balok((4.55, -.9 - .5 * i, .6), (4.45, -.9 - .5 * i, 2.9), .035, k) for i in range(2)] + [balok((4.52, -1.4, .7 + .32 * i), (4.52, -.9, .7 + .32 * i), .025, k) for i in range(7)]
    bak = [(-4.7, 2.75), (-4.45, 2.35), (1.5, 2.15), (2.15, 3.2), (2.35, 4.95), (4.55, 5.35), (4.55, 5.55), (2.2, 5.3), (-4.4, 4.55)]
    q += [profil(bak, t * 2.85 - .09, t * 2.85 + .09, k, .02) for t in (-1, 1)] + [profil([(-4.7, 2.75), (-4.45, 2.35), (1.5, 2.15), (2.15, 3.2), (2.35, 4.95), (4.55, 5.35), (4.55, 5.55), (2.2, 5.18), (1.95, 3.3), (1.4, 2.35), (-4.4, 2.55), (-4.62, 2.85)], -2.85, 2.85, k, .02)]
    for x in (-3.4, -2.0, -.6, .8): q += [K_((.22, .12, 2.1), (x, t * 2.98, 3.45), k, .03) for t in (-1, 1)]
    q.append(K_((6.0, 5.6, .06), (-1.3, 0, 2.62), A.bahan('dalambak', '#4b4f52', .7, .3, bercak=.4), 0))
    if isi: o = gundukan(3.0, 1.9, 3, arang(), (1.12, .92)); o.location = (-1.25, 0, 3.9); q.append(o); q.append(K_((6.0, 5.5, 1.5), (-1.3, 0, 3.4), arang(), .1))
    return wadah(q)


@daftar
def dumptruk(): return truktambang_(1), 24, 22, (6.0, 4.6, 7.6)
@daftar
def dumptruk0(): return truktambang_(0), 24, 22, (6.0, 4.6, 7.6)


def ekskavator_(i, n=10):
    """satu gerak: gali (0-2), angkat dan putar (3-5), tuang (6), kembali (7-9)"""
    for o in [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE', 'FONT', 'EMPTY') and o != al]: bpy.data.objects.remove(o)
    T = [(0, .18, -1.05, .5), (0, .10, -.95, -.2), (0, .16, -.80, -.9), (-28, .42, -.85, -1.2), (-62, .62, -.80, -1.2), (-88, .66, -.60, -1.1), (-92, .64, -.50, .5), (-70, .58, -.62, .4), (-36, .46, -.80, .3), (-10, .30, -.95, .5)][i]; sw, bm_, st, bk = T; k = kuningt(); b = baja('#4b5359'); h = hitam(); g = gelapk(); K_ = A.kotak; q = []
    for t in (-1, 1): q += [profil([(-2.9, .55), (-2.5, .05), (2.5, .05), (2.9, .55), (2.5, 1.1), (-2.5, 1.1)], t * 1.75 - .42, t * 1.75 + .42, h, .08)] + [K_((.12, .9, .06), (-2.4 + .4 * j, t * 1.75, 1.13), b, 0) for j in range(13)]
    q += [K_((2.6, 2.7, .5), (0, 0, .95), b, .05), A.tabung(1.1, .3, (0, 0, 1.2), b)]
    a = [K_((4.3, 3.1, 1.5), (-.9, 0, 2.35), k, .12, 3), K_((1.0, 3.1, 1.2), (-2.9, 0, 2.3), b, .15, 3), K_((1.7, 1.1, 1.75), (1.1, 1.0, 2.75), k, .08), K_((1.4, 1.14, 1.0), (1.2, 1.0, 3.0), g, .04), K_((.06, .9, 1.2), (1.96, 1.0, 2.85), g, .02), A.tabung(.09, .7, (-1.8, -.9, 3.1), h), K_((2.0, 1.4, .06), (-1.2, -.6, 3.13), b, .01)]
    p0 = Vector((1.2, -.2, 2.3)); d1 = Vector((cos(bm_ + .45), 0, sin(bm_ + .45))); p1 = p0 + d1 * 3.4; d2 = Vector((cos(bm_ - .35), 0, sin(bm_ - .35))); p2 = p1 + d2 * 3.1; d3 = Vector((cos(st - .35), 0, sin(st - .35))); p3 = p2 + d3 * 3.0; pb = p2 - d3 * .9
    a += [A.pipa([tuple(p0), tuple(p1), tuple(p2)], .34, k, 8), A.pipa([tuple(pb), tuple(p3)], .25, k, 8), balok(tuple(p0 + Vector((.7, 0, .1))), tuple(p1 - Vector((0, 0, .3))), .13, krom()), balok(tuple(p1 + Vector((0, 0, .45))), tuple(pb), .12, krom())]
    e2 = wadah([profil([(-.1, .1), (.55, .15), (1.0, -.45), (.75, -1.15), (.05, -1.25), (-.35, -.6)], -.75, .75, b, .05), K_((.9, 1.3, .2), (.3, 0, -.1), arang(), .05)] + [K_((.3, .12, .1), (1.02, y, -.5), b, .01) for y in (-.6, -.2, .2, .6)]); e2.location = p3; e2.rotation_euler = (0, -bk - .3, 0); a.append(e2)
    e = wadah([o for o in a if o.parent is None]); e.rotation_euler.z = math.radians(sw)
    for o in q: pass
@daftar
def ekskavator(): return dict(n=10, ppm=22, kotak=(10.4, 8.6, 9.6), f=ekskavator_)


@daftar
def gerbangtambang():
    k = tembok('#f5b81c'); h = hitam(); K_ = A.kotak; q = [K_((.5, .5, 6.6), (x, 0, 3.3), baja('#5d666d'), .04) for x in (-7.2, 7.2)] + [K_((15.4, .5, .4), (0, 0, 6.6), baja('#5d666d'), .04), A.bidang(13.4, 2.9, (0, -.34, 5.15), lbl('tambang')), K_((13.5, .16, 3.0), (0, -.22, 5.15), baja('#3b4248'), .02)]
    q += gedung(3.2, 3.0, 2.7, tembok('#eef1f2'), 9.6, 1.0, .2) + [K_((4.0, 3.8, .16), (9.6, 1.0, 3.05), tembok('#1f6f8f'), .02), K_((2.4, .1, 1.1), (9.6, -.54, 1.9), bukaan(), .01), K_((.1, 2.0, 1.1), (7.98, 1.0, 1.9), bukaan(), .01)]
    for x, s_ in ((-6.6, 1), (6.6, -1)):
        q += [K_((.5, .5, 1.2), (x, -1.6, .6), k, .04)] + [K_((.9, .1, .16), (x + s_ * (.6 + .9 * i), -1.6, 1.05), tembok('#d8281e' if i % 2 else '#f7f7f5'), .01) for i in range(6)]
    q += [A.bidang(2.2, 1.78, (-10.2, -1.2, 2.2), lbl('k3')), K_((2.3, .08, 1.9), (-10.2, -1.14, 2.2), baja('#dfe4e6'), .01)] + [A.tabung(.05, 2.2, (x, -1.1, 0), baja('#dfe4e6')) for x in (-11.1, -9.3)] + [A.bidang(1.2, 1.2, (12.6, -1.2, 2.4), lbl('laju')), A.tabung(.05, 2.4, (12.6, -1.12, 0), baja('#dfe4e6'))]
    for x in (-9.0, -4.4, 4.4, 8.6): q += [A.bubut([(.2, 0), (.19, .06), (.05, .62), (0, .64)], 14, tembok('#e2601c'), letak=(x, -3.0, 0)), A.kotak((.46, .46, .05), (x, -3.0, .03), tembok('#e2601c'), .01)]
    return 24
@daftar
def cerobong():
    m = beton('#d3d0c8'); q = [A.bubut([(2.0, 0), (1.45, 30), (1.35, 44), (1.1, 44), (1.1, 43)], 34, m)] + [A.bubut([(r + .03, z), (r2 + .03, z + 2.4)], 34, tembok(w), tutup=False) for r, r2, z, w in ((1.42, 1.40, 32, '#d23a2c'), (1.40, 1.38, 34.4, '#f4f4f2'), (1.39, 1.37, 36.8, '#d23a2c'), (1.38, 1.36, 39.2, '#f4f4f2'), (1.37, 1.35, 41.6, '#d23a2c'))]
    q += [A.tabung(2.2, .16, (0, 0, z), baja(), 28) for z in (15, 29)] + [balok((0, -2.0 + .012 * z, z), (0, -2.0 + .012 * (z + 3), z + 3), .08, baja()) for z in range(0, 42, 3)] + [A.kotak((.3, .1, .3), (sx * 1.0, -1.12, 43.6), lampum(), .03) for sx in (-1, 1)] + [A.kotak((5.4, 5.4, .5), (0, 0, .25), beton(), .04)]; return 20
@daftar
def boiler():
    p = pelat('#c3cbd0'); p2 = pelat('#7f9cb0'); b = baja('#6a747b'); K_ = A.kotak; q = [K_((12, 11, 19), (-4.6, 2, 9.7), p, .06), K_((12.2, 11.2, 1.2), (-4.6, 2, 15.5), p2, .03), K_((7, 7, 2.2), (-4.6, 3, 20.2), p, .06), K_((15, 9, 9.5), (9, 1, 4.9), pelat('#d5dbdd'), .06), K_((15.4, 9.4, .5), (9, 1, 9.8), p2, .03), K_((29, 14, .3), (2, 0, .15), beton(), .02)] + [K_((1.5, .1, 1.0), (3.0 + 2.4 * i, -3.54, 7.0), bukaan('#8fb0bd'), .01) for i in range(6)] + [K_((3.4, .12, 3.6), (6, -3.55, 2.1), baja('#8fa3ad'), .02)]
    for z in (4.6, 8.6, 12.6): q += [K_((13.4, 1.5, .12), (-4.6, -4.2, z), b, 0)] + [K_((13.4, .05, .06), (-4.6, -4.92, z + 1.0), kuningt(), 0)] + [balok((-11.2 + 1.65 * i, -4.92, z), (-11.2 + 1.65 * i, -4.92, z + 1.0), .03, kuningt()) for i in range(9)]
    q += [K_((.3, .3, 13), (x, -4.8, 6.5), b, .02) for x in (-11.0, -6.8, -2.4, 1.9)] + [balok((-11, -4.8, .3 + 4 * i), (-6.8, -4.8, 4.4 + 4 * i), .07, b) for i in range(3)] + [A.pipa([(-9.5, -5.2, 0), (-9.5, -5.2, 14), (-9.5, -3, 15)], .35, p2), A.pipa([(1.6, 5, 12), (8, 5, 13), (15, 5, 10), (15, 5, 6)], .9, pelat('#aeb8bd'), 12), A.pipa([(-1, -4.2, 17.6), (3, -4.2, 14), (3, -1, 10)], .5, pelat('#aeb8bd'), 10)]
    q += [A.bidang(8.6, 1.9, (9.4, -3.6, 8.7), lbl('pltu'))]; return 20
@daftar
def menaradingin():
    p = pelat('#d8dedf'); q = [A.kotak((22, 7.4, 5.4), (0, 0, 3.0), p, .05), A.kotak((22.6, 8, .6), (0, 0, .3), beton(), .03)] + [A.bubut([(2.2, 0), (1.85, .8), (2.1, 2.0), (1.95, 2.0), (1.7, .8), (1.7, .2)], 28, pelat('#f0f2f0'), letak=(-8.1 + 5.4 * i, 0, 5.7), tutup=False) for i in range(4)] + [A.tabung(1.7, .1, (-8.1 + 5.4 * i, 0, 6.0), hitam(), 26) for i in range(4)] + [A.kotak((21.6, .1, .18), (0, -3.74, 1.2 + .5 * i), A.bahan('kisi', '#6f7f86', .8), 0) for i in range(8)]; return 20
@daftar
def konveyor():
    b = baja('#7b858b'); p = pelat('#4f8fae'); q = [A.kotak((24.4, 1.9, 1.9), (0, 0, 6.4), p, .05, putar=(0, -.42, 0)), A.kotak((24.0, .06, .5), (0, -.98, 6.5), bukaan('#a8c4ce'), 0, putar=(0, -.42, 0))]
    for x in (-8, -2, 4, 9.6): z = 6.4 + x * math.tan(.42); q += [balok((x - .9, y, 0), (x, y * .7, z - .8), .14, b) for y in (-1.3, 1.3)] + [balok((x + .9, y, 0), (x, y * .7, z - .8), .14, b) for y in (-1.3, 1.3)]
    q += [A.kotak((3.4, 3.2, 4.0), (-11.6, 0, 1.9), pelat('#c3cbd0'), .05), A.kotak((3.4, 3.4, 3.2), (11.8, 0, 11.4), pelat('#c3cbd0'), .05)]; return 20
@daftar
def tumpukarang(): gundukan(8.2, 4.6, 5, arang(), (1.25, .85), 44); o = gundukan(5.2, 3.2, 9, arang(), (1.1, .9)); o.location = (8.6, -1.8, 0); return 20
@daftar
def silo():
    m = beton('#dfe2e0'); q = []
    for i in range(3): x = -6.6 + 6.6 * i; q += [A.bubut([(3.0, 0), (3.0, 19), (2.7, 19.4), (0, 20.2)], 36, m, letak=(x, 0, 0))] + [A.bubut([(3.04, z), (3.04, z + .3)], 36, tembok('#8f999d'), letak=(x, 0, 0), tutup=False) for z in (5, 10, 15)] + [A.kotak((1.6, .3, 2.6), (x, -2.95, 1.4), baja('#5d666d'), .02)]
    q += [A.kotak((20, 2.6, 2.2), (0, 0, 21.0), pelat('#7f9cb0'), .04), A.kotak((20.6, 3.0, .2), (0, 0, 22.2), seng(), 0), A.kotak((2.6, 2.6, 20), (10.9, 1.4, 10), pelat('#c3cbd0'), .04)] + [A.kotak((.05, 1.2, .05), (3.35 + .02 * i, -2.9, .5 + .42 * i), kuningt(), 0) for i in range(40)]; return 20
@daftar
def praheater():
    b = baja('#7b858b'); q = [A.kotak((12, 10, .4), (0, 0, .2), beton(), .02)]
    for z in range(0, 30, 6):
        q += [A.kotak((10.4, 8.4, .3), (0, 0, z + 6), beton('#b9b8b2'), .01)] + [A.kotak((.5, .5, 6), (x, y, z + 3), b, .02) for x in (-4.9, 4.9) for y in (-3.9, 3.9)] + [balok((-4.9, -3.9, z + .3), (4.9, -3.9, z + 5.8), .09, b), A.kotak((10.4, .05, .06), (0, -4.2, z + 7.1), kuningt(), 0)]
    for i, (x, z) in enumerate(((-2.2, 26), (2.2, 21), (-2.2, 15.5), (2.2, 10))): q += [A.bubut([(.3, -4.2), (1.9, -.6), (1.9, 2.2), (0, 2.4)], 26, pelat('#d8c9a8'), letak=(x, -.6, z)), A.pipa([(x, -.6, z + 2.4), (x, -.6, z + 3.6), (-x * .4, -.6, z + 4.0)], .6, pelat('#d8c9a8'), 10)]
    q += [A.kotak((5, 5, 3), (0, 0, 32), pelat('#c3cbd0'), .04), A.bidang(8.4, 1.85, (0, -4.3, 4.9), lbl('semen'))]; return 20
@daftar
def kiln():
    m = A.bahan('kilnb', '#a8765a', .6, .4, bercak=.4, warna2='#6e4a3a', skala=1.5); q = [A.tabung(1.7, 27, (-13.5, 0, 6.2), m, 30, putar=(0, pi / 2 + .05, 0))] + [A.bubut([(1.72, -.5), (2.1, -.5), (2.1, .5), (1.72, .5)], 34, baja('#8b959c'), letak=(x, 0, 6.2 - (x + 13.5) * .05), putar=(0, pi / 2 + .05, 0), tutup=False) for x in (-9, 0, 9)] + [A.kotak((2.4, 4.2, 4.4 - (x + 13.5) * .05), (x, 0, 2.2 - (x + 13.5) * .025), beton(), .05) for x in (-9, 0, 9)] + [A.kotak((4.6, 5.2, 7.4), (15.6, 0, 3.7), pelat('#c3cbd0'), .05)]; return 20
@daftar
def tangkiminyak():
    m = tembok('#f2f3f1'); b = kuningt(); q = [A.bubut([(5.6, 0), (5.6, 7.6), (5.3, 7.8), (0, 8.8)], 48, m)] + [A.bubut([(5.63, z), (5.63, z + .1)], 48, tembok('#c5cbcc'), tutup=False) for z in (2.5, 5.0)]
    for i in range(26): a = -pi * .92 + i * .062; q.append(A.kotak((.7, .28, .05), (6.0 * cos(a), 6.0 * sin(a), .3 + i * .29), b, 0, putar=(0, 0, a)))
    q += [A.pipa([(6.3 * cos(-pi * .92 + i * .062), 6.3 * sin(-pi * .92 + i * .062), 1.3 + i * .29) for i in range(27)], .035, b), A.bubut([(6.9, 0), (6.9, .7), (6.7, .7), (6.7, 0)], 44, beton(), tutup=False), A.pipa([(0, -5.4, .6), (0, -8.2, .6), (3, -8.2, .6)], .16, baja('#d8281e'), 8)] + [A.pipa([(5.7 * cos(a), 5.7 * sin(a), 8.5) for a in [2 * pi * i / 30 for i in range(30)]], .035, b, siklik=True)]; return 22
@daftar
def garduinduk():
    b = baja('#aab3b7'); q = [A.kotak((20, 13, .12), (0, 0, .06), A.bahan('kerikil', '#a5a49c', .95, bercak=.5, skala=9), 0)]
    for y in (-2, 3.4): q += [balok((x, y, 0), (x, y, 9), .13, b) for x in (-8, 0, 8)] + [balok((-8, y, 8.6), (8, y, 8.6), .11, b)] + [balok((-8 + 4 * i, y, 8.6), (-8 + 4 * i, y, 7.2), .1, A.bahan('isolator', '#7a4a34', .3, lapis=.6)) for i in range(5)]
    q += [balok((-8 + 4 * i, -2, 7.2), (-8 + 4 * i, 3.4, 7.2), .03, hitam()) for i in range(5)]
    for x in (-5, 4): q += [A.kotak((3.6, 2.6, 2.6), (x, -.4, 1.6), pelat('#7f8f88'), .06)] + [A.kotak((.14, 2.4, 2.2), (x - 2.2 - .22 * i, -.4, 1.6), pelat('#6f7f78'), 0) for i in range(4)] + [A.bubut([(.16, 0), (.2, .3), (.12, .6), (.18, .9), (.08, 1.5)], 12, A.bahan('isolator', '#7a4a34', .3, lapis=.6), letak=(x - 1 + i, -.4, 2.9)) for i in range(3)]
    q += pagar_(-10, 10, -6.4, baja('#c3cbd0'), 1.9, n=66) + gedung(4.6, 3.2, 2.8, tembok('#eef1f2'), 7.4, 4.6, .2); return 20

# ---------- RTH ----------
@daftar
def tiangcctv():
    m = A.bahan('tiangputih', '#e8ecee', .4, .4); h = hitam(); p = tembok('#f7f9fa'); q = [A.pipa([(0, 0, 0), (0, 0, 5.4)], .075, m, 10), A.kotak((.5, .5, .35), (0, 0, .17), beton(), .03), balok((-.95, 0, 5.1), (.95, 0, 5.1), .04, m)]
    for sx in (-1, 1): q += [A.kotak((.52, .2, .2), (sx * .95, -.14, 4.95), p, .05, 3, (.32, 0, sx * .5)), A.kotak((.1, .17, .17), (sx * 1.1, -.32, 4.86), h, .03, 2, (.32, 0, sx * .5)), A.kotak((.1, .1, .22), (sx * .95, 0, 5.0), m, .02)]
    q += [A.bubut([(0, -.05), (.2, -.05), (.22, .02), (.12, .09), (0, .1)], 24, p, letak=(0, -.16, 4.5), putar=(pi / 2 - .3, 0, 0)), A.kotak((.05, .03, .05), (0, -.25, 4.46), A.bahan('lednyala', '#35e07a', .4, nyala=4), .01), A.kotak((.42, .24, .6), (0, -.12, 1.55), m, .03), A.bidang(1.6, 1.3, (0, -.12, 3.15), lbl('rth-wifi')), A.kotak((1.66, .06, 1.36), (0, -.07, 3.15), m, .02)] + [A.pipa([(x, 0, 5.4), (x, 0, 5.85)], .02, h) for x in (-.08, .08)]
    return 42
@daftar
def sampah():
    g = random.Random(4); W_ = ['#3a6fb0', '#d8b23a', '#e8e4d8', '#c0392b', '#3f7f4a', '#22252b']; q = []
    for i in range(16): o = A.bantal(g.uniform(.25, .5), g.uniform(.25, .5), g.uniform(.15, .32), A.bahan('smp' + W_[i % 6], W_[i % 6], .45), (g.uniform(-.8, .8), g.uniform(-.5, .5), g.uniform(.08, .4)), (g.uniform(-.4, .4), g.uniform(-.4, .4), g.uniform(0, 3)), 6); q.append(o)
    q += [A.tabung(.05, .22, (g.uniform(-1.1, 1.1), g.uniform(-.7, .4), .05), A.bahan('btl', '#bfe3ee', .1, lapis=.6), 10, putar=(pi / 2, 0, g.uniform(0, 3))) for _ in range(7)]; return 42
@daftar
def baksampah(): return [A.kotak((.5, .5, .9), (x, 0, .5), tembok(w), .05) for x, w in ((-.6, '#2f8f4a'), (0, '#e6b022'), (.6, '#2f6fb4'))] and [A.kotak((.56, .56, .08), (x, 0, .97), tembok(w), .03) for x, w in ((-.6, '#256f3a'), (0, '#c08f16'), (.6, '#24568f'))] and 42

# ---------- acara ----------
def tenda3(w, w2, isi=1):
    m = tembok(w); q = [A.kotak((.09, .09, 2.5), (x, y, 1.25), krom(), .01) for x in (-1.45, 1.45) for y in (-1.45, 1.45)] + [gambarkan(kt(-1.6, 1.6, 1.6), 2.5, 2.72, m, .02), gambarkan(kt(-1.6, 1.6, 1.6), 2.72, 3.5, m, .02, kt(-.5, .5, .5)), gambarkan(kt(-.5, .5, .5), 3.5, 4.1, m, .01, kt(-.05, .05, .05))]
    q += [A.kotak((.4, .03, .28), (-1.4 + .4 * i, -1.63, 2.44), tembok(w2 if i % 2 else w), .1) for i in range(8)] + [A.kotak((3.0, .05, 1.9), (0, 1.5, 1.2), tembok(w2), 0)]
    if isi: q += [A.kotak((2.8, .9, .85), (0, -.8, .43), tembok('#f4efe2'), .02), A.kotak((2.84, .04, .6), (0, -1.27, .45), tembok(w), 0)] + barang_tumpuk(0, -.8, .86, 2.5, .7, isi)
    return q
@daftar
def tendaacara1(): tenda3('#f4f6f7', '#2f6fb4', 3); return 32
@daftar
def tendaacara2(): tenda3('#e4572e', '#f7f3e8', 5); return 32
@daftar
def tendaacara3(): tenda3('#1f9a8d', '#ffd34d', 8); return 32
def umbul_(W_):
    import bmesh
    for i, w in enumerate(W_):
        x = (i - 1) * 1.5; A.pipa([(x, 0, 0), (x, 0, 4.4), (x + .12, 0, 5.4), (x + .55, 0, 6.0)], .035, A.bahan('bmb2', '#c9b45a', .6)); bm = bmesh.new(); n = 12; V = [(bm.verts.new((x + .03 + (.12 * max(0, (k / n - .75) * 4)), -.02, 1.0 + k * .38)), bm.verts.new((x + .72 + .06 * sin(k * 1.1), -.02 + .12 * sin(k * .9), .8 + k * .40))) for k in range(n + 1)]
        for k in range(n): bm.faces.new((V[k][0], V[k][1], V[k + 1][1], V[k + 1][0]))
        A.dari_bm(bm, 'umbul', A.bahan('umb' + w, w, .7), True)
@daftar
def umbul1(): umbul_(['#d8281e', '#ffd34d', '#1f9a52']); return 30
@daftar
def umbul2(): umbul_(['#2f6fb4', '#f7f7f5', '#e0337a']); return 30
def bianglala_(i, n=10):
    for o in [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE', 'FONT', 'EMPTY') and o != al]: bpy.data.objects.remove(o)
    b = tembok('#f4f6f7'); R_ = 5.4; zc = 6.9; q = [balok((sx * 2.8, y, 0), (0, y, zc), .14, tembok('#2f6fb4')) for sx in (-1, 1) for y in (-.95, .95)] + [A.tabung(.4, 2.4, (0, 1.2, zc), baja(), 18, putar=(pi / 2, 0, 0)), A.kotak((7.4, 3.4, .3), (0, 0, .15), tembok('#e0337a'), .04)] + [A.kotak((1.7, 1.2, 1.9), (4.6, -.6, .95), tembok('#ffd34d'), .04), A.bidang(1.5, .5, (4.6, -1.23, 1.6), lbl('loket'))]
    a0 = i / n * pi / 3; L_ = [A.bahan('bola' + w, w, .4, nyala=2.2) for w in ('#ffdf6b', '#ff6aa8', '#6fe0ff')]
    for y in (-.62, .62): q += [A.pipa([(R_ * cos(a), y, zc + R_ * sin(a)) for a in [2 * pi * k / 36 for k in range(36)]], .07, b, siklik=True), A.pipa([(R_ * .55 * cos(a), y, zc + R_ * .55 * sin(a)) for a in [2 * pi * k / 24 for k in range(24)]], .045, b, siklik=True)]
    for k in range(12):
        a = a0 + k * pi / 6; x, z = R_ * cos(a), zc + R_ * sin(a); q += [balok((0, y, zc), (x, y, z), .045, tembok('#e0337a' if k % 2 else '#ffd34d')) for y in (-.62, .62)] + [balok((x, -.62, z), (x, .62, z), .04, b), elips((.11, .11, .11), (R_ * .8 * cos(a + .12), -.7, zc + R_ * .8 * sin(a + .12)), L_[k % 2 * 2]), elips((.11, .11, .11), (R_ * cos(a + .26), -.72, zc + R_ * sin(a + .26)), L_[k % 2])]
        w = ('#2f8fd0', '#e4572e')[k % 2]; q += [A.kotak((1.15, .95, .55), (x, 0, z - .95), tembok(w), .1, 3), A.bubut([(.72, 0), (.4, .28), (0, .36)], 14, tembok(w), letak=(x, 0, z - .32))] + [balok((x + sx * .45, 0, z - .75), (x + sx * .45, 0, z - .28), .025, b) for sx in (-1, 1)]
@daftar
def bianglala(): return dict(n=10, ppm=24, kotak=(7.4, 3.0, 12.2), f=bianglala_)
@daftar
def panggungmusik():
    h = hitam(); b = baja('#3b4248'); dk = A.bahan('dekpanggung', '#6d4a34', .5, bercak=.25, serat=(9, .6, 1)); q = [A.kotak((12, 7, 1.0), (0, 0, .5), h, .03), A.kotak((11.9, 6.9, .1), (0, 0, 1.05), dk, .01), A.kotak((12.04, .06, .5), (0, -3.5, .72), tembok('#e0337a'), 0), A.bidang(9.6, 4.2, (0, 2.6, 4.1), A.bahan('layarnyala', '#ffffff', .4, gambar=os.path.join(A.SINI, 'label', 'layar.png'), nyala=.55)), A.kotak((9.9, .3, 4.5), (0, 2.8, 4.1), h, .02)]
    for x in (-6.2, 6.2):
        for y in (-3.2, 3.0): q += [balok((x + dx, y + dy, 0), (x + dx, y + dy, 7.2), .045, krom()) for dx in (-.18, .18) for dy in (-.18, .18)] + [balok((x - .18, y - .18, .6 * k), (x + .18, y - .18, .6 * k + .6), .02, krom()) for k in range(12)]
    for y in (-3.2, 3.0): q += [balok((-6.2, y + d, 7.2 + d2), (6.2, y + d, 7.2 + d2), .045, krom()) for d, d2 in ((-.18, 0), (.18, 0), (0, .32))] + [balok((-6 + .8 * k, y, 7.2), (-5.6 + .8 * k, y, 7.52), .02, krom()) for k in range(15)]
    for x in (-6.2, 6.2): q += [balok((x + d, -3.2, 7.2 + d2), (x + d, 3.0, 7.2 + d2), .045, krom()) for d, d2 in ((-.18, 0), (.18, 0), (0, .32))]
    q += [A.kotak((.36, .3, .42), (-4.8 + 1.6 * i, -3.2, 6.8), h, .05) for i in range(7)] + [A.kotak((.24, .06, .24), (-4.8 + 1.6 * i, -3.38, 6.72), A.bahan('sorot' + w, w, .4, nyala=5), .04) for i, w in enumerate(['#ff6aa8', '#ffdf6b', '#6fe0ff', '#ffffff', '#6fe0ff', '#ffdf6b', '#ff6aa8'])]
    for sx in (-1, 1): q += [A.kotak((1.3, 1.1, 1.3), (sx * 7.7, -2.0, .65 + 1.32 * i), h, .04) for i in range(3)] + [A.tabung(.42, .05, (sx * 7.7, -2.57, .65 + 1.32 * i), baja('#8b959c'), 20, putar=(pi / 2, 0, 0)) for i in range(3)]
    q += [balok((x, -1.6, 1.1), (x, -1.6, 2.5), .02, krom()) for x in (-1.2, .8)] + [A.kotak((1.6, .7, .5), (3.2, .6, 1.5), h, .03)]
    return 24
@daftar
def gapuraacara():
    m = A.bahan('balon1', '#d8281e', .35, lapis=.4); m2 = A.bahan('balon2', '#ffd34d', .35, lapis=.4); q = [A.pipa([(-5.2, 0, 0), (-5.2, 0, 4.4), (-4.6, 0, 5.3), (-3.6, 0, 5.6), (3.6, 0, 5.6), (4.6, 0, 5.3), (5.2, 0, 4.4), (5.2, 0, 0)], .62, m, 16)] + [A.tabung(.66, .5, (sx * 5.2, 0, z), m2, 24) for sx in (-1, 1) for z in (.4, 2.0, 3.4)] + [A.bidang(6.8, 1.18, (0, -.66, 5.55), lbl('finis'))]; return 26
@daftar
def panjatpinang():
    b = batang('btgpinang', '#a08d6e'); q = [A.tabung(.14, 8.4, (0, 0, 0), b, 14)]; g = random.Random(2); q += [A.pipa([(.95 * cos(a), .95 * sin(a), 8.3) for a in [2 * pi * i / 24 for i in range(24)]], .05, b, siklik=True)] + [balok((0, 0, 8.3), (.95 * cos(a), .95 * sin(a), 8.3), .03, b) for a in [pi * i / 2 for i in range(4)]]
    for i in range(12): a = 2 * pi * i / 12; w = ['#2f6fb4', '#d8281e', '#ffd34d', '#1f9a52', '#e0337a', '#f7f7f5'][i % 6]; q += [balok((.95 * cos(a), .95 * sin(a), 8.3), (.95 * cos(a), .95 * sin(a), 7.8), .012, hitam()), A.kotak((g.uniform(.24, .42), .3, g.uniform(.3, .5)), (.95 * cos(a), .95 * sin(a), 7.58), tembok(w), .03)]
    e = wadah(bendera(0, 0, 1.6, .7)); e.location = (0, 0, 8.3); q += [A.tabung(1.6, .3, (0, 0, 0), A.bahan('lumpur', '#6b4a2c', .35, bercak=.4), 24)]; return 30
@daftar
def rumputpanggung(): return [A.kotak((3.0, .3, .5), (0, 0, .45), kayu('#9a7448'), .02)] and [A.kotak((.1, .3, .45), (x, 0, .22), kayu('#7a5636'), 0) for x in (-1.3, 1.3)] and 40


@daftar
def karungl():
    m = A.bahan('karungputih', '#ddd2b4', .85, bercak=.25, warna2='#b9a87e', skala=9, benjol=.5); o = A.bubut([(0, 0), (.30, 0), (.34, .12), (.33, .45), (.30, .74), (.31, .84), (.28, .84), (.27, .76), (.0, .72)], 22, m); o.scale = (1, .72, 1); o2 = A.bubut([(.345, .28), (.345, .36)], 22, tembok('#2f6fb4'), tutup=False); o2.scale = (1, .72, 1); o3 = A.bubut([(.342, .40), (.342, .44)], 22, tembok('#d8281e'), tutup=False); o3.scale = (1, .72, 1); return 44


def jukungbalap_(i, n, W_, OR):
    """arah badan 60..120 derajat (5 langkah) kali 2 dayung"""
    import bmesh
    a, d = i // 2, i % 2; h = math.radians(60 + 15 * a)
    for o in [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE', 'FONT', 'ARMATURE', 'EMPTY') and o != al]: bpy.data.objects.remove(o)
    bm = bmesh.new(); L_ = []; N_ = 14
    for k in range(N_ + 1): t = k / N_ * 2 - 1; w = .44 * (1 - abs(t) ** 3); z = .08 + .42 * abs(t) ** 4; L_.append([bm.verts.new((t * 4.2, -w, z + .30)), bm.verts.new((t * 4.2, -w * .5, z - .1)), bm.verts.new((t * 4.2, w * .5, z - .1)), bm.verts.new((t * 4.2, w, z + .30))])
    for k in range(N_):
        for j in range(3): bm.faces.new((L_[k][j], L_[k + 1][j], L_[k + 1][j + 1], L_[k][j + 1]))
    m = A.bahan('jkb' + W_, W_, .35, lapis=.6); o = A.dari_bm(bm, 'jukung', m, True); sd = o.modifiers.new('t', 'SOLIDIFY'); sd.thickness = .05; q = [o] + [A.kotak((.2, .74, .05), (x, 0, .34), kayu('#9a7448'), 0) for x in (-1.9, 0, 1.9)]
    for j, nm_ in enumerate(OR):
        x = 1.75 - 1.75 * j; P_ = pengendara(nm_, xh=x, zh=.52, helmnya=False); q += P_; s_ = 1 if (d + j) % 2 else 1; f = (-.55 if d else .55); q += [balok((x + .35 + f * .2, .1, 1.25), (x + .35 + f, .62 * s_, .15), .022, kayu('#c49a64')), elips((.10, .03, .22), (x + .35 + f * 1.12, .70 * s_, -.02), kayu('#c49a64'))]
    e = wadah(q); e.rotation_euler.z = h
@daftar
def jukungmerah(): return dict(n=10, ppm=32, kotak=(3.0, 3.8, 5.0), f=lambda i: jukungbalap_(i, 10, '#d8281e', ['utuh', 'anang', 'markus']))
@daftar
def jukunghijau(): return dict(n=10, ppm=32, kotak=(3.0, 3.8, 5.0), f=lambda i: jukungbalap_(i, 10, '#1f9a52', ['pemuda2', 'bimo', 'salim']))
@daftar
def jukungkuning_l(): return dict(n=10, ppm=32, kotak=(3.0, 3.8, 5.0), f=lambda i: jukungbalap_(i, 10, '#ffc21c', ['pemain_l', 'utuh', 'rudi']))
@daftar
def jukungkuning_p(): return dict(n=10, ppm=32, kotak=(3.0, 3.8, 5.0), f=lambda i: jukungbalap_(i, 10, '#ffc21c', ['pemain_p', 'utuh', 'rudi']))
TAMBANGAN = ['dumptruk', 'dumptruk0', 'ekskavator', 'gerbangtambang', 'cerobong', 'boiler', 'menaradingin', 'konveyor', 'tumpukarang', 'silo', 'praheater', 'kiln', 'tangkiminyak', 'garduinduk']
KERAMAIAN = ['tiangcctv', 'sampah', 'baksampah', 'tendaacara1', 'tendaacara2', 'tendaacara3', 'umbul1', 'umbul2', 'bianglala', 'panggungmusik', 'gapuraacara', 'panjatpinang', 'karungl', 'jukungmerah', 'jukunghijau', 'jukungkuning_l', 'jukungkuning_p']
if os.path.exists(os.path.join(A.SINI, 'duniaseni6.py')): exec(open(os.path.join(A.SINI, 'duniaseni6.py')).read())
