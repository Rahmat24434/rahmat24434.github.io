"""orang.py <nama> <folder> [daftar bingkai]: tokoh di dunia keliling (elevasi 48): diam 8 arah, jalan 8x6, sapa, kerja pemain; potret beberapa raut. Arah 0 = timur, berlawanan jarum jam, 45 derajat."""
import sys, math, os, json, random, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import alat as A, lintasan as LT
s = A.bersih(); import tokoh as K, pemeran as P
from mathutils import Vector
n, ke = sys.argv[1], sys.argv[2]; pilih = sys.argv[3].split(',') if len(sys.argv) > 3 else None
b, r, o, kk = P.buat(n); os.makedirs(ke, exist_ok=True); pdk = n in P.PENDEK; ay = (15, 18, 28) if pdk else (22, 20, 42); PPM = 44; EL = math.radians(48)
s.render.film_transparent = True; s.cycles.samples = int(os.environ.get('SAMPEL', '40')); al = A.lantai(-6, -6, 6, 6, 0, A.bahan('l', '#8f9a68', .95)); al.is_shadow_catcher = True
A.langit('#c6defa', 1.0); A.matahari(4.9, (.4, .34, -1), '#ffeccb', 5); s.view_settings.exposure = .55; isi = A.lampu((-3, -6, 4), 160, '#fff1dd', 2.5, 'AREA', (3, 6, -3.2)); isi.hide_render = True; info = {}
W_, H_, UU = 2.6, 2.5, .72                                       # m di layar; UU = kaki ke tepi bawah


def kam(nama):
    for c in [x for x in bpy.data.objects if x.type == 'CAMERA']: bpy.data.objects.remove(c)
    w, h = round(W_ * PPM), round(H_ * PPM); A.kamera((.25, (H_ / 2 - UU) / math.sin(EL), 0), W_, 48, 0, 60, px=(w, h)); info[nama] = dict(w=w, h=h, x=.5 - .25 / W_, y=1 - UU / H_, ppm=PPM, t=2.2)


def ambil(nama, arah):
    r.location = (0, 0, 0); r.rotation_euler.z = math.radians(arah * 45 + 90); bpy.context.view_layer.update(); r.location.z = -K.alas(kk); bpy.context.view_layer.update(); kam(nama); LT.render(f'{ke}/{n}-{nama}', 2.2)


