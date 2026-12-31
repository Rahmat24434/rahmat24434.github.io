"""Perabot dan barang toko untuk ruangan 3D: bentuk sederhana, tepi membulat, warna hangat. Menghadap -Y (ke kamera)."""
import bpy, math, random, os
import numpy as np
from mathutils import Matrix, Vector
import bl3 as B
from bl3 import kotak, bola, pipa, tabung, torus, lempeng, jaring, muka, hx, PI, TAU
DB = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bahan/'); R = random.Random(7); BH = {}; HAL = []; TTK = []; BAG = {}
def reset(): BH.clear(); HAL.clear(); TTK.clear(); BAG.clear(); R.seed(7)
def m(w='#ffffff', k=.55, l=0, **o):
    """bahan polos yang dipakai ulang"""
    q = (w, k, l, tuple(sorted(o.items())))
    if q not in BH: BH[q] = B.bahan(w, kasar=k, logam=l, **o)
    return BH[q]
def _pola(nama, w, f):
    if nama not in BH: x = B.bahan(w, kasar=.6); f(x, x.node_tree, [n for n in x.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'][0]); BH[nama] = x
    return BH[nama]
def _pos(t, dunia, skala=(1, 1, 1), putar=(0, 0, 0)):
    g = t.nodes.new('ShaderNodeNewGeometry' if dunia else 'ShaderNodeTexCoord'); p = t.nodes.new('ShaderNodeMapping'); p.inputs['Scale'].default_value = skala; p.inputs['Rotation'].default_value = putar; t.links.new(g.outputs['Position' if dunia else 'Object'], p.inputs[0]); return p.outputs[0]
def kayu(a='#a8713f', b='#7d4d27', skala=1.0, dunia=False, sumbu=0):
    """serat kayu"""
    def f(x, t, bs):
        s = [6 * skala] * 3; s[sumbu] = .55 * skala; n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3; n.inputs['Detail'].default_value = 5; n.inputs['Distortion'].default_value = .6; r = t.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .32; r.color_ramp.elements[1].position = .72; r.color_ramp.elements[0].color = hx(b); r.color_ramp.elements[1].color = hx(a); t.links.new(_pos(t, dunia, s), n.inputs[0]); t.links.new(n.outputs[0], r.inputs[0]); t.links.new(r.outputs[0], bs.inputs[0])
    return _pola(('ky', a, b, skala, dunia, sumbu), a, f)
def ubin(a='#e9e4da', b='#d9d2c4', nat='#b9b1a2', uk=.6, garis=.012, bidang='xy', ragam=.5, geser=0):
    """keramik persegi dengan nat"""
    def f(x, t, bs):
        q = t.nodes.new('ShaderNodeTexBrick'); q.offset = geser; q.squash = 1; q.inputs['Scale'].default_value = 1; q.inputs['Brick Width'].default_value = uk if not hasattr(uk, '__len__') else uk[0]; q.inputs['Row Height'].default_value = uk if not hasattr(uk, '__len__') else uk[1]; q.inputs['Mortar Size'].default_value = garis; q.inputs['Mortar Smooth'].default_value = .2; q.inputs['Bias'].default_value = ragam - .5; q.inputs['Color1'].default_value = hx(a); q.inputs['Color2'].default_value = hx(b); q.inputs['Mortar'].default_value = hx(nat); pt = {'xy': (0, 0, 0), 'xz': (-PI / 2, 0, 0), 'yz': (-PI / 2, 0, -PI / 2)}[bidang]
        g = t.nodes.new('ShaderNodeNewGeometry'); sp = t.nodes.new('ShaderNodeSeparateXYZ'); cb = t.nodes.new('ShaderNodeCombineXYZ'); t.links.new(g.outputs['Position'], sp.inputs[0]); i = {'xy': (0, 1), 'xz': (0, 2), 'yz': (1, 2)}[bidang]; t.links.new(sp.outputs[i[0]], cb.inputs[0]); t.links.new(sp.outputs[i[1]], cb.inputs[1]); t.links.new(cb.outputs[0], q.inputs[0]); t.links.new(q.outputs[0], bs.inputs[0])
    return _pola(('ub', a, b, nat, str(uk), garis, bidang, ragam, geser), a, f)
papan = lambda a='#b07a48', b='#96612f', nat='#5a3a20', uk=(2.2, .16), bidang='xy': ubin(a, b, nat, uk, .006, bidang, .5, .37)
def bintik(a, b, skala=30, bidang=None):
    def f(x, t, bs): n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = skala; n.inputs['Detail'].default_value = 3; r = t.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position = .35; r.color_ramp.elements[1].position = .65; r.color_ramp.elements[0].color = hx(a); r.color_ramp.elements[1].color = hx(b); t.links.new(_pos(t, True), n.inputs[0]); t.links.new(n.outputs[0], r.inputs[0]); t.links.new(r.outputs[0], bs.inputs[0])
    return _pola(('bt', a, b, skala), a, f)
def loreng(L, lebar=.12, sumbu='X'):
    """kain bergaris: daftar warna"""
    def f(x, t, bs):
        g = t.nodes.new('ShaderNodeTexCoord'); s = t.nodes.new('ShaderNodeSeparateXYZ'); a = t.nodes.new('ShaderNodeMath'); a.operation = 'DIVIDE'; a.inputs[1].default_value = lebar * len(L); c = t.nodes.new('ShaderNodeMath'); c.operation = 'FRACT'; r = t.nodes.new('ShaderNodeValToRGB'); E = r.color_ramp.elements; r.color_ramp.interpolation = 'CONSTANT'
        while len(E) < len(L): E.new(.5)
        for i, w in enumerate(L): E[i].position = i / len(L); E[i].color = hx(w)
        t.links.new(g.outputs['Object'], s.inputs[0]); t.links.new(s.outputs['XYZ'.index(sumbu)], a.inputs[0]); t.links.new(a.outputs[0], c.inputs[0]); t.links.new(c.outputs[0], r.inputs[0]); t.links.new(r.outputs[0], bs.inputs[0])
    return _pola(('lr', *L, lebar, sumbu), L[0], f)
def gbr(nama, k=.4):
    def f(x, t, bs): i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(DB + nama + '.png', check_existing=True); u = t.nodes.new('ShaderNodeUVMap'); u.uv_map = 'gb'; t.links.new(u.outputs[0], i.inputs[0]); t.links.new(i.outputs[0], bs.inputs[0]); bs.inputs['Roughness'].default_value = k
    return _pola(('gb', nama), '#ffffff', f)
def lembar(p, w, h, sel, n, bahan, putar=(0, 0, 0)):
    """bidang bergambar dari lembar n x n, menghadap -Y"""
    o = jaring([(-w / 2, 0, -h / 2), (w / 2, 0, -h / 2), (w / 2, 0, h / 2), (-w / 2, 0, h / 2)], [(0, 1, 2, 3)], bahan, False); u = o.data.uv_layers.new(name='gb'); c, r = sel % n, sel // n; e = .003
    for i, (a, b) in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))): u.data[i].uv = ((c + e + a * (1 - 2 * e)) / n, 1 - (r + 1 - e - b * (1 - 2 * e)) / n)
    o.location = p; o.rotation_euler = putar; return o
