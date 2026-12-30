import sys, math, random, bpy, time
sys.path.insert(0, '/home/claude/tabalong/seni')
import alat as A, tumbuh as T, barang as B, warung as W
from mathutils import Vector
t0 = time.time(); s = A.bersih(); M = W.bahan2(); R = random.Random(9); pi = math.pi
W.halaman(M); G = W.bangunan(M); b = W.isi(); z = G['z'] + .02
# rak belakang
yb = G['yb'] - .22; W.rak(M, G, -1.75, 2.62, yb, z)
brs = [(.34, [('kuc', -1.7, -.9, 4), ('sab', -.9, 0, 5), ('minyak', .0, .75, 5), ('gula', .85, 1.7, 6), ('susu', 1.75, 2.55, 9)]), (.76, [('mi1', -1.7, -.6, 6), ('mi2', -.6, .4, 6), ('bis', .5, 1.5, 5), ('roti', 1.5, 2.55, 5)]), (1.18, [('kopi', -1.7, -.8, 8), ('madu', -.75, .1, 9), ('ker', .2, 1.4, 6), ('amp', 1.4, 2.55, 6)]), (.03, [('gula', -1.7, -.6, 7), ('kuc', -.5, .6, 6)])]
for h, br in brs:
    for n, x0, x1, k in br: W.susun(b[n], x0, x1, yb - .1, z + h + .018, k, .12)
W.kulkas(M, b, -2.36, 1.0, z)
W.etalase(M, b, -.35, 2.35, .12, .72, z)
# lantai kanan: galon dan gas
ga, me = B.galon(), B.melon(); ga.location = me.location = (0, -60, 0)
for i, (x, y) in enumerate(((2.3, 2.75), (2.3, 2.4), (1.98, 2.78), (2.32, 2.05))): A.kembar(ga, (x, y, z), (0, 0, i))
for i, (x, y) in enumerate(((1.62, 2.82), (1.62, 2.5), (1.3, 2.84), (1.95, 2.42), (1.3, 2.52))): A.kembar(me, (x, y, z), (0, 0, i))
kr = B.karung(); kr.location = (-1.35, 2.75, z); kr.rotation_euler = (0, 0, .2); A.kembar(kr, (-.9, 2.8, z), (0, 0, -.15)); A.kembar(kr, (-1.1, 2.5, z), (-.1, 0, .05))
# gantungan
yp = G['yp'] - .1; kp = B.kerupuk(); kp.location = (0, -60, 0)
for i in range(6): A.kembar(kp, (-1.5 + i * .27, yp, G['z'] + 2.03), (0, 0, i * 1.3))
for i, n in enumerate(('kopi', 'sabun', 'kopi', 'susu', 'kopi')): r = B.renceng(n, 6); r.location = (.45 + i * .12, yp, G['z'] + 2.4); r.rotation_euler = (0, 0, R.uniform(-.3, .3))
# di atas etalase
rt = B.rak_telur(); rt.location = (2.05, .42, z + 1.03); tp = B.toples(); tp.location = (1.62, .5, z + 1.03); tp2 = B.toples('#d94f6a', '#1f7fd1'); tp2.location = (1.44, .4, z + 1.03); tp3 = B.toples('#f0d9a0', '#2f9b4a'); tp3.location = (-.15, .5, z + 1.03)
# semak
s1 = T.semak(.6, 420, .3, .12, M['daun1'], benih=1); s1.location = (-5.2, .7, .1); s2 = T.semak(.5, 380, .24, .1, M['daun3'], benih=2); s2.location = (-6.2, .5, .1); s3 = T.semak(.55, 360, .34, .09, M['croton'], benih=3); s3.location = (-4.4, .45, .1)
for i, (x, y, o, k) in enumerate(((-7.2, .8, s1, 1.1), (-5.8, 1.7, s2, 1.4), (-4.7, 1.6, s1, 1.2), (3.7, .8, s1, .8), (4.4, .5, s3, .9), (5.0, 1.0, s2, 1.2), (4.2, 1.9, s1, 1.3), (5.6, 2.2, s1, 1.6), (3.6, 3.0, s2, 1.3), (6.4, .9, s3, 1.1))): A.kembar(o, (x, y, .1), (0, 0, i * 1.7), k)
p = T.pisang(2.1, M['daun3'], M['pelepah'], 3); p.location = (-4.6, 3.0, .1); p2 = T.pisang(1.6, M['daun1'], M['pelepah'], 5); p2.location = (-5.6, 3.6, .1); p3 = T.pisang(1.8, M['daun3'], M['pelepah'], 8); p3.location = (4.9, 4.2, .1)
A.langit('#a9cdf5', .75); A.matahari(4.2, (.55, .55, -1), '#ffe9c4', 4); A.lampu((-3.4, -.5, 2.95), 14, '#ffc983', .06)
A.lampu((.6, 1.6, 2.35), 26, '#ffdca6', .25)
print('objek', len(bpy.data.objects), round(time.time() - t0, 1), 'detik', flush=True)
q = float(sys.argv[1]) if len(sys.argv) > 1 else 1
# pusat layar: kanan=.75, atas=.95 -> cari titik di bidang z=0
th, e = math.radians(40), math.radians(30); r_, u_ = .85, .78
A.kamera((r_ * math.cos(th) - u_ / math.sin(e) * math.sin(th), r_ * math.sin(th) + u_ / math.sin(e) * math.cos(th), 0), 9.2, 30, 40, px=(int(1600 * q), int(900 * q)))
A.render('/tmp/w1.png', int(sys.argv[2]) if len(sys.argv) > 2 else 24)