def alat_tangan(jenis, ke=0):
    """cangkul, gembor, joran mengikuti letak tangan"""
    h = lambda t: r.matrix_world @ r.pose.bones['hand_' + t].tail; a, c = h('l'), h('r'); ky, bs = A.bahan('gagang', '#8a5f38', .7), A.bahan('besialat', '#5c6166', .4, .7); d = (a - c).normalized() if (a - c).length > .05 else Vector((0, 0, 1)); f = Vector((math.cos(r.rotation_euler.z - math.pi / 2), math.sin(r.rotation_euler.z - math.pi / 2), 0))
    if jenis == 'cangkul': u = a + d * .75; return [A.pipa([tuple(c - d * .25), tuple(u)], .018, ky), A.kotak((.05, .2, .26), tuple(u + f * .1 - Vector((0, 0, .08))), bs, .008, putar=(0, -.5, r.rotation_euler.z - math.pi / 2))]
    if jenis == 'gembor': p = (a + c) / 2 + f * .12 - Vector((0, 0, .12)); m = A.bahan('gembor', '#2f8f7a', .3, lapis=.5); return [A.tabung(.13, .24, tuple(p - Vector((0, 0, .12))), m), A.pipa([tuple(p), tuple(p + f * .32 + Vector((0, 0, .1)))], .025, m), A.pipa([tuple(p + Vector((0, 0, .1))), tuple(p + Vector((0, 0, .24))), tuple(p - f * .12 + Vector((0, 0, .05)))], .014, m)]
    if jenis == 'sapu':
        sp = Vector((-f.y, f.x, 0)) * (.34 if ke else -.30); u = Vector((a.x + c.x, a.y + c.y, 0)) / 2 + f * .36 + sp; u.z = .13; g = random.Random(3); lidi = A.bahan('lidi', '#9a7a45', .9); q = [A.pipa([tuple(a + (a - u).normalized() * .22), tuple(u)], .013, ky)]
        for i in range(26): v = Vector((g.uniform(-1, 1), g.uniform(-1, 1), g.uniform(-.3, .3))) * .13; q.append(A.pipa([tuple(u + (a - u).normalized() * .10), tuple(u + v * .35 + (u - a).normalized() * .16), tuple(u + v + (u - a).normalized() * .30 - Vector((0, 0, .06)))], .0045, lidi, 4))
        return q
    if jenis == 'selang':
        sl, ku, me = A.bahan('selangapi', '#e9e2cf', .8, benjol=.2), A.bahan('kuningan', '#d2a63c', .25, .9), A.bahan('moncong', '#c4201c', .4); p = (a + c) / 2; m_ = f * .9 + Vector((0, 0, .22)); m_.normalize(); return [A.pipa([tuple(p - m_ * .12), tuple(p + m_ * .20)], .034, me), A.pipa([tuple(p + m_ * .20), tuple(p + m_ * .34)], .026, ku), A.pipa([tuple(p + m_ * .33), tuple(p + m_ * .38)], .034, ku), A.pipa([tuple(p - m_ * .10), tuple(p - f * .30 - Vector((0, 0, .10))), tuple(p - f * .52 - Vector((0, 0, .45))), tuple(Vector((p.x, p.y, 0)) - f * .72 + Vector((0, 0, .06))), tuple(Vector((p.x, p.y, 0)) - f * 1.35 + Vector((0, 0, .045)))], .036, sl, 8)]
    if jenis == 'pisau': return [A.pipa([tuple(c - f * .02), tuple(c + f * .11 + Vector((0, 0, .03)))], .013, ky), A.kotak((.16, .022, .012), tuple(c + f * .19 + Vector((0, 0, .055))), bs, .003, putar=(0, -.35, r.rotation_euler.z - math.pi / 2)), A.pipa([tuple(a), tuple(a + Vector((0, 0, -.05)))], .05, A.bahan('mangkuk', '#7a5230', .8))]
    if jenis == 'hp': return [A.kotak((.075, .010, .15), tuple(c + f * .055 + Vector((0, 0, .055))), A.bahan('hpbadan', '#1b1d22', .35), .004, putar=(-.5, 0, r.rotation_euler.z)), A.kotak((.064, .004, .132), tuple(c + f * .048 + Vector((0, 0, .062))), A.bahan('hplayar', '#9cc7ee', .2), 0, putar=(-.5, 0, r.rotation_euler.z))]
    if jenis == 'peluit': return []
    if jenis == 'joran': return [A.pipa([tuple(a - f * .2), tuple(a + f * 1.0 + Vector((0, 0, .75))), tuple(a + f * 1.75 + Vector((0, 0, 1.0)))], .012, ky)]


F = []; pemain = n.startswith('pemain')
for d in range(8):
    F.append((f'i{d}', d, None, lambda: K.berdiri(r, 1, kepala=(0, -4))))
    for i in range(6): F.append((f'w{d}{i}', d, None, lambda i=i: K.langkah(r, i / 6, *ay)))
    if pemain:
        F += [(f'c{d}0', d, 'cangkul', lambda: K.berdiri(r, 1, (6, 118), (6, 96), (0, 28), (0, 22), (0, -6))), (f'c{d}1', d, 'cangkul', lambda: (K.berdiri(r, 1, (4, 44), (4, 22), (-4, 14), (-4, 22), (0, 8)), K.putar(r, 'spine_01', K.X, 24))), (f's{d}', d, 'gembor', lambda: K.berdiri(r, 1, (8, 40), (8, 40), (-8, 34), (-8, 34), (0, 8))), (f'p{d}', d, 'joran', lambda: K.berdiri(r, 1, (6, 34), (6, 26), (-6, 52), (-6, 44), (0, 0)))]
        F.append((f'j{d}', d, None, lambda: (K.berdiri(r, 1, (6, 52), (6, 52), (0, 20), (0, 20), (0, 10)), K.kaki(r, 'l', 1, 78, 118, -20, 8), K.kaki(r, 'r', -1, 40, 104, 30, 8), K.putar(r, 'spine_01', K.X, 22))))