# ---------- susunan ----------
def grup(f, x=0, y=0, a=0, z=0, bagian=None):
    """jalankan f lalu putar a derajat dan geser semua benda baru; bagian = nama kelompok yang boleh dilepas"""
    s = set(bpy.data.objects); h0, t0 = len(HAL), len(TTK); r = f(); E = Matrix.Translation((x, y, z)) @ Matrix.Rotation(math.radians(a), 4, 'Z'); O = [o for o in bpy.data.objects if o not in s]; bpy.context.view_layer.update(); P = set(O)
    for o in O:
        if o.parent not in P: o.matrix_world = E @ o.matrix_world
        if bagian: o['bg'] = bagian
    ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
    for i in range(h0, len(HAL)):
        X, Y, w, d, q, bg = HAL[i]; HAL[i] = [X * ca - Y * sa + x, X * sa + Y * ca + y, w, d, q + a, bagian or bg]
    for i in range(t0, len(TTK)):
        q = TTK[i]; q['x'], q['y'], q['h'] = q['x'] * ca - q['y'] * sa + x, q['x'] * sa + q['y'] * ca + y, q['h'] + a; q['bg'] = bagian or q.get('bg')
        if 'lx' in q: q['lx'], q['ly'] = q['lx'] * ca - q['ly'] * sa + x, q['lx'] * sa + q['ly'] * ca + y; q['lz'] += z; q['lh'] = q.get('lh', q['h'] - a) + a
    return r
def halang(x, y, w, d, a=0): HAL.append([x, y, w, d, a, None])
def titik(id, x, y, h=90, **k):
    """tempat berdiri untuk memakai sesuatu; h = arah hadap dalam derajat (90 = ke dalam)"""
    TTK.append({'id': id, 'x': x, 'y': y, 'h': h, **k})
def label(p, s, i, sisi=None, putar=0):
    """kotak kemasan; mukanya dari lembar kemasan"""
    x, y, z = s; a = math.radians(putar); o = kotak((p[0], p[1], p[2] + z / 2), s, m(sisi or SISI[i % 64], .5), putar=(0, 0, a)); f = lembar((p[0] + math.sin(a) * (y / 2 + .002), p[1] - math.cos(a) * (y / 2 + .002), p[2] + z / 2), x * .98, z * .98, i, 8, gbr('kemasan'), (0, 0, a)); return o
SISI = ['#c8302a', '#1c8a42', '#9a121b', '#d0931a', '#33200f', '#6a4022', '#1b6c43', '#b0231a', '#4e2918', '#2870bd', '#d04e7e', '#3193c2', '#cb9d1e', '#e0791a', '#6a0e1c', '#bd385c', '#c85424', '#bd8c18', '#a8241a', '#4e7824', '#3337a8', '#b06b2d', '#935926', '#402016', '#bdb019', '#6b4da8', '#1b4fb6', '#c4629a', '#1b5c4e', '#259a9a', '#8bafd2', '#4da0ca', '#297832', '#793316', '#d2a119', '#3369ae', '#241410', '#bd1c17', '#4187c4', '#4d8c4d', '#e8e8e8', '#e08719', '#ae8c1c', '#cca280', '#258740', '#8b234e', '#79b6ca', '#bd2525', '#101219', '#0d4e25', '#ae1c17', '#418c25', '#33254f', '#17337a', '#6b1b8c', '#25262f', '#d8d8d2', '#254e93', '#bebeb6', '#797979', '#175c79', '#934f17', '#e4e4e4', '#e04f25']
def bunder(w, d, r, n=5):
    P = []
    for cx, cy, a0 in ((w / 2 - r, d / 2 - r, 0), (-w / 2 + r, d / 2 - r, 90), (-w / 2 + r, -d / 2 + r, 180), (w / 2 - r, -d / 2 + r, 270)): P += [(cx + r * math.cos(math.radians(a0 + i * 90 / n)), cy + r * math.sin(math.radians(a0 + i * 90 / n))) for i in range(n + 1)]
    return P
