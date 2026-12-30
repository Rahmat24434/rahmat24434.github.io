import sys, math, random, bpy
sys.path.insert(0, __file__.rsplit('/', 1)[0])
from mathutils import Vector, Matrix
import alat as A, tumbuh as T, barang as B
R = random.Random(21)
K, pi = A.kotak, math.pi


_M = {}


def bahan2():
    M = _M
    M['kayu'] = A.bahan('kayu', '#a86a3c', .55, ragam=.2, bercak=.6, skala=5, serat=(9, 9, .55), warna2='#6d3d1e', benjol=.25)
    M['kayu-rebah'] = A.bahan('kayu-rebah', '#a86a3c', .55, ragam=.2, bercak=.6, skala=5, serat=(.55, 9, 9), warna2='#6d3d1e', benjol=.25)
    M['balok'] = A.bahan('balok', '#7a4424', .55, ragam=.12, bercak=.5, skala=4, serat=(7, 7, .5), warna2='#4a2611', benjol=.2)
    M['balok-rebah'] = A.bahan('balok-rebah', '#7a4424', .55, ragam=.12, bercak=.5, skala=4, serat=(.5, 7, 7), warna2='#4a2611', benjol=.2)
    M['meja'] = A.bahan('meja', '#b5532a', .28, lapis=.5, bercak=.4, skala=4, serat=(.5, 7, 7), warna2='#7d3217')
    M['genteng'] = A.bahan('genteng', '#cf6238', .7, ragam=.26, bercak=.5, skala=3.4, warna2='#7c3418', benjol=.35, lapis=.05)
    M['keramik'] = A.bahan('keramik', gambar=A.SINI + '/tekstur/keramik.png', kasar=.22, uvskala=(1 / 1.6, 1 / 1.6), lapis=.3)
    M['paving'] = A.bahan('paving', gambar=A.SINI + '/tekstur/paving.png', kasar=.85, uvskala=(1 / 1.5, 1 / 1.5))
    M['aspal'] = A.bahan('aspal', gambar=A.SINI + '/tekstur/aspal.png', kasar=.9, uvskala=(.6, .6))
    M['gedek'] = A.bahan('gedek', gambar=A.SINI + '/tekstur/gedek.png', kasar=.7, uvskala=(1.2, 1.2))
    M['putih'] = A.bahan('cat-putih', '#efe9df', .6, bercak=.25, skala=9, warna2='#b9ae9c', ragam=.04, benjol=.15)
    M['hitam'] = A.bahan('cat-hitam', '#33322f', .6, bercak=.3, skala=9, warna2='#5a5750', benjol=.15)
    M['marka'] = A.bahan('marka', '#efe9da', .7, bercak=.4, skala=5, warna2='#a59f92')
    M['tanah'] = A.bahan('tanah', '#6b4a2c', .95, bercak=.6, skala=3, warna2='#4d7a2c', benjol=.8)
    M['rumput'] = A.bahan('rumput', '#6f9a3a', .95, bercak=.7, skala=2.4, warna2='#48702a', benjol=.8)
    M['merah'] = A.bahan('merah', '#c8202a', .25, lapis=.7); M['biru'] = A.bahan('biru', '#0f7fa8', .25, lapis=.7); M['tosca'] = A.bahan('tosca', '#0f8c84', .3, lapis=.6)
    M['logam'] = A.bahan('logam', '#c9ced2', .28, 1); M['gelap'] = A.bahan('gelap', '#2a2622', .6); M['semen'] = A.bahan('semen', '#b9b1a4', .9, bercak=.5, skala=3, warna2='#8f877a', benjol=.3)
    M['daun1'] = T.bahan_daun('daun1', '#3f8f2c', '#7cc043'); M['daun2'] = T.bahan_daun('daun2', '#2f7a34', '#4fa04a'); M['daun3'] = T.bahan_daun('daun3', '#6aa832', '#a9d455'); M['croton'] = T.bahan_daun('croton', '#c8341e', '#f0b72c'); M['pandan'] = T.bahan_daun('pandan', '#4c9b3a', '#93cc5a')
    M['batang'] = A.bahan('batang', '#7a5a3c', .9, bercak=.6, skala=6, warna2='#4f3a26', benjol=.6); M['pelepah'] = A.bahan('pelepah', '#8aa04a', .6, bercak=.6, skala=4, serat=(6, 6, .6), warna2='#5c5a2c')
    return M


