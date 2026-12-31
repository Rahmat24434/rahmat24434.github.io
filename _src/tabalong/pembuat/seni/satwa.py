"""satwa.py <nama> <folder> [bingkai,..]: hewan dari bola lebur (metaball), 8 arah, jalan 4 bingkai, diam, dan gerak khas. Arah 0 = timur, berlawanan jarum jam."""
import sys, math, os, json, bpy, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import alat as A, lintasan as LT
from mathutils import Vector, Matrix
s = A.bersih(); n, ke = sys.argv[1], sys.argv[2]; pilih = sys.argv[3].split(',') if len(sys.argv) > 3 else None; os.makedirs(ke, exist_ok=True); EL = math.radians(48); sin, cos, pi = math.sin, math.cos, math.pi
s.render.film_transparent = True; s.cycles.samples = int(os.environ.get('SAMPEL', '36')); al = A.lantai(-9, -9, 9, 9, 0, A.bahan('l', '#8f9a68', .95)); al.is_shadow_catcher = True
A.langit('#c6defa', 1.0); A.matahari(4.9, (.4, .34, -1), '#ffeccb', 5); s.view_settings.exposure = .55; isi = A.lampu((-3, -6, 4), 160, '#fff1dd', 2.5, 'AREA', (3, 6, -3.2)); isi.hide_render = True
SR = lambda h: [pow(int(h[i:i + 2], 16) / 255, 2.2) for i in (1, 3, 5)]
info, OB = {}, []


def bulu(kasar=.86, bintik=26):
    m = bpy.data.materials.get('bulu')
    if m: return m
    m = bpy.data.materials.new('bulu'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; p = N['Principled BSDF']; a = N.new('ShaderNodeVertexColor'); a.layer_name = 'warna'; z = N.new('ShaderNodeTexNoise'); z.inputs['Scale'].default_value = bintik; z.inputs['Detail'].default_value = 5
    r = N.new('ShaderNodeMapRange'); r.inputs[3].default_value = .72; r.inputs[4].default_value = 1.25; x = N.new('ShaderNodeVectorMath'); x.operation = 'SCALE'; L.new(z.outputs[0], r.inputs[0]); L.new(a.outputs[0], x.inputs[0]); L.new(r.outputs[0], x.inputs['Scale']); L.new(x.outputs[0], p.inputs['Base Color']); p.inputs['Roughness'].default_value = kasar; p.inputs['Sheen Weight'].default_value = .25
    b = N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .35; b.inputs['Distance'].default_value = .012; L.new(z.outputs[0], b.inputs['Height']); L.new(b.outputs[0], p.inputs['Normal']); return m


def lebur(B, warna, res=.02):
    """B: [(x, y, z, r[, (sx, sy, sz)])]; warna(x, y, z) -> hex"""
    mb = bpy.data.metaballs.new('mb'); mb.resolution = res; mb.render_resolution = res; mb.threshold = .6; o = bpy.data.objects.new('mb', mb); s.collection.objects.link(o)
    for q in B:
        e = mb.elements.new(); e.co = q[:3]
        if len(q) > 4: e.type = 'ELLIPSOID'; e.size_x, e.size_y, e.size_z = [v for v in q[4]]; e.radius = q[3] / .575; e.size_x *= 1; e.stiffness = 2
        else: e.type = 'BALL'; e.radius = q[3] / .575; e.stiffness = 2
    bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); k = bpy.data.objects.new('tubuh', me); s.collection.objects.link(k); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); c = me.color_attributes.new('warna', 'FLOAT_COLOR', 'POINT')
    for i, v in enumerate(me.vertices): c.data[i].color = (*SR(warna(*v.co)), 1)
    me.materials.clear(); me.materials.append(bulu()); OB.append(k); return k


def telur(r, di, w, putar=(0, 0, 0), kasar=.5, lapis=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=1, location=di, rotation=putar); o = bpy.context.object; o.scale = r; bpy.ops.object.shade_smooth(); o.data.materials.append(w if not isinstance(w, str) else A.bahan('w' + w + str(kasar), w, kasar, lapis=lapis)); OB.append(o); return o


