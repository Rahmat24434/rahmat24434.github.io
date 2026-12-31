"""Alat bantu adegan 3D (Blender Cycles lewat bpy). Tiap adegan = fungsi di berkas adegan/*.py; dijalankan render3.py."""
import bpy, math, numpy as np
from mathutils import Vector, Matrix
PI, TAU = math.pi, math.tau
def hx(h, a=1.0):
    """'#rrggbb' sRGB menjadi warna linear RGBA."""
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c) + (a,)
def campur(a, b, t): A, B = hx(a), hx(b); return tuple(x + (y - x) * t for x, y in zip(A, B))
def tangga(L, t):
    """Warna linear di sepanjang daftar warna L, t 0..1."""
    t = min(max(t, 0), 1) * (len(L) - 1); i = min(int(t), len(L) - 2); return campur(L[i], L[i + 1], t - i)
def mulai(latar='#101018', kuat=1.0, tampil=None, atas=None, layar=None, studio=None):
    """Adegan kosong. latar: warna cahaya sekeliling; atas: warna puncak (gradien); tampil: warna latar yang terlihat kamera."""
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; t = w.node_tree; t.nodes.clear()
    out = t.nodes.new('ShaderNodeOutputWorld'); bg = t.nodes.new('ShaderNodeBackground'); bg.inputs[1].default_value = kuat; L = t.links.new
    if atas:
        g = t.nodes.new('ShaderNodeTexCoord'); sp = t.nodes.new('ShaderNodeSeparateXYZ'); r = t.nodes.new('ShaderNodeValToRGB'); m = t.nodes.new('ShaderNodeMapRange'); m.inputs[1].default_value = -1; L(g.outputs['Generated'], sp.inputs[0]); L(sp.outputs[2], m.inputs[0]); L(m.outputs[0], r.inputs[0]); r.color_ramp.elements[0].color = hx(latar); r.color_ramp.elements[1].color = hx(atas); L(r.outputs[0], bg.inputs[0])
    elif studio:  # sekeliling berwarna-warni yang lembut (untuk logam dan kaca): daftar warna gelap->terang
        g = t.nodes.new('ShaderNodeTexCoord'); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = .85; n.inputs['Detail'].default_value = 0; n.inputs['Distortion'].default_value = .7; r = t.nodes.new('ShaderNodeValToRGB'); L(g.outputs['Generated'], n.inputs[0]); L(n.outputs[0], r.inputs[0]); E = r.color_ramp.elements
        while len(E) < len(studio): E.new(.5)
        for i, c in enumerate(studio): E[i].position = .3 + .4 * i / (len(studio) - 1); E[i].color = hx(c)
        r.color_ramp.interpolation = 'EASE'; L(r.outputs[0], bg.inputs[0])
    else: bg.inputs[0].default_value = hx(latar)
    if tampil or layar:
        b2 = t.nodes.new('ShaderNodeBackground'); b2.inputs[0].default_value = hx(tampil or layar[0])
        if layar:  # gradien latar mengikuti tinggi layar: daftar warna dari bawah ke atas
            q = t.nodes.new('ShaderNodeTexCoord'); y = t.nodes.new('ShaderNodeSeparateXYZ'); cr = t.nodes.new('ShaderNodeValToRGB'); L(q.outputs['Window'], y.inputs[0]); L(y.outputs[1], cr.inputs[0]); E = cr.color_ramp.elements
            while len(E) < len(layar): E.new(.5)
            for i, c in enumerate(layar): E[i].position = i / (len(layar) - 1); E[i].color = hx(c)
            cr.color_ramp.interpolation = 'EASE' if len(layar) == 2 else 'B_SPLINE'; L(cr.outputs[0], b2.inputs[0])
        lp = t.nodes.new('ShaderNodeLightPath'); mx = t.nodes.new('ShaderNodeMixShader'); L(lp.outputs['Is Camera Ray'], mx.inputs[0]); L(bg.outputs[0], mx.inputs[1]); L(b2.outputs[0], mx.inputs[2]); L(mx.outputs[0], out.inputs[0])
    else: L(bg.outputs[0], out.inputs[0])
    return s
