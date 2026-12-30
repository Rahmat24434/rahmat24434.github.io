"""daun3d.py: atlas daun 2048x2048 (warna + alfa) untuk pohon, semak, dan rumput mode 3D -> /home/claude/tabalong/data/daun/*.png lalu digabung"""
import sys, os, math, random, numpy as np
sys.path.insert(0, '/home/claude/tabalong/seni')
import bpy, alat as A, tumbuh as H
from mathutils import Vector, Matrix
KE = '/home/claude/tabalong/data/daun'; os.makedirs(KE, exist_ok=True); s = A.bersih(); s.render.film_transparent = True; s.cycles.samples = 48; s.view_settings.view_transform = 'Standard'; s.view_settings.exposure = 0; s.view_settings.look = 'None'
w = s.world or bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; bg = w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 1.0
for l in list(w.node_tree.links): w.node_tree.links.remove(l)
o = [n for n in w.node_tree.nodes if n.type == 'OUTPUT_WORLD'][0]; w.node_tree.links.new(bg.outputs[0], o.inputs[0])
R = random.Random(4)
def bahan(n, a, b, k=.35):
    """daun dua warna menurut acak, tepi dan tulang daun sedikit terang"""
    m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; p = N['Principled BSDF']; at = N.new('ShaderNodeAttribute'); at.attribute_name = 'acak'; r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = A.srgb(a); r.color_ramp.elements[1].color = A.srgb(b); L.new(at.outputs['Fac'], r.inputs[0]); L.new(r.outputs[0], p.inputs['Base Color']); p.inputs['Roughness'].default_value = .9; p.inputs['Specular IOR Level'].default_value = 0; return m
def helai(p, l, n=5, lk=.3, lp=.16, uj=1.4, gel=0): V, F = H.helai(p, l, n, lk, lp, uj); return V, F
def pasang(B, nama, m): return H.rangkai(B, nama, m)
def mat(x, y, z, a, el=0, pt=0, sk=1): return Matrix.Translation((x, y, z)) @ Matrix.Rotation(a, 4, 'Z') @ Matrix.Rotation(el, 4, 'X') @ Matrix.Rotation(pt, 4, 'Y') @ Matrix.Scale(sk, 4)
def ranting(P, r, w='#5b4a36'): return A.pipa(P, r, A.bahan('rt' + w, w, .9), 6, 'rt')
def foto(nama, w, h, lx, ly, cx=0, cy=0):
    for c in [x for x in bpy.data.objects if x.type == 'CAMERA']: bpy.data.objects.remove(c)
    c = bpy.data.cameras.new('k'); c.type = 'ORTHO'; c.ortho_scale = max(lx, ly); o = bpy.data.objects.new('k', c); o.location = (cx, cy, 20); s.collection.objects.link(o); s.camera = o; s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = w, h, 100; s.render.filepath = f'{KE}/{nama}.png'; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; bpy.ops.render.render(write_still=True)
    for o in [o for o in bpy.data.objects if o.type != 'CAMERA']: bpy.data.objects.remove(o)
def mawar(nama, m, p, l, nr, nd, jr=.92, lk=.25, uj=1.4, kecil=.75, isi=.25, rt='#5b4a36', tebal=.012, bunga=None, sela=0):
    """gerombol bulat: nr ranting dari tengah, nd daun tiap ranting; semua menyebar ke luar"""
    V, F = helai(p, l, 5, lk, .16, uj); B = []
    for i in range(nr):
        a = i / nr * 2 * math.pi + R.uniform(-.25, .25); L = jr * R.uniform(.62, .95) - p * .45; Q = [(0, 0, 0)]; b = a
        for j in range(1, 6): b += R.uniform(-.14, .14); Q.append((Q[-1][0] + math.cos(b) * L / 5, Q[-1][1] + math.sin(b) * L / 5, R.uniform(-.02, .05) * j))
        ranting(Q, tebal, rt)
        for j in range(nd):
            t = isi + (1 - isi) * (j + .5) / nd; k = min(4, int(t * 5)); f = t * 5 - k; x, y, z = [Q[k][q] + (Q[k + 1][q] - Q[k][q]) * f for q in range(3)]; sd = 1 if j % 2 else -1; aa = b + sd * R.uniform(.45, 1.15) * (1 - t * .6) - math.pi / 2; B.append((V, F, mat(x, y, z + R.uniform(0, .25), aa, R.uniform(-.35, .35), R.uniform(-.6, .6), R.uniform(kecil, 1.08)), R.random()))
        x, y, z = Q[-1]; B.append((V, F, mat(x, y, z + .1, b - math.pi / 2, 0, R.uniform(-.4, .4), 1), R.random()))
    for i in range(sela):                                                              # daun pengisi di antara ranting, lebih dalam
        r, a = jr * (.12 + .74 * math.sqrt(R.random())), R.uniform(0, 6.283); rr = r * (1 - .16 * (.5 + .5 * math.sin(a * 5 + 1))); B.append((V, F, mat(rr * math.cos(a), rr * math.sin(a), -.25 - R.random() * .3, a - math.pi / 2 + R.uniform(-.9, .9), R.uniform(-.4, .4), R.uniform(-.6, .6), R.uniform(.7, 1.05)), R.random() * .55))
    pasang(B, nama, m)
    if bunga:
        mb, nb, pb = bunga; V2, F2 = helai(pb, pb * .62, 3, .2, .1, 1.0); C = []
        for _ in range(nb):
            r, a = math.sqrt(R.random()) * jr * .82, R.uniform(0, 6.28); x, y = r * math.cos(a), r * math.sin(a); q = R.uniform(0, 6.28); sk = R.uniform(.7, 1.1)
            for e in range(5): C.append((V2, F2, mat(x, y, .5, q + e * 1.2566, .25, 0, sk), R.random()))
        pasang(C, nama + 'b', mb)
