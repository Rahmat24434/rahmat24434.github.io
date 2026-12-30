"""seragam.py: petugas, pelajar, jemaah, dan pedagang (dijalankan di dalam pemeran.py lewat exec).
Warna seragam mengikuti yang umum dilihat warga; lambang resmi tidak ditiru, hanya papan nama dan lencana polos."""
import os as _os
from PIL import Image as _Im, ImageDraw as _Dr


TANPA_TOPI = []                                                    # diisi saat tokoh naik motor: helm menggantikan topi


class Lukis:
    """melukis pola langsung di permukaan baju; satuan meter pada badan berdiri (x kanan, z tinggi)"""
    def __init__(s, o, warna):
        n = len(o.data.vertices); c = np.empty(n * 3, 'f'); o.data.vertices.foreach_get('co', c); M = np.array(o.matrix_world); P = c.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]
        s.x0, s.z0 = P[:, 0].min(), P[:, 2].min(); s.x1, s.z1 = P[:, 0].max(), P[:, 2].max(); s.k = 360; s.im = _Im.new('RGB', (max(4, int((s.x1 - s.x0) * s.k)), max(4, int((s.z1 - s.z0) * s.k))), warna); s.d = _Dr.Draw(s.im); s.P = P
    def t(s, x, z): return ((x - s.x0) * s.k, (s.z1 - z) * s.k)
    def kotak(s, xa, za, xb, zb, w): a, b = s.t(min(xa, xb), max(za, zb)), s.t(max(xa, xb), min(za, zb)); s.d.rectangle([*a, *b], fill=w); return s
    def poli(s, L, w): s.d.polygon([s.t(*p) for p in L], fill=w); return s
    def garis(s, L, w, t=.006): s.d.line([s.t(*p) for p in L], fill=w, width=max(1, round(t * s.k)), joint='curve'); return s
    def bulat(s, x, z, r, w): a, b = s.t(x - r, z + r), s.t(x + r, z - r); s.d.ellipse([*a, *b], fill=w); return s


