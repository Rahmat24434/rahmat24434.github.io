"""catur3d.py <folder>: papan catur kayu di atas meja (latar) dan 12 buah hasil bubut, dilihat dari elevasi 62 derajat. Bentuk buah rancangan sendiri."""
import sys, os, math, json, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, alat as A
from math import sin, cos, pi
from mathutils import Vector
ke = sys.argv[1]; apa = sys.argv[2].split(',') if len(sys.argv) > 2 else None; os.makedirs(ke, exist_ok=True); ELV = 62; EL = math.radians(ELV); PPM = 1500; PT = .06; SP = int(os.environ.get('SAMPEL', 96)); info = {}
def mulai():
    s = A.bersih(); A._M.clear(); s.render.film_transparent = True; s.cycles.samples = SP; A.langit('#dfe9f5', .62); A.matahari(3.6, (.42, .5, -1), '#ffe9c4', 9); A.lampu((-1.1, -1.2, 1.3), 13, '#ffffff', .8, 'AREA', (1.1, 1.2, -1.3)); s.view_settings.exposure = .2; return s
def kayu(n, w, w2, k=.38, l=.5, sk=3): return A.bahan(n, w, k, bercak=.55, warna2=w2, serat=(1.2, 14, 1.2), skala=sk, lapis=l)
def simpan(nama, x0, x1, y0, y1, z=0):
    """kotak layar: x dalam m, y dalam m layar (naik) terhadap titik (0,0,0)"""
    for c in [c for c in bpy.data.objects if c.type == 'CAMERA']: bpy.data.objects.remove(c)
    w, h = x1 - x0, y1 - y0; W, H = round(w * PPM), round(h * PPM); A.kamera(((x0 + x1) / 2, (y0 + y1) / 2 / sin(EL), 0), max(w, h), ELV, 0, 5, px=(W, H)); A.render(f'{ke}/{nama}.png', SP); info[nama] = dict(w=W, h=H, x=-x0 * PPM, y=y1 * PPM, ppm=PPM)

# ---------- meja dan papan ----------
def meja():
    mj = A.bahan('mj', '#8a5a34', .42, bercak=.6, warna2='#5a361c', serat=(.7, 9, .7), skala=1.5, lapis=.35); n = 7
    for i in range(n): A.kotak((1.7, .238, .05), (0, -.72 + .24 * i, -.047), mj, .004)
    b = kayu('bk', '#5b321a', '#3a1d0d', .3, .8, 4); L = PT * 8
    for sx, sy, lx, ly in ((0, 1, L + .076, .038), (0, -1, L + .076, .038), (1, 0, .038, L), (-1, 0, .038, L)): A.kotak((lx, ly, .026), (sx * (L / 2 + .019), sy * (L / 2 + .019), -.0105), b, .005, 3)
    A.kotak((L, L, .018), (0, 0, -.0115), b, 0)
    g = random.Random(5); T = [kayu(f'tr{i}', w, w2, .3, .7, 5) for i, (w, w2) in enumerate((('#e8cf9e', '#d3b27a'), ('#e3c792', '#caa668'), ('#ecd6aa', '#d8b985')))]; G = [kayu(f'gl{i}', w, w2, .3, .7, 5) for i, (w, w2) in enumerate((('#8a5230', '#6a3a1e'), ('#824b2a', '#5f331a'), ('#935a36', '#724225')))]
    for a in range(8):
        for c in range(8): o = A.kotak((PT - .0006, PT - .0006, .006), ((a - 3.5) * PT, (c - 3.5) * PT, -.003), g.choice(T if (a + c) % 2 else G), .0006)
    kc = A.bahan('kc', '#e8f3f2', .03, tembus=.92, ior=1.3); kp = A.bahan('kp', '#3a1d0d', .08)
    for x, y in ((-.405, -.175), (.41, .20)):
        A.bubut([(0, 0), (.029, 0), (.034, .004), (.036, .1), (.0335, .1), (.031, .008), (0, .008)], 40, kc, letak=(x, y, -.022)); A.tabung(.0312, .066, (x, y, -.013), kp, 32); A.bubut([(0, 0), (.045, 0), (.062, .008), (.061, .011), (.044, .004), (0, .004)], 44, A.bahan('tkk', '#f5f2ea', .12, lapis=.7), letak=(x, y, -.0265)); A.kotak((.075, .009, .003), (x + .052, y - .034, -.012), A.bahan('sdk', '#cfd4d8', .15, 1), .002, putar=(0, 0, -.5))
    A.bubut([(0, 0), (.06, 0), (.088, .012), (.086, .016), (.058, .005), (0, .005)], 48, A.bahan('prg', '#dfe9ea', .1, lapis=.8), letak=(-.415, .145, -.022)); q = A.bahan('png', '#c07a2c', .55, bercak=.6, warna2='#8f4f16', benjol=.6, skalab=40)
    for i, (x, y, z, r) in enumerate(((-.44, .15, 0, .3), (-.40, .125, 0, 1.4), (-.395, .17, .006, -.5), (-.42, .15, .024, .9))): o = A.bubut([(0, -.036), (.012, -.03), (.0165, 0), (.012, .03), (0, .036)], 16, q, letak=(x, y, z + .001), putar=(pi / 2, 0, r))
    kr = A.bahan('krp', '#f2e2be', .7, bercak=.3)
    for i in range(5): A.tabung(.021, .003, (.42 + g.uniform(-.03, .03), -.17 + g.uniform(-.035, .035), -.021 + .004 * i), kr, 18, .001)

