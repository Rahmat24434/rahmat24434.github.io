"""ikon.py <folder> [nama,...]: ikon barang dan tombol (RGBA 320 px, bayangan lembut)"""
import sys, os, math, random, bpy, bmesh
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector, Matrix, noise
import alat as A, barang as B, tumbuh as T
K, pi = A.kotak, math.pi
R = random.Random(3)


def tata(o, putar=(0, 0, 0), letak=(0, 0, 0), skala=1): o.rotation_euler = putar; o.location = letak; o.scale = (skala,) * 3; return o


def salin(o, L): 
    for p, r in L[1:]: A.kembar(o, p, r)
    o.location, o.rotation_euler = L[0]


def mi(n): tata(B.kemas(n, .15, .11, .04), (-.12, 0, .12))
def telur():
    e = B.telur(); salin(e, [((-.028, 0, 0), (0, 0, 0)), ((.03, .004, 0), (0, .1, 1)), ((.002, .035, 0), (0, 0, 2)), ((.0, -.03, .021), (1.45, .2, .4))]); 
def kopi():
    for i in range(3): b = A.bantal(.075, .115, .016, B.lab('kopi'), nama='s', n=10, benih=i); tata(b, (-.15, 0, .15 - i * .17), (i * .045 - .045, i * .012, .06))
def beras(): tata(B.karung(), (-.05, 0, .1))
def gula(): tata(B.kemas('gula', .14, .17, .08), (-.08, 0, .1))
def minyak(): tata(B.kemas('minyak', .13, .19, .07), (-.08, 0, .1))
def pakan(): tata(B.kemas('kucing', .17, .24, .085), (-.08, 0, .1))
def sabun(): tata(B.kemas('sabun', .16, .21, .07), (-.08, 0, .1))
def keripik(): tata(B.kemas('keripik', .17, .22, .085), (-.1, 0, .12))
def amplang(): tata(B.kemas('amplang', .16, .21, .08), (-.1, 0, .12))
def biskuit(): tata(B.kemas('biskuit', .19, .13, .05), (-.12, 0, .12)); 
def roti(): tata(B.kemas('roti', .2, .14, .08), (-.2, 0, .12))
def susu(): tata(B.dus('susu', .075, .055, .13), (0, 0, .35)); s = A.pipa([(.012, 0, .125), (.018, -.005, .17), (.03, -.01, .185)], .003, A.bahan('sedotan', '#f04a5a', .4), 8)
def air(): B.botol('air', '#d5efff', '#1b78d6', .031, .23, .06, (.34, .56))
def teh(): B.botol('teh', '#8a3a10', '#e9b21a', .031, .23, .05, (.32, .58))
def madu(): B.botol('madu', '#d98312', '#f2f2f2', .042, .17)
def gas(): B.melon()
def galon(): B.galon()
def kerupuk(): B.kerupuk(20, .036)


def sayur():
    c = B.cabai(); salin(c, [((-.06, -.05, .008), (0, 0, .3)), ((-.055, -.062, .009), (0, .05, .1)), ((-.05, -.045, .02), (0, -.1, .5)), ((-.045, -.055, .03), (0, .1, -.1))]); b = B.bawang(); salin(b, [((-.045, .02, 0), (0, .3, 0)), ((-.005, .04, 0), (.2, -.2, 1)), ((-.03, .05, .0), (0, .1, 2))]); t = B.tomat(); salin(t, [((.06, .02, 0), (0, 0, 0)), ((.03, -.02, 0), (0, .1, 1))])
    m = T.bahan_daun('kangkung', '#3f8f2c', '#7cc043'); s = T.semak(.045, 46, .085, .03, m, benih=4, lengkung=.25); s.location = (.0, .075, .02)