def keping(w, d, t, b, z=0, r=.05, x=0, y=0):
    """papan bersudut bulat, tebal t, permukaan bawah di z"""
    P = bunder(w, d, r); n = len(P); V = [(a + x, c + y, z) for a, c in P] + [(a + x, c + y, z + t) for a, c in P]; return jaring(V, [tuple(range(n))[::-1], tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], b, False)
def bantal(p, s, b, gemuk=.35, putar=(0, 0, 0)):
    """bantal empuk"""
    n = 10; u = np.linspace(-1, 1, n); X, Y = np.meshgrid(u, u, indexing='ij'); k = ((1 - X ** 4) * (1 - Y ** 4)).clip(0) ** gemuk; c = 1 - .10 * (np.abs(X) ** 3) * (np.abs(Y) ** 3); P = lambda s_: np.stack([X * s[0] / 2 * c, Y * s[1] / 2 * c, s_ * k * s[2] / 2], -1); a = muka(P(1), b); c2 = muka(P(-1)[::-1], b)
    for o in (a, c2): o.location = p; o.rotation_euler = putar
    return a
def kaki4(w, d, t, b, r=.022, masuk=.05, miring=0):
    for i in (-1, 1):
        for j in (-1, 1): pipa([(i * (w / 2 - masuk + miring), j * (d / 2 - masuk + miring), 0), (i * (w / 2 - masuk), j * (d / 2 - masuk), t)], [r * .8, r], b, 8)
# ---------- ruang ----------
def lampuk(x, y, z, daya=60, uk=.5, w='#ffe2b8', bentuk='bundar'):
    """lampu langit-langit yang terlihat sebagai cakram bercahaya, menghadap ke bawah"""
    B.lampu((x, y, z - .06), (x, y, 0), uk, daya, w, sebar=170)
def kamar(w, d, t, lantai, dinding, plin='#f4efe6', jendela=(), pintu=None, langit='#ffffff', bawah=None, tb=1.0, sisi=None):
    """lantai, empat dinding satu sisi (terlihat dari dalam saja), langit-langit; jendela = [(dinding, geser, lebar, bawah, tinggi)] dinding u/t/b/s; pintu = (dinding, geser, lebar)"""
    x, y = w / 2, d / 2; jaring([(-x, -y, 0), (x, -y, 0), (x, y, 0), (-x, y, 0)], [(0, 1, 2, 3)], lantai, False, 'lantai'); jaring([(-x, -y, t), (x, -y, t), (x, y, t), (-x, y, t)], [(3, 2, 1, 0)], m(langit, .9), False, 'langit')
    D = {'u': ((-x, y), (x, y)), 't': ((x, y), (x, -y)), 's': ((x, -y), (-x, -y)), 'b': ((-x, -y), (-x, y))}; NAMA = 'utbs'
    for k in NAMA:
        (ax, ay), (bx, by) = D[k]; L = math.hypot(bx - ax, by - ay); ux, uy = (bx - ax) / L, (by - ay) / L; nx, ny = uy, -ux; U = sorted([(L / 2 + g, lb, b0, b0 + tg) for q, g, lb, b0, tg in jendela if q == k] + ([(L / 2 + pintu[1], pintu[2], 0, 2.1)] if pintu and pintu[0] == k else [])); bs = dinding[k] if isinstance(dinding, dict) else dinding
        P = lambda s, z, n=0: (ax + ux * s + nx * n, ay + uy * s + ny * n, z)
        def pane(s0, s1, z0, z1):
            if s1 - s0 < .002 or z1 - z0 < .002: return
            Z = [z0] + ([tb] if bawah and z0 < tb < z1 else []) + [z1]
            for a, b in zip(Z, Z[1:]): jaring([P(s0, a), P(s1, a), P(s1, b), P(s0, b)], [(0, 1, 2, 3)], bawah[k] if bawah and isinstance(bawah, dict) and b <= tb else bawah if bawah and b <= tb else bs, False, 'dinding')
        s = 0
        for c, lb, z0, z1 in U: pane(s, c - lb / 2, 0, t); pane(c - lb / 2, c + lb / 2, 0, z0); pane(c - lb / 2, c + lb / 2, z1, t); s = c + lb / 2
        pane(s, L, 0, t); ang = math.degrees(math.atan2(uy, ux)); s = 0
        for c, lb, z0, z1 in U + [(L + .5, 1, 0, 0)]:  # plin lantai, terputus di pintu
            e = min(c - lb / 2, L) if z0 == 0 else None
            if e is None: continue
            if e - s > .02: jaring([P(s, 0, .018), P(e, 0, .018), P(e, .1, .018), P(s, .1, .018), P(s, .1), P(e, .1)], [(0, 1, 2, 3), (3, 2, 5, 4)], m(plin, .5), False)
            s = c + lb / 2
        for c, lb, z0, z1 in U:
            if z0 == 0: continue
            km = m('#fbf7ef', .45); tg = z1 - z0; f = lambda: ([kotak((0, -.02, z0 - .03), (lb + .16, .14, .05), km, .008, 1), kotak((0, .0, z1 + .02), (lb + .12, .06, .06), km), *[kotak((i * (lb / 2 + .025), .0, (z0 + z1) / 2), (.05, .06, tg), km) for i in (-1, 1)], *[kotak((i * lb / 6 if lb > 1.3 else 0, .05, (z0 + z1) / 2), (.035, .03, tg), km) for i in ((-1, 1) if lb > 1.3 else (0,))], kotak((0, .05, z0 + tg * .68), (lb, .03, .035), km)]); px, py, _ = P(c, 0); grup(f, px, py, ang)
            gg = jaring([P(c - lb / 2, z0, -.07), P(c + lb / 2, z0, -.07), P(c + lb / 2, z1, -.07), P(c - lb / 2, z1, -.07)], [(0, 1, 2, 3)], m('#000000', 1, pancar=2.2, warna_pancar='#dcecff'), False, 'KACA'); gg['kaca'] = 1; lp = B.lampu((*[(q + n * .02) for q, n in zip(P(c, 0)[:2], (nx, ny))], (z0 + z1) / 2), (P(c, 0)[0] + nx, P(c, 0)[1] + ny, (z0 + z1) / 2 - .35), (lb, tg), 26 * lb * tg, '#dfeaff', sebar=150); lp['jendela'] = 1
    if pintu:
        k, g, lb = pintu; (ax, ay), (bx, by) = D[k]; L = math.hypot(bx - ax, by - ay); ux, uy = (bx - ax) / L, (by - ay) / L; px, py = ax + ux * (L / 2 + g), ay + uy * (L / 2 + g); nx, ny = uy, -ux; grup(lambda: daunpintu(lb), px, py, math.degrees(math.atan2(uy, ux))); grup(lambda: keset(), px + nx * .55, py + ny * .55, math.degrees(math.atan2(uy, ux))); titik('keluar', px + nx * .55, py + ny * .55, math.degrees(math.atan2(-ny, -nx)))
    BAG['uk'] = [w, d, t]