def bahan(warna='#ffffff', kasar=.4, logam=0, kaca=0, ior=1.45, pancar=0, warna_pancar=None, lapis=0, kasar_lapis=.05, sss=0, jari=(1, .4, .25), skala=.1, kilau=.5, beludru=0, film=0, alfa=1, atribut=None, nama='m'):
    m = bpy.data.materials.new(nama); m.use_nodes = True; b = m.node_tree.nodes.get('Principled BSDF')
    if b is None: m.node_tree.nodes.clear(); b = m.node_tree.nodes.new('ShaderNodeBsdfPrincipled'); o = m.node_tree.nodes.new('ShaderNodeOutputMaterial'); m.node_tree.links.new(b.outputs[0], o.inputs[0])
    I = b.inputs; c = hx(warna) if isinstance(warna, str) else warna
    def p(k, v):
        if k in I: I[k].default_value = v
    p('Base Color', c); p('Roughness', kasar); p('Metallic', logam); p('IOR', ior); p('Transmission Weight', kaca); p('Coat Weight', lapis); p('Coat Roughness', kasar_lapis); p('Specular IOR Level', kilau); p('Sheen Weight', beludru); p('Alpha', alfa)
    if sss: p('Subsurface Weight', sss); p('Subsurface Radius', jari); p('Subsurface Scale', skala)
    if film: p('Thin Film Thickness', film); p('Thin Film IOR', 1.35)
    if pancar: p('Emission Color', hx(warna_pancar) if isinstance(warna_pancar, str) else (warna_pancar or c)); p('Emission Strength', pancar)
    if atribut:  # warna per titik
        a = m.node_tree.nodes.new('ShaderNodeVertexColor'); a.layer_name = atribut; m.node_tree.links.new(a.outputs[0], I['Base Color'])
        if pancar: m.node_tree.links.new(a.outputs[0], I['Emission Color'])
    return m
