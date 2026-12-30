"""orang3d.py <folder> <nama>: tokoh jala ringan + letak titik untuk tiap sikap (gerak dari tekstur) untuk mode 3D.
Berkas: jala dasar (warna per titik, segitiga) + kerangka letak u16x3 dan arah 8 bit untuk tiap sikap."""
import sys, os, json, math, time
KE, NM = sys.argv[1], sys.argv[2]; os.makedirs(KE, exist_ok=True); SENI = '/home/claude/tabalong/seni'; sys.path.insert(0, SENI); t0 = time.time()
src = open(SENI + '/orang.py').read(); sys.argv = ['orang.py', NM, '/tmp/or3d']; NS = {'__name__': 'orang', '__file__': SENI + '/orang.py'}
exec(compile(src.split("for nm, d, alt, f in F:")[0], SENI + '/orang.py', 'exec'), NS)
import bpy, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
s, r, b, K, kk, al, A = NS['s'], NS['r'], NS['b'], NS['K'], NS['kk'], NS['al'], NS['A']; ay = NS['ay']; SG = int(os.environ.get('SG', '1700'))
def sikap(f): f(); r.location = (0, 0, 0); r.rotation_euler.z = 0; bpy.context.view_layer.update(); r.location.z = -K.alas(kk); bpy.context.view_layer.update()
def isi(): return [o for o in bpy.data.objects if o.type in ('MESH', 'CURVE') and o != al and not o.hide_render]
def buang(n): n = n.lower(); return any(q in n for q in ('teeth', 'tongue', 'eyelash', 'gigi', 'tahilalat', 'high-poly', 'low-poly')) and 'eye' not in n.replace('eyelash', '')
BK = [('i', None, lambda: K.berdiri(r, 1, kepala=(0, -4)))]; NW = 8
for i in range(NW): BK.append((f'w{i}', None, lambda i=i: K.langkah(r, i / NW, *ay)))
BK.append(('t', None, lambda: K.berdiri(r, 3, (9, 4), (70, 24), (4, 14), (30, 128), (0, -4))))
F = {x[0]: x for x in NS['F']}
for g in NS['PUNYA'].get(NM, []):
    hr, alt, L = NS['GERAK'][g]; [BK.append((f'{hr}{i if len(L) > 1 else ""}', (alt, i), fn)) for i, fn in enumerate(L)]
if NM.startswith('pemain'): BK += [(k, (F[q][2], 0) if F[q][2] else None, F[q][3]) for k, q in (('c0', 'c00'), ('c1', 'c01'), ('s', 's0'), ('p', 'p0'), ('j', 'j0'))]
NB = len(BK)                                                                       # sikap dasar; sisanya sikap tambahan (seni/sikap2.py) yang dikemas terpisah
import sikap2; S2 = sikap2.buat(K, r, ay)
for k in sikap2.PAKAI.get(NM, 'dn' if NM not in ('pengantin_l', 'pengantin_p') else ''): BK += [(f'{k}{i}', (alt, i) if alt else None, fn) for i, (alt, fn) in enumerate(S2[k])]
# ---------- jala ringan per bagian, warna dipanggang ----------
sikap(BK[0][2]); dg = bpy.context.evaluated_depsgraph_get(); T = []
for o in isi():
    if buang(o.name): continue
    n = len(o.evaluated_get(dg).data.polygons) if o.type == 'MESH' else 99
    if n: T.append((o, n))
ALIS = [q for q in T if 'eyebrow' in q[0].name.lower()]; T = [q for q in T if 'eyebrow' not in q[0].name.lower()]; bobot = lambda o, n: n ** .62 * (1.5 if any(q in o.name.lower() for q in ('hair', 'short', 'long', 'bob', 'pony', 'afro', 'braid')) else .55 if 'eye' in o.name.lower() else 1.0) * (1.7 if o == b else 1); tot = sum(bobot(o, n) for o, n in T); H = []
def titik(o):
    e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.to_mesh(); v = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', v); M = np.array(o.matrix_world); v = v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; me.calc_loop_triangles(); f = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('vertices', f); e.to_mesh_clear(); return v, f.reshape(-1, 3)
