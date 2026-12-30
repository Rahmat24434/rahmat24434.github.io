"""Adegan warung lengkap. susun(M) mengembalikan kelompok objek: 'dasar' dan tiap peningkatan (untuk potongan gambar)."""
import sys, math, random, bpy, time
sys.path.insert(0, '/home/claude/tabalong/seni')
import alat as A, tumbuh as T, barang as B, warung as W
from mathutils import Vector, Matrix
K, pi = A.kotak, math.pi
R = random.Random(9)
TH, EL = math.radians(40), math.radians(30)


def catat(f):
    """jalankan f dan kembalikan objek yang baru dibuat"""
    lama = set(bpy.data.objects); f(); return [o for o in bpy.data.objects if o not in lama]


def rumah_panggung(M, x, y, putar=0):
    """rumah kayu di atas tiang, latar jauh"""
    e = bpy.data.objects.new('rumah', None); bpy.context.scene.collection.objects.link(e); e.location = (x, y, 0); e.rotation_euler = (0, 0, putar); q = []
    ds = A.bahan('dinding-rumah', '#7fb3a8', .7, ragam=.12, bercak=.35, skala=4, serat=(7, 7, .5), warna2='#55857c', benjol=.2); sg = A.bahan('seng', '#a8573a', .5, bercak=.5, skala=2.5, warna2='#6d3522', logam=.2, benjol=.1)
    def a(o): o.parent = e; q.append(o); return o
    for i in range(4):
        for j in range(3): a(K((.16, .16, 1.1), (-2.7 + i * 1.8, -1.9 + j * 1.9, 0), M['balok'], .01, dasar=True))
    a(K((6, 4.4, .14), (0, 0, 1.15), M['balok-rebah'], .01)); a(A.papan(5.7, .16, .04, 2.3, ds, (0, -1.5, 1.2))); a(A.papan(4.1, .16, .04, 2.3, ds, (2.85, .4, 1.2), pi / 2)); a(A.papan(4.1, .16, .04, 2.3, ds, (-2.85, .4, 1.2), pi / 2))
    pt = A.bahan('kusen', '#f2ead8', .6); kc = A.bahan('kaca-rumah', '#2c3f49', .15, lapis=.6)
    for xx in (-1.7, 1.7): a(K((1.0, .06, 1.05), (xx, -1.53, 2.45), pt, .01)); a(K((.4, .07, .9), (xx - .23, -1.545, 2.45), kc, .004)); a(K((.4, .07, .9), (xx + .23, -1.545, 2.45), kc, .004))
    a(K((.95, .06, 2.0), (0, -1.53, 2.2), pt, .01)); a(K((.8, .07, 1.9), (0, -1.545, 2.18), M['balok'], .006))
    for s in (-1, 1):
        o = A.bidang(6.9, 3.2, (0, s * 1.32, 4.25), sg, (0, 0, 0)); o.rotation_euler = (math.radians(s * -62), 0, 0); a(o); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .05
    for i in range(7): a(K((.06, .06, .8), (-2.8 + i * .93, -2.15, 1.2), pt, .008, dasar=True))
    a(K((5.8, .07, .07), (0, -2.15, 2.0), pt, .008)); return e


def pagar(M, x0, x1, y, t=1.15, warna='#f0efe6', kisi='#2f8f4e'):
    m = A.bahan('tembok' + warna, warna, .85, bercak=.3, skala=3, warna2='#b8b6a6', benjol=.2); k = A.bahan('kisi' + kisi, kisi, .4, lapis=.3); K((x1 - x0, .14, .55), ((x0 + x1) / 2, y, .1), m, .02, dasar=True); n = round((x1 - x0) / 1.7)
    for i in range(n + 1): x = x0 + i * (x1 - x0) / n; K((.24, .24, t + .25), (x, y, .1), m, .02, dasar=True); K((.32, .32, .07), (x, y, t + .38), k, .015)
    for i in range(int((x1 - x0) / .13)): K((.025, .025, t - .5), (x0 + i * .13 + .06, y, .65), k, .004, dasar=True)
    K((x1 - x0, .04, .04), ((x0 + x1) / 2, y, t + .1), k, .006)