def daunpintu(lb=.95, w='#8a5a34'):
    k = kayu('#a06c3e', '#7a4c28', 1, False, 2); f = m('#f6f1e8', .45)
    for i in (-1, 1): kotak((i * (lb / 2 + .04), 0, 1.06), (.08, .1, 2.12), f, .008, 1)
    kotak((0, 0, 2.14), (lb + .16, .1, .08), f, .008, 1); kotak((0, .05, 1.05), (lb, .045, 2.1), k)
    for z, h in ((.55, .72), (1.45, .82)): kotak((0, .025, z), (lb - .26, .03, h), k, .012, 2)
    bola((lb / 2 - .1, .0, 1.02), .035, m('#c9a44a', .3), 12)
def keset(w='#6a4a34'): keping(.9, .55, .018, loreng([w, '#8a6446', w, '#4f3626'], .06), 0, .06)
def sekat(x0, y0, x1, y1, t=1.12, b=None, topi='#fbf7ef', tebal=.1):
    """dinding dalam setinggi pinggang supaya semua kamar terlihat"""
    L = math.hypot(x1 - x0, y1 - y0); a = math.degrees(math.atan2(y1 - y0, x1 - x0)); grup(lambda: (kotak((0, 0, t / 2), (L, tebal, t), b or m('#f3eadb', .8)), kotak((0, 0, t + .02), (L + .04, tebal + .05, .04), m(topi, .5), .01, 1), halang(0, 0, L, tebal)), (x0 + x1) / 2, (y0 + y1) / 2, a)
def karpet(w, d, b, r=.12, tepi=None):
    if tepi: keping(w, d, .012, tepi, 0, r); keping(w - .16, d - .16, .004, b, .012, max(.02, r - .05))
    else: keping(w, d, .014, b, 0, r)
def bundark(r, b, tepi=None): tabung((0, 0, .007), r, .014, b, 40); tepi and tabung((0, 0, .004), r + .08, .010, tepi, 40)
def pot(t=1.1, jenis='lebar', w='#e9e1d3', n=11):
    tabung((0, 0, t * .15), t * .13, t * .3, m(w, .6), 18, 0, r2=t * .17); tabung((0, 0, t * .295), t * .15, .02, m('#3b2a1e', .95), 16); H = ['#2f7a3a', '#3d8f45', '#256b36', '#58a04c']
    for i in range(n):
        a = i * 2.399; l = t * R.uniform(.38, .6); k = R.uniform(.35, .85); C = [(math.cos(a) * l * q * k, math.sin(a) * l * q * k, t * .3 + l * (1.25 * q - .62 * q * q * k)) for q in np.linspace(0, 1, 6)]; pipa(C[:4], .007, m('#4f7a3a', .7), 4); w_ = t * (.10 if jenis == 'lebar' else .035); P = []
        for q in np.linspace(.35, 1, 6): i0 = q * 5; j = min(int(i0), 4); f = i0 - j; c = np.array(C[j]) * (1 - f) + np.array(C[j + 1]) * f; g = w_ * math.sin(PI * min(1, (q - .35) / .65 * .92 + .08)) ** .7; sx, sy = -math.sin(a), math.cos(a); P.append([c + np.array([sx, sy, 0]) * g * s_ + np.array([0, 0, -abs(s_) * g * .25]) for s_ in (-1, 0, 1)])
        muka(np.array(P), m(H[i % 4], .5))
    halang(0, 0, t * .3, t * .3)
