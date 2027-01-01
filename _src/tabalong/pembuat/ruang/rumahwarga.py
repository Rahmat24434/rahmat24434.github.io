"""Rumah warga: bagian dalam yang utuh (empat dinding, langit-langit) untuk dilihat dari dalam dengan mata setinggi orang.
Kelompok yang diawali '_' selalu ada dan boleh diberi warna lain di permainan; kelompok lain boleh dilepas."""
from barangtoko import *
from ruang import RUANG, ruang
import ruang as RG
def tandai(f, g):
    s = set(bpy.data.objects); r = f()
    for o in bpy.data.objects:
        if o not in s: o['bg'] = g
    return r
def rumah(w, d, t, lantai, dd, **k):
    """ruang utuh; dindingnya masuk kelompok _dinding supaya warnanya bisa diganti"""
    s = set(bpy.data.objects); kamar(w, d, t, lantai, dd, **k)
    for o in bpy.data.objects:
        if o not in s and o.name.startswith('dinding'): o['bg'] = '_dinding'
def tembok(x0, y0, x1, y1, t, b, pintu=(), tebal=.1, plin='#f4efe6', buka=()):
    """dinding dalam setinggi langit-langit; pintu = [(jarak dari ujung pertama, lebar, sisi)] daun tertutup; buka = [(jarak, lebar, tinggi)] lubang lewat"""
    L = math.hypot(x1 - x0, y1 - y0); a = math.degrees(math.atan2(y1 - y0, x1 - x0)); pl = m(plin, .5)
    def isi():
        s = 0; Q = sorted([(c, l, h, 0) for c, l, h in buka])
        for c, l, h, _ in Q + [(L + .5, 1, 0, 0)]:
            e = min(c - l / 2, L)
            if e - s > .01: tandai(lambda: kotak(((s + e) / 2 - L / 2, 0, t / 2), (e - s, tebal, t), b), '_dinding'); [kotak(((s + e) / 2 - L / 2, j * (tebal / 2 + .008), .05), (e - s, .016, .1), pl) for j in (-1, 1)]; halang((s + e) / 2 - L / 2, 0, e - s, tebal)
            if h and h < t: tandai(lambda: kotak((c - L / 2, 0, (h + t) / 2), (l, tebal, t - h), b), '_dinding'); [kotak((c - L / 2 + j * (l / 2 - .03), 0, h / 2), (.06, tebal + .05, h), m('#f6f1e8', .45), .006, 1) for j in (-1, 1)]; kotak((c - L / 2, 0, h - .03), (l, tebal + .05, .06), m('#f6f1e8', .45), .006, 1)
            s = c + l / 2
        for c, l, sisi in pintu: grup(lambda: daunpintu(l), c - L / 2, sisi * (tebal / 2 + .0), 0 if sisi < 0 else 180)
    grup(isi, (x0 + x1) / 2, (y0 + y1) / 2, a)
def gorden(w, z0, z1, lipat=7, buka=.30, polos='#f4f1ea'):
    """sepasang gorden di depan jendela, menghadap -Y; batangnya ikut. Kelompok _gorden supaya warnanya bisa diganti"""
    def satu(s):
        n = 46; x0 = s * (w / 2 + .12); l = (w / 2 + .12) * (1 - buka) * .62; u = np.linspace(0, 1, n); v = np.linspace(0, 1, 9)
        P = np.array([[(x0 - s * l * (a + .10 * (1 - b) * math.sin(a * 3)), -.10 - .035 * math.sin(a * lipat * TAU) * (.55 + .45 * (1 - b)), z0 + (z1 - z0) * b) for b in v] for a in u]); muka(P if s > 0 else P[::-1], m(polos, .95)); muka(P[::-1] if s > 0 else P, m(polos, .95))
    for s in (-1, 1): tandai(lambda: satu(s), '_gorden')
    pipa([(-w / 2 - .24, -.10, z1 + .03), (w / 2 + .24, -.10, z1 + .03)], .013, m('#8a6a3a', .35, .4), 8); [bola((i * (w / 2 + .26), -.10, z1 + .03), .028, m('#8a6a3a', .35, .4), 10) for i in (-1, 1)]
def didinding(f, sisi, geser, w, d):
    """jalankan f (menghadap -Y, menempel di y=0) pada salah satu dinding ruangan"""
    x, y, a = {'u': (geser, d / 2, 0), 's': (-geser, -d / 2, 180), 't': (w / 2, -geser, -90), 'b': (-w / 2, geser, 90)}[sisi]; return grup(f, x, y, a)
def lampit(w, d):
    """lampit: tikar rotan belah dengan garis tepi"""
    r = ubin('#d6a862', '#c4934e', '#6d4a26', (w * 2, .016), .0022, 'xy', .5, .3); keping(w, d, .009, r, 0, .03); [kotak((0, j * (d / 2 - .07), .0105), (w - .02, .035, .002), m('#5a3218', .8)) for j in (-1, 1)]; [kotak((i * (w / 2 - .05), 0, .0105), (.035, d - .02, .002), m('#8a2f22', .85)) for i in (-1, 1)]; [kotak((i * w * .28, 0, .0104), (.02, d - .2, .0016), m('#5a3218', .8)) for i in (-1, 1)]
def purun(w, d, c=('#c9a45c', '#a8322a', '#2f6a4a')):
    """tikar purun: anyaman kotak berwarna"""
    def f(x, t, bs):
        n = t.nodes.new('ShaderNodeTexChecker'); n.inputs['Scale'].default_value = 9; n.inputs['Color1'].default_value = hx(c[0]); n.inputs['Color2'].default_value = hx('#b98f48'); q = t.nodes.new('ShaderNodeTexChecker'); q.inputs['Scale'].default_value = 2.25; q.inputs['Color1'].default_value = (0, 0, 0, 1); q.inputs['Color2'].default_value = (1, 1, 1, 1); k = t.nodes.new('ShaderNodeTexChecker'); k.inputs['Scale'].default_value = 4.5; k.inputs['Color1'].default_value = hx(c[1]); k.inputs['Color2'].default_value = hx(c[2]); mx = t.nodes.new('ShaderNodeMixRGB'); p = _pos_(t)
        for z in (n, q, k): t.links.new(p, z.inputs[0])
        mt = t.nodes.new('ShaderNodeMath'); mt.operation = 'MULTIPLY'; mt.inputs[1].default_value = .62; t.links.new(q.outputs[1], mt.inputs[0]); t.links.new(mt.outputs[0], mx.inputs[0]); t.links.new(n.outputs[0], mx.inputs[1]); t.links.new(k.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], bs.inputs[0])
    keping(w, d, .010, P_('pr' + str(c), c[0], f), 0, .02)