def pelepah(nama, w, h, p, m, pl, ll, n, sudut, gantung=0, rt='#8a9a4a', sobek=0, kusut=.08):
    """pelepah palem memanjang ke +x sepanjang p"""
    V, F = helai(pl, ll, 5, .35, .10, 1.25); B = []
    for i in range(n):
        t = (i + .5) / n; x = -p / 2 + p * t; env = math.sin(math.pi * min(1, .16 + t * .86)) ** .6
        for sd in (1, -1): a = sd * (sudut * (1 - t * .45)) + R.uniform(-kusut, kusut); B.append((V, F, mat(x, 0, R.uniform(0, .12), a - math.pi / 2, R.uniform(-.2, .2), R.uniform(-.5, .5), env * R.uniform(.86, 1.06)), R.random()))
    pasang(B, nama, m); A.pipa([(-p / 2, 0, .1), (0, 0, .14), (p / 2 * .96, 0, .1)], .022, A.bahan('plp' + rt, rt, .8), 6, 'plp'); foto(nama, w, h, p, p * h / w)
MAU = sys.argv[1].split(',') if len(sys.argv) > 1 else None; T = {}
def t(f): T[f.__name__] = f; return f
@t
def mangga(): mawar('a', bahan('a', '#2f5a1e', '#6f9a34'), .40, .115, 11, 9, .99, .3, 1.3, sela=60); foto('mangga', 512, 512, 2, 2)
@t
def rindang(): mawar('b', bahan('b', '#3b6b22', '#8fb044'), .22, .10, 13, 13, .99, .15, 1.0, isi=.15, sela=190); foto('rindang', 512, 512, 2, 2)
@t
def karet(): mawar('c', bahan('c', '#40702a', '#93ad4c'), .33, .125, 10, 8, .99, .3, 1.15, isi=.3, rt='#8d8068', sela=44); foto('karet', 512, 512, 2, 2)
@t
def bambu(): mawar('d', bahan('d', '#56822c', '#a8bd58'), .36, .045, 15, 9, .99, .45, 1.6, isi=.2, rt='#8a9a4a', tebal=.008, sela=90); foto('bambu', 512, 512, 2, 2)
@t
def bunga(): mawar('e', bahan('e', '#356422', '#7fa83e'), .25, .12, 9, 10, .97, .2, 1.1, bunga=(bahan('eb', '#c8203c', '#f0607c'), 20, .13), sela=110); foto('bunga', 512, 512, 2, 2)
@t
def bunga2(): mawar('f', bahan('f', '#3a6a28', '#8db04a'), .24, .10, 9, 10, .97, .2, 1.2, bunga=(bahan('fb', '#e8a81c', '#fbe06a'), 24, .11), sela=120); foto('bunga2', 512, 512, 2, 2)
@t
def semak(): mawar('g', bahan('g', '#2e5a22', '#7da23c'), .27, .15, 12, 10, .99, .25, 1.1, sela=130); foto('semak', 512, 512, 2, 2)
@t
def lebar():
    """keladi dan pakis tepi jalan"""
    V, F = helai(.78, .50, 6, .25, .2, 1.0); B = [(V, F, mat((i - 6) / 6 * .42 + R.uniform(-.1, .1), -.98 + abs(R.gauss(0, .42)) * (1 - abs(i - 6) / 9), i * .05, -(i - 6) / 6 * 1.15 + R.uniform(-.25, .25), .1, R.uniform(-.4, .4), R.uniform(.8, 1.25)), R.random()) for i in range(13)]; pasang(B, 'h', bahan('h', '#2c5f2a', '#74a647')); foto('lebar', 512, 512, 2, 2)
def bilah(nama, n, tg, lb, a, b, sb=.8, lk=.5, bulir=None, semai=1):
    B = []
    for i in range(n):
        x = max(-sb, min(sb, R.gauss(0, .40 * sb))); h = tg * R.uniform(.45, 1) * (1 - .42 * abs(x) / sb); V, F = helai(h, lb * R.uniform(.7, 1.2), 6, lk * R.uniform(.4, 1.3), .2, 2.0); V = V.copy(); bg_ = R.uniform(-.42, .42) + x * .62; V[:, 0] += bg_ * h * (V[:, 1] / h) ** 2; B.append((V, F, Matrix.Translation((x, -1, i * .004)), R.random()))
    pasang(B, nama, bahan(nama, a, b))
    if bulir:
        C = []; V, F = helai(.32, .085, 5, .3, .1, 1.0)
        for i in range(bulir[1]): x = R.uniform(-sb, sb); y_ = .10 + R.uniform(0, .52); C.append((V, F, mat(x, y_, 1, R.uniform(-.4, .4), 0, 0, R.uniform(.8, 1.2)), R.random())); A.pipa([(x * .8, -1, .9), (x, y_ + .06, .95)], .006, A.bahan('tk', '#a89f6a', .9), 5, 'tk')
        pasang(C, nama + 'l', bahan(nama + 'l', *bulir[0]))