for d in range(8): F.append((f'k{d}', d + .5, None, lambda: K.berdiri(r, 1, kepala=(0, -4))))
if pemain:
    for d in range(8):
        for i in range(6): F.append((f'x{d}{i}', d + .5, None, lambda i=i: K.langkah(r, i / 6, *ay)))
for d in (5, 6, 7): F.append((f't{d}', d, None, lambda: K.berdiri(r, 3, (9, 4), (70, 24), (4, 14), (30, 128), (0, -4))))
# ---------- gerak petugas dan kegiatan ----------
def bungkuk(x, s2=0): K.putar(r, 'spine_01', K.X, x); s2 and K.putar(r, 'spine_02', K.X, s2)
def sila():
    K.berdiri(r, 1, (10, 30), (10, 30), (-10, 42), (-10, 42), (0, 6)); K.kaki(r, 'l', 1, 82, 128, -30, 46); K.kaki(r, 'r', -1, 82, 128, -30, 46)
GERAK = {
    'henti': ('m', None, [lambda: K.berdiri(r, 1, (9, 3), (12, 172), (4, 12), (4, 4), (0, 0)), lambda: K.berdiri(r, 1, (84, 0), (84, 0), (88, 2), (88, 2), (0, 0))]),
    'hormat': ('s', None, [lambda: K.berdiri(r, 1, (6, 0), (74, 20), (2, 4), (-46, 92), (0, 0))]),
    'sapu': ('m', 'sapu', [lambda: (K.berdiri(r, 1, (10, 52), (18, 18), (-6, 40), (4, 26), (0, 10)), bungkuk(18), K.putar(r, 'spine_02', K.Z, 16)), lambda: (K.berdiri(r, 1, (10, 46), (4, 30), (-4, 44), (-22, 20), (0, 10)), bungkuk(18), K.putar(r, 'spine_02', K.Z, -18))]),
    'selang': ('p', 'selang', [lambda: (K.berdiri(r, 1, (4, 46), (8, 26), (-10, 34), (-8, 46), (0, 2)), K.kaki(r, 'l', 1, 26, 34, 0, 6), K.kaki(r, 'r', -1, -20, 10, 14, 8), bungkuk(8))]),
    'sadap': ('m', 'pisau', [lambda: (K.berdiri(r, 1, (10, 40), (12, 58), (-4, 40), (-10, 26), (0, 8)), bungkuk(12)), lambda: (K.berdiri(r, 1, (10, 40), (12, 44), (-4, 40), (-10, 20), (0, 12)), bungkuk(18))]),
    'cangkul': ('c', 'cangkul', [lambda: K.berdiri(r, 1, (6, 118), (6, 96), (0, 28), (0, 22), (0, -6)), lambda: (K.berdiri(r, 1, (4, 44), (4, 22), (-4, 14), (-4, 22), (0, 8)), bungkuk(24))]),
    'layan': ('m', None, [lambda: K.berdiri(r, 1, (10, 34), (10, 40), (-6, 46), (-6, 38), (0, 10)), lambda: K.berdiri(r, 1, (12, 44), (16, 30), (-8, 40), (2, 52), (0, 10))]),
    'panggil': ('m', None, [lambda: K.berdiri(r, 1, (9, 3), (20, 104), (4, 12), (8, 30), (0, 0)), lambda: K.berdiri(r, 1, (9, 3), (26, 62), (4, 12), (10, 74), (0, 0))]),
    'perbaiki': ('m', None, [lambda: K.berdiri(r, 1, (10, 120), (12, 104), (-4, 34), (-4, 40), (0, -14)), lambda: K.berdiri(r, 1, (10, 112), (12, 126), (-4, 40), (-4, 26), (0, -14))]),
    'sila': ('j', None, [sila]),
}
PUNYA = {'polantas': ['henti', 'hormat'], 'dishub': ['henti'], 'polisi': ['hormat'], 'polwan': ['hormat'], 'parkir': ['panggil'], 'damkar': ['selang'], 'relawan': ['selang'], 'bpbd': ['selang', 'hormat'], 'operator': ['layan'], 'kebersihan': ['sapu'], 'tni': ['cangkul', 'hormat'], 'satpol': ['hormat'], 'satpam': ['panggil', 'hormat'], 'listrik': ['perbaiki'], 'petani': ['sadap', 'cangkul'], 'utuh': ['cangkul'], 'acil': ['sapu', 'sila'], 'acil3': ['sila'], 'acil2': ['layan'], 'julak': ['sila'], 'jamaah': ['sila'], 'jamaah2': ['sila'], 'santri': ['sila'], 'mukena': ['sila'], 'mukena2': ['sila'],
         'pedagang': ['layan'], 'bakul': ['layan'], **{k: ['hormat'] for k in ('anak', 'anak2', 'siswasmp', 'siswismp', 'siswasma', 'siswisma', 'pramuka', 'pramukap', 'pns', 'pnsw')}}