import perabot as _P
_pos_ = lambda t: _P._pos(t, False); P_ = _P._pola
def jam(r=.16): tabung((0, -.03, 0), r, .04, m('#7a4a2a', .4), 32, .006, putar=(PI / 2, 0, 0)); tabung((0, -.052, 0), r * .86, .004, m('#fbf8ef', .6), 32, putar=(PI / 2, 0, 0)); [kotak((math.sin(i * PI / 6) * r * .72, -.056, math.cos(i * PI / 6) * r * .72), (.008, .002, .022 if i % 3 == 0 else .012), m('#23201c', .6), putar=(0, i * PI / 6, 0)) for i in range(12)]
def kalender(): kotak((0, -.01, .0), (.34, .012, .48), m('#fdfcf8', .7)); kotak((0, -.018, .13), (.32, .004, .19), m('#4f8a5a', .6)); kotak((0, -.019, .11), (.32, .003, .07), m('#c98a3a', .6)); [kotak((-.13 + c * .043, -.018, -.02 - b * .04), (.026, .003, .02), m('#c8322a' if c == 0 else '#3a3a3a', .6)) for c in range(7) for b in range(5)]; kotak((0, -.02, .245), (.34, .02, .02), m('#a8322a', .5))
def kipas(t=1.2): tabung((0, 0, .02), .19, .04, m('#e8eaec', .4), 28, .01); tabung((0, 0, t * .48), .016, t * .92, m('#cfd4d8', .3), 10); bola((0, .03, t), .07, m('#e8eaec', .4), 16, (1, 1.3, 1)); [torus((0, -.06 - j * .05, t), .20, .006, m('#cfd4d8', .3), 36, 6, (PI / 2, 0, 0)) for j in (0, 1)]; [pipa([(0, -.12, t), (math.cos(i * PI / 9) * .2, -.085, t + math.sin(i * PI / 9) * .2)], .003, m('#cfd4d8', .3), 4) for i in range(18)]; halang(0, 0, .36, .36)
def dispenser(): kotak((0, 0, .5), (.32, .34, 1.0), m('#eef0f2', .4), .03, 2); kotak((0, -.14, .78), (.22, .08, .16), m('#23262d', .4), .01, 1); [tabung((x, -.19, .8), .014, .05, m(c, .4), 8) for x, c in ((-.06, '#d8322a'), (.06, '#2f6fd0'))]; tabung((0, 0, 1.17), .135, .3, m('#9cc8e8', .15), 24, .02); tabung((0, 0, 1.03), .05, .08, m('#9cc8e8', .2), 14); bola((0, 0, 1.32), .135, m('#9cc8e8', .15), 20, (1, 1, .35)); halang(0, 0, .34, .36); titik('minum', 0, -.6, 90)
def jahit():
    """mesin jahit kayuh dan kain"""
    k = kayu('#9a6a3c', '#6f4724'); kotak((0, 0, .74), (1.02, .48, .04), k, .008, 1); [pipa([(i * .44, -.2, .0), (i * .36, 0, .4), (i * .44, .2, .0)], .016, m('#23262d', .5), 8) for i in (-1, 1)]; [pipa([(i * .36, 0, .4), (i * .42, 0, .73)], .018, m('#23262d', .5), 8) for i in (-1, 1)]; kotak((0, -.02, .1), (.5, .26, .02), m('#23262d', .5), .006, 1); torus((.3, .05, .36), .17, .012, m('#23262d', .5), 32, 6, (0, PI / 2, 0))
    h = m('#17191e', .25); kotak((.05, 0, .785), (.42, .17, .05), h, .012, 2); kotak((.21, 0, .93), (.10, .12, .26), h, .03, 3); kotak((.03, 0, 1.03), (.40, .09, .09), h, .03, 3); kotak((-.15, 0, .94), (.06, .08, .22), h, .015, 2); tabung((.285, 0, .99), .065, .025, m('#c8ccd0', .3), 20, putar=(0, PI / 2, 0)); tabung((.1, 0, 1.11), .018, .06, m('#d8432f', .6), 10)
    u = np.linspace(0, 1, 12); v = np.linspace(0, 1, 8); P = np.array([[(-.5 + .62 * a, -.20 + .36 * b, .768 + .012 * math.sin(a * 9 + b * 4) + .01 * math.sin(b * 11) - max(0, .18 - a) * 1.4) for b in v] for a in u]); muka(P, loreng(['#c8487a', '#e8a0bc', '#c8487a', '#f4d8e2'], .05, 'X')); halang(0, 0, 1.02, .5); titik('jahit', -.1, -.55, 90, lx=-.1, ly=-.46, lz=.0, lh=90)
def bangkukecil(c='#b98552'): keping(.34, .3, .035, kayu(c, '#8f6034'), .41, .03); kaki4(.34, .3, .41, kayu('#8f6034', '#6a4424'), .018, .05, .03)
def bangkupanjang(w=2.0, b='#5f8a7f'):
    """bangku kayu bersandaran dengan alas empuk"""
    k = kayu('#a8713f', '#7d4d27'); kotak((0, 0, .36), (w, .62, .05), k, .01, 1); kaki4(w, .62, .36, k, .03, .06); [kotak((0, .29, z), (w, .035, .08), k, .008, 1) for z in (.58, .74, .90)]; [pipa([(i * (w / 2 - .04), .29, .36), (i * (w / 2 - .04), .31, .96)], .026, k, 8) for i in (-1, 0, 1)]; [(pipa([(i * (w / 2 - .03), -.28, .36), (i * (w / 2 - .03), -.28, .60)], .024, k, 8), kotak((i * (w / 2 - .03), -.0, .61), (.07, .62, .035), k, .008, 1)) for i in (-1, 1)]; n = 3; l = (w - .16) / n
    tandai(lambda: [kotak(((i - 1) * l, -.02, .425), (l - .015, .54, .09), m(b, .95), .035, 3) for i in range(n)], '_kain'); halang(0, .02, w, .66); [titik('sofa', (i - 1) * l, -.62, -90, lx=(i - 1) * l, ly=-.06, lz=.47, lh=-90) for i in range(n)]