# ---------- buah ----------
def alasb(r, t): return [(0, 0), (r, 0), (r * 1.02, t * .035), (r * .99, t * .075), (r * .80, t * .10), (r * .84, t * .135), (r * .72, t * .165)]
def buah(j, m, mk):
    r = PT * .36; H = {'p': .052, 'b': .060, 'k': .072, 'g': .076, 'm': .088, 'r': .096}[j]; S = 56
    if j == 'p': A.bubut(alasb(r * .86, H) + [(r * .40, H * .30), (r * .28, H * .55), (r * .27, H * .60), (r * .50, H * .63), (r * .50, H * .665), (r * .26, H * .69)] + [(r * .44 * cos(a), H * .835 + r * .44 * sin(a)) for a in [-1.0 + .16 * i for i in range(17)]] + [(0, H * .835 + r * .44)], S, m)
    if j == 'b':
        A.bubut(alasb(r, H) + [(r * .58, H * .30), (r * .50, H * .60), (r * .52, H * .66), (r * .74, H * .70), (r * .76, H * .74), (r * .70, H * .76), (r * .70, H * .84), (r * .46, H * .84), (r * .46, H * .80), (0, H * .80)], S, m)
        for i in range(5): a = 2 * pi * i / 5 + .3; A.kotak((r * .26, r * .52, H * .13), (r * .585 * cos(a), r * .585 * sin(a), H * .895), m, .0012, putar=(0, 0, a))
    if j == 'g':
        A.bubut(alasb(r * .96, H) + [(r * .42, H * .28), (r * .27, H * .54), (r * .27, H * .58), (r * .54, H * .605), (r * .54, H * .635), (r * .30, H * .655), (r * .44, H * .73), (r * .45, H * .78), (r * .34, H * .87), (r * .12, H * .935), (r * .06, H * .945)], S, m); A.bubut([(0, 0), (r * .13, r * .06), (r * .15, r * .15), (r * .09, r * .26), (0, r * .30)], 24, m, letak=(0, 0, H * .935)); A.kotak((r * .07, r * .56, H * .11), (r * .15, -r * .12, H * .838), mk, 0, putar=(0, .62, .5))
    if j == 'm':
        A.bubut(alasb(r * 1.04, H) + [(r * .50, H * .26), (r * .30, H * .56), (r * .29, H * .61), (r * .60, H * .635), (r * .60, H * .66), (r * .36, H * .68), (r * .42, H * .76), (r * .64, H * .895), (r * .50, H * .90), (r * .40, H * .87), (0, H * .89)], S, m); [A.bubut([(0, 0), (r * .10, r * .04), (r * .115, r * .11), (r * .07, r * .2), (0, r * .22)], 14, m, letak=(r * .575 * cos(a), r * .575 * sin(a), H * .885)) for a in [2 * pi * i / 9 for i in range(9)]]; A.bubut([(0, 0), (r * .17, r * .1), (r * .19, r * .2), (r * .11, r * .35), (0, r * .38)], 22, m, letak=(0, 0, H * .87))
    if j == 'r':
        A.bubut(alasb(r * 1.08, H) + [(r * .54, H * .25), (r * .33, H * .54), (r * .32, H * .59), (r * .64, H * .615), (r * .64, H * .64), (r * .38, H * .66), (r * .40, H * .70), (r * .62, H * .84), (r * .60, H * .855), (r * .20, H * .885), (0, H * .89)], S, m); A.kotak((r * .24, r * .20, H * .17), (0, 0, H * .955), m, .001); A.kotak((r * .78, r * .20, r * .24), (0, 0, H * .975), m, .001)
    if j == 'k':
        A.bubut(alasb(r * .98, H) + [(r * .66, H * .20), (r * .60, H * .235), (0, H * .235)], S, m); A.tabung(r * .62, H * .05, (0, 0, H * .20), m, 40, .001)
        P = [(-.52, .20), (-.70, .38), (-.72, .58), (-.60, .77), (-.40, .90), (-.30, 1.05), (-.16, .96), (.06, .92), (.34, .82), (.74, .68), (1.00, .60), (1.06, .50), (.96, .42), (.74, .43), (.50, .49), (.26, .50), (.18, .42), (.34, .31), (.46, .20)]; import bmesh
        for tb, sk in ((.44, 1.0), (.62, .92)):
            bm = bmesh.new(); kx, kz = r * 1.05, H; cx, cz = 0, .52; V = [[bm.verts.new((((x - cx) * sk + cx) * kx, y * r * tb, ((z - cz) * sk + cz) * kz)) for x, z in P] for y in (-.5, .5)]; bm.faces.new(V[0]); bm.faces.new(V[1][::-1])
            for i in range(len(P)): k = (i + 1) % len(P); bm.faces.new((V[0][i], V[1][i], V[1][k], V[0][k]))
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4]); o = A.dari_bm(bm, 'kuda', m, True); q = o.modifiers.new('b', 'BEVEL'); q.width = .0022; q.segments = 3; q.limit_method = 'ANGLE'; q.angle_limit = .5; A.datar(o, 50)
        for s_ in (-1, 1): e = A.bubut([(0, -.0016), (.0013, -.001), (.0016, 0), (.0013, .001), (0, .0016)], 10, mk, letak=(r * .30, s_ * r * .31, H * .75)); A.bubut([(0, -.0010), (.0009, 0), (0, .0010)], 8, mk, letak=(r * .98, s_ * r * .26, H * .53))
        for i in range(5): t = i / 4; A.kotak((r * .20, r * .40, H * .05), (r * (-.76 + .42 * t ** 1.5) * 1.05, 0, H * (.42 + .50 * t)), m, .0014, putar=(0, -.5 - .6 * t, 0))
