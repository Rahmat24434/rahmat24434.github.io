"""kartu_kend.py: gambar kendaraan dan pelaminan ukuran kartu -> keluar/kend/*.webp"""
import sys, os, math
sys.argv = ['x', 'motor_k', '/tmp/kk']; os.makedirs('/tmp/kk', exist_ok=True)
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'duniaseni.py')).read().split("if __name__ == '__main__':")[0]
__file__ = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'duniaseni.py'); exec(src)
from PIL import Image
K = '/home/claude/tabalong/keluar/kend/'; os.makedirs(K, exist_ok=True)
def bersihkan():
    for o in [o for o in bpy.data.objects if o.type in ("MESH", "CURVE", "FONT", "ARMATURE", "EMPTY") and o != al]: bpy.data.objects.remove(o)
def jepret(nm, lebar, tinggi, w, h, el, az, pusat):
    kam_hapus(); A.kamera(pusat, lebar, el, az, px=(w, h)); al.hide_render = False; s.cycles.samples = 60; s.render.film_transparent = True; A.render(f'/tmp/kk/{nm}.png'); im = Image.open(f'/tmp/kk/{nm}.png').convert('RGBA'); return im
for nm, fn, lb in [('motor', 'motorb_k', 2.3), ('matic', 'motor_k', 2.3), ('trail', 'trail_k', 2.3), ('bekas', 'mobil_b', 4.9), ('keluarga', 'mobil_a', 5.2), ('pikap', 'pikap', 5.4)]:
    bersihkan(); r = D[fn](); r[0].rotation_euler.z = math.radians(-28); bpy.context.view_layer.update(); im = jepret(nm, lb, 0, 480, 330, 18, 0, (0, 0, .55 if lb < 3 else .8)); im.save(K + nm + '.webp', quality=86, method=6); print(nm)
bersihkan(); D['pelaminan'](); D['penjor']() if 0 else None; bpy.context.view_layer.update(); im = jepret('pesta', 7.6, 0, 1000, 560, 10, 0, (0, 0, 1.9)); b = Image.new('RGBA', im.size, (74, 44, 34, 255)); b.alpha_composite(im); b.convert('RGB').save(K + 'pesta.webp', quality=82, method=6); print('pesta')