def sofa2(w=1.95, n=2, b='#8a94a8', bt=('#e8b04a', '#d8654a')):
    k = m(b, .95)
    def f():
        kotak((0, 0, .22), (w, .84, .20), k, .05, 3); kotak((0, .33, .55), (w, .20, .62), k, .08, 3); [kotak((i * (w / 2 - .09), -.02, .40), (.18, .84, .46), k, .07, 3) for i in (-1, 1)]; l = (w - .36) / n; [kotak(((i - (n - 1) / 2) * l, -.07, .39), (l - .015, .62, .17), k, .055, 3) for i in range(n)]; [kotak(((i - (n - 1) / 2) * l, .21, .64), (l - .03, .16, .40), k, .06, 3, putar=(-.16, 0, 0)) for i in range(n)]
    tandai(f, '_kain'); [bantal((i * (w / 2 - .34), .06, .62), (.40, .40, .15), m(bt[0 if i < 0 else 1], .9), putar=(1.15, 0, .25 * i)) for i in ((-1, 1) if n > 1 else ())]; [tabung((i * (w / 2 - .12), j * .32, .06), .022, .12, m('#4a3020', .5), 8) for i in (-1, 1) for j in (-1, 1)]; l = (w - .36) / n; halang(0, .02, w, .86); [titik('sofa', (i - (n - 1) / 2) * l, -.66, -90, lx=(i - (n - 1) / 2) * l, ly=-.10, lz=.475, lh=-90) for i in range(n)]
def mejapendek(w=.95, d=.5, t=.36, b=('#b98552', '#8f6034')): keping(w, d, .035, kayu(*b), t - .035, .05); kaki4(w, d, t - .035, kayu('#8f6034', '#6a4424'), .02); halang(0, 0, w, d)
def toples(c='#d8432f', isi='#e0a84a', r=.055): tabung((0, 0, .06), r, .12, m('#dfeaec', .1), 20, .006); tabung((0, 0, .05), r * .9, .09, m(isi, .8), 16); tabung((0, 0, .13), r * 1.02, .025, m(c, .4), 20, .005)
def tudung(r=.26): bola((0, 0, .0), r, loreng(['#d8432f', '#f4e2c0', '#e8b04a', '#f4e2c0'], .035, 'Z'), 24, (1, 1, .62)); bola((0, 0, r * .63), .02, m('#8a5a34', .5), 8)
def rice(): tabung((0, 0, .12), .13, .22, m('#f2f2f0', .35), 28, .02); tabung((0, 0, .24), .125, .03, m('#d8dade', .3), 28, .01); kotak((0, -.13, .11), (.08, .02, .08), m('#3a3f4a', .4), .006, 1); bola((0, 0, .262), .02, m('#3a3f4a', .4), 8)
def karungberas(): kotak((0, 0, .26), (.38, .28, .52), m('#f0ede2', .9), .09, 4); kotak((0, -.135, .30), (.26, .02, .24), m('#2f7a4a', .7), .008, 1); kotak((0, 0, .55), (.22, .10, .10), m('#f0ede2', .9), .04, 3); halang(0, 0, .36, .28)
def tabunggas(c='#4f9a3f'): tabung((0, 0, .18), .125, .27, m(c, .4), 24, .05); torus((0, 0, .36), .085, .012, m(c, .4), 24, 6); tabung((0, 0, .34), .03, .07, m('#caa551', .3), 10)
def lemarihias(w=1.1, t=1.7):
    """lemari kaca berisi piring dan cangkir"""
    k = kayu('#8a5a34', '#653e20', 1, False, 2); [kotak((i * (w / 2 - .02), 0, t / 2), (.04, .38, t), k, .006, 1) for i in (-1, 1)]; kotak((0, .18, t / 2), (w, .02, t), k); kotak((0, 0, .32), (w, .38, .6), k, .008, 1); [kotak((i * w / 4, -.195, .32), (w / 2 - .03, .012, .54), kayu('#a87246', '#80522c', 1, False, 2), .006, 1) for i in (-1, 1)]; [kotak((0, 0, z), (w, .36, .022), k) for z in (.63, 1.0, 1.36)]; kotak((0, 0, t), (w + .06, .42, .04), k, .008, 1)
    for z in (.64, 1.01):
        for i in range(4): x = -w / 2 + .16 + i * (w - .32) / 3; (tabung((x, .09, z + .11), .095, .012, m('#f7f5ee', .25), 24, .003, (PI / 2 - .18, 0, 0)), tabung((x, .083, z + .11), .06, .012, m(('#5a8ac8', '#d8654a', '#5a9a5a', '#c89a3a')[i], .3), 24, 0, (PI / 2 - .18, 0, 0))) if z < .9 else (tabung((x, 0, z + .04), .035, .07, m('#f7f5ee', .25), 16), torus((x + .04, 0, z + .04), .018, .005, m('#f7f5ee', .25), 12, 5, (PI / 2, 0, 0)))
    [tabung((-w / 2 + .2 + i * .24, 0, 1.44), .045, .13, m(c, .3), 16, .006, r2=.03) for i, c in enumerate(('#c8432c', '#3a6a9a', '#d8b04a', '#4f8a5a'))]; halang(0, 0, w, .4)
def tanggui(r=.3):
    """topi lebar khas Banjar, digantung di dinding"""
    tabung((0, -.05, 0), r, .10, ubin('#d8b06a', '#c49a54', '#8a6230', (.05, .05), .003, 'xz', .5), 40, 0, (PI / 2, 0, 0), r2=.02); torus((0, -.01, 0), r, .008, m('#8a2f22', .7), 40, 6, (PI / 2, 0, 0))
