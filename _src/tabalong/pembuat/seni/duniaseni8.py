# ---------- orang bermain catur, orang memancing, rakit di sungai, kolam pancing ----------
def duduk(nama, x, y, zd, arah, tangan1, tangan2, badan=10, kepala=(0, 14), paha=84, lutut=88, buka=9, sila=False):
    """tokoh duduk; arah derajat (0 timur); zd = tinggi dudukan; tangan = (bahu, siku) kiri dan kanan"""
    import tokoh as K, pemeran as P
    b, r, o, kk = P.buat(nama); K.netral(r); K.putar(r, 'spine_01', K.X, badan)
    if sila:
        for s_, t in (('l', 1), ('r', -1)): K.arahkan(r, 'thigh_' + s_, (t * .80, -.62, -.10)); K.arahkan(r, 'calf_' + s_, (-t * .88, -.30 if t > 0 else -.18, -.10)); K.putar(r, 'foot_' + s_, K.Z, t * 40)
    else:
        for s_, t in (('l', 1), ('r', -1)): K.kaki(r, s_, t, paha, lutut, 0, buka)
    K.tangan(r, 'l', 1, *tangan1); K.tangan(r, 'r', -1, *tangan2); K.jari(r, 34); K.putar(r, 'head', K.Z, kepala[0]); K.putar(r, 'head', K.X, kepala[1])
    r.rotation_euler.z = math.radians(arah + 90); bpy.context.view_layer.update(); p = r.matrix_world @ r.pose.bones['pelvis'].head; r.location = (x - p.x, y - p.y, zd + (.10 if sila else .13) - p.z); bpy.context.view_layer.update(); return b, r
SANTAI = ((10, 24), (-6, 44)); PANGKU = ((14, 12), (4, 58)); RAIH = ((4, 62), (-6, 16)); DAGU = ((4, 48), (-16, 104)); GARUK = ((40, 60), (-24, 118)); TUNJUK = ((10, 66), (0, 4))
def buahcatur(x, y, z, n=22, sk=1, bn=1, putih=0):
    g = random.Random(bn); q = []; L = [(a, b) for a in range(8) for b in range(8)]; g.shuffle(L)
    for i, (a, b) in enumerate(L[:n]): w = '#f3e7cf' if (i + putih) % 2 else '#2a211b'; t = g.choice([.05, .05, .06, .085]); q.append(A.bubut([(0, 0), (.021 * sk, 0), (.013 * sk, t * .35 * sk), (.009 * sk, t * .7 * sk), (.016 * sk, t * .82 * sk), (0, t * sk)], 10, A.bahan('bct' + w, w, .4), letak=(x + (a - 3.5) * .06 * sk, y + (b - 3.5) * .06 * sk, z)))
    return q
def papancatur(x, y, z, sk=1, w1='#e9d6ab', w2='#6d4426'):
    q = [A.kotak((.54 * sk, .54 * sk, .03), (x, y, z), A.bahan('bgp', '#4a2e1c', .5), .006)]
    for a in range(8):
        for b in range(8): w = w1 if (a + b) % 2 else w2; q.append(A.kotak((.06 * sk, .06 * sk, .004), (x + (a - 3.5) * .06 * sk, y + (b - 3.5) * .06 * sk, z + .017), A.bahan('ptk' + w, w, .5), 0))
    return q
