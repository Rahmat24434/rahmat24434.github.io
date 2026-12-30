"""tanah.py <folder> [nama]: petak tekstur tanah 8x8 m yang bisa disambung (dilihat dari atas)"""
import sys, math, os, bpy, random, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import alat as A
from math import pi, sin, cos
from mathutils import Matrix, Vector
s = A.bersih(); s.cycles.samples = int(os.environ.get('SAMPEL', '48')); import tumbuh as H
S = 8.0; A.langit('#c6defa', 1.0); A.matahari(4.9, (.4, .34, -1), '#ffeccb', 5); s.view_settings.exposure = .55
def daun(n, a, b, **k): return H.bahan_daun(n, a, b, **k)


def dasar(w, w2, sk=1.0, b=.6):
    """tanah dengan derau yang menyambung: titik derau dibaca di torus 4D"""
    n = 512; g = np.random.default_rng(3); f = np.fft.fftfreq(n)[:, None] ** 2 + np.fft.fftfreq(n)[None] ** 2; L = np.zeros((n, n))
    for a, k in ((1, .9 / sk), (.6, 1.6 / sk), (.35, 2.3 / sk)): z = np.fft.fft2(g.normal(size=(n, n))); q = np.real(np.fft.ifft2(z / (f + 1e-5 * k * 8) ** (.95))); q = (q - q.mean()) / q.std(); L += a * q
    L = np.clip(.5 + .22 * L, 0, 1)[..., None]; c, d = np.array(A.srgb(w)[:3]), np.array(A.srgb(w2)[:3]); im = bpy.data.images.new('dsr' + w, n, n, float_buffer=True, alpha=True); im.colorspace_settings.name = 'Linear Rec.709'; px = np.ones((n, n, 4), 'f4'); px[..., :3] = c + (d - c) * L * b; im.pixels.foreach_set(px.ravel()); im.update(); im.pack()
    m = bpy.data.materials.new('tanah' + w); m.use_nodes = True; N = m.node_tree.nodes; t = N.new('ShaderNodeTexImage'); t.image = im; m.node_tree.links.new(t.outputs[0], N['Principled BSDF'].inputs['Base Color']); N['Principled BSDF'].inputs['Roughness'].default_value = .95
    return A.lantai(-S, -S, 2 * S, 2 * S, 0, m)


def petak_uv(o):
    uv = o.data.uv_layers.active or o.data.uv_layers.new(); 
    for l in o.data.loops: v = o.data.vertices[l.vertex_index].co; uv.data[l.index].uv = (v.x / S, v.y / S)


def sebar(n, bagian, m, benih, r=1.2, jarak=None, titik=None):
    """bagian(g) -> [(V,F,M,a)] ; disalin di tepi supaya menyambung"""
    g = random.Random(benih); B = []
    for i in range(n if titik is None else len(titik)):
        x, y = titik[i] if titik is not None else (g.uniform(0, S), g.uniform(0, S)); Q = bagian(g)
        for dx in (-S, 0, S):
            for dy in (-S, 0, S):
                if -r < x + dx < S + r and -r < y + dy < S + r: T = Matrix.Translation((x + dx, y + dy, 0)); B += [(V, F, T @ M, a) for V, F, M, a in Q]
    return H.rangkai(B, 'sebar', m)


def rumpun(n, r, p, l, tegak=.6, lengkung=.6):
    V, F = H.helai(p, l, 3, lengkung)
    def f(g):
        q = []
        for i in range(n): a = g.uniform(0, 2 * pi); rr = r * math.sqrt(g.random()); an = a + g.uniform(-.9, .9); e = g.uniform(tegak * .4, 1.4); q.append((V, F, Matrix.Translation((rr * cos(a), rr * sin(a), 0)) @ H.arah((cos(an) * cos(e), sin(an) * cos(e), sin(e)), g.uniform(-.6, .6)) @ Matrix.Scale(g.uniform(.6, 1.2), 4), g.random()))
        return q
    return f


