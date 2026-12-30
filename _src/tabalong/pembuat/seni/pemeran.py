"""Daftar tokoh Warung Banua. buat(nama) -> (rangka, [objek], [objek alas kaki])"""
import sys, math, bpy
sys.path.insert(0, '/home/claude/tabalong/seni')
import numpy as np
from mathutils import Vector, Matrix
import alat as A, tokoh as K
TX = A.SINI + '/tekstur/'


def potong_atas(o, b, z):
    """buang bagian celana/rok di atas z (tertutup baju)"""
    import bmesh
    P = K.titik_mentah(o); g = o.vertex_groups.new(name='sisa'); g.add([i for i in range(len(P)) if P[i, 2] < z], 1, 'REPLACE'); m = o.modifiers.new('potong', 'MASK'); m.vertex_group = 'sisa'
    with bpy.context.temp_override(object=o): 
        while o.modifiers[0] != m: bpy.ops.object.modifier_move_up(modifier='potong')


def pinggul(r): return (r.matrix_world @ r.data.bones['pelvis'].head_local).z


def mata(b): 
    e = K.pakai(b, 'low-poly', 'Eyes', 0); m = bpy.data.materials.new('mata'); m.use_nodes = True; n = m.node_tree.nodes; t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(K.D + 'eyes/materials/brown_eye.png', check_existing=True); m.node_tree.links.new(t.outputs[0], n['Principled BSDF'].inputs['Base Color']); n['Principled BSDF'].inputs['Roughness'].default_value = .15; e.data.materials.clear(); e.data.materials.append(m); return e


def alis(b, n='eyebrow004'):
    if K.MUKA: g = __import__('random').Random(f"alis-{K.MUKA['benih']}"); n = K.MUKA.get('alis') or g.choice(['eyebrow001', 'eyebrow004', 'eyebrow008', 'eyebrow012', 'mindfront_eyebrows_04', 'mindfront_eyebrows_06', 'mindfront_eyebrows_13', 'mindfront_eyebrows_14'] if n == 'eyebrow001' else ['eyebrow002', 'eyebrow005', 'eyebrow006', 'eyebrow011', 'eyebrow010', 'eyebrow003', 'mindfront_eyebrows_01', 'mindfront_eyebrows_02'])
    e = K.pakai(b, n, 'Eyebrows', 0); return e


def rambut(b, n, warna='#17120f', gelap=.6): n = K.MUKA.get('rambut') or n; warna = K.MUKA.get('wrambut') or warna; h = K.pakai(b, n, 'Hair'); K.RAMBUT_ = True; K.tekstur_warna(h, warna, gelap, kasar=.62); K.RAMBUT_ = False; return h


def dasar(jk, umur, kulit, warna, **k):
    if jk > .5 and umur > .3: k['otot'] = min(k.get('otot', .5), .42)
    if K.MUKA: g = __import__('random').Random(f"kulit-{K.MUKA['benih']}"); u = g.uniform(.86, 1.10); warna = K.MUKA.get('kulit') or tuple(min(1, c * u) for c in warna); kulit = K.MUKA.get('tekstur') or kulit
    b, r = K.badan(jk, umur, **k); K.kulit(b, kulit, warna); return b, r, [b, mata(b), alis(b, 'eyebrow009' if jk < .5 else 'eyebrow001')]


SAWO, KUNING, GELAP, TUA = (.80, .63, .50), (.92, .78, .66), (.66, .49, .37), (.72, .66, .62)


def julak(sr='sarung1', baju='#efece2', kopiah='#17171b'):
    b, r, o = dasar(1, .82, 'old_asian_male', TUA, berat=.55, tinggi=.4, otot=.45); t = K.pakai(b, 'elvs_male_shirt_untucked_bd1'); K.tekstur_warna(t, baju, .22); K.gembung(t, .02); s = K.sarung(b, r, A.bahan(sr, gambar=TX + sr + '.png', kasar=.9, uvskala=(1.4, 2.2)), pinggul(r) + .11); f = K.pakai(b, 'elvs_male_flip_flop_sandals1'); p = K.peci(b, r, A.bahan('peci' + kopiah, kopiah, .95, benjol=.1)); h = rambut(b, 'short04', '#8d8a86', .5); return b, r, o + [t, s, f, p, h], [f, b]