def gelas(x, y, z, w='#5a3216'): return [A.bubut([(0, 0), (.032, 0), (.038, .1), (.035, .1), (.03, .008), (0, .008)], 14, A.bahan('gls8', '#dfeef0', .1, lapis=.8), letak=(x, y, z)), A.tabung(.032, .06, (x, y, z + .008), A.bahan('kpi' + w, w, .15), 14)]
def bangkub(x, y, t=.44, r=.19, w='#b9b4a8'): return [A.bubut([(0, 0), (r * .85, 0), (r * .62, t * .5), (r, t - .04), (r, t), (0, t)], 20, A.bahan('bgkb' + w, w, .85, bercak=.35, benjol=.2), letak=(x, y, 0))]
# bingkai: 0 menatap, 1 kiri meraih, 2 kiri berpikir, 3 kanan menatap ke lawan, 4 kanan meraih, 5 kanan berpikir, 6 kiri menggaruk kepala, 7 kanan tertawa
GAYA = [((SANTAI, SANTAI, (0, 16)), (SANTAI, SANTAI, (0, 16))), ((SANTAI, RAIH, (0, 20)), (SANTAI, PANGKU, (0, 16))), ((SANTAI, DAGU, (0, 18)), (PANGKU, SANTAI, (0, 12))), ((PANGKU, SANTAI, (0, 10)), (SANTAI, SANTAI, (0, -6))), ((PANGKU, PANGKU, (0, 16)), (SANTAI, RAIH, (0, 20))), ((SANTAI, SANTAI, (0, 6)), (DAGU, SANTAI, (0, 18))), ((GARUK, SANTAI, (6, 12)), (PANGKU, PANGKU, (0, 4))), ((SANTAI, SANTAI, (0, 22)), (TUNJUK, PANGKU, (0, -12)))]
def meja_(kiri, kanan, batu=True):
    def f(i):
        for o in [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE', 'FONT', 'ARMATURE', 'EMPTY') and o != al]: bpy.data.objects.remove(o)
        a, b = GAYA[i]; duduk(kiri, -.74, 0, .44, 0, a[0], a[1], 13, a[2]); duduk(kanan, .74, .02, .44, 180, b[0], b[1], 13 if i != 7 else -4, b[2])
        if batu: m = A.bahan('bmj', '#c9c4b6', .8, bercak=.4, benjol=.2); A.bubut([(0, 0), (.30, 0), (.17, .08), (.13, .6), (.24, .68), (0, .68)], 22, m); A.tabung(.47, .06, (0, 0, .67), m, 30, .015); bangkub(-.74, 0); bangkub(.74, .02); bangkub(-.02, .78, .44, .19); bangkub(.02, -.80, .44, .19)
        else: m = kayu('#9a6a3c'); A.kotak((1.0, .78, .05), (0, 0, .70), m, .01); [A.kotak((.06, .06, .68), (x, y, .34), m, .004) for x in (-.44, .44) for y in (-.33, .33)]; [A.kotak((.36, .36, .05), (x, 0, .43), A.bahan('kpl' + w, w, .45), .03) for x, w in ((-.74, '#2f6fb4'), (.74, '#d8432f'))]; [A.kotak((.05, .34, .42), (x * 1.24, 0, .68), A.bahan('kpl' + w, w, .45), .02) for x, w in ((-.74, '#2f6fb4'), (.74, '#d8432f'))]; [A.tabung(.018, .43, (x + a_ * .14, y, 0), krom(), 8) for x in (-.74, .74) for a_ in (-1, 1) for y in (-.14, .14)]
        z = .735 if batu else .73; papancatur(0, 0, z); buahcatur(0, 0, z + .02, 22 - i, 1, 3 + i // 2); gelas(-.28 if not batu else -.33, -.30, z - .01); gelas(.33, .28, z - .01, '#8a3a10')
    return f
@daftar
def catura(): return dict(n=8, ppm=44, kotak=(1.7, 1.0, 2.1), f=meja_('julak2', 'pakrt'))
@daftar
def caturb(): return dict(n=8, ppm=44, kotak=(1.7, 1.0, 2.1), f=meja_('utuh', 'ojek', False))
@daftar
def caturc(): return dict(n=8, ppm=44, kotak=(1.7, 1.0, 2.1), f=meja_('petani', 'pns'))
def lesehan_(kiri, kanan):
    def f(i):
        for o in [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE', 'FONT', 'ARMATURE', 'EMPTY') and o != al]: bpy.data.objects.remove(o)
        a, b = GAYA[i]; g_ = lambda t: ((t[0][0], t[0][1] * .82), t[1]); duduk(kiri, -.66, 0, .42, 0, g_(a[0]), g_(a[1]), 16, a[2], sila=True); duduk(kanan, .66, .02, .42, 180, g_(b[0]), g_(b[1]), 16 if i != 7 else 0, b[2], sila=True)
        m = kayu('#a97c48'); A.kotak((2.5, 1.7, .06), (0, 0, .38), m, .01); [A.kotak((2.48, .012, .062), (0, -.72 + .16 * k, .381), A.bahan('clh', '#5a3d22', .9), 0) for k in range(10)]; [A.kotak((.09, .09, .38), (x, y, .19), m, .004) for x in (-1.1, 1.1) for y in (-.72, .72)]; A.kotak((1.9, 1.3, .012), (0, 0, .415), A.bahan('tkr8', '#c9a24a', .95, bercak=.3), 0); [A.kotak((1.9, .07, .014), (0, y, .416), A.bahan('tkr8b', '#b5402c', .95), 0) for y in (-.5, 0, .5)]
        papancatur(0, 0, .44); buahcatur(0, 0, .46, 22 - i, 1, 9 + i // 2); gelas(-.36, -.42, .42); gelas(.38, .44, .42, '#8a3a10'); A.bubut([(0, 0), (.09, 0), (.13, .03), (.12, .03), (0, .012)], 20, A.bahan('prg8', '#f4f2ec', .2), letak=(.02, -.5, .42)); [elips((.035, .02, .018), (.02 + .05 * cos(k), -.5 + .05 * sin(k), .45), A.bahan('pgr', '#c98a35', .6), seg=8) for k in range(5)]
    return f
@daftar
def caturl(): return dict(n=8, ppm=44, kotak=(1.7, 1.2, 2.0), f=lesehan_('pemuda2', 'pakrt'))
@daftar
def mejacatur():
    m = A.bahan('bmj', '#c9c4b6', .8, bercak=.4, benjol=.2); A.bubut([(0, 0), (.30, 0), (.17, .08), (.13, .6), (.24, .68), (0, .68)], 22, m); A.tabung(.47, .06, (0, 0, .67), m, 30, .015); bangkub(-.74, 0); bangkub(.74, .02); bangkub(-.02, .78); bangkub(.02, -.80); papancatur(0, 0, .735); buahcatur(0, 0, .755, 12, 1, 5); return 44

# ---------- pemancing: 8 arah x (tenang, ditarik ikan) ----------
def pancing_(nama, warna='#c9a35c', pendek=1):
    def f(i):
        for o in [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE', 'FONT', 'ARMATURE', 'EMPTY') and o != al]: bpy.data.objects.remove(o)
        d, tr = i % 8, i // 8; a = math.radians(d * 45); fx, fy = cos(a), sin(a); z = .30 * pendek
        b, r = duduk(nama, 0, 0, z, d * 45, ((6, 40 if not tr else 58), (-8, 46 if not tr else 40)), ((6, 32 if not tr else 50), (-8, 40 if not tr else 44)), 8 if not tr else -6, (0, 8 if not tr else 2), 96, 104, 12)
        h = lambda t: r.matrix_world @ r.pose.bones['hand_' + t].tail; p, q = h('l'), h('r'); F = Vector((fx, fy, 0)); U_ = Vector((0, 0, 1)); m = kayu(warna); P0 = q - F * .30 - U_ * .10
        if tr: P_ = [P0, p, p + F * .7 + U_ * .72, p + F * 1.35 + U_ * 1.16, p + F * 1.9 + U_ * 1.22, p + F * 2.28 + U_ * .95]
        else: P_ = [P0, p, p + F * .8 + U_ * .52, p + F * 1.6 + U_ * .98, p + F * 2.4 + U_ * 1.32]
        for k in range(len(P_) - 1): A.pipa([tuple(P_[k]), tuple(P_[k + 1])], .015 - .0022 * k, m, 6)
        u = P_[-1]; print('UJUNG', nama, tr, d, round(u.dot(F), 2), round(u.x * -fy + u.y * fx, 2), round(u.z, 2), flush=True)
        A.bubut([(0, 0), (.15 * pendek, 0), (.17 * pendek, z), (0, z)], 16, A.bahan('bgp8', '#d8432f', .45), letak=(0, 0, 0)); s_ = Vector((-fy, fx, 0)); e = s_ * .52 + F * .05; A.bubut([(0, 0), (.12, 0), (.155, .26), (.145, .26), (.11, .012), (0, .012)], 18, A.bahan('embr', '#2f7dbf', .4), letak=(e.x, e.y, 0), tutup=False); A.pipa([(e.x - .15, e.y, .25), (e.x, e.y, .40), (e.x + .15, e.y, .25)], .008, krom()); g = random.Random(3)
        for k in range(2): elips((.08, .022, .03), (e.x + g.uniform(-.04, .04), e.y + g.uniform(-.04, .04), .24), A.bahan('ikr', '#8f9aa0', .3, lapis=.6), (0, .5, k), seg=8)
    return dict(n=16, ppm=40, kotak=(3.15, 2.5, 3.8), f=f)
MANCING = {'mc_utuh': ('utuh', '#c9a35c', 1), 'mc_petani': ('petani', '#b98d44', 1), 'mc_pakrt': ('pakrt', '#c9a35c', 1), 'mc_anak': ('anak', '#d8bf7a', .8), 'mc_pemain_l': ('pemain_l', '#c9a35c', 1), 'mc_pemain_p': ('pemain_p', '#c9a35c', 1)}
for _k, _v in MANCING.items(): D[_k] = (lambda v: lambda: pancing_(*v))(_v)

# ---------- di sungai dan kolam ----------
def batangk(x, y, z, l, r, w='#6d5238'): return A.tabung(r, l, (x - l / 2, y, z), A.bahan('btg' + w, w, .92, bercak=.5, warna2='#3c2c1e', benjol=.5), 12, putar=(0, pi / 2, 0))
@daftar
def lanting():
    [batangk(0, -1.5 + .5 * i, .10, 6.0, .23, ('#6d5238', '#7a5e40')[i % 2]) for i in range(7)]; A.kotak((5.2, 3.2, .07), (0, 0, .36), kayu('#a9875a'), .01); [A.kotak((5.2, .014, .072), (0, -1.5 + .3 * k, .361), A.bahan('clh', '#5a3d22', .9), 0) for k in range(11)]
    m = kayu('#b98f5c'); A.kotak((2.9, 2.2, 2.0), (-.85, .3, 1.4), m, .01); [A.kotak((2.92, .02, 2.0), (-.85, .3, 1.4), A.bahan('clh', '#5a3d22', .9), 0)]; atap_pelana(2.9, 2.2, 2.4, .8, seng('#8f6a4a'), .35, x=-.85, y=.3, dinding=m); jendela(-1.4, -.82, 1.55, .7, .7); pintu(-.35, -.82, .4, .75, 1.6, '#2f6fb4')
    [A.tabung(.24, .7, (1.6 + .55 * i, .95, .4), A.bahan('drm' + w, w, .5), 18) for i, w in enumerate(('#2f6fb4', '#d8432f'))]; A.pipa([(1.1, -1.4, .4), (1.1, -1.4, 1.9)], .03, kayu()); A.pipa([(2.4, -1.4, .4), (2.4, -1.4, 1.9)], .03, kayu()); A.pipa([(1.1, -1.4, 1.8), (1.75, -1.4, 1.66), (2.4, -1.4, 1.8)], .012, hitam()); [A.kotak((.34, .02, .6), (1.35 + .4 * i, -1.4, 1.42), A.bahan('kn8' + w, w, .9), .01) for i, w in enumerate(('#d8486a', '#f3f1ea', '#2f8f6f'))]; [A.tabung(.05, 2.6, (x, 1.75, -.2), kayu('#7a5a38'), 8) for x in (-2.5, 2.5)]; return 30
@daftar
def batang():
    [batangk(0, -.7 + .36 * i, .10, 4.4, .18, ('#6d5238', '#7a5e40')[i % 2]) for i in range(5)]; A.kotak((3.6, 1.5, .05), (0, 0, .30), kayu('#a9875a'), .01); [A.kotak((3.6, .014, .052), (0, -.7 + .2 * k, .301), A.bahan('clh', '#5a3d22', .9), 0) for k in range(8)]; A.bubut([(0, 0), (.2, 0), (.27, .16), (.255, .16), (.19, .012), (0, .012)], 22, A.bahan('bsk', '#e0a02a', .4), letak=(.7, .1, .33)); A.bubut([(0, 0), (.13, 0), (.16, .26), (.15, .26), (.12, .012), (0, .012)], 18, A.bahan('embr', '#2f7dbf', .4), letak=(1.2, .2, .33)); [A.bantal(.3, .4, .1, A.bahan('cuc' + w, w, .9), (.7, .1 + .05 * i, .46 + .06 * i), (0, 0, i), 6) for i, w in enumerate(('#d8486a', '#f3f1ea', '#2b5fb0'))]; A.kotak((.5, .22, .05), (0, -.3, .35), kayu('#8a5f38'), .01); [A.tabung(.045, 2.0, (x, .9, -.2), kayu('#7a5a38'), 8) for x in (-1.9, 1.9)]; return 34
@daftar
def keramba():
    m = kayu('#9a7448')
    for i in range(3):
        x = -3.1 + 3.1 * i; [A.kotak((3.0, .2, .12), (x, y, .24), m, .01) for y in (-1.5, 1.5)]; [A.kotak((.2, 3.0, .12), (x + s_ * 1.45, 0, .24), m, .01) for s_ in (-1, 1)]; A.kotak((2.7, 2.8, .02), (x, 0, .10), A.bahan('jrg', '#2a4a44', .35, lapis=.5), 0); [A.kotak((2.7, .012, .03), (x, -1.3 + .32 * k, .13), A.bahan('jr2', '#7f9a94', .8), 0) for k in range(9)]; [A.kotak((.012, 2.8, .03), (x - 1.3 + .32 * k, 0, .13), A.bahan('jr2', '#7f9a94', .8), 0) for k in range(9)]
    [A.tabung(.26, .8, (-4.7 + 3.1 * i, y, .02), A.bahan('drmb', '#2f6fb4', .5), 14, putar=(0, pi / 2, 0)) for i in range(4) for y in (-1.75, 1.75)]; A.kotak((1.2, 1.1, 1.3), (3.1, 1.9, .95), kayu('#b98f5c'), .01); atap_pelana(1.2, 1.1, 1.6, .5, seng('#8a4a34'), .25, x=3.1, y=1.9); return 28
@daftar
def kolampancing():
    b = A.bahan('tpk', '#a08a62', .95, bercak=.5, warna2='#6f7a40', benjol=.4); [A.kotak((l, w, .5), (x, y, .12), b, .12) for l, w, x, y in ((15.5, 1.1, 0, -5.0), (15.5, 1.1, 0, 5.0), (1.1, 8.88, -7.2, 0), (1.1, 8.88, 7.2, 0))]; A.kotak((13.6, 9.4, .1), (0, 0, .06), A.bahan('airkp', '#4f7a63', .06, lapis=1, bercak=.35, warna2='#35594a', skala=1.2), 0)
    k = kayu('#a97c48'); A.kotak((1.3, 5.4, .08), (0, -2.2, .52), k, .01); [A.kotak((1.3, .014, .082), (0, -4.7 + .26 * i, .521), A.bahan('clh', '#5a3d22', .9), 0) for i in range(20)]; [A.tabung(.06, .8, (x, y, -.1), k, 8) for x in (-.6, .6) for y in (-4.2, -2.2, -.2)]; A.kotak((3.0, 1.6, .1), (0, 1.32, .53), k, .01); [A.kotak((.014, 1.6, .102), (-1.4 + .28 * i, 1.32, .531), A.bahan('clh', '#5a3d22', .9), 0) for i in range(11)]
    for x in (-5.0, 5.0): [A.tabung(.05, 2.4, (x + a * .95, 4.6 + c * .75, .3), k, 8) for a in (-1, 1) for c in (-1, 1)]; atap_pelana(2.2, 1.8, 2.6, .7, seng('#3f8f6f' if x < 0 else '#b5402c'), .35, x=x, y=4.6); A.kotak((1.9, .45, .06), (x, 4.5, .82), k, .01)
    g = random.Random(6); [elips((.34, .28, .02), (g.uniform(-6, 6), g.uniform(1.8, 4.0), .12), A.bahan('trt', '#4f9a3a', .4, lapis=.4), seg=12) for _ in range(14)]; papanl(3.0, .72, -4.2, -5.5, 1.7, 'pancing', '#1f7a8f'); [A.tabung(.05, 1.6, (x, -5.45, 0), kayu(), 8) for x in (-5.5, -2.9)]; return [22, -14, 14]
@daftar
def bangkutaman(): k = kayu('#a9764a'); b = A.bahan('bsbt', '#2f3a3a', .5, .4); [A.kotak((1.5, .1, .04), (0, -.16 + .13 * i, .45), k, .008) for i in range(4)]; [A.kotak((1.5, .03, .11), (0, .29, .62 + .15 * i), k, .008, putar=(-.18, 0, 0)) for i in range(3)]; [A.pipa([(x, -.2, 0), (x, -.18, .43), (x, .26, .43), (x, .34, .98)], .025, b) for x in (-.62, .62)]; [A.pipa([(x, .26, .43), (x, .30, 0)], .025, b) for x in (-.62, .62)]; return 40
SUNGAIAN = ['mejacatur', 'lanting', 'batang', 'keramba', 'kolampancing', 'bangkutaman']
CATUR = ['catura', 'caturb', 'caturc', 'caturl']
PEMANCING = list(MANCING)
if os.path.exists(os.path.join(A.SINI, 'duniaseni9.py')): exec(open(os.path.join(A.SINI, 'duniaseni9.py')).read())
