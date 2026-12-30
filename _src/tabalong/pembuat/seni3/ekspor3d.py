"""ekspor3d.py <folder keluar> <nama,...|kelompok> : model Blender -> jala ringan untuk mode 3D (posisi, normal, warna+AO, bahan).
Tiap model: <nama>.bin. Ringkasan ditulis ke daftar.json (ditambahkan bila sudah ada)."""
import sys, os, math, json, random, time
SENI = '/home/claude/tabalong/seni' if os.path.exists('/home/claude/tabalong/seni') else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'seni')
KE, MAU = sys.argv[1], sys.argv[2]; os.makedirs(KE, exist_ok=True); sys.path.insert(0, SENI); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.argv = ['x', '-', '/tmp/e3']
import bpy, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
NS = {'__name__': 'duniaseni', '__file__': SENI + '/duniaseni.py'}
exec(compile(open(SENI + '/duniaseni.py').read().split("if __name__ == '__main__':")[0], SENI + '/duniaseni.py', 'exec'), NS)
import re
for _f, _n in (('duniaseni.py', 'batang'), ('duniaseni5.py', 'gundukan')):                     # alat yang tertimpa nama benda di berkas berikutnya
    _s = re.search(r'^def ' + _n + r'\(\w.*?(?=^\S|\Z)', open(SENI + '/' + _f).read(), re.M | re.S).group(0); exec(compile(_s, _f, 'exec'), NS)
A, H, D, al = NS['A'], NS['H'], NS['D'], NS['al']; INFO = {}; HALUS = [False]
# ---------- bentuk dibuat lebih ringan ----------
_bahan, _kotak, _bubut, _pipa, _tulis, _kaca = A.bahan, A.kotak, A.bubut, A.pipa, A.tulis, A.kaca
def bahan(nama, warna='#888888', kasar=.6, logam=0, **k):
    m = _bahan(nama, warna, kasar, logam, **k); INFO.setdefault(m.name, dict(n=nama, w=warna, k=kasar, l=logam, ny=k.get('nyala', 0), gb=k.get('gambar'), al=k.get('alfa', 1), tm=k.get('tembus', 0), w2=k.get('warna2'), uv=k.get('uvskala'), lp=k.get('lapis', 0))); return m
def kaca(nama='kaca', warna='#dff2ef', *a, **k): m = _kaca(nama, warna, *a, **k); INFO.setdefault(m.name, dict(n='kaca', w=warna, k=.05, l=0, ny=0, gb=None, al=.3, tm=1, w2=None, uv=None, lp=0)); return m
def kotak(uk, letak=(0, 0, 0), m=None, serong=.006, seg=2, putar=(0, 0, 0), nama='kotak', dasar=False, induk=None):
    s2 = serong if HALUS[0] and serong >= .02 and min(uk) > .06 else 0; return _kotak(uk, letak, m, s2, 1 if s2 < .06 else 2, putar, nama, dasar, induk)
def ruas(r): return 5 if r < .03 else 6 if r < .06 else 8 if r < .13 else 12 if r < .35 else 16 if r < 1.2 else 24 if r < 4 else 36
def bubut(profil, seg=24, m=None, nama='bubut', tutup=True, **k): return _bubut(profil, min(seg, ruas(max(p[0] for p in profil))), m, nama, tutup, **k)
def pipa(titik, r, m=None, seg=8, nama='pipa', induk=None, siklik=False): o = _pipa(titik, r, m, seg, nama, induk, siklik); o.data.bevel_resolution = 0 if r < .05 else 1; o.data.use_fill_caps = r > .05; return o
def tulis(teks, tinggi, m, *a, **k): k['serong'] = 0; o = _tulis(teks, tinggi, m, *a, **k); o.data.resolution_u = 2; return o
A.bahan, A.kotak, A.bubut, A.pipa, A.tulis, A.kaca = bahan, kotak, bubut, pipa, tulis, kaca
def elips(uk, letak, m, putar=(0, 0, 0), seg=28):
    n, sg = (6, 8) if max(uk) < .12 else (8, 12) if max(uk) < .5 else (12, 18); o = _bubut([(math.sin(math.pi * i / n), -math.cos(math.pi * i / n)) for i in range(n + 1)], sg, m, letak=letak, putar=putar); o.scale = uk; return o