def pemandanganrumah(x, z, w=.7, h=.48, i=0): pemandangan((x, -.02, z), w, h, (('#f7b267', '#f4845f', '#7a4f6b', '#2f3e5e'), ('#a8d4e8', '#7ab06a', '#4f8a4a', '#2f5a38'), ('#ffd9a0', '#c8a05a', '#8a6a3a', '#4a3a24'))[i % 3])
def rambutfoto(x, z, sel, w=.3, h=.4, b='#5a3a22'): kotak((x, -.018, z), (w + .07, .03, h + .07), m(b, .4), .006, 1); lembar((x, -.035, z), w, h, sel, 4, gbr('fotorumah'))
def sandal(x, y, a, c): grup(lambda: [(keping(.095, .25, .02, m(c, .8), 0, .045, i * .06), pipa([(i * .06 - .035, .0, .02), (i * .06, .05, .045), (i * .06 + .035, .0, .02)], .006, m('#23262d', .6), 5)) for i in (-1, 1)], x, y, a)
def raksandal(w=.8): k = kayu('#a8713f', '#7d4d27'); [kotak((0, 0, z), (w, .3, .025), k) for z in (.06, .3, .54)]; [kotak((i * w / 2, 0, .29), (.03, .3, .58), k) for i in (-1, 1)]; [sepatu_(BJ[(i * 3 + j) % 10], -w / 2 + .14 + i * .18, z) for j, z in enumerate((.08, .32)) for i in range(4)]; halang(0, 0, w, .32)
def sepatu_(c, x, z): grup(lambda: sepatu(c), x, 0, 90, z)
def bohlam(x, y, t, daya=46, kap=True):
    """lampu gantung sederhana"""
    pipa([(x, y, t), (x, y, t - .22)], .006, m('#23262d', .6), 5); kap and tabung((x, y, t - .27), .17, .10, m('#f4f0e4', .5), 28, r2=.05); bola((x, y, t - .33), .045, m('#fff4dc', 1, pancar=5, warna_pancar='#ffe2b0'), 12); B.lampu((x, y, t - .38), (x, y, 0), .22, daya, '#ffdcaa', sebar=172)
def plafon(w, d, t, n=4):
    """list kayu di langit-langit"""
    b = m('#e6dcc8', .7); [kotak((0, -d / 2 + d * i / n, t - .012), (w, .05, .024), b) for i in range(1, n)]; [kotak((-w / 2 + w * i / n, 0, t - .012), (.05, d, .024), b) for i in range(1, n)]
def lis(w, d, t, c='#ffffff'): b = m(c, .6); [kotak((0, j * (d / 2 - .03), t - .04), (w, .06, .08), b, .01, 1) for j in (-1, 1)]; [kotak((i * (w / 2 - .03), 0, t - .04), (.06, d, .08), b, .01, 1) for i in (-1, 1)]
def setel_makan(w, d, kursi_, bt=None, n=4, b=None, bundar=0):
    (mejabundar(w, .74, b) if bundar else meja(w, d, .74, b)); J = ([(w / 2 * 1.0 * math.cos(a) * 2.9 / 2, w / 2 * math.sin(a) * 2.9 / 2, math.degrees(a) + 90) for a in [PI / 4 + i * PI / 2 for i in range(n)]] if bundar else [(i * w * .25, j * (d / 2 + .26), 180 if j < 0 else 0) for j in (-1, 1) for i in (-1, 1)][:n])
    if bundar: J = [(math.cos(a) * (w + .30), math.sin(a) * (w + .30), math.degrees(a) - 90) for a in [PI / 4 + i * PI / 2 for i in range(n)]]
    [grup(lambda: kursi_makan(kursi_, bt), x, y, a) for x, y, a in J]
def kursi_makan(k, bt):
    kaki4(.42, .42, .45, k, .02, .03, .02); keping(.44, .44, .035, k, .44, .05); [pipa([(i * .18, .19, .46), (i * .175, .24, .94)], .018, k, 8) for i in (-1, 1)]; [kotak((0, .215 + (z - .5) * .1, z), (.36, .02, .07), k, .008, 1) for z in (.64, .78, .91)]; bt and kotak((0, 0, .49), (.4, .4, .04), m(bt, .9), .018, 2); halang(0, 0, .40, .40); titik('makan', 0, .62, -90, lx=0, ly=.0, lz=.48 if not bt else .51, lh=-90)