# permukaan yang tertutup lapisan lain (kulit di balik celana, kaus di balik rompi) dibuang atau ditarik ke dalam, supaya tidak menembus keluar setelah jala diringankan
ASLI = {}; TAMPAK = {}
from mathutils.kdtree import KDTree
for o, _ in T: V0, F0 = titik(o); ASLI[o] = (V0, F0, BVHTree.FromPolygons([tuple(x) for x in V0], [tuple(int(k) for k in x) for x in F0]))
def arah_(V, F_): e = np.cross(V[F_[:, 1]] - V[F_[:, 0]], V[F_[:, 2]] - V[F_[:, 0]]); return e / (np.linalg.norm(e, axis=1, keepdims=True) + 1e-9)
def tertutup(o, p, n):
    p, n = Vector(p), Vector(n)
    for x, (_, _, t) in ASLI.items():
        if x == o or 'eye' in x.name.lower(): continue
        h = t.ray_cast(p + n * .0008, n, .045)
        if h[0] is not None and h[1].dot(n) > .1: return True
        h = t.ray_cast(p - n * .004, n, .0052)                                       # lapisan yang nyaris menempel
        if h[0] is not None and h[1].dot(n) > .3 and len(ASLI[x][1]) < len(ASLI[o][1]) * 40: return True
    return False
def terlihat(o, me):
    """buang muka yang seluruhnya tertutup lapisan lain, supaya jatah segitiga dipakai bagian yang tampak"""
    import bmesh; bm = bmesh.new(); bm.from_mesh(me); bm.normal_update()
    bm.verts.ensure_lookup_table(); za = [v.co.z for v in bm.verts]; zk = max(za) - (max(za) - min(za)) * .15
    for v in bm.verts: v.tag = tertutup(o, v.co, v.normal)
    tp = [v.co.copy() for v in bm.verts if not v.tag]; kd = KDTree(max(1, len(tp))); [kd.insert(c_, i) for i, c_ in enumerate(tp)]; kd.balance(); TAMPAK[o] = kd if tp else None
    if tp:                                                                         # tepi yang berdekatan dengan bagian tampak disisakan supaya tidak ada celah di bawah topi atau garis rambut
        for v in bm.verts:
            if v.tag and kd.find(v.co)[2] < (.055 if o != b or v.co.z > zk else .03): v.tag = False
    bg = [f for f in bm.faces if all(v.tag for v in f.verts)]; n = len(bm.faces)
    if bg and len(bg) < n: bmesh.ops.delete(bm, geom=bg, context='FACES'); bm.to_mesh(me); me.update()
    if os.environ.get('RINCI'): print('   ', o.name[:34], 'muka', n, 'tampak', len(bm.faces))
    bm.free(); return me
def tanpa_renik(me):
    """buang bagian lepas yang sangat kecil (tali celana, kancing, jahitan): bentuknya menghabiskan jatah segitiga padahal nyaris tak terlihat"""
    import bmesh; bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); lihat = set(); P_ = []
    for f0 in bm.faces:
        if f0.index in lihat: continue
        tm, L = [f0], []; lihat.add(f0.index)
        while tm:
            f = tm.pop(); L.append(f)
            for v in f.verts:
                for g_ in v.link_faces:
                    if g_.index not in lihat: lihat.add(g_.index); tm.append(g_)
        P_.append((sum(f.calc_area() for f in L), L))
    tt = sum(a for a, _ in P_); bg = [f for a, L in P_ if a < tt * .03 and len(P_) > 1 for f in L]
    if bg and len(bg) < len(bm.faces): bmesh.ops.delete(bm, geom=bg, context='FACES'); bm.to_mesh(me); me.update()
    bm.free(); return me
