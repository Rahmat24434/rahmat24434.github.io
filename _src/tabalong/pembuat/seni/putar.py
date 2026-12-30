"""putar.py <nama,...> <folder> [belakang] : gambar bangunan dan benda dari semua arah untuk pandangan yang bisa diputar.
Tiap arah: <nama>-v<ii>.png (+ _n, _m). Sudut = a0 + i*da (derajat, berlawanan jarum jam). Rumah 16 arah (22,5), lainnya 12 arah (30)."""
import sys, os, json, math
nama_, ke_ = sys.argv[1], sys.argv[2]; sys.argv = ['duniaseni.py', 'x', ke_]
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'duniaseni.py')).read().split("if __name__ == '__main__':")[0])
RUMAH = ['rm_limas', 'rm_pelana', 'rm_panggung', 'rm_panggung2', 'rm_minimalis', 'rm_tingkat', 'rm_kecil', 'tk_warung', 'tk_ruko1', 'tk_ruko2', 'gudang', 'walet', 'barak']
# sudut awal supaya arah yang dipakai sejak dulu tetap tepat pada kisinya
HIAS = set(RUMAH) - {'walet'} | set('kdesa kdesa2 kcamat kantor sekolah masjid1 masjid2 langgar gereja puskesmas rsud spbu rumahmakan kafe cepatsaji tokokue minimarket tokohp tokobaju bank hotelbesar hotelsedang penginapan dinas1 dinas2 polisi damkar kantorpos terminal futsal gor gym apotek klinik pangkas kampus perpus serbaguna bioskop tokomebel tokobunga karaoke panti dealer showroom tokobangunan bengkel masjidagung warungku'.split())
A0 = {'lapak1': -30, 'lapak2': -30, 'lapak3': -30, 'gawang': 0, 'tribun': -8, 'kolampancing': -14}