def ibu(kr='#d8a35c', baju='#3f7d6c', rok=None, umur=.62, berat=.62, tinggi=.42, kl='middleage_asian_female'):
    b, r, o = dasar(0, umur, kl, KUNING, berat=berat, tinggi=tinggi, otot=.4); s = K.pakai(b, 'toigo_long_full_skirt'); 
    if rok: K.tekstur_warna(s, '#ffffff', .4, gambar=TX + rok + '.png', uvsk=(5, 5)) if rok[0] != '#' else K.tekstur_warna(s, rok, .4)
    t = K.pakai(b, 'janexx_old_female_sweater'); K.tekstur_warna(t, baju, .4); K.gembung(t, .012); f = K.pakai(b, 'dressupdoc_sandals1'); k = K.luar(K.kerudung(b, r, A.bahan('kr' + kr, kr, .85, benjol=.08)), t); potong_atas(s, b, pinggul(r) + .02); return b, r, o + [s, t, f, k], [f, b]


def pemuda(baju='#2f6f9f', celana='jins', rb='short02', tas='#24262c', umur=.42, kl='young_asian_male', w=SAWO):
    b, r, o = dasar(1, umur, kl, w, berat=.45, tinggi=.5); c = K.pakai(b, 'male_casualsuit06'); f = K.pakai(b, 'shoes05'); 
    t = K.pakai(b, 'namuhekam_male_polo_shirt'); K.tekstur_warna(t, baju, .8); K.gembung(t, .006); h = rambut(b, rb); potong_atas(c, b, pinggul(r) + .03); q = [c, f, t, h]
    if tas: q.append(K.ransel(b, r, tas))
    return b, r, o + q, [f, b]


def anak(jk=1, bw='#a3151f', bj='#f4f2ec', kr=None, tas='#1f4fa8'):
    b, r, o = dasar(jk, .19, 'young_asian_male' if jk else 'young_asian_female', KUNING, berat=.5, tinggi=.5); q = []
    if jk: c = K.pakai(b, 'elvs_male_trouser_short_1'); K.tekstur_warna(c, bw, .3); q.append(c); t = K.pakai(b, 'elvs_crude_t-shirt_male'); K.tekstur_warna(t, bj, .8); potong_atas(c, b, pinggul(r) + .05); q += [t, rambut(b, 'short02')]
    else: c = K.pakai(b, 'toigo_long_full_skirt'); K.tekstur_warna(c, bw, .4); t = K.pakai(b, 'janexx_old_female_sweater'); K.tekstur_warna(t, bj, .4); K.gembung(t, .01); potong_atas(c, b, pinggul(r) + .02); q += [c, t, K.luar(K.kerudung(b, r, A.bahan('krputih', kr or '#f7f5f0', .85), .16), t)]
    f = K.pakai(b, 'elvs_male_flip_flop_sandals1' if jk else 'dressupdoc_sandals1'); q.append(f)
    if tas: q.append(K.ransel(b, r, tas))
    return b, r, o + q, [f, b]


def bapak(baju='#c8b27e', celana='#b39d6a', topi=None, gambar=None, umur=.6, rb='short02', kl='middleage_asian_male', peci=None, sepatu='shoes03'):
    b, r, o = dasar(1, umur, kl, SAWO, berat=.62, tinggi=.46); c = K.pakai(b, 'toigo_wool_pants'); K.tekstur_warna(c, celana, .22); t = K.pakai(b, 'elvs_male_shirt_untucked_bd1'); K.gembung(t, .006); K.tekstur_warna(t, baju, .22, gambar=TX + gambar + '.png' if gambar else None, uvsk=(4, 4)); f = K.pakai(b, sepatu); h = rambut(b, rb); potong_atas(c, b, pinggul(r) + .06); q = [c, t, f, h]
    if peci: q.append(K.peci(b, r, A.bahan('peci' + peci, peci, .95)))
    return b, r, o + q, [f, b]