def pipa(T, r, w, kasar=.6): o = A.pipa([tuple(t) for t in T], r, A.bahan('w' + w + str(kasar), w, kasar)); OB.append(o); return o
MATA = lambda x, y, z, r: [telur((r, r, r), (x, t * y, z), '#120d0a', kasar=.12, lapis=1) for t in (-1, 1)]


def kaki(B, x, y, pj, r, a, tekuk, zp, tapak=1.15):
    """satu kaki: ayun a (rad), lutut tekuk"""
    l1, l2 = pj * .52, pj * .48; kx, kz = x + sin(a) * l1, zp - cos(a) * l1; b = a - tekuk; fx, fz = kx + sin(b) * l2, kz - cos(b) * l2
    for i in range(6): f = i / 5; B.append((x + (kx - x) * f, y, zp + (kz - zp) * f, r * (1.5 - .62 * f)))
    for i in range(1, 6): f = i / 5; B.append((kx + (fx - kx) * f, y, kz + (fz - kz) * f, r * (.86 - .08 * f)))
    B.append((fx + r * .35, y, max(fz, r * .75), r * tapak)); return fx, fz


def empat(p, L, H, R, rk, lh, kp, warna, telinga, tanduk=None, ekor=None, makan=0, duduk=0, res=.022, mon=1.0, punuk=0):
    """L panjang badan, H tinggi pinggul, R jari badan, rk jari kaki, lh (maju, naik) leher, kp (jari kepala, panjang moncong)"""
    B = []; ay = 0 if p is None else 1; zt = H + R * .25
    for i in range(7): f = i / 6 - .5; B.append((f * L, 0, zt + (R * .05 if abs(f) > .3 else -R * .06) + punuk * max(0, 1 - abs(f - .32) * 6), R * (1.0 - .35 * (2 * f) ** 4)))
    for i, (x, y, of) in enumerate(((L * .43, .55, 0), (L * .43, -.55, .5), (-L * .43, .55, .5), (-L * .43, -.55, 0))):
        f = 0 if p is None else (p + of) % 1; a = ay * .46 * sin(2 * pi * f); t = ay * (.75 * max(0, cos(2 * pi * f)) if i < 2 else -.55 * max(0, cos(2 * pi * f)) - .1) + (0 if i < 2 else -.12); kaki(B, x, y * R, H, rk, a + (0 if i < 2 else -.08), t, H)
    hx, hz = L * .5 + lh[0], zt + lh[1]
    if makan: hx, hz = L * .5 + lh[0] * 1.25, kp[0] * 1.0 + .02
    x0, z0 = L * .42, zt + R * .3
    for i in range(6): f = i / 5; B.append((x0 + (hx - x0) * f, 0, z0 + (hz - z0) * f, R * .66 * (1 - f) + kp[0] * .82 * f))
    d = (cos(.45 + makan * .75), -sin(.45 + makan * .75)); B.append((hx, 0, hz, kp[0]))
    for i in range(1, 5): f = i / 4; B.append((hx + d[0] * kp[1] * f, 0, hz + d[1] * kp[1] * f, kp[0] * (.92 - .34 * f) * mon))
    lebur(B, warna, res); k = kp[0]; MATA(hx + d[0] * kp[1] * .30 + k * .1, k * .70, hz + d[1] * kp[1] * .30 + k * .50, k * .15); ux, uz = hx + d[0] * kp[1], hz + d[1] * kp[1]
    for t in (-1, 1): telinga and telur((k * telinga[0], k * telinga[1], k * telinga[2]), (hx - k * .15, t * k * telinga[3], hz + k * telinga[4]), bulu2(warna(hx, .5, hz + 9)), (t * telinga[5], 0, t * .3), .9)
    for t in (-1, 1): telur((k * .07, k * .10, k * .07), (ux + d[0] * k * .52 * mon, t * k * .22, uz + d[1] * k * .3 + k * .12), '#1c1412', kasar=.3)
    if tanduk: [pipa([Vector((hx + a * k, t * b * k, hz + c * k)) for a, b, c in tanduk[0]], tanduk[1] * k, tanduk[2], .45) for t in (-1, 1)]
    if ekor: g = 0 if p is None else .12 * sin(2 * pi * p); pipa([(-L * .5 - R * .55, 0, zt + R * .35), (-L * .5 - R * .95, g, zt - R * .1), (-L * .5 - R * 1.0, g * 1.6, zt - ekor[0])], ekor[1], ekor[2], .9); ekor[3] and telur((ekor[1] * 1.7, ekor[1] * 1.7, ekor[1] * 4), (-L * .5 - R * 1.0, g * 1.6, zt - ekor[0]), ekor[3], kasar=.95)
