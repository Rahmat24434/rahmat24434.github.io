"""satwa3d.py <folder> <nama>: hewan jala ringan; tubuh dibuat sekali lalu titiknya mengikuti bola kerangka pada tiap sikap. Berkas sama dengan orang3d.py."""
import sys, os, json, math, time
KE, NM = sys.argv[1], sys.argv[2]; os.makedirs(KE, exist_ok=True); SENI = '/home/claude/tabalong/seni'; sys.path.insert(0, SENI); t0 = time.time(); sys.argv = ['satwa.py', NM, '/tmp/sw3d']
src = open(SENI + '/satwa.py').read().split("for c in [x for x in bpy.data.objects if x.type == 'CAMERA']")[0].replace('segments=20, ring_count=12', 'segments=8, ring_count=5'); NS = {'__name__': 'satwa', '__file__': SENI + '/satwa.py'}; exec(compile(src, SENI + '/satwa.py', 'exec'), NS)
import bpy, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
s, OB, F, f_, A = NS['s'], NS['OB'], NS['F'], NS['f_'], NS['A']; BL = []; lebur0 = NS['lebur']; TG = {'kucing': 420, 'kucing2': 420, 'kucing3': 420, 'ayam': 260, 'ayam2': 260, 'itik': 260, 'pipit': 120, 'bangau': 220, 'enggang': 260, 'rusa': 1700}.get(NM, 620)
KLP = {}                                                                            # kelompok jala menurut susunan bola dan bendanya
SELIP = {}
def rapat(B):
    """kaki kurus tersusun dari bola yang berjauhan; sisipkan bola di antaranya supaya tidak terputus. Polanya sama untuk semua sikap"""
    k = len(B)
    if k not in SELIP: SELIP[k] = [i for i in range(k - 1) if max(B[i][3], B[i + 1][3]) < .062 and .55 * (B[i][3] + B[i + 1][3]) < math.dist(B[i][:3], B[i + 1][:3]) < 5.5 * (B[i][3] + B[i + 1][3])]
    O = []
    for i, q in enumerate(B):
        O.append(q)
        if i in SELIP[k]: p = B[i + 1]; O += [tuple(q[j] + (p[j] - q[j]) * t for j in range(4)) for t in (.33, .67)]
    return O
def lebur(B, warna, res=.02): B = rapat(B) if NM == 'rusa' else B; BL.append((np.array([q[:3] for q in B], 'f4'), np.array([q[3] for q in B], 'f4'), warna, res, B)); return None
def tubuh(S, R, warna, res, B):
    k = lebur0(B, warna, res); OB.remove(k); n = sum(len(p.vertices) - 2 for p in k.data.polygons); d = k.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, TG / n); d.use_collapse_triangulate = True; bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(k.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(k); v = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', v); v = v.reshape(-1, 3); me.calc_loop_triangles(); t = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('vertices', t); D = np.linalg.norm(v[:, None] - S[None], axis=2) / np.maximum(R, .01); w = np.exp(-(D - D.min(1, keepdims=True)) * 3.2); w[w < .06] = 0; w /= w.sum(1, keepdims=True); return dict(v=v, t=t.reshape(-1, 3), w=w, s0=S.copy(), c=np.array([[int(warna(*p)[i:i + 2], 16) / 255 for i in (1, 3, 5)] for p in v.tolist()], 'f4'))
NS['lebur'] = lebur; PS = []
for nm, p, mk in F:
    OB.clear(); BL.clear(); f_(p, mk); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); V, T, C, n = [], [], [], 0
    for o in list(OB):
        e = o.evaluated_get(dg); me = e.to_mesh(); v = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', v); M = np.array(o.matrix_world); v = v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; me.calc_loop_triangles(); t = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('vertices', t); mi = np.empty(len(me.loop_triangles), 'i4'); me.loop_triangles.foreach_get('material_index', mi); c = np.zeros((len(v), 3), 'f4')
        for j, sl in enumerate(o.material_slots):
            m = sl.material; w = [.5, .5, .5]
            if m and m.node_tree: b = m.node_tree.nodes.get('Principled BSDF'); w = list(b.inputs['Base Color'].default_value)[:3]; w = [int(m.name.split('#')[-1][i:i + 2], 16) / 255 for i in (0, 2, 4)] if '#' in m.name else [max(0, x) ** (1 / 2.2) for x in w]
            c[np.unique(t.reshape(-1, 3)[mi == j])] = w
        V.append(v); T.append(t.reshape(-1, 3) + n); C.append(c); n += len(v); e.to_mesh_clear()
    kc = (tuple(len(b[0]) for b in BL), tuple(len(v) for v in V)); [bpy.data.objects.remove(o) for o in list(OB)]; OB.clear()
    if kc not in KLP: KLP[kc] = dict(tb=[tubuh(*b) for b in BL], T=T, C=C, n=n)
    g = KLP[kc]; PS.append((kc, np.concatenate([q['v'] + q['w'] @ (b[0] - q['s0']) for q, b in zip(g['tb'], BL)] + V)))
FC, CL, GR, n0 = [], [], {}, 0
for kc, g in KLP.items():
    o_ = n0
    for q in g['tb']: FC.append(q['t'] + n0); CL.append(q['c']); n0 += len(q['v'])
    [FC.append(t + n0) for t in g['T']]; CL += g['C']; n0 += g['n']; GR[kc] = (o_, n0)
FC, CL = np.concatenate(FC), np.concatenate(CL); E = []
for kc, v in PS: x = np.tile(v.mean(0), (n0, 1)); a, b = GR[kc]; x[a:b] = v; E.append(x)
E = np.stack(E); a = E.reshape(-1, 3).min(0); d = E.reshape(-1, 3).max(0) - a; n0 = len(CL)
def okt(n):
    n = n / (np.abs(n).sum(-1, keepdims=True) + 1e-9); x, y, z = n[..., 0], n[..., 1], n[..., 2]; m = z < 0; x2, y2 = (1 - np.abs(y)) * np.where(x >= 0, 1, -1), (1 - np.abs(x)) * np.where(y >= 0, 1, -1); x, y = np.where(m, x2, x), np.where(m, y2, y); return (np.round((x * .5 + .5) * 15) * 16 + np.round((y * .5 + .5) * 15)).astype('u2')
D = np.zeros((len(E), n0, 4), 'u2')
for i, p in enumerate(E):
    e = np.cross(p[FC[:, 1]] - p[FC[:, 0]], p[FC[:, 2]] - p[FC[:, 0]]); n = np.zeros_like(p); [np.add.at(n, FC[:, k], e) for k in range(3)]; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; D[i, :, :3] = np.round((p - a) / d * 65535); D[i, :, 3] = okt(n) * 257
z = (E[0][:, 2] - E[0][:, 2].min()) / max(.01, np.ptp(E[0][:, 2])); W = (np.concatenate([np.clip(CL, 0, 1), (.55 + .45 * z)[:, None]], 1) * 255).round().astype('u1'); open(f'{KE}/{NM}.bin', 'wb').write(W.tobytes() + D.tobytes() + FC.astype('u2').tobytes()); json.dump(dict(v=int(n0), t=int(len(FC)), f=[x[0] for x in F], a=[round(float(x), 4) for x in a], d=[round(float(x), 4) for x in d]), open(f'{KE}/{NM}.json', 'w')); print(f'{NM:12s} titik {n0:5d} segitiga {len(FC):5d} sikap {len(E):3d} {os.path.getsize(KE + "/" + NM + ".bin") >> 10:4d} KB {time.time() - t0:.0f} dtk', flush=True)