def latar(M):
    s1 = T.semak(.6, 420, .3, .12, M['daun1'], benih=1); s1.location = (-4.75, .7, .1); s2 = T.semak(.5, 380, .24, .1, M['daun3'], benih=2); s2.location = (-5.9, .5, .1); s3 = T.semak(.55, 360, .34, .09, M['croton'], benih=3); s3.location = (-4.2, .42, .1); s4 = T.semak(.5, 200, .55, .05, M['pandan'], benih=6, lengkung=.7); s4.location = (3.75, 1.0, .1)
    for i, (x, y, o, k) in enumerate(((-7.2, .8, s1, 1.1), (-5.4, 1.7, s2, 1.4), (-4.5, 1.7, s1, 1.2), (-6.6, 1.9, s1, 1.5), (4.15, 1.5, s1, .8), (4.75, .45, s3, .9), (5.3, .8, s2, 1.1), (4.7, 1.9, s1, 1.2), (5.9, 1.7, s4, 1.3), (6.3, .7, s1, .9), (3.65, 2.4, s2, 1.0), (-8.2, 1.2, s3, 1.2), (7.2, 1.2, s2, 1.3))): A.kembar(o, (x, y, .1), (0, 0, i * 1.7), k)
    p = T.pisang(2.1, M['daun3'], M['pelepah'], 3); p.location = (-4.5, 3.1, .1); p2 = T.pisang(1.6, M['daun1'], M['pelepah'], 5); p2.location = (-5.6, 3.5, .1); p3 = T.pisang(1.9, M['daun3'], M['pelepah'], 8); p3.location = (5.4, 3.6, .1); p4 = T.pisang(1.5, M['daun3'], M['pelepah'], 9); p4.location = (4.6, 4.3, .1)
    rumah_panggung(M, -8.6, 7.6, .15); kl = T.kelapa(5.5, M['daun2'], M['batang'], 2); kl.location = (-6.9, 3.4, 0); k2 = T.kelapa(6.4, M['daun2'], M['batang'], 4, -.8); k2.location = (7.3, 5.2, 0)
    ph = T.pohon(4.4, 1.9, M['daun1'], M['batang'], 3, 1100, .28, .14); ph.location = (6.6, 3.3, 0); pagar(M, 3.3, 9, 2.95); pagar(M, -9, -4.0, 2.4, 1.0, '#e9e2cf', '#8a5a34')
    # selokan kecil dan tutupnya
    for i in range(14): K((.62, .34, .05), (-9 + i * .66, -.21, .1), M['semen'], .01)