bulu2 = lambda h: A.bahan('b' + h, h, .88, bercak=.25)


def sapi(p, mk):  # sapi Bali: cokelat, kaki dan pantat putih
    w = lambda x, y, z: '#2a211c' if z < .07 else '#ece0cf' if (z < .60 and x < .62) or (x < -.72 and z < 1.2 and abs(y) < .26) else '#623219' if z < 1.0 else '#5a2d17'
    empat(p, 1.35, .92, .37, .068, (.36, .30), (.165, .30), w, (.32, .95, .30, 1.55, .25, .25), ([(-.1, .55, .7), (-.05, 1.25, 1.15), (.1, 1.45, 1.9)], .17, '#2c2420'), (.72, .022, '#6d3b20', '#1c1512'), mk, punuk=.03)
def kerbau(p, mk):
    w = lambda x, y, z: '#1d1a18' if z < .07 else '#7b7068' if z < .25 and x < .8 else '#4a4542' if z < 1.0 else '#3d3937'
    empat(p, 1.55, .84, .45, .088, (.40, .12), (.20, .34), w, (.34, 1.0, .30, 1.6, .1, .15), ([(-.1, .6, .6), (-.35, 1.6, .85), (-1.0, 2.35, 1.0), (-1.75, 2.3, 1.35)], .22, '#24201e'), (.74, .026, '#3d3937', '#1a1614'), mk)
def kambing(p, mk, a='#8a4f28', b='#f3ece0'):
    w = lambda x, y, z: '#2c2622' if z < .035 else b if ((z < .28 and x < .34) or (abs(x + .05) < .2 and a != b)) else a
    empat(p, .72, .46, .20, .037, (.20, .26), (.095, .17), w, (.35, .95, .28, 1.3, -.05, -.45), ([(-.1, .4, .8), (-.45, .55, 1.6), (-1.0, .7, 1.95)], .15, '#4b4038'), (.02, .03, a, None), mk, res=.016)
kambing2 = lambda p, mk: kambing(p, mk, '#efe8da', '#efe8da')
def kuda(p, mk, a='#7a4222', b='#1c1411', c='#f1ebe0'):  # cokelat, surai hitam, kaus kaki putih
    w = lambda x, y, z: '#1d1916' if z < .06 else c if z < .26 and (x < 0 or y > 0) else c if x > 1.18 and abs(y) < .035 and z > 1.3 else b if (.38 < x < 1.02 and abs(y) < .05 and z > 1.18 + (x - .4) * .75) else a
    empat(p, 1.36, 1.0, .325, .060, (.42, .60), (.142, .40), w, (.22, .30, .62, .62, .95, .12), None, (.62, .045, b, b), mk, punuk=.02)