def kerikil(n, a, b, m, benih):
    import bmesh
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1); V = np.array([v.co[:] for v in bm.verts]); F = [[v.index for v in f.verts] for f in bm.faces]; bm.free()
    return sebar(n, lambda g: [(V, F, Matrix.Rotation(g.uniform(0, 6), 4, 'Z') @ Matrix.Diagonal((*(g.uniform(a, b) * np.array([1, g.uniform(.6, 1), .5])), 1)), g.random())], m, benih, .3)


def rumput(): petak_uv(dasar('#6f8f3a', '#94a552')); sebar(1500, rumpun(11, .13, .2, .022), daun('r1', '#5c8a30', '#a2b554'), 1, .5); sebar(70, rumpun(8, .1, .26, .05, .3), daun('r2', '#4c7a2c', '#7d9d3e'), 2, .5); sebar(36, lambda g: [(*H.helai(.05, .05, 2, .1), Matrix.Translation((0, 0, .12)) @ Matrix.Rotation(k * 1.25, 4, 'Z'), .5) for k in range(5)], A.bahan('kembang', '#f6efb8', .7), 3, .3)
def tanah(): petak_uv(dasar('#b08a5c', '#c9a87a')); kerikil(900, .012, .04, A.bahan('krk', '#a89a86', .9, ragam=.25), 5); sebar(150, rumpun(9, .12, .17, .02), daun('r1', '#5c8a30', '#a2b554'), 6, .5)
def sawah():
    petak_uv(dasar('#6d7a4a', '#8c8a56', b=.7)); a = A.lantai(-S, -S, 2 * S, 2 * S, .035, A.bahan('airsawah', '#7d8a5e', .12, lapis=.4, bercak=.5, warna2='#5f7350', skala=1.0)); 
    t = [(.2 + .4 * i + .03 * sin(i * 7 + j), .2 + .4 * j + .03 * cos(j * 5 + i)) for i in range(20) for j in range(20)]; sebar(0, rumpun(17, .11, .36, .034, .5, .6), daun('pd', '#5f9a2e', '#a9c24c'), 7, .6, titik=t)
def kebun():
    petak_uv(dasar('#94704a', '#ab8a60')); m = A.bahan('guludan', '#8a6844', .95, bercak=.5, benjol=.6)
    for i in range(-1, 9): o = A.pipa([(-S, .5 + i, 0), (2 * S, .5 + i, 0)], .34, m, 10); o.scale.z = .3
    t = [(.2 + .4 * i, .5 + j + .03 * sin(i * 3)) for i in range(20) for j in range(8)]; sebar(0, rumpun(14, .09, .3, .1, .35, .5), daun('kb', '#4f8a30', '#93b246'), 8, .6, titik=t)
def hutan(): petak_uv(dasar('#4f5a30', '#6b6a3c')); sebar(1300, lambda g: [(*H.helai(.13, .06, 2, .2), Matrix.Translation((0, 0, .02)) @ Matrix.Rotation(g.uniform(0, 6.3), 4, 'Z') @ Matrix.Rotation(g.uniform(-.4, .4), 4, 'X'), g.random())], daun('lr', '#7a5a34', '#a98a4c'), 9, .3); sebar(230, rumpun(10, .1, .42, .07, .3), daun('pk', '#33602a', '#5f8a38'), 10, .7); sebar(320, rumpun(9, .12, .22, .025), daun('r1', '#4c7a2c', '#7d9d3e'), 11, .5)


if __name__ == '__main__':
    ke = sys.argv[1]; os.makedirs(ke, exist_ok=True)
    for n in (sys.argv[2].split(',') if len(sys.argv) > 2 else ['rumput', 'tanah', 'sawah', 'kebun', 'hutan']):
        for o in list(bpy.data.objects):
            if o.type in ('MESH', 'CURVE', 'CAMERA'): bpy.data.objects.remove(o)
        globals()[n](); c = bpy.data.cameras.new('k'); c.type = 'ORTHO'; c.ortho_scale = S; k = bpy.data.objects.new('k', c); s.collection.objects.link(k); k.location = (S / 2, S / 2, 40); s.camera = k; s.render.resolution_x = s.render.resolution_y = 512; A.render(f'{ke}/{n}.png')