def bingkai(p, w, h, isi=None, sel=None, b='#5a3a22', putar=(0, 0, 0)):
    """gambar berbingkai di dinding utara"""
    kotak((p[0], p[1], p[2]), (w + .07, .03, h + .07), m(b, .4), .006, 1); (lembar((p[0], p[1] - .017, p[2]), w, h, sel, 4, gbr('poster')) if sel is not None else kotak((p[0], p[1] - .012, p[2]), (w, .012, h), isi or m('#dfe8ea')))
def pemandangan(p, w, h, W=('#f7b267', '#f4845f', '#7a4f6b', '#2f3e5e'), b='#5a3a22'):
    """lukisan bukit berlapis"""
    kotak(p, (w + .07, .03, h + .07), m(b, .4), .006, 1); x, y, z = p; jaring([(x - w / 2, y - .0165, z - h / 2), (x + w / 2, y - .0165, z - h / 2), (x + w / 2, y - .0165, z + h / 2), (x - w / 2, y - .0165, z + h / 2)], [(0, 1, 2, 3)], m(W[0]), False); tabung((x + w * .16, y - .0172, z + h * .16), h * .11, .001, m('#fff3d0'), 20, putar=(PI / 2, 0, 0))
    for i, c in enumerate(W[1:]): n = 14; T = [(x - w / 2 + w * j / n, y - .0178 - i * .0008, z - h / 2 + h * (.52 - i * .16) + h * .09 * math.sin(j * (.9 + i * .3) + i * 2.1)) for j in range(n + 1)]; A = [(q[0], q[1], z - h / 2) for q in T]; muka(np.array([A, T]).transpose(1, 0, 2)[::-1], m(c), halus=False)
# ---------- rumah ----------
def ranjang(w=1.6, d=2.05, kayu_=None, sprei='#e8eef4', selimut=('#3f6f8f', '#f4efe2'), n=2):
    k = kayu_ or kayu('#a8713f', '#7d4d27'); kotak((0, 0, .2), (w + .1, d, .16), k, .02, 2); kotak((0, d / 2 + .02, .55), (w + .14, .07, 1.0), k, .03, 2); kotak((0, 0, .38), (w, d - .06, .22), m(sprei, .85), .06, 3)
    for i in range(n): bantal(((i - (n - 1) / 2) * w * .48, d / 2 - .3, .56), (.62, .4, .2), m('#ffffff', .9), putar=(.25, 0, 0))
    u = np.linspace(-1, 1, 13); v = np.linspace(0, 1, 11); P = np.array([[((w / 2 + .05) * a, -d / 2 - .02 + 1.28 * b_, .505 + .012 * math.sin(a * 9 + b_ * 5) + .008 * math.cos(b_ * 17) - max(0, abs(a) - .93) * 2.6) for b_ in v] for a in u]); muka(P, loreng([selimut[0], selimut[0], selimut[0], selimut[1]], .11, 'Y')); kotak((0, .17 - d * 0 + (1.28 - d / 2 - .1), .53), (w + .06, .2, .05), m(selimut[1], .9), .02, 2)
    halang(0, 0, w + .12, d + .06); titik('tidur', w / 2 + .42, .1, 180, lx=0 if n < 2 else -.38, ly=.05, lz=.53, lh=90)
def nakas(b=None): k = b or kayu('#a8713f', '#7d4d27'); kotak((0, 0, .27), (.46, .4, .46), k, .015, 2); [kotak((0, -.205, z), (.4, .015, .18), k, .008, 1) for z in (.16, .37)]; [bola((0, -.22, z), .014, m('#caa551', .3), 8) for z in (.16, .37)]; tabung((0, 0, .53), .07, .03, m('#3a3f4a', .4), 16); tabung((0, 0, .66), .012, .26, m('#caa551', .3), 8); tabung((0, 0, .84), .14, .2, m('#fff0cf', .8, pancar=1.6, warna_pancar='#ffd9a0'), 20, r2=.09); lm = B.lampu((0, 0, .72), (0, 0, 0), .16, 5, '#ffc680'); lm['malam'] = 1; halang(0, 0, .48, .42)
def lemari(w=1.5, t=2.05, b=None, cermin=True):
    k = b or kayu('#b07f4f', '#8a5a30', 1, False, 2); kotak((0, 0, t / 2 + .04), (w, .58, t - .06), k, .015, 2); n = 3; [kotak(((i - 1) * w / n, -.30, t / 2 + .05), (w / n - .015, .025, t - .14), k if i != 1 or not cermin else m('#cfe0e8', .15), .008, 1) for i in range(n)]; [pipa([(x, -.33, .95), (x, -.33, 1.2)], .01, m('#caa551', .3), 6) for x in (-w / n / 2 - .06, w / n / 2 + .06)]; kotak((0, 0, t + .03), (w + .06, .62, .05), k, .01, 1); halang(0, 0, w, .6); titik('lemari', 0, -.72, 90)
def sofa(w=1.9, b=None, bt=('#e8b04a', '#d8654a'), id='sofa'):
    k = b or m('#6f8f8a', .9); kotak((0, 0, .24), (w, .82, .22), k, .05, 3); kotak((0, .33, .56), (w, .2, .62), k, .08, 3); [kotak((i * (w / 2 - .08), -.02, .42), (.18, .82, .46), k, .07, 3) for i in (-1, 1)]; n = 2 if w < 2.1 else 3; l = (w - .36) / n; [kotak(((i - (n - 1) / 2) * l, -.06, .41), (l - .015, .62, .16), k, .05, 3) for i in range(n)]; [bantal((i * (w / 2 - .36), .12, .62), (.42, .42, .16), m(bt[0 if i < 0 else 1], .9), putar=(1.15, 0, .2 * i)) for i in (-1, 1)]; [tabung((i * (w / 2 - .12), j * .32, .06), .025, .12, m('#4a3020', .5), 8) for i in (-1, 1) for j in (-1, 1)]
    halang(0, .02, w, .84); [titik(id, (i - (n - 1) / 2) * l, -.62, -90, lx=(i - (n - 1) / 2) * l, ly=-.1, lz=.09, lh=-90) for i in range(n)]
