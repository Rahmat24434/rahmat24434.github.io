"""Tokoh manusia: badan dari MakeHuman (CC0) lewat MPFB, pakaian CC0/CC-BY + buatan sendiri (kerudung, sarung, peci, ransel)."""
import sys, os, math, random, logging
import bpy, bmesh, numpy as np
from mathutils import Vector, Matrix
sys.path.insert(0, '/home/claude/tabalong/luar/mpfb2/src')
bpy.utils.extension_path_user = lambda package, path='', create=False: '/home/claude/tabalong/mpfbdata'
import alat as A
D = '/home/claude/tabalong/mpfbdata/data/'
_siap = False


def siap():
    global _siap, HS, TS
    if _siap: return
    import io, contextlib
    with contextlib.redirect_stdout(io.StringIO()):
        import mpfb; a = bpy.context.preferences.addons.new(); a.module = 'mpfb'; mpfb.register()
    from mpfb.services.humanservice import HumanService; from mpfb.services.targetservice import TargetService
    HS, TS = HumanService, TargetService; _siap = True


def cari(nama, sub=('clothes', 'hair', 'eyes', 'eyebrows', 'eyelashes', 'skins', 'teeth')):
    import glob
    for s in sub:
        for e in ('.mhclo', '.mhmat', ''):
            g = glob.glob(f'{D}{s}/**/{nama}{e}', recursive=True)
            if g: return g[0]
    raise FileNotFoundError(nama)


RAMBUT_ = False


def putar_rona(h, n):
    """sama dengan pergeseran rona di shader dunia: n x 0,785 rad mengelilingi sumbu abu-abu"""
    c = np.array([int(h.lstrip('#')[i:i + 2], 16) / 255 for i in (0, 2, 4)]); mx, mn = c.max(), c.min(); sa = (mx - mn) / max(mx, .02); a = n * .785
    if sa < .14:
        pt = min(1, max(0, (mx - .42) / .24)) * .62; k = .72 + .42 * np.cos(a * 1.7 + np.array([0, 2.1, 4.2])); c = c * (1 - pt) + c * k * pt
    else: kk = np.full(3, .57735); q = c * math.cos(a) + np.cross(kk, c) * math.sin(a) + kk * kk.dot(c) * (1 - math.cos(a)); m = min(1, max(0, (sa - .14) / .16)); c = c * (1 - m) + np.clip(q, 0, 1) * m
    return '#' + ''.join('%02x' % int(min(1, max(0, v)) * 255 + .5) for v in c)


def tekstur_warna(o, warna=None, gelap=1, jenuh=1, kasar=None, gambar=None, uvsk=None):
    if warna and MUKA.get('rona') and not RAMBUT_: warna = putar_rona(warna, MUKA['rona'])
    """ubah warna bahan pakaian: tekstur aslinya dijadikan abu-abu (lipatan tetap terlihat) lalu dikali warna"""
    for s in o.material_slots:
        m = s.material
        if not m or not m.use_nodes: continue
        n = m.node_tree.nodes; L = m.node_tree.links; b = next((x for x in n if x.type == 'BSDF_PRINCIPLED'), None)
        if not b: continue
        bc = b.inputs['Base Color']; src = bc.links[0].from_socket if bc.is_linked else None
        if kasar is not None:
            for l in list(b.inputs['Roughness'].links): L.remove(l)
            b.inputs['Roughness'].default_value = kasar
        if warna or gambar:
            mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 1
            if src:
                h = n.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value = 0; L.new(src, h.inputs['Color']); r = n.new('ShaderNodeMapRange'); r.inputs['From Max'].default_value = gelap; r.inputs['To Min'].default_value = .42; r.inputs['To Max'].default_value = 1.12; bw = n.new('ShaderNodeRGBToBW'); L.new(h.outputs[0], bw.inputs[0]); L.new(bw.outputs[0], r.inputs['Value']); c = n.new('ShaderNodeCombineColor'); [L.new(r.outputs[0], c.inputs[i]) for i in range(3)]; L.new(c.outputs[0], mx.inputs[6])
            else: mx.inputs[6].default_value = (1, 1, 1, 1)
            if gambar:
                t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(gambar, check_existing=True); ko = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (*(uvsk or (1, 1)), 1); L.new(ko.outputs['Generated' if uvsk and uvsk[0] < 0 else 'UV'], mp.inputs['Vector']); L.new(mp.outputs[0], t.inputs[0]); L.new(t.outputs[0], mx.inputs[7])
            else: mx.inputs[7].default_value = A.srgb(warna)
            L.new(mx.outputs[2], bc)