def tambang():
    b, r, o = dasar(1, .5, 'middleage_asian_male', GELAP, berat=.55, tinggi=.5, otot=.6); c = K.pakai(b, 'toigo_wool_pants'); K.tekstur_warna(c, '#26324a', .35); t = K.pakai(b, 'elvs_male_shirt_untucked_bd1'); K.tekstur_warna(t, '#ff7a1a', .2); f = K.pakai(b, 'toigo_ankle_boots_male'); potong_atas(c, b, pinggul(r) + .06); q = [c, t, f, rambut(b, 'short04')]
    # helm dan pita pantul
    P = K.titik_mentah(b); P = P[K.kulit_saja(b)]; zt = P[:, 2].max(); k = P[(P[:, 2] > zt - .1) & (P[:, 2] < zt - .07)]; cy = (k[:, 1].min() + k[:, 1].max()) / 2; ry = (k[:, 1].max() - k[:, 1].min()) / 2 + .018; rx = (k[:, 0].max() - k[:, 0].min()) / 2 + .018; m = A.bahan('helm', '#f6f6f2', .25, lapis=.6)
    h = A.bubut([(1.22, 0), (1.2, .008), (1.02, .014), (1, .03), (.93, .075), (.74, .115), (.4, .138), (0, .145)], 36, m, 'helm', tutup=False); h.scale = (rx, ry, 1); h.location = (0, cy + .006, zt - .084); h.rotation_euler = (math.radians(-7), 0, 0); q.append(K.tempel(h, r, 'head')); return b, r, o + q, [f, b]


def nini():
    b, r, o = dasar(0, .92, 'old_asian_female', (.95, .86, .79), berat=.5, tinggi=.33, otot=.35); s = K.sarung(b, r, A.bahan('batik1', gambar=TX + 'batik1.png', kasar=.9, uvskala=(1.2, 1.6)), pinggul(r) + .11); t = K.pakai(b, 'janexx_old_female_sweater'); K.tekstur_warna(t, '#a8486a', .4); K.gembung(t, .02); f = K.pakai(b, 'dressupdoc_sandals1'); k = K.luar(K.kerudung(b, r, A.bahan('krnini', '#f1ead9', .85, benjol=.08)), t); return b, r, o + [s, t, f, k], [f, b]


def petani():
    b, r, o = dasar(1, .7, 'old_asian_male', (.62, .55, .50), berat=.42, tinggi=.42, otot=.55); c = K.pakai(b, 'elvs_male_trouser_short_1'); K.tekstur_warna(c, '#5b4a38', .3); t = K.pakai(b, 'elvs_male_shirt_untucked_bd1'); K.tekstur_warna(t, '#7f9fb8', .22); f = K.pakai(b, 'elvs_male_flip_flop_sandals1'); potong_atas(c, b, pinggul(r) + .06)
    P = K.titik_mentah(b); P = P[K.kulit_saja(b)]; zt = P[:, 2].max(); k = P[(P[:, 2] > zt - .1) & (P[:, 2] < zt - .07)]; cy = (k[:, 1].min() + k[:, 1].max()) / 2
    m = A.bahan('tanggui', '#c9a35c', .85, bercak=.5, skala=16, serat=(1, 1, 5), warna2='#8b6a30', benjol=.5); h = A.bubut([(.29, -.02), (.285, -.012), (.2, .045), (.1, .095), (.03, .125), (0, .13)], 40, m, 'tanggui', tutup=False); h.location = (0, cy + .012, zt - .022); h.rotation_euler = (math.radians(-9), 0, 0); s = h.modifiers.new('t', 'SOLIDIFY'); s.thickness = .006; return b, r, o + [c, t, f, K.tempel(h, r, 'head'), rambut(b, 'short04', '#8d8a86', .5)], [f, b]