for o, n in T:
    me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world); me = tanpa_renik(me); me = terlihat(o, me); q = bpy.data.objects.new('rgn', me); s.collection.objects.link(q); jt = max(36, SG * bobot(o, n) / tot); sg = sum(len(p.vertices) - 2 for p in me.polygons)
    if sg > jt * 1.1:
        d = q.modifiers.new('d', 'DECIMATE'); d.ratio = jt / sg; d.use_collapse_triangulate = True
        if o == b:
            z = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', z); z = z.reshape(-1, 3); tg = z[:, 2].max(); vg = q.vertex_groups.new(name='renggang'); kp = z[:, 2] > tg - (tg - z[:, 2].min()) * .145; mk = kp & (z[:, 1] < np.median(z[kp][:, 1]) + .01)
            for ix, wt in ((np.where(mk)[0], .02), (np.where(kp & ~mk)[0], .35), (np.where(~kp)[0], 1.)): vg.add([int(x) for x in ix], wt, 'REPLACE')
            d.vertex_group = 'renggang'; d.vertex_group_factor = float(os.environ.get('VGF', '1'))
        bpy.context.view_layer.update(); m2 = bpy.data.meshes.new_from_object(q.evaluated_get(bpy.context.evaluated_depsgraph_get())); q.modifiers.clear(); q.data = m2
    H.append((o, q))
lama = [(o, o.hide_render) for o, _ in H]
for o in isi():
    if o.name[:3] != 'rgn': o['_t'] = o.hide_render; o.hide_render = True
s.cycles.samples = 4; bk = s.render.bake; bk.target = 'VERTEX_COLORS'; bk.use_pass_direct = bk.use_pass_indirect = False; bk.use_pass_color = True
def panggang(q):
    ca = q.data.color_attributes.new('bk', 'FLOAT_COLOR', 'POINT'); q.data.color_attributes.active_color = ca; q.data.color_attributes.render_color_index = q.data.color_attributes.find('bk'); [x.select_set(False) for x in bpy.context.selected_objects]; q.select_set(True); bpy.context.view_layer.objects.active = q
    try: bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'}, target='VERTEX_COLORS')
    except Exception as e: print('panggang', q.name, repr(e)[:120])
    c = np.empty(len(q.data.vertices) * 4, 'f4'); q.data.color_attributes['bk'].data.foreach_get('color', c); return c.reshape(-1, 4)[:, :3]
def pecah(q, muka, n):
    import bmesh; bm = bmesh.new(); bm.from_mesh(q.data); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.faces.ensure_lookup_table(); ed = list({e for i in (muka if muka is not None else range(len(bm.faces))) for e in bm.faces[i].edges}); bmesh.ops.subdivide_edges(bm, edges=ed, cuts=n, use_grid_fill=True); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(q.data); q.data.update(); bm.free()
def tegas(o, q):
    if o == b or len(q.data.polygons) > 900 or any(x in o.name.lower() for x in ('eye', 'sandal', 'flip', 'shoe', 'boot', 'hair', 'short0', 'long0', 'bob', 'pony', 'afro', 'braid', 'low-poly')): return
    import bmesh; bm = bmesh.new(); bm.from_mesh(q.data); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(q.data); bm.free(); v = np.array([x.co[:] for x in q.data.vertices], 'f4'); fc = np.array([p.vertices[:] for p in q.data.polygons], 'i4'); t = BVHTree.FromPolygons([tuple(x) for x in v], [tuple(int(k) for k in x) for x in fc])
    z = q.copy(); z.data = q.data.copy(); s.collection.objects.link(z); pecah(z, None, 2); c = panggang(z); lo, hi = np.full((len(fc), 3), 9.), np.full((len(fc), 3), -9.)
    for i, x in enumerate(z.data.vertices): h = t.find_nearest(x.co); k = h[2]; lo[k] = np.minimum(lo[k], c[i]); hi[k] = np.maximum(hi[k], c[i])
    bpy.data.objects.remove(z); bd = (np.clip(hi, 0, 1) ** .45 - np.clip(lo, 0, 1) ** .45).max(1); mk = np.where(bd > .16)[0]
    if len(mk) and len(mk) < len(fc) * .5: pecah(q, [int(k) for k in mk], 3 if len(mk) < 60 else 2)
    elif len(mk): pecah(q, [int(k) for k in mk], 1)
    if os.environ.get('RINCI'): print('   ', o.name[:34], 'batas warna', len(mk), '/', len(fc), '->', len(q.data.polygons))