def kulit(b, mhmat, warna=(.78, .58, .44), jenuh=1.1, kasar=.52):
    if 'old_asian' in mhmat: jenuh = .72 if mhmat.endswith('_male') else .8
    """kulit sawo matang: tekstur asli dikali warna"""
    HS.set_character_skin(cari(mhmat, ('skins',)), b, skin_type='MAKESKIN')
    for s in b.material_slots:
        m = s.material; n = m.node_tree.nodes; L = m.node_tree.links; p = next(x for x in n if x.type == 'BSDF_PRINCIPLED'); bc = p.inputs['Base Color']; src = bc.links[0].from_socket
        h = n.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value = jenuh; L.new(src, h.inputs['Color']); mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 1; mx.inputs[7].default_value = (*warna, 1); L.new(h.outputs[0], mx.inputs[6]); L.new(mx.outputs[2], bc)
        for l in list(p.inputs['Roughness'].links): L.remove(l)
        p.inputs['Roughness'].default_value = kasar; p.inputs['Subsurface Weight'].default_value = .12; p.inputs['Subsurface Radius'].default_value = (.012, .004, .002); p.inputs['Subsurface Scale'].default_value = 1; p.inputs['Specular IOR Level'].default_value = .35


def badan(jk=1, umur=.5, otot=.5, berat=.5, tinggi=.5, asia=.8, proporsi=.5, dada=.4):
    siap(); d = TS.get_default_macro_info_dict(); d.update(gender=jk, age=umur, muscle=otot, weight=berat, height=tinggi, proportions=proporsi, cupsize=dada, firmness=.5); d['race'] = dict(asian=asia, caucasian=(1 - asia) / 2, african=(1 - asia) / 2)
    if MUKA:
        import random, wajah as W; g = random.Random(f"badan-{MUKA['benih']}"); a = MUKA.get('asia', g.uniform(.5, .85)); f = MUKA.get('afrika', g.uniform(.1, .7)) * (1 - a); d['race'] = dict(asian=a, african=f, caucasian=1 - a - f); d['weight'] = min(1, max(.2, berat + MUKA.get('berat', g.uniform(-.1, .14)))); d['gender'] = jk if jk > .5 else g.uniform(0, .10)
        b = HS.create_human(macro_detail_dict=d); W.pasang(b, W.acak(MUKA['benih'], jk, umur, tambah=MUKA.get('tambah')), TS); W.pasang(b, W.senyum(jk, MUKA['benih']), TS, ''); r = HS.add_builtin_rig(b, 'game_engine'); r['kepala'] = 1.12 if umur > .3 else 1.05; return b, r
    b = HS.create_human(macro_detail_dict=d); ramah(b, jk); (cantik(b, umur) if jk < .5 else None); rupa(b); r = HS.add_builtin_rig(b, 'game_engine'); r['kepala'] = 1.13 if umur > .3 else 1.05; return b, r


RUPA = {}
MUKA = {}                                                           # benih muka tokoh yang sedang dibuat (lihat pemeran.buat)
TAMBAHAN = []


def rupa(b):
    """bentuk wajah tiap orang berbeda: kepala, mata, hidung, bibir, dagu"""
    U = '/home/claude/tabalong/luar/mpfb2/src/mpfb/data/targets/'
    for t, w in RUPA.items():
        for u in ([t.replace('*', 'l'), t.replace('*', 'r')] if '*' in t else [t]):
            if not os.path.exists(U + u + '.target.gz'): print('TIDAK ADA', u); continue
            TS.load_target(b, U + u + '.target.gz', weight=w, name=u.split('/')[-1] + '-rp')