W_ = {'siang': .56, 'malam': .40}
# ---------- 1. rumah kayu ----------
@ruang
def warga1():
    w, d, t = 8.6, 7.8, 3.05; n_ = '#a89a84'; dp = papan('#ece5d8', '#e2d9c8', n_, (3.1, .17), 'xz'); ds = papan('#ece5d8', '#e2d9c8', n_, (3.1, .17), 'yz'); J = [('s', 1.6, 1.9, .9, 1.3), ('b', -1.7, 1.3, .95, 1.25), ('t', 1.2, 1.3, .95, 1.25), ('u', 1.9, 1.5, 1.15, .95)]
    rumah(w, d, t, papan('#b98652', '#a47242', '#54351c', (1.7, .14)), {'u': dp, 's': dp, 't': ds, 'b': ds}, plin='#8a6a4a', jendela=J, pintu=('s', -2.6, .95), langit='#f2ead8'); plafon(w, d, t, 5)
    for s, g, l, b, h in J[:3]: didinding(lambda: gorden(l, b - .12, b + h + .06), s, g, w, d)
    tembok(-4.3, .65, -.7, .65, t, dp, pintu=[(.62, .82, -1)], plin='#8a6a4a'); tembok(-.75, .7, -.75, 3.9, t, ds, pintu=[(2.35, .76, -1)], plin='#8a6a4a'); tembok(-.7, .65, 4.3, .65, t, dp, buka=[(2.5, 4.55, 2.35)], plin='#8a6a4a')
    # ruang keluarga
    grup(lambda: lampit(3.3, 2.5), -2.0, -1.25); grup(lambda: (rakTV(1.5, False), grup(lambda: tv(1.16, 1.0), 0, .02), titik('tv', 0, -1.25, 90)), -1.95, .36, 0, bagian='tv')
    grup(lambda: (mejapendek(.85, .5, .30), grup(toples, -.2, .05, 0, .30), grup(lambda: toples('#2f7a4a', '#c8743a'), -.06, -.06, 0, .30)), -2.0, -1.0)
    for x, y, h in ((-2.85, -1.75, 80), (-2.0, -1.95, 90), (-1.1, -1.75, 105)): titik('lantai', x, y, h)
    grup(lambda: bantal((0, 0, .09), (.62, .42, .18), loreng(['#c8503f', '#f0e2c4'], .07)), -3.35, -1.95, 20); grup(lambda: bantal((0, 0, .09), (.62, .42, .18), loreng(['#3f6f8f', '#f0e2c4'], .07)), -.55, -2.2, -30)
    grup(lambda: bangkupanjang(2.0), -1.6, -3.5, 180); grup(lemarihias, -4.05, -3.15, 90); grup(kipas, -.35, -.25, -35, bagian='kipas')
    grup(jahit, 3.98, -1.2, -90, bagian='jahit'); grup(bangkukecil, 3.38, -1.3, 0, bagian='jahit')
    grup(lambda: [rambutfoto(x, 2.02 + dz, s, .30, .38) for x, dz, s in ((-.55, 0, 5), (0, .06, 9), (.55, 0, 2))], -1.95, .595, 0); grup(jam, -3.1, .595, 0, 2.3)
    didinding(lambda: grup(kalender, 0, 0, 0, 1.75), 'b', -.35, w, d); didinding(lambda: grup(tanggui, 0, 0, 0, 1.95), 't', -.25, w, d); didinding(lambda: pemandanganrumah(0, 1.85, .8, .5, 1), 's', .0, w, d)
    grup(raksandal, 3.72, -3.72, 180); [sandal(x, y, a, c) for x, y, a, c in ((3.3, -3.35, 100, '#3a6a9a'), (3.05, -3.62, 80, '#a8322a'))]
    # dapur
    grup(lambda: dapur(2.9, False, '#c9d6c4'), 2.6, 3.58); grup(lambda: kulkas('#a8cfc8'), .0, 3.56); grup(rice, 3.75, 3.62, 0, .9); grup(karungberas, 3.98, 2.75, -90); grup(tabunggas, 3.98, 2.3)
    grup(lambda: (setel_makan(1.25, .8, kayu('#a8713f', '#7d4d27', 2), None), grup(tudung, 0, .02, 0, .745)), 1.5, 1.75); titik('dapur2', .75, 2.75, 90)
    didinding(lambda: ([pipa([(x, -.03, 1.95), (x, -.05, 1.86)], .006, m('#23262d'), 5) for x in (-.4, -.1, .2)], [grup(lambda: (tabung((0, -.05, 1.72), .12, .05, m('#2b2d33', .4), 20, .01, (PI / 2, 0, 0)), pipa([(0, -.05, 1.83), (0, -.05, 1.9)], .01, m('#2b2d33', .4), 5)), x) for x in (-.4, .2)]), 't', -1.9, w, d)
    for x, y, e in ((-2.0, -1.4, 52), (2.5, -1.6, 34), (1.6, 2.2, 48)): bohlam(x, y, t, e)
    B.matahari((-.55, .62, -.72), 2.4, '#ffe9c8', 1.5); return {'waktu': ['siang', 'malam'], 'sasaran': W_, 'lain': {'tn': t}}
# ---------- 2. rumah tembok ----------
@ruang
def warga2():
    w, d, t = 9.4, 8.2, 3.1; dd = m('#efe9dd', .9); J = [('s', 1.7, 1.8, .9, 1.35), ('s', -1.9, 1.4, .9, 1.35), ('b', -1.5, 1.4, .9, 1.35), ('t', .6, 1.5, .9, 1.35), ('u', 2.3, 1.2, 1.2, .9)]
    rumah(w, d, t, ubin('#efe9dd', '#e7dfd0', '#bfb5a1', .5), dd, jendela=J, pintu=('s', 3.5, .95), langit='#fbfaf6'); lis(w, d, t)
    for s, g, l, b, h in J[:4]: didinding(lambda: gorden(l, b - .15, b + h + .08), s, g, w, d)
    tembok(-4.7, 1.05, .1, 1.05, t, dd, pintu=[(.62, .82, -1), (4.2, .76, -1)]); tembok(.05, 1.1, .05, 4.1, t, dd); tembok(.1, 1.05, 4.7, 1.05, t, dd, buka=[(2.3, 3.5, 2.4)])
    # ruang tamu dan keluarga
    grup(lambda: tandai(lambda: karpet(2.7, 2.0, m('#c9bda8', .95), .1, m('#8a7a62', .95)), '_karpet'), -2.1, -1.0); grup(lambda: (rakTV(1.8, False), grup(lambda: tv(1.35, 1.06), 0, .02), titik('tv', 0, -1.3, 90)), -2.1, .74, 0, bagian='tv'); grup(lambda: grup(konsol, 0, 0, 0, .5), -1.45, .72, 0, 0, bagian='konsol')
    grup(lambda: sofa2(2.0, 2), -2.1, -2.75, 180); grup(lambda: sofa2(.95, 1, bt=()), -.05, -1.3, -75); grup(lambda: (mejapendek(1.0, .55, .38), grup(toples, -.25, .08, 0, .38), label((.2, .0, .38), (.2, .14, .03), 52)), -2.1, -1.15)
    for x, y, h in ((-3.05, -1.35, 75), (-1.15, -.55, 130)): titik('lantai', x, y, h)
    grup(lambda: [rambutfoto(x, 2.08 + dz, s, .32, .42) for x, dz, s in ((-.72, 0, 1), (0, .05, 6), (.72, 0, 11))], -2.1, .995, 0); grup(jam, -3.35, .995, 0, 2.35); didinding(lambda: pemandanganrumah(0, 1.9, .95, .6, 0), 's', .25, w, d); didinding(lambda: grup(kalender, 0, 0, 0, 1.8), 'b', .1, w, d)
    grup(lambda: pot(1.25), -4.3, -.35); grup(raksandal, -4.25, -3.7, 120)
    # meja belajar
    grup(lambda: (meja(1.25, .6, .74, kayu('#d8b98a', '#b8945f')), kotak((.0, .1, .755), (.34, .24, .016), m('#3a3f4a', .3), .004, 1), [label((-.45, .1 + i * .0, .74 + i * .035), (.2, .15, .034), 50 + i) for i in range(3)], tabung((.48, .12, .755), .06, .02, m('#c8432c', .4), 16), pipa([(.48, .12, .76), (.44, .14, 1.02), (.34, .04, 1.14)], .011, m('#c8432c', .4), 6), tabung((.30, .0, 1.11), .075, .08, m('#c8432c', .4), 16, putar=(.5, -.5, 0), r2=.03), titik('belajar', 0, -.62, 90, lx=0, ly=-.44, lz=.48, lh=90)), 4.32, -2.55, -90); grup(lambda: kursi(kayu('#d8b98a', '#b8945f', 2), '#3f7f9f'), 3.9, -2.55, 90); grup(lambda: rakbuku(1.1), 2.6, -3.9, 180, bagian='rakbuku')
    # makan dan dapur
    grup(lambda: (setel_makan(.58, .58, kayu('#8a5a34', '#653e20', 2), '#c8654a', 4, None, 1), grup(tudung, 0, 0, 0, .745)), 2.35, -.75)
    grup(lambda: dapur(3.4, True, '#e9e3d6'), 2.85, 3.76); grup(lambda: kulkas('#d9dee2'), .48, 3.75); grup(rice, 4.3, 3.82, 0, .9); grup(dispenser, 4.42, 2.5, -90); titik('dapur2', 1.6, 2.75, 90)
    for x, y, e in ((-2.1, -1.4, 60), (2.3, -1.2, 52), (2.5, 2.5, 46)): lampuk(x, y, t, e); tabung((x, y, t - .03), .19, .05, m('#fff8ea', 1, pancar=3.4, warna_pancar='#fff0d2'), 28, .01)
    B.matahari((-.62, .5, -.7), 2.5, '#ffe9c8', 1.5); return {'waktu': ['siang', 'malam'], 'sasaran': W_, 'lain': {'tn': t}}
