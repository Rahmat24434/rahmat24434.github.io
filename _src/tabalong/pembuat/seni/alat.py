"""Alat bantu membuat model di Blender (bpy) untuk Warung Banua: bahan, bentuk dasar, atap genteng, papan, botol, kemasan."""
import bpy, bmesh, math, random, os
from mathutils import Vector, Matrix, Euler, noise
R = random.Random(7)
SINI = os.path.dirname(os.path.abspath(__file__))


def bersih():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'; c = s.cycles
    c.device = 'CPU'; c.samples = 64; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.02
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.max_bounces = 7; c.diffuse_bounces = 3; c.glossy_bounces = 3; c.transmission_bounces = 6; c.transparent_max_bounces = 14
    c.caustics_reflective = c.caustics_refractive = False; c.sample_clamp_indirect = 6
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Punchy'
    s.render.film_transparent = False; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    return s


# ---------- bahan ----------
_M = {}


def srgb(h):
    h = h.lstrip('#'); v = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v) + (1,)


def bahan(nama, warna='#888888', kasar=.6, logam=0, ragam=0, bercak=0, skala=6, benjol=0, skalab=30, tembus=0, ior=1.45, nyala=0, warna2=None, lapis=0, sss=0, serat=None, acak=0, alfa=1, gambar=None, uvskala=None):
    """ragam: beda terang antar-benda; bercak: campuran warna2 dengan derau; serat: (x,y,z) untuk serat kayu"""
    if nama in _M and _M[nama].name in bpy.data.materials: return _M[nama]
    m = bpy.data.materials.new(nama); m.use_nodes = True; n = m.node_tree.nodes; L = m.node_tree.links; b = n['Principled BSDF']
    b.inputs['Roughness'].default_value = kasar; b.inputs['Metallic'].default_value = logam; b.inputs['IOR'].default_value = ior
    if tembus: b.inputs['Transmission Weight'].default_value = tembus
    if lapis: b.inputs['Coat Weight'].default_value = lapis; b.inputs['Coat Roughness'].default_value = .12
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (.02, .008, .004)
    if alfa < 1: b.inputs['Alpha'].default_value = alfa
    ko = n.new('ShaderNodeTexCoord'); w = None
    if gambar:
        t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(gambar, check_existing=True); t.extension = 'EXTEND' if uvskala is None else 'REPEAT'
        if uvskala: mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (*uvskala, 1); L.new(ko.outputs['UV'], mp.inputs['Vector']); L.new(mp.outputs['Vector'], t.inputs['Vector'])
        else: L.new(ko.outputs['UV'], t.inputs['Vector'])
        w = t.outputs['Color']
        if t.image.channels == 4 and t.image.depth == 32: L.new(t.outputs['Alpha'], b.inputs['Alpha'])
    else:
        r = n.new('ShaderNodeRGB'); r.outputs[0].default_value = srgb(warna); w = r.outputs[0]
    if bercak or serat:
        mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = serat or (1, 1, 1); L.new(ko.outputs['Object'], mp.inputs['Vector'])
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = skala; t.inputs['Detail'].default_value = 6; t.inputs['Roughness'].default_value = .62; L.new(mp.outputs['Vector'], t.inputs['Vector'])
        if acak: i0 = n.new('ShaderNodeObjectInfo'); ad = n.new('ShaderNodeVectorMath'); ad.operation = 'ADD'; ml = n.new('ShaderNodeVectorMath'); ml.operation = 'SCALE'; cb = n.new('ShaderNodeCombineXYZ'); [L.new(i0.outputs['Random'], cb.inputs[q]) for q in range(3)]; L.new(cb.outputs[0], ml.inputs[0]); ml.inputs['Scale'].default_value = 37; L.new(mp.outputs['Vector'], ad.inputs[0]); L.new(ml.outputs[0], ad.inputs[1]); L.new(ad.outputs[0], t.inputs['Vector'])
        rp = n.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position = .36; rp.color_ramp.elements[1].position = .66; L.new(t.outputs['Fac'], rp.inputs['Fac'])
        mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; ml2 = n.new('ShaderNodeMath'); ml2.operation = 'MULTIPLY'; ml2.inputs[1].default_value = bercak or .5; L.new(rp.outputs['Color'], ml2.inputs[0]); L.new(ml2.outputs[0], mx.inputs['Factor'])
        L.new(w, mx.inputs[6]); mx.inputs[7].default_value = srgb(warna2) if warna2 else tuple(x * .45 for x in srgb(warna)[:3]) + (1,); w = mx.outputs[2]
        if benjol:
            bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = benjol; bp.inputs['Distance'].default_value = .01; L.new(t.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs['Normal'], b.inputs['Normal'])
    elif benjol:
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = skalab; t.inputs['Detail'].default_value = 5; L.new(ko.outputs['Object'], t.inputs['Vector'])
        bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = benjol; bp.inputs['Distance'].default_value = .01; L.new(t.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs['Normal'], b.inputs['Normal'])
    if ragam:
        i = n.new('ShaderNodeObjectInfo'); h = n.new('ShaderNodeHueSaturation'); mr = n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = 1 - ragam; mr.inputs['To Max'].default_value = 1 + ragam; L.new(i.outputs['Random'], mr.inputs['Value']); L.new(mr.outputs['Result'], h.inputs['Value'])
        a = n.new('ShaderNodeAttribute'); a.attribute_name = 'acak'; mr2 = n.new('ShaderNodeMapRange'); mr2.inputs['To Min'].default_value = 1 - ragam; mr2.inputs['To Max'].default_value = 1 + ragam; L.new(a.outputs['Fac'], mr2.inputs['Value']); mm = n.new('ShaderNodeMath'); mm.operation = 'MULTIPLY'; L.new(mr.outputs['Result'], mm.inputs[0]); L.new(mr2.outputs['Result'], mm.inputs[1]); L.new(mm.outputs[0], h.inputs['Value'])
        L.new(w, h.inputs['Color']); w = h.outputs['Color']
    L.new(w, b.inputs['Base Color'])
    if nyala: L.new(w, b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = nyala
    _M[nama] = m; return m


def kaca(nama='kaca', warna='#dff2ef', kasar=.02, tebal=.12):
    """kaca tipis: tembus pandang tanpa bias, ada pantulan di sudut miring"""
    if nama in _M and _M[nama].name in bpy.data.materials: return _M[nama]
    m = bpy.data.materials.new(nama); m.use_nodes = True; n = m.node_tree.nodes; L = m.node_tree.links; n.clear(); o = n.new('ShaderNodeOutputMaterial'); g = n.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = kasar
    t = n.new('ShaderNodeBsdfTransparent'); t.inputs['Color'].default_value = srgb(warna); f = n.new('ShaderNodeLayerWeight'); f.inputs['Blend'].default_value = .5; pw = n.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 3.5; L.new(f.outputs['Facing'], pw.inputs[0])
    a = n.new('ShaderNodeMath'); a.operation = 'MULTIPLY_ADD'; a.inputs[1].default_value = .45; a.inputs[2].default_value = tebal * .35; L.new(pw.outputs[0], a.inputs[0])
    x = n.new('ShaderNodeMixShader'); L.new(a.outputs[0], x.inputs['Fac']); L.new(t.outputs[0], x.inputs[1]); L.new(g.outputs[0], x.inputs[2]); L.new(x.outputs[0], o.inputs['Surface']); _M[nama] = m; return m


# ---------- bentuk ----------
def objek(nama, me, m=None, letak=(0, 0, 0), putar=(0, 0, 0), skala=1, induk=None):
    o = bpy.data.objects.new(nama, me); bpy.context.scene.collection.objects.link(o); o.location = letak; o.rotation_euler = putar; o.scale = (skala,) * 3 if isinstance(skala, (int, float)) else skala
    if m:
        for x in (m if isinstance(m, (list, tuple)) else [m]): me.materials.append(x)
    if induk: o.parent = induk
    return o


def dari_bm(bm, nama, m=None, halus=False, **k):
    me = bpy.data.meshes.new(nama); bm.to_mesh(me); bm.free()
    if halus: me.shade_smooth()
    return objek(nama, me, m, **k)


def kotak(uk, letak=(0, 0, 0), m=None, serong=.006, seg=2, putar=(0, 0, 0), nama='kotak', dasar=False, induk=None):
    """uk = ukuran x,y,z. dasar=True: letak = tengah alas"""
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=uk, verts=bm.verts)
    if serong: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(serong, min(uk) * .45), segments=seg, affect='EDGES', profile=.5)
    if dasar: bmesh.ops.translate(bm, vec=(0, 0, uk[2] / 2), verts=bm.verts)
    o = dari_bm(bm, nama, m, True, letak=letak, putar=putar, induk=induk); datar(o); return o