for o, q in H: tegas(o, q)
for o, q in H:
    ca = q.data.color_attributes.new('bk', 'FLOAT_COLOR', 'POINT'); q.data.color_attributes.active_color = ca; q.data.color_attributes.render_color_index = q.data.color_attributes.find('bk'); [x.select_set(False) for x in bpy.context.selected_objects]; q.select_set(True); bpy.context.view_layer.objects.active = q
    try: bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'}, target='VERTEX_COLORS')
    except Exception as e: print('panggang', q.name, repr(e)[:120])
P, C, I, PT = [], [], [], []; n0 = 0
for o, q in H:                                                                     # titik ringan -> segitiga asal + bobot, supaya ikut tiap sikap
    me = q.data; nv = len(me.vertices); v = np.empty(nv * 3, 'f4'); me.vertices.foreach_get('co', v); v = v.reshape(-1, 3); c = np.empty(nv * 4, 'f4'); me.color_attributes['bk'].data.foreach_get('color', c); c = c.reshape(-1, 4)[:, :3]; me.calc_loop_triangles(); f = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('vertices', f); V0, F0, t = ASLI[o]; k = np.zeros(nv, 'i4'); w = np.zeros((nv, 3), 'f4')
    for i in range(nv): h = t.find_nearest(Vector(v[i])); k[i] = h[2]; a, b_, d_ = (V0[j] for j in F0[h[2]]); p = np.array(h[0]); m = np.stack([a, b_, d_], 1); x, *_ = np.linalg.lstsq(np.vstack([m, np.ones(3) * .5]), np.append(p, .5), rcond=None); w[i] = x
    N0 = arah_(V0, F0[k]); pj = (V0[F0[k]] * w[..., None]).sum(1); tt = np.array([tertutup(o, pj[i], N0[i]) for i in range(nv)]); fr = f.reshape(-1, 3); sisa = fr[~tt[fr].all(1)]
    # tutup lubang kecil: segitiga yang tengahnya terlihat tetap dipakai
    bg = fr[tt[fr].all(1)]
    if len(bg): ct = pj[bg].mean(1); nn = np.cross(pj[bg[:, 1]] - pj[bg[:, 0]], pj[bg[:, 2]] - pj[bg[:, 0]]); nn /= np.linalg.norm(nn, axis=1, keepdims=True) + 1e-9; lihat = np.array([not tertutup(o, ct[i], nn[i]) for i in range(len(bg))]); sisa = np.concatenate([sisa, bg[lihat]])
    print('   ', o.name[:34], 'segitiga', len(fr), '->', len(sisa), 'tertutup', int(tt.sum()), '/', nv) if os.environ.get('RINCI') else None
    pk = np.unique(sisa); pt = np.full(nv, -1, 'i4'); pt[pk] = np.arange(len(pk)); w, k, c, v, tt = w[pk], k[pk], c[pk], v[pk], tt[pk]; kd = TAMPAK.get(o); ms = np.array([-(min(.012, max(0, (kd.find(Vector(v[i]))[2] - .005) * .7)) if kd else .012) if tt[i] else 0 for i in range(len(pk))], 'f4'); f = pt[sisa].reshape(-1); nv = len(pk)
    if not nv: continue
    P.append(v); C.append(c); I.append(f + n0); PT.append((o, F0[k], w, V0.shape[0], ms)); n0 += nv
P0 = np.concatenate(P); C = np.concatenate(C); I = np.concatenate(I)
# kulit perut yang mengintip di antara baju dan celana diwarnai seperti bajunya
_z0, _h, _n = P0[:, 2].min(), np.ptp(P0[:, 2]), 0; _baju = np.concatenate([np.full(len(p), 0 if o == b or any(x in o.name.lower() for x in ('eye', 'hair', 'short0', 'long0', 'bob', 'pony', 'afro', 'braid')) else 1) for p, (o, *_) in zip(P, PT)]) == 1
for p, (o, *_) in zip(P, PT):
    if o == b:
        zz = (p[:, 2] - _z0) / _h; m = np.where((zz > .43) & (zz < .80) & (np.abs(p[:, 0]) < .142))[0]
        for i in m:
            k = _baju & (P0[:, 2] >= p[i, 2] - .01) & (P0[:, 2] < _z0 + .84 * _h)
            if k.any(): j = np.where(k)[0]; C[_n + i] = C[j[np.argmin(((P0[j] - p[i]) ** 2).sum(1))]]
        print('perut', len(m)) if len(m) and os.environ.get('RINCI') else None
    _n += len(p)