NS['elips'] = elips
RODA = {}
_roda = NS['roda']
def roda(x, y, r, l, *a, **k):
    q = (NS.get('roda_baru') or _roda)(x, y, r, l, *a, **k); i = len(RODA_) + 1
    for o in q: RODA[o.name] = i
    RODA_.append([round(x, 3), round(y, 3), round(r, 3), round(r, 3)]); return q
RODA_ = []; NS['roda'] = roda
_semak = H.semak
def semak(r, n, p, l, m, *a, **k): return _semak(r, max(14, int(n * .22)), p * 1.9, l * 1.9, m, *a, **k)
H.semak = semak
for f in ('rumah3d.py', 'benda3d.py'):
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), f)
    if os.path.exists(p): exec(compile(open(p).read(), p, 'exec'), NS)
# ---------- kelas bahan: lapisan tekstur, dan penanda warna yang boleh diganti ----------
LP = dict(polos=0, tembok=1, genteng=2, seng=3, papan=4, kayu=5, beton=6, paving=7, batu=8, bata=9, aspal=10, tanah=11, rumput=12, kaca=13, kain=14, logam=15)
def kelas(i):
    n = i['n']; aw = lambda *a: n.startswith(a); f = 0
    if aw('tbk', 'dgd'): return ('seng' if n == 'dgd' else 'tembok'), (1 if WARNAI[0] and n != 'dgd' and (i['w'] or '').lower() != '#ffffff' else 0)
    if aw('atp'): return ('genteng' if i['k'] < .6 else 'seng'), 2
    if aw('sirap', 'rumbia', 'atapr'): return 'papan', 0
    if aw('ppn'): return 'papan', 1
    if aw('kyu', 'kayu'): return 'kayu', 0
    if aw('btn', 'alas', 'teras', 'carport', 'semen'): return 'beton', 0
    if aw('batabata'): return 'bata', 0
    if n.startswith('bata#'): return 'bata', 0
    if aw('ubin'): return 'polos', 0
    if aw('paving'): return 'paving', 0
    if aw('batu', 'bongkah'): return 'batu', 0
    if aw('jdl', 'kaca'): return 'kaca', 4
    if aw('rolling'): return 'logam', 0
    if aw('tnd', 'bdr', 'kain', 'terpal', 'krgb'): return 'kain', 0
    if aw('cat-'): return 'polos', 8
    return 'polos', 0