def halaman(M, x0=-9, x1=9):
    A.lantai(x0, -9, x1, -2.27, 0, M['aspal'], 'jalan')
    A.lantai(x0, -2.62, x1, -2.52, .004, M['marka'])
    for i in range(-3, 4): A.lantai(i * 3 - .9, -5.9, i * 3 + .9, -5.78, .004, M['marka'])
    l = .62
    for i in range(int((x1 - x0) / l)): K((l - .012, .17, .2), (x0 + (i + .5) * l, -2.18, .03), M['putih'] if i % 2 else M['hitam'], .02, 2)
    A.lantai(x0, -2.1, x1, -.0, .115, M['paving'], 'trotoar')
    A.lantai(x0, 0, x1, 14, .1, M['rumput'], 'tanah')
    # rumput liar di sela kanstin dan trotoar
    V, F = T.helai(.11, .012, 2, .3); g = random.Random(4); Bg = []
    for i in range(170):
        x, y = g.uniform(x0, x1), g.choice([-2.08, -2.08, -.04]) + g.uniform(-.02, .02)
        if -3.4 < x < 3.4 and y > -1: continue
        for j in range(6): a = g.uniform(0, 6.3); Bg.append((V, F, Matrix.Translation((x + g.uniform(-.03, .03), y, .115)) @ T.arah((math.cos(a) * .5, math.sin(a) * .5, 1)) @ Matrix.Scale(g.uniform(.5, 1.1), 4), g.random()))
    T.rangkai(Bg, 'rumputliar', M['daun3'])


def bangunan(M, xk=-2.75, xn=2.75, yb=3.7, z=.2):
    lb = xn - xk
    K((lb + 1.1, .16, z), ((xk + xn) / 2 - .5, -.02, z / 2 + .02), M['semen'], .015)          # bibir lantai
    A.lantai(xk - 1, .05, xn, yb, z + .021, M['keramik'], 'lantai'); K((lb, yb, .02), ((xk + xn) / 2, yb / 2, z), M['semen'], 0)
    K((.14, yb, z), (xn + .05, yb / 2, z / 2 + .02), M['semen'], .015)
    # dinding belakang dan kiri: papan tegak
    A.papan(lb, .15, .03, 2.9, M['kayu'], ((xk + xn) / 2, yb, z)); A.papan(yb, .15, .03, 2.75, M['kayu'], (xk, yb / 2, z), pi / 2)
    # tiang
    for x, y in ((xk, .06), (xk, yb), (xn, yb), (xn, 2.25), (xk + .0, 2.25)): K((.12, .12, 2.75), (x, y, z), M['balok'], .012, dasar=True)
    # dinding depan kiri dengan papan nama
    A.papan(1.15, .14, .035, 2.45, M['kayu'], (xk - .62, .03, z)); K((.11, .11, 2.6), (xk - 1.2, .03, z), M['balok'], .012, dasar=True); K((1.36, .13, .1), (xk - .6, .02, z + 2.5), M['balok-rebah'], .01); K((1.3, .06, .1), (xk - .6, -.01, z + .05), M['balok-rebah'], .01)
    p = A.bidang(1.2, .9, (xk - .6, -.045, z + 1.92), A.bahan('papan', gambar=B.L + 'papan.png', kasar=.35, lapis=.3)); K((1.28, .035, .98), (xk - .6, -.022, z + 1.92), M['balok-rebah'], .01)
    # balok atap depan (di potongan), dengan gantungan
    yp = 2.25; K((lb + .5, .12, .14), ((xk + xn) / 2, yp, z + 2.47), M['balok-rebah'], .012); K((.1, yb - yp, .12), (xn, (yb + yp) / 2, z + 2.46), M['balok'], .012)
    # atap: sisi depan dari yp-.28, naik ke belakang
    a = 27; s = 2.6; o = A.genteng(lb + 1.3, s, a, M['genteng'], ((xk + xn) / 2, yp - .34, z + 2.5)); ca, sa = math.cos(math.radians(a)), math.sin(math.radians(a))
    K((lb + 1.3, .035, .17), ((xk + xn) / 2, yp - .33, z + 2.46), M['balok-rebah'], .008); A.bubungan(lb + 1.36, M['genteng'], ((xk + xn) / 2, yp - .34 + s * ca + .02, z + 2.5 + s * sa + .03))
    b = A.genteng(lb + 1.3, 2.2, a, M['genteng'], ((xk + xn) / 2, yp - .34 + 2 * s * ca, z + 2.5), pi)
    for x in (xk - .62, xn + .62): K((.04, s + .05, .2), (x, yp - .34 + s * ca / 2, z + 2.5 + s * sa / 2 - .02), M['balok'], .008, putar=(math.radians(a), 0, 0))
    for i in range(9): x = xk + (i + .5) * lb / 9; K((.05, 1.7, .07), (x, yp + .45, z + 2.62), M['balok'], .006, putar=(math.radians(a), 0, 0))
    return dict(xk=xk, xn=xn, yb=yb, z=z, yp=yp)