def mahasiswi(kr='#7fb2d9', baju='#e9e4da', rok='#2f3f63'):
    b, r, o = dasar(0, .42, 'young_asian_female', KUNING, berat=.42, tinggi=.5); s = K.pakai(b, 'toigo_long_full_skirt'); K.tekstur_warna(s, rok, .4); t = K.pakai(b, 'janexx_old_female_sweater'); K.tekstur_warna(t, baju, .4); f = K.pakai(b, 'dressupdoc_sandals1'); k = K.luar(K.kerudung(b, r, A.bahan('kr' + kr, kr, .8, benjol=.05), .26), t); K.gembung(t, .012); potong_atas(s, b, pinggul(r) + .02); return b, r, o + [s, t, f, k, K.ransel(b, r, '#8c5a3c')], [f, b]


def ojek():
    b, r, o = dasar(1, .5, 'middleage_asian_male', SAWO, berat=.55, tinggi=.47); c = K.pakai(b, 'male_casualsuit05'); f = K.pakai(b, 'shoes05'); m = A.bahan('helmojek', '#1d8a4a', .2, lapis=.7); P = K.titik_mentah(b); P = P[K.kulit_saja(b)]; zt = P[:, 2].max(); k = P[(P[:, 2] > zt - .13) & (P[:, 2] < zt - .1)]; cy = (k[:, 1].min() + k[:, 1].max()) / 2
    h = A.bubut([(.128, -.012), (.134, 0), (.13, .05), (.108, .1), (.066, .132), (0, .145)], 36, m, 'helm', tutup=False); h.location = (0, cy + .010, zt - .098); h.scale = (.94, 1.06, 1); h.rotation_euler = (math.radians(-10), 0, 0); s = h.modifiers.new('t', 'SOLIDIFY'); s.thickness = .012; s.offset = -1; return b, r, o + [c, f, K.tempel(h, r, 'head'), rambut(b, 'short04')], [f, b]


def pemain_l():
    b, r, o = dasar(1, .46, 'young_asian_male', SAWO, berat=.5, tinggi=.5, otot=.55); c = K.pakai(b, 'toigo_wool_pants'); K.tekstur_warna(c, '#5a5a5e', .35); t = K.pakai(b, 'namuhekam_male_polo_shirt'); K.tekstur_warna(t, '#0f8c84', .8); K.gembung(t, .006); f = K.pakai(b, 'elvs_male_flip_flop_sandals1'); potong_atas(c, b, pinggul(r) + .02); return b, r, o + [c, t, f, rambut(b, 'short02')], [f, b]


def pemain_p():
    return ibu('#0f8c84', '#f3c14b', '#40434d', .44, .45, .47, 'young_asian_female')


def gadis(rb='long01', baju='female_casualsuit01', warna=None, umur=.42, wr='#17120f', w=KUNING, berat=.42):
    """perempuan muda tanpa kerudung (setelan CC0)"""
    b, r, o = dasar(0, umur, 'young_asian_female', w, berat=berat, tinggi=.5); c = K.pakai(b, baju); f = K.pakai(b, 'dressupdoc_sandals1')
    if warna: K.tekstur_warna(c, warna, .55)
    return b, r, o + [c, f, rambut(b, rb, wr)], [f, b]


def gadis2(rb, baju, rok, wr='#17120f', w=KUNING):
    b, r, o = dasar(0, .44, 'young_asian_female', w, berat=.42, tinggi=.5); s = K.pakai(b, 'toigo_long_full_skirt'); K.tekstur_warna(s, rok, .4) if rok[0] == '#' else K.tekstur_warna(s, '#ffffff', .4, gambar=TX + rok + '.png', uvsk=(5, 5)); t = K.pakai(b, 'janexx_old_female_sweater'); K.tekstur_warna(t, baju, .4); K.gembung(t, .008); f = K.pakai(b, 'dressupdoc_sandals1'); potong_atas(s, b, pinggul(r) + .02); return b, r, o + [s, t, f, rambut(b, rb, wr)], [f, b]