kuda2 = lambda p, mk: kuda(p, mk, '#d8cbb4', '#f4eee2', '#8f8578')
def anjing(p, mk, a='#b9793a', b='#f3e6cf'):
    w = lambda x, y, z: b if (z < .10 or (x > .34 and z < .47) or (x > .12 and z < .27)) else a
    if mk:   # duduk
        B = [(-.10, 0, .13, .13), (-.05, 0, .21, .125), (.02, 0, .30, .11), (.07, 0, .39, .092), (.12, 0, .50, .092), (.19, 0, .475, .062), (.24, 0, .46, .046)] + [q for t in (-1, 1) for q in ((.12, t * .06, .22, .042), (.13, t * .06, .13, .036), (.14, t * .06, .04, .038), (-.05, t * .12, .08, .08), (.05, t * .13, .035, .04))]
        lebur(B, lambda x, y, z: b if z < .06 or (x > .09 and z < .42) or x > .2 else a, .010); MATA(.185, .047, .53, .015); telur((.018, .02, .015), (.285, 0, .475), '#15100e', kasar=.25); [telur((.025, .042, .062), (.085, t * .085, .555), bulu2('#8a5526'), (t * -.5, .2, 0)) for t in (-1, 1)]; pipa([(-.2, 0, .06), (-.31, .05, .07), (-.36, .1, .15)], .026, a, .9); return
    empat(p, .50, .30, .115, .030, (.13, .15), (.085, .115), w, (.28, .42, .66, .85, .55, .55), None, None, 0, res=.012); q = 0 if p is None else .05 * sin(2 * pi * p); pipa([(-.32, 0, .40), (-.43, q, .47), (-.48, q * 2, .57), (-.44, q * 3, .64)], .024, a, .9); telur((.018, .02, .015), (.525 if not mk else .5, 0, .435), '#15100e', kasar=.25)
anjing2 = lambda p, mk: anjing(p, mk, '#2b2622', '#e8ddcb')
def sapi2(p, mk):  # sapi perah belang
    r_ = random.Random(7); T = [(r_.uniform(-.8, .75), r_.choice((-1, 1)) * r_.uniform(.1, .4), r_.uniform(.75, 1.35), r_.uniform(.14, .27)) for _ in range(11)]
    w = lambda x, y, z: '#2a211c' if z < .07 else '#e7a9a0' if (x > 1.2 and z < 1.2) or (-.35 < x < -.05 and z < .66 and abs(y) < .2) else '#201d1c' if any((x - a) ** 2 + (y - b) ** 2 + (z - c) ** 2 < d * d for a, b, c, d in T) or (x > .95 and z > 1.33) else '#f4f0e8'
    empat(p, 1.38, .90, .385, .068, (.36, .28), (.165, .30), w, (.32, .95, .30, 1.55, .25, .25), ([(-.1, .55, .7), (-.05, .95, 1.05), (.05, 1.05, 1.4)], .15, '#d8ccb4'), (.72, .022, '#f4f0e8', '#1c1512'), mk, punuk=.02); telur((.17, .15, .12), (-.32, 0, .60), '#e7a9a0', kasar=.7)
def rusa(p, mk):
    r_ = random.Random(4); T = [(r_.uniform(-.55, .45), r_.uniform(.12, .3), r_.uniform(.88, 1.12)) for _ in range(34)]
    w = lambda x, y, z: '#f0dfc3' if any((x - a) ** 2 + (abs(y) - b) ** 2 + (z - c) ** 2 < .0011 for a, b, c in T) else '#2c2018' if z < .04 else '#ead9bd' if .5 < z < .62 and x < .4 else '#8a4a22'
    empat(p, .95, .74, .21, .034, (.26, .44), (.10, .20), w, (.34, 1.0, .5, 1.35, .45, .2), ([(-.1, .4, .8), (-.7, 1.1, 2.6), (-.4, 1.8, 4.0), (.1, 1.9, 4.8)], .13, '#7a5a3c'), (.10, .035, '#f0e6d4', None), mk, res=.016)