# alis: empat titik per sisi menempel pada tubuh
AL = []
for o, n in ALIS:
    V, _ = titik(o); c = V.mean(0); _, _, vt = np.linalg.svd(V - c, full_matrices=False); a = (V - c) @ vt[0]; h = (V - c) @ vt[1]
    for sg in (-1, 1):
        q = a * sg > .004
        if q.sum() < 20: continue
        for e in np.linspace(a[q].min(), a[q].max(), 3): z = q & (np.abs(a - e) < np.ptp(a[q]) * .3); [AL.append((o, np.argsort((V - (V[z].mean(0) + vt[1] * np.percentile(h[z] - h[z].mean(), u))) ** 2 @ np.ones(3))[:6])) for u in (15, 85)]
b0 = n0
if AL: C = np.concatenate([C, np.tile(np.array([[.012, .008, .006]], 'f4'), (len(AL), 1))]); I = np.concatenate([I] + [np.array([k, k + 2, k + 3, k, k + 3, k + 1, k, k + 3, k + 2, k, k + 1, k + 3]) + b0 + g for g in range(0, len(AL), 6) for k in (0, 2)]); n0 += len(AL)
# alat di tangan: ikut hanya pada sikapnya
s_ = {}; R_ = []
def kerangka():
    Q = [];
    for o, F_, w, nv, ms in PT:
        V, _ = titik(o); assert len(V) == nv, (o.name, len(V), nv); Q.append((V[F_] * w[..., None]).sum(1) + arah_(V, F_) * ms[:, None])
    if AL:
        T_ = {}; Z = []
        for o, k in AL:
            if o not in T_: o.hide_render = False; T_[o] = titik(o)[0]
            Z.append(T_[o][k].mean(0))
        Q.append(np.array(Z, 'f4'))
    return np.concatenate(Q)
for o, _ in H: o.hide_render = False
for _, q in H: q.hide_render = True
G = []; TL = []
for nm, alt, f in BK:
    sikap(f); V = kerangka(); tl = None
    if alt and alt[0]:
        q = NS['alat_tangan'](*alt); bpy.context.view_layer.update(); tl = []
        for x in q:
            v, fc = titik(x)
            if len(fc) > 260: me = bpy.data.meshes.new_from_object(x.evaluated_get(bpy.context.evaluated_depsgraph_get())); z = bpy.data.objects.new('z', me); z.matrix_world = x.matrix_world; s.collection.objects.link(z); d = z.modifiers.new('d', 'DECIMATE'); d.ratio = 240 / len(fc); bpy.context.view_layer.update(); v, fc = titik(z); bpy.data.objects.remove(z)
            mt = x.material_slots[0].material if x.material_slots else None; w = list(mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value)[:3] if mt and mt.use_nodes and 'Principled BSDF' in mt.node_tree.nodes else [.3, .2, .1]; tl.append((v, fc, w))
        for x in q: bpy.data.objects.remove(x)
    G.append(V); TL.append(tl)
np_ = len(G[0]); al_ = {}
for i, tl in enumerate(TL):
    if not tl: continue
    k = BK[i][1][0]
    v = np.concatenate([x[0] for x in tl]); a, fs, ws = 0, [], []
    for x in tl: fs.append(x[1] + a); a += len(x[0]); ws.append(np.tile(np.array([x[2]], 'f4'), (len(x[0]), 1)))
    kk_ = (k, len(v))
    if kk_ not in al_: al_[kk_] = (n0, len(v)); I = np.concatenate([I, np.concatenate(fs).reshape(-1) + n0]); C = np.concatenate([C, np.concatenate(ws)]); n0 += len(v)
    TL[i] = (al_[kk_], v)