def lelaki(baju='#2f6f9f', celana='#3b3f46', rb='short02', gambar=None, umur=.45, w=SAWO, topi=None, setelan=None, otot=.55):
    b, r, o = dasar(1, umur, 'young_asian_male', w, berat=.48, tinggi=.52, otot=otot); f = K.pakai(b, 'shoes05')
    if setelan: c = K.pakai(b, setelan); return b, r, o + [c, f, rambut(b, rb)], [f, b]
    c = K.pakai(b, 'toigo_wool_pants'); K.tekstur_warna(c, celana, .3); t = K.pakai(b, 'elvs_male_shirt_untucked_bd1'); K.gembung(t, .006); K.tekstur_warna(t, baju, .22, gambar=TX + gambar + '.png' if gambar else None, uvsk=(4, 4)); potong_atas(c, b, pinggul(r) + .06); return b, r, o + [c, t, f, rambut(b, rb)], [f, b]


def gadis3(rb, baju, celana, wr='#17120f', w=KUNING, atas='janexx_old_female_sweater', kaki='shoes05', tambah=(), gelap=.4):
    """perempuan muda bercelana panjang"""
    b, r, o = dasar(0, .45, 'young_asian_female', w, berat=.43, tinggi=.5); s = K.pakai(b, 'toigo_wool_pants'); K.tekstur_warna(s, celana, .3); t = K.pakai(b, atas); K.tekstur_warna(t, baju, gelap); K.gembung(t, .008); f = K.pakai(b, kaki); potong_atas(s, b, pinggul(r) + .02); q = [s, t, f, rambut(b, rb, wr)]
    for x, wn in tambah: v = K.pakai(b, x); q.append(v); wn and K.tekstur_warna(v, wn, .5)
    return b, r, o + q, [f, b]


def guru(kr, baju, rok, kaca=False):
    b, r, o, k = ibu(kr, baju, rok, .45, .44, .5, 'young_asian_female')
    if kaca: o.append(K.pakai(b, 'kwnet_at_optical_glasses'))
    return b, r, o, k


