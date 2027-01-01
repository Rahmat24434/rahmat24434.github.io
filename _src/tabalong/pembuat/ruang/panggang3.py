"""bl/bin/python panggang.py <ruang> <px atlas> <spp> [keluar]  -> <keluar>/<ruang>.{json,bin,webp,-k.webp}: jala dan cahaya yang sudah dipanggang."""
import sys, os, time, json, gzip, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, numpy as np, perabot as P, barangtoko, bl3 as B, ruang, rumahwarga
from PIL import Image
nama, px, spp = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); K = sys.argv[4] if len(sys.argv) > 4 else 'hasil'; os.makedirs(K, exist_ok=True); T0 = time.time(); lap = lambda *a: print(f'[{time.time() - T0:6.1f}]', nama, *a, flush=True)
s = B.mulai('#ffffff', .0); P.reset(); info = ruang.RUANG[nama]() or {}; lap('susun', len(bpy.data.objects))
dg = bpy.context.evaluated_depsgraph_get(); G = {}; KC = []; LY = []
for o in list(bpy.data.objects):
    if o.type not in ('MESH', 'CURVE', 'FONT'): continue
    e = o.evaluated_get(dg); me = bpy.data.meshes.new_from_object(e, preserve_all_data_layers=True, depsgraph=dg); me.transform(o.matrix_world); q = o.get('kaca')
    if q: v = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', v); me.calc_loop_triangles(); t = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('vertices', t); KC.append((int(q), v.reshape(-1, 3), t)); (bpy.data.objects.remove(o) if q == 2 else None); continue
    if o.get('layar'): v = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', v); v = v.reshape(-1, 3); c = o.matrix_world @ B.Vector((0, 0, 0)); n = (o.matrix_world.to_3x3() @ B.Vector((0, -1, 0))).normalized(); x = (o.matrix_world.to_3x3() @ B.Vector((1, 0, 0))).normalized(); LY.append({'c': [round(q, 4) for q in c], 'x': [round(q, 4) for q in x], 'n': [round(q, 4) for q in n], 'w': round(o.dimensions.x, 4), 'h': round(o.dimensions.z, 4), 'bg': o.get('bg')})
    for u in list(me.uv_layers):
        if u.name != 'gb': me.uv_layers.remove(u)
    if not me.uv_layers: me.uv_layers.new(name='gb')
    G.setdefault(o.get('bg') or '', []).append((me, o.name)); bpy.data.objects.remove(o)
O = {}
for g, L in G.items():
    obs = []
    for me, n in L: q = bpy.data.objects.new(n, me); s.collection.objects.link(q); obs.append(q)
    with bpy.context.temp_override(active_object=obs[0], selected_editable_objects=obs, selected_objects=obs, object=obs[0]): bpy.ops.object.join()
    O[g] = obs[0]
lap('gabung', {g: len(o.data.polygons) for g, o in O.items()})
W_, D_, T_ = P.BAG['uk']
def kelihatan(n, c):
    """sisi yang menempel di dinding atau menghadap lantai tidak pernah terlihat dari dalam"""
    luar = ((n[:, 0] > .9) & (c[:, 0] > W_ / 2 - .05)) | ((n[:, 0] < -.9) & (c[:, 0] < -W_ / 2 + .05)) | ((n[:, 1] > .9) & (c[:, 1] > D_ / 2 - .05)) | ((n[:, 1] < -.9) & (c[:, 1] < -D_ / 2 + .05)) | ((n[:, 2] > .9) & (c[:, 2] > T_ - .04)); return ~(luar | ((n[:, 2] < -.8) & (c[:, 2] < 1.05)))
bpy.ops.object.select_all(action='DESELECT')
for o in O.values():
    me = o.data; u = me.uv_layers.new(name='lm'); me.uv_layers.active = u; o.select_set(True); n = np.empty(len(me.polygons) * 3, 'f4'); me.polygons.foreach_get('normal', n); n = n.reshape(-1, 3); ps = np.empty(len(me.polygons) * 3, 'f4'); me.polygons.foreach_get('center', ps); tp = kelihatan(n, ps.reshape(-1, 3)); me.polygons.foreach_set('select', tp); z = np.zeros(len(me.loops) * 2, 'f4'); u.data.foreach_set('uv', z)  # sisi bawah dan belakang tidak pernah terlihat: tidak diberi tempat di peta
bpy.context.tool_settings.mesh_select_mode = (False, False, True)
bpy.context.view_layer.objects.active = O['']; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=6.0 / px, area_weight=0, correct_aspect=False, scale_to_bounds=False, margin_method='FRACTION'); lap('uv')
try: bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(rotate=True, margin_method='FRACTION', margin=7.0 / px, shape_method='AABB'); lap('kemas')
except Exception as e: lap('kemas gagal', e)
bpy.ops.object.mode_set(mode='OBJECT')
c = s.cycles; s.render.engine = 'CYCLES'; c.device = 'CPU'; c.use_adaptive_sampling = False; c.use_denoising = False; c.max_bounces = 6; c.diffuse_bounces = 5; c.glossy_bounces = 2; c.sample_clamp_indirect = 4; c.caustics_reflective = c.caustics_refractive = False; s.render.bake.margin = 7; s.render.bake.margin_type = 'EXTEND'; s.render.bake.use_clear = False
def gambar(n, k): i = bpy.data.images.new(n, k, k, alpha=True, float_buffer=True); i.generated_color = (0, 0, 0, 0); i.colorspace_settings.name = 'Non-Color'; return i
def pasang(i):
    for o in O.values():
        for ms in o.data.materials:
            t = ms.node_tree; n = t.nodes.get('BAKE') or t.nodes.new('ShaderNodeTexImage'); n.name = 'BAKE'; n.image = i; t.nodes.active = n; n.select = True