def ramah(b, jk, senyum=.75):
    """wajah ramah: alis terangkat, sudut bibir naik"""
    U = '/home/claude/tabalong/luar/mpfb2/src/mpfb/data/targets/'
    for t, w in [('expression/units/asian/mouth-corner-puller', senyum), ('expression/units/asian/eyebrows-left-up', .55), ('expression/units/asian/eyebrows-right-up', .55), ('expression/units/asian/eyebrows-left-inner-up', .6), ('expression/units/asian/eyebrows-right-inner-up', .6), ('expression/units/asian/eye-left-opened-up', .35), ('expression/units/asian/eye-right-opened-up', .35), ('head/head-round', .35), ('head/head-fat-incr', .15)]:
        TS.load_target(b, U + t + '.target.gz', weight=w, name=t.split('/')[-1])


def cantik(b, umur=.5):
    """wajah perempuan lebih halus: mata lebih besar, hidung kecil, bibir penuh, dagu lancip"""
    U = '/home/claude/tabalong/luar/mpfb2/src/mpfb/data/targets/'; k = 1 if umur < .8 else .6
    L = [('head/head-oval', .55), ('nose/nose-scale-horiz-decr', .55), ('nose/nose-nostrils-width-decr', .5), ('nose/nose-volume-decr', .35), ('nose/nose-width2-decr', .3), ('mouth/mouth-scale-horiz-decr', .22), ('mouth/mouth-lowerlip-volume-incr', .4), ('mouth/mouth-upperlip-volume-incr', .4), ('mouth/mouth-cupidsbow-incr', .3), ('chin/chin-width-decr', .5), ('chin/chin-triangle', .35), ('chin/chin-jaw-drop-decr', .3), ('cheek/l-cheek-volume-incr', .25), ('cheek/r-cheek-volume-incr', .25), ('eyebrows/eyebrows-trans-up', .3)] + [(f'eyes/{q}-eye-{t}', w) for q in 'lr' for t, w in (('scale-incr', .5), ('height2-incr', .45), ('corner2-up', .25), ('bag-decr', .5))]
    for t, w in L:
        if os.path.exists(U + t + '.target.gz'): TS.load_target(b, U + t + '.target.gz', weight=w * k, name=t.split('/')[-1])


def pakai(b, nama, jenis='Clothes', sub=1): return HS.add_mhclo_asset(cari(nama), b, asset_type=jenis, subdiv_levels=sub)


# ---------- pose ----------
def putar(r, tulang, sumbu, derajat):
    """putar tulang terhadap pangkalnya pada sumbu ruang rangka"""
    p = r.pose.bones[tulang]; h = p.head.copy(); R = Matrix.Translation(h) @ Matrix.Rotation(math.radians(derajat), 4, Vector(sumbu)) @ Matrix.Translation(-h); p.matrix = R @ p.matrix; bpy.context.view_layer.update()


def netral(r):
    for p in r.pose.bones: p.matrix_basis = Matrix.Identity(4)
    k = r.get('kepala', 1); r.pose.bones['head'].scale = (k, k, k)
    bpy.context.view_layer.update()


X, Y, Z = (1, 0, 0), (0, 1, 0), (0, 0, 1)


def arahkan(r, tulang, arah):
    """putar tulang supaya menunjuk arah tertentu (ruang rangka, badan menghadap -y)"""
    p = r.pose.bones[tulang]; h = p.head.copy(); q = (p.tail - p.head).normalized().rotation_difference(Vector(arah).normalized()); p.matrix = Matrix.Translation(h) @ q.to_matrix().to_4x4() @ Matrix.Translation(-h) @ p.matrix; bpy.context.view_layer.update()


def tangan(r, s, t, bahu=(9, 0), siku=(5, 12), putar_t=0):
    """bahu=(buka ke samping, ayun ke depan), siku=(buka, tekuk ke depan) dalam derajat; ke bawah = 0"""
    def d(buka, maju): b, m = math.radians(buka), math.radians(maju); return (t * math.sin(b) * math.cos(m) if maju < 80 else t * math.sin(b), -math.sin(m), -math.cos(b) * math.cos(m))
    arahkan(r, 'upperarm_' + s, d(*bahu)); arahkan(r, 'lowerarm_' + s, d(siku[0], bahu[1] + siku[1])); arahkan(r, 'hand_' + s, d(siku[0], bahu[1] + siku[1] + 6))
    if putar_t: putar(r, 'hand_' + s, d(siku[0], bahu[1] + siku[1]), putar_t * t)