def obat():
    f = A.bahan('foil', '#cdd4d8', .28, 1); k = K((.12, .055, .003), (0, 0, .004), f, .006, 3); p = A.bubut([(.0095, 0), (.0095, .004), (.007, .0065), (0, .0072)], 18, A.bahan('pil', '#f6f6f2', .35, lapis=.4), 'pil', tutup=False)
    salin(p, [(((i - 2) * .0225, (j - .5) * .025, .005), (0, 0, 0)) for i in range(5) for j in range(2)]); [tata(x, (.0, 0, .3)) for x in ()]; q = [o for o in bpy.data.objects if o.type == 'MESH' and not o.is_shadow_catcher]; g = A.gabung(q, 'blister'); tata(g, (.45, 0, .35), (0, 0, .012)); h = A.kembar(p, (.05, -.05, 0)) if False else A.bubut([(.0095, 0), (.0095, .004), (.007, .0065), (0, .0072)], 18, A.bahan('pil', '#f6f6f2', .35), 'pil2', letak=(.055, -.05, 0)); A.kembar(h, (.035, -.06, 0))


def permen():
    W = [('#e02a4a', '#ffd0d8'), ('#2a8be0', '#d0e8ff'), ('#f0b020', '#fff0c0'), ('#3aa84a', '#d4f4d0'), ('#9a4ad0', '#ecd6ff')]
    for i, (a, c) in enumerate(W * 2):
        m = A.bahan('pm' + a, a, .2, lapis=.8, bercak=.55, skala=3, serat=(9, 1, 1), warna2=c); r = .017; g = [A.bubut([(0, -.017), (r * .75, -.013), (r, 0), (r * .75, .013), (0, .017)], 20, m, 'p')]
        for s in (-1, 1): g.append(A.bubut([(.003, 0), (.012, .012), (.017, .02)], 12, m, 'e', tutup=False, letak=(0, 0, s * .015), putar=(0 if s > 0 else pi, 0, 0)))
        bpy.context.view_layer.update(); q = A.gabung(g, 'permen'); a_ = i * 2.4; d = .045 * math.sqrt(i / 6); tata(q, (pi / 2, R.uniform(-.3, .3), a_), (d * math.cos(a_), d * math.sin(a_), .016 + (i > 6) * .024))


def es_krim():
    m = A.bahan('cokelat', '#6a3216', .3, lapis=.5, benjol=.15); s = A.bahan('stroberi', '#ff8fb0', .4, lapis=.3); k = K((.06, .024, .105), (0, 0, .115), m, .024, 5); k2 = K((.056, .02, .02), (0, 0, .062), s, .009, 3); st = K((.016, .006, .07), (0, 0, .032), A.bahan('stik', '#e3c393', .7), .003); [K((.006, .003, .012), (R.uniform(-.022, .022), -.0125, R.uniform(.09, .15)), A.bahan('kacang', '#e8c07a', .6), .0015, 1, (0, R.uniform(-1, 1), 0)) for _ in range(16)]
    q = [o for o in bpy.data.objects if o.type == 'MESH' and not o.is_shadow_catcher]; bpy.context.view_layer.update(); g = A.gabung(q, 'eskrim'); tata(g, (-.1, .22, .25), (0, 0, .0))


def es_teh():
    A.bubut([(0, .003), (.03, .003), (.042, .118), (0, .118)], 28, A.bahan('tehes', '#b2561a', .05, tembus=.6, lapis=.5), 'isi'); A.bubut([(0, 0), (.032, 0), (.046, .13), (.047, .132), (.044, .13), (.031, .004)], 28, A.kaca('gelasplastik', '#f4fbff', .05, .3), 'gelas', tutup=False)
    for i in range(6): a = i * 1.1; K((.02, .02, .02), (.022 * math.cos(a), .022 * math.sin(a), .112), A.bahan('es', '#eaf7ff', .1, tembus=.7, lapis=.6), .004, 2, (i, i * .6, i))
    A.pipa([(.01, 0, .02), (.02, -.006, .15), (.045, -.01, .178)], .0036, A.bahan('sedotan2', '#2f9be0', .4), 8)


def kopi_panas():
    c = A.bahan('gelas', '#f7f5ef', .22, lapis=.5); A.bubut([(0, .004), (.075, 0), (.086, .012), (.05, .009), (0, .009)], 36, c, 'lepek', tutup=False); A.bubut([(.028, .008), (.042, .035), (.046, .072), (.043, .072), (.039, .036), (0, .014)], 36, c, 'cangkir', tutup=False); A.tabung(.043, .002, (0, 0, .062), A.bahan('kopihitam', '#2a1408', .08, lapis=.9), 32, 0); A.pipa([(.043, 0, .062), (.066, 0, .06), (.068, 0, .036), (.04, 0, .028)], .005, c, 10); K((.07, .012, .002), (.03, -.066, .013), A.bahan('sendok', '#d9dee2', .2, 1), .001, 2, (0, .1, .5))