for g_ in PUNYA.get(n, []):
    hr, alt_, L_ = GERAK[g_]
    for d in range(8): F += [(f'{hr}{d}{i if len(L_) > 1 else ""}', d, alt_, fn) for i, fn in enumerate(L_)]
if os.environ.get('TAMBAH'): F = [x for x in F if x[0][0] in ('m', 's', 'p', 'c', 'j')]
for nm, d, alt, f in F:
    if pilih and nm not in pilih: continue
    f(); r.location = (0, 0, 0); r.rotation_euler.z = math.radians(d * 45 + 90); bpy.context.view_layer.update(); r.location.z = -K.alas(kk); bpy.context.view_layer.update(); q = alat_tangan(alt, int(nm[2]) if len(nm) > 2 else 0) if alt else []; bpy.context.view_layer.update(); kam(nm); LT.render(f'{ke}/{n}-{nm}', 2.2)
    for x in q: bpy.data.objects.remove(x)
# potret dengan raut berbeda
ks = b.data.shape_keys.key_blocks if b.data.shape_keys else {}; U = '/home/claude/tabalong/luar/mpfb2/src/mpfb/data/targets/expression/units/asian/'
if False:
    for t in ('mouth-corner-depressor', 'eyebrows-left-down', 'eyebrows-right-down', 'mouth-open', 'eye-left-slit', 'eye-right-slit'):
        if os.path.exists(U + t + '.target.gz'): K.TS.load_target(b, U + t + '.target.gz', weight=0, name=t)
    ks = b.data.shape_keys.key_blocks; set_ = lambda **k: [setattr(ks[a.replace('_', '-')], 'value', v) for a, v in k.items() if a.replace('_', '-') in ks]
    for nm, R in {'p': {}, 'pb': dict(mouth_corner_puller=1.0, mouth_open=.05, eye_left_slit=.2, eye_right_slit=.2, eye_left_opened_up=0, eye_right_opened_up=0), 'pd': dict(mouth_corner_puller=.0, mouth_corner_depressor=.7, eyebrows_left_inner_up=1, eyebrows_right_inner_up=1), 'pk': dict(mouth_open=.24, mouth_corner_puller=.45, eyebrows_left_up=1, eyebrows_right_up=1, eye_left_opened_up=.9, eye_right_opened_up=.9)}.items():
        for k in ks: k.slider_max = max(k.slider_max, 1.5)
        lama = {k.name: k.value for k in ks}; set_(**R); K.berdiri(r, 1, kepala=(8, -2)); r.location = (0, 0, 0); r.rotation_euler.z = 0; bpy.context.view_layer.update(); r.location.z = -K.alas(kk); bpy.context.view_layer.update(); hd = r.matrix_world @ r.pose.bones['head'].tail; al.hide_render = True; isi.hide_render = False
        for c in [x for x in bpy.data.objects if x.type == 'CAMERA']: bpy.data.objects.remove(c)
        s.view_settings.exposure = .4; A.kamera((hd.x, hd.y, hd.z - .145), .60, 5, 14, px=(460, 520)); f_ = s.render.image_settings; f_.file_format = 'PNG'; f_.color_mode = 'RGBA'; s.render.filepath = f'{ke}/{n}-{nm}.png'; bpy.ops.render.render(write_still=True); al.hide_render = False; isi.hide_render = True; [setattr(ks[k], 'value', v) for k, v in lama.items() if k in ks]
json.dump(info, open(f'{ke}/{n}-dunia.json', 'w')); print('bingkai', n, len(info))