def gradien(m, L, sumbu='Z', dari=0, ke=1, ruang='Object', pancar=False):
    """Base Color mengikuti posisi: L daftar warna, sumbu X/Y/Z, dari..ke dalam koordinat ruang ('Object' = koordinat objek, 'World' = posisi dunia)."""
    t = m.node_tree; b = t.nodes['Principled BSDF'] if 'Principled BSDF' in t.nodes else [n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'][0]; sp = t.nodes.new('ShaderNodeSeparateXYZ'); mr = t.nodes.new('ShaderNodeMapRange'); cr = t.nodes.new('ShaderNodeValToRGB')
    if ruang == 'World': g = t.nodes.new('ShaderNodeNewGeometry'); t.links.new(g.outputs['Position'], sp.inputs[0])
    else: g = t.nodes.new('ShaderNodeTexCoord'); t.links.new(g.outputs[ruang], sp.inputs[0])
    mr.inputs[1].default_value = dari; mr.inputs[2].default_value = ke; t.links.new(sp.outputs['XYZ'.index(sumbu)], mr.inputs[0]); t.links.new(mr.outputs[0], cr.inputs[0]); E = cr.color_ramp.elements
    while len(E) < len(L): E.new(.5)
    for i, c in enumerate(L): E[i].position = i / (len(L) - 1); E[i].color = hx(c)
    cr.color_ramp.interpolation = 'EASE' if len(L) == 2 else 'LINEAR'; t.links.new(cr.outputs[0], b.inputs['Base Color'])
    if pancar: t.links.new(cr.outputs[0], b.inputs['Emission Color'])
    return m
def kabut(m, warna, dekat, jauh, kuat=1.0, pangkat=1.0):
    """Campur bahan ke warna kabut menurut jarak dari kamera (tanpa volume, jadi bersih). warna boleh daftar bawah->atas layar."""
    t = m.node_tree; o = [n for n in t.nodes if n.type == 'OUTPUT_MATERIAL'][0]; asal = o.inputs[0].links[0].from_socket; cd = t.nodes.new('ShaderNodeCameraData'); mr = t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = dekat; mr.inputs[2].default_value = jauh; mr.inputs[4].default_value = kuat; e = t.nodes.new('ShaderNodeEmission'); mx = t.nodes.new('ShaderNodeMixShader'); pw = t.nodes.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = pangkat
    if isinstance(warna, str): e.inputs[0].default_value = hx(warna)
    else:
        q = t.nodes.new('ShaderNodeTexCoord'); y = t.nodes.new('ShaderNodeSeparateXYZ'); cr = t.nodes.new('ShaderNodeValToRGB'); t.links.new(q.outputs['Window'], y.inputs[0]); t.links.new(y.outputs[1], cr.inputs[0]); E = cr.color_ramp.elements
        while len(E) < len(warna): E.new(.5)
        for i, c in enumerate(warna): E[i].position = i / (len(warna) - 1); E[i].color = hx(c)
        t.links.new(cr.outputs[0], e.inputs[0])
    t.links.new(cd.outputs['View Distance'], mr.inputs[0]); t.links.new(mr.outputs[0], pw.inputs[0]); t.links.new(pw.outputs[0], mx.inputs[0]); t.links.new(asal, mx.inputs[1]); t.links.new(e.outputs[0], mx.inputs[2]); t.links.new(mx.outputs[0], o.inputs[0]); return m
def simpul_nilai(m, jenis, masuk, ke, **k):
    """Tambah simpul tekstur sederhana: mengembalikan simpulnya."""
    n = m.node_tree.nodes.new(jenis)
    for a, b in k.items(): setattr(n, a, b)
    for a, b in masuk.items(): n.inputs[a].default_value = b
    return n
def timbul(m, skala=20, kuat=.2, detail=3, jenis='noise', regang=(1, 1, 1)):
    """Permukaan bertekstur halus (bump derau)."""
    t = m.node_tree; b = [n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'][0]; g = t.nodes.new('ShaderNodeTexCoord'); mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = regang; n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = skala; n.inputs['Detail'].default_value = detail; bp = t.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = kuat; bp.inputs['Distance'].default_value = .1; t.links.new(g.outputs['Object'], mp.inputs[0]); t.links.new(mp.outputs[0], n.inputs[0]); t.links.new(n.outputs[0], bp.inputs['Height']); t.links.new(bp.outputs[0], b.inputs['Normal']); return m
def sdf(f, lo, hi, n=120, m=None, isi=0.0, **k):
    """Permukaan f(X,Y,Z)=isi menjadi mesh halus (marching cubes)."""
    from skimage.measure import marching_cubes
    lo, hi = np.array(lo, float), np.array(hi, float); d = (hi - lo).max() / n; N = np.ceil((hi - lo) / d).astype(int) + 1; ax = [lo[i] + np.arange(N[i]) * d for i in range(3)]; G = np.meshgrid(*ax, indexing='ij'); v, F, _, _ = marching_cubes(np.asarray(f(*G), 'f4'), isi, spacing=(d, d, d)); return jaring(v + lo, F[:, ::-1], m, **k)
def daun(G, jarak=.05, lubang=(), bentuk=None, m=None, **k):
    """Bangun datar G (N,2) dianyam segitiga rapat supaya bisa dilengkungkan. bentuk(x,y)->(X,Y,Z)."""
    from scipy.spatial import Delaunay; from shapely.geometry import Polygon; from shapely import contains_xy
    Pg = Polygon(G, lubang).buffer(0); L = [Pg] if Pg.geom_type == 'Polygon' else sorted(Pg.geoms, key=lambda q: -q.area)[:1]; Pg = L[0]; R = [Pg.exterior, *Pg.interiors]; T = []
    for r in R: n = max(int(r.length / jarak), 8); T += [r.interpolate(i / n, normalized=True).coords[0] for i in range(n)]
    x0, y0, x1, y1 = Pg.bounds; a, b = np.meshgrid(np.arange(x0, x1, jarak), np.arange(y0, y1, jarak * .87)); a = a + (np.arange(a.shape[0]) % 2)[:, None] * jarak / 2; q = np.c_[a.ravel(), b.ravel()]; q = q[contains_xy(Pg.buffer(-jarak * .45), q[:, 0], q[:, 1])]; V = np.vstack([np.array(T), q]); F = Delaunay(V).simplices; c = V[F].mean(1); F = F[contains_xy(Pg, c[:, 0], c[:, 1])]; e = V[F]; F = np.where(((e[:, 1, 0] - e[:, 0, 0]) * (e[:, 2, 1] - e[:, 0, 1]) - (e[:, 1, 1] - e[:, 0, 1]) * (e[:, 2, 0] - e[:, 0, 0]) < 0)[:, None], F[:, ::-1], F); W = bentuk(V[:, 0], V[:, 1]) if bentuk else (V[:, 0], V[:, 1], 0 * V[:, 0])
    if 'warna' in k and callable(k['warna']): k['warna'] = k['warna'](V[:, 0], V[:, 1])
    return jaring(np.stack(np.broadcast_arrays(*W), -1), F, m, **k)
def aura(warna, tepi, kuat=2.0, pangkat=2.0, dasar=.06):
    """Bahan tembus pandang yang menyala di tepinya, seperti ubur-ubur atau hologram."""
    m = bpy.data.materials.new('a'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); o = t.nodes.new('ShaderNodeOutputMaterial'); lw = t.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5; pw = t.nodes.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = pangkat; ad = t.nodes.new('ShaderNodeMath'); ad.inputs[1].default_value = dasar; ad.use_clamp = True; mc = t.nodes.new('ShaderNodeValToRGB'); mc.color_ramp.elements[0].color = hx(warna); mc.color_ramp.elements[1].color = hx(tepi); e = t.nodes.new('ShaderNodeEmission'); e.inputs[1].default_value = kuat; tr = t.nodes.new('ShaderNodeBsdfTransparent'); mx = t.nodes.new('ShaderNodeMixShader'); L = t.links.new
    L(lw.outputs['Facing'], pw.inputs[0]); L(pw.outputs[0], ad.inputs[0]); L(lw.outputs['Facing'], mc.inputs[0]); L(mc.outputs[0], e.inputs[0]); L(ad.outputs[0], mx.inputs[0]); L(tr.outputs[0], mx.inputs[1]); L(e.outputs[0], mx.inputs[2]); L(mx.outputs[0], o.inputs[0]); return m
def nyala(warna, kuat=5): return bahan('#000000', kasar=1, kilau=0, pancar=kuat, warna_pancar=warna)
def jendela(m, lebar=.5, tinggi=.7, W=('#ffd58a', '#ff9d5c', '#8fd3ff'), peluang=.5, kuat=4, isi=(.62, .6)):
    """Deretan jendela menyala secara acak di dinding (memakai posisi dunia)."""
    t = m.node_tree; b = [n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'][0]; L = t.links.new; N = t.nodes.new; g = N('ShaderNodeNewGeometry'); s = N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'], s.inputs[0]); nr = N('ShaderNodeSeparateXYZ'); L(g.outputs['True Normal'], nr.inputs[0])
    def mt(op, a, b=None, c=None):
        q = N('ShaderNodeMath'); q.operation = op
        for i, x in enumerate((a, b, c)):
            if x is None: continue
            if isinstance(x, (int, float)): q.inputs[i].default_value = x
            else: L(x, q.inputs[i])
        return q.outputs[0]
    ux = mt('GREATER_THAN', mt('ABSOLUTE', nr.outputs[0]), .5); u = mt('ADD', mt('MULTIPLY', s.outputs[1], ux), mt('MULTIPLY', s.outputs[0], mt('SUBTRACT', 1, ux))); du = mt('DIVIDE', u, lebar); dv = mt('DIVIDE', s.outputs[2], tinggi); fu = mt('ABSOLUTE', mt('SUBTRACT', mt('FRACT', du), .5)); fv = mt('ABSOLUTE', mt('SUBTRACT', mt('FRACT', dv), .5)); ms = mt('MULTIPLY', mt('LESS_THAN', fu, isi[0] / 2), mt('LESS_THAN', fv, isi[1] / 2)); ms = mt('MULTIPLY', ms, mt('LESS_THAN', mt('ABSOLUTE', nr.outputs[2]), .5))
    cb = N('ShaderNodeCombineXYZ'); L(mt('ADD', mt('FLOOR', du), mt('MULTIPLY', ux, 57)), cb.inputs[0]); L(mt('FLOOR', dv), cb.inputs[1]); oi = N('ShaderNodeObjectInfo'); L(oi.outputs['Random'], cb.inputs[2]); wn = N('ShaderNodeTexWhiteNoise'); L(cb.outputs[0], wn.inputs[0]); on = mt('MULTIPLY', ms, mt('LESS_THAN', wn.outputs[0], peluang)); cr = N('ShaderNodeValToRGB'); E = cr.color_ramp.elements
    while len(E) < len(W): E.new(.5)
    for i, c in enumerate(W): E[i].position = i / (len(W) - 1); E[i].color = hx(c)
    sc = N('ShaderNodeSeparateColor'); L(wn.outputs[1], sc.inputs[0]); L(sc.outputs[1], cr.inputs[0]); L(cr.outputs[0], b.inputs['Emission Color']); L(mt('MULTIPLY', on, mt('MULTIPLY', mt('ADD', sc.outputs[2], .35), kuat)), b.inputs['Emission Strength']); return m
def bintang(n, benih=1, jauh=400, W=('#ffffff', '#cfe0ff', '#ffe6c4'), kuat=6, kerucut=.9, ke=(0, 1, .3), besar=1.0):
    """Titik bintang di kejauhan sebagai bola kecil yang menyala (satu mesh)."""
    r = np.random.default_rng(benih); d = Vector(ke).normalized(); V, F, C = [], [], []; q = np.array([(1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0), (0, 0, 1), (0, 0, -1)], float); f = [(0, 2, 4), (2, 1, 4), (1, 3, 4), (3, 0, 4), (2, 0, 5), (1, 2, 5), (3, 1, 5), (0, 3, 5)]
    for _ in range(n):
        p = np.array(d) + r.normal(0, 1, 3) * kerucut * .6; p = p / np.linalg.norm(p) * jauh; s = jauh * .00075 * besar * (.5 + 2.0 * r.random() ** 5); b = len(V); c = hx(W[int(r.integers(len(W)))])[:3]; k = .25 + .75 * r.random() ** 2; V += (p + q * s).tolist(); C += [(c[0] * k, c[1] * k, c[2] * k, 1)] * 6; F += [tuple(b + i for i in x) for x in f]
    m = bahan('#000000', kasar=1, kilau=0, pancar=kuat, atribut='warna'); bl = [x for x in m.node_tree.links if x.to_socket.name == 'Base Color']; [m.node_tree.links.remove(x) for x in bl]; o = jaring(V, F, m, False, warna=C); return o
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def s_bola(X, Y, Z, c, r): r = np.broadcast_to(np.asarray(r, float), (3,)); a = np.sqrt(((X - c[0]) / r[0]) ** 2 + ((Y - c[1]) / r[1]) ** 2 + ((Z - c[2]) / r[2]) ** 2); return (a - 1) * r.min()
def s_kapsul(X, Y, Z, a, b, r, r2=None):
    a, b = np.array(a, float), np.array(b, float); d = b - a; h = np.clip(((X - a[0]) * d[0] + (Y - a[1]) * d[1] + (Z - a[2]) * d[2]) / (d @ d), 0, 1); r2 = r if r2 is None else r2; return np.sqrt((X - a[0] - h * d[0]) ** 2 + (Y - a[1] - h * d[1]) ** 2 + (Z - a[2] - h * d[2]) ** 2) - (r + (r2 - r) * h)
def derau2(x, y, benih=0, oktaf=5, kasar=.5):
    """Derau halus 2D (value noise fraktal) untuk larik titik; hasil kira-kira -1..1."""
    r = np.random.default_rng(benih); P = r.random((256, 256)) * 2 - 1; t = 0; a = 1; s = 0
    for k in range(oktaf):
        X = np.asarray(x) * 2 ** k + 17.3 * k; Y = np.asarray(y) * 2 ** k + 9.1 * k; i = np.floor(X).astype(int); j = np.floor(Y).astype(int); u = X - i; v = Y - j; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10); g = lambda a, b: P[a % 256, b % 256]; t = t + a * ((g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v); s += a; a *= kasar
    return t / s * 1.6
def pindah(O, E):
    """Terapkan matriks E ke semua objek O (setelah letaknya sendiri)."""
    bpy.context.view_layer.update()
    for o in O: o.matrix_world = E @ o.matrix_world
def salin(o, p, skala=1, putar=(0, 0, 0), m=None):
    """Salinan ringan (berbagi mesh)."""
    q = o.copy(); bpy.context.scene.collection.objects.link(q); q.location = p; q.scale = (skala,) * 3 if not hasattr(skala, '__len__') else skala; q.rotation_euler = putar
    if m: q.material_slots[0].link = 'OBJECT'; q.material_slots[0].material = m
    return q
def jaring(V, F, m=None, halus=True, nama='o', warna=None):
    """Mesh dari larik titik dan daftar/larik muka."""
    me = bpy.data.meshes.new(nama); V = np.asarray(V, 'f4'); me.from_pydata(V.tolist(), [], F.tolist() if hasattr(F, 'tolist') else F)
    if warna is not None: a = me.color_attributes.new('warna', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.asarray(warna, 'f4').ravel())
    if halus: me.polygons.foreach_set('use_smooth', np.ones(len(me.polygons), bool))
    me.update(); o = bpy.data.objects.new(nama, me); bpy.context.scene.collection.objects.link(o)
    if m: me.materials.append(m)
    return o
def kisi(nu, nv, tutup_u=False, tutup_v=False):
    """Muka persegi untuk larik titik (nu, nv)."""
    i, j = np.meshgrid(np.arange(nu if tutup_u else nu - 1), np.arange(nv if tutup_v else nv - 1), indexing='ij'); a = i * nv + j; b = ((i + 1) % nu) * nv + j; c = ((i + 1) % nu) * nv + (j + 1) % nv; d = i * nv + (j + 1) % nv
    return np.stack([a, b, c, d], -1).reshape(-1, 4)
def muka(P, m=None, tutup_u=False, tutup_v=False, **k): nu, nv = P.shape[:2]; return jaring(P.reshape(-1, 3), kisi(nu, nv, tutup_u, tutup_v), m, **k)
def pipa(C, r, m=None, n=20, tutup=False, **k):
    """Pipa mengikuti titik C (N,3); r angka atau larik jari-jari."""
    C = np.asarray(C, float); N = len(C); r = np.broadcast_to(np.asarray(r, float), (N,)); T = np.gradient(C, axis=0) if not tutup else (np.roll(C, -1, 0) - np.roll(C, 1, 0)); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-12
    a = np.array([0, 0, 1.]) if abs(T[0, 2]) < .9 else np.array([1., 0, 0]); u = np.cross(T[0], a); u /= np.linalg.norm(u); U = [u]
    for i in range(1, N): u = U[-1] - T[i] * np.dot(U[-1], T[i]); U.append(u / (np.linalg.norm(u) + 1e-12))
    U = np.array(U); B = np.cross(T, U)
    if tutup:  # hilangkan puntiran sisa supaya sambungannya rapat
        x = math.atan2(np.dot(np.cross(U[-1], U[0]), T[0]), np.dot(U[-1], U[0])); w = np.linspace(0, x, N)[:, None]; U, B = U * np.cos(w) + B * np.sin(w), B * np.cos(w) - U * np.sin(w)
    q = np.linspace(0, TAU, n, endpoint=False); P = C[:, None] + r[:, None, None] * (U[:, None] * np.cos(q)[None, :, None] + B[:, None] * np.sin(q)[None, :, None]); o = muka(P, m, tutup, True, **k)
    if not tutup:  # tutup ujung
        me = o.data
        import bmesh; bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bm.faces.new([bm.verts[i] for i in range(n)][::-1]); bm.faces.new([bm.verts[(N - 1) * n + i] for i in range(n)]); bm.to_mesh(me); bm.free()
    return o
def bola(p, r, m=None, seg=64, skala=(1, 1, 1), **k):
    u = np.linspace(0, PI, seg // 2 + 1); v = np.linspace(0, TAU, seg, endpoint=False); P = np.stack([np.sin(u)[:, None] * np.cos(v) * skala[0], np.sin(u)[:, None] * np.sin(v) * skala[1], np.cos(u)[:, None] * np.ones(seg) * skala[2]], -1) * r; o = muka(P, m, False, True, **k); o.location = p; return o
def kotak(p, s, m=None, bulat=0, seg=4, putar=(0, 0, 0), nama='k'):
    x, y, z = [q / 2 for q in (s if hasattr(s, '__len__') else (s, s, s))]; V = [(a, b, c) for a in (-x, x) for b in (-y, y) for c in (-z, z)]; F = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]; o = jaring(V, F, m, False, nama); o.location = p; o.rotation_euler = putar
    if bulat: serong(o, bulat, seg)
    return o
def tabung(p, r, t, m=None, n=64, bulat=0, putar=(0, 0, 0), r2=None, nama='t'):
    q = np.linspace(0, TAU, n, endpoint=False); r2 = r if r2 is None else r2; V = [(r * math.cos(a), r * math.sin(a), -t / 2) for a in q] + [(r2 * math.cos(a), r2 * math.sin(a), t / 2) for a in q]; F = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(range(n))[::-1], tuple(range(n, 2 * n))]; o = jaring(V, F, m, True, nama); o.location = p; o.rotation_euler = putar; tajam(o)
    if bulat: serong(o, bulat, 4)
    return o