def kaki(r, s, t, paha=0, lutut=2, tumit=0, buka=2.5):
    a, k = math.radians(paha), math.radians(paha - lutut); b = math.radians(buka); arahkan(r, 'thigh_' + s, (t * math.sin(b), -math.sin(a), -math.cos(a))); arahkan(r, 'calf_' + s, (t * math.sin(b) * .4, -math.sin(k), -math.cos(k))); putar(r, 'foot_' + s, X, -(paha - lutut) * .85 - tumit)


def jari(r, tekuk=22):
    for p in r.pose.bones:
        if any(x in p.name for x in ('index_', 'middle_', 'ring_', 'pinky_')): t = 1 if p.name.endswith('_l') else -1; putar(r, p.name, Y, t * tekuk)


def berdiri(r, gaya=0, b1=(9, 2), b2=(9, 2), s1=(4, 12), s2=(4, 12), kepala=None):
    netral(r); g = random.Random(gaya); tangan(r, 'l', 1, b1, s1); tangan(r, 'r', -1, b2, s2); kaki(r, 'l', 1, 1.5, 3, 0, 3.5); kaki(r, 'r', -1, -1.5, 2, 0, 3.5); jari(r)
    h = kepala if kepala is not None else (g.uniform(-9, 9), 0); putar(r, 'head', Z, h[0]); putar(r, 'head', X, -h[1])


def langkah(r, f, ayun=25, lengan=22, lutut=46, buka=9):
    """siklus jalan, f 0..1"""
    netral(r); w = 2 * math.pi * f
    for s, t, o in (('l', 1, 0), ('r', -1, math.pi)):
        a = w + o; pa = math.sin(a) * ayun; maju = math.cos(a); kn = 5 + lutut * max(0, maju) ** 1.4 + 6 * max(0, -math.sin(a)) * (maju < 0); tm = 18 * max(0, -math.sin(a)) if maju <= 0 or math.sin(a) < -.3 else -6 * max(0, math.sin(a)); kaki(r, s, t, pa + 4 * max(0, maju), kn, tm, 1.2)
        tangan(r, s, t, (buka, -pa / ayun * lengan), (buka * .55, 16 + 10 * max(0, -math.sin(a))))
    jari(r, 26); putar(r, 'spine_02', Z, 6 * math.sin(w)); putar(r, 'head', Z, -5 * math.sin(w))


def alas(o_list):
    """titik terendah semua mesh (setelah pose) untuk menempelkan kaki ke lantai"""
    dg = bpy.context.evaluated_depsgraph_get(); z = 9
    for o in o_list:
        if o.type != 'MESH': continue
        e = o.evaluated_get(dg); me = e.to_mesh(); 
        if len(me.vertices): c = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', c); M = np.array(e.matrix_world); c = c.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; z = min(z, float(c[:, 2].min()))
        e.to_mesh_clear()
    return z


# ---------- pakaian buatan sendiri (dibentuk dari badan) ----------
def titik(b):
    """titik badan setelah target dan pose diterapkan (hanya kulit badan)"""
    dg = bpy.context.evaluated_depsgraph_get(); e = b.evaluated_get(dg); me = e.to_mesh(); c = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', c); M = np.array(e.matrix_world); P = c.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; e.to_mesh_clear(); return P


def selubung(P, zs, cx, cy, n=48, jarak=.012, pilih=None, turun=False, pinggir=None):
    """jari-jari siluet badan untuk tiap tinggi z dan sudut; turun=True: kain jatuh (jari-jari tidak mengecil ke bawah)"""
    th = np.arctan2(P[:, 1] - cy, P[:, 0] - cx); rr = np.hypot(P[:, 0] - cx, P[:, 1] - cy); G = np.zeros((len(zs), n)); hz = max(.008, abs(zs[1] - zs[0]) * .8)
    for i, z in enumerate(zs):
        k = abs(P[:, 2] - z) < hz
        if pilih is not None: k &= pilih
        t, r = th[k], rr[k]; q = ((t + math.pi) / (2 * math.pi) * n).astype(int) % n; np.maximum.at(G[i], q, r)
        for _ in range(6): G[i] = np.where(G[i] == 0, np.maximum(np.roll(G[i], 1), np.roll(G[i], -1)), G[i])
    for i in range(1, len(zs)):
        G[i] = np.where(G[i] < .001, G[i - 1], G[i])
        if turun: G[i] = np.maximum(G[i], G[i - 1] * (turun if turun is not True else 1))
    for _ in range(2): G = (np.roll(G, 1, 1) + 2 * G + np.roll(G, -1, 1)) / 4
    return G + jarak