DAFTAR = {
    'maya': lambda: gadis3('toigo_curled_under_bob', '#e0b23a', '#2f3440', '#1a1210', KUNING, tambah=[('punkduck_wireless_headset', None)]), 'intan': lambda: gadis3('toigo_curled_under_bob_with_bangs', '#e9efec', '#3f6d66', '#1c1410', KUNING, tambah=[('punkduck_stethoscope', None)]),
    'tari': lambda: gadis3('ponytail01', '#e26a2c', '#39424d', '#120d0b', SAWO, tambah=[('mindfront_patrol_cap', '#3b4a5c')]), 'wulan': lambda: guru('#e9a9b8', '#f3e6dc', 'sasir1'), 'galuh': lambda: gadis3('rehmanpolanski_hair_bun_brown', '#2f7fc4', '#22303f', '#1f1410', SAWO, 'toigo_basic_tucked_t-shirt'), 'yuni': lambda: guru('#2f4a78', '#c9d6e6', '#39404f', True),
    'risma': lambda: gadis2('elvs_reverse_french_braid_bun', '#5f8f4a', 'sasir2', '#17120f', SAWO), 'monika': lambda: gadis2('long01', '#9b2b35', 'sasir3', '#241712', KUNING),
    'pemain_l': pemain_l, 'pemain_p': pemain_p, 'nini': nini, 'julak': julak, 'julak2': lambda: julak('sarung2', '#8fa6b8', '#f3f1ea'), 'acil': lambda: ibu('#d8a35c', '#3f7d6c', 'sasir1'), 'acil2': lambda: ibu('#b23a55', '#d9b7a6', 'sasir2', .5, .5, .47, 'young_asian_female'), 'acil3': lambda: ibu('#5a6b3a', '#a65c2e', 'sasir3', .7, .72, .4),
    'rahmah': lambda: ibu('#f0cf7a', '#8fb7a8', '#5b4a6b', .42, .42, .5, 'young_asian_female'), 'nadia': lambda: ibu('#7d5aa6', '#e6d3ee', 'sasir2', .42, .44, .48, 'young_asian_female'), 'lina': lambda: ibu('#f5f7fa', '#7fb6d9', '#f0f3f7', .44, .45, .5, 'young_asian_female'),
    'sefa': lambda: gadis2('long01', '#a8322c', 'sasir3', '#17120f', KUNING), 'ratih': lambda: gadis2('ponytail01', '#c9683f', '#3f4a5e', '#2a1a12', SAWO), 'anang': lambda: lelaki('#6f8f4a', '#5b4a38', 'short01', None, .44, GELAP), 'rudi': lambda: lelaki(setelan='male_worksuit01', rb='short04', w=SAWO), 'salim': lambda: lelaki('#f2f0ea', '#2c3440', 'short02', 'sasir1', .47),
    'markus': lambda: lelaki('#b5482f', '#4a4f3a', 'short01', None, .44, GELAP), 'bimo': lambda: lelaki('#3f6fa8', '#8a7a5a', 'short04', None, .43, KUNING), 'pengantin_p': lambda: ibu('#f3e3b0', '#d8b24a', '#c99a2e', .43, .43, .5, 'young_asian_female'), 'pengantin_l': lambda: lelaki(setelan='male_elegantsuit01', rb='short02'),
    'utuh': pemuda, 'pemuda2': lambda: pemuda('#d2452f', rb='short01', tas=None, umur=.46, w=GELAP), 'anak': anak, 'anak2': lambda: anak(0), 'pns': bapak, 'pakrt': lambda: bapak('#ffffff', '#25262b', gambar='sasir3', umur=.68, peci='#17171b'), 'tambang': tambang, 'petani': petani, 'mahasiswi': mahasiswi, 'ojek': ojek,
}


PENDEK = {'wulan', 'yuni', 'risma', 'monika', 'rahmah', 'nadia', 'lina', 'pengantin_p', 'julak', 'julak2', 'nini', 'acil', 'acil2', 'acil3', 'mahasiswi', 'anak2', 'pemain_p'}  # langkah pendek: bersarung atau berrok


RUPA = {  # supaya tidak semua orang berwajah sama
    'maya': {'head/head-round': .7, 'mouth/mouth-scale-horiz-incr': .5, 'eyes/*-eye-corner2-up': .5}, 'intan': {'head/head-oval': .8, 'nose/nose-scale-horiz-decr': .5, 'chin/chin-height-incr': .4},
    'tari': {'head/head-rectangular': .5, 'cheek/*-cheek-bones-incr': .6, 'eyes/*-eye-scale-incr': .4}, 'wulan': {'head/head-round': .9, 'cheek/*-cheek-volume-incr': .6, 'eyes/*-eye-height2-decr': .4}, 'galuh': {'head/head-diamond': .6, 'cheek/*-cheek-bones-incr': .5, 'chin/chin-width-decr': .4},
    'yuni': {'head/head-oval': .6, 'eyes/*-eye-corner2-down': .5, 'mouth/mouth-scale-horiz-decr': .5}, 'risma': {'head/head-round': .5, 'nose/nose-scale-horiz-incr': .5, 'eyes/*-eye-scale-incr': .5}, 'monika': {'head/head-invertedtriangular': .6, 'eyes/*-eye-corner2-up': .7, 'nose/nose-scale-vert-incr': .3},
}


exec(open(A.SINI + '/seragam.py').read())


# benih muka dan ciri tiap tokoh (dipilih dari lembar contoh); warga ditulis 'nama~v' dengan v 0..7
MUKA = {}
exec(open(A.SINI + '/muka.py').read())