def torus(p, R, r, m=None, nu=160, nv=40, putar=(0, 0, 0)):
    u = np.linspace(0, TAU, nu, endpoint=False)[:, None]; v = np.linspace(0, TAU, nv, endpoint=False)[None]; P = np.stack([(R + r * np.cos(v)) * np.cos(u), (R + r * np.cos(v)) * np.sin(u), r * np.sin(v) * np.ones_like(u)], -1); o = muka(P, m, True, True); o.location = p; o.rotation_euler = putar; return o
def serong(o, lebar, seg=4): b = o.modifiers.new('b', 'BEVEL'); b.width = lebar; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(35); b.harden_normals = False; o.data.polygons.foreach_set('use_smooth', np.ones(len(o.data.polygons), bool)); return o
def tajam(o, sudut=40):
    try: o.data.set_sharp_from_angle(angle=math.radians(sudut))
    except Exception: pass
    return o
def tebal(o, t, geser=0, bulat=0):
    s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = t; s.offset = geser
    if bulat: b = o.modifiers.new('b', 'BEVEL'); b.width = bulat; b.segments = 3; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(50)
    return o
def lempeng(L, t, m=None, bulat=0, lubang=(), p=(0, 0, 0), putar=(0, 0, 0), seg=3):
    """Bangun datar (garis luar L, (N,2)) yang ditebalkan sepanjang +Z, memakai kurva 2D supaya boleh cekung dan berlubang."""
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = max(t / 2 - bulat, 0); c.bevel_depth = bulat; c.bevel_resolution = seg
    for K in (L, *lubang): s = c.splines.new('POLY'); K = np.asarray(K, float); s.points.add(len(K) - 1); s.points.foreach_set('co', np.c_[K, np.zeros(len(K)), np.ones(len(K))].ravel()); s.use_cyclic_u = True
    o = bpy.data.objects.new('l', c); bpy.context.scene.collection.objects.link(o); o.location = p; o.rotation_euler = putar
    if m: c.materials.append(m)
    return o