def datar(o, sudut=35):
    me = o.data
    try: me.set_sharp_from_angle(angle=math.radians(sudut))
    except Exception: pass


def bubut(profil, seg=24, m=None, nama='bubut', tutup=True, **k):
    """profil [(r,z),...] diputar pada sumbu z; UV: u keliling, v tinggi"""
    bm = bmesh.new(); uv = bm.loops.layers.uv.new(); G = []
    zs = [p[1] for p in profil]; z0, z1 = min(zs), max(zs)
    for r, z in profil: G.append([bm.verts.new((r * math.cos(a), r * math.sin(a), z)) for a in (2 * math.pi * i / seg for i in range(seg))] if r > 1e-5 else [bm.verts.new((0, 0, z))])
    for a in range(len(G) - 1):
        A, B = G[a], G[a + 1]
        for i in range(seg):
            j = (i + 1) % seg
            if len(A) == 1 and len(B) == 1: continue
            v = [A[0], B[j], B[i]] if len(A) == 1 else [A[i], A[j], B[0]] if len(B) == 1 else [A[i], A[j], B[j], B[i]]
            f = bm.faces.new(v)
            for l in f.loops:
                q = l.vert; an = (i if q in (A[i % len(A)], B[i % len(B)]) else i + 1) / seg; l[uv].uv = (an, (q.co.z - z0) / max(1e-6, z1 - z0))
    if tutup:
        if len(G[0]) > 1: bm.faces.new(list(reversed(G[0])))
        if len(G[-1]) > 1: bm.faces.new(G[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = dari_bm(bm, nama, m, True, **k); datar(o, 40); return o


def tabung(r, t, letak=(0, 0, 0), m=None, seg=20, serong=.004, putar=(0, 0, 0), nama='tabung', induk=None):
    s = min(serong, r * .4, t * .4); return bubut([(0, 0), (r - s, 0), (r, s), (r, t - s), (r - s, t), (0, t)], seg, m, nama, letak=letak, putar=putar, induk=induk)


def pipa(titik, r, m=None, seg=8, nama='pipa', induk=None, siklik=False):
    c = bpy.data.curves.new(nama, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = max(1, seg // 4); c.use_fill_caps = True; s = c.splines.new('POLY'); s.points.add(len(titik) - 1); s.use_cyclic_u = siklik
    for p, t in zip(s.points, titik): p.co = (*t, 1)
    o = bpy.data.objects.new(nama, c); bpy.context.scene.collection.objects.link(o)
    if m: c.materials.append(m)
    if induk: o.parent = induk
    return o


def bidang(lebar, tinggi, letak=(0, 0, 0), m=None, putar=(0, 0, 0), nama='bidang', induk=None, n=1):
    """bidang tegak menghadap -y, UV penuh"""
    bm = bmesh.new(); uv = bm.loops.layers.uv.new(); V = [[bm.verts.new(((i / n - .5) * lebar, 0, (j / n - .5) * tinggi)) for i in range(n + 1)] for j in range(n + 1)]
    for j in range(n):
        for i in range(n):
            f = bm.faces.new([V[j][i], V[j][i + 1], V[j + 1][i + 1], V[j + 1][i]])
            for l, (a, b) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): l[uv].uv = (a / n, b / n)
    return dari_bm(bm, nama, m, letak=letak, putar=putar, induk=induk)


def lantai(x0, y0, x1, y1, z=0, m=None, nama='lantai'):
    bm = bmesh.new(); uv = bm.loops.layers.uv.new(); f = bm.faces.new([bm.verts.new(p) for p in ((x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z))])
    for l in f.loops: l[uv].uv = (l.vert.co.x, l.vert.co.y)
    return dari_bm(bm, nama, m)


def kembar(o, letak=(0, 0, 0), putar=None, skala=None, induk=None):
    b = o.copy(); bpy.context.scene.collection.objects.link(b); b.location = letak
    if putar is not None: b.rotation_euler = putar
    if skala is not None: b.scale = (skala,) * 3 if isinstance(skala, (int, float)) else skala
    b.parent = induk; return b


def sembunyi(o): o.hide_render = True; o.hide_viewport = True; return o


def papan(p, lebar_papan, tebal, tinggi, m, letak=(0, 0, 0), putar=0, tegak=True, celah=.004, induk=None, goyang=.004):
    """dinding papan kayu: panjang p (sumbu x), papan tegak atau rebah; tiap papan sedikit beda"""
    bm = bmesh.new(); ac = bm.verts.layers.float.new('acak'); n = max(1, round((p if tegak else tinggi) / lebar_papan)); lp = (p if tegak else tinggi) / n
    for i in range(n):
        b2 = bmesh.new(); la = b2.verts.layers.float.new('acak'); bmesh.ops.create_cube(b2, size=1); bmesh.ops.scale(b2, vec=(lp - celah, tebal, tinggi) if tegak else (p, tebal, lp - celah), verts=b2.verts); bmesh.ops.bevel(b2, geom=b2.edges[:], offset=.004, segments=1, affect='EDGES')
        bmesh.ops.translate(b2, vec=(((i + .5) * lp - p / 2, R.uniform(-goyang, goyang), tinggi / 2) if tegak else (0, R.uniform(-goyang, goyang), (i + .5) * lp)), verts=b2.verts); v = R.random()
        for q in b2.verts: q[la] = v
        me = bpy.data.meshes.new('t'); b2.to_mesh(me); b2.free(); bm.from_mesh(me); bpy.data.meshes.remove(me)
    return dari_bm(bm, 'papan', m, letak=letak, putar=(0, 0, putar), induk=induk)


def genteng(panjang, miring, sudut, m, letak=(0, 0, 0), putar=0, lt=.21, pt=.3, induk=None, renggang=.012, seg=7):
    """satu sisi atap genteng: panjang sumbu x, menaik ke +y dengan sudut (derajat). Tiap genteng berombak S."""
    bm = bmesh.new(); ac = bm.verts.layers.float.new('acak'); nx = round(panjang / lt); ny = round(miring / pt); lx = panjang / nx; py = miring / ny; a = math.radians(sudut); ca, sa = math.cos(a), math.sin(a)
    prof = [(i / seg, .034 * math.sin(math.pi * 2 * (i / seg)) + .012 * math.cos(math.pi * 2 * i / seg)) for i in range(seg + 1)]
    for j in range(ny):
        for i in range(nx):
            v = R.random(); dz = R.uniform(-.004, .004); dr = R.uniform(-.012, .012); at, bw = [], []
            for u, h in prof:
                for q, (t, ang) in enumerate(((0, .046), (py * 1.16, .0))):
                    x = (i + u * 1.03) * lx - panjang / 2 + dr * t; s = j * py + t - .03; z = h + ang + dz
                    p = Vector((x, s * ca - z * sa, s * sa + z * ca)); w = bm.verts.new(p); w[ac] = v; (at if q == 0 else bw).append(w)
            for k in range(seg): bm.faces.new((at[k], at[k + 1], bw[k + 1], bw[k]))
            # bibir depan yang tebal
            bb = []
            for w in at: q = bm.verts.new(w.co + Vector((0, sa * .02, -ca * .02))); q[ac] = v; bb.append(q)
            for k in range(seg): bm.faces.new((bb[k], bb[k + 1], at[k + 1], at[k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = dari_bm(bm, 'genteng', m, True, letak=letak, putar=(0, 0, putar), induk=induk); datar(o, 50); return o


def bubungan(panjang, m, letak=(0, 0, 0), putar=(0, 0, 0), r=.085, l=.3, induk=None):
    bm = bmesh.new(); ac = bm.verts.layers.float.new('acak'); n = round(panjang / l); q = panjang / n
    for i in range(n):
        v = R.random(); A, B = [], []
        for k in range(9):
            a = math.pi * k / 8
            for t, G, rr in ((0, A, r * 1.1), (q * 1.12, B, r * .93)): w = bm.verts.new(((i * q + t) - panjang / 2, rr * math.cos(a) * 1.25, rr * math.sin(a))); w[ac] = v; G.append(w)
        for k in range(8): bm.faces.new((A[k], B[k], B[k + 1], A[k + 1]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = dari_bm(bm, 'bubungan', m, True, letak=letak, putar=putar, induk=induk); return o


def bantal(l, t, tebal, m, letak=(0, 0, 0), putar=(0, 0, 0), n=14, kerut=.05, nama='kemasan', induk=None, jepit=.07, benih=1):
    """kemasan plastik menggembung (mi, keripik): dua sisi, tepi atas-bawah dijepit. UV depan penuh."""
    bm = bmesh.new(); uv = bm.loops.layers.uv.new(); S = {}
    def h(u, v):
        a = min(1, min(u, 1 - u) / .16); b = max(0, min(1, (min(v, 1 - v) - jepit * .8) / .2)); return (math.sin(a * math.pi / 2) ** .8) * (math.sin(b * math.pi / 2) ** .9)
    for s in (-1, 1):
        for j in range(n + 1):
            for i in range(n + 1):
                u, v = i / n, j / n; k = noise.noise(Vector((u * 5 + benih * 9, v * 5, s * 3))) * kerut; d = h(u, v) * tebal / 2 * (1 + k * 3) + .0006; sempit = 1 - .05 * h(u, v) * math.sin(v * math.pi)
                S[s, i, j] = bm.verts.new(((u - .5) * l * sempit, s * d, (v - .5) * t * (1 - .03 * math.sin(u * math.pi) * (1 - h(u, .5)))))
        for j in range(n):
            for i in range(n):
                q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]; q = q if s < 0 else q[::-1]; f = bm.faces.new([S[s, a, b] for a, b in q])
                for lp, (a, b) in zip(f.loops, q): lp[uv].uv = (a / n if s < 0 else 1 - a / n, b / n)
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=.0008); return dari_bm(bm, nama, m, True, letak=letak, putar=putar, induk=induk)


def tulis(teks, tinggi, m, letak=(0, 0, 0), putar=(math.pi / 2, 0, 0), font=None, tebal=.01, rata='CENTER', induk=None, serong=.002):
    c = bpy.data.curves.new('teks', 'FONT'); c.body = teks; c.size = tinggi; c.align_x = rata; c.align_y = 'CENTER'; c.extrude = tebal; c.bevel_depth = serong
    if font: c.font = bpy.data.fonts.load(font, check_existing=True)
    o = bpy.data.objects.new('teks', c); bpy.context.scene.collection.objects.link(o); c.materials.append(m); o.location = letak; o.rotation_euler = putar
    if induk: o.parent = induk
    return o


# ---------- tumbuhan ----------
def daun(p, l, m, letak=(0, 0, 0), putar=(0, 0, 0), lengkung=.35, n=6, lipat=.18, induk=None, ujung=1.4, nama='daun'):
    """satu helai daun sepanjang p ke arah +y, melengkung turun"""
    bm = bmesh.new(); V = []
    for j in range(n + 1):
        t = j / n; w = l * math.sin(math.pi * min(1, t ** (1 / ujung) * .97 + .02)) ** .85 / 2; z = -lengkung * p * t * t; y = p * t * (1 - lengkung * .25 * t)
        V.append([bm.verts.new((x * w, y, z + abs(x) * w * lipat * 2)) for x in (-1, 0, 1)])
    for j in range(n):
        for k in range(2): bm.faces.new((V[j][k], V[j][k + 1], V[j + 1][k + 1], V[j + 1][k]))
    return dari_bm(bm, nama, m, True, letak=letak, putar=putar, induk=induk)


def gabung(obj, nama='gabung'):
    """gabung beberapa objek mesh jadi satu (transformasi diterapkan)"""
    bm = bmesh.new(); mats = []
    dg = bpy.context.evaluated_depsgraph_get()
    for o in obj:
        ev = o.evaluated_get(dg); me = bpy.data.meshes.new_from_object(ev); me.transform(o.matrix_world); pet = {}
        for i, s in enumerate(o.material_slots):
            if s.material not in mats: mats.append(s.material)
            pet[i] = mats.index(s.material)
        for p in me.polygons: p.material_index = pet.get(p.material_index, 0)
        bm.from_mesh(me); bpy.data.meshes.remove(me)
    for o in obj: bpy.data.objects.remove(o)
    return dari_bm(bm, nama, mats)


def kamera(tengah, lebar, sudut=30, azimut=40, jarak=60, px=(1600, 900)):
    """kamera ortografis: azimut diukur dari sumbu y ke arah -x"""
    s = bpy.context.scene; c = bpy.data.cameras.new('kam'); c.type = 'ORTHO'; c.ortho_scale = lebar; c.clip_end = 500; o = bpy.data.objects.new('kam', c); s.collection.objects.link(o); s.camera = o; e, a = math.radians(sudut), math.radians(azimut)
    f = Vector((-math.sin(a) * math.cos(e), math.cos(a) * math.cos(e), -math.sin(e))); o.location = Vector(tengah) - f * jarak; o.rotation_euler = f.to_track_quat('-Z', 'Y').to_euler(); s.render.resolution_x, s.render.resolution_y = px; s.render.resolution_percentage = 100; return o


def matahari(kuat=4, arah=(-.4, .5, -1), warna='#fff1d8', lembut=3):
    l = bpy.data.lights.new('matahari', 'SUN'); l.energy = kuat; l.color = srgb(warna)[:3]; l.angle = math.radians(lembut); o = bpy.data.objects.new('matahari', l); bpy.context.scene.collection.objects.link(o); o.rotation_euler = Vector(arah).to_track_quat('-Z', 'Y').to_euler(); return o


def lampu(letak, daya, warna='#ffd9a0', uk=.1, jenis='POINT', arah=None, induk=None):
    l = bpy.data.lights.new('lampu', jenis); l.energy = daya; l.color = srgb(warna)[:3]
    if jenis == 'AREA': l.size = uk
    else: l.shadow_soft_size = uk
    o = bpy.data.objects.new('lampu', l); bpy.context.scene.collection.objects.link(o); o.location = letak
    if arah: o.rotation_euler = Vector(arah).to_track_quat('-Z', 'Y').to_euler()
    return o


def langit(warna='#bcd9ff', kuat=.9, atas=None):
    s = bpy.context.scene; w = s.world or bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; n = w.node_tree.nodes; b = n.get('Background'); b.inputs['Color'].default_value = srgb(warna); b.inputs['Strength'].default_value = kuat; return w


def render(ke, sampel=None):
    s = bpy.context.scene; s.render.filepath = ke
    if sampel: s.cycles.samples = sampel
    import time; t = time.time(); bpy.ops.render.render(write_still=True); print('render', os.path.basename(ke), round(time.time() - t, 1), 'detik', flush=True)
