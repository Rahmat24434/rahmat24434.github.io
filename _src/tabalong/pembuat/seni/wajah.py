"""wajah.py: muka tiap orang dibuat berbeda: bentuk kepala, dahi, alis, mata, hidung, bibir, pipi, rahang, dagu, telinga, warna kulit, bulu muka, tahi lalat."""
import os, math, random
T = '/home/claude/tabalong/luar/mpfb2/src/mpfb/data/targets/'


def pasang(b, R, TS, awal='wj-'):
    """R: {target: bobot}; '*' berarti kiri dan kanan. Bobot negatif memakai target lawannya"""
    LAWAN = [('-incr', '-decr'), ('-up', '-down'), ('-in', '-out'), ('-forward', '-backward'), ('-convex', '-concave'), ('-uncompress', '-compress')]
    for t, w in R.items():
        if abs(w) < .02: continue
        if w < 0:
            for a, c in LAWAN:
                if t.endswith(a): t = t[:-len(a)] + c; break
                if t.endswith(c): t = t[:-len(c)] + a; break
            else: continue
            w = -w
        for u in ([t.replace('*', 'l'), t.replace('*', 'r')] if '*' in t else [t]):
            p = T + u + '.target.gz'
            if not os.path.exists(p): print('TIDAK ADA', u); continue
            TS.load_target(b, p, weight=min(1.25, w), name=awal + u.split('/')[-1])


# ciri: (target, simpangan biasa, simpangan bila jadi ciri kuat)
CIRI = [
    ('head/head-scale-horiz-incr', .28, .75), ('head/head-scale-vert-incr', .22, .6), ('head/head-fat-incr', .30, .95), ('forehead/forehead-scale-vert-incr', .30, .8), ('forehead/forehead-temple-incr', .3, .8), ('forehead/forehead-nubian-incr', .25, .7), ('forehead/forehead-trans-forward', .2, .6),
    ('eyebrows/eyebrows-trans-up', .28, .75), ('eyebrows/eyebrows-angle-up', .35, .9), ('eyebrows/eyebrows-trans-forward', .3, .8),
    ('eyes/*-eye-scale-incr', .28, .8), ('eyes/*-eye-height2-incr', .3, .8), ('eyes/*-eye-corner1-up', .25, .7), ('eyes/*-eye-corner2-up', .4, 1.0), ('eyes/*-eye-trans-in', .28, .75), ('eyes/*-eye-trans-up', .2, .5), ('eyes/*-eye-epicanthus-in', .4, .9), ('eyes/*-eye-eyefold-angle-up', .35, .9), ('eyes/*-eye-eyefold-convex', .35, .9), ('eyes/*-eye-push1-in', .25, .7), ('eyes/*-eye-bag-incr', .22, .7),
    ('nose/nose-scale-horiz-incr', .30, .85), ('nose/nose-scale-vert-incr', .26, .7), ('nose/nose-scale-depth-incr', .30, .8), ('nose/nose-hump-incr', .3, .9), ('nose/nose-point-up', .3, .8), ('nose/nose-point-width-incr', .35, .9), ('nose/nose-nostrils-width-incr', .3, .85), ('nose/nose-nostrils-angle-up', .3, .7), ('nose/nose-base-up', .25, .6), ('nose/nose-curve-convex', .3, .8), ('nose/nose-volume-incr', .3, .8), ('nose/nose-width1-incr', .3, .8), ('nose/nose-width2-incr', .3, .8), ('nose/nose-flaring-incr', .25, .7), ('nose/nose-greek-incr', .25, .7), ('nose/nose-trans-up', .2, .5),
    ('mouth/mouth-scale-horiz-incr', .28, .8), ('mouth/mouth-upperlip-volume-incr', .4, 1.0), ('mouth/mouth-lowerlip-volume-incr', .4, 1.0), ('mouth/mouth-upperlip-height-incr', .3, .8), ('mouth/mouth-lowerlip-height-incr', .3, .8), ('mouth/mouth-cupidsbow-incr', .35, .9), ('mouth/mouth-trans-up', .22, .6), ('mouth/mouth-trans-forward', .25, .7), ('mouth/mouth-angles-up', .18, .4), ('mouth/mouth-philtrum-volume-incr', .3, .8), ('mouth/mouth-scale-vert-incr', .2, .6),
    ('chin/chin-width-incr', .35, .95), ('chin/chin-height-incr', .3, .8), ('chin/chin-jaw-drop-incr', .3, .8), ('chin/chin-prominent-incr', .3, .8), ('chin/chin-prognathism-incr', .2, .5), ('chin/chin-bones-incr', .3, .85),
    ('cheek/*-cheek-bones-incr', .35, .95), ('cheek/*-cheek-volume-incr', .35, .95), ('cheek/*-cheek-inner-incr', .25, .7), ('cheek/*-cheek-trans-up', .25, .6),
    ('ears/*-ear-scale-incr', .3, .8), ('ears/*-ear-wing-incr', .35, 1.0), ('ears/*-ear-lobe-incr', .3, .8), ('neck/neck-double-incr', 0, .7), ('neck/neck-scale-horiz-incr', .15, .4),
]
KEPALA = ['oval', 'round', 'square', 'rectangular', 'diamond', 'triangular', 'invertedtriangular']
HALUS = {'chin/chin-bones-incr', 'eyebrows/eyebrows-trans-forward', 'nose/nose-hump-incr', 'chin/chin-width-incr', 'forehead/forehead-nubian-incr', 'nose/nose-scale-horiz-incr', 'nose/nose-volume-incr', 'eyes/*-eye-bag-incr', 'chin/chin-prognathism-incr', 'nose/nose-flaring-incr', 'nose/nose-width1-incr'}