def lampu(p, ke, ukuran, daya, warna='#ffffff', bentuk='DISK', tampak=False, sebar=None):
    d = bpy.data.lights.new('l', 'AREA'); d.shape = bentuk if not hasattr(ukuran, '__len__') else 'RECTANGLE'
    if hasattr(ukuran, '__len__'): d.size, d.size_y = ukuran
    else: d.size = ukuran
    d.energy = daya; d.color = hx(warna)[:3]
    if sebar: d.spread = math.radians(sebar)
    o = bpy.data.objects.new('l', d); bpy.context.scene.collection.objects.link(o); o.location = p; o.rotation_euler = (Vector(ke) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = tampak; return o
def matahari(arah, daya, warna='#ffffff', sudut=2):
    d = bpy.data.lights.new('m', 'SUN'); d.energy = daya; d.color = hx(warna)[:3]; d.angle = math.radians(sudut); o = bpy.data.objects.new('m', d); bpy.context.scene.collection.objects.link(o); o.rotation_euler = Vector(arah).to_track_quat('-Z', 'Y').to_euler(); return o
def kamera(p, ke, lensa=50, orto=None, fokus=None, bukaan=0, miring=0):
    d = bpy.data.cameras.new('k'); o = bpy.data.objects.new('k', d); s = bpy.context.scene; s.collection.objects.link(o); s.camera = o; o.location = p; zz = (Vector(p) - Vector(ke)).normalized(); up = Vector((0, 0, 1)) if abs(zz.z) < .999 else Vector((0, 1, 0)); xx = up.cross(zz).normalized(); yy = zz.cross(xx); e = Matrix((xx, yy, zz)).transposed().to_4x4() @ Matrix.Rotation(math.radians(miring), 4, 'Z'); o.rotation_euler = e.to_euler(); d.sensor_fit = 'VERTICAL'; d.sensor_height = 36; d.lens = lensa; d.clip_end = 5000
    if orto: d.type = 'ORTHO'; d.ortho_scale = orto; d.sensor_fit = 'VERTICAL'
    if bukaan: d.dof.use_dof = True; d.dof.focus_distance = fokus if fokus else (Vector(ke) - Vector(p)).length; d.dof.aperture_fstop = bukaan
    return o
def render(keluar, W, H, spp=48, pantul=6, tembus=8, tampilan='Khronos PBR Neutral', rupa=None, pajanan=0, gamma=1, kedip=0, kaustik=False):
    s = bpy.context.scene; r = s.render; r.engine = 'CYCLES'; c = s.cycles; c.device = 'CPU'; c.samples = spp; c.use_adaptive_sampling = True; c.adaptive_threshold = .02; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
    try: c.denoising_prefilter = 'ACCURATE'
    except Exception: pass
    c.max_bounces = max(pantul, tembus) + 2; c.diffuse_bounces = pantul; c.glossy_bounces = pantul; c.transmission_bounces = tembus; c.transparent_max_bounces = 24; c.caustics_reflective = kaustik; c.caustics_refractive = kaustik; c.sample_clamp_indirect = 6; c.blur_glossy = .5
    r.resolution_x, r.resolution_y, r.resolution_percentage = W, H, 100; v = s.view_settings; v.view_transform = tampilan
    if rupa and tampilan == 'AgX':
        try: v.look = rupa
        except Exception: v.look = 'None'
    v.exposure = pajanan; v.gamma = gamma; f = r.image_settings
    try: f.media_type = 'IMAGE'
    except Exception: pass
    f.file_format = 'PNG'; f.color_mode = 'RGB'; f.color_depth = '16'; f.compression = 15; r.filepath = keluar; r.use_persistent_data = False; bpy.ops.render.render(write_still=True)