# ---------- 3. rumah minimalis ----------
@ruang
def warga3():
    w, d, t = 10.4, 8.6, 3.2; dd = m('#f0ede6', .9); J = [('s', -.5, 3.2, .35, 2.2), ('b', -1.9, 1.4, .5, 2.0), ('t', 1.6, 1.8, .5, 2.0), ('u', 3.0, 1.6, 1.25, .9)]
    rumah(w, d, t, papan('#c9ab84', '#b9996f', '#8a6c48', (1.9, .19)), dd, jendela=J, pintu=('s', 4.3, 1.0), langit='#ffffff', plin='#ffffff'); lis(w, d, t)
    for s, g, l, b, h in J[:3]: didinding(lambda: gorden(l, .06, 2.72, 9), s, g, w, d)
    tembok(-5.2, 1.35, -.9, 1.35, t, dd, pintu=[(.66, .82, -1)], plin='#ffffff'); tembok(-.95, 1.4, -.95, 4.3, t, dd, pintu=[(2.1, .76, -1)], plin='#ffffff')
    k = kayu('#a5764a', '#7e5631', 1, False, 2); [kotak((-3.75 + i * .07, 1.27, 1.45), (.045, .035, 2.7), k) for i in range(38)]; kotak((-2.45, 1.10, .36), (2.3, .40, .30), m('#ffffff', .35), .012, 2); halang(-2.45, 1.10, 2.3, .42); grup(lambda: (tv(1.62, 1.28), titik('tv', 0, -1.5, 90)), -2.45, 1.16, 0, bagian='tv')
    grup(lambda: tandai(lambda: karpet(3.2, 2.2, m('#d8d2c6', .95), .05), '_karpet'), -2.5, -1.0); grup(lambda: sofa2(2.7, 3, '#8a8f96', ('#d8a04a', '#3f6a6f')), -2.7, -2.75, 180); grup(lambda: sofa2(1.0, 1, '#8a8f96', ()), -4.55, -1.35, 90)
    grup(lambda: (tabung((0, 0, .33), .42, .03, kayu('#8a5a34', '#653e20'), 40, .006), [pipa([(math.cos(a) * .3, math.sin(a) * .3, 0), (math.cos(a) * .22, math.sin(a) * .22, .32)], .012, m('#1c1e22', .4), 6) for a in (0, 2.1, 4.2)], halang(0, 0, .72, .72), grup(lambda: toples('#1c1e22', '#a8642a'), .12, .05, 0, .345)), -2.5, -1.0)
    for x, y, h in ((-3.3, -1.2, 75), (-1.6, -.9, 110)): titik('lantai', x, y, h)
    grup(lambda: pot(1.5), -4.75, .85); grup(lambda: pot(1.1, 'kecil'), -.55, -3.85); didinding(lambda: [rambutfoto(x, 1.75, s, .5, .64, '#1c1e22') for x, s in ((-.34, 4), (.34, 12))], 't', -.55, w, d); grup(lambda: (tabung((0, 0, .015), .16, .03, m('#1c1e22', .4), 24), pipa([(0, 0, .02), (0, 0, 1.6), (.1, -.1, 1.78), (.3, -.2, 1.72)], .012, m('#1c1e22', .4), 8), tabung((.34, -.22, 1.63), .15, .18, m('#fff4dc', .7, pancar=1.2, warna_pancar='#ffdca0'), 24, r2=.09)), -4.9, -2.55, -30)
    # meja kerja
    grup(lambda: (meja(1.5, .7, .74, kayu('#c9a06a', '#a87e48'), m('#1c1e22', .4)), kotak((0, .18, 1.08), (.66, .03, .40), m('#15171c', .3), .008, 1), (lambda s: s.__setitem__('layar', 1))(kotak((0, .162, 1.08), (.62, .006, .36), m('#07090c', .15), nama='LAYAR')), pipa([(0, .2, .76), (0, .2, .95)], .018, m('#2b2d33', .4), 8), keping(.24, .16, .012, m('#2b2d33', .4), .74, .03, 0, .18), kotak((0, -.12, .755), (.42, .13, .016), m('#e8eaee', .5), .006, 1), kotak((.31, -.12, .756), (.06, .10, .022), m('#e8eaee', .5), .012, 2), tabung((-.52, .05, .79), .035, .09, m('#d8654a', .4), 14), titik('belajar', 0, -.68, 90, lx=0, ly=-.52, lz=.50, lh=90)), 4.78, -2.1, -90); grup(lambda: (tabung((0, 0, .06), .24, .03, m('#1c1e22', .4), 5), tabung((0, 0, .26), .03, .4, m('#8a8f96', .3), 10), keping(.48, .46, .07, m('#2b2d33', .9), .44, .1), kotak((0, .24, .84), (.44, .06, .56), m('#2b2d33', .9), .05, 3), halang(0, 0, .46, .46)), 4.24, -2.1, 90); grup(lambda: rakbuku(1.0, 2.0), 4.0, -4.08, 180, bagian='rakbuku')
    # dapur pulau
    grup(lambda: (kotak((0, 0, .44), (2.2, .75, .88), m('#3f5a56', .5), .01, 1), keping(2.4, .95, .05, bintik('#f1eee8', '#dcd6cb', 14), .88, .03), halang(0, 0, 2.3, .85), [grup(lambda: (keping(.38, .36, .05, kayu('#a5764a', '#7e5631'), .64, .1), kaki4(.38, .36, .64, m('#1c1e22', .4), .014, .04, .05), titik('makan', 0, -.55, 90, lx=0, ly=.02, lz=.69, lh=90), halang(0, 0, .34, .34)), x, -.72, 0) for x in (-.72, 0, .72)], tabung((.75, .1, .97), .15, .07, m('#f4f0e6', .4), 24, .01, r2=.19), [bola((.75 + x, .1 + y, 1.02), .045, m(c, .5), 10) for x, y, c in ((-.05, .02, '#e8a01c'), (.05, .03, '#d8432f'), (0, -.05, '#8ab83a'))]), 2.1, 1.35)
    grup(lambda: dapur(3.6, True, '#e9e6df', m('#f1eee8', .3)), 2.3, 3.96); grup(lambda: (kulkas('#8a9096'), 0), 4.72, 3.9); grup(rice, .8, 4.02, 0, .9); titik('dapur2', 3.3, 2.5, 90)
    for x in (1.5, 2.7): pipa([(x, 1.35, t), (x, 1.35, 2.16)], .005, m('#1c1e22'), 5); tabung((x, 1.35, 2.08), .15, .16, m('#1c1e22', .4), 28, r2=.05); bola((x, 1.35, 2.02), .05, m('#fff4dc', 1, pancar=5, warna_pancar='#ffe2b0'), 12); B.lampu((x, 1.35, 1.96), (x, 1.35, 0), .18, 15, '#ffdcaa', sebar=130)
    for x, y, e in ((-2.5, -1.2, 58), (-3.9, -2.9, 26), (2.4, -1.6, 48), (2.3, 2.9, 40)): lampuk(x, y, t, e, .4); tabung((x, y, t - .012), .11, .02, m('#fff8ea', 1, pancar=4, warna_pancar='#fff0d2'), 28)
    B.matahari((-.5, .62, -.7), 2.5, '#ffe9c8', 1.5); return {'waktu': ['siang', 'malam'], 'sasaran': W_, 'lain': {'tn': t}}
