"""Barang dagangan (model 3D kecil). Setiap fungsi mengembalikan satu objek induk dengan alas di z=0, menghadap -y."""
import bpy, math, random
from mathutils import Vector, Matrix
import alat as A
L = A.SINI + '/label/'
R = random.Random(5)


def lab(n, kasar=.32, lapis=.35, ragam=0): return A.bahan('lab-' + n, gambar=L + n + '.png', kasar=kasar, lapis=lapis, ragam=ragam)


def plastik(): return A.kaca('plastik-bening', '#f4fbff', .18, .25)


def kemas(n, l, t, tb, **k):
    o = A.bantal(l, t, tb, lab(n), nama=n, **k); o.location.z = t / 2; o.data.transform(Matrix.Translation((0, 0, t / 2))); o.location.z = 0; return o


def dus(n, l, d, t, sisi='#ffffff'):
    b = A.kotak((l, d, t), (0, 0, 0), A.bahan('dus-' + n, sisi, .5), .003, 1, dasar=True); f = A.bidang(l * .995, t * .99, (0, -d / 2 - .0008, t / 2), lab(n, .4, .1)); return A.gabung([b, f], n)


def botol(n, cairan, tutup, r=.032, t=.23, pinggang=0, lbl=(.3, .62), kaca='#eafaff'):
    pr = [(0, 0), (r * .92, 0), (r, .008), (r, t * .28), (r * (1 - pinggang), t * .45), (r, t * .62), (r * .92, t * .7), (r * .45, t * .84), (r * .38, t * .92)]
    a = A.bubut(pr, 20, A.bahan('isi-' + n, cairan, .08, lapis=.8, tembus=.35), 'badan'); c = A.tabung(r * .44, t * .085, (0, 0, t * .915), A.bahan('tutup-' + n, tutup, .4), 16, .002)
    y0, y1 = t * lbl[0], t * lbl[1]; e = A.bubut([(r * 1.015, y0), (r * (1.015 - pinggang * .9), (y0 + y1) / 2), (r * 1.015, y1)], 24, lab(n, .35, .2), 'label', tutup=False); return A.gabung([a, c, e], n)


def galon():
    m = A.bahan('galon', '#3f8fe0', .08, tembus=.55, lapis=.6, ior=1.25); r, t = .135, .47; pr = [(0, 0), (r * .94, 0), (r, .015)]
    for i in range(4): z = .05 + i * .085; pr += [(r, z), (r * .955, z + .02), (r, z + .04)]
    pr += [(r, t * .78), (r * .8, t * .87), (r * .32, t * .92), (r * .28, t)]
    a = A.bubut(pr, 28, m, 'galon'); c = A.tabung(r * .33, .035, (0, 0, t * .97), A.bahan('tutupgalon', '#f4f6f8', .4), 16); e = A.bubut([(r * 1.004, .2), (r * 1.004, .3)], 28, lab('galon', .4, .1), 'lg', tutup=False); return A.gabung([a, c, e], 'galon')


def melon():
    """tabung gas 3 kg"""
    m = A.bahan('gasmelon', '#6fb63d', .42, ragam=.08, bercak=.18, skala=9, warna2='#3f7d1d', lapis=.2); r = .13; a = A.bubut([(0, .02), (r * .6, .02), (r * .93, .06), (r, .12), (r, .2), (r * .9, .27), (r * .55, .315), (0, .325)], 28, m, 'badan'); k = A.bubut([(r * .62, 0), (r * .66, 0), (r * .66, .05), (r * .62, .05), (r * .62, 0)], 24, m, 'kaki', tutup=False)
    lh = A.bubut([(r * .56, .3), (r * .6, .3), (r * .6, .4), (r * .56, .4), (r * .56, .3)], 24, m, 'leher', tutup=False); v = A.tabung(.018, .07, (0, 0, .32), A.bahan('kuningan', '#d2a13c', .3, 1), 12); return A.gabung([a, k, lh, v], 'melon')


def karung(l=.42, t=.6, d=.24):
    o = A.bantal(l, t, d, lab('beras', .55, .15), kerut=.09, jepit=.05, n=18, nama='karung'); o.data.transform(Matrix.Translation((0, 0, t / 2))); return o


def telur(n=1):
    m = A.bahan('telur', '#dca06b', .42, bercak=.22, skala=60, warna2='#c07d48', ragam=.08, sss=.06); pr = [(math.sin(i / 14 * math.pi) * .0215 * (1 + .1 * math.cos(i / 14 * math.pi) * -1), .028 - math.cos(i / 14 * math.pi) * .028 * (1 + .06 * math.cos(i / 14 * math.pi))) for i in range(15)]; pr[0] = (0, pr[0][1]); pr[-1] = (0, pr[-1][1])
    return A.bubut(pr, 20, m, 'telur', tutup=False)