def susun(o, x0, x1, y, z, n, dy=.08, baris=2, putar=.12, goyang=.006):
    """deretkan salinan o di rak"""
    for j in range(baris):
        for i in range(n):
            if R.random() < .04 and j == baris - 1: continue
            A.kembar(o, (x0 + (i + .5) * (x1 - x0) / n + R.uniform(-goyang, goyang), y + j * dy, z), (0, 0, R.uniform(-putar, putar)))


def rak(M, G, x0, x1, y, z, tinggi=(.32, .74, 1.16, 1.58), d=.36):
    for x in (x0, (x0 + x1) / 2, x1): K((.05, d, 1.95), (x, y, z), M['balok'], .006, dasar=True)
    for t in tinggi: K((x1 - x0 + .06, d + .02, .035), ((x0 + x1) / 2, y, z + t), M['kayu-rebah'], .006); K((x1 - x0 + .06, .018, .06), ((x0 + x1) / 2, y - d / 2, z + t + .02), M['balok-rebah'], .004)


def isi():
    b = {}
    b['mi1'] = B.kemas('mi-goreng', .15, .11, .035); b['mi2'] = B.kemas('mi-kuah', .15, .11, .035); b['bis'] = B.kemas('biskuit', .19, .13, .05); b['ker'] = B.kemas('keripik', .17, .22, .075); b['gula'] = B.kemas('gula', .14, .17, .07); b['minyak'] = B.kemas('minyak', .13, .19, .06); b['kuc'] = B.kemas('kucing', .17, .24, .075); b['sab'] = B.kemas('sabun', .16, .21, .06); b['amp'] = B.kemas('amplang', .16, .21, .07); b['roti'] = B.kemas('roti', .2, .14, .07)
    b['kopi'] = B.dus('kopi', .09, .07, .15, '#4a2413'); b['susu'] = B.dus('susu', .075, .055, .13, '#ffffff'); b['madu'] = B.botol('madu', '#d98312', '#f2f2f2', .04, .17)
    b['air'] = B.botol('air', '#d5efff', '#1b78d6', .031, .23, .06, (.34, .56)); b['teh'] = B.botol('teh', '#8a3a10', '#e9b21a', .031, .23, .05, (.32, .58))
    for n, c, t in (('jeruk', '#ff8a14', '#ffffff'), ('hijau', '#46b94a', '#e8332b'), ('anggur', '#6d2a92', '#ffffff'), ('kola', '#3a1509', '#d9222a'), ('stroberi', '#f0446a', '#ffffff')): b[n] = B.botol('teh', c, t, .031, .23, .05, (.5, .5001))
    for o in b.values(): o.location = (0, -60, 0); 
    return b


