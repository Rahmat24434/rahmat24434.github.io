"""ikon2.py <folder> [nama]: ikon kebun, ikan, hadiah, makanan, alat, petualangan"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ikon as I, alat as A, tumbuh as T, barang as B
from mathutils import Vector, Matrix
from math import sin, cos, pi
K = A.kotak
m = lambda n, w, k=.5, **q: A.bahan('i2' + n + w, w, k, **q)
kayu = lambda w='#a9713f': m('ky', w, .6, bercak=.4, serat=(2, 2, 20), skala=6)
besi = lambda: m('bs', '#8f979d', .3, logam=.9)
def elips(uk, p, b, r=(0, 0, 0), seg=30): o = A.bubut([(sin(pi * i / 16), -cos(pi * i / 16)) for i in range(17)], seg, b, letak=p, putar=r); o.scale = uk; return o
def balok(a, b, r, w): return A.pipa([a, b], r, w, 10)
def rumpun(n, p, l, w, w2, r=.02, tg=.7, bn=1, z=0, lk=.5):
    g = random.Random(bn); V, F = T.helai(p, l, 6, lk); Q = []
    for i in range(n): a = i * 2.4; e = g.uniform(tg * .5, 1.35); Q.append((V, F, Matrix.Translation((r * cos(a), r * sin(a), z)) @ T.arah((cos(a) * cos(e), sin(a) * cos(e), sin(e)), g.uniform(-.4, .4)) @ Matrix.Scale(g.uniform(.75, 1.1), 4), g.random()))
    return T.rangkai(Q, 'rp', T.bahan_daun('i2d' + w, w, w2))
def cangkul(): balok((-.05, 0, .03), (.42, 0, .95), .02, kayu()); K((.05, .24, .3), (-.1, 0, .12), besi(), .01, putar=(0, .7, 0)); K((.09, .07, .07), (-.03, 0, .06), besi(), .01)
def gembor(): w = m('gb', '#2f9f8a', .25, lapis=.6); A.bubut([(0, 0), (.16, 0), (.165, .02), (.15, .28), (.13, .3), (0, .3)], 32, w); balok((.12, 0, .08), (.42, 0, .32), .026, w); A.bubut([(.03, 0), (.075, .05), (.078, .06), (0, .06)], 20, w, letak=(.4, 0, .305), putar=(0, .9, 0)); A.pipa([(-.12 + .0, 0, .28), (-.2, 0, .4), (-.05, 0, .5), (.12, 0, .4), (.12, 0, .28)], .016, w)
def joran(): balok((-.4, 0, .04), (.45, 0, .85), .012, kayu('#c9a35c')); A.tabung(.06, .05, (-.22, .04, .19), besi(), putar=(pi / 2, 0, 0)); A.pipa([(.45, 0, .85), (.5, 0, .5), (.47, 0, .3)], .004, m('sn', '#e8eef0')); elips((.035, .035, .05), (.47, 0, .28), m('plp', '#e23b2a', .3)); A.pipa([(-.4, 0, .04), (-.2, 0, .23)], .024, m('gg', '#2a2622'))
def parang(): K((.62, .012, .09), (.1, 0, .3), besi(), .004, putar=(0, -.5, 0)); K((.24, .04, .05), (-.29, 0, .09), kayu('#6b4226'), .015, putar=(0, -.5, 0))
def senter(): w = m('st', '#e8a81f', .3, lapis=.6); A.bubut([(0, 0), (.05, 0), (.05, .3), (.085, .38), (.09, .46), (.08, .47), (0, .45)], 28, w, letak=(-.2, 0, .1), putar=(0, 1.15, 0)); A.bubut([(.0, 0), (.075, 0), (0, .02)], 24, m('kc', '#fff4c8', .1, nyala=2.5), letak=(.22, 0, .288), putar=(0, 1.15, 0)); K((.05, .02, .02), (-.05, -.05, .19), m('tb', '#c22a20'), .006, putar=(0, -.42, 0))
def kamera(): h = m('km', '#23262b', .45); K((.4, .16, .26), (0, 0, .14), h, .03, 4); K((.41, .165, .1), (0, 0, .16), m('kl', '#8a5a36', .7), .02); A.bubut([(.0, 0), (.1, 0), (.1, .1), (.08, .11), (.075, .08), (0, .07)], 32, h, letak=(.02, -.08, .14), putar=(pi / 2, 0, 0)); elips((.072, .072, .03), (.02, -.16, .14), m('ln', '#2b5f9a', .04, lapis=1)); K((.12, .1, .07), (0, 0, .29), h, .012); A.tabung(.025, .03, (.14, 0, .27), m('tb', '#c22a20'))
def kunci(): w = m('em', '#e2b13c', .25, logam=1); A.pipa([(.09 * cos(a), 0, .4 + .09 * sin(a)) for a in [2 * pi * i / 20 for i in range(20)]], .02, w, siklik=True); balok((0, 0, .31), (0, 0, .03), .018, w); [K((.09, .025, .03), (.05, 0, z), w, .004) for z in (.06, .12)]
def benih(): b = A.bantal(.26, .36, .03, m('bn', '#f0e2b8', .7)); I.tata(b, (-.1, 0, .1)); K((.19, .012, .12), (0, -.03, .13), m('bnl', '#4f9a3a'), .004, putar=(-.1, 0, .1)); [elips((.018, .012, .01), (.12 + .05 * cos(i * 2), -.12 + .04 * sin(i * 3), .01), m('bj', '#a9713f')) for i in range(9)]
def kangkung(): [rumpun(8, .24, .05, '#4f9a2f', '#8fc44a', .015, 1.6, i, .16).__setattr__('location', (-.08 + .04 * i, .01 * (i % 2), 0)) for i in range(5)]; [balok((-.08 + .04 * i, 0, 0), (-.08 + .04 * i, 0, .2), .012, m('bt', '#b9d08a')) for i in range(5)]; A.tabung(.115, .03, (0, 0, .07), m('kr', '#d8453a'))
def cabai(): [(A.pipa([(x, y, .02), (x + .1 * cos(a), y + .1 * sin(a), .035), (x + .22 * cos(a + .2), y + .22 * sin(a + .2), .03)], .022, m('cb', '#d8261c', .18, lapis=.7)), balok((x, y, .02), (x - .06 * cos(a), y - .06 * sin(a), .05), .008, m('tk', '#4f8f2f'))) for x, y, a in ((-.1, 0, .2), (-.08, -.07, -.1), (-.12, .07, .5), (-.02, -.12, .1), (.0, .03, .35))]
def tomat(): [(elips((.1, .1, .082), (x, y, z), m('tm', '#e0392a', .16, lapis=.8)), rumpun(5, .07, .02, '#3f7f2a', '#5f9f3a', .005, .2, 2, z + .078, .2).__setattr__('location', (x, y, 0))) for x, y, z in ((-.1, 0, .08), (.1, .02, .08), (0, -.12, .08), (0, .0, .21))]
def jagung():
    w = m('jg', '#f4c63a', .3, lapis=.4)
    for k in range(12):
        for j in range(16): r = .052 * math.sqrt(max(.05, 1 - ((j - 6) / 11) ** 2)); a = 2 * pi * k / 12; o = elips((.013, .013, .013), (r * cos(a), r * sin(a), .1 + j * .021), w, seg=8)
    for a in (0, 2.1, 4.2): V, F = T.helai(.42, .12, 6, .5); T.rangkai([(V, F, Matrix.Translation((.03 * cos(a), .03 * sin(a), .02)) @ T.arah((cos(a) * .35, sin(a) * .35, 1), 0), .5)], 'k', T.bahan_daun('i2jg', '#7fae3f', '#b5cf6a'))
def timun(): [A.pipa([(x - .2, y, .05), (x - .08, y, .065), (x + .08, y, .065), (x + .2, y, .05)], .045, m('ti', '#4f9438', .25, lapis=.5, bercak=.5, serat=(1, 14, 14), warna2='#8fbf5a')) for x, y in ((0, 0), (.03, -.1))]; [A.tabung(.043, .014, (-.2 + .06 * i, -.22, .012 + .01 * i), m('tis', '#dcecb8', .4), putar=(.25, 0, 0)) for i in range(4)]
def singkong(): [A.pipa([(-.24, y, .05 + z), (0, y + .02, .075 + z), (.24, y, .04 + z)], r, m('sk', '#8a5f3c', .9, bercak=.5, benjol=.5)) for y, z, r in ((0, 0, .055), (-.12, 0, .05), (-.06, .09, .048))]; A.tabung(.05, .02, (.26, -.12, .05), m('skd', '#f4efe2'), putar=(0, pi / 2, 0))
def gabah(): B_ = B.karung(); I.tata(B_, (-.05, 0, .1), skala=1); g = random.Random(3); [elips((.016, .007, .007), (.18 + g.uniform(-.09, .09), -.2 + g.uniform(-.06, .06), .008), m('gb', '#d9b34a', .5), (0, 0, g.uniform(0, 3)), 8) for _ in range(70)]
def semangka():
    elips((.2, .17, .17), (-.06, .06, .17), m('sm', '#3f8a35', .25, lapis=.6, bercak=.9, serat=(9, 9, .6), skala=8, warna2='#1c5520')); o = A.bubut([(0, -.02), (.17, -.02), (.17, .02), (0, .02)], 40, m('smi', '#e8453c', .35), letak=(.14, -.14, .17), putar=(pi / 2 - .2, 0, .3)); A.bubut([(.17, -.021), (.19, -.021), (.19, .021), (.17, .021)], 40, m('smk', '#5f9a3a', .4), letak=(.14, -.14, .17), putar=(pi / 2 - .2, 0, .3), tutup=False)
    [elips((.008, .004, .012), (.14 + .1 * cos(a), -.165 - .0 * a, .17 + .1 * sin(a)), m('bj2', '#1d1a18'), seg=8) for a in [2 * pi * i / 9 for i in range(9)]]
def ikan(w, w2, pj=.24, tb=.075, kumis=False, bintik=False):
    b = m('ik' + w, w, .22, lapis=.7, bercak=.5 if not bintik else .8, skala=6, warna2=w2); elips((pj, .045, tb), (0, 0, .16), b, (0, -.12, 0)); s = m('sr' + w2, w2, .4)
    for a in (.45, -.45): V, F = T.helai(.15, .07, 5, .1); T.rangkai([(V, F, Matrix.Translation((-pj * .93, 0, .135)) @ T.arah((-1, 0, a), pi / 2), .5)], 'e', s)
    V, F = T.helai(pj * .9, .1, 6, .1); T.rangkai([(V, F, Matrix.Translation((pj * .35, 0, .16 + tb * .8)) @ T.arah((-1, 0, .12), pi / 2), .5)], 's', s); V, F = T.helai(.1, .05, 4, .2); T.rangkai([(V, F, Matrix.Translation((pj * .4, -.04, .14)) @ T.arah((-1, -.5, -.5), 0), .5)], 's2', s)
    elips((.016, .008, .016), (pj * .72, -.032, .205), m('mt', '#ffffff', .2)); elips((.009, .006, .009), (pj * .73, -.039, .205), m('mt2', '#101010', .1))
    if kumis: [A.pipa([(pj * .95, -.02, .16), (pj * 1.1, -.05, .12), (pj * 1.12, -.07, .08)], .004, s) for _ in range(1)]; A.pipa([(pj * .95, .02, .16), (pj * 1.15, .03, .13), (pj * 1.2, .04, .08)], .004, s)
def bunga():
    A.bubut([(.02, 0), (.05, .1), (.14, .32), (.15, .33), (.0, .3)], 24, m('krt', '#f3e6cf', .8), tutup=False); g = random.Random(2)
    for i in range(11): a = i * 2.4; r = .1 * math.sqrt(i / 11); w = ['#d8325f', '#f2a5bf', '#f4c63a'][i % 3]; rumpun(9, .06, .045, w, w, .004, .5, i, .36 + .04 * (1 - r * 8), .1).location = (r * cos(a), r * sin(a), 0); elips((.013, .013, .012), (r * cos(a), r * sin(a), .37 + .04 * (1 - r * 8)), m('ps', '#f4d26a'), seg=10)
    rumpun(10, .16, .06, '#3f7f2a', '#6fa53a', .06, .5, 9, .28); A.tabung(.055, .03, (0, 0, .11), m('pt', '#d8325f'))
def cincin(): w = m('em', '#e8b93f', .18, logam=1); K((.3, .24, .12), (0, .02, .06), m('ktk', '#7a1f3a', .8), .03, 3); K((.26, .2, .02), (0, .02, .125), m('ktk2', '#f3e6cf', .9), .01); A.pipa([(.075 * cos(a), .0, .2 + .075 * sin(a)) for a in [2 * pi * i / 28 for i in range(28)]], .011, w, siklik=True); A.bubut([(0, 0), (.03, .03), (.026, .04), (0, .042)], 8, m('int', '#cfeeff', .02, lapis=1, nyala=.4), letak=(0, 0, .275))
def cokelat(): K((.34, .22, .035), (0, 0, .05), m('ck', '#5a3320', .3, lapis=.4), .008, putar=(.5, 0, .2)); [K((.07, .06, .02), (-.115 + .078 * i, -.07 + .07 * j, .075 + .035 * j), m('ck', '#5a3320', .3, lapis=.4), .006, putar=(.5, 0, .2)) for i in range(4) for j in range(3)]; K((.36, .13, .04), (0, -.075, .02), m('bk', '#c22a3a', .25, lapis=.5), .008, putar=(.5, 0, .2))
def bukucerita(): [K((.3, .22, .05), (0, 0, .03 + .055 * i), m('bk' + w, w, .5), .008, putar=(0, 0, .2 * i)) for i, w in enumerate(['#2f6fb4', '#c8432f', '#e6a02a'])]; [K((.29, .215, .036), (.004, -.004, .03 + .055 * i), m('kt', '#f6f1e2'), .002, putar=(0, 0, .2 * i)) for i in range(3)]
def nasi(): K((.26, .2, .09), (0, 0, .045), m('kb', '#c9a46a', .8), .03, 3, putar=(0, 0, .2)); K((.03, .21, .1), (0, 0, .046), m('krt2', '#d8453a'), .004, putar=(0, 0, .2)); elips((.05, .02, .015), (.0, -.0, .1), m('krt2', '#d8453a'))
def mangkuk(isi, w='#f4f2ec'):
    A.bubut([(0, 0), (.07, 0), (.075, .02), (.15, .1), (.165, .13), (.155, .13), (.14, .1), (0, .06)], 36, m('mk', w, .15, lapis=.7)); A.tabung(.148, .01, (0, 0, .105), m('kh' + isi, isi, .15, lapis=.6))
def soto(): mangkuk('#e3c46a'); g = random.Random(4); [elips((.04, .035, .02), (.06 * cos(a), .06 * sin(a), .12), m('sy' + w, w, .4)) for a, w in ((0, '#f6f1e2'), (1.6, '#f4d08a'), (3, '#f6f1e2'), (4.6, '#e8b45a'))]; [elips((.02, .012, .004), (g.uniform(-.1, .1), g.uniform(-.1, .1), .122), m('dl', '#4f9a2f'), (0, 0, g.uniform(0, 3)), 8) for _ in range(16)]; elips((.045, .035, .02), (-.02, -.06, .125), m('tlr', '#ffffff')); elips((.022, .018, .02), (-.02, -.06, .132), m('kng', '#f0a51e'))
def ketupat():
    for x, y, r in ((-.1, 0, .2), (.12, -.05, -.5)):
        w, w2 = m('kp', '#8fb84a', .5), m('kp2', '#c4d67a', .5); e = A.bpy.data.objects.new('e', None); A.bpy.context.scene.collection.objects.link(e)
        for i in range(5):
            for j in range(5): o = K((.045, .02, .045), (-.09 + .045 * i, 0, -.09 + .045 * j), w if (i + j) % 2 else w2, .006); o.scale = (1, 2.4 - abs(i - 2) * .3 - abs(j - 2) * .3, 1); o.parent = e
        e.location = (x, y, .16); e.rotation_euler = (0, pi / 4, r)
def iwak(): A.bubut([(0, 0), (.2, 0), (.24, .02), (.235, .03), (.19, .015), (0, .012)], 40, m('pr', '#f4f2ec', .15, lapis=.7)); b = m('ikb', '#8a4f26', .4, bercak=.7, warna2='#3f2414', skala=9); elips((.17, .05, .03), (0, 0, .045), b, (0, 0, .3)); elips((.05, .07, .012), (-.17, -.05, .045), b, (0, 0, .3)); rumpun(4, .1, .05, '#4f9a2f', '#8fc44a', .01, .3, 1, .03).location = (.12, .1, 0); elips((.03, .03, .02), (.06, -.13, .035), m('sbl', '#c8321f', .5, bercak=.5))
def kayu_(): [K((.62, .09, .04), (0, -.12 + .1 * i, .02 + .045 * j), kayu('#c49a64'), .004) for i in range(3) for j in range(4 - i // 2)]
def bata(): [K((.2, .1, .06), (-.11 + .21 * i + .05 * (k % 2), -.06 + .11 * j, .03 + .062 * k), m('bt', '#b5533a', .9, ragam=.12, bercak=.3), .006) for i in range(2) for j in range(2) for k in range(3)]
def semen(): b = A.bantal(.34, .5, .14, m('smn', '#a9b2b6', .9)); I.tata(b, (-.12, 0, .1)); K((.24, .012, .14), (0, -.095, .17), m('smn2', '#2f6fb4'), .004, putar=(-.12, 0, .1))
def hati():
    P = [(16 * sin(t) ** 3, 13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) for t in [2 * pi * i / 60 for i in range(60)]]; import bmesh; bm = bmesh.new(); a = [bm.verts.new((x * .016, -.05, .28 + z * .016)) for x, z in P]; b = [bm.verts.new((x * .016, .05, .28 + z * .016)) for x, z in P]; bm.faces.new(a); bm.faces.new(b[::-1])
    for i in range(60): bm.faces.new((a[i], b[i], b[(i + 1) % 60], a[(i + 1) % 60]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = A.dari_bm(bm, 'hati', m('ht', '#e0304f', .2, lapis=.8), True); q = o.modifiers.new('b', 'BEVEL'); q.width = .035; q.segments = 5; q.limit_method = 'ANGLE'
def rumah(): K((.5, .4, .3), (0, 0, .15), m('rm', '#f3ead2', .7), .01); [K((.62, .32, .03), (0, t * .13, .36), m('rma', '#c9432f', .5), .006, putar=(-t * .7, 0, 0)) for t in (-1, 1)]; K((.11, .02, .2), (-.08, -.2, .1), kayu('#6b4226'), .004); K((.13, .02, .11), (.13, -.2, .17), m('jd', '#8fc4d6', .1, lapis=.6), .004); K((.02, .4, .14), (.25, 0, .34), m('rm', '#f3ead2', .7), 0)
def bensin(): w = m('jr', '#d8342a', .3, lapis=.5); K((.3, .14, .36), (0, 0, .18), w, .04, 4); A.pipa([(-.09, 0, .36), (-.09, 0, .42), (.05, 0, .42), (.05, 0, .36)], .018, w); A.tabung(.035, .07, (.11, 0, .35), m('ttp', '#23262b')); K((.2, .01, .02), (0, -.075, .18), m('jr2', '#a8201a'), 0, putar=(0, .8, 0)); K((.2, .01, .02), (0, -.075, .18), m('jr2', '#a8201a'), 0, putar=(0, -.8, 0))
def tiket(): [K((.34, .006, .17), (.02 * i, -.03 * i, .12 + .02 * i), m('tk' + w, w, .7), .004, putar=(-.35, .12 * i - .1, 0)) for i, w in enumerate(['#e6a02a', '#2f8f7a'])]; K((.05, .008, .17), (.13, -.034, .14), m('tk3', '#f4efe2'), .002, putar=(-.35, .02, 0))
def tenda(): 
    import bmesh; bm = bmesh.new(); P = [(-.35, -.3, 0), (.35, -.3, 0), (.35, .3, 0), (-.35, .3, 0), (-.32, 0, .42), (.32, 0, .42)]; v = [bm.verts.new(p) for p in P]; [bm.faces.new([v[i] for i in f]) for f in ((0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (0, 3, 2, 1))]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = A.dari_bm(bm, 't', m('tn', '#e8772a', .75), False); o.rotation_euler.z = .9
def payung(): A.bubut([(.36, 0), (.3, .1), (.17, .17), (0, .2)], 8, m('py', '#d8342a', .35, lapis=.4), letak=(0, 0, .34), tutup=False); balok((0, 0, .54), (0, 0, .03), .01, besi()); A.pipa([(0, 0, .04), (.03, 0, 0), (.07, 0, .02)], .014, kayu())
def pakanternak(): b = B.karung(); I.tata(b, (-.05, 0, .1)); K((.37, .012, .2), (-.03, -.145, .27), m('pk', '#e6a02a'), .004, putar=(-.04, 0, .1)); elips((.05, .008, .05), (-.03, -.155, .28), m('pk2', '#7a4a2c'))
def jamu(): A.bubut([(0, 0), (.06, 0), (.065, .02), (.065, .2), (.03, .27), (.03, .33), (0, .33)], 28, m('jm', '#a8641f', .1, lapis=.8)); A.tabung(.034, .05, (0, 0, .32), kayu('#c9a35c')); A.bubut([(.067, .06), (.067, .16)], 28, m('jml', '#f3e6b8', .7), tutup=False); rumpun(5, .16, .07, '#4f9a2f', '#8fc44a', .01, .4, 3, .01).location = (.12, -.05, 0)
def akik(): elips((.13, .1, .08), (0, 0, .1), m('ak', '#1f9a8a', .04, lapis=1, bercak=.7, warna2='#0b4a4a', skala=5)); A.pipa([(.13 * cos(a), .1 * sin(a), .085) for a in [2 * pi * i / 30 for i in range(30)]], .016, m('em', '#e2b13c', .25, logam=1), siklik=True)
def fosil():
    elips((.24, .2, .07), (0, 0, .05), m('fb', '#b5a382', .95, bercak=.5, benjol=.6)); P = [(.0 + .012 * t * cos(t), .012 * t * sin(t), .115) for t in [i * .3 for i in range(8, 44)]]; A.pipa(P, .022, m('fs', '#7d6847', .7, benjol=.4))
def tembikar(): A.bubut([(.07, 0), (.16, .08), (.18, .17), (.13, .26), (.08, .29), (.1, .33), (.085, .33), (.065, .29), (.11, .25), (.15, .17), (0, .03)], 36, m('tb', '#a8623a', .85, bercak=.5, benjol=.3)); [A.pipa([(.178 * cos(a), .178 * sin(a), .16 + .012 * sin(a * 9)) for a in [2 * pi * i / 90 for i in range(90)]], .005, m('tb2', '#5a2f1a'), siklik=True)]
def anggrek():
    A.pipa([(0, 0, .1), (.02, 0, .25), (.1, 0, .42), (.22, 0, .47)], .007, m('tgk', '#5f8f35')); rumpun(5, .3, .07, '#3f7f2a', '#6fa53a', .01, .5, 1, .1); A.bubut([(.05, 0), (.08, .12), (.085, .13), (0, .12)], 20, m('pt2', '#a8623a', .8))
    for x, z in ((.05, .36), (.13, .44), (.22, .46)):
        for k in range(5): a = 2 * pi * k / 5 + .3; V, F = T.helai(.06, .035, 4, .2); T.rangkai([(V, F, Matrix.Translation((x, -.02, z)) @ T.arah((cos(a), -.25, sin(a)), 0), .5)], 'a', T.bahan_daun('i2ag', '#c9dc7a', '#8fb84a'))
        elips((.014, .02, .02), (x, -.045, z - .008), m('agb', '#1a1014', .3))
def bulu():
    A.pipa([(-.2, 0, .03), (0, 0, .2), (.14, 0, .42)], .007, m('blt', '#f4efe2')); V, F = T.helai(.44, .13, 12, .25); T.rangkai([(V, F, Matrix.Translation((-.12, .004, .08)) @ T.arah((.62, 0, .8), pi / 2), .5)], 'b', m('bl', '#1d1f22', .5)); V, F = T.helai(.2, .125, 6, .12); T.rangkai([(V, F, Matrix.Translation((.02, -.004, .24)) @ T.arah((.6, 0, .8), pi / 2), .5)], 'b2', m('bl2', '#f6f4ee', .6))
def rotan(): w = m('rt', '#c9a35c', .5, bercak=.3); [A.pipa([(.2 * cos(a) * (1 + .03 * k), .2 * sin(a) * (1 + .03 * k), .03 + .028 * k + .01 * sin(a * 2 + k)) for a in [2 * pi * i / 40 for i in range(40)]], .015, w, siklik=True) for k in range(6)]; [K((.07, .02, .2), (.21 * cos(a), .21 * sin(a), .1), m('tl', '#7a4a2c'), .008, putar=(0, 0, a)) for a in (0, 2.1, 4.2)]
def bulan(): 
    import bmesh; P = [(.2 * cos(a), .2 * sin(a)) for a in [-1.9 + 3.8 * i / 30 for i in range(31)]]; Q = [(-.08 + .165 * cos(a), .165 * sin(a)) for a in [1.62 - 3.24 * i / 30 for i in range(31)]]; L = [(-x, z) for x, z in P + Q]; bm = bmesh.new(); a = [bm.verts.new((x, -.03, .24 + z)) for x, z in L]; b = [bm.verts.new((x, .03, .24 + z)) for x, z in L]; bm.faces.new(a); bm.faces.new(b[::-1]); n = len(L)
    for i in range(n): bm.faces.new((a[i], b[i], b[(i + 1) % n], a[(i + 1) % n]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); A.dari_bm(bm, 'bl', m('bln', '#ffd76a', .3, lapis=.5, nyala=.3), True); [elips((.02, .008, .02), (x, 0, z), m('btg', '#fff2b8', .3, nyala=.6), seg=5) for x, z in ((.12, .36), (.19, .22), (.1, .14))]
BARANG = {'cangkul': cangkul, 'gembor': gembor, 'joran': joran, 'parang': parang, 'senter': senter, 'kamera': kamera, 'kunci': kunci, 'benih': benih, 'kangkung': kangkung, 'cabai': cabai, 'tomat': tomat, 'jagung': jagung, 'timun': timun, 'singkong': singkong, 'gabah': gabah, 'semangka': semangka,
          'haruan': lambda: ikan('#4a4f3f', '#2a2d24', .27, .05), 'papuyu': lambda: ikan('#6f7a4a', '#3f4a2c', .19, .085), 'patin': lambda: ikan('#aeb8c0', '#5f6b75', .28, .075, True), 'nila': lambda: ikan('#c98f7a', '#8f5a4a', .2, .1), 'baung': lambda: ikan('#7a6a4a', '#4a3f2c', .28, .055, True), 'saluang': lambda: ikan('#d5dde0', '#8f9aa0', .2, .04), 'arwana': lambda: ikan('#d8782a', '#a83a1a', .29, .07, True, True),
          'bunga': bunga, 'cincin': cincin, 'cokelat': cokelat, 'buku-cerita': bukucerita, 'nasi': nasi, 'soto': soto, 'ketupat': ketupat, 'iwak': iwak, 'kayu': kayu_, 'bata': bata, 'semen': semen, 'hati': hati, 'rumah': rumah, 'bensin': bensin, 'tiket': tiket, 'tenda': tenda, 'payung': payung, 'pakan-ternak': pakanternak, 'jamu': jamu, 'akik': akik, 'fosil': fosil, 'tembikar': tembikar, 'anggrek': anggrek, 'bulu': bulu, 'rotan': rotan, 'bulan': bulan}
if __name__ == '__main__':
    I.BARANG = BARANG; ke = sys.argv[1]; os.makedirs(ke, exist_ok=True); N = sys.argv[2].split(',') if len(sys.argv) > 2 else list(BARANG); sp = int(os.environ.get('SAMPEL', 72)); import bpy
    for n in N:
        s = A.bersih(); A._M.clear(); s.render.film_transparent = True; al = A.lantai(-4, -4, 4, 4, 0, A.bahan('l', '#ffffff', .9)); al.is_shadow_catcher = True; BARANG[n](); A.langit('#ffffff', .75); A.matahari(3.2, (.45, .6, -1), '#fff0d8', 14); A.lampu((-1.2, -1.6, 1.4), 22, '#ffffff', .9, 'AREA', (1.2, 1.6, -1.2)); A.lampu((1.5, .6, .8), 9, '#ffe3bd', .6, 'AREA', (-1.5, -.6, -.7)); s.view_settings.exposure = .15; bpy.context.view_layer.update()
        u0, u1, v0, v1, kn, at = I.kotak_layar(26, 16); w = max(u1 - u0, v1 - v0) * 1.12; c = kn * ((u0 + u1) / 2) + at * ((v0 + v1) / 2); A.kamera(tuple(c), w, 26, 16, 5, (300, 300)); A.render(f'{ke}/{n}.png', sp)