def acak(benih, jk, umur=.5, kuat=6, tambah=None, kadar=None):
    """resep muka acak yang tetap untuk benih yang sama; kuat = jumlah ciri menonjol"""
    g = random.Random(f'wajah-{benih}'); R = {}; per = jk < .5; kadar = kadar or (.72 if per else .82); h = [k for k in KEPALA if not (per and k in ('square', 'rectangular', 'triangular'))]; g.shuffle(h); R['head/head-' + h[0]] = g.uniform(.55, 1.0); R['head/head-' + h[1]] = g.uniform(0, .35)
    if per: R['chin/chin-triangle'] = g.uniform(.15, .75)
    st = set(x[0] for x in g.sample(CIRI, kuat))
    for t, a, k in CIRI:
        w = g.choice((-1, 1)) * g.uniform(.6, 1) * k if t in st else max(-2, min(2, g.gauss(0, 1))) * a
        w *= kadar
        if per and t in HALUS: w = min(w, .12) if w > 0 else w
        if per and t in ('cheek/*-cheek-volume-incr', 'head/head-fat-incr', 'chin/chin-jaw-drop-incr', 'cheek/*-cheek-inner-incr'): w = min(w, .10)
        if per and t in ('chin/chin-width-incr', 'head/head-scale-horiz-incr'): w = min(w, .05)
        if t == 'eyebrows/eyebrows-angle-up': w = abs(w) * .6 + (.45 if per else .2)
        if t in ('eyebrows/eyebrows-trans-forward', 'forehead/forehead-nubian-incr'): w = min(w, .3)
        if t.startswith('neck/neck-double'): w = max(0, w)
        R[t] = w
    for q in g.sample(['asym/asym-nose-1', 'asym/asym-mouth-1', 'asym/asym-eye-3', 'asym/asym-brown-1', 'asym/asym-cheek-1', 'asym/asym-jaw-1'], 2): R[q + g.choice(('-l', '-r'))] = g.uniform(.1, .32)
    if per: R['mouth/mouth-upperlip-volume-incr'] += .25; R['mouth/mouth-lowerlip-volume-incr'] += .25; R['eyes/*-eye-scale-incr'] += .22; R['nose/nose-scale-horiz-incr'] -= .18
    else: R['eyes/*-eye-scale-incr'] += .14; R['eyes/*-eye-height2-incr'] += .12
    R.update(tambah or {}); return R


