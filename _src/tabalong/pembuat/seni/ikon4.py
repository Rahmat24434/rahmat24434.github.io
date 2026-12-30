"""ikon4.py <folder> [nama]: ikon ikan sungai dan rawa, umpan, catur"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ikon as I, alat as A, tumbuh as T, barang as B
from mathutils import Vector, Matrix
from math import sin, cos, pi
import ikon2 as J
K, m, kayu, besi, elips, balok, mangkuk = A.kotak, J.m, J.kayu, J.besi, J.elips, J.balok, J.mangkuk; ikan = J.ikan
def mata(x, z, y=-.045, r=.017): elips((r, r * .5, r), (x, y, z), m('mt', '#ffffff', .2)); elips((r * .58, r * .4, r * .58), (x + .002, y - .008, z), m('mt2', '#101010', .1))
def sirip(p, l, x, y, z, ar, w, rot=pi / 2, lk=.1): V, F = T.helai(p, l, 6, lk); T.rangkai([(V, F, Matrix.Translation((x, y, z)) @ T.arah(ar, rot), .5)], 's' + w, m('sr' + w, w, .4))
def tauman(): ikan('#3f4a3a', '#1c211c', .31, .062); [elips((.09, .006, .008), (.05 - .16 * i, -.047 + .003 * abs(i), .165), m('tmg', '#d8642a', .3), seg=10) for i in (0, 1)]
def sapat(): ikan('#8f9a6a', '#5a6340', .19, .105); [elips((.006, .004, .07), (-.1 + .055 * i, -.046, .16), m('spg', '#3f4a2c', .4), seg=8) for i in range(5)]; [A.pipa([(.08, -.05, .10), (.02, -.09, .05), (-.08, -.11, .02)], .003, m('spk', '#c9b86a', .5)) for _ in range(1)]
def biawan(): ikan('#b9b48a', '#7a7750', .2, .095)
def lais(): ikan('#cfd8dc', '#8f9aa4', .29, .042, True); elips((.2, .006, .012), (-.02, -.044, .17), m('lsg', '#6fb3b8', .2, lapis=.6), seg=12)
def mas(): ikan('#e08a2a', '#b5551c', .23, .095); [A.pipa([(.21, s * .02, .14), (.235, s * .03, .115)], .004, m('ms', '#8f4a1c')) for s in (-1, 1)]
def kalui(): ikan('#a8877a', '#6a4f48', .24, .12); elips((.05, .04, .045), (.2, 0, .21), m('klk', '#a8877a', .25, lapis=.6))
def adungan(): ikan('#c9ccb0', '#8f3a2a', .27, .068); elips((.022, .01, .055), (-.02, -.045, .185), m('adb', '#22262a', .4), seg=12)
def lele(): ikan('#4a463c', '#26241e', .29, .05, True); [A.pipa([(.26, s * .02, .15), (.33, s * .06, .15), (.38, s * .10, .10)], .004, m('llk', '#26241e')) for s in (-1, 1)]
def hundang():
    w, w2 = m('hd', '#4f86b8', .2, lapis=.7), m('hd2', '#2f5f94', .25, lapis=.6)
    for i in range(6): a = i * .22; elips((.062 - .005 * i, .038 - .003 * i, .05 - .005 * i), (.05 - .075 * i, 0, .17 + .045 * sin(a * 1.6) - .012 * i), w if i % 2 else w2)
    elips((.09, .042, .055), (.12, 0, .17), w); A.pipa([(.19, 0, .2), (.29, 0, .225)], .008, w2); [sirip(.1, .05, -.36, s * .012, .10, (-1, s * .35, -.1), '#2f5f94', 0) for s in (-1, 0, 1)]
    for s in (-1, 1): A.pipa([(.15, s * .03, .13), (.20, s * .11, .10), (.31, s * .13, .09), (.40, s * .10, .10)], .008, w2); elips((.05, .013, .017), (.44, s * .085, .10), w2); A.pipa([(.2, s * .015, .2), (.33, s * .10, .27), (.22, s * .20, .33)], .0025, w2); [A.pipa([(.10 - .05 * k, s * .03, .13), (.11 - .05 * k, s * .075, .10), (.12 - .05 * k, s * .085, .02)], .005, w) for k in range(3)]; mata(.17, .205, s * .036, .012)
def kalut(): mangkuk('#e9d9b0', '#7a9a5a'); g = random.Random(4); [elips((.03, .03, .026), (g.uniform(-.09, .09), g.uniform(-.09, .09), .13 + g.uniform(0, .03)), m('klt' + str(i % 2), '#f2e6c4' if i % 2 else '#d9b878', .8, bercak=.4, benjol=.4), seg=12) for i in range(16)]
def usus(): A.bubut([(0, 0), (.15, 0), (.19, .1), (.18, .1), (.14, .012), (0, .012)], 36, m('wdu', '#e6ecee', .2, lapis=.6)); w = m('uss', '#e8a08f', .2, lapis=.7); [A.pipa([((.03 + .10 * k / 40) * cos(k * .8 + j), (.03 + .10 * k / 40) * sin(k * .8 + j), .05 + .025 * j + .008 * sin(k)) for k in range(40)], .013, w) for j in range(3)]
def pelet(): b = A.bantal(.26, .34, .10, m('plb', '#2f8f6f', .35, lapis=.4)); I.tata(b, (-.14, 0, .12)); K((.20, .012, .11), (0, -.062, .18), m('pll', '#f4efda'), .004, putar=(-.14, 0, .12)); g = random.Random(2); [elips((.013, .013, .013), (g.uniform(-.2, .2), -.17 + g.uniform(-.05, .05), .013), m('plt', '#8a5a2c', .8), seg=8) for _ in range(22)]
def cacing(): A.bubut([(0, 0), (.11, 0), (.13, .16), (.12, .16), (.1, .012), (0, .012)], 32, m('klg', '#c9d0d4', .25, logam=.8)); A.tabung(.115, .02, (0, 0, .13), m('tnc', '#4a3322', .95, bercak=.5, benjol=.7), 30); [A.pipa([(.02 * i + .035 * sin(k * .8 + i), -.05 + .03 * i, .155 + .012 * k * (1 - k / 9)) for k in range(8)], .009, m('ccg', '#c46a5a', .25, lapis=.5)) for i in range(4)]
def caturik():
    K((.40, .40, .05), (0, 0, .03), m('pp', '#4a2a18', .4, lapis=.4), .008); [K((.09, .09, .008), (-.135 + .09 * a, -.135 + .09 * b, .057), m('p' + str((a + b) % 2), '#ecd6aa' if (a + b) % 2 else '#8a5230', .4, lapis=.4), 0) for a in range(4) for b in range(4)]
    def bd(x, y, w, t): r = .045; A.bubut([(0, 0), (r, 0), (r * 1.02, .012), (r * .7, .03), (r * .38, t * .45), (r * .34, t * .62), (r * .62, t * .66), (r * .62, t * .70), (r * .34, t * .73)] + [(r * .52 * cos(a), t * .86 + r * .52 * sin(a)) for a in [-1 + .2 * i for i in range(13)]] + [(0, t * .86 + r * .52)], 34, m('bd' + w, w, .2, lapis=.8), letak=(x, y, .06))
    bd(-.045, -.135, '#f3e2bd', .17); bd(.135, .045, '#f3e2bd', .17); bd(.045, .135, '#3a1f12', .22); bd(-.135, .045, '#3a1f12', .17)
BARANG = {'tauman': tauman, 'sapat': sapat, 'biawan': biawan, 'lais': lais, 'mas': mas, 'kalui': kalui, 'adungan': adungan, 'lele': lele, 'hundang': hundang, 'kalut': kalut, 'usus': usus, 'pelet': pelet, 'cacing': cacing, 'catur': caturik}
if __name__ == '__main__':
    J.BARANG = BARANG; ke = sys.argv[1]; os.makedirs(ke, exist_ok=True); N = sys.argv[2].split(',') if len(sys.argv) > 2 else list(BARANG); sp = int(os.environ.get('SAMPEL', 72)); import bpy
    for n in N:
        s = A.bersih(); A._M.clear(); s.render.film_transparent = True; al = A.lantai(-4, -4, 4, 4, 0, A.bahan('l', '#ffffff', .9)); al.is_shadow_catcher = True; BARANG[n](); A.langit('#ffffff', .75); A.matahari(3.2, (.45, .6, -1), '#fff0d8', 14); A.lampu((-1.2, -1.6, 1.4), 22, '#ffffff', .9, 'AREA', (1.2, 1.6, -1.2)); A.lampu((1.5, .6, .8), 9, '#ffe3bd', .6, 'AREA', (-1.5, -.6, -.7)); s.view_settings.exposure = .15; bpy.context.view_layer.update()
        u0, u1, v0, v1, kn, at = I.kotak_layar(26, 16); w = max(u1 - u0, v1 - v0) * 1.12; c = kn * ((u0 + u1) / 2) + at * ((v0 + v1) / 2); A.kamera(tuple(c), w, 26, 16, 5, (300, 300)); A.render(f'{ke}/{n}.png', sp)
