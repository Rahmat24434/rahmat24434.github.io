"""ikon5.py <folder> [nama]: buah kebun dan konsol"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import ikon as I, alat as A, tumbuh as T, barang as B
from mathutils import Vector, Matrix
from math import sin, cos, pi
import ikon2 as J
K, m, kayu, besi, elips, balok, mangkuk = A.kotak, J.m, J.kayu, J.besi, J.elips, J.balok, J.mangkuk; ikan = J.ikan
def mata(x, z, y=-.045, r=.017): elips((r, r * .5, r), (x, y, z), m('mt', '#ffffff', .2)); elips((r * .58, r * .4, r * .58), (x + .002, y - .008, z), m('mt2', '#101010', .1))
def sirip(p, l, x, y, z, ar, w, rot=pi / 2, lk=.1): V, F = T.helai(p, l, 6, lk); T.rangkai([(V, F, Matrix.Translation((x, y, z)) @ T.arah(ar, rot), .5)], 's' + w, m('sr' + w, w, .4))

def bulat(w, r, z, x=0, y=0, sy=1, k=.35, **o): elips((r, r, r * sy), (x, y, z), m('b' + w + str(k), w, k, **o))
def daun(x, y, z, a, p=.2, w='#4d8f34'): V, F = T.helai(p, p * .5, 7, .15); T.rangkai([(V, F, Matrix.Translation((x, y, z)) @ T.arah((cos(a), sin(a), .35), 0), .5)], 'd' + str(a), m('dn' + w, w, .5))
def rambutan():
    g = random.Random(3)
    for x, y, z, r in ((-.13, 0, .15, .135), (.14, .02, .14, .13), (.0, -.10, .13, .125), (.02, .06, .29, .125)):
        bulat('#c92a1e', r, z, x, y, 1.05, .5)
        for _ in range(70): a, c = g.uniform(0, 2 * pi), g.uniform(-1, 1); s = math.sqrt(1 - c * c); d = Vector((cos(a) * s, sin(a) * s, c)); p = Vector((x, y, z)); A.pipa([p + d * r * .95, p + d * r * 1.22 + Vector((0, 0, .008)), p + d * r * 1.4 + Vector((g.uniform(-.02, .02), 0, -.012))], .0055, m('rb', '#e8783a' if _ % 3 else '#b8c04a', .6))
    daun(.02, .06, .42, .4); daun(.02, .06, .42, 2.6)
def durian():
    g = random.Random(5); bulat('#8a8f3a', .25, .27, 0, 0, 1.12, .7)
    for i in range(150): c = 1 - 2 * (i + .5) / 150; a = i * 2.39996; s = math.sqrt(1 - c * c); d = Vector((cos(a) * s, sin(a) * s, c * 1.12)); p = Vector((0, 0, .27)); A.pipa([p + d * .235, p + d * .305], .026, m('dr' + str(i % 2), '#a3a645' if i % 2 else '#7f8a35', .6), r2=.002) if 'r2' in A.pipa.__code__.co_varnames else elips((.02, .02, .02), p + d * .262, m('dr' + str(i % 2), '#a3a645' if i % 2 else '#7f8a35', .6), seg=8)
    A.pipa([(0, 0, .53), (.01, 0, .60), (.04, 0, .64)], .022, kayu())
def kasturi(): bulat('#5a2a3c', .16, .16, -.12, 0, 1.12, .3); bulat('#4a2038', .155, .155, .15, .05, 1.1, .3); bulat('#6b3344', .15, .15, .03, -.16, 1.1, .3); daun(-.12, 0, .33, .6); daun(.15, .05, .32, 2.2)
def jeruk(): bulat('#ef8a1c', .17, .165, -.14, 0, .94, .4, benjol=.15); bulat('#f39a2a', .165, .16, .16, .05, .94, .4, benjol=.15); bulat('#ee9322', .16, .155, .02, -.18, .94, .4, benjol=.15); daun(-.14, 0, .32, .5); daun(.16, .05, .31, 2.4)
def pisang():
    for i in range(5): a = (i - 2) * .17; A.pipa([(.0 + a * .3, .06, .40), (a * .9 - .10, -.02, .33), (a * 1.35 - .17, -.07 - abs(a) * .1, .20), (a * 1.5 - .14, -.09, .09), (a * 1.45 - .06, -.09, .045)], .052, m('ps' + str(i % 2), '#f2c62c' if i % 2 else '#ebb71f', .4))
    elips((.07, .05, .05), (0, .06, .42), m('tk', '#7a5a22', .7)); A.pipa([(0, .06, .42), (.03, .07, .52)], .025, m('tk', '#7a5a22', .7))
def konsol():
    K((.46, .32, .09), (0, .06, .075), m('ks', '#c9cdd4', .35, lapis=.4), .02); elips((.12, .12, .012), (-.04, .07, .122), m('kt', '#9aa0aa', .3), seg=30); K((.06, .03, .012), (.17, -.04, .124), m('kb', '#d8432e', .4), .004); K((.40, .012, .02), (0, -.106, .07), m('kg', '#2a2e38', .4), .003)
    K((.26, .13, .045), (.02, -.24, .035), m('kp', '#2f4a9a', .35, lapis=.4), .03); [elips((.016, .016, .012), (.09 + x, -.24 + y, .062), m('kc' + w, w, .3), seg=12) for x, y, w in ((-.028, 0, '#e8432e'), (.028, 0, '#f2c22e'), (0, .028, '#4aa84a'), (0, -.028, '#3a7ad8'))]; K((.06, .02, .012), (-.055, -.24, .062), m('kd', '#101218'), .003); K((.02, .06, .012), (-.055, -.24, .062), m('kd', '#101218'), .003); A.pipa([(-.04, -.18, .05), (-.12, -.14, .04), (-.1, -.09, .06)], .008, m('kd', '#101218'))
BARANG = {'rambutan': rambutan, 'durian': durian, 'kasturi': kasturi, 'jeruk': jeruk, 'pisang': pisang, 'konsol': konsol}
if __name__ == '__main__':
    J.BARANG = BARANG; ke = sys.argv[1]; os.makedirs(ke, exist_ok=True); N = sys.argv[2].split(',') if len(sys.argv) > 2 else list(BARANG); sp = int(os.environ.get('SAMPEL', 72)); import bpy
    for n in N:
        s = A.bersih(); A._M.clear(); s.render.film_transparent = True; al = A.lantai(-4, -4, 4, 4, 0, A.bahan('l', '#ffffff', .9)); al.is_shadow_catcher = True; BARANG[n](); A.langit('#ffffff', .75); A.matahari(3.2, (.45, .6, -1), '#fff0d8', 14); A.lampu((-1.2, -1.6, 1.4), 22, '#ffffff', .9, 'AREA', (1.2, 1.6, -1.2)); A.lampu((1.5, .6, .8), 9, '#ffe3bd', .6, 'AREA', (-1.5, -.6, -.7)); s.view_settings.exposure = .15; bpy.context.view_layer.update()
        u0, u1, v0, v1, kn, at = I.kotak_layar(26, 16); w = max(u1 - u0, v1 - v0) * 1.12; c = kn * ((u0 + u1) / 2) + at * ((v0 + v1) / 2); A.kamera(tuple(c), w, 26, 16, 5, (300, 300)); A.render(f'{ke}/{n}.png', sp)