def kursi(b=None, bantal_=None, id=None):
    k = b or kayu('#b98552', '#8f6034', 2); kaki4(.42, .42, .45, k, .02, .03, .02); keping(.44, .44, .035, k, .44, .05); [pipa([(i * .18, .19, .46), (i * .175, .24, .92)], .018, k, 8) for i in (-1, 1)]; [kotak((0, .215 + (z - .5) * .1, z), (.36, .02, .07), k, .008, 1) for z in (.66, .84)]; bantal_ and kotak((0, 0, .49), (.4, .4, .045), m(bantal_, .9), .02, 2); halang(0, 0, .42, .42); id and titik(id, 0, -.45, -90, lx=0, ly=.02, lz=.06, lh=-90)
def meja(w=1.2, d=.75, t=.74, b=None, kaki=None, r=.05): k = b or kayu('#b98552', '#8f6034'); keping(w, d, .04, k, t - .04, r); kaki4(w, d, t - .04, kaki or k, .026, .08, .02); halang(0, 0, w, d)
def mejabundar(r=.42, t=.74, b=None, kaki='#2b2d33'): tabung((0, 0, t - .02), r, .035, b or kayu('#b98552', '#8f6034'), 32, .006); tabung((0, 0, t / 2), .03, t, m(kaki, .4), 10); tabung((0, 0, .015), r * .55, .03, m(kaki, .4), 24, .006); halang(0, 0, r * 1.6, r * 1.6)
def rakTV(w=1.7, tv=True):
    k = kayu('#8a5a34', '#653e20'); kotak((0, 0, .28), (w, .42, .44), k, .012, 1); [kotak(((i - 1) * w / 3, -.215, .28), (w / 3 - .02, .02, .38), kayu('#a87246', '#80522c'), .006, 1) for i in (0, 2)]; kotak((0, -.12, .28), (w / 3 - .03, .2, .3), m('#241710', .7)); halang(0, 0, w, .44)
    if tv: titik('tv', 0, -1.3, 90, sx=0, sy=0, sz=1.02)
def tv(w=1.25, z=1.02, y=0): h = w * .5625; kotak((0, y + .02, z), (w + .04, .05, h + .04), m('#101114', .3), .008, 1); s = kotak((0, y - .008, z), (w, .006, h), m('#07090c', .15), nama='LAYAR'); s['layar'] = 1; kotak((0, y + .02, z - h / 2 - .08), (.1, .04, .14), m('#17181c', .4)); keping(.5, .2, .015, m('#17181c', .4), z - h / 2 - .155 if z < 1.2 else 0, .03, 0, y)
def konsol(): kotak((0, 0, .035), (.34, .24, .06), m('#e8eaee', .35), .02, 2); kotak((0, -.005, .036), (.345, .2, .018), m('#14161c', .3), .006, 1); kotak((.12, -.121, .036), (.03, .004, .008), m('#5aa8ff', pancar=2, warna_pancar='#5aa8ff')); [grup(stik, x, -.3, a) for x, a in ((-.12, 12), (.16, -18))]
def stik(w='#e8eaee'): kotak((0, 0, .02), (.1, .05, .025), m(w, .4), .01, 2); [kotak((i * .055, -.02, .018), (.035, .07, .026), m(w, .4), .012, 2, putar=(0, 0, -i * .35)) for i in (-1, 1)]; [tabung((i * .02, -.012, .037), .009, .012, m('#23252d', .5), 8) for i in (-1, 1)]
def dapur(w=2.9, atas=True, b='#e9e3d6', m2=None):
    """meja dapur dengan wastafel dan kompor"""
    k = m(b, .5); g = m('#caa551', .3); n = round(w / .58); l = w / n; kotak((0, 0, .06), (w - .04, .5, .12), m('#2b2622', .8)); kotak((0, 0, .47), (w, .58, .74), k, .006, 1); [(kotak(((i + .5) * l - w / 2, -.297, .47), (l - .012, .02, .7), k, .008, 1), pipa([((i + .5) * l - w / 2 + l * .32 * (-1) ** i, -.32, .62), ((i + .5) * l - w / 2 + l * .32 * (-1) ** i, -.32, .76)], .008, g, 6)) for i in range(n)]; kotak((0, -.01, .865), (w + .02, .63, .05), m2 or bintik('#5a5450', '#3f3b38', 60), .008, 1)
    sx = -w * .24; kotak((sx, -.02, .885), (.56, .4, .02), m('#c8ccd0', .3), .01, 1); kotak((sx, -.02, .897), (.46, .3, .004), m('#7f868c', .4)); pipa([(sx, .2, .88), (sx, .2, 1.14), (sx, .14, 1.2), (sx, .06, 1.19), (sx, .04, 1.13)], .013, m('#d8dce0', .25), 8); cx = w * .22; kotak((cx, -.02, .9), (.62, .42, .035), m('#1b1c20', .25), .008, 1)
    for i in (-1, 1): torus((cx + i * .155, 0, .925), .075, .012, m('#2c2e34', .5), 20, 6); tabung((cx + i * .155, 0, .922), .035, .012, m('#8a8f96', .4), 12); tabung((cx + i * .1, -.21, .9), .018, .02, m('#c8ccd0', .3), 10, putar=(PI / 2, 0, 0))
    grup(lambda: panci('#c8433a'), cx - .155, 0, 20, .935); titik('dapur', cx, -.72, 90); titik('cuci', sx, -.72, 90)
    if atas: [(kotak(((i + .5) * l - w / 2, .13, 1.86), (l - .012, .34, .66), k, .008, 1), pipa([((i + .5) * l - w / 2 + l * .32 * (-1) ** i, -.06, 1.6), ((i + .5) * l - w / 2 + l * .32 * (-1) ** i, -.06, 1.72)], .008, g, 6)) for i in range(n) if not (abs((i + .5) * l - w / 2 - sx) < l * .9)]; kotak((cx, .1, 1.5), (.6, .4, .06), m('#c8ccd0', .3), .008, 1)
    [tabung((w / 2 - .18 - i * .11, .12, .98), .04, .18, m(c, .5), 12, .008) for i, c in enumerate(('#d8654a', '#e8b04a', '#5a8a6a'))]; keping(.3, .2, .02, kayu('#c89a62', '#a87842', 3), .89, .02, -.02, -.08); halang(0, 0, w, .62)