def cetak(o, depan, belakang=None, gelap=.3, kasar=.75, lantai_=.42, atas_=1.12):
    """pasang lukisan ke baju: lipatan aslinya tetap terlihat"""
    f = []
    for i, l in enumerate((depan, belakang or depan)): p = f'/tmp/ctk_{_os.getpid()}_{o.name}_{i}.png'.replace(' ', '_'); l.im.save(p); f.append(bpy.data.images.load(p))
    for s_ in o.material_slots:
        m = s_.material
        if not m or not m.use_nodes: continue
        n = m.node_tree.nodes; L = m.node_tree.links; b = next((x for x in n if x.type == 'BSDF_PRINCIPLED'), None)
        if not b: continue
        bc = b.inputs['Base Color']; src = bc.links[0].from_socket if bc.is_linked else None; [L.remove(l) for l in list(b.inputs['Roughness'].links)]; b.inputs['Roughness'].default_value = kasar
        ko = n.new('ShaderNodeTexCoord'); sp = n.new('ShaderNodeSeparateXYZ'); cb = n.new('ShaderNodeCombineXYZ'); L.new(ko.outputs['Generated'], sp.inputs[0]); L.new(sp.outputs[0], cb.inputs[0]); L.new(sp.outputs[2], cb.inputs[1]); T = []
        for g in f: t = n.new('ShaderNodeTexImage'); t.image = g; t.extension = 'EXTEND'; L.new(cb.outputs[0], t.inputs[0]); T.append(t.outputs[0])
        gt = n.new('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = .52; L.new(sp.outputs[1], gt.inputs[0]); mk = n.new('ShaderNodeMix'); mk.data_type = 'RGBA'; L.new(gt.outputs[0], mk.inputs['Factor']); L.new(T[0], mk.inputs[6]); L.new(T[1], mk.inputs[7]); w = mk.outputs[2]
        if src:
            mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs['Factor'].default_value = 1; bw = n.new('ShaderNodeRGBToBW'); r = n.new('ShaderNodeMapRange'); r.inputs['From Max'].default_value = gelap; r.inputs['To Min'].default_value = lantai_; r.inputs['To Max'].default_value = atas_; L.new(src, bw.inputs[0]); L.new(bw.outputs[0], r.inputs['Value']); c = n.new('ShaderNodeCombineColor'); [L.new(r.outputs[0], c.inputs[i]) for i in range(3)]; L.new(c.outputs[0], mx.inputs[6]); L.new(w, mx.inputs[7]); w = mx.outputs[2]
        L.new(w, bc)
    return o


def polos(o, warna, kasar=.86):
    """kain rok polos tanpa corak bawaan"""
    m = A.bahan('polos' + warna, warna, kasar, benjol=.04); [setattr(x, 'material', m) for x in o.material_slots]; return o


def ukur(b, r):
    """tinggi bahu, pinggul, lutut, dan setengah lebar bahu"""
    h = lambda n: r.matrix_world @ r.data.bones[n].head_local; a = h('upperarm_l'); return a.z, h('pelvis').z, h('calf_l').z, abs(a.x)


def lingkar_kepala(b, d0=.10, d1=.07):
    P0 = K.titik_mentah(b); im = b.vertex_groups['helper-l-eye'].index; mt = float(np.mean([P0[v.index][2] for v in b.data.vertices if any(x.group == im for x in v.groups)]))
    P = P0[K.kulit_saja(b)]; zt = P[:, 2].max(); k = P[(P[:, 2] > zt - d0) & (P[:, 2] < zt - d1)]; zt = max(zt, mt + .114); return (k[:, 1].min() + k[:, 1].max()) / 2, (k[:, 0].max() - k[:, 0].min()) / 2 + .014, (k[:, 1].max() - k[:, 1].min()) / 2 + .014, zt


def _lidah(rx, ry, cy, z, m, panjang=.050, miring=.30, buka=66):
    """lidah topi: setengah lingkaran di depan dahi"""
    import bmesh
    bm = bmesh.new(); V = []; N = 18
    for i in range(N + 1):
        a = math.radians(-buka + 2 * buka * i / N); u = math.cos(a * 90 / buka) ** .55; x, y = rx * math.sin(a), cy - ry * math.cos(a); V.append((bm.verts.new((x, y, z)), bm.verts.new((x * 1.03, y - panjang * u * .55, z - panjang * u * .55 * miring * .7)), bm.verts.new((x * 1.02, y - panjang * u, z - panjang * u * miring))))
    for i in range(N): [bm.faces.new((V[i][j], V[i][j + 1], V[i + 1][j + 1], V[i + 1][j])) for j in range(2)]
    o = A.dari_bm(bm, 'lidah', m, True); s_ = o.modifiers.new('t', 'SOLIDIFY'); s_.thickness = .004; return o


def topi_pet(b, r, w, pita='#1c1613', lidah='#141210', lencana='#d9b04a', naik=0):
    """topi dinas berlidah"""
    if TANPA_TOPI: return []
    cy, rx, ry, zt = lingkar_kepala(b); z = zt - .072 + naik; m = A.bahan('topi' + w, w, .7); p = A.bahan('pita' + pita, pita, .6); hh = A.bahan('lidah' + lidah, lidah, .18, lapis=.7); q = []
    a = A.bubut([(1.0, .0), (1.02, .004), (1.02, .036), (1.0, .04)], 40, p, 'pitatopi', tutup=False); a.scale = (rx, ry, 1); a.location = (0, cy, z); q.append(a)
    c = A.bubut([(1.01, .036), (1.17, .052), (1.30, .072), (1.31, .080), (1.20, .092), (.7, .104), (0, .106)], 40, m, 'puncaktopi', tutup=False); c.scale = (rx, ry * .98, 1); c.location = (0, cy + .004, z); c.rotation_euler = (math.radians(6), 0, 0); q.append(c)
    q.append(_lidah(rx, ry, cy, z + .006, hh)); q.append(A.kotak((.03, .008, .034), (0, cy - ry - .004, z + .046), A.bahan('lencana' + lencana, lencana, .3, .9), .004)); return [K.tempel(x, r, 'head') for x in q]


def topi_lapangan(b, r, w, tepi=None):
    """topi berlidah pendek yang dipakai di lapangan"""
    if TANPA_TOPI: return []
    cy, rx, ry, zt = lingkar_kepala(b); z = zt - .072; m = A.bahan('topil' + w, w, .85); c = A.bubut([(1.0, 0), (1.03, .01), (1.02, .05), (.96, .078), (.80, .094), (0, .100)], 36, m, 'topil', tutup=False); c.scale = (rx, ry, 1); c.location = (0, cy + .004, z); return [K.tempel(x, r, 'head') for x in (c, _lidah(rx, ry, cy, z + .008, m if not tepi else A.bahan('topit' + tepi, tepi, .8), .060, .24, 60))]


def baret(b, r, w):
    if TANPA_TOPI: return []
    cy, rx, ry, zt = lingkar_kepala(b); z = zt - .078; m = A.bahan('baret' + w, w, .92, benjol=.1); c = A.bubut([(1.0, 0), (1.03, .006), (1.04, .018), (1.26, .036), (1.30, .050), (1.05, .070), (.5, .082), (0, .084)], 40, m, 'baret', tutup=False); c.scale = (rx, ry, 1); c.location = (-.012, cy + .004, z); c.rotation_euler = (math.radians(-6), math.radians(-13), 0); l = A.kotak((.026, .008, .03), (.04, cy - ry - .002, z + .032), A.bahan('lencanab', '#d9b04a', .3, .9), .004); return [K.tempel(x, r, 'head') for x in (c, l)]


def helm_kerja(b, r, w):
    if TANPA_TOPI: return []
    cy, rx, ry, zt = lingkar_kepala(b); h = A.bubut([(1.24, 0), (1.22, .008), (1.04, .014), (1.02, .03), (.95, .075), (.76, .115), (.4, .138), (0, .145)], 36, A.bahan('helmk' + w, w, .25, lapis=.6), 'helm', tutup=False); h.scale = (rx, ry, 1); h.location = (0, cy + .006, zt - .084); h.rotation_euler = (math.radians(-7), 0, 0); return [K.tempel(h, r, 'head')]


def helm_api(b, r, w='#e8c21c'):
    """helm pemadam: pinggiran belakang lebar, jambul tengah, pelat depan, pelindung muka terangkat"""
    if TANPA_TOPI: return []
    cy, rx, ry, zt = lingkar_kepala(b); m = A.bahan('helma' + w, w, .22, lapis=.8); z = zt - .086; h = A.bubut([(1.42, -.006), (1.40, .004), (1.10, .016), (1.05, .034), (.98, .082), (.78, .124), (.4, .150), (0, .156)], 40, m, 'helmapi', tutup=False); h.scale = (rx, ry * 1.10, 1); h.location = (0, cy + .018, z); h.rotation_euler = (math.radians(-8), 0, 0)
    j = A.gabung([A.pipa([(0, cy - ry * .72, z + .118), (0, cy - ry * .2, z + .160), (0, cy + ry * .4, z + .164), (0, cy + ry * 1.0, z + .110)], .011, m)], 'jambul'); p = A.kotak((.052, .010, .058), (0, cy - ry - .010, z + .066), A.bahan('pelatapi', '#c9ced4', .25, .9), .008, 3, (math.radians(-16), 0, 0)); return [K.tempel(x, r, 'head') for x in (h, j, p)]


def caping(b, r):
    """tanggui: topi lebar dari daun nipah"""
    P = K.titik_mentah(b); P = P[K.kulit_saja(b)]; zt = P[:, 2].max(); k = P[(P[:, 2] > zt - .1) & (P[:, 2] < zt - .07)]; cy = (k[:, 1].min() + k[:, 1].max()) / 2; m = A.bahan('tanggui', '#c9a35c', .85, bercak=.5, skala=16, serat=(1, 1, 5), warna2='#8b6a30', benjol=.5); h = A.bubut([(.29, -.02), (.285, -.012), (.2, .045), (.1, .095), (.03, .125), (0, .13)], 40, m, 'tanggui', tutup=False); h.location = (0, cy + .012, zt - .010); h.rotation_euler = (math.radians(-9), 0, 0); s_ = h.modifiers.new('t', 'SOLIDIFY'); s_.thickness = .006; return [K.tempel(h, r, 'head')]


def sabuk(b, r, w='#17140f', z_=None, t=.045, baju=None):
    """ikat pinggang dengan kepala logam, melingkar di luar kemeja"""
    bz, pg, lt, bx = ukur(b, r); z = z_ or pg + .085; P = K.titik_mentah(b); P = P[K.kulit_saja(b)]
    if baju: n = len(baju.data.vertices); c_ = np.empty(n * 3, 'f'); baju.data.vertices.foreach_get('co', c_); M_ = np.array(baju.matrix_world); P = c_.reshape(-1, 3) @ M_[:3, :3].T + M_[:3, 3]
    k = P[(abs(P[:, 2] - z) < .03) & (abs(P[:, 0]) < bx)]; cy = (k[:, 1].min() + k[:, 1].max()) / 2; rx = k[:, 0].max() + .012; ry = (k[:, 1].max() - k[:, 1].min()) / 2 + .014; a = A.bubut([(1.0, -t / 2), (1.02, -t / 2), (1.02, t / 2), (1.0, t / 2)], 44, A.bahan('sabuk' + w, w, .4, lapis=.4), 'sabuk', tutup=False); a.scale = (rx, ry, 1); a.location = (0, cy, z); g = A.kotak((.05, .012, t * .9), (0, cy - ry * 1.03, z), A.bahan('kepalasabuk', '#c9a94a', .3, .9), .004); return [K.tempel(x, r, 'pelvis') for x in (a, g)]


def _hias_dinas(l, bz, bx, nama='#1b1a18', pangkat='#1b1a18', lencana='#d8b04c'):
    """papan nama, lencana, tanda pangkat, kancing"""
    l.kotak(-.115, bz - .125, -.040, bz - .148, nama).kotak(-.108, bz - .132, -.047, bz - .140, '#e9e4d6').bulat(.076, bz - .118, .017, lencana).kotak(.044, bz - .150, .112, bz - .166, '#c94a2e')
    for t in (-1, 1): l.poli([(t * .075, bz + .062), (t * .135, bz + .040), (t * .150, bz + .012), (t * .088, bz + .034)], pangkat).garis([(t * .118, bz + .046), (t * .126, bz + .022)], lencana, .008)
    l.garis([(0, bz + .03), (0, l.z0)], '#8d7a58', .004); [l.bulat(0, bz - .01 - i * .085, .0065, '#efe6cf') for i in range(6)]; return l


def _rompi(l, bz, pg, bx, w='#c8ec2e', pita='#e6e9ea', tepi='#1d3b72', belakang=False):
    """rompi pantul: badan depan, celah tengah, dua pita mendatar dan dua pita tegak"""
    a = bx * .92; z0 = pg + .03; l.poli([(-a, z0), (a, z0), (a * .98, bz - .10), (a * .62, bz + .075), (.050, bz + .085), (.035 if not belakang else .05, bz - .02 if not belakang else bz + .06), (-.035 if not belakang else -.05, bz - .02 if not belakang else bz + .06), (-.050, bz + .085), (-a * .62, bz + .075), (-a * .98, bz - .10)], w)
    for t in (-1, 1): l.kotak(t * a * .62 - .018, z0, t * a * .62 + .018, bz + .08, pita)
    for z in (z0 + .075, z0 + .215): l.kotak(-a, z - .022, a, z + .022, pita)
    if not belakang: l.garis([(0, z0), (0, bz - .02)], tepi, .008)
    else: l.kotak(-.12, bz - .055, .12, bz - .115, tepi).kotak(-.105, bz - .072, .105, bz - .098, '#f2f4f4')
    return l


def dinas(baju, celana, topi, umur=.46, kl='young_asian_male', w=SAWO, rompi=None, hias=None, rb='short04', sepatu='toigo_ankle_boots_male', berat=.52, sb='#17140f', otot=.56, wsep='#17150f'):
    """petugas lelaki: kemeja dinas, celana, sabuk, sepatu"""
    b, r, o = dasar(1, umur, kl, w, berat=berat, tinggi=.52, otot=otot); c = K.pakai(b, 'toigo_wool_pants'); K.tekstur_warna(c, celana, .22); t = K.pakai(b, 'elvs_male_shirt_untucked_bd1'); K.gembung(t, .006); f = K.pakai(b, sepatu); K.tekstur_warna(f, wsep, .5); bz, pg, lt, bx = ukur(b, r); d, bl = Lukis(t, baju), Lukis(t, baju); _hias_dinas(d, bz, bx, *(hias or ()))
    if rompi: _rompi(d, bz, pg, bx, *rompi); _rompi(bl, bz, pg, bx, *rompi, belakang=True)
    cetak(t, d, bl, .22); potong_atas(c, b, pg + .06); q = [c, t, f, rambut(b, rb)] + (sabuk(b, r, sb, baju=t) if sb and not rompi else []); return b, r, o + q + topi(b, r), [f, b]


def terusan(warna, lukis=None, topi=None, umur=.5, w=GELAP, gelap=.30, rb='short04', sepatu='toigo_ankle_boots_male', wsep='#191713', kl='middleage_asian_male', berat=.55):
    """petugas berbaju terusan (pemadam, listrik, tentara)"""
    b, r, o = dasar(1, umur, kl, w, berat=berat, tinggi=.52, otot=.62); c = K.pakai(b, 'male_worksuit01'); K.gembung(c, .008); f = K.pakai(b, sepatu); K.tekstur_warna(f, wsep, .5); m = ukur(b, r); d, bl = Lukis(c, warna), Lukis(c, warna)
    if lukis: lukis(d, m, False); lukis(bl, m, True)
    cetak(c, d, bl, gelap); return b, r, o + [c, f, rambut(b, rb)] + (topi(b, r) if topi else []), [f, b]


def _lengan(l, bz, bx, jarak, w, t=.034, pj=.075):
    """pita melingkar di lengan: tegak lurus arah lengan pada badan berdiri tegap (lengan turun ~45 derajat)"""
    for s_ in (-1, 1): x, z = s_ * (bx + jarak * .70), bz - jarak * .71; u, v = s_ * .71 * pj, .70 * pj; a, c = s_ * .70 * t / 2, -.71 * t / 2; l.poli([(x - u + a, z - v + c), (x + u + a, z + v + c), (x + u - a, z + v - c), (x - u - a, z - v - c)], w)


def _api(l, m, blk):
    bz, pg, lt, bx = m; k, p = '#f3e13a', '#d9dee0'
    for z in (pg + .10, pg + .30): l.kotak(-bx * 1.0, z - .034, bx * 1.0, z + .034, k).kotak(-bx * 1.0, z - .014, bx * 1.0, z + .014, p)
    for t in (-1, 1): l.kotak(t * .02, .20, t * .24, .268, k).kotak(t * .02, .22, t * .24, .248, p).kotak(t * bx * .5 - .016, pg + .12, t * bx * .5 + .016, bz + .06, k)
    for j in (.16, .40): _lengan(l, bz, bx, j, k, .060); _lengan(l, bz, bx, j, p, .024)
    if blk: l.kotak(-.13, bz - .03, .13, bz - .10, '#1b1d20').kotak(-.115, bz - .048, .115, bz - .082, '#f4f4ee')
    else: l.garis([(0, .5 * bz), (0, bz)], '#2a2523', .014).kotak(-.12, bz - .10, -.045, bz - .125, '#1b1d20')


def _listrik(l, m, blk):
    bz, pg, lt, bx = m
    for z in (pg + .14, pg + .30): l.kotak(-bx, z - .022, bx, z + .022, '#ff9a2e').kotak(-bx, z - .009, bx, z + .009, '#eef1f1')
    for t in (-1, 1): l.kotak(t * bx * .5 - .016, pg + .1, t * bx * .5 + .016, bz + .06, '#ff9a2e').kotak(t * .02, .26, t * .24, .30, '#eef1f1')
    if not blk: l.kotak(.045, bz - .10, .115, bz - .125, '#f4d21c').kotak(-.12, bz - .10, -.045, bz - .125, '#f2f3f3')


def _loreng(l, m, blk):
    g = __import__('random').Random(7 + blk); W, H = l.im.size
    for w, n, u in (('#6f6a3c', 150, 34), ('#2b3420', 150, 28), ('#8c8054', 90, 22), ('#20281a', 70, 14)):
        for _ in range(int(n * W * H / 200000)):
            x, y = g.uniform(0, W), g.uniform(0, H)
            for _ in range(5): x += g.uniform(-u * .7, u * .7); y += g.uniform(-u * .5, u * .5); a, c = g.uniform(.4, 1) * u, g.uniform(.25, .6) * u; l.d.ellipse([x - a, y - c, x + a, y + c], fill=w)
    bz, pg, lt, bx = m
    if not blk: l.kotak(-.115, bz - .105, -.035, bz - .126, '#1c2117').kotak(.035, bz - .105, .115, bz - .126, '#1c2117')
    l.kotak(-bx * .95, pg + .058, bx * .95, pg + .104, '#23261c')


def _relawan(l, m, blk):
    bz, pg, lt, bx = m; l.kotak(-9, -9, 9, pg + .09, '#23262c')
    for t in (-1, 1): l.kotak(t * .02, .20, t * .24, .262, '#f3e13a').kotak(t * .02, .22, t * .24, .244, '#d9dee0')
    if blk: l.kotak(-.12, bz - .05, .12, bz - .11, '#f4f1e8')
    else: l.kotak(.035, bz - .09, .115, bz - .125, '#f4f1e8')


def petugas_p(kr, baju, celana, topi=None, umur=.44, hias=None, rompi=None, tambah=(), rok=False, sepatu='shoes05', kaca=False):
    """petugas perempuan berkerudung"""
    b, r, o = dasar(0, umur, 'young_asian_female', KUNING, berat=.44, tinggi=.5); s_ = K.pakai(b, 'toigo_long_full_skirt' if rok else 'toigo_wool_pants'); polos(s_, celana) if rok else K.tekstur_warna(s_, celana, .3); t = K.pakai(b, 'janexx_old_female_sweater'); K.gembung(t, .012); f = K.pakai(b, sepatu); sepatu == 'shoes05' and K.tekstur_warna(f, '#1b1c1f', .7); bz, pg, lt, bx = ukur(b, r); d, bl = Lukis(t, baju), Lukis(t, baju); _hias_dinas(d, bz - .06, bx, *(hias or ()))
    if rompi: _rompi(d, bz, pg, bx, *rompi); _rompi(bl, bz, pg, bx, *rompi, belakang=True)
    cetak(t, d, bl, .4); k = K.luar(K.kerudung(b, r, A.bahan('kr' + kr, kr, .85, benjol=.05), .20), t); potong_atas(s_, b, pg + .02); q = [s_, t, f, k] + [K.pakai(b, x) for x in tambah]
    if kaca: q.append(K.pakai(b, 'kwnet_at_optical_glasses'))
    return b, r, o + q + (topi(b, r) if topi else []), [f, b]


def pelajar(jk, umur, bawah, baju='#f6f5f0', kr='#f7f5f0', dasi=None, tas='#1f3f8a', topi=None, hasduk=False, pendek=False):
    """siswa SMP, SMA, atau pramuka"""
    b, r, o = dasar(jk, umur, 'young_asian_male' if jk else 'young_asian_female', KUNING if not jk else SAWO, berat=.42, tinggi=.5); m = ukur(b, r); bz, pg, lt, bx = m
    def lukis(d, blk):
        if not blk:
            if dasi: d.poli([(-.013, bz + .045), (.013, bz + .045), (.022, bz - .16), (0, bz - .20), (-.022, bz - .16)], dasi)
            d.kotak(.036, bz - .085, .098, bz - .150, '#e9e6dc' if baju[1] == 'f' else '#9a7646').kotak(.048, bz - .100, .084, bz - .106, dasi or '#6b4a26'); d.kotak(-.1, bz - .08, -.04, bz - .098, '#2a2f3a')
        if hasduk: [d.poli([(t * .075, bz + .07), (t * .105, bz + .05), (t * .010, bz - .10), (0, bz - .07)], '#f4f2ee' if t < 0 else '#cf2027') for t in (-1, 1)]; not blk and d.kotak(-.012, bz - .075, .012, bz - .10, '#6b4a26').garis([(-.004, bz - .1), (-.03, bz - .2)], '#cf2027', .028).garis([(.004, bz - .1), (.028, bz - .19)], '#f4f2ee', .024)
        elif blk is None: pass
        return d
    if jk: c = K.pakai(b, 'elvs_male_trouser_short_1' if pendek else 'toigo_wool_pants'); K.tekstur_warna(c, bawah, .25); t = K.pakai(b, 'namuhekam_male_polo_shirt'); K.gembung(t, .006); f = K.pakai(b, 'shoes05'); cetak(t, lukis(Lukis(t, baju), False), lukis(Lukis(t, baju), True), .8); potong_atas(c, b, pg + .03); q = [c, t, f, rambut(b, _os.environ.get('RB', 'short02'))]
    else: c = polos(K.pakai(b, 'toigo_long_full_skirt'), bawah); t = K.pakai(b, 'janexx_old_female_sweater'); K.gembung(t, .010); f = K.pakai(b, 'shoes05'); cetak(t, lukis(Lukis(t, baju), False), lukis(Lukis(t, baju), True), .4); potong_atas(c, b, pg + .02); q = [c, t, f, K.luar(K.kerudung(b, r, A.bahan('kr' + kr, kr, .85), .20), t)]
    K.tekstur_warna(f, '#202226', .7)
    if tas: q.append(K.ransel(b, r, tas))
    return b, r, o + q + (topi(b, r) if topi else []), [f, b]


def jemaah(baju='#f7f6f1', sr='sarung1', pc='#f5f3ec', umur=.52, kl='middleage_asian_male', sajadah=None, w=SAWO, sulam='#c9c4b2'):
    """lelaki berbaju koko, sarung, dan peci"""
    kecil = umur < .25; b, r, o = dasar(1, umur, kl, w if not kecil else KUNING, berat=.5, tinggi=.5); t = K.pakai(b, 'elvs_male_shirt_untucked_bd1'); K.gembung(t, .014); bz, pg, lt, bx = ukur(b, r); d = Lukis(t, baju); d.kotak(-.036, bz + .05, .036, pg + .12, sulam).kotak(-.026, bz + .05, .026, pg + .13, baju); [d.garis([(0, z - .012), (.012, z), (0, z + .012), (-.012, z), (0, z - .012)], sulam, .004) for z in np.arange(pg + .16, bz, .05)]; [d.bulat(0, bz - .02 - i * .07, .006, '#e0d8bf') for i in range(5)]; cetak(t, d, Lukis(t, baju), .22, .8, .5)
    s_ = K.sarung(b, r, A.bahan(sr, gambar=TX + sr + '.png', kasar=.9, uvskala=(1.4, 2.2)), pg + .11); f = K.pakai(b, 'elvs_male_flip_flop_sandals1'); p = K.peci(b, r, A.bahan('peci' + pc, pc, .95, benjol=.1), .07 if pc[1] == 'f' else .085); q = [t, s_, f, p, rambut(b, 'short04', '#1a1613')]
    if sajadah:                                                     # sajadah terlipat di bahu kiri
        a = r.matrix_world @ r.data.bones['upperarm_l'].head_local; m = A.bahan('sajadah' + sajadah, sajadah, .95, benjol=.2); g = A.gabung([A.kotak((.085, .012, .30), (a.x * .78, a.y - .108, a.z - .085), m, .005), A.kotak((.085, .20, .014), (a.x * .78, a.y, a.z + .070), m, .006), A.kotak((.085, .012, .26), (a.x * .78, a.y + .108, a.z - .065), m, .005)], 'sajadah'); q.append(K.tempel(g, r, 'spine_03' if 'spine_03' in r.data.bones else 'spine_02'))
    return b, r, o + q, [f, b]


def bermukena(w='#f8f7f3', rok='#f8f7f3', umur=.48, renda='#dcd6c6', kl='middleage_asian_female'):
    """perempuan bermukena"""
    b, r, o = dasar(0, umur, kl, KUNING, berat=.5, tinggi=.45 if umur > .25 else .5); s_ = polos(K.pakai(b, 'toigo_long_full_skirt'), rok); t = polos(K.pakai(b, 'janexx_old_female_sweater'), w); K.gembung(t, .012); f = K.pakai(b, 'dressupdoc_sandals1'); g = K.MUKA.get('gaya') if K.MUKA else None
    if K.MUKA is not None: K.MUKA['gaya'] = 'instan'; K.MUKA['ciput'] = None
    k = K.luar(K.kerudung(b, r, A.bahan('mukena' + w, w, .82, benjol=.04), .62 if umur > .25 else .48, .055), t, .012); potong_atas(s_, b, pinggul(r) + .02); return b, r, o + [s_, t, f, k], [f, b]


def penjual_l(baju='#3b6ea5', celana='#3a3f47', cel='#c9352b', topi=None, umur=.5, w=GELAP):
    b, r, o = dasar(1, umur, 'middleage_asian_male', w, berat=.55, tinggi=.47); c = K.pakai(b, 'toigo_wool_pants'); bz, pg, lt, bx = ukur(b, r); lp = Lukis(c, celana); lp.kotak(-.17, 9, .17, lt + .12, cel); cetak(c, lp, Lukis(c, celana), .22); t = K.pakai(b, 'elvs_crude_t-shirt_male'); K.gembung(t, .006); d, bl = Lukis(t, baju), Lukis(t, baju); d.kotak(-.135, bz - .06, .135, -9, cel); [d.garis([(s_ * .11, bz - .06), (s_ * .07, bz + .09)], cel, .022) for s_ in (-1, 1)]; d.kotak(-.07, bz - .22, .07, bz - .30, '#a32318'); bl.garis([(-.2, pg + .13), (.2, pg + .13)], cel, .022); cetak(t, d, bl, .8); f = K.pakai(b, 'elvs_male_flip_flop_sandals1'); potong_atas(c, b, pg + .03); return b, r, o + [c, t, f, rambut(b, 'short04')] + (topi(b, r) if topi else []), [f, b]


def bakul_(kr='#b8482f', baju='#d9a441', cel='#2f7d6e'):
    b, r, o, kk = ibu(kr, baju, 'sasir1', .58, .6, .43); t = next(x for x in o if 'sweater' in x.name.lower()); return b, r, o + caping(b, r), kk


def tukang_sampah():
    """petugas kebersihan: baju kuning lengan panjang, rompi oranye, topi lebar, sepatu bot"""
    b, r, o = dasar(1, .56, 'middleage_asian_male', GELAP, berat=.48, tinggi=.46, otot=.52); c = K.pakai(b, 'toigo_wool_pants'); K.tekstur_warna(c, '#3a4048', .22); t = K.pakai(b, 'elvs_male_shirt_untucked_bd1'); K.gembung(t, .008); bz, pg, lt, bx = ukur(b, r); d, bl = Lukis(t, '#f2c51d'), Lukis(t, '#f2c51d'); _rompi(d, bz, pg, bx, '#ff7a1c', '#e9eced', '#8a3a0a'); _rompi(bl, bz, pg, bx, '#ff7a1c', '#e9eced', '#8a3a0a', belakang=True); [_lengan(x, bz, bx, .34, '#e9eced', .034) for x in (d, bl)]; cetak(t, d, bl, .22); f = K.pakai(b, 'toigo_ankle_boots_male'); K.tekstur_warna(f, '#1f2a22', .5); potong_atas(c, b, pg + .06); return b, r, o + [c, t, f, rambut(b, 'short04')] + caping(b, r), [f, b]


COKLAT, COKLATTUA = '#c3a878', '#4b3727'
DAFTAR.update({
    'polisi': lambda: dinas(COKLAT, COKLATTUA, lambda b, r: topi_pet(b, r, COKLATTUA, '#2a1d14'), .48, 'middleage_asian_male', hias=('#2a1d14', '#2a1d14')),
    'polantas': lambda: dinas(COKLAT, COKLATTUA, lambda b, r: topi_pet(b, r, '#f5f5f1', '#1a1714'), .42, rompi=('#c8ec2e', '#e6e9ea', '#1d3b72'), hias=('#2a1d14', '#2a1d14')),
    'polwan': lambda: petugas_p('#5a4433', COKLAT, COKLATTUA, lambda b, r: topi_pet(b, r, COKLATTUA, '#2a1d14', naik=.022), hias=('#2a1d14', '#2a1d14')),
    'damkar': lambda: terusan('#d9531c', _api, lambda b, r: helm_api(b, r, '#e9c31e'), .48, SAWO, .32),
    'relawan': lambda: terusan('#b3201f', _relawan, lambda b, r: helm_api(b, r, '#d8281e'), .40, SAWO, .32, 'short02', kl='young_asian_male', berat=.48),
    'satpol': lambda: dinas('#7d7a52', '#55543a', lambda b, r: topi_lapangan(b, r, '#55543a'), .45, hias=('#23231a', '#34331f', '#d8b04c')),
    'dishub': lambda: dinas('#a9bccb', '#1f2b45', lambda b, r: topi_pet(b, r, '#f3f4f4', '#1f2b45', '#12161f'), .5, 'middleage_asian_male', rompi=('#ff8a1e', '#e6e9ea', '#1f2b45'), hias=('#1f2b45', '#1f2b45')),
    'tni': lambda: terusan('#4b5a32', _loreng, lambda b, r: baret(b, r, '#2f5a34'), .5, GELAP, .34),
    'perawat': lambda: petugas_p('#2c8f88', '#46b3a8', '#2c8f88', None, .42, ('#f3f3ee', '#2c8f88', '#f3f3ee'), None, ('punkduck_stethoscope',)),
    'kebersihan': tukang_sampah,
    'bpbd': lambda: dinas('#e8741c', '#1f2b45', lambda b, r: topi_lapangan(b, r, '#1f2b45', '#e8741c'), .46, 'middleage_asian_male', hias=('#1f2b45', '#1f2b45')),
    'operator': lambda: dinas('#d3281f', '#24262c', lambda b, r: topi_lapangan(b, r, '#d3281f', '#f4f4f2'), .40, w=SAWO, hias=('#f4f4f2', '#1d4f9a'), sepatu='shoes05'),
    'satpam': lambda: dinas('#e6dbc0', COKLATTUA, lambda b, r: topi_lapangan(b, r, COKLATTUA), .52, 'middleage_asian_male', hias=('#2a1d14', COKLATTUA)),
    'parkir': lambda: dinas('#2f4f7d', '#31353c', lambda b, r: topi_lapangan(b, r, '#ff7a1c', '#2b2f36'), .52, 'middleage_asian_male', GELAP, rompi=('#ff7a1c', '#e6e9ea', '#7a2f08'), hias=('#1b1a18', '#2f4f7d'), sepatu='shoes05', wsep='#2b2d31'),
    'listrik': lambda: terusan('#5f7a94', _listrik, lambda b, r: helm_kerja(b, r, '#f6cf1d'), .46, SAWO, .32),
    'siswasmp': lambda: pelajar(1, .245, '#22356b', dasi='#22356b', tas='#24262c'), 'siswismp': lambda: pelajar(0, .245, '#22356b', dasi='#22356b', tas='#8a2f4a'),
    'siswasma': lambda: pelajar(1, .32, '#7f858c', dasi='#6d737a', tas='#1c1e22'), 'siswisma': lambda: pelajar(0, .32, '#7f858c', dasi='#6d737a', tas='#3f5b8c'),
    'pramuka': lambda: pelajar(1, .20, '#4a3020', '#b78b52', tas=None, hasduk=True, pendek=True, topi=lambda b, r: baret(b, r, '#4a3020')), 'pramukap': lambda: pelajar(0, .20, '#4a3020', '#b78b52', '#4a3020', tas=None, hasduk=True),
    'jamaah': lambda: jemaah(), 'jamaah2': lambda: jemaah('#5f9b92', 'sarung2', '#17171b', .40, 'young_asian_male', '#a8322c', sulam='#e6dfc4'), 'santri': lambda: jemaah('#f7f6f1', 'sarung2', '#17171b', .19, 'young_asian_male', None),
    'mukena': lambda: bermukena(), 'mukena2': lambda: bermukena('#f3c9d3', '#f3c9d3', .20, kl='young_asian_female'),
    'pedagang': lambda: penjual_l(topi=lambda b, r: topi_lapangan(b, r, '#2b2f36')), 'bakul': bakul_, 'pnsw': lambda: petugas_p('#a58b57', '#b8a06a', '#a58b57', None, .5, ('#2b2620', '#a58b57'), None, (), True, 'dressupdoc_sandals1'),
})
PENDEK |= {'siswismp', 'siswisma', 'pramukap', 'jamaah', 'jamaah2', 'santri', 'mukena', 'mukena2', 'bakul', 'pnsw'}
def benih_rata(n):
    """benih muka yang puncak kepalanya tidak lancip (untuk yang tidak bertopi)"""
    import random, wajah as W
    for i in range(60):
        q = f'{n}-{i}'; g = random.Random(f'wajah-{q}'); h = list(W.KEPALA); g.shuffle(h)
        if h[0] in ('round', 'square', 'rectangular') and h[1] not in ('diamond', 'triangular', 'oval'): return q
    return n


PRIA_S = ('polisi', 'polantas', 'damkar', 'relawan', 'satpol', 'dishub', 'tni', 'kebersihan', 'satpam', 'parkir', 'listrik', 'jamaah', 'jamaah2', 'pedagang', 'bpbd', 'operator')      # boleh berkumis atau berjenggot
BEBASWARNA = ('pedagang', 'bakul', 'jamaah', 'jamaah2', 'mukena2', 'santri')              # warna baju warga ini boleh bergeser
SERAGAM = ['polisi', 'polantas', 'polwan', 'damkar', 'relawan', 'satpol', 'dishub', 'tni', 'perawat', 'kebersihan', 'satpam', 'parkir', 'listrik', 'siswasmp', 'siswismp', 'siswasma', 'siswisma', 'pramuka', 'pramukap', 'jamaah', 'jamaah2', 'santri', 'mukena', 'mukena2', 'pedagang', 'bakul', 'pnsw', 'bpbd', 'operator']