# ---------- 4. pondok ----------
def anyaman(a, b, bidang):
    """anyaman bambu: bilah tegak dan mendatar berselang-seling"""
    def f(x, t, bs):
        g = t.nodes.new('ShaderNodeNewGeometry'); sp = t.nodes.new('ShaderNodeSeparateXYZ'); cb = t.nodes.new('ShaderNodeCombineXYZ'); t.links.new(g.outputs['Position'], sp.inputs[0]); i = {'xy': (0, 1), 'xz': (0, 2), 'yz': (1, 2)}[bidang]; t.links.new(sp.outputs[i[0]], cb.inputs[0]); t.links.new(sp.outputs[i[1]], cb.inputs[1]); U = .15
        def bilah(pj, lb, w1, w2): q = t.nodes.new('ShaderNodeTexBrick'); q.offset = 0; q.inputs['Scale'].default_value = 1; q.inputs['Brick Width'].default_value = pj; q.inputs['Row Height'].default_value = lb; q.inputs['Mortar Size'].default_value = .0028; q.inputs['Mortar Smooth'].default_value = .4; q.inputs['Color1'].default_value = hx(w1); q.inputs['Color2'].default_value = hx(w2); q.inputs['Mortar'].default_value = hx('#7a5a30'); t.links.new(cb.outputs[0], q.inputs[0]); return q
        A, C = bilah(9, U / 4, a, b), bilah(U / 4, 9, b, a); k = t.nodes.new('ShaderNodeTexChecker'); k.inputs['Scale'].default_value = 1 / U; t.links.new(cb.outputs[0], k.inputs[0]); mx = t.nodes.new('ShaderNodeMixRGB'); t.links.new(k.outputs[1], mx.inputs[0]); t.links.new(A.outputs[0], mx.inputs[1]); t.links.new(C.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], bs.inputs[0])
    return P_('an' + a + b + bidang, a, f)