def langsat():
    lg = A.bahan('langsat', '#e6c877', .5, bercak=.35, skala=26, warna2='#b98f45', ragam=.08); b = A.bubut([(math.sin(i / 10 * pi) * .021, -math.cos(i / 10 * pi) * .022) for i in range(11)], 16, lg, 'l', tutup=False); L = []
    for i in range(26): t = i / 26; a = i * 2.4; r = .05 * math.sin(pi * (.15 + .8 * t)); L.append(((r * math.cos(a), r * math.sin(a), .02 + t * .13), (i, i * .7, 0)))
    salin(b, L); A.pipa([(0, 0, .12), (.004, 0, .2), (.02, 0, .225)], .005, A.bahan('ranting', '#6d4a28', .8), 8); m = T.bahan_daun('daunl', '#3f8f2c', '#6db53c'); [A.daun(.11, .045, m, (.004, 0, .195), (.3, .2, a)) for a in (.6, 2.6)]


def anjat():
    ay = A.bahan('anyam', '#c98f45', .75, bercak=.8, skala=26, serat=(1, 1, 5), warna2='#4a2a10', benjol=.7); A.bubut([(.0, .002), (.075, .0), (.1, .05), (.108, .2), (.1, .26), (.095, .262), (.1, .2), (.09, .05), (0, .01)], 40, ay, 'anjat', tutup=False); h = A.bahan('hitam', '#2a1a10', .8)
    for z in (.04, .11, .18, .245): A.bubut([(.103 - .004 * (z < .06), z - .004), (.112 - .006 * (z < .06), z), (.103 - .004 * (z < .06), z + .004)], 40, h, 'pita', tutup=False)
    for s in (-1, 1): A.pipa([(s * .045, -.095, .24), (s * .05, -.16, .2), (s * .05, -.165, .1), (s * .045, -.1, .04)], .008, h, 8)
    A.pipa([(-.09, 0, .25), (-.05, 0, .32), (.05, 0, .32), (.09, 0, .25)], .006, h, 8)


def gula_habang():
    m = A.bahan('gulah', '#7a3a12', .4, lapis=.35, bercak=.4, skala=14, warna2='#a65a22'); L = [((-.05, 0, 0), 0), ((.045, .01, 0), 1), ((0, .06, 0), 2), ((-.002, .012, .045), 3)]
    for p, a in L: A.bubut([(0, 0), (.046, 0), (.05, .01), (.044, .044), (.036, .047), (0, .046)], 28, m, 'g', letak=p)
    d = T.bahan_daun('daunpisang', '#4f9a35', '#86c04a'); q = A.daun(.34, .2, d, (-.0, -.12, .0), (0, 0, .1), .02, 8, .04, ujung=1.1); q.location.z = .001