def kain(G, zs, cx, cy, m, buka=None, nama='kain', lipit=0, nl=9, tebal=.004, benih=1, rapat=None):
    n = G.shape[1]; bm = bmesh.new(); uv = bm.loops.layers.uv.new(); V = []
    for i, z in enumerate(zs):
        f = i / (len(zs) - 1); B = []
        for j in range(n): a = -math.pi + (j + .5) / n * 2 * math.pi; r = G[i, j] * (1 + lipit * f * math.sin(a * nl + benih + f * 1.3) * (.6 + .4 * math.sin(a * 2.3 + benih))); B.append(bm.verts.new((cx + r * math.cos(a), cy + r * math.sin(a), z)))
        V.append(B)
    for i in range(len(zs) - 1):
        for j in range(n):
            k = (j + 1) % n
            if buka and buka(i + .5, j + .5): continue
            q = bm.faces.new((V[i][j], V[i + 1][j], V[i + 1][k], V[i][k]))
            for l, (a, b) in zip(q.loops, ((i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1))): l[uv].uv = (b / n * 3, 1 - a / (len(zs) - 1))
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    if buka:                                                        # tepi bukaan dihaluskan
        ujung = {id(v) for B in (V[0], V[-1]) for v in B if v.is_valid}; tp = [v for v in bm.verts if any(e.is_boundary for e in v.link_edges) and id(v) not in ujung]
        for _ in range(14):
            N = {v: sum((e.other_vert(v).co for e in v.link_edges if e.is_boundary), Vector()) / 2 for v in tp}
            for v, c in N.items(): v.co = v.co * .45 + c * .55
        dl = {w for v in tp for e in v.link_edges for w in [e.other_vert(v)] if w not in N}
        for _ in range(3):
            for v in dl: v.co = v.co * .6 + sum((e.other_vert(v).co for e in v.link_edges), Vector()) / len(v.link_edges) * .4
        if rapat is not None:                                       # tepi bukaan menempel ke wajah, kain di sekitarnya ikut mengalah
            tp = [v for v in tp if v.is_valid]; N0 = {v: v.co.copy() for v in bm.verts}; D = {v: Vector() for v in bm.verts}
            for v in tp:
                q, nn, _, _ = rapat.find_nearest(v.co)
                if q is not None: D[v] = q + nn * .0035 - v.co
            tepi = set(tp)
            for _ in range(34):
                E = {}
                for v in bm.verts:
                    if v in tepi: continue
                    L = [D[e.other_vert(v)] for e in v.link_edges]; E[v] = sum(L, Vector()) / len(L) * .93
                D.update(E)
            for v in bm.verts:
                v.co = N0[v] + D[v]; q, nn, _, d = rapat.find_nearest(v.co)
                if q is not None and d < .05 and (v.co - q).dot(nn) < .004 and v not in tepi: v.co = q + nn * .005
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); o = A.dari_bm(bm, nama, m, True); s = o.modifiers.new('t', 'SOLIDIFY'); s.thickness = tebal; s.offset = 1; q = o.modifiers.new('s', 'SUBSURF'); q.levels = q.render_levels = 1; return o