def hias_sisi(n):
    """dinding samping dan belakang yang tadinya polos diberi jendela, pintu belakang, talang, dan kotak AC"""
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); P = batas(isi_dunia()); x0, x1, y0, y1, zt = P[:, 0].min(), P[:, 0].max(), P[:, 1].min(), P[:, 1].max(), P[:, 2].max(); g = random.Random(n)
    kc, ks, pt, ac, gr, tl = A.bahan('jdl_sisi', '#a9c3cc', .1, lapis=.6), A.bahan('kusen_sisi', '#f3f0e8', .55), A.bahan('pintu_sisi', '#76563a', .6, bercak=.3, serat=(1, 1, 8)), A.bahan('ac_luar', '#e9eaea', .4), A.bahan('ac_kisi', '#3b4046', .5), A.bahan('talang', '#dfe2e2', .4)
    def kena(o, d):
        h, l, nr, i, ob, M = s.ray_cast(dg, Vector(o), Vector(d), distance=60)
        if not h or nr.dot(Vector(d)) > -.96: return None
        me = ob.evaluated_get(dg).data; q = me.polygons[i].material_index; m = ob.material_slots[q].name if q < len(ob.material_slots) else ''
        return l, m
    def rata(a, z, l, t, pos, d):
        K = [kena(pos(a + u * l / 2, z + v * t / 2), d) for u, v in ((0, 0), (-1, -1), (1, -1), (-1, 1), (1, 1), (0, 1), (0, -1))]
        if any(k is None for k in K) or len({k[1] for k in K}) > 1 or K[0][1].startswith(('jdl', 'kaca', 'lbl', 'dalam', 'gtg', 'atap')): return None
        c = [k[0].dot(Vector(d)) for k in K]; return K[0][0] if max(c) - min(c) < (.08 if n.startswith('rm_panggung') else .025) else None
    kerja = 0; pg = n.startswith('rm_panggung'); LT_ = [1.15] if pg else [0, 3.1, 6.2, 9.3, 12.4, 15.5, 18.6] if zt > 5.2 else [0]
    for sisi, d, pos, lo, hi in (('blk', (0, -1, 0), lambda a, z: (a, y1 + 4, z), x0, x1), ('kn', (-1, 0, 0), lambda a, z: (x1 + 4, a, z), y0, y1), ('kr', (1, 0, 0), lambda a, z: (x0 - 4, a, z), y0, y1)):
        L = hi - lo; k = max(1, int((L - 1.2) / 2.9)); T = [lo + L * (i + .5) / k for i in range(k)]; pintu_ = False
        for lt in LT_:
            if lt + 2.4 > zt: break
            for i, a in enumerate(T):
                if sisi == 'blk' and lt == 0 and not pintu_ and i >= k // 2:
                    q = rata(a, 1.2, 1.1, 2.0, pos, d)
                    if q: pintu_ = True; kerja += 1; dz = P[:, 2].min(); A.kotak((1.06, .09, 2.12), (a, q.y + .02, 1.21), ks, .01); A.kotak((.9, .11, 2.0), (a, q.y + .025, 1.17), pt, .01); A.kotak((1.5, .5, .16), (a, q.y + .26, .08), A.bahan('undak', '#b9b6ae', .9), .01); continue
                q = rata(a, lt + 1.62, 1.35, 1.35, pos, d)
                if not q: continue
                kerja += 1; z = lt + 1.62; b = .06
                if d[1]: A.kotak((1.24, .08, 1.24), (a, q.y + .015, z), ks, .01); A.kotak((1.06, .1, 1.06), (a, q.y + .02, z), kc, 0); A.kotak((.05, .12, 1.1), (a, q.y + .02, z), ks, 0); A.kotak((1.4, .2, .06), (a, q.y + .07, z - .66), ks, .01)
                else: t = -d[0]; A.kotak((.08, 1.24, 1.24), (q.x + t * .015, a, z), ks, .01); A.kotak((.1, 1.06, 1.06), (q.x + t * .02, a, z), kc, 0); A.kotak((.12, .05, 1.1), (q.x + t * .02, a, z), ks, 0); A.kotak((.2, 1.4, .06), (q.x + t * .07, a, z - .66), ks, .01)
        if n not in RUMAH or n.startswith('tk_'):                      # kotak AC di antara jendela
            for i in range(k - 1):
                a = (T[i] + T[i + 1]) / 2; z = 2.55
                if g.random() < .45: continue
                q = rata(a, z, .95, .7, pos, d)
                if not q: continue
                if d[1]: A.kotak((.82, .3, .56), (a, q.y + .2, z), ac, .02); A.kotak((.46, .32, .46), (a - .12, q.y + .2, z), gr, .12, 3)
                else: t = -d[0]; A.kotak((.3, .82, .56), (q.x + t * .2, a, z), ac, .02); A.kotak((.32, .46, .46), (q.x + t * .2, a - .12, z), gr, .12, 3)
    return kerja


UJI = os.environ.get('UJI'); os.makedirs(ke_, exist_ok=True); meta = {}
for n in nama_.split(','):
    for o in [o for o in bpy.data.objects if o.type in ("MESH", "CURVE", "FONT", "ARMATURE", "EMPTY") and o != al]: bpy.data.objects.remove(o)
    r = D[n]()
    if isinstance(r, (tuple, dict)): print('LEWAT', n, flush=True); continue
    ppm = r[0] if isinstance(r, list) else r; sd = r[1:] if isinstance(r, list) else [0]
    if n in RUMAH: a0, da, N, L = -78.75, 22.5, 16, range(16)
    else: a0, da, N = A0.get(n, -45 if len(sd) > 1 else sd[0]), 30, 12; L = range(12)
    if UJI: ppm = max(5, ppm * float(UJI)); L = [i for i in L if i in ((8, 12) if n in RUMAH else (0, 4, 7))]
    if n in HIAS: print('hias', n, hias_sisi(n))
    e = bpy.data.objects.new('poros', None); s.collection.objects.link(e)
    for o in [o for o in bpy.data.objects if o.parent is None and o not in (al, e) and o.type in ('MESH', 'CURVE', 'FONT', 'EMPTY')]: o.parent = e
    for i in L: e.rotation_euler.z = math.radians(a0 + da * i); potret(f'{n}-v{i:02d}', ke_, ppm)
    meta[n] = dict(a0=a0, da=da, n=N); print('putar', n, flush=True)
json.dump(info, open(f'{ke_}/{nama_.split(",")[0]}-putar.json', 'w')); json.dump(meta, open(f'{ke_}/{nama_.split(",")[0]}-arah.meta', 'w'))