E = []
for i, V in enumerate(G):
    W = np.zeros((n0, 3), 'f4'); W[:np_] = V; W[np_:] = V[np.argmax(V[:, 2])] * [1, 1, 0] + [0, 0, .9]
    if TL[i]: (a, n), v = TL[i]; W[a:a + n] = v
    E.append(W)
E = np.stack(E); E[NB:, :, 2] = np.maximum(E[NB:, :, 2], .004)                      # sarung dan rok yang terjuntai saat duduk rebah di lantai, tidak tenggelam
E = E                                                                    # hadap: rotasi 0 = -y; di permainan arah 0 = +x
E = np.stack([-E[..., 1], E[..., 0], E[..., 2]], -1); F3 = I.reshape(-1, 3); nf = len(E); a = E.reshape(-1, 3).min(0); d = E.reshape(-1, 3).max(0) - a
def okt(n):
    n = n / (np.abs(n).sum(-1, keepdims=True) + 1e-9); x, y, z = n[..., 0], n[..., 1], n[..., 2]; m = z < 0; x2, y2 = (1 - np.abs(y)) * np.where(x >= 0, 1, -1), (1 - np.abs(x)) * np.where(y >= 0, 1, -1); x, y = np.where(m, x2, x), np.where(m, y2, y); return (np.round((x * .5 + .5) * 15) * 16 + np.round((y * .5 + .5) * 15)).astype('u2')
D = np.zeros((nf, n0, 4), 'u2'); AO = None
for i in range(nf):
    p = E[i]; e = np.cross(p[F3[:, 1]] - p[F3[:, 0]], p[F3[:, 2]] - p[F3[:, 0]]); n = np.zeros_like(p); [np.add.at(n, F3[:, k], e) for k in range(3)]
    q = np.round(p / .004).astype('i4'); _, inv = np.unique(q, axis=0, return_inverse=True); inv = inv.reshape(-1); m = np.zeros((inv.max() + 1, 3)); np.add.at(m, inv, n); n = m[inv]; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; D[i, :, :3] = np.round((p - a) / d * 65535); D[i, :, 3] = okt(n) * 257
    if i == 0:
        t = BVHTree.FromPolygons([tuple(x) for x in p], [tuple(int(k) for k in x) for x in F3]); AO = np.ones(n0); g = (1 + 5 ** .5) / 2
        for j in range(n0):
            N = Vector(n[j]); u = N.orthogonal().normalized(); w = N.cross(u); o_ = Vector(p[j]) + N * .008; z = 0
            for k in range(24): c_ = math.sqrt(1 - (k + .5) / 24); q_ = math.sqrt(1 - c_ * c_); h_ = 6.283 * k / g; y_ = t.ray_cast(o_, u * (q_ * math.cos(h_)) + w * (q_ * math.sin(h_)) + N * c_, .35); z += 0 if y_[0] is None else 1 - (y_[3] / .35) ** .8
            AO[j] = 1 - z / 24
C = np.clip(np.where(C <= .0031308, C * 12.92, 1.055 * np.maximum(C, 1e-6) ** (1 / 2.4) - .055), 0, 1); W4 = np.concatenate([C, (.35 + .65 * AO)[:, None]], 1); W4 = (W4 * 255).round().astype('u1'); open(f'{KE}/{NM}.bin', 'wb').write(W4.tobytes() + D.tobytes() + I.astype('u2').tobytes()); json.dump(dict(v=int(n0), t=int(len(F3)), nb=NB, f=[x[0] for x in BK], a=[round(float(x), 4) for x in a], d=[round(float(x), 4) for x in d]), open(f'{KE}/{NM}.json', 'w')); print(f'{NM:12s} titik {n0:5d} segitiga {len(F3):5d} sikap {nf:3d} {os.path.getsize(KE + "/" + NM + ".bin") >> 10:4d} KB {time.time() - t0:.0f} dtk', flush=True)