def senyum(jk, benih=0):
    """raut dasar: senyum tipis yang wajar, tiap orang sedikit berbeda"""
    g = random.Random(f'senyum-{benih}'); s = g.uniform(.22, .5); E = 'expression/units/asian/'
    return {E + 'mouth-corner-puller': s, 'mouth/mouth-angles-up': .10, 'cheek/*-cheek-trans-up': s * .3, E + 'eyebrows-left-up': g.uniform(.1, .35), E + 'eyebrows-right-up': g.uniform(.1, .35), E + 'eyebrows-left-inner-up': .7 if jk < .5 else .5, E + 'eyebrows-right-inner-up': .7 if jk < .5 else .5, E + 'eye-left-opened-up': .18, E + 'eye-right-opened-up': .18}


def bulu(b, r, jenis, K, A, warna='#1a1512', lebat=1.0, benih=1):
    """kumis, janggut, cambang: helai pendek yang tumbuh dari kulit. jenis: 'kumis', 'kumistipis', 'jenggot', 'jenggotpanjang', 'brewok', 'tipis'"""
    import bpy, numpy as np
    from mathutils import Vector
    g = random.Random(f'bulu-{benih}-{jenis}'); P = K.titik_mentah(b); kl = K.kulit_saja(b); ib = b.vertex_groups['lips'].index; Lb = np.array([P[v.index] for v in b.data.vertices if any(x.group == ib for x in v.groups)]); lx, z0, z1, yb = Lb[:, 0].max(), Lb[:, 2].min(), Lb[:, 2].max(), Lb[:, 1].min()
    im = b.vertex_groups['joint-l-eye'].index; mt = np.array([P[v.index] for v in b.data.vertices if any(x.group == im for x in v.groups)]).mean(0); dg = K.dagu(b, P, P[kl][:, 2].max()); hd = z0 - dg      # tinggi dagu ke bibir
    def daerah(c):
        x, y, z = abs(c[0]), c[1], c[2]
        if jenis in ('kumis', 'kumistipis', 'brewok') and x < lx * (1.18 if jenis != 'kumistipis' else 1.0) and z1 - .001 - x * .10 < z < z1 + (.0105 if jenis != 'kumistipis' else .0065) - x * .17 and y < yb + .03 and x > .0012: return 1
        if jenis in ('jenggot', 'jenggotpanjang', 'brewok') and x < lx * .62 and dg - .014 < z < z0 - hd * .22 and y < yb + .055: return 2
        if jenis == 'brewok' and lx * .62 <= x and dg - .015 < z < mt[2] - .022 and z < z0 - .004 + (x - lx) * 1.1 and x > lx * 1.0 + (z - dg) * .25 and y < mt[1] + .088: return 3
        return 0
    T = []
    for q in b.data.polygons:
        i = list(q.vertices)
        if not all(kl[j] for j in i): continue
        c = P[i].mean(0); d = daerah(c)
        if d: a = [Vector(P[j]) for j in i]; n = (a[1] - a[0]).cross(a[2] - a[0]).normalized(); T.append((a, n, d, (a[1] - a[0]).cross(a[2] - a[0]).length))
    if not T: print('bulu kosong', jenis); return None
    tot = sum(t[3] for t in T); V, F = [], []; padat = {'kumis': 900000, 'kumistipis': 700000, 'jenggot': 750000, 'jenggotpanjang': 1100000, 'brewok': 620000}[jenis] * lebat
    for a, n, d, l in T:
        m = l * padat / 2; m = int(m) + (g.random() < m % 1)
        for _ in range(m):
            u, v = g.random(), g.random(); k = 0 if len(a) < 4 or g.random() < .5 else 1; p0, p1, p2 = (a[0], a[1], a[2]) if not k else (a[0], a[2], a[3])
            if u + v > 1: u, v = 1 - u, 1 - v
            p = p0 + (p1 - p0) * u + (p2 - p0) * v
            if not daerah(p): continue
            pj = {1: .0068 if jenis != 'kumistipis' else .0045, 2: .009 if jenis != 'jenggotpanjang' else .034, 3: .0042}[d] * g.uniform(.7, 1.25); ar = (n * .42 + Vector((p.x * 9 * (1.0 if d == 1 else .1), 0, -1)) * .9 + Vector((g.uniform(-.2, .2), g.uniform(-.2, .2), 0))).normalized(); sm = ar.cross(n).normalized() * .00022; mid = p + n * pj * .20 + ar * pj * .5; uj = p + ar * pj + n * pj * .06 - Vector((0, 0, pj * .15)); j = len(V); V += [p - sm, p + sm, mid + sm, mid - sm, uj]; F += [(j, j + 1, j + 2, j + 3), (j + 3, j + 2, j + 4)]
    me = bpy.data.meshes.new('bulu'); me.from_pydata([tuple(v) for v in V], [], F); me.update(); o = A.objek('bulu', me, A.bahan('bulu' + warna, warna, .55)); return K.tempel(o, r, 'head')