@t
def rumput(): bilah('i', 150, 1.80, .048, '#3f6a22', '#9ab552', .92, .4); foto('rumput', 512, 512, 2, 2)
@t
def ilalang(): bilah('j', 90, 1.7, .032, '#6b8436', '#c0b872', .85, .5, (('#e9e2cc', '#fffaf0'), 9)); foto('ilalang', 512, 512, 2, 2)
@t
def liar(): bilah('k', 46, 1.1, .07, '#3a6a26', '#86a848', .9, .7); mawar('k2', bahan('k2', '#32602a', '#7ea548'), .26, .15, 7, 6, .7, .2, 1.1); foto('liar', 512, 512, 2, 2)
@t
def kelapa(): pelepah('kelapa', 1024, 256, 4.0, bahan('l', '#46702a', '#97ad48'), .56, .055, 46, 1.02)
@t
def sawit(): pelepah('sawit', 1024, 256, 4.0, bahan('m', '#2f5a26', '#6f9238'), .60, .050, 52, 1.15, kusut=.32, rt='#6d7a3a')
@t
def pinang(): pelepah('pinang', 1024, 256, 4.0, bahan('n', '#437a30', '#94b850'), .52, .085, 30, .95)
@t
def pisang():
    B = []; n = 34; g = 4.0
    for i in range(n):
        u = (i + .5) / n; env = math.sin(math.pi * min(1, .07 + u * .96)) ** .5
        for sd in (1, -1): V, F = helai(.47 * env, .175, 4, .05, .05, .8); B.append((V, F, mat(-g / 2 + .04 + (g - .08) * u, 0, i * .002, sd * (1.35 - u * .35) - math.pi / 2 + R.uniform(-.05, .05), 0, 0, R.uniform(.93, 1.03)), .35 + .5 * R.random() * (1 if R.random() < .8 else 1.6)))
    pasang(B, 'o', bahan('o', '#4f8a2c', '#a3c456')); A.pipa([(-2, 0, .12), (0, 0, .14), (1.94, 0, .12)], .035, A.bahan('tl', '#b9cc7c', .7), 6, 'tl'); foto('pisang', 1024, 256, 4, 1)
@t
def tajuk():
    """gerombol tajuk hutan dari jauh"""
    V, F = helai(.16, .085, 3, .1, .1, 1.0); B = []
    for i in range(1500): r = math.sqrt(R.random()) * .92; a = R.uniform(0, 6.28); x, y = r * math.cos(a), r * math.sin(a) * .9; k = .5 + .5 * math.sin(x * 9 + 1) * math.cos(y * 8); B.append((V, F, mat(x, y, k * .7 + R.uniform(0, .3), R.uniform(0, 6.28), R.uniform(-.5, .5), R.uniform(-.5, .5), R.uniform(.8, 1.4)), min(1, k * .6 + R.random() * .5)))
    pasang(B, 'p', bahan('p', '#26491a', '#7c9c40')); foto('tajuk', 512, 512, 2, 2)
for n, f in T.items():
    if MAU and n not in MAU: continue
    f(); print('jadi', n, flush=True)
if __name__ == '__main__':
    from PIL import Image; from scipy.ndimage import distance_transform_edt as edt
    TT = dict(mangga=(0, 0), rindang=(512, 0), karet=(1024, 0), bambu=(1536, 0), bunga=(0, 512), bunga2=(512, 512), semak=(1024, 512), lebar=(1536, 512), rumput=(0, 1024), ilalang=(512, 1024), liar=(1024, 1024), tajuk=(1536, 1024), kelapa=(0, 1536), sawit=(0, 1792), pinang=(1024, 1536), pisang=(1024, 1792)); im = np.zeros((2048, 2048, 4), 'f4')
    for n, (x, y) in TT.items():
        a = np.asarray(Image.open(f'{KE}/{n}.png').convert('RGBA')).astype('f4') / 255; h, w_ = a.shape[:2]; al = a[..., 3]; ks = al < .5; i = edt(ks, return_distances=False, return_indices=True); c = a[i[0], i[1], :3]; q = np.concatenate([c, al[..., None]], -1); im[y:y + h, x:x + w_] = q
    im = (im * 255).round().astype('u1'); I = Image.fromarray(im, 'RGBA'); I.save(f'{KE}/atlas.png'); pv = Image.new('RGBA', I.size, (120, 140, 170, 255)); pv.alpha_composite(I); pv.convert('RGB').resize((1024, 1024)).save('/tmp/daun.png'); print('atlas', os.path.getsize(f'{KE}/atlas.png') >> 10)