def kucing(p, mk, a='#cf7a2c', b='#fbeedb', c='#8f4714'):
    w = lambda x, y, z: b if (z < .07 or (x > .27 and z < .235) or (x > .1 and z < .17)) else c if sin(x * 62 + abs(y) * 14) > .55 and z > .19 else a
    if mk:   # duduk
        B = [(-.05, 0, .10, .10), (-.02, 0, .15, .095), (.02, 0, .21, .08), (.05, 0, .27, .065), (.08, 0, .34, .072), (.115, 0, .33, .05), (.09, .04, .1, .028), (.09, -.04, .1, .028), (.10, .04, .03, .026), (.10, -.04, .03, .026), (-.04, .08, .06, .06), (-.04, -.08, .06, .06), (.05, .085, .025, .03), (.05, -.085, .025, .03)]
        lebur(B, lambda x, y, z: b if z < .05 or (x > .07 and z < .33) else c if sin(z * 80) > .6 and x < .06 else a, .008); MATA(.135, .034, .365, .011); telur((.008, .01, .007), (.165, 0, .335), '#c9716a'); [telur((.018, .024, .04), (.06, t * .042, .41), bulu2(a), (t * -.25, 0, 0)) for t in (-1, 1)]; pipa([(-.12, 0, .04), (-.2, .06, .03), (-.18, .16, .03), (-.08, .2, .03)], .018, a, .9); return
    empat(p, .32, .17, .078, .021, (.085, .085), (.062, .04), w, (.28, .38, .62, .55, .95, -.25), None, None, 0, res=.009); q = 0 if p is None else .03 * sin(2 * pi * p); pipa([(-.21, 0, .24), (-.30, q, .28), (-.35, q * 2, .37), (-.34, q * 3, .46)], .017, a, .9)
kucing2 = lambda p, mk: kucing(p, mk, '#26241f', '#f4f1ea', '#26241f')
kucing3 = lambda p, mk: kucing(p, mk, '#9a948a', '#e8e4db', '#5d5850')
def unggas(p, mk, w, sayap, paruh, kk, jengger=None, leher=(.10, .20), skala=1.0, ekor=None, pjk=.10):
    k = skala; B = []; a = 0 if p is None else .5 * sin(2 * pi * p); z = pjk * k + .10 * k
    for i in range(6): f = i / 5; B.append(((-.13 + .24 * f) * k, 0, z + (.03 * (1 - f) + .02 * f) * k, (.058 + .05 * sin(pi * min(1, f + .15))) * k))
    hx, hz = (.10 + leher[0]) * k, z + leher[1] * k
    if mk: hx, hz = (.14 + leher[0]) * k, .045 * k
    for i in range(6): f = i / 5; B.append((.10 * k + (hx - .10 * k) * f, 0, z + .04 * k + (hz - z - .04 * k) * f, (.055 - .02 * f) * k))
    B.append((hx + .005 * k, 0, hz + .01 * k, .044 * k)); lebur(B, w, .010 * k); MATA(hx + .025 * k, .032 * k, hz + .022 * k, .008 * k); telur((.05 * k if paruh[1] else .03 * k, .025 * k if paruh[1] else .012 * k, .009 * k if paruh[1] else .012 * k), (hx + .065 * k, 0, hz - .002 * k - mk * .02 * k), paruh[0], (0, .15 + mk * .7, 0), .35)
    for t in (-1, 1): telur((.12 * k, .022 * k, .06 * k), (-.03 * k, t * .092 * k, z + .035 * k), bulu2(sayap), (t * .15, .12, 0), .85); q = t * a; pipa([(0, t * .045 * k, z - .04 * k), (q * .06 * k, t * .045 * k, .012)], .008 * k, kk); telur((.028 * k, .024 * k if paruh[1] else .014 * k, .006 * k), (q * .06 * k + .015 * k, t * .045 * k, .008), kk)
    if ekor: [pipa([(-.13 * k, y * k, z + .06 * k), (-.21 * k, y * 1.6 * k, z + (.17 - abs(y) * 1.2) * k), (-.29 * k, y * 2 * k, z + (.15 - abs(y) * 2) * k)], .014 * k, ekor, .6) for y in (-.03, -.012, .012, .03)]
    else: telur((.06 * k, .04 * k, .018 * k), (-.17 * k, 0, z + .06 * k), bulu2(sayap), (0, .5, 0), .85)
    if jengger: telur((.030 * k, .007 * k, .026 * k), (hx + .005 * k, 0, hz + .055 * k), jengger, kasar=.6); telur((.010 * k, .012 * k, .018 * k), (hx + .045 * k, 0, hz - .03 * k), jengger, kasar=.6)