def kulkas(M, b, x, y, z, w=.72, d=.74, t=1.95, warna='tosca', putar=pi / 2):
    """pintu kaca menghadap +x bila putar=90 derajat"""
    e = bpy.data.objects.new('kulkas', None); bpy.context.scene.collection.objects.link(e); e.location = (x, y, z); e.rotation_euler = (0, 0, putar); q = []; m = M[warna]
    def a(o): o.parent = e; q.append(o); return o
    a(K((w, .04, t), (0, d / 2, t / 2), m)); [a(K((.04, d, t), (s * w / 2, 0, t / 2), m, .012)) for s in (-1, 1)]; a(K((w + .04, d, .16), (0, 0, .08), m, .012)); a(K((w + .04, d, .3), (0, 0, t - .15), m, .014))
    dl = A.bahan('dalam', '#ffffff', .4); a(K((w - .06, .02, t - .5), (0, d / 2 - .04, .16 + (t - .46) / 2), dl, 0)); [a(K((.012, d - .08, t - .48), (s * (w / 2 - .03), 0, .16 + (t - .46) / 2), dl, 0)) for s in (-1, 1)]
    tb = A.bahan('tubelampu', '#f4fbff', .5, nyala=9); [a(K((.03, .03, t - .56), (s * (w / 2 - .055), -d / 2 + .1, .18 + (t - .5) / 2), tb, .005)) for s in (-1, 1)]
    a(A.bidang(w - .1, .2, (0, -d / 2 - .002, t - .15), A.bahan('kepala-kulkas', '#ffffff', .4, nyala=1.6))); s0 = A.tulis('DINGIN SEGAR', .1, A.bahan('hurufkulkas', '#0b6f69', .5), (0, -d / 2 - .006, t - .155), font=A.SINI + '/font/luckiest.ttf', tebal=.002); a(s0)
    urut = [['air', 'air', 'air', 'air', 'teh', 'teh', 'teh'], ['jeruk', 'jeruk', 'hijau', 'hijau', 'stroberi', 'stroberi', 'jeruk'], ['kola', 'kola', 'kola', 'anggur', 'anggur', 'hijau', 'hijau'], ['teh', 'teh', 'jeruk', 'jeruk', 'air', 'air', 'air'], ['susu'] * 7]
    for i, bar in enumerate(urut):
        zz = .19 + i * .29; a(K((w - .09, d - .16, .012), (0, .02, zz - .008), M['logam'], 0))
        for j, n in enumerate(bar):
            for k in range(2): A.kembar(b[n], ((j - 3) * .083, -.2 + k * .12, zz), (0, 0, R.uniform(-.3, .3)), .98, e)
    a(K((w - .02, .012, t - .47), (0, -d / 2 - .012, .16 + (t - .47) / 2), A.kaca('kacakulkas', '#e9fbff', .015, .1), 0)); fr = M['logam']
    for s in (-1, 1): a(K((.035, .03, t - .46), (s * (w / 2 - .012), -d / 2 - .014, .16 + (t - .47) / 2), fr, .004))
    for zz in (.175, t - .3): a(K((w, .03, .035), (0, -d / 2 - .014, zz), fr, .004))
    a(K((.022, .04, .42), (w / 2 - .06, -d / 2 - .05, 1.0), M['gelap'], .008)); l = A.lampu((0, -d / 2 + .16, t * .55), 5, '#eafaff', .3, induk=e); return e


def etalase(M, b, x0, x1, y0, y1, z, t=1.0):
    xm, ym, w, d = (x0 + x1) / 2, (y0 + y1) / 2, x1 - x0, y1 - y0; m = M['balok']; q = []
    q.append(K((w + .1, d + .1, .055), (xm, ym, z + t), M['meja'], .018, 3)); q.append(K((w, d, .12), (xm, ym, z + .06), M['meja'], .012))
    for x in (x0, x1):
        for y in (y0, y1): q.append(K((.05, .05, t - .1), (x + (.02 if x == x0 else -.02), y + (.02 if y == y0 else -.02), z + .1), M['meja'], .006, dasar=True))
    k = A.kaca('kacaetalase', '#eefaf6', .02, .14); q += [K((w - .08, .008, t - .16), (xm, y0 + .02, z + .12 + (t - .16) / 2), k, 0), K((.008, d - .08, t - .16), (x1 - .02, ym, z + .12 + (t - .16) / 2), k, 0), K((.008, d - .08, t - .16), (x0 + .02, ym, z + .12 + (t - .16) / 2), k, 0)]
    kt = A.kaca('kacarak', '#dff5ee', .03, .2); L = [.125, .42, .7]
    for zz in L[1:]: q.append(K((w - .08, d - .1, .01), (xm, ym, z + zz), kt, 0))
    isi_ = [[('ker', .19), ('sab', .18), ('kuc', .19), ('amp', .18), ('ker', .19)], [('mi1', .165), ('mi2', .165), ('bis', .2), ('mi1', .165), ('roti', .21)], [('kopi', .1), ('susu', .085), ('mi2', .165), ('bis', .2), ('madu', .09), ('kopi', .1)]]
    for zz, br in zip(L, isi_):
        x = x0 + .07; i = 0
        while x < x1 - .1:
            n, l = br[i // 3 % len(br)]; i += 1
            if x + l > x1 - .05: break
            for j in range(3):
                h = A.kembar(b[n], (x + l / 2, y0 + .11 + j * .14, z + zz + .006), (0, 0, R.uniform(-.06, .06))); q.append(h)
            x += l + .006
    return q