def tahilalat(b, r, K, A, letak, ukuran=.0017):
    """letak = (x, tinggi 0..1 dari dagu ke mata)"""
    import bpy, numpy as np
    from mathutils import Vector; from mathutils.bvhtree import BVHTree
    P = K.titik_mentah(b); kl = K.kulit_saja(b); im = b.vertex_groups['joint-l-eye'].index; mt = np.array([P[v.index] for v in b.data.vertices if any(x.group == im for x in v.groups)]).mean(0); dg = K.dagu(b, P, P[kl][:, 2].max()); bv = BVHTree.FromPolygons([tuple(p) for p in P], [tuple(p.vertices) for p in b.data.polygons if all(kl[i] for i in p.vertices)])
    h = bv.ray_cast(Vector((letak[0], mt[1] - .2, dg + (mt[2] - dg) * letak[1])), Vector((0, 1, 0)))
    if not h[0]: return None
    bpy.ops.mesh.primitive_uv_sphere_add(segments=10, ring_count=6, radius=ukuran, location=h[0]); o = bpy.context.object; o.scale = (1, .45, 1); o.data.materials.append(A.bahan('tahilalat', '#3a2016', .5)); o.data.shade_smooth(); return K.tempel(o, r, 'head')


def kerudung(b, r, m, K, A, panjang=.34, gaya='instan', benih=1, ciput=None, pakaian=(), langkah=0, lebar=1.0):
    """kerudung dari kain yang dijatuhkan (simulasi) ke kepala, bahu, dan dada. gaya: 'instan' (tepi bundar), 'segi' (ujung depan runcing), 'bergo' (ada pet)"""
    import bpy, numpy as np
    from mathutils import Vector; from mathutils.bvhtree import BVHTree
    g = random.Random(f'kr-{benih}'); P0 = K.titik_mentah(b); kl = K.kulit_saja(b); P = P0[kl]; zt = P[:, 2].max(); dg = K.dagu(b, P0, zt); tk = zt - dg; hd = P[P[:, 2] > dg + tk * .45]; cx, cy = 0.0, float((hd[:, 1].min() + hd[:, 1].max()) / 2); zc = dg + tk * .56
    ks = set(np.nonzero(kl)[0].tolist()); bv = BVHTree.FromPolygons([tuple(p) for p in P0], [tuple(p.vertices) for p in b.data.polygons if all(i in ks for i in p.vertices)]); bh = r.matrix_world @ r.data.bones['upperarm_l'].head_local
    n = 96; ang = -math.pi + (np.arange(n) + .5) / n * 2 * math.pi; dpn = np.cos(ang + math.pi / 2); C = Vector((cx, cy, zc)); B = []       # dpn: 1 = depan, -1 = belakang
    # kepala: jarak kulit dari pusat kepala + tebal rambut (sanggul kecil di belakang)
    n1 = 26; sudut = np.linspace(.04, math.radians(118), n1); RR = np.zeros((n1, n))
    for i, f in enumerate(sudut):
        for j, a in enumerate(ang):
            d = Vector((math.cos(a) * math.sin(f), math.sin(a) * math.sin(f), math.cos(f))); h = bv.ray_cast(C, d); RR[i, j] = h[3] if h[0] else np.nan
    for i in range(n1):
        q = RR[i]; q[np.isnan(q)] = np.nanmedian(q) if not np.all(np.isnan(q)) else RR[i - 1].mean()
    for _ in range(2): RR = (np.roll(RR, 1, 1) + 2 * RR + np.roll(RR, -1, 1)) / 4
    blk = np.clip(-dpn, 0, 1); RR += .0095 + .017 * blk[None, :] * np.sin(np.clip(sudut, 0, math.pi))[:, None] ** 2 * np.clip((sudut[:, None] - .5) / .5, 0, 1)
    pu = RR[7].mean(); w = np.clip(1 - sudut / .55, 0, 1)[:, None]; RR = RR * (1 - w) + (pu * 1.0) * w                # puncak dibulatkan
    V = [[(cx + RR[i, j] * math.cos(a) * math.sin(f), cy + RR[i, j] * math.sin(a) * math.sin(f), zc + RR[i, j] * math.cos(f)) for j, a in enumerate(ang)] for i, f in enumerate(sudut)]
    # di bawah telinga: kain melebar sampai bahu lalu jatuh
    akhir = np.array(V[-1]); r0 = np.hypot(akhir[:, 0] - cx, akhir[:, 1] - cy); z0 = akhir[:, 2]; n2 = 40; ax, ay = (bh.x + .050) * lebar, .150 * lebar; el = 1 / np.sqrt((np.cos(ang) / ax) ** 2 + (np.sin(ang) / ay) ** 2)
    ujung = dg - panjang * (1 + (.34 * np.clip(dpn, 0, 1) ** 3 + .30 * blk ** 3 if gaya == 'segi' else .10 * np.clip(dpn, 0, 1)) - (.30 if gaya == 'segi' else .05) * (1 - np.abs(dpn)) ** 1.5)
    fa, fb = g.uniform(0, 6), g.uniform(0, 6)
    for i in range(1, n2 + 1):
        f = i / n2; z = z0 + (ujung - z0) * f; t = np.clip((z0 - z) / np.maximum(z0 - (bh.z + .02), .03), 0, 1); s_ = t * t * (3 - 2 * t); kb = np.clip((dg + .005 - z) / (panjang * .8), 0, 1) ** .7; lp = np.abs(np.sin(ang * 6.5 + fa + .35 * np.sin(ang * 3 + fb) + f * .5)) ** .55 * .75 + np.abs(np.sin(ang * 10.5 + fb)) ** .7 * .35; cw = np.exp(-((dg - .034 - z) / .020) ** 2) + .7 * np.exp(-((dg - .078 - z + .05 * np.clip(1 - dpn, 0, 1)) / .018) ** 2); R_ = r0 * (1 - s_) + np.maximum(el, r0) * s_ + .022 * np.clip((dg - z) / panjang, 0, 1) + (lp - .55) * .024 * kb + cw * .011 * np.clip(dpn, 0, 1) ** 2; V.append([(cx + R_[j] * math.cos(a), cy + R_[j] * math.sin(a) + .010 * (1 - s_[j]), z[j]) for j, a in enumerate(ang)])
    # bukaan muka: dari garis rambut sampai bawah dagu
    lips = b.vertex_groups['joint-l-eye'].index; mt = np.array([P0[v.index] for v in b.data.vertices if any(x.group == lips for x in v.groups)]).mean(0); atas, bawah = mt[2] + tk * .225, dg - .003
    def buka(c):
        x, y, z = c
        if y > mt[1] + .062: return False
        t = (z - bawah) / (atas - bawah)
        if not 0 < t < 1: return False
        w = .0665 * (tk / .215) * (max(0, 1 - abs(2 * t - 1.12) ** 2.6 / (1.12 ** 2.6 if t < .56 else .88 ** 2.6))) ** .5; return abs(x) < w
    import bmesh
    bm = bmesh.new(); uv = bm.loops.layers.uv.new(); G = [[bm.verts.new(p) for p in L] for L in V]; N = len(G); pc = bm.verts.new((cx, cy, zc + float(RR[0].mean())))
    for j in range(n): bm.faces.new((pc, G[0][j], G[0][(j + 1) % n]))
    for i in range(N - 1):
        for j in range(n):
            k = (j + 1) % n; q = [G[i][j], G[i + 1][j], G[i + 1][k], G[i][k]]; c = sum((v.co for v in q), Vector()) / 4
            if buka(c): continue
            f = bm.faces.new(q)
            for l, (a, e) in zip(f.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): l[uv].uv = (e / n * 3, 1 - a / N * 1.4)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS'); bawah_ = {v for v in G[-1] if v.is_valid}; tp = [v for v in bm.verts if any(e.is_boundary for e in v.link_edges) and v not in bawah_]
    for _ in range(16):
        M = {v: sum((e.other_vert(v).co for e in v.link_edges if e.is_boundary), Vector()) / 2 for v in tp}
        for v, c in M.items(): v.co = v.co * .4 + c * .6
    D = {v: Vector() for v in bm.verts}; tepi = set(tp)
    for v in tp:
        q, nn, _, _ = bv.find_nearest(v.co)
        if q is not None: D[v] = q + nn * .0012 - v.co
    for _ in range(26):
        E = {v: sum((D[e.other_vert(v)] for e in v.link_edges), Vector()) / len(v.link_edges) * .90 for v in bm.verts if v not in tepi}; D.update(E)
    for v in bm.verts: v.co += D[v]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = A.dari_bm(bm, 'kerudung', m, True)
    # benda tabrakan: badan dan baju dalam bentuk diam
    dgp = bpy.context.evaluated_depsgraph_get(); tab = []
    me = bpy.data.meshes.new('tb'); me.from_pydata([tuple(p) for p in P0], [], [tuple(p.vertices) for p in b.data.polygons if all(i in ks for i in p.vertices)]); tab.append(A.objek('tb', me))
    for x in pakaian: me = bpy.data.meshes.new_from_object(x.evaluated_get(dgp)); y = A.objek('tb', me); y.matrix_world = x.matrix_world.copy(); tab.append(y)
    bpy.context.view_layer.update(); BT = [BVHTree.FromPolygons([tuple(x.matrix_world @ v.co) for v in x.data.vertices], [tuple(p.vertices) for p in x.data.polygons]) for x in tab]
    for _ in range(4):                                              # kain dimulai di luar badan dan baju supaya simulasi tenang
        for v in o.data.vertices:
            for bt in BT:
                q, nn, _, d = bt.find_nearest(v.co)
                if q is not None and d < .06 and (v.co - q).dot(nn) < .0095 and v.co.z < dg + tk * .25: v.co = q + nn * .010
    for x in tab: c = x.modifiers.new('c', 'COLLISION'); x.collision.thickness_outer = .003; x.collision.thickness_inner = .03; x.collision.cloth_friction = 2.5; x.collision.damping = .6; x.hide_render = True
    vg = o.vertex_groups.new(name='jepit'); zj = dg + tk * .10
    for v in o.data.vertices:
        d = min((v.co - t.co).length for t in o.data.vertices if False) if False else 0; w = 0
        z = v.co.z
        w = max(0, min(1, (z - zj) / (tk * .16)))
        vg.add([v.index], w, 'REPLACE')
    from mathutils.kdtree import KDTree
    E2 = {}
    for e in o.data.edges: pass
    bd = set(); hit = {}
    for p in o.data.polygons:
        for k_ in p.edge_keys: hit[k_] = hit.get(k_, 0) + 1
    for k_, c in hit.items():
        if c == 1: bd.update(k_)
    zmin = min(o.data.vertices[i].co.z for i in bd); tpi = [i for i in bd if o.data.vertices[i].co.z > dg - .03 and o.data.vertices[i].co.y < mt[1] + .08]; kd = KDTree(len(tpi)); [kd.insert(o.data.vertices[i].co, i) for i in tpi]; kd.balance()
    for v in o.data.vertices:
        q, _, d = kd.find(v.co)
        if d < .022: vg.add([v.index], 1 - max(0, d - .006) / .016, 'REPLACE') if v.co.z < zj + tk * .16 or d < .006 else None
    if langkah:
      c = o.modifiers.new('kain', 'CLOTH'); q = c.settings; q.quality = 10; q.mass = .22; q.air_damping = 4; q.tension_stiffness = q.compression_stiffness = 12; q.shear_stiffness = 3; q.bending_stiffness = 1.4; q.tension_damping = q.compression_damping = 12; q.shear_damping = 8; q.bending_damping = 1.5; q.vertex_group_mass = 'jepit'; q.pin_stiffness = 1; c.collision_settings.collision_quality = 4; c.collision_settings.distance_min = .0025; c.collision_settings.friction = 2; c.collision_settings.impulse_clamp = .02; c.collision_settings.use_self_collision = False
      s = bpy.context.scene; c.point_cache.frame_start = 1; c.point_cache.frame_end = langkah + 1
      for f in range(1, langkah + 1): s.frame_set(f)
    else:
      s = bpy.context.scene; q = o.modifiers.new('halus', 'SMOOTH'); q.factor = .5; q.iterations = 2; q.vertex_group = 'jepit'; q.invert_vertex_group = True; bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); s.frame_set(1); me.materials.clear(); me.materials.append(m); bpy.data.objects.remove(o)
    for x in tab: bpy.data.objects.remove(x)
    me.shade_smooth(); o = A.objek('kerudung', me); t = o.modifiers.new('t', 'SOLIDIFY'); t.thickness = .0022; t.offset = 1; q = o.modifiers.new('s', 'SUBSURF'); q.levels = q.render_levels = 1; K.ikat(o, r, b); H = [o]
    if gaya == 'bergo':                                             # pet kecil di dahi
        pp = []
        for i in range(17): a = math.radians(-58 + 116 * i / 16); h = bv.ray_cast(Vector((math.sin(a) * .25, mt[1] - .16 + (1 - math.cos(a)) * .22, atas - .004 - (1 - math.cos(a)) * .02)), Vector((-math.sin(a) * .9, .45 + math.cos(a) * .3, 0)).normalized()); h[0] and pp.append(h[0])
        if len(pp) > 8:
            bm = bmesh.new(); R1 = [bm.verts.new(p + Vector((0, 0, .010))) for p in pp]; R2 = [bm.verts.new(p + Vector((0, -.021 * math.sin(math.pi * i / (len(pp) - 1)) ** .6 - .002, .001))) for i, p in enumerate(pp)]
            for i in range(len(pp) - 1): bm.faces.new((R1[i], R1[i + 1], R2[i + 1], R2[i]))
            x = A.dari_bm(bm, 'pet', m, True); t = x.modifiers.new('t', 'SOLIDIFY'); t.thickness = .003; H.append(K.tempel(x, r, 'head'))
    if ciput:                                                       # dalaman tipis yang terlihat di garis dahi
        bm = bmesh.new(); R1, R2 = [], []
        for i in range(41):
            a = math.radians(-78 + 156 * i / 40); t = math.cos(a); z = bawah + (atas - bawah) * (.56 + .44 * max(0, t) ** .55); x = math.sin(a) * .0655 * (tk / .215)
            for L_, dz, sk in ((R1, .012, 1.03), (R2, -.0075, .955)):
                h = bv.ray_cast(Vector((x * sk, mt[1] - .2, z + dz * max(.15, t))), Vector((0, 1, 0))); L_.append(bm.verts.new(h[0] + h[1] * .0018) if h[0] else None)
        for i in range(40):
            if all((R1[i], R1[i + 1], R2[i + 1], R2[i])): bm.faces.new((R1[i], R1[i + 1], R2[i + 1], R2[i]))
        x = A.dari_bm(bm, 'ciput', A.bahan('ciput' + ciput, ciput, .8), True); H.append(K.tempel(x, r, 'head'))
    return H