WARNAI = [False]
def srgb8(h): h = (h or '#888888').lstrip('#'); return [int(h[i:i + 2], 16) for i in (0, 2, 4)]
LABEL = {}
def ringankan(target=2200):
    """tokoh (jala rapat dengan bahan bertekstur) disatukan, diringankan, lalu warnanya dipanggang ke titik"""
    dg = bpy.context.evaluated_depsgraph_get(); T = []
    for o in NS['isi_dunia']():
        if o.type != 'MESH' or o.hide_render: continue
        asing = any(sl.material and sl.material.name not in INFO for sl in o.material_slots); n = len(o.evaluated_get(dg).data.polygons)
        if asing or n > (900 if HALUS[0] else 5000): T.append((o, n))
    if not T: return
    # alis dari helai rambut tidak bisa diringankan: diganti dua pita tipis berwarna sama
    s_ = bpy.context.scene
    for o, n in [q for q in T if 'eyebrow' in q[0].name.lower()]:
        T.remove((o, n)); me = o.evaluated_get(dg).data; V = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); W = np.array(o.matrix_world); V = V @ W[:3, :3].T + W[:3, 3]; c = V.mean(0); u, _, vt = np.linalg.svd(V - c, full_matrices=False); sx, sy = vt[0], vt[1]; a = (V - c) @ sx; bw, up = (V - c) @ sy, vt[2]; P_, F_ = [], []
        for sg in (-1, 1):
            q = a * sg > .004
            if q.sum() < 20: continue
            e = np.linspace(a[q].min(), a[q].max(), 5); b0 = len(P_)
            for i in range(5):
                k = q & (np.abs(a - e[i]) < (e[1] - e[0]) * .6); k = k if k.sum() > 4 else q; lo, hi = np.percentile(bw[k], 12), np.percentile(bw[k], 88); m = (V[k].mean(0) - c) @ up; tg = c + sx * e[i] + up * m; f = np.array([0, 0, 0]); P_ += [tuple(tg + sy * lo), tuple(tg + sy * hi)]
                if i: F_.append((b0 + i * 2 - 2, b0 + i * 2, b0 + i * 2 + 1, b0 + i * 2 - 1))
        mm = o.material_slots[0].material if o.material_slots else None; w = (.05, .035, .028, 1)
        o.hide_render = True
        if P_:
            mq = bpy.data.meshes.new('alis'); mq.from_pydata(P_, [], F_ + [f[::-1] for f in F_]); mq.update(); mt = bahan('alis', '#241a15', .8); mq.materials.append(mt); s_.collection.objects.link(bpy.data.objects.new('alis', mq))
    if not T: return
    # tubuh yang tertutup baju tetap ikut; bagian kecil (gigi, lidah, bulu mata) dibuang
    T = [(o, n) for o, n in T if not any(q in o.name.lower() for q in ('teeth', 'tongue', 'eyelash', 'gigi'))]; tot = sum(n for _, n in T); hasil = []
    grup = {}
    for o, n in T: grup.setdefault(round(o.matrix_world.translation.x, 1) if len(T) < 0 else 0, []).append((o, n))
    from lapis import Lapis
    LP_ = Lapis([o for o, _ in T], dg); badan = lambda o: o.name.split('.')[0] == 'Human' and len(o.name) <= 9
    for o, n in T:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world); me = LP_.saring(o.name, me, badan(o)); q = bpy.data.objects.new('rgn', me); s_.collection.objects.link(q); jt = max(90, target * TOKOH[0] * (n / tot) ** .72 / sum((m / tot) ** .72 for _, m in T))
        sg_ = sum(len(p.vertices) - 2 for p in me.polygons); jt *= 1.5 if badan(o) else 1
        if sg_ > jt * 1.1:
            d = q.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, jt / sg_); d.use_collapse_triangulate = True; vg = LP_.pusat(q, me, badan(o))
            if vg: d.vertex_group = vg; d.vertex_group_factor = 1
            bpy.context.view_layer.update(); m2 = bpy.data.meshes.new_from_object(q.evaluated_get(bpy.context.evaluated_depsgraph_get())); q.modifiers.clear(); q.data = m2; LP_.tarik(o.name, m2)
        hasil.append(q)
    for o in [o for o, _ in T] + [o for o in NS['isi_dunia']() if o.type == 'MESH' and any(q in o.name.lower() for q in ('teeth', 'tongue', 'eyelash', 'gigi'))]:
        if o.name in bpy.data.objects: o.hide_render = True
    bpy.ops.object.select_all(action='DESELECT') if bpy.ops.object.select_all.poll() else None
    lama = (s_.cycles.samples, s_.render.bake.target); s_.cycles.samples = 4; s_.render.bake.target = 'VERTEX_COLORS'; s_.render.bake.use_pass_direct = s_.render.bake.use_pass_indirect = False; s_.render.bake.use_pass_color = True
    for q in hasil:
        ca = q.data.color_attributes.new('bk', 'FLOAT_COLOR', 'CORNER'); q.data.color_attributes.active_color = ca; q.data.color_attributes.render_color_index = q.data.color_attributes.find('bk')
        for o in bpy.context.selected_objects: o.select_set(False)
        q.select_set(True); bpy.context.view_layer.objects.active = q
        try: bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'}, target='VERTEX_COLORS')
        except Exception as e: print('panggang', q.name, repr(e)[:160])
    s_.cycles.samples, s_.render.bake.target = lama
