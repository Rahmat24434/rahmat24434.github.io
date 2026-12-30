"""kerja_adegan.py <cahaya> <bagian> <folder> [skala] [sampel]: gambar dasar, potongan peningkatan, atau lapisan etalase"""
import sys, os, json, numpy as np, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import adegan as D, alat as A
w, bg, ke = sys.argv[1:4]; q = float(sys.argv[4]) if len(sys.argv) > 4 else 1; sp = int(sys.argv[5]) if len(sys.argv) > 5 else 72
D.PX = (int(2048 * q), int(1152 * q)); os.makedirs(ke, exist_ok=True); s, M, G, b, H = D.bangun(); N = [n for n, _ in D.TAHAP]
def tampil(k):
    for i, n in enumerate(N):
        for o in H[n]: o.hide_render = i >= k
def baca(f): im = bpy.data.images.load(f); im.colorspace_settings.name = 'Non-Color'; a = np.empty(im.size[0] * im.size[1] * 4, 'f'); im.pixels.foreach_get(a); a = a.reshape(im.size[1], im.size[0], 4)[::-1].copy(); bpy.data.images.remove(im); return a
def potong(x0, y0, x1, y1, nama):
    r = s.render; W_, H_ = D.PX; r.use_border = r.use_crop_to_border = True; r.border_min_x, r.border_max_x, r.border_min_y, r.border_max_y = x0 / W_, x1 / W_, 1 - y1 / H_, 1 - y0 / H_; A.render(f'{ke}/{nama}.png', sp); json.dump(dict(x=x0, y=y0, w=x1 - x0, h=y1 - y0, W=W_, H=H_), open(f'{ke}/{nama}.json', 'w'))
if bg == 'dasar': tampil(0); D.cahaya(w, G); A.render(f'{ke}/{w}-dasar.png', sp)
elif bg == 'genang':                                            # tabir genangan: putih = air, untuk riak dan pantulan orang
    tampil(8); D.cahaya(w, G); e = {}
    for m in list(bpy.data.materials):
        if not m.use_nodes: continue
        n, L = m.node_tree.nodes, m.node_tree.links; g = n.get('genang'); o = next((x for x in n if x.type == 'OUTPUT_MATERIAL'), None)
        if not o: continue
        em = n.new('ShaderNodeEmission'); em.inputs['Color'].default_value = (0, 0, 0, 1); L.new(em.outputs[0], o.inputs['Surface'])
        if g and m.name in ('aspal', 'paving'): L.new(g.outputs['Result'], em.inputs['Color'])
    s.view_settings.view_transform = 'Raw'; s.view_settings.look = 'None'; s.view_settings.exposure = 0; A.render(f'{ke}/genang.png', 24)
elif bg == 'etalase':
    tampil(0); D.cahaya(w, G); s.render.film_transparent = True
    for o in bpy.data.objects:
        if o.type in ('MESH', 'CURVE', 'FONT') and not o.get('etalase'): o.visible_camera = False
    P = [D.layar((x, y, z)) for x in (.42, 1.75) for y in (.07, .77) for z in (.2, 1.5)]; X = [p[0] * D.PX[0] for p in P]; Y = [p[1] * D.PX[1] for p in P]; potong(int(min(X)), int(min(Y)), int(max(X)), int(max(Y)), f'{w}-etalase')
else:
    i = N.index(bg); D.cahaya(w, G, N[:i + 1]); r = s.render; r.resolution_percentage = 25; L = []
    for k in (i, i + 1): tampil(k); A.render(f'{ke}/_{k}.png', 24); L.append(baca(f'{ke}/_{k}.png')); os.remove(f'{ke}/_{k}.png')
    d = np.abs(L[0] - L[1])[..., :3].max(2); d = (d[:-1, :-1] + d[1:, :-1] + d[:-1, 1:] + d[1:, 1:]) / 4 > .035; ys, xs = np.where(d)
    # buang bintik yang terpisah jauh: pakai persentil
    x0, x1, y0, y1 = [int(v) for v in (np.percentile(xs, .4), np.percentile(xs, 99.6), np.percentile(ys, .4), np.percentile(ys, 99.6))]; r.resolution_percentage = 100; g = 26; f = 1 / .25
    potong(max(0, int(x0 * f) - g), max(0, int(y0 * f) - g), min(D.PX[0], int(x1 * f) + g), min(D.PX[1], int(y1 * f) + g), f'{w}-{bg}')