def bakar(obs, jenis, sp, **k):
    c.samples = sp; bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.bake(type=jenis, **k)
def larik(i): a = np.empty(i.size[0] * i.size[1] * 4, 'f4'); i.pixels.foreach_get(a); return a.reshape(i.size[1], i.size[0], 4)
semua = list(O.values()); ia = gambar('albedo', px); pasang(ia); bakar(semua, 'DIFFUSE', 4, pass_filter={'COLOR'}); alb = larik(ia); lap('warna'); ie = gambar('pancar', px // 2); pasang(ie); bakar(semua, 'EMIT', 2); emi = larik(ie); lap('pancar')
def tampak(o, v):
    for a in ('visible_diffuse', 'visible_glossy', 'visible_shadow', 'visible_transmission', 'visible_volume_scatter'): setattr(o, a, v)
lepas = [o for g, o in O.items() if g and g[0] != '_']; dasar = [o for g, o in O.items() if not g or g[0] == '_']
for o in lepas: tampak(o, False)
pl = 64; W, D, TG = P.BAG['uk']; pr = gambar('probe', pl); me = bpy.data.meshes.new('pr'); me.from_pydata([(-W / 2, -D / 2, 1.05), (W / 2, -D / 2, 1.05), (W / 2, D / 2, 1.05), (-W / 2, D / 2, 1.05)], [], [(0, 1, 2, 3)]); u = me.uv_layers.new(name='lm')
for i, q in enumerate(((0, 0), (1, 0), (1, 1), (0, 1))): u.data[i].uv = q
po = bpy.data.objects.new('pr', me); s.collection.objects.link(po); mp = B.bahan('#ffffff', kasar=1); me.materials.append(mp); tampak(po, False)
VAR = info.get('waktu', ['']); HSL = []; lampu = [o for o in bpy.data.objects if o.type == 'LIGHT']
for w in VAR:
    if w: ruang.waktu(w, lampu, s)
    il = gambar('cahaya' + w, px // 2); pasang(il); bakar(dasar, 'DIFFUSE', spp, pass_filter={'DIRECT', 'INDIRECT'}); lap('cahaya', w)
    if lepas:
        for o in lepas: tampak(o, True)
        for o in lepas: [tampak(q, q is o) for q in lepas]; bakar([o], 'DIFFUSE', max(16, spp // 2), pass_filter={'DIRECT', 'INDIRECT'})
        for o in lepas: tampak(o, False)
        lap('perabot', w)
    t = mp.node_tree; n = t.nodes.get('BAKE') or t.nodes.new('ShaderNodeTexImage'); n.name = 'BAKE'; n.image = pr; t.nodes.active = n; bakar([po], 'DIFFUSE', 128, pass_filter={'DIRECT', 'INDIRECT'}); HSL.append((w, larik(il), larik(pr).copy()))
from scipy import ndimage as nd
def halus(L):
    """bersihkan bintik cahaya dengan OpenImageDenoise khusus peta cahaya; tepi pulau dilebarkan dulu supaya tidak bocor"""
    m = L[..., 3] > .5; i, j = nd.distance_transform_edt(~m, return_distances=False, return_indices=True); C = np.ascontiguousarray(L[i, j, :3], 'f4'); import pyoidn as od; o = np.zeros_like(C); h, w = C.shape[:2]
    try:
        d = od.Device(); d.commit(); f = od.Filter(d, od.OIDN_FILTER_TYPE_RT_LIGHTMAP); f.set_image(od.OIDN_IMAGE_COLOR, C, od.OIDN_FORMAT_FLOAT3, w, h); f.set_image(od.OIDN_IMAGE_OUTPUT, o, od.OIDN_FORMAT_FLOAT3, w, h); f.commit(); f.execute(); lap('bersih', float(np.abs(o - C).mean())); return o if np.isfinite(o).all() and o.max() > 0 else C
    except Exception as e: lap('OIDN gagal', e); return C
def besar(a, k): return np.stack([nd.zoom(a[..., i], k, order=1, grid_mode=True, mode='nearest') for i in range(a.shape[-1])], -1)
def rupa(x, p):
    x = np.maximum(x * p, 0); a = .76; d = .15; mn = x.min(-1, keepdims=True); off = np.where(mn < .08, mn - 6.25 * mn * mn, .04); x = x - off; pk = x.max(-1, keepdims=True); np_ = 1 - (1 - a) ** 2 / (pk + 1 - a - a + 1e-9 + (a - (1 - (1 - a)))); q = 1 - a; np_ = 1 - q * q / (pk + q - a); y = x * np_ / np.maximum(pk, 1e-6); g = 1 - 1 / (d * (pk - np_) + 1); y = y * (1 - g) + np_ * g; x = np.where(pk < a, x, y); x = np.clip(x, 0, 1); return np.where(x <= .0031308, x * 12.92, 1.055 * x ** (1 / 2.4) - .055)
ad = alb[..., 3:4] > .5
for w, L, pb in HSL:
    lc = besar(halus(L), 2); al = alb[..., :3]; med = np.percentile((lc * al)[ad[..., 0]].mean(-1), 75); ex = float(np.clip(info.get('sasaran', {}).get(w, info.get('sasar', .5)) / med, .5, 3.0)); gbr = rupa(al * lc + besar(emi[..., :3], 2), ex); gbr = np.where(ad, gbr, 0)
    i_, j_ = nd.distance_transform_edt(~ad[..., 0], return_distances=False, return_indices=True); gbr = gbr[i_, j_]; im = Image.fromarray((np.flipud(gbr) * 255 + .5).astype('u1')); f = f'{K}/{nama}' + (f'-{w}' if w else ''); im.save(f + '.webp', quality=80, method=6); im.resize((px // 2, px // 2), Image.LANCZOS).save(f + '-k.webp', quality=80, method=6)
    q = np.clip(pb[..., :3] * ex, 0, 4); Image.fromarray((np.flipud(np.sqrt(q / 4)) * 255 + .5).astype('u1')).save(f + '-p.png'); lap('simpan', w or '-', 'median', round(float(med), 3), os.path.getsize(f + '.webp') // 1024, 'KB', os.path.getsize(f + '-k.webp') // 1024, 'KB')
# ---------- jala ----------
SKL = info.get('skala', 4000); V, U, I, BG, n0 = [], [], [], {}, 0
for g, o in O.items():
    me = o.data; me.calc_loop_triangles(); co = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); uv = np.empty(len(me.loops) * 2, 'f4'); me.uv_layers['lm'].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); lv = np.empty(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', lv); tl = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('loops', tl); tl = tl.reshape(-1, 3)
    n = np.empty(len(me.loop_triangles) * 3, 'f4'); me.loop_triangles.foreach_get('normal', n); n = n.reshape(-1, 3); tl = tl[kelihatan(n, co[lv[tl]].mean(1))]
    a = np.linalg.norm(np.cross(co[lv[tl[:, 1]]] - co[lv[tl[:, 0]]], co[lv[tl[:, 2]]] - co[lv[tl[:, 0]]]), axis=1); tl = tl[a > 1e-9]; ky = np.c_[np.round(co[lv[tl.ravel()]] * SKL), np.round(uv[tl.ravel()] * 65535)].astype('i4'); un, iv = np.unique(ky, axis=0, return_inverse=True); iv = iv.ravel().reshape(-1, 3)
    ur = np.full(len(un), -1); k = 0; baru = np.empty(iv.size, 'i4')
    for j, x in enumerate(iv.ravel()):
        if ur[x] < 0: ur[x] = k; k += 1
        baru[j] = ur[x]
    od = np.argsort(ur); un = un[od]; V.append(un[:, :3]); U.append(un[:, 3:5]); I.append(baru + n0); BG[g] = [sum(len(q) for q in I[:-1]), len(baru)]; n0 += len(un)
V, U, I = np.concatenate(V), np.concatenate(U), np.concatenate(I); lo = V.min(0); X = (V - lo).astype('u2'); d = np.diff(np.r_[0, I]).astype('i4'); z = ((d << 1) ^ (d >> 31)).astype('u4'); bl = lambda a: b''.join((a >> (8 * i) & 255).astype('u1').tobytes() for i in range(a.dtype.itemsize)); kol = lambda a: b''.join(bl((((q := np.diff(np.r_[0, a[:, i].astype('i4')])) << 1) ^ (q >> 31)).astype('u4') & 0x1ffff) for i in range(a.shape[1])); raw = kol(X) + kol(U.astype('u2')) + bl(z); open(f'{K}/{nama}.bin', 'wb').write(gzip.compress(raw, 9, mtime=0))
json.dump({'v': len(V), 'i': len(I), 'a': [round(float(q) / SKL, 5) for q in lo], 's': 1 / SKL, 'uk': P.BAG['uk'], 'bg': BG, 'kaca': [[q, np.round(v, 3).ravel().tolist(), t.tolist()] for q, v, t in KC], 'layar': LY, 'hal': [[round(q, 3) if isinstance(q, float) else q for q in h] for h in P.HAL], 'titik': [{a: (round(b, 3) if isinstance(b, float) else b) for a, b in t.items() if b is not None} for t in P.TTK], 'waktu': [w for w in VAR if w], **info.get('lain', {})}, open(f'{K}/{nama}.json', 'w'), separators=(',', ':')); lap('selesai', len(V), 'titik', len(I) // 3, 'segitiga', os.path.getsize(f'{K}/{nama}.bin') // 1024, 'KB')