itik = lambda p, mk: unggas(p, mk, lambda x, y, z: '#efe6d2' if x > .10 and .24 < z < .30 else '#8d6a45', '#6f5236', ('#e0a02c', 1), '#dd8a2b', leher=(.07, .20), pjk=.07)
ayam = lambda p, mk: unggas(p, mk, lambda x, y, z: '#d98a2c' if x > .08 and z > .22 else '#9a3a1c', '#6d2715', ('#e8b34a', 0), '#d9a441', '#c9201f', (.07, .17), 1.0, '#173a33', .12)
ayam2 = lambda p, mk: unggas(p, mk, lambda x, y, z: '#f2ece0', '#e4dccb', ('#e8b34a', 0), '#d9a441', '#c9302b', (.06, .15), .88, None, .11)
def bekantan(p, mk):
    B = []; w = lambda x, y, z: '#d8a07c' if x > .16 and z > .56 else '#c9c0b4' if z < .22 or (abs(y) > .19 and z < .3) else '#9c5124' if z > .3 else '#a8917c'
    a = 0 if p is None else sin(2 * pi * p); up = 0 if p is None else .0
    if p is None:
        for i in range(6): f = i / 5; B.append((-.04 + .06 * f, 0, .14 + .40 * f, .15 - .03 * f))
        B += [(.06, 0, .66, .105), (.13, 0, .62, .07), (.19, 0, .575, .045), (.215, 0, .53, .036)]
        for t in (-1, 1): B += [(.04 + .20 * i / 5, t * (.12 + .04 * sin(pi * i / 5)), .16 + .10 * sin(pi * i / 5), .055 - .012 * i / 5) for i in range(6)] + [(.24, t * .13, .03, .04), (.29, t * .13, .025, .032)] + [(.03 + .17 * i / 5, t * .15, .46 - .22 * i / 5, .042 - .008 * i / 5) for i in range(6)]
        lebur(B, w, .014); MATA(.155, .040, .675, .012); [telur((.012, .02, .03), (.05, t * .11, .665), '#c98f6c') for t in (-1, 1)]; pipa([(-.16, 0, .06), (-.32, .08, .03), (-.5, .06, .03), (-.62, -.05, .03)], .022, '#d9cfc0', .9); return
    empat(p, .42, .30, .125, .038, (.10, .16), (.095, .10), w, (.12, .2, .3, .95, .1, 0), None, None, 0, res=.014); pipa([(-.27, 0, .36), (-.42, a * .04, .42), (-.6, a * .06, .34), (-.74, a * .08, .22)], .02, '#d9cfc0', .9)


def terbang(p, w, sayap, rent, k, paruh=None, ekor='#f2efe6', ujung='#1c1a18'):
    """burung terbang dilihat dari atas; p 0..1 kepakan"""
    a = .75 * cos(2 * pi * p); z = 0; B = [((-.16 + .32 * i / 6) * k, 0, 0, (.045 + .035 * sin(pi * i / 6)) * k) for i in range(7)] + [(.20 * k, 0, .012 * k, .045 * k), (.24 * k, 0, .016 * k, .042 * k)]; lebur(B, w, .011 * k); telur((.05 * k if not paruh else .085 * k, .012 * k if not paruh else .022 * k, .012 * k if not paruh else .022 * k), (.30 * k, 0, .008 * k), paruh or '#d9a441', (0, .12, 0), .35); telur((.14 * k, .05 * k, .008 * k), (-.25 * k, 0, 0), bulu2(ekor))
    if paruh: telur((.05 * k, .016 * k, .018 * k), (.27 * k, 0, .045 * k), '#d8432b', (0, -.1, 0), .35)
    import bmesh
    for t in (-1, 1):
        bm = bmesh.new(); D = []; m = 12
        for i in range(m + 1):
            f = i / m; y = t * (.03 * k + rent * k * f * cos(a * f * .6)); zz = sin(a * f) * rent * k * f * .75; dp = (.09 + .03 * sin(pi * f * .8) - .10 * f * f) * k; bl = (-.11 - .05 * sin(pi * min(1, f * 1.3)) - .02 * f + (.035 if i % 2 and f > .3 else 0)) * k; D.append([bm.verts.new((dp, y, zz)), bm.verts.new(((dp + bl) / 2, y, zz + .012 * k)), bm.verts.new((bl, y, zz - .006 * k))])
        for i in range(m):
            for j in range(2): q = bm.faces.new((D[i][j], D[i + 1][j], D[i + 1][j + 1], D[i][j + 1])); q.material_index = 1 if i > m * .72 else 0; q.smooth = True
        me = bpy.data.meshes.new('sayap'); bm.to_mesh(me); o = bpy.data.objects.new('sayap', me); s.collection.objects.link(o); me.materials.append(bulu2(sayap)); me.materials.append(bulu2(ujung)); q = o.modifiers.new('t', 'SOLIDIFY'); q.thickness = .008 * k; OB.append(o)