def dasar(M, b, G):
    z = G['z'] + .02; yb = G['yb'] - .22; W.rak(M, G, -1.75, 2.62, yb, z)
    brs = [(.34, [('minyak', -1.7, -.75, 6), ('gula', -.7, .35, 7)]), (.76, [('mi1', -1.7, -.6, 6), ('mi2', -.6, .4, 6)]), (1.18, [('kopi', -1.7, -.8, 8), ('sab', -.75, .4, 7)]), (.03, [('gula', -1.7, -.9, 5)])]
    for h, br in brs:
        for n, x0, x1, k in br: W.susun(b[n], x0, x1, yb - .1, z + h + .018, k, .12)
    for o in catat(lambda: W.etalase(M, b, -.35, 2.35, .12, .72, z)): o['etalase'] = 1
    kr = B.karung(); kr.location = (-1.35, 2.75, z); kr.rotation_euler = (0, 0, .2); A.kembar(kr, (-.9, 2.8, z), (0, 0, -.15)); A.kembar(kr, (-1.1, 2.5, z), (-.1, 0, .05))
    yp = G['yp'] - .1; kp = B.kerupuk(); kp.location = (0, -60, 0)
    for i in range(5): A.kembar(kp, (-1.35 + i * .28, yp, G['z'] + 2.03), (0, 0, i * 1.3))
    for i, n in enumerate(('kopi', 'sabun', 'kopi')): r = B.renceng(n, 6); r.location = (.3 + i * .13, yp, G['z'] + 2.4); r.rotation_euler = (0, 0, R.uniform(-.3, .3))
    rt = B.rak_telur(); rt.location = (2.05, .42, z + 1.03); tp = B.toples(); tp.location = (1.62, .5, z + 1.03); tp2 = B.toples('#d94f6a', '#1f7fd1'); tp2.location = (1.44, .4, z + 1.03)
    for o in (rt, tp, tp2): o['etalase'] = 1
    # lampu bohlam di papan nama dan di dalam
    lp = A.bahan('bohlam', '#ffe2a8', .4, nyala=14); g = M['gelap']; A.pipa([(-3.35, .0, G['z'] + 2.66), (-3.35, -.28, G['z'] + 2.78), (-3.35, -.38, G['z'] + 2.64)], .014, g, 8); A.bubut([(.1, 0), (.095, .05), (.03, .1), (0, .1)], 20, g, 'kap', tutup=False, letak=(-3.35, -.38, G['z'] + 2.54)); A.bubut([(0, -.055), (.03, -.045), (.038, -.015), (.02, .03), (0, .03)], 16, lp, 'bohlam', letak=(-3.35, -.38, G['z'] + 2.56))
    A.pipa([(1.0, 1.2, 3.2), (1.0, 1.2, G['z'] + 2.32)], .006, g, 6); 
    # jam dinding, kalender, papan tulis kecil, sapu, kursi plastik
    kal = A.bidang(.36, .5, (G['xk'] + .035, 2.9, G['z'] + 1.62), B.lab('kalender', .6, 0), (0, 0, pi / 2)); K((.02, .4, .03), (G['xk'] + .03, 2.9, G['z'] + 1.88), M['gelap'], .003)
    A.pipa([(G['xk'] + .08, 3.4, z), (G['xk'] + .05, 3.5, z + 1.35)], .013, M['kayu'], 8); T.semak(.12, 90, .22, .012, A.bahan('sapu', '#a9803f', .9), benih=5, letak=(G['xk'] + .09, 3.38, z)).rotation_euler = (pi, 0, 0)
    ks = A.bahan('kursi', '#2f6fd0', .35, lapis=.3); o = [A.bubut([(.17, 0), (.15, .42), (.155, .44), (0, .44)], 4, ks, 'dingklik')]; o[0].location = (.35, 1.35, z); o[0].rotation_euler = (0, 0, .8)
    bk = A.bidang(.34, .24, (G['xk'] - .1, -.075, G['z'] + 1.1), B.lab('buka', .5, 0)); bk.location = (G['xk'] - .62, -.03, G['z'] + 1.05)


def kulkas_(M, b, G): W.kulkas(M, b, -2.36, 1.55, G['z'] + .02)


def rak2(M, b, G):
    z = G['z'] + .02; yb = G['yb'] - .22
    for h, br in [(.34, [('kuc', .45, 1.2, 4), ('sab', 1.25, 1.9, 4), ('susu', 1.95, 2.55, 7)]), (.76, [('bis', .5, 1.5, 5), ('roti', 1.5, 2.55, 5)]), (1.18, [('ker', .45, 1.5, 6), ('amp', 1.5, 2.55, 6)]), (.03, [('kuc', -.8, .4, 6), ('minyak', .5, 1.3, 5)])]:
        for n, x0, x1, k in br: W.susun(b[n], x0, x1, yb - .1, z + h + .018, k, .12)
    r = B.renceng('susu', 6); r.location = (.72, G['yp'] - .1, G['z'] + 2.4); r = B.renceng('kopi', 6); r.location = (.86, G['yp'] - .1, G['z'] + 2.4); kp = bpy.data.objects.get('kerupuk')