def wadai():
    """bingka: kue Banjar berbentuk bunga"""
    bm = bmesh.new(); n = 72; G = []
    for r, z in ((.06, 0), (.074, .006), (.08, .03), (.076, .036), (.05, .034), (0, .036)): G.append([bm.verts.new((r * (1 + .12 * abs(math.cos(3 * a))) * math.cos(a), r * (1 + .12 * abs(math.cos(3 * a))) * math.sin(a), z)) for a in (2 * pi * i / n for i in range(n))] if r else [bm.verts.new((0, 0, z))])
    for a, c in zip(G, G[1:]):
        for i in range(n): j = (i + 1) % n; bm.faces.new((a[i], a[j], c[j], c[i]) if len(c) > 1 else (a[i], a[j], c[0]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = A.dari_bm(bm, 'bingka', A.bahan('bingka', '#e9a43a', .35, lapis=.4, bercak=.75, skala=9, warna2='#7a3a10'), True); k = A.bubut([(0, 0), (.105, .001), (.118, .01), (.108, .006), (0, .004)], 40, A.bahan('piring', '#f4f1e8', .2, lapis=.6), 'piring', tutup=False); o.location.z = .007; w = A.bubut([(0, 0), (.02, 0), (.021, .016), (.012, .02), (.009, .012), (0, .012)], 24, A.bahan('cincin', '#8a4318', .4, lapis=.3), 'c', tutup=False); salin(w, [((.105, -.075, .006), (0, 0, 0)), ((.07, -.1, .006), (.1, 0, 1))])


def lamang():
    bb = A.bahan('bambu', '#8fae4a', .4, bercak=.4, skala=5, serat=(5, 5, .6), warna2='#5c7a28', lapis=.2); kt = A.bahan('ketan', '#f8f2e2', .55, benjol=.7, skalab=120); dn = T.bahan_daun('daunpisang2', '#6f9a3a', '#a4c25a')
    for i, (x, y) in enumerate(((-.03, .05), (.035, .035))): A.tabung(.028, .26, (x - .12, y, .028), bb, 24, .003, (0, pi / 2, .12 * i)); A.tabung(.0255, .012, (x + .138, y + .015 * i, .028), kt, 24, .002, (0, pi / 2, .12 * i))
    for i in range(4): A.tabung(.027, .022, (-.075 + i * .05, -.045, .003 + (i % 2) * .002), kt, 24, .004, (.12, 0, 0)); A.bubut([(.0275, .001), (.0285, .001), (.0285, .021), (.0275, .021)], 24, dn, 'd', tutup=False, letak=(-.075 + i * .05, -.045, .003 + (i % 2) * .002), putar=(.12, 0, 0))


def kain():
    m = A.bahan('kains1', gambar=A.SINI + '/tekstur/sasir1.png', kasar=.8, uvskala=(1.6, .8)); m2 = A.bahan('kains2', gambar=A.SINI + '/tekstur/sasir2.png', kasar=.8, uvskala=(1.6, .8))
    for i, mm in enumerate((m, m2)):
        for j in range(4): o = A.bantal(.24 - j * .002, .17, .02, mm, nama='lipat', n=12, kerut=.03, jepit=.0, benih=i * 5 + j); tata(o, (-pi / 2, 0, .04 * (i * 2 - 1)), (0, 0, .01 + (i * 4 + j) * .014))


def hp_(warna='#16181d', isi='app'):
    m = A.bahan('badanhp', warna, .2, lapis=.8); K((.078, .009, .162), (0, 0, .083), m, .011, 5); l = A.bidang(.07, .152, (0, -.0049, .083), A.bahan('layar-' + isi, gambar=A.SINI + '/label/layar-' + isi + '.png', kasar=.25, lapis=.5, nyala=.75)); A.tabung(.0025, .001, (0, -.0046, .153), A.bahan('kamera', '#0a0c10', .1), 12, 0, (pi / 2, 0, 0)); return l


def miringkan(p=(-.18, 0, .28), z=0):
    q = [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE', 'FONT') and not o.is_shadow_catcher]; bpy.context.view_layer.update(); e = bpy.data.objects.new('e', None); bpy.context.scene.collection.objects.link(e)
    for o in q:
        if not o.parent: o.parent = e
    e.rotation_euler = p; e.location.z = z; bpy.context.view_layer.update()


def hp(): hp_(); miringkan()
def pulsa10(): hp_(isi='p10'); miringkan()
def pulsa25(): hp_(isi='p25'); miringkan()
def data(): hp_(isi='data'); miringkan()
def token(): hp_(isi='token'); miringkan()


def sandal(x, y, rz, w='#e23a2e'):
    a = A.bahan('alassandal', '#f3e6cf', .7); t = A.bahan('talisandal' + w, w, .4, lapis=.3); bm = bmesh.new(); V = []
    P = [(math.cos(a_) * (.034 + .006 * math.sin(a_)), math.sin(a_) * .088) for a_ in (2 * pi * i / 36 for i in range(36))]; b0 = [bm.verts.new((px, py, 0)) for px, py in P]; b1 = [bm.verts.new((px, py, .014)) for px, py in P]; bm.faces.new(b1); bm.faces.new(b0[::-1]); [bm.faces.new((b0[i], b0[(i + 1) % 36], b1[(i + 1) % 36], b1[i])) for i in range(36)]
    bmesh.ops.bevel(bm, geom=[e for e in bm.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-6], offset=.003, segments=2, affect='EDGES'); o = A.dari_bm(bm, 'sol', a, True); A.datar(o, 40); g = [o] + [A.pipa([(0, .045, .014), (s * .014, .02, .034), (s * .03, -.02, .016)], .0052, t, 8) for s in (-1, 1)]; bpy.context.view_layer.update(); q = A.gabung(g, 'sandal'); tata(q, (0, 0, rz), (x, y, 0))


def peta():
    bm = bmesh.new(); uv = bm.loops.layers.uv.new(); n = 4; w = .34; h = .25; V = [[bm.verts.new(((i / n - .5) * w * .97, (j - .5) * h, .012 + (.03 if i % 2 else 0))) for i in range(n + 1)] for j in range(2)]
    for i in range(n):
        f = bm.faces.new((V[0][i], V[0][i + 1], V[1][i + 1], V[1][i]))
        for l, (a, b) in zip(f.loops, ((i, 0), (i + 1, 0), (i + 1, 1), (i, 1))): l[uv].uv = (a / n, b)
    o = A.dari_bm(bm, 'peta', A.bahan('kertaspeta', gambar=A.SINI + '/label/peta-lipat.png', kasar=.75)); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .002; o.rotation_euler = (.35, 0, .12); o.location.z = .06
    pn = A.bahan('pin', '#e8283b', .25, lapis=.8); A.bubut([(0, 0), (.006, .012), (.021, .048), (.026, .064), (.02, .083), (0, .092)], 28, pn, 'pin', letak=(.02, .0, .085)); A.bubut([(math.sin(i / 8 * pi) * .0105, -math.cos(i / 8 * pi) * .0105) for i in range(9)], 16, A.bahan('titikpin', '#ffffff', .4), 't', tutup=False, letak=(.032, -.018, .15)); sandal(.045, -.17, .5); sandal(.13, -.14, .15)


def megafon():
    m = A.bahan('mgmerah', '#d8262c', .25, lapis=.6); p = A.bahan('mgputih', '#f6f3ec', .35, lapis=.4); A.bubut([(.026, 0), (.03, .03), (.05, .1), (.098, .17), (.104, .172), (.096, .165), (.045, .1), (.02, .03)], 40, m, 'corong', tutup=False); A.bubut([(.1, .166), (.108, .17), (.108, .178), (.098, .178)], 40, p, 'bibir', tutup=False); A.bubut([(0, -.05), (.03, -.048), (.034, -.02), (.034, .02), (.028, .032), (0, .032)], 28, p, 'badan'); K((.02, .075, .028), (0, -.055, -.01), A.bahan('mggagang', '#2a2c31', .5), .009, 3, (.25, 0, 0)); miringkan((pi / 2 - .28, 0, -.55), .1)


def kardus():
    c = A.bahan('kardus', '#c99a61', .85, bercak=.2, skala=8, benjol=.1); K((.3, .004, .16), (0, -.1, .08), c, 0); K((.3, .004, .16), (0, .1, .08), c, 0); K((.004, .2, .16), (-.15, 0, .08), c, 0); K((.004, .2, .16), (.15, 0, .08), c, 0); K((.3, .2, .004), (0, 0, .002), c, 0)
    for s in (-1, 1): o = K((.3, .085, .004), (0, s * .138, .172), c, 0, putar=(s * .65, 0, 0)); K((.085, .2, .004), (s * .188, 0, .168), c, 0, putar=(0, -s * .6, 0))
    for n, x, y, z, r in (('mi-goreng', -.075, -.03, .12, .3), ('mi-kuah', .03, -.055, .115, -.25), ('biskuit', .085, .02, .13, -.5)): o = B.kemas(n, .13, .1, .035); tata(o, (-.25, .0, r), (x, y, z))
    a = B.botol('air', '#d5efff', '#1b78d6', .027, .2, .06, (.34, .56)); a.location = (.1, -.03, .06); a.rotation_euler = (.1, .2, 0); t = B.botol('teh', '#8a3a10', '#e9b21a', .027, .2, .05, (.32, .58)); t.location = (-.1, .055, .07); k = B.kemas('keripik', .13, .17, .06); tata(k, (0, .15, .2), (-.02, .05, .08))


def kios():
    w = A.bahan('kioskayu', '#a86a3c', .6, bercak=.4, skala=6, warna2='#6d3d1e'); g = A.bahan('kiosatap', '#cf6238', .6, bercak=.4); 
    for x in (-.1, .1):
        for y in (-.06, .06): K((.012, .012, .19), (x, y, 0), w, .002, dasar=True)
    K((.23, .15, .012), (0, 0, .012), w, .003); K((.22, .05, .09), (0, -.055, .05), w, .004); K((.235, .065, .01), (0, -.055, .1), A.bahan('mejak', '#d0773e', .4, lapis=.4), .003); K((.21, .004, .16), (0, .06, .1), w, 0)
    for z in (.1, .14): K((.2, .03, .005), (0, .045, z), w, 0)
    C = ['#e23a3a', '#2f8fe0', '#f0b020', '#3aa84a', '#9a4ad0']
    for i in range(9): K((.014, .016, .024), (-.085 + i * .021, .042, .116 + (i % 2) * .0), A.bahan('kk' + str(i % 5), C[i % 5], .4), .003); K((.014, .016, .02), (-.085 + i * .021, .042, .155), A.bahan('kk' + str((i + 2) % 5), C[(i + 2) % 5], .4), .003); K((.016, .018, .02), (-.085 + i * .021, -.055, .115), A.bahan('kk' + str((i + 1) % 5), C[(i + 1) % 5], .4), .004)
    for i in range(9): o = K((.03, .22, .009), (-.112 + i * .028, -.02, .222), g if i % 2 else A.bahan('kiosatap2', '#f2e6cf', .6), .003, 1, (.28, 0, 0))
    h = A.bahan('palu', '#3a3d44', .3, 1); K((.022, .055, .022), (.15, -.12, .075), h, .005, 2, (0, .5, .5)); A.pipa([(.17, -.105, .005), (.148, -.12, .078)], .0065, A.bahan('gagangpalu', '#c78a3e', .5), 10)
    a = A.bahan('panah', '#35c24a', .25, lapis=.7, nyala=.25); bm = bmesh.new(); P = [(-.018, 0), (.018, 0), (.018, .06), (.042, .06), (0, .115), (-.042, .06), (-.018, .06)]; v0 = [bm.verts.new((x, -.009, z)) for x, z in P]; v1 = [bm.verts.new((x, .009, z)) for x, z in P]; bm.faces.new(v0); bm.faces.new(v1[::-1]); [bm.faces.new((v0[i], v1[i], v1[(i + 1) % 7], v0[(i + 1) % 7])) for i in range(7)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.004, segments=2, affect='EDGES'); o = A.dari_bm(bm, 'panah', a, True); A.datar(o, 40); o.location = (.165, -.03, .12)


def buku():
    s = A.bahan('sampul', '#7a3b22', .6, bercak=.3); k = A.bahan('kertasb', '#f7ecd2', .8); K((.27, .19, .008), (0, 0, .004), s, .004)
    for x in (-1, 1):
        bm = bmesh.new(); uv = bm.loops.layers.uv.new(); n = 10; V = [[bm.verts.new((x * (.002 + i / n * .125), (j - .5) * .175, .01 + .022 * math.sin(pi * (i / n) ** .6) * (1 - i / n * .6))) for i in range(n + 1)] for j in range(2)]
        for i in range(n):
            f = bm.faces.new((V[0][i], V[0][i + 1], V[1][i + 1], V[1][i]))
            for l, (a, b) in zip(f.loops, ((i, 0), (i + 1, 0), (i + 1, 1), (i, 1))): l[uv].uv = ((a / n) if x > 0 else 1 - a / n, b)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = A.dari_bm(bm, 'hal', A.bahan('halaman-buku', gambar=A.SINI + '/label/halaman-buku.png', kasar=.8), True); m = o.modifiers.new('t', 'SOLIDIFY'); m.thickness = .012; m.offset = -1 if x > 0 else 1
    pn = [A.pipa([(0, 0, 0), (0, 0, .12)], .0052, A.bahan('pensil', '#f2b21c', .4, lapis=.3), 6), A.bubut([(.0052, .12), (0, .14)], 6, A.bahan('ujungp', '#e9c79a', .7), 'u', tutup=False), A.tabung(.0054, .012, (0, 0, -.01), A.bahan('hapus', '#e86a7a', .6), 10, .001)]; bpy.context.view_layer.update(); q = A.gabung(pn, 'pensil'); tata(q, (0, pi / 2 - .12, .7), (.0, -.04, .05)); c = koin_(.02); salin(c, [((.085, .045, .033), (.05, 0, 0)), ((.062, .058, .035), (0, .1, 1)), ((.09, .07, .034), (0, 0, 2))])


def koin_(r=.03):
    m = A.bahan('emas', '#ffc23a', .25, .85); return A.bubut([(0, 0), (r * .96, 0), (r, r * .05), (r, r * .17), (r * .96, r * .22), (r * .82, r * .22), (r * .8, r * .17), (0, r * .17)], 40, m, 'koin', tutup=False)


def koin(): c = koin_(.035); salin(c, [((0, 0, i * .0078), (0, 0, i)) for i in range(5)] + [((.055, -.02, i * .0078), (0, 0, i)) for i in range(3)] + [((-.045, -.045, .03), (1.2, .15, .5))])


def kresek():
    """kantong plastik hitam"""
    m = A.bahan('kresek', '#17181b', .2, lapis=.75); bm = bmesh.new(); n, k = 40, 26; V = []
    for j in range(k + 1):
        t = j / k; z = t * .3; rx = .125 * (1 + .16 * math.sin(pi * min(1, t * 1.15))) * (1 - .32 * max(0, t - .62) / .38); ry = .085 * (1 + .2 * math.sin(pi * min(1, t * 1.15))) * (1 - .55 * max(0, t - .6) / .4); B_ = []
        for i in range(n):
            a = 2 * pi * i / n; e = .62; cx = math.copysign(abs(math.cos(a)) ** e, math.cos(a)); cy = math.copysign(abs(math.sin(a)) ** e, math.sin(a)); p = Vector((cx * rx, cy * ry, z)); d = noise.voronoi(p * 17)[0][0]; f = noise.noise(p * 26) ; s = 1 + (.5 - d) * .22 * min(1, t * 5 + .2) + f * .05; B_.append(bm.verts.new((p.x * s, p.y * s, z)))
        V.append(B_)
    for j in range(k):
        for i in range(n): bm.faces.new((V[j][i], V[j][(i + 1) % n], V[j + 1][(i + 1) % n], V[j + 1][i]))
    bm.faces.new(V[0][::-1]); o = A.dari_bm(bm, 'kresek', m, True); s = o.modifiers.new('t', 'SOLIDIFY'); s.thickness = .0015
    for x in (-1, 1):
        for y in (-1, 1): 
            P = [Vector((x * .1, y * .022, .285)), Vector((x * .092, y * .02, .36)), Vector((x * .062, y * .008, .43)), Vector((x * .05, 0, .45))]; bm = bmesh.new(); W = []
            for i, p in enumerate(P): w = .034 * (1 - i * .16); W.append([bm.verts.new((p.x + u * w + noise.noise(p * 40 + Vector((u, i, 0))) * .008, p.y + noise.noise(p * 30 + Vector((u * 3, i * 2, y))) * .014, p.z)) for u in (-1, -.4, .2, 1)])
            for a, c in zip(W, W[1:]):
                for u in range(3): bm.faces.new((a[u], a[u + 1], c[u + 1], c[u]))
            q = A.dari_bm(bm, 'gagang', m, True); q.modifiers.new('s', 'SUBSURF').levels = 2; q.modifiers['s'].render_levels = 2; z = q.modifiers.new('t', 'SOLIDIFY'); z.thickness = .0015


def album():
    s = A.bahan('albums', '#0f6f6b', .5, bercak=.2, benjol=.2); K((.2, .15, .03), (0, 0, .016), s, .005); K((.19, .14, .022), (.006, 0, .016), A.bahan('albumk', '#f4ead2', .8), .002); f = K((.13, .1, .002), (0, 0, .032), A.bahan('fotok', '#ffffff', .5), .001); g = A.bidang(.115, .078, (0, .004, .0335), A.bahan('fotoalbum', gambar=A.SINI + '/label/foto-album.png', kasar=.3), (-pi / 2, 0, 0)); 
    for x in (-1, 1): K((.02, .02, .003), (x * .06, x * .045, .034), A.bahan('selotip', '#f0c95a', .6, alfa=.85), .0005, 1, (0, 0, .7))
    miringkan((.38, 0, .3), .02)


def piala():
    m = A.bahan('emas', '#ffc23a', .22, .85); A.bubut([(0, 0), (.045, 0), (.045, .02), (.03, .03), (.012, .045), (.011, .07), (.03, .085), (.052, .12), (.058, .165), (.054, .165), (.045, .12), (0, .09)], 40, m, 'piala', tutup=False); K((.1, .08, .022), (0, 0, -.011), A.bahan('dasarp', '#4a2413', .4, lapis=.4), .004)
    for s in (-1, 1): A.pipa([(s * .053, 0, .155), (s * .085, 0, .15), (s * .088, 0, .115), (s * .045, 0, .098)], .006, m, 10)


BARANG = {'mi-goreng': lambda: mi('mi-goreng'), 'mi-kuah': lambda: mi('mi-kuah'), 'telur': telur, 'kopi': kopi, 'beras': beras, 'gula': gula, 'minyak': minyak, 'sayur': sayur, 'pakan': pakan, 'obat': obat, 'sabun': sabun, 'gas': gas, 'galon': galon, 'keripik': keripik, 'permen': permen, 'biskuit': biskuit, 'air': air, 'teh': teh, 'kerupuk': kerupuk, 'amplang': amplang, 'roti': roti, 'susu': susu, 'es-krim': es_krim, 'es-teh': es_teh, 'kopi-panas': kopi_panas,
          'pulsa10': pulsa10, 'pulsa25': pulsa25, 'data': data, 'token': token, 'madu': madu, 'langsat': langsat, 'anjat': anjat, 'gula-habang': gula_habang, 'wadai': wadai, 'lamang': lamang, 'kain': kain,
          'u-hp': hp, 'u-peta': peta, 'u-megafon': megafon, 'u-kardus': kardus, 'u-kios': kios, 'u-buku': buku, 'u-kresek': kresek, 'u-koin': koin, 'u-album': album, 'u-piala': piala}


def kotak_layar(sudut, az):
    """batas objek di bidang kamera"""
    e, a = math.radians(sudut), math.radians(az); kn = Vector((math.cos(a), math.sin(a), 0)); at = Vector((-math.sin(a) * math.sin(e), math.cos(a) * math.sin(e), math.cos(e))); dg = bpy.context.evaluated_depsgraph_get(); U, V = [], []
    for o in bpy.data.objects:
        if o.type not in ('MESH', 'CURVE', 'FONT') or o.is_shadow_catcher or o.location.y < -20: continue
        ev = o.evaluated_get(dg); me = ev.to_mesh()
        for v in me.vertices: p = ev.matrix_world @ v.co; U.append(p.dot(kn)); V.append(p.dot(at))
        ev.to_mesh_clear()
    return min(U), max(U), min(V), max(V), kn, at


if __name__ == '__main__':
    ke = sys.argv[1]; os.makedirs(ke, exist_ok=True); N = sys.argv[2].split(',') if len(sys.argv) > 2 else list(BARANG); sp = int(os.environ.get('SAMPEL', 72))
    for n in N:
        s = A.bersih(); A._M.clear(); s.render.film_transparent = True; al = A.lantai(-2, -2, 2, 2, 0, A.bahan('l', '#ffffff', .9)); al.is_shadow_catcher = True; BARANG[n]()
        A.langit('#ffffff', .75); A.matahari(3.2, (.45, .6, -1), '#fff0d8', 14); A.lampu((-1.2, -1.6, 1.4), 22, '#ffffff', .9, 'AREA', (1.2, 1.6, -1.2)); A.lampu((1.5, .6, .8), 9, '#ffe3bd', .6, 'AREA', (-1.5, -.6, -.7)); s.view_settings.exposure = .15; bpy.context.view_layer.update()
        el, az = (30, 14) if n.startswith('u-') else (20, 14); px = 420 if n in ('u-kresek',) else 300; u0, u1, v0, v1, kn, at = kotak_layar(el, az); w = max(u1 - u0, v1 - v0) * 1.1; c = kn * ((u0 + u1) / 2) + at * ((v0 + v1) / 2); A.kamera(tuple(c), w, el, az, 5, (px, px)); A.render(f'{ke}/{n}.png', sp)