def panci(w='#c8433a', r=.105): tabung((0, 0, .065), r, .13, m(w, .3), 20, .01); tabung((0, 0, .135), r * 1.02, .014, m(w, .3), 20, .004); bola((0, 0, .16), .018, m('#1c1c1c', .5), 8); [torus((i * r * 1.1, 0, .09), .025, .007, m('#1c1c1c', .5), 10, 6, (PI / 2, 0, 0)) for i in (-1, 1)]
def kulkas(w='#d9dee2'): k = m(w, .3); kotak((0, 0, .92), (.68, .62, 1.76), k, .03, 3); kotak((0, -.318, 1.42), (.66, .03, .72), k, .015, 2); kotak((0, -.318, .55), (.66, .03, .98), k, .015, 2); [pipa([(-.26, -.36, a), (-.26, -.36, b)], .011, m('#8d949a', .3), 6) for a, b in ((1.14, 1.44), (.66, .98))]; [lembar((.02 + i * .13, -.335, 1.52 + (i % 2) * .1), .1, .1, 20 + i * 9, 8, gbr('kemasan')) for i in range(3)]; halang(0, 0, .68, .64); titik('kulkas', 0, -.72, 90)
def mandi(w=3.2, d=2.7):
    """isi kamar mandi: bak dan gayung, kloset duduk, pancuran, wastafel"""
    pu = m('#fbfbfa', .18); bx, by = w / 2 - .5, d / 2 - .45; [kotak((bx + a, by + b, .38), s, ubin('#9fd0d8', '#8cc3cd', '#eef6f7', .1, .006, q), 0) for a, b, s, q in ((0, -.4, (.9, .08, .76), 'xz'), (-.42, 0, (.08, .84, .76), 'yz'))]; kotak((bx, by, .66), (.78, .74, .02), m('#7fc4dc', .05)); grup(gayung, bx - .1, by - .36, 30, .78)
    grup(lambda: (kotak((0, .22, .72), (.42, .18, .38), pu, .04, 3), kotak((0, -.02, .2), (.24, .5, .4), pu, .06, 3), tabung((0, -.1, .41), .21, .07, pu, 28, .02), torus((0, -.1, .455), .165, .032, pu, 28, 8), tabung((0, .22, .92), .02, .012, m('#c8ccd0', .3), 10), halang(0, .02, .44, .66), titik('kloset', 0, -.62, -90, lx=0, ly=-.02, lz=.04, lh=-90)), -.1, d / 2 - .36, 0)
    grup(lambda: (kotak((0, .1, .8), (.56, .42, .14), pu, .05, 3), tabung((0, .02, .875), .15, .012, m('#dfe6ea', .1), 24), tabung((0, .1, .38), .07, .74, pu, 14), pipa([(0, .22, .87), (0, .22, 1.02), (0, .1, 1.04)], .013, m('#d8dce0', .25), 8), kotak((0, .285, 1.5), (.56, .02, .72), m('#cfe2ea', .1), .01, 1), halang(0, .1, .56, .42), titik('cermin', 0, -.5, 90)), -w / 2 + .5, d / 2 - .3, 0)
    pipa([(bx, by + .4, 1.0), (bx, by + .4, 2.05), (bx, by + .2, 2.12)], .012, m('#d8dce0', .25), 8); tabung((bx, by + .18, 2.08), .08, .03, m('#d8dce0', .25), 20, putar=(.3, 0, 0)); titik('mandi', bx - .72, by - .05, 0); halang(bx, by, .92, .9); pipa([(-w / 2 + .9, d / 2 - .03, 1.35), (-w / 2 + 1.5, d / 2 - .03, 1.35)], .01, m('#d8dce0', .25), 6); kotak((-w / 2 + 1.2, d / 2 - .05, 1.12), (.42, .025, .46), loreng(['#f0f4f4', '#e88a6a', '#f0f4f4', '#f0f4f4'], .05, 'Z'), .008, 1)