def gas(M, b, G):
    z = G['z'] + .02; ga, me = B.galon(), B.melon(); ga.location = me.location = (0, -60, 0)
    for i, (x, y) in enumerate(((2.3, 2.75), (2.3, 2.4), (1.98, 2.78), (2.32, 2.05))): A.kembar(ga, (x, y, z), (0, 0, i))
    for i, (x, y) in enumerate(((1.62, 2.82), (1.62, 2.5), (1.3, 2.84), (1.95, 2.42), (1.3, 2.52))): A.kembar(me, (x, y, z), (0, 0, i))


def pulsa(M, b, G):
    z = G['z'] + .02; p = A.bidang(.62, .83, (1.35, .095, z + .58), B.lab('pulsa', .5, .1)); p.location = (.12, .108, z + .56); K((.66, .012, .87), (.12, .116, z + .56), M['putih'], .004)
    # dudukan HP dan mesin cetak kecil di atas etalase
    m = A.bahan('hp', '#16181d', .25, lapis=.7); l = A.bahan('layar', '#58b7ff', .3, nyala=1.6); q = z + 1.035; o = K((.085, .012, .17), (.12, .42, q + .1), m, .006, 3); o.rotation_euler = (.25, 0, .1); s = A.bidang(.076, .15, (.12, .413, q + .1), l); s.rotation_euler = (.25, 0, .1); K((.1, .09, .02), (.12, .45, q + .01), M['gelap'], .005); K((.16, .13, .1), (.4, .45, q + .05), A.bahan('cetak', '#e9ecef', .4), .015, 3); K((.09, .002, .09), (.4, .385, q + .12), M['putih'], 0)


def meja(M, b, G):
    """bangku dan meja kopi di trotoar kiri"""
    z = .115; x, y = -3.1, -.72; w = M['kayu-rebah']; K((1.35, .42, .045), (x, y, z + .62), w, .012)
    for a in (-.58, .58):
        for c in (-.15, .15): K((.05, .05, .6), (x + a, y + c, z), M['balok'], .006, dasar=True)
    K((1.35, .24, .04), (x, y - .5, z + .4), w, .01)
    for a in (-.55, .55): K((.05, .18, .38), (x + a, y - .5, z), M['balok'], .006, dasar=True)
    cg = A.bahan('gelas', '#f7f5ef', .25, lapis=.5); kp = A.bahan('kopihitam', '#2a1408', .1, lapis=.8)
    for a, c in ((-.3, .02), (.25, -.05)): A.bubut([(.0, .004), (.075, .0), (.085, .012), (0, .01)], 24, cg, 'lepek', letak=(x + a, y + c, z + .645)); A.bubut([(.03, 0), (.042, .07), (.038, .07), (.028, .01), (0, .01)], 20, cg, 'gelas', tutup=False, letak=(x + a, y + c, z + .655)); A.tabung(.036, .002, (x + a, y + c, z + .715), kp, 20, 0)
    t = A.bubut([(.075, 0), (.085, .02), (.085, .2), (.06, .25), (.05, .3), (0, .31)], 24, A.bahan('termos', '#c8202a', .25, lapis=.6), 'termos', letak=(x + .52, y + .06, z + .645)); q = B.toples('#e8b15f', '#2f9b4a'); q.location = (x - .02, y + .1, z + .645)