TOKOH = [1]
def ambil():
    """semua segitiga di adegan: posisi, normal, warna, bahan, uv (untuk label)"""
    dg = bpy.context.evaluated_depsgraph_get(); P, N, C, M, U, B = [], [], [], [], [], []; bg = 0
    for o in NS['isi_dunia']():
        if o.hide_render: continue
        e = o.evaluated_get(dg); me = e.to_mesh()
        if not me or not len(me.polygons): e.to_mesh_clear(); continue
        me.calc_loop_triangles(); nl, nt, nv = len(me.loops), len(me.loop_triangles), len(me.vertices); v = np.empty(nv * 3, 'f4'); me.vertices.foreach_get('co', v); lv = np.empty(nl, 'i4'); me.loops.foreach_get('vertex_index', lv); tl = np.empty(nt * 3, 'i4'); me.loop_triangles.foreach_get('loops', tl); tm = np.empty(nt, 'i4'); me.loop_triangles.foreach_get('material_index', tm); cn = np.empty(nl * 3, 'f4'); me.corner_normals.foreach_get('vector', cn)
        W = np.array(o.matrix_world); R3 = W[:3, :3]; p = v.reshape(-1, 3) @ R3.T + W[:3, 3]; Ni = np.linalg.inv(R3).T; n = cn.reshape(-1, 3) @ Ni.T; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; uv = np.zeros((nl, 2), 'f4')
        if me.uv_layers.active: q = np.empty(nl * 2, 'f4'); me.uv_layers.active.uv.foreach_get('vector', q); uv = q.reshape(-1, 2)
        t = tl.reshape(-1, 3)
        if np.linalg.det(R3) < 0: t = t[:, ::-1]
        bk = me.color_attributes.get('bk'); cb = None
        if bk is not None: cb = np.empty(nl * 4, 'f4'); bk.data.foreach_get('color', cb); cb = cb.reshape(-1, 4)[:, :3]; cb = np.clip(np.where(cb <= .0031308, cb * 12.92, 1.055 * np.maximum(cb, 1e-6) ** (1 / 2.4) - .055), 0, 1) * 255
        sl = [s.material for s in o.material_slots] or [None]; pj = p[lv]; uk = float(np.linalg.norm(p.max(0) - p.min(0)))
        for j in range(len(sl)):
            q = t[tm == j] if len(sl) > 1 else t
            if not len(q): continue
            i = INFO.get(sl[j].name if sl[j] else '', None) or dict(n='polos', w='#999999', k=.7, l=0, ny=0, gb=None, al=1, tm=0, w2=None, uv=None, lp=0); lp, fl = kelas(i); lb = -1
            if i['gb']: lb = LABEL.setdefault(i['gb'], len(LABEL))
            k = q.reshape(-1); P.append(pj[k]); N.append(n[k]); w = srgb8(i['w'] if not i['gb'] else '#ffffff'); C.append(np.tile(np.array(w, 'f4'), (len(k), 1)) if cb is None else cb[k]); g = 0 if i['ny'] <= 0 else min(255, 128 + int(min(i['ny'], 5) / 5 * 127)); M.append(np.tile(np.array([LP[lp], int(max(.04, min(1, i['k'])) * 255), int(i['l'] * 100) if not g else g, fl + 16 * min(15, RODA.get(o.name, 0))], 'f4'), (len(k), 1))); U.append(np.concatenate([uv[k], np.full((len(k), 1), lb, 'f4')], 1)); B.append(np.full(len(k) // 3, uk, 'f4'))
        e.to_mesh_clear()
    return [np.concatenate(x) for x in (P, N, C, M, U, B)]
def belah(X, mk):
    """belah segitiga yang sisinya lebih panjang dari mk supaya AO dan cahaya halus; tanpa retak karena keputusan dibuat per sisi"""
    P, N, C, M, U, B = X
    for _ in range(6):
        T = P.reshape(-1, 3, 3); L = np.stack([np.linalg.norm(T[:, (i + 1) % 3] - T[:, i], axis=1) for i in range(3)], 1) > mk; k = L.sum(1)
        if not k.any(): break
        F = np.concatenate([P, N, C, M, U], 1).reshape(-1, 3, P.shape[1] + N.shape[1] + C.shape[1] + M.shape[1] + U.shape[1]); O, OB = [F[k == 0]], [B[k == 0]]; md = lambda a, b: (a + b) / 2
        for r in range(3):                                         # putar supaya pola seragam
            G = np.roll(F, -r, 1); g = np.roll(L, -r, 1)
            s = (k == 1) & g[:, 0]; a, b, c = G[s, 0], G[s, 1], G[s, 2]; m = md(a, b); O += [np.stack([a, m, c], 1), np.stack([m, b, c], 1)]; OB += [B[s]] * 2
            s = (k == 2) & g[:, 0] & g[:, 1]; a, b, c = G[s, 0], G[s, 1], G[s, 2]; m, n = md(a, b), md(b, c); O += [np.stack([m, b, n], 1), np.stack([a, m, n], 1), np.stack([a, n, c], 1)]; OB += [B[s]] * 3
        s = k == 3; a, b, c = F[s, 0], F[s, 1], F[s, 2]; m, n, q = md(a, b), md(b, c), md(c, a); O += [np.stack([a, m, q], 1), np.stack([m, b, n], 1), np.stack([q, n, c], 1), np.stack([m, n, q], 1)]; OB += [B[s]] * 4
        F = np.concatenate(O).reshape(-1, F.shape[2]); B = np.concatenate(OB); i = np.cumsum([3, 3, 3, 4]); P, N, C, M, U = F[:, :3], F[:, 3:6], F[:, 6:9], F[:, 9:13], F[:, 13:]
    N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9); return P, N, C, M, U, B
SF = [];  _g = (1 + 5 ** .5) / 2
for i in range(36): z = math.sqrt(1 - (i + .5) / 36); r = math.sqrt(1 - z * z); a = 2 * math.pi * i / _g; SF.append((r * math.cos(a), r * math.sin(a), z))
def ao(P, N, D_, tanah=True, dua=None):
    T = P.reshape(-1, 3, 3); V = [tuple(p) for p in P]; F = [(3 * i, 3 * i + 1, 3 * i + 2) for i in range(len(T))]
    if tanah: b = 60; n = len(V); V += [(-b, -b, -.01), (b, -b, -.01), (b, b, -.01), (-b, b, -.01)]; F += [(n, n + 1, n + 2), (n, n + 2, n + 3)]
    t = BVHTree.FromPolygons(V, F); K, inv = np.unique(np.round(np.concatenate([P * 200, N * 12], 1)).astype('i4'), axis=0, return_inverse=True); inv = inv.reshape(-1); pt = np.zeros(len(K), 'i4'); pt[inv] = np.arange(len(P)); H_ = np.zeros(len(K), 'f4')
    for j, i in enumerate(pt):
        n = Vector(N[i]); u = n.orthogonal().normalized(); w = n.cross(u); o = Vector(P[i]) + n * .012; s = 0
        for x, y, z in SF:
            h = t.ray_cast(o, u * x + w * y + n * z, D_)
            if h[0] is not None: s += 1 - (h[3] / D_) ** .8
        H_[j] = 1 - s / len(SF)
    return np.clip(H_, 0, 1)[inv]
def tulis_model(nama, jenis='bangunan'):
    kosongkan(); RODA.clear(); RODA_.clear(); LABEL.clear(); HALUS[0] = jenis == 'kendaraan'; WARNAI[0] = nama.startswith(('rm_', 'tk_ruko', 'barak', 'walet')); random.seed(5); A.R.seed(7); NS['G'].seed(3); t0 = time.time(); r_ = D[nama](); (r_['f'](0) if isinstance(r_, dict) and callable(r_.get('f')) else None); bpy.context.view_layer.update(); TOKOH[0] = max(1, sum(o.type == 'ARMATURE' for o in bpy.data.objects)); ringankan(); X = ambil(); n0 = len(X[0]) // 3
    if jenis == 'bangunan': X = belah(X, 3.2)
    P, N, C, M, U, B = X; a = ao(P, N, {'bangunan': 2.6, 'kendaraan': .7}.get(jenis, 1.2)); a = .28 + .72 * a ** .9
    # potongan besar dulu: LOD jauh cukup memakai awal daftar
    bs = float(np.linalg.norm(P.max(0) - P.min(0))); ur = np.argsort(-(B > bs * .16).astype('i4'), kind='stable'); LB_ = U[::3, 2]; ur = ur[np.argsort((LB_[ur] >= 0).astype('i4'), kind='stable')]; nl = int((LB_ >= 0).sum()); nj = int(((B > bs * .16) & (LB_ < 0)).sum())
    ix = (ur[:, None] * 3 + np.arange(3)).reshape(-1); P, N, C, M, U, a = P[ix], N[ix], C[ix], M[ix], U[ix], a[ix]
    q = np.concatenate([np.round(P * 1000), np.round(N * 100), C, M, np.round(a[:, None] * 255), np.round(U * 4096)], 1).astype('i4'); K, i0, inv = np.unique(q, axis=0, return_index=True, return_inverse=True); inv = inv.reshape(-1); o = np.argsort(i0); rk = np.empty(len(o), 'i4'); rk[o] = np.arange(len(o)); id_ = rk[inv]; s = i0[o]; nv = len(s)
    b0, b1 = P.min(0), P.max(0); d = np.maximum(b1 - b0, 1e-4); ps = np.zeros((nv, 4), 'u2'); ps[:, :3] = np.round((P[s] - b0) / d * 65535); nm = np.zeros((nv, 4), 'i1'); nm[:, :3] = np.round(N[s] * 127); wn = np.concatenate([C[s], a[s, None] * 255], 1).round().astype('u1'); bh = M[s].astype('u1'); uv = U[s, :2].astype('f4')
    besar = nv > 65535; b = ps.tobytes() + nm.tobytes() + wn.tobytes() + bh.tobytes() + (uv.tobytes() if nl else b'') + id_.astype('u4' if besar else 'u2').tobytes(); open(f'{KE}/{nama}.bin', 'wb').write(b)
    I3 = dict(v=nv, t=len(P) // 3, j=nj, l=nl, u=1 if besar else 0, a=[round(float(x), 4) for x in b0], d=[round(float(x), 4) for x in d], lb=sorted({k: v for k, v in LABEL.items() if v in set(U[:, 2].astype('i4'))}.items(), key=lambda x: x[1]) if nl else None, li=[int(x) for x in U[(len(P) // 3 - nl) * 3::3, 2]] if nl else None)
    if RODA_: I3['rd'] = [list(r) for r in RODA_]
    json.dump(I3, open(f'{KE}/{nama}.json', 'w'), separators=(',', ':'))
    print(f'{nama:18s} asal {n0:6d} segitiga -> {len(P) // 3:6d}, jauh {nj:5d}, titik {nv:6d}, {len(b) >> 10:4d} KB, {time.time() - t0:.1f} dtk', flush=True)
def kosongkan():
    for o in [o for o in bpy.data.objects if o != al]: bpy.data.objects.remove(o)
    for d in (bpy.data.meshes, bpy.data.curves, bpy.data.armatures):
        for x in [x for x in d if not x.users]: d.remove(x)
if __name__ == '__main__':
    nm = MAU.split(','); jn = 'bangunan'
    for n in nm:
        if n.startswith('='): jn = n[1:]; continue
        try: tulis_model(n, jn)
        except Exception as e: import traceback; print('GAGAL', n, repr(e)); traceback.print_exc(limit=3)