def rak_telur():
    k = A.bahan('raktelur', '#8d8f94', .85, benjol=.3); o = [A.kotak((.3, .3, .03), (0, 0, .015), k, .006)]; e = telur()
    for i in range(5):
        for j in range(5): q = A.kembar(e, (-.115 + i * .0575, -.115 + j * .0575, .022), (0, 0, i + j)); o.append(q)
    bpy.data.objects.remove(e); return A.gabung(o, 'raktelur')


def kerupuk(n=16, r=.034):
    """plastik kerupuk putih yang digantung"""
    m = A.bahan('kerupuk', '#f6e3c4', .7, bercak=.3, skala=28, warna2='#e2bd86', benjol=.7, ragam=.06); g = random.Random(n); o = []
    for i in range(n):
        a = i * 2.4; z = .05 + i / n * .2; q = .042 * math.sqrt(g.random()); k = A.bubut([(0, 0), (r * .6, -.004), (r, .004), (r * .92, .01), (r * .5, .006), (0, .012)], 14, m, 'k', tutup=False); k.location = (q * math.cos(a), q * math.sin(a), z); k.rotation_euler = (g.uniform(-1.2, 1.2), g.uniform(-1.2, 1.2), g.uniform(0, 6)); o.append(k)
    bpy.context.view_layer.update(); p = A.bubut([(0, 0), (.06, .01), (.085, .06), (.088, .17), (.07, .25), (.02, .285), (.012, .3), (.04, .33)], 18, plastik(), 'kantong', tutup=False); o.append(p); o.append(A.tabung(.014, .014, (0, 0, .287), A.bahan('karet', '#d63a2a', .5), 12)); bpy.context.view_layer.update(); return A.gabung(o, 'kerupuk')


def renceng(n, baris=7, l=.075, t=.105):
    """saset berantai yang digantung ke bawah dari z=0"""
    o = []
    for i in range(baris): b = A.bantal(l, t, .014, lab(n), nama='s', n=8, benih=i); b.location = (0, R.uniform(-.006, .006), -t * (i + .5)); b.rotation_euler = (R.uniform(-.08, .08), 0, R.uniform(-.06, .06)); o.append(b)
    bpy.context.view_layer.update(); return A.gabung(o, 'renceng-' + n)


def toples(isi='#e8b15f', tutup='#d8402e', r=.07, t=.17):
    g = A.bubut([(0, 0), (r * .95, 0), (r, .01), (r, t * .85), (r * .85, t * .95), (r * .85, t)], 24, plastik(), 'toples', tutup=False); c = A.tabung(r * .92, .03, (0, 0, t * .98), A.bahan('ttp' + tutup, tutup, .4), 24); m = A.bahan('isi' + isi, isi, .6, ragam=.2, bercak=.3); o = [g, c]; q = random.Random(int(r * 1000) + len(isi) + ord(isi[2]))
    for i in range(60): a = q.uniform(0, 6.3); d = r * .8 * math.sqrt(q.random()); o.append(A.kotak((.026, .02, .014), (d * math.cos(a), d * math.sin(a), .012 + i / 60 * t * .72), m, .005, 2, (q.uniform(-1, 1), q.uniform(-1, 1), a)))
    bpy.context.view_layer.update(); return A.gabung(o, 'toples')


def cabai():
    m = A.bahan('cabai', '#d2200f', .22, lapis=.6, ragam=.1); h = A.bahan('tangkai', '#4f8a2b', .5); a = A.pipa([(0, 0, 0), (.03, .004, .002), (.06, .001, .004), (.085, -.008, .002)], .006, m, 8); b = A.pipa([(-.018, 0, .004), (0, 0, 0)], .0026, h, 6); return A.gabung([a, b], 'cabai')


def bawang():
    m = A.bahan('bawang', '#9a2f56', .3, lapis=.35, ragam=.15, serat=(1, 1, .15), skala=70, bercak=.5, warna2='#c96f8e'); return A.bubut([(0, 0), (.012, .001), (.023, .012), (.024, .022), (.014, .036), (.004, .046), (.002, .058)], 16, m, 'bawang')


def tomat():
    m = A.bahan('tomat', '#e03a1c', .18, lapis=.7, ragam=.08); a = A.bubut([(0, .004), (.02, 0), (.035, .012), (.038, .026), (.032, .045), (.016, .052), (0, .048)], 24, m, 'tomat'); d = [A.daun(.026, .008, A.bahan('dauntomat', '#3f7d2a', .6), (0, 0, .05), (0, 0, i * 1.256)) for i in range(5)]; bpy.context.view_layer.update(); return A.gabung([a] + d, 'tomat')