enggang = lambda p, mk: terbang(p, lambda x, y, z: '#1b1a1a' if x > -.2 else '#f2efe6', '#201f1f', .82, 1.5, '#eeb63a')
pipit = lambda p, mk: terbang(p, lambda x, y, z: '#a8713f' if z > 0 else '#efe2cc', '#8a5a30', .34, .55, None, '#6d4a2c', '#5a3a20')
bangau = lambda p, mk: terbang(p, lambda x, y, z: '#f6f4ee', '#fbfaf6', .72, 1.1, None, '#f6f4ee', '#efece4')
UK = dict(sapi=(3.2, 3.0, 40), kerbau=(3.6, 3.0, 40), kambing=(1.9, 1.8, 48), kambing2=(1.9, 1.8, 48), rusa=(2.4, 2.6, 44), kuda=(3.4, 3.2, 40), kuda2=(3.4, 3.2, 40), anjing=(1.6, 1.4, 56), anjing2=(1.6, 1.4, 56), sapi2=(3.2, 3.0, 40), kucing=(1.2, 1.1, 64), kucing2=(1.2, 1.1, 64), kucing3=(1.2, 1.1, 64), itik=(1.0, 1.0, 64), ayam=(1.05, 1.0, 64), ayam2=(1.0, .95, 64), bekantan=(1.9, 1.7, 52), enggang=(3.4, 3.0, 40), pipit=(.9, .8, 64), bangau=(2.4, 2.2, 40))
W_, H_, PPM = UK[n]; UU = H_ * .42; f_ = globals()[n]; udara = n in ('enggang', 'pipit', 'bangau')
if udara: al.hide_render = True
F = [(f't{i}', i / 4, 0) for i in range(4)] if udara else [('i', None, 0), ('m', None, 1)] + [(f'w{i}', i / 4, 0) for i in range(4)]
for c in [x for x in bpy.data.objects if x.type == 'CAMERA']: bpy.data.objects.remove(c)
w, h = round(W_ * PPM), round(H_ * PPM); A.kamera((0, (H_ / 2 - UU) / sin(EL), 0), W_, 48, 0, 60, px=(w, h)); TG = .5 if W_ < 1.3 else 1.6
for nm, p, mk in F:
    if pilih and not any((nm + str(d)) in pilih for d in range(8)): continue
    f_(p, mk); g = bpy.data.objects.new('g', None); s.collection.objects.link(g)
    for o in OB: o.parent = g
    for d in range(8):
        k = nm + str(d)
        if pilih and k not in pilih: continue
        g.rotation_euler.z = d * pi / 4; bpy.context.view_layer.update(); info[f'{n}-{k}'] = dict(w=w, h=h, x=.5, y=1 - UU / H_, ppm=PPM, t=TG); LT.render(f'{ke}/{n}-{k}', TG)
    for o in OB + [g]: bpy.data.objects.remove(o)
    OB.clear()
json.dump(info, open(f'{ke}/{n}.json', 'w')); print('satwa', n, len(info))
