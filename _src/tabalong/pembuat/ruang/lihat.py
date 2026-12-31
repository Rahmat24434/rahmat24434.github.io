"""bl/bin/python lihat.py <ruang> <keluar.png> [lebar] [spp]: gambar cepat dari sudut pandang permainan"""
import sys, os, math, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, bl3 as B, perabot as P, ruang
t = time.time(); n = sys.argv[1]; s = B.mulai('#ffffff', 0, tampil='#20232c'); P.reset(); i = ruang.RUANG[n]() or {}; w, d, h = P.BAG['uk']
if i.get('waktu'): ruang.waktu(sys.argv[5] if len(sys.argv) > 5 else i['waktu'][0], [o for o in bpy.data.objects if o.type == 'LIGHT'], s)
for o in bpy.data.objects:
    if o.name.startswith('langit'): o.visible_camera = False
# dinding depan tidak tampak dari kamera
import numpy as np
for o in list(bpy.data.objects):
    if o.type == 'MESH' and o.name.startswith('dinding'):
        c = np.mean([list(v.co) for v in o.data.vertices], 0)
        if abs(c[1] + d / 2) < .01: o.visible_camera = False
W = int(sys.argv[3]) if len(sys.argv) > 3 else 1100; q = max(w * .95, d * 1.55); B.kamera((0, -d / 2 - q * .55, q * .85), (0, -.35, .3), 46); s.render.film_transparent = False; tr = sum(len(o.data.polygons) for o in bpy.data.objects if o.type == 'MESH'); print('susun', round(time.time() - t, 1), 'objek', len(bpy.data.objects), 'muka', tr, 'halang', len(P.HAL), 'titik', len(P.TTK)); B.render(os.path.abspath(sys.argv[2]), W, int(W * .6), int(sys.argv[4]) if len(sys.argv) > 4 else 24, pantul=4); print('jadi', round(time.time() - t, 1))
