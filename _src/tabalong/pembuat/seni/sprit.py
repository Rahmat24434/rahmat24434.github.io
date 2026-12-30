"""sprit.py <nama> <folder> [daftar bingkai]: semua bingkai satu tokoh (RGBA, bayangan ikut) + json letak kaki"""
import sys, math, os, json, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import alat as A
s = A.bersih()
import tokoh as K, pemeran as P
from mathutils import Vector
n, ke = sys.argv[1], sys.argv[2]; pilih = sys.argv[3].split(',') if len(sys.argv) > 3 else None
b, r, o, kk = P.buat(n); os.makedirs(ke, exist_ok=True); pdk = n in P.PENDEK; ay = (15, 18, 28) if pdk else (21, 20, 42)
PPM = 200                                                       # titik per meter di adegan warung
s.render.film_transparent = True; s.cycles.samples = 40
al = A.lantai(-6, -6, 6, 6, 0, A.bahan('l', '#b99a86', .9)); al.is_shadow_catcher = True
A.langit('#bfdcfa', 1.05); mt = A.matahari(4.7, (.4, .34, -1), '#ffeccb', 4); s.view_settings.exposure = .28
isi = A.lampu((-3, -6, 4), 160, '#fff1dd', 2.5, 'AREA', (3, 6, -3.2)); isi.hide_render = True
info = {}


def ambil(nama, sudut, kam, m=None):
    r.location = (0, 0, 0); r.rotation_euler.z = math.radians(sudut); bpy.context.view_layer.update(); r.location.z = -K.alas(kk); bpy.context.view_layer.update()
    for c in [x for x in bpy.data.objects if x.type == 'CAMERA']: bpy.data.objects.remove(c)
    if kam == 'warung':                                         # kotak: kanan -.72..1.5 m, atas -.55..1.8 m dari titik kaki
        w, h = 2.3, 2.3; TH, EL = math.radians(40), math.radians(30); rr, uu = .42, .62; A.kamera((rr * math.cos(TH) - uu / math.sin(EL) * math.sin(TH), rr * math.sin(TH) + uu / math.sin(EL) * math.cos(TH), 0), w, 30, 40, px=(int(w * PPM), int(h * PPM))); info[nama] = dict(w=int(w * PPM), h=int(h * PPM), x=(.5 - rr / w), y=(.5 + uu / h), ppm=PPM)
    elif kam == 'dunia':
        w, h, e = 1.9, 2.2, math.radians(48); uu = .55; A.kamera((0.25, uu / math.sin(e), 0), w, 48, 0, px=(int(w * 110), int(h * 110))); info[nama] = dict(w=int(w * 110), h=int(h * 110), x=.5 - .25 / w, y=.5 + uu / h, ppm=110)
    else:                                                       # potret dada ke atas
        hd = r.matrix_world @ r.pose.bones['head'].tail; al.hide_render = True; isi.hide_render = False; A.kamera((hd.x, hd.y, hd.z - .145), .60, 5, 14, px=(460, 520)); info[nama] = dict(w=460, h=520, x=.5, y=1, ppm=0)
    A.render(f'{ke}/{n}-{nama}.png'); al.hide_render = False; isi.hide_render = True


F = []
jual = n in ('pemain_l', 'pemain_p', 'nini', 'utuh')
if n not in ('pemain_l', 'pemain_p'):
    for i in range(8): F += [(f'ka{i}', 90, 'warung', lambda i=i: K.langkah(r, i / 8, *ay)), (f'ki{i}', -90, 'warung', lambda i=i: K.langkah(r, i / 8, *ay))]
    F += [('d0', 184, 'warung', lambda: K.berdiri(r, 1, kepala=(6, 0))), ('d1', 178, 'warung', lambda: K.berdiri(r, 2, (9, 3), (14, 52), (4, 12), (4, 38), (-4, 4))), ('d2', 176, 'warung', lambda: K.berdiri(r, 2, (12, 34), (12, 34), (-6, 48), (-6, 48), (0, 8))), ('a0', 112, 'warung', lambda: K.berdiri(r, 4, kepala=(22, 0))), ('a1', 128, 'warung', lambda: K.berdiri(r, 5, (10, 4), (12, 16), (4, 14), (-8, 70), (-14, 12)))]
if jual:
    F += [('j0', 4, 'warung', lambda: K.berdiri(r, 1, kepala=(-4, 4))), ('j1', -14, 'warung', lambda: K.berdiri(r, 2, (9, 6), (30, 58), (4, 14), (18, 24), (-18, 12))), ('j2', 18, 'warung', lambda: K.berdiri(r, 2, (30, 58), (9, 6), (18, 24), (4, 14), (18, 12))), ('j3', 0, 'warung', lambda: K.berdiri(r, 2, (10, 40), (10, 40), (-4, 44), (-4, 44), (0, 10))), ('j4', 6, 'warung', lambda: K.berdiri(r, 2, (9, 4), (24, 34), (4, 14), (-22, 112), (8, 6))), ('j5', 2, 'warung', lambda: K.berdiri(r, 3, (9, 4), (62, 20), (4, 14), (24, 118), (4, 0)))]
F += [('w0', -8, 'dunia', lambda: K.berdiri(r, 1, kepala=(4, -14))), ('w1', 6, 'dunia', lambda: K.berdiri(r, 3, (9, 4), (62, 20), (4, 14), (24, 118), (-4, -14))), ('p', 0, 'potret', lambda: K.berdiri(r, 1, kepala=(8, -2)))]
for nm, z, km, f in F:
    if pilih and nm not in pilih: continue
    f(); ambil(nm, z, km)
json.dump(info, open(f'{ke}/{n}.json', 'w'))
