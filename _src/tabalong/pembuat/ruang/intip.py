"""bl/bin/python intip.py <ruang> <keluar.png> <x,y,z,kx,ky,kz> [lebar] [spp] [siang|malam]: gambar cepat dari dalam, setinggi mata"""
import sys, os, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bl3 as B, perabot as P, ruang, rumahwarga
t = time.time(); n = sys.argv[1]; s = B.mulai('#ffffff', 0, tampil='#20232c'); P.reset(); i = ruang.RUANG[n]() or {}
if i.get('waktu'): ruang.waktu(sys.argv[6] if len(sys.argv) > 6 else 'siang', [o for o in bpy.data.objects if o.type == 'LIGHT'], s)
W = int(sys.argv[4]) if len(sys.argv) > 4 else 900; s.render.film_transparent = False; print('susun', round(time.time() - t, 1), 'objek', len(bpy.data.objects), 'titik', [(q['id'], round(q['x'], 2), round(q['y'], 2)) for q in P.TTK][:40])
for j, K in enumerate(sys.argv[3].split(';')):
    v = list(map(float, K.split(','))); B.kamera(v[:3], v[3:6], 22); B.render(os.path.abspath(sys.argv[2]).replace('.png', f'{j}.png'), W, int(W * .6), int(sys.argv[5]) if len(sys.argv) > 5 else 16, pantul=5); print('jadi', j, round(time.time() - t, 1))