def tajau(t=.62, c='#6a4022'): P = [(.11, 0), (.19, .12), (.24, .34), (.22, .5), (.12, .58), (.13, .62)]; [tabung((0, 0, (z0 + z1) / 2 * t / .62), r0, (z1 - z0) * t / .62, m(c, .35), 28, 0, r2=r1) for (r0, z0), (r1, z1) in zip(P, P[1:])]; halang(0, 0, .42, .42)
def jaringikan(w=1.1, h=.9):
    """jaring digantung di dinding"""
    b = m('#d8d2bc', .9); n = 9; [pipa([(-w / 2 + w * i / n, -.03, h), (-w / 2 + w * i / n + .05 * math.sin(i), -.05 - .03 * math.sin(i * 1.3), h * .5), (-w / 2 + w * i / n * .9 + .06, -.04, .06 * math.sin(i * 2) + .05)], .0028, b, 4) for i in range(n + 1)]; [pipa([(-w / 2 + w * i / 8, -.045 - .02 * math.sin(i), h * (1 - j / 7) - .03 * math.sin(i * .8)) for i in range(9)], .0028, b, 4) for j in range(7)]; [bola((-w / 2 + w * i / 7, -.05, h), .022, m('#e8843a', .6), 8) for i in range(8)]
@ruang
def warga4():
    w, d, t = 6.8, 6.4, 2.85; a1, a2 = anyaman('#d9b87c', '#c6a262', 'xz'), anyaman('#d9b87c', '#c6a262', 'yz'); J = [('s', 1.3, 1.3, .8, 1.15), ('b', -.6, 1.2, .8, 1.15), ('t', .9, 1.2, .8, 1.15)]
    rumah(w, d, t, papan('#a8804e', '#93693a', '#3f2a16', (2.3, .12)), {'u': a1, 's': a1, 't': a2, 'b': a2}, plin='#7a5630', jendela=J, pintu=('s', -1.6, .9), langit='#8a6a44'); ky = kayu('#8a6238', '#64421f', 1, True)
    [kotak((i * (w / 2 - .05), j * (d / 2 - .05), t / 2), (.1, .1, t), ky) for i in (-1, 1) for j in (-1, 1)]; [kotak((x, 0, t - .07), (.09, d, .12), ky) for x in (-2.3, 0, 2.3)]; kotak((0, 0, t - .17), (w, .1, .1), ky); [kotak((-w / 2 + .2 + i * .4, 0, t - .005), (.03, d, .012), m('#6a4c2a', .8)) for i in range(17)]
    for s, g, l, b, h in J: didinding(lambda: gorden(l, b - .05, b + h, 5, .5), s, g, w, d)
    grup(lambda: purun(2.6, 2.0), -1.3, -.6); grup(lambda: purun(1.7, 1.0, ('#c9a45c', '#2f5a8a', '#a8322a')), -2.2, 2.2); grup(lambda: (kotak((0, 0, .07), (1.5, .85, .13), loreng(['#5a8ac8', '#f0ead8', '#5a8ac8', '#c8d8e8'], .06, 'Y'), .05, 3), bantal((-.5, 0, .21), (.38, .55, .15), m('#f4f0e4', .9))), -2.2, 2.45, 0)
    for x, y, h in ((-2.1, -.9, 40), (-1.3, -1.35, 90), (-.45, -.9, 140), (-1.3, .15, -90)): titik('lantai', x, y, h)
    titik('tidur', -2.2, 1.7, 90, lx=-2.2, ly=2.45, lz=.14, lh=180)
    grup(lambda: (kotak((0, 0, .2), (.5, .34, .4), ky, .008, 1), grup(radio, 0, 0, 0, .4), halang(0, 0, .5, .36), titik('radio', 0, -.6, 90)), -.1, 2.95, 0); didinding(lambda: grup(jaringikan, 0, 0, 0, 1.2), 'u', -.4, w, d); didinding(lambda: grup(tanggui, 0, 0, 0, 1.9), 'b', .75, w, d); didinding(lambda: grup(kalender, 0, 0, 0, 1.6), 't', -.2, w, d)
    # dapur kayu
    def tungku(): kotak((0, 0, .28), (1.5, .7, .5), ky, .01, 1); kotak((0, 0, .56), (1.5, .72, .08), m('#9a8a74', .9), .015, 2); [(kotak((-.35 + i * .34, .0, .68), (.07, .34, .17), m('#7a5040', .95), .02, 2)) for i in range(3)]; [kotak((-.18 + i * .34, -.1, .64), (.05, .42, .05), kayu('#8a6238', '#3a2414'), .01, 1, putar=(0, 0, .1 * i)) for i in range(2)]; grup(lambda: panci('#4a4a4c', .13), -.18, .02, 0, .765); grup(lambda: panci('#8a8e94', .12), .17, .03, 30, .765); titik('dapur', 0, -.75, 90); halang(0, 0, 1.5, .74)
    grup(tungku, 2.35, 2.72); grup(lambda: tajau(), 1.15, 2.85); grup(lambda: tajau(.5, '#4a5a4a'), 3.1, 1.75); grup(karungberas, 3.1, 1.2, -90); didinding(lambda: [(kotak((0, -.12, z), (1.3, .24, .03), ky), [tabung((-.5 + i * .2, -.12, z + .06), .05, .09, m(c, .4), 16) for i, c in enumerate(('#f4f0e6', '#d8654a', '#5a8a6a', '#e8b04a', '#f4f0e6', '#3a6a9a'))]) for z in (1.35, 1.72)], 'u', 2.35, w, d)
    grup(lambda: [pipa([(i * .09, 0, 0), (i * .09 + .1, .16, 1.9)], [.016, .006], kayu('#c89a52', '#a87a38'), 6) for i in range(3)], 3.15, -2.6, -90); grup(lambda: (tabung((0, 0, .14), .17, .26, anyaman('#c8a05a', '#a87e3c', 'xz'), 24, 0, r2=.2)), 2.75, -2.85); grup(lambda: mejapendek(.8, .5, .28), -1.3, -.55); [sandal(x, y, a, c) for x, y, a, c in ((.95, -2.85, 95, '#3a6a9a'), (.7, -2.6, 70, '#4f7a3a'))]
    for x, y, e in ((-1.1, -.4, 40), (1.8, 1.7, 26)): bohlam(x, y, t, e, False)
    B.matahari((-.55, .6, -.7), 2.4, '#ffe9c8', 1.5); return {'waktu': ['siang', 'malam'], 'sasaran': {'siang': .50, 'malam': .36}, 'lain': {'tn': t}}