def ikat(o, r, b, jenis='POLYINTERP_NEAREST'):
    """bobot kain diambil dari badan terdekat, lalu ikut rangka"""
    for g in b.vertex_groups:
        if g.name in r.data.bones and g.name not in o.vertex_groups: o.vertex_groups.new(name=g.name)
    KD = __import__('mathutils').kdtree.KDTree; nama = {g.index: g.name for g in b.vertex_groups if g.name in r.data.bones}; me = b.data; body = {v.index for v in me.vertices}
    P = titik_mentah(b); t = KD(len(P)); idx = b['_kulit'] if '_kulit' in b else range(len(P))
    for i in idx: t.insert(P[i], i)
    t.balance()
    for v in o.data.vertices:
        W = {}; tot = 0
        for co, i, d in t.find_n(o.matrix_world @ v.co, 6):
            q = 1 / (d + .004); tot += q
            for g in me.vertices[i].groups:
                if g.group in nama: W[nama[g.group]] = W.get(nama[g.group], 0) + g.weight * q
        for k, w in W.items(): o.vertex_groups[k].add([v.index], w / tot, 'REPLACE')
    a = o.modifiers.new('rangka', 'ARMATURE'); a.object = r; 
    while o.modifiers[0].name != 'rangka':
        with bpy.context.temp_override(object=o): bpy.ops.object.modifier_move_up(modifier='rangka')
    o.parent = r


def titik_mentah(b):
    """semua titik basemesh (termasuk pembantu) setelah target, sebelum pose dan tanpa topeng"""
    kb = b.data.shape_keys; n = len(b.data.vertices); c = np.empty(n * 3, 'f'); b.data.vertices.foreach_get('co', c); P = c.reshape(-1, 3).copy()
    if kb:
        B0 = np.empty(n * 3, 'f'); kb.reference_key.data.foreach_get('co', B0); P = B0.reshape(-1, 3).copy()
        for k in kb.key_blocks:
            if k == kb.reference_key or not k.value: continue
            q = np.empty(n * 3, 'f'); k.data.foreach_get('co', q); P += (q.reshape(-1, 3) - B0.reshape(-1, 3)) * k.value
    M = np.array(b.matrix_world); return P @ M[:3, :3].T + M[:3, 3]


def kulit_saja(b):
    g = b.vertex_groups['body'].index; return np.array([any(x.group == g for x in v.groups) for v in b.data.vertices])


def dagu(b, P, zt):
    """tinggi dagu: titik terendah kepala bagian depan"""
    g = b.vertex_groups['head'].index; k = kulit_saja(b); ys = P[:, 1]; cy = np.median(ys[(P[:, 2] > zt - .1) & k]); z = [P[v.index, 2] for v in b.data.vertices if k[v.index] and P[v.index, 1] < cy - .045 and abs(P[v.index, 0]) < .03 and P[v.index, 2] > zt - .3 and any(x.group == g and x.weight > .55 for x in v.groups)]
    z0 = float(min(z)) if z else zt - .2
    if 'lips' in b.vertex_groups:                                    # dagu selalu 2,8 sampai 6,5 cm di bawah bibir
        i = b.vertex_groups['lips'].index; lb = min(P[v.index, 2] for v in b.data.vertices if any(x.group == i for x in v.groups)); z0 = min(max(z0, lb - .065), lb - .028)
    return z0