if __name__ == '__main__':
    if not apa or 'papan' in apa: mulai(); meja(); simpan('papan', -.56, .56, -.335, .365)
    for g_, w, w2 in (('p', '#f0dcb2', '#dcbd86'), ('h', '#4a2a1a', '#2c160c')):
        for j in 'pbkgmr':
            if apa and g_ + j not in apa: continue
            s = mulai(); al = A.lantai(-1, -1, 1, 1, 0, A.bahan('l', '#a07048', .6)); al.is_shadow_catcher = True; m = A.bahan('bh' + g_, w, .22, bercak=.4, warna2=w2, serat=(1.4, 1.4, 9), skala=30, lapis=.85); mk = A.bahan('mk' + g_, '#6d4a28' if g_ == 'p' else '#e0b878', .4); buah(j, m, mk)
            if j == 'k':
                e = bpy.data.objects.new('p', None); s.collection.objects.link(e); [setattr(o, 'parent', e) for o in [o for o in bpy.data.objects if o.parent is None and o.type == 'MESH' and o is not al]]; e.rotation_euler.z = -.42 if g_ == 'p' else pi - .42
            bpy.context.view_layer.update(); simpan(g_ + j, -.034, .070, -.030, .092)
    json.dump(info, open(f'{ke}/catur3d.json', 'w'))