def gayung(w='#e85a4a'): tabung((0, 0, .05), .07, .1, m(w, .4), 16, r2=.08); pipa([(.07, 0, .09), (.2, 0, .1)], .011, m(w, .4), 6)
def rakbuku(w=1.1, t=1.8, n=5, isi=.85):
    k = kayu('#a8713f', '#7d4d27', 1, False, 2); [kotak((i * (w / 2 - .015), 0, t / 2), (.03, .3, t), k) for i in (-1, 1)]; [kotak((0, 0, .06 + i * (t - .1) / (n - 1)), (w - .04, .29, .025), k) for i in range(n)]; kotak((0, .14, t / 2), (w - .04, .012, t - .04), kayu('#8a5a30', '#6a4220'))
    W = ['#b8412f', '#2f5f8a', '#e0a83a', '#3f7a52', '#7a4a8a', '#d8cfb8', '#c86a3a', '#2a3a5a']
    for i in range(n - 1):
        x = -w / 2 + .05; z = .075 + i * (t - .1) / (n - 1)
        while x < w / 2 - .1:
            if R.random() > isi: x += R.uniform(.05, .16); continue
            l = R.uniform(.022, .045); h = R.uniform(.19, .29); kotak((x + l / 2, -.02, z + h / 2), (l * .94, .19, h), m(R.choice(W), .6)); x += l
    halang(0, 0, w, .32); titik('buku', 0, -.6, 90)
def akuarium(): kotak((0, 0, .32), (.92, .38, .64), kayu('#5a3a24', '#3e2614'), .01, 1); kotak((0, 0, .68), (.9, .36, .06), m('#d8c49a', .9)); q = kotak((0, 0, .9), (.9, .36, .46), m('#4aa8d0', .1, pancar=.35, warna_pancar='#3aa0d8')); kotak((0, 0, 1.15), (.92, .38, .05), m('#1c1e24', .4), .008, 1); [bola((x, -.185, z), .035, m(c, .5), 10, (1.4, .3, .8)) for x, z, c in ((-.25, .95, '#ff8a2a'), (.1, .84, '#ffd23c'), (.28, 1.0, '#ff5a4a'), (-.05, 1.03, '#ffffff'))]; [pipa([(x, -.17, .71), (x + .02, -.175, .85), (x - .01, -.17, .98)], [.012, .01, .003], m('#2f9a4a', .6), 5) for x in (-.36, -.32, .38)]; halang(0, 0, .94, .4); titik('akuarium', 0, -.65, 90)
def mesincuci(): k = m('#f0f2f4', .3); kotak((0, 0, .44), (.6, .58, .86), k, .025, 3); tabung((0, -.3, .42), .2, .03, m('#c8ccd0', .3), 28, putar=(PI / 2, 0, 0)); tabung((0, -.315, .42), .155, .02, m('#2a3440', .1), 28, putar=(PI / 2, 0, 0)); kotak((0, -.293, .8), (.52, .01, .08), m('#2b3038', .4)); halang(0, 0, .6, .6); titik('cucibaju', 0, -.65, 90)
def radio(): kotak((0, 0, .12), (.36, .14, .22), kayu('#a8602f', '#7d401c', 2), .025, 3); tabung((-.09, -.072, .12), .07, .01, m('#e9dcc0', .8), 20, putar=(PI / 2, 0, 0)); kotak((.08, -.071, .16), (.13, .008, .05), m('#f7e9c0', pancar=.6, warna_pancar='#ffdf9a')); [tabung((.045 + i * .07, -.075, .07), .016, .02, m('#caa551', .3), 10, putar=(PI / 2, 0, 0)) for i in (0, 1)]
def sajadah(w='#1f6a4a'): keping(.62, 1.1, .01, m(w, .95), 0, .02); keping(.5, .96, .003, m('#c9a44a', .9), .01, .02); keping(.46, .9, .003, m(w, .95), .012, .02); lempeng([(-.17, -.2), (.17, -.2), (.17, .12), (0, .32), (-.17, .12)], .002, m('#e9d9a8', .9), p=(0, 0, .016)); titik('salat', 0, -.1, 90)
def boks(): k = m('#ffffff', .5); [kotak((0, j * .34, .62), (1.16, .03, .05), k, .01, 1) for j in (-1, 1)]; [kotak((i * .57, 0, .5), (.03, .7, .9), k, .01, 1) for i in (-1, 1)]; [pipa([(-.5 + i * .11, j * .34, .3), (-.5 + i * .11, j * .34, .62)], .008, k, 5) for i in range(10) for j in (-1, 1)]; kotak((0, 0, .32), (1.1, .64, .1), m('#cfe6f4', .9), .03, 2); bantal((.38, 0, .4), (.26, .36, .09), m('#ffffff', .9)); kotak((-.2, 0, .39), (.62, .6, .04), loreng(['#ffd98a', '#fff4d8'], .06), .015, 2); halang(0, 0, 1.16, .72)
def mainan(): [kotak((x, y, z), .09, m(c, .5), .008, 1, putar=(0, 0, a)) for x, y, z, c, a in ((0, 0, .045, '#e0483d', .2), (.11, .02, .045, '#3d7be0', -.1), (.05, 0, .135, '#f2c53a', .5), (-.2, .15, .045, '#4aa85a', .8))]; bola((.32, -.12, .11), .11, loreng(['#e85a4a', '#ffffff', '#3d7be0', '#ffe04a'], .05), 20)
def jemuran(): pass