def kerudung(b, r, m, panjang=.34, longgar=.02):
    if MUKA:
        import wajah as W; H = W.kerudung(b, r, m, sys.modules[__name__], A, panjang * .92, MUKA.get('gaya', 'instan'), MUKA['benih'], MUKA.get('ciput')); TAMBAHAN.extend(H[1:]); return H[0]
    P0 = titik_mentah(b); k = kulit_saja(b); P = P0[k]; zt = P[:, 2].max(); H = r.data.bones['head']; hb = r.matrix_world @ H.head_local; kp = P[P[:, 2] > hb.z + .02]; cx, cy = 0, (kp[:, 1].min() + kp[:, 1].max()) / 2 + .012; dg = dagu(b, P0, zt); tk = zt - dg; zb = dg - panjang; bh = r.matrix_world @ r.data.bones['upperarm_l'].head_local
    pilih = (np.abs(P[:, 0]) < bh.x + .02) | (P[:, 2] > bh.z + .03); zs = np.linspace(zt + .0065, zb, 62); n = 84; G = selubung(P, zs, cx, cy, n, .013, pilih, turun=1.0); ang = -math.pi + (np.arange(n) + .5) / n * 2 * math.pi
    for i, z in enumerate(zs):                                      # puncak kepala dibulatkan
        d = zt + .0065 - z
        if d < tk * .45: G[i] = np.minimum(G[i], np.maximum(0, 1 - ((tk * .45 - d) / (tk * .45)) ** 2.5) ** .5 * (G[int(len(zs) * .22)] * .98) + .002)
    ax, ay = bh.x + .062, .135                                       # menutup bahu dan pangkal lengan yang turun
    for i, z in enumerate(zs):
        f = np.clip((bh.z + .075 - z) / .11, 0, 1); f = f * f * (3 - 2 * f); el = 1 / np.sqrt((np.cos(ang) / ax) ** 2 + (np.sin(ang) / ay) ** 2); G[i] = np.maximum(G[i], el * f * .98); G[i] += longgar * np.clip((dg - z) / panjang, 0, 1)
    dpn = np.clip(np.cos((ang + math.pi / 2) * .92), 0, 1) ** .8 * (np.abs((ang + math.pi / 2 + math.pi) % (2 * math.pi) - math.pi) < 1.7)
    for i, z in enumerate(zs):                                      # kain masuk ke leher di bawah dagu, lalu jatuh ke dada
        q = (dg + .012 - z) / .125
        if 0 < q < 1: G[i] *= 1 - .30 * math.sin(math.pi * q ** .8) * dpn
    for _ in range(3): G[2:-1] = (G[1:-2] + 2 * G[2:-1] + G[3:]) / 4
    dz = zs[0] - zs[1]; atas, bawah = zt - tk * .3, dg + .004
    def buka(i, j):
        z = zs[0] - i * dz; a = -math.pi + j / n * 2 * math.pi; da = abs((a + math.pi / 2 + math.pi) % (2 * math.pi) - math.pi); t = (z - bawah) / (atas - bawah); return 0 < t < 1 and da < math.radians(47) * math.sqrt(max(0, 1 - (2 * t - 1.0) ** 2)) ** .7
    from mathutils.bvhtree import BVHTree
    ks = set(np.nonzero(k)[0].tolist()); bv = BVHTree.FromPolygons([tuple(p) for p in P0], [tuple(p.vertices) for p in b.data.polygons if all(i in ks for i in p.vertices)])
    o = kain(G, list(zs), cx, cy, m, buka, 'kerudung', .03, 7, .005, rapat=bv); ikat(o, r, b); return o


def _lengan_saja(b):
    """titik lengan dan tangan: tidak ikut membentuk kain sarung"""
    L = {g.index for g in b.vertex_groups if g.name.split('_')[0] in ('hand', 'lowerarm', 'upperarm', 'index', 'middle', 'ring', 'pinky', 'thumb')}; return np.array([sum(x.weight for x in v.groups if x.group in L) > .5 for v in b.data.vertices])


def sarung(b, r, m, atas=None, bawah=.07):
    P = titik_mentah(b); P = P[kulit_saja(b)]; pg = (r.matrix_world @ r.data.bones['pelvis'].head_local).z; za = atas or pg + .09; zs = np.linspace(za, bawah, 22); tg = P[:, 2] < pg - .05; kaki_ = np.where(tg, True, np.abs(P[:, 0]) < .21) & ~(tl := _lengan_saja(b)[kulit_saja(b)]); q = P[(P[:, 2] > pg - .1) & (P[:, 2] < pg + .1) & ~tl]; cy = float(np.median(q[:, 1]))
    G = selubung(P, zs, 0, cy, 48, .008, kaki_, turun=.997); G += (np.clip((pg + .03 - zs) / .06, 0, 1) * .013 + np.linspace(0, .022, len(zs)))[:, None]; o = kain(G, list(zs), 0, cy, m, None, 'sarung', .03, 6, .005); ikat(o, r, b)
    # bagian bawah: kain melebar di antara kedua kaki, bobot kiri dan kanan bercampur menurut letak x
    zl = (r.matrix_world @ r.data.bones['calf_l'].head_local).z
    for v in o.data.vertices:
        z = v.co.z
        if z > pg - .02: continue
        l = min(1, max(0, .5 + v.co.x / .2)); c = min(1, max(0, (zl + .1 - z) / .2)); f = min(1, (pg - .02 - z) / .14)
        for g in list(v.groups): o.vertex_groups[g.group].add([v.index], g.weight * (1 - f), 'REPLACE')
        for sd, w in (('l', l), ('r', 1 - l)):
            for nm, u in (('thigh_', 1 - c), ('calf_', c)):
                g = o.vertex_groups[nm + sd]; old = next((x.weight for x in v.groups if x.group == g.index), 0); g.add([v.index], old + f * w * u, 'REPLACE')
    return o