def buat(n):
    """n = nama tokoh, atau nama~v untuk warga ke-v (muka lain, warna baju digeser v langkah)"""
    import random, wajah as W
    d, _, v = n.partition('~'); K.RUPA = {}; K.TAMBAHAN.clear(); q = dict(MUKA.get(n) or MUKA.get(d, {})); g = random.Random('warga-' + n)
    if v:
        q = {**{k: x for k, x in q.items() if k in ('tekstur',)}, 'benih': (MUKA.get(n) or {}).get('benih', n), 'rona': int(v)}; pr = d in ('julak', 'julak2', 'utuh', 'pemuda2', 'pakrt', 'petani', 'pns', 'ojek', 'tambang', 'anak')
        if pr and d not in ('julak', 'julak2', 'anak'): q['rambut'] = g.choice(['short01', 'short02', 'short04', 'short02', 'short04']); q['bulu'] = g.choice([None, None, 'kumis', 'kumistipis', 'jenggot', None])
        if d in ('julak', 'julak2', 'petani'): q['bulu'] = g.choice([None, 'kumis', 'jenggotpanjang', 'jenggot', None])
        if d in ('pakrt', 'pns', 'tambang', 'ojek'): q['bulu'] = g.choice([None, 'kumis', 'kumistipis', 'jenggot', 'kumis'])
        if not pr: q['gaya'] = g.choice(['instan', 'segi', 'instan', 'bergo'] if d != 'anak2' else ['instan']); q['ciput'] = g.choice([None, '#2c2630', '#efe9dc', None])
        if d in ('pns', 'pakrt', 'acil', 'acil2', 'acil3', 'julak', 'mahasiswi') and g.random() < .3: q['kaca'] = 1
        if g.random() < .35: q['lalat'] = (g.choice((-1, 1)) * g.uniform(.018, .040), g.uniform(.3, .75))
    if d in SERAGAM and v:                                          # petugas dan pelajar: muka berganti, seragam tetap
        q = {'benih': n, 'rona': int(v) if d in BEBASWARNA else 0}; muda = d in ('polisi', 'tni', 'relawan', 'dishub', 'satpol')
        if d in PRIA_S: q['bulu'] = g.choice([None, None, 'kumistipis', 'kumis', None] if muda else [None, 'kumis', 'kumistipis', 'jenggot', None])
        if d == 'jamaah2': q['bulu'] = g.choice(['jenggotpanjang', 'jenggot', 'kumis', None])
        if d not in ('damkar', 'relawan', 'tni', 'listrik') and g.random() < .22: q['kaca'] = 1
        if g.random() < .3: q['lalat'] = (g.choice((-1, 1)) * g.uniform(.018, .040), g.uniform(.3, .75))
    q.setdefault('benih', d)
    if d in ('siswasma', 'siswasmp'): q['benih'] = benih_rata(n)
    K.MUKA = q; asli = A.bahan
    if q.get('rona'):
        def bahan(nama, warna='#888888', *a, **k):
            if nama.startswith('kr') and not k.get('gambar'): warna = K.putar_rona(warna, q['rona'])
            return asli(nama, warna, *a, **k)
        A.bahan = bahan
    try: b, r, o, kk = DAFTAR[d]()
    finally: A.bahan = asli
    tua = d in ('julak', 'julak2', 'nini', 'petani')
    if q.get('bulu'): x = W.bulu(b, r, q['bulu'], K, A, q.get('wbulu') or ('#c9c6c0' if tua else '#1a1512'), q.get('lebat', 1), q['benih']); x and o.append(x)
    if q.get('lalat'): x = W.tahilalat(b, r, K, A, q['lalat']); x and o.append(x)
    if q.get('kaca') and d not in ('yuni',): o.append(K.pakai(b, q['kaca'] if isinstance(q['kaca'], str) else g.choice(['kwnet_at_optical_glasses', 'spamrakuen_tbm_glasses_frames_01', 'frankyaye_glasses_library_male'])))
    o += K.TAMBAHAN; K.MUKA_KINI = q; return b, r, o, kk
