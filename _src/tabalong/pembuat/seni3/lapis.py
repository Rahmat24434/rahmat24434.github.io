"""lapis.py: alat bersama untuk tokoh berlapis pakaian (dipakai ekspor3d.py). Bagian yang tertutup lapisan lain dibuang sebelum jala diringankan,
tali dan kancing kecil dibuang, dan tepinya ditarik sedikit ke dalam supaya kulit tidak menembus pakaian."""
import os, bmesh, bpy, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree
class Lapis:
    def __init__(s, daftar, dg):
        s.A = {}; s.K = {}
        for o in daftar:
            e = o.evaluated_get(dg); me = e.to_mesh(); v = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', v); M = np.array(o.matrix_world); v = v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; me.calc_loop_triangles(); f = np.empty(len(me.loop_triangles) * 3, 'i4'); me.loop_triangles.foreach_get('vertices', f); f = f.reshape(-1, 3); e.to_mesh_clear(); s.A[o.name] = (v, f, BVHTree.FromPolygons([tuple(x) for x in v], [tuple(int(k) for k in x) for x in f]))
    def tutup(s, nm, p, n):
        p, n = Vector(p), Vector(n)
        for k, (_, f, t) in s.A.items():
            if k == nm or 'eye' in k.lower(): continue
            h = t.ray_cast(p + n * .0008, n, .045)
            if h[0] is not None and h[1].dot(n) > .1: return True
            h = t.ray_cast(p - n * .004, n, .0052)
            if h[0] is not None and h[1].dot(n) > .3 and len(f) < len(s.A[nm][1]) * 40: return True
        return False
    def saring(s, nm, me, tubuh=False):
        bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); lihat = set(); P = []
        for f0 in bm.faces:
            if f0.index in lihat: continue
            tm, L = [f0], []; lihat.add(f0.index)
            while tm:
                f = tm.pop(); L.append(f)
                for v in f.verts:
                    for g in v.link_faces:
                        if g.index not in lihat: lihat.add(g.index); tm.append(g)
            P.append((sum(f.calc_area() for f in L), L))
        tt = sum(a for a, _ in P); bg = [f for a, L in P if a < tt * .03 and len(P) > 1 for f in L]
        if bg and len(bg) < len(bm.faces): bmesh.ops.delete(bm, geom=bg, context='FACES')
        bm.normal_update(); bm.verts.ensure_lookup_table(); za = [v.co.z for v in bm.verts]; zk = max(za) - (max(za) - min(za)) * .17
        for v in bm.verts: v.tag = s.tutup(nm, v.co, v.normal)
        tp = [v.co.copy() for v in bm.verts if not v.tag]; kd = KDTree(max(1, len(tp))); [kd.insert(c, i) for i, c in enumerate(tp)]; kd.balance(); s.K[nm] = kd if tp else None
        if tp:
            for v in bm.verts:
                if v.tag and kd.find(v.co)[2] < (.055 if not tubuh or v.co.z > zk else .03): v.tag = False
        bg = [f for f in bm.faces if all(v.tag for v in f.verts)]
        if bg and len(bg) < len(bm.faces): bmesh.ops.delete(bm, geom=bg, context='FACES')
        bm.to_mesh(me); me.update(); bm.free(); return me
    def tarik(s, nm, me):
        """titik yang tertutup pada jala ringan ditarik ke dalam menurut jaraknya dari bagian yang tampak"""
        V, F, t = s.A[nm]; kd = s.K.get(nm)
        for v in me.vertices:
            h = t.find_nearest(v.co)
            if h[0] is None: continue
            n = h[1]
            if s.tutup(nm, h[0], n): v.co -= n * (min(.012, max(0, (kd.find(v.co)[2] - .005) * .7)) if kd else .012)
        me.update()
    def pusat(s, q, me, tubuh):
        """wajah mendapat jatah segitiga lebih rapat"""
        z = np.empty(len(me.vertices) * 3, 'f4'); me.vertices.foreach_get('co', z); z = z.reshape(-1, 3); tg = z[:, 2].max(); kp = z[:, 2] > tg - .235
        if not tubuh or kp.sum() < 50: return None
        vg = q.vertex_groups.new(name='renggang')
        for ix, wt in ((np.where(kp)[0], .12), (np.where(~kp)[0], 1.)): vg.add([int(x) for x in ix], wt, 'REPLACE')
        return 'renggang'