def luar(o, dalam, t=.007):
    """kain o selalu di luar pakaian dalam (setelah pose)"""
    m = o.modifiers.new('luar', 'SHRINKWRAP'); m.target = dalam; m.wrap_method = 'NEAREST_SURFACEPOINT'; m.wrap_mode = 'OUTSIDE'; m.offset = t
    with bpy.context.temp_override(object=o):
        while o.modifiers[1] != m: bpy.ops.object.modifier_move_up(modifier='luar')
    return o


def gembung(o, t=.007):
    m = o.modifiers.new('gembung', 'DISPLACE'); m.strength = t; m.mid_level = 0; return o


def peci(b, r, m, t=.085):
    P = titik_mentah(b); P = P[kulit_saja(b)]; zt = P[:, 2].max(); q = P[(P[:, 2] > zt - .075) & (P[:, 2] < zt - .05)]; cy = (q[:, 1].min() + q[:, 1].max()) / 2; ry = (q[:, 1].max() - q[:, 1].min()) / 2 + .012; rx = (q[:, 0].max() - q[:, 0].min()) / 2 + .012; o = A.bubut([(1, 0), (.985, t * .5), (.95, t), (.9, t + .006), (0, t - .004)], 40, m, 'peci', tutup=False); o.scale = (rx, ry, 1); o.location = (0, cy, zt - .068); o.rotation_euler = (math.radians(-5), 0, 0); bpy.context.view_layer.update(); o.data.transform(o.matrix_world); o.matrix_world = Matrix.Identity(4); g = o.vertex_groups.new(name='head'); g.add(range(len(o.data.vertices)), 1, 'REPLACE'); a = o.modifiers.new('rangka', 'ARMATURE'); a.object = r; o.parent = r; return o


def tempel(o, r, tulang):
    """benda kaku ikut satu tulang"""
    bpy.context.view_layer.update(); o.data.transform(o.matrix_world); o.matrix_world = Matrix.Identity(4); g = o.vertex_groups.new(name=tulang); g.add(range(len(o.data.vertices)), 1, 'REPLACE'); a = o.modifiers.new('rangka', 'ARMATURE'); a.object = r; o.parent = r; return o


def ransel(b, r, warna='#26282e'):
    m = A.bahan('ransel' + warna, warna, .75, benjol=.2); sp = r.matrix_world @ r.data.bones['spine_02'].head_local; bh = r.matrix_world @ r.data.bones['upperarm_l'].head_local; P = titik_mentah(b); P = P[kulit_saja(b)]; sk = bh.z / 1.38; q = P[(abs(P[:, 2] - sp.z - .1 * sk) < .06) & (abs(P[:, 0]) < .1)]; yb = q[:, 1].max(); x0 = bh.x * .56
    a = A.kotak((.3 * sk, .15 * sk, .42 * sk), (0, yb + .085 * sk, sp.z + .08 * sk), m, .05 * sk, 4); c = A.kotak((.24 * sk, .06 * sk, .2 * sk), (0, yb + .175 * sk, sp.z), m, .028 * sk, 3); o = [a, c]
    for s in (-1, 1):
        f = P[(abs(P[:, 0] - s * x0) < .02) & (P[:, 2] > sp.z - .12) & (P[:, 2] < bh.z + .07)]; zt = f[:, 2].max(); pts = [(s * x0 * 1.1, yb + .03, sp.z - .09 * sk)]
        for z in np.linspace(sp.z - .05 * sk, zt - .025, 6): h = f[abs(f[:, 2] - z) < .02]; pts.append((s * x0, h[:, 1].min() - .02, z))
        t = f[np.argmax(f[:, 2])]; pts += [(s * x0, t[1], zt + .022), (s * x0, yb + .02, zt - .03), (s * x0 * .9, yb + .05, sp.z + .24 * sk)]; o.append(A.pipa(pts, .012, m, 6))
    bpy.context.view_layer.update(); g = A.gabung(o, 'ransel'); return tempel(g, r, 'spine_02')