def freezer(M, b, G):
    z = G['z'] + .02; x, y = -1.55, .62; w, d, t = .95, .6, .86; m = A.bahan('putih-kilap', '#f4f7fa', .25, lapis=.5); K((w, d, t), (x, y, z), m, .03, 3, dasar=True); K((w - .08, d - .08, .02), (x, y, z + t + .002), A.kaca('kacafreezer', '#cfeefb', .02, .4), .004); K((w + .02, .05, .03), (x, y - d / 2 + .03, z + t + .015), M['logam'], .006)
    st = A.bidang(w * .92, .5, (x, y - d / 2 - .002, z + .46), A.bahan('stikeres', '#2aa7e0', .3, lapis=.3)); A.tulis('ES KRIM', .17, A.bahan('hurufes', '#ffffff', .4), (x, y - d / 2 - .006, z + .52), font=A.SINI + '/font/luckiest.ttf', tebal=.002); A.tulis('manis, dingin', .075, A.bahan('hurufes2', '#ffe04a', .4), (x, y - d / 2 - .006, z + .36), font=A.SINI + '/font/grand.ttf', tebal=.002)
    c = [A.bahan('es' + str(i), h, .5) for i, h in enumerate(('#ff7aa8', '#ffe27a', '#8fdc7a', '#a9764a'))]
    for i in range(16): K((.09, .15, .03), (x - .36 + (i % 8) * .103, y - .1 + (i // 8) * .2, z + t - .03), c[i % 4], .008)


def lampu_(M, b, G):
    lp = A.bahan('bohlam2', '#ffd98a', .4, nyala=10); g = M['gelap']; P = []
    for a, c in (((G['xk'] - 1.2, -.1, G['z'] + 2.62), (G['xk'] + .1, 1.0, G['z'] + 2.5)), ((G['xk'] + .1, 1.0, G['z'] + 2.5), (G['xn'], G['yp'] - .42, G['z'] + 2.52))):
        a, c = Vector(a), Vector(c); n = 26; L = [a.lerp(c, i / n) + Vector((0, 0, -.28 * math.sin(math.pi * i / n))) for i in range(n + 1)]; A.pipa([tuple(q) for q in L], .006, g, 6)
        for i in range(2, n, 3): A.bubut([(0, -.05), (.024, -.036), (.026, -.012), (.012, .008), (0, .008)], 12, lp, 'b', letak=tuple(L[i] - Vector((0, 0, .012)))); P.append(L[i])
    # pot tanaman di sudut
    pt = A.bahan('pot', '#c9663a', .7, bercak=.3); z = .115
    for x, y, m, s in ((G['xn'] + .25, .28, 'daun1', .9), (G['xk'] - 1.42, -.3, 'croton', .9), (4.35, -.35, 'pandan', .9)): A.bubut([(.1, 0), (.15, .22), (.17, .23), (.17, .26), (.145, .26), (.13, .23), (0, .23)], 24, pt, 'pot', letak=(x, y, z)); q = T.semak(.2 * s, 90, .3 * s, .09 * s, M[m], benih=int(x * 7) % 9); q.location = (x, y, z + .2)


def khas(M, b, G):
    """rak oleh-oleh: madu, langsat, anyaman"""
    z = .115; x, y = 3.42, -.62; e = bpy.data.objects.new('khas', None); bpy.context.scene.collection.objects.link(e); w = M['kayu-rebah']
    for i, (h, d) in enumerate(((.3, 0), (.62, .18), (.94, .36))): K((1.1, .34, .035), (x, y + d, z + h), w, .008); K((1.1, .02, .08), (x, y + d - .17, z + h + .03), M['balok-rebah'], .004)
    for s in (-1, 1): K((.05, .05, 1.35), (x + s * .53, y + .52, z), M['balok'], .006, dasar=True); K((.04, .7, .05), (x + s * .53, y + .2, z + .5), M['balok'], .006, putar=(.95, 0, 0))
    pn = K((1.16, .04, .26), (x, y + .5, z + 1.42), M['tosca'], .012); A.tulis('KHAS TABALONG', .115, A.bahan('hurufkhas', '#ffe9a8', .5), (x, y + .474, z + 1.42), font=A.SINI + '/font/luckiest.ttf', tebal=.004)
    lg = A.bahan('langsat', '#e6c877', .55, bercak=.35, skala=20, warna2='#b98f45', ragam=.08); g = random.Random(4); bola = A.bubut([(math.sin(i / 8 * pi) * .021, -math.cos(i / 8 * pi) * .021) for i in range(9)], 12, lg, 'langsat', tutup=False); bola.location = (0, -60, 0); ay = A.bahan('anyam', '#c99a52', .8, bercak=.5, skala=30, serat=(1, 1, 6), warna2='#7c5423', benjol=.6)
    for i in range(2):
        cx, cy, cz = x - .28 + i * .52, y, z + .33; A.bubut([(.13, 0), (.19, .1), (.2, .105), (.18, .1), (.12, .01), (0, .01)], 24, ay, 'bakul', tutup=False, letak=(cx, cy, cz))
        for j in range(46): a = g.uniform(0, 6.3); r = .15 * math.sqrt(g.random()); A.kembar(bola, (cx + r * math.cos(a), cy + r * math.sin(a), cz + .05 + j / 46 * .1), (g.uniform(0, 3), 0, 0))
    for i in range(8): A.kembar(b['madu'], (x - .42 + i * .12, y + .18, z + .64), (0, 0, g.uniform(-.3, .3)))
    for i in range(5): t = A.bubut([(.06, 0), (.085, .05), (.09, .2), (.075, .21), (.07, .19), (0, .19)], 20, ay, 'anjat', tutup=False, letak=(x - .42 + i * .21, y + .36, z + .96)); A.pipa([(x - .42 + i * .21 - .07, y + .36, z + 1.15), (x - .42 + i * .21, y + .36, z + 1.25), (x - .42 + i * .21 + .07, y + .36, z + 1.15)], .005, M['balok'], 6)


TAHAP = [('kulkas', kulkas_), ('rak2', rak2), ('gas', gas), ('pulsa', pulsa), ('meja', meja), ('freezer', freezer), ('lampu', lampu_), ('khas', khas)]


def basahkan(M):
    """bahan luar ruangan jadi basah; aspal dan paving punya genangan cermin"""
    for k in ('aspal', 'paving', 'putih', 'hitam', 'marka', 'semen', 'genteng', 'tanah', 'rumput', 'daun1', 'daun2', 'daun3', 'croton', 'pandan'):
        m = M[k]
        if m.get('basah'): continue
        m['basah'] = 1; n = m.node_tree.nodes; L = m.node_tree.links; p = next(x for x in n if x.type == 'BSDF_PRINCIPLED'); bc = p.inputs['Base Color']; src = bc.links[0].from_socket; gn = k in ('aspal', 'paving', 'tanah')
        if gn:
            ko = n.new('ShaderNodeNewGeometry'); t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = .62; t.inputs['Detail'].default_value = 3; t.inputs['Roughness'].default_value = .5; L.new(ko.outputs['Position'], t.inputs['Vector']); q = n.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; q.inputs['From Min'].default_value = .50; q.inputs['From Max'].default_value = .555; L.new(t.outputs['Fac'], q.inputs['Value']); g = q.outputs['Result']; g.node.name = 'genang'
        h = n.new('ShaderNodeMix'); h.data_type = 'RGBA'; h.blend_type = 'MULTIPLY'; h.inputs['Factor'].default_value = 1; L.new(src, h.inputs[6]); c = n.new('ShaderNodeMix'); c.data_type = 'RGBA'; c.inputs[6].default_value = (.52, .52, .54, 1) if gn else (.72, .72, .74, 1); c.inputs[7].default_value = (.34, .35, .38, 1); L.new(g, c.inputs['Factor']) if gn else setattr(c.inputs['Factor'], 'default_value', 0); L.new(c.outputs[2], h.inputs[7]); L.new(h.outputs[2], bc)
        r = n.new('ShaderNodeMix'); r.inputs[2].default_value = .26 if gn else max(.16, p.inputs['Roughness'].default_value * .42); r.inputs[3].default_value = .025; L.new(g, r.inputs['Factor']) if gn else setattr(r.inputs['Factor'], 'default_value', 0)
        for l in list(p.inputs['Roughness'].links): L.remove(l)
        L.new(r.outputs[0], p.inputs['Roughness']); p.inputs['Specular IOR Level'].default_value = .75


def cahaya(w, G, nyala=()):
    """siang, senja, malam"""
    for o in [o for o in bpy.data.objects if o.type == 'LIGHT' and o.name.startswith(('matahari', 'lampu-w'))]: bpy.data.objects.remove(o)
    def L(*a, **k): o = A.lampu(*a, **k); o.name = 'lampu-w'; return o
    if 'hujan' in w: basahkan(W._M)
    if w == 'siang': A.langit('#bfdcfa', 1.05); A.matahari(4.7, (.4, .34, -1), '#ffeccb', 4); k = .55
    elif w == 'senja': A.langit('#b58fb0', .5); A.matahari(3.3, (.95, .42, -.62), '#ff9a4a', 5); k = 1.5
    elif w == 'hujan': A.langit('#b3c2d1', 1.05); A.matahari(.55, (.3, .3, -1), '#e6eef8', 50); k = 1.5
    elif w == 'malamhujan': A.langit('#33487a', .36); A.matahari(.2, (.4, .5, -1), '#9fb8ff', 12); k = 3.3
    else: A.langit('#22345f', .2); A.matahari(.16, (.4, .5, -1), '#9fb8ff', 8); k = 2.6
    L((1.0, 1.2, G['z'] + 2.25), 34 * k, '#ffd9a0', .1); L((-3.35, -.38, G['z'] + 2.44), 7 * k, '#ffc983', .05); L((.4, 2.9, G['z'] + 1.95), 12 * k, '#ffe0b0', .2)
    if w in ('malam', 'malamhujan'): L((-5.6, -3.2, 4.6), 120, '#ffcf8f', .15)          # lampu jalan
    if 'lampu' in nyala and w != 'siang': L((-1.6, .4, G['z'] + 2.2), 16 * k, '#ffc777', .3); L((1.4, .9, G['z'] + 2.2), 16 * k, '#ffc777', .3)
    bpy.context.scene.view_settings.exposure = {'siang': .28, 'senja': .35, 'malam': .55, 'hujan': .42, 'malamhujan': .85}[w]


PX = (2048, 1152); LEBAR = 8.7; PUSAT = (.80, .80)


def titik_dunia(r_, u_): return (r_ * math.cos(TH) - u_ / math.sin(EL) * math.sin(TH), r_ * math.sin(TH) + u_ / math.sin(EL) * math.cos(TH), 0)


def layar(p):
    """titik dunia -> pecahan layar (0..1) pada bingkai PX"""
    r = p[0] * math.cos(TH) + p[1] * math.sin(TH); u = p[2] * math.cos(EL) + (p[1] * math.cos(TH) - p[0] * math.sin(TH)) * math.sin(EL); t = LEBAR * PX[1] / PX[0]; return (.5 + (r - PUSAT[0]) / LEBAR, .5 - (u - PUSAT[1]) / t)


def bangun():
    s = A.bersih(); M = W.bahan2(); W.halaman(M); G = W.bangunan(M); b = W.isi(); latar(M); dasar(M, b, G); H = {}
    for n, f in TAHAP: H[n] = catat(lambda: f(M, b, G))
    A.kamera(titik_dunia(*PUSAT), LEBAR, 30, 40, px=PX); return s, M, G, b, H


if __name__ == '__main__':
    q = float(sys.argv[1]); w = sys.argv[2]; sp = int(sys.argv[3]); PX = (int(2048 * q), int(1152 * q)); t = time.time(); s, M, G, b, H = bangun(); print('objek', len(bpy.data.objects), round(time.time() - t, 1), flush=True)
    for n in (sys.argv[4].split(',') if len(sys.argv) > 4 else []):
        for o in H[n]: o.hide_render = True
    cahaya(w, G, H); A.render(f'/tmp/ad_{w}.png', sp)
