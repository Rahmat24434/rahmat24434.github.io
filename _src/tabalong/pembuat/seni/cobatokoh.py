import sys, math, bpy
sys.path.insert(0, '/home/claude/tabalong/seni')
import alat as A
s = A.bersih()
import tokoh as K
def bersihkan_lain(): pass
b, r = K.badan(1, .5, .5, .55, .45); K.kulit(b, 'toigo_light_skin_male_bronze', (.80, .60, .46))
p = K.pakai(b, 'namuhekam_male_polo_shirt'); K.tekstur_warna(p, '#c8352b'); c = K.pakai(b, 'toigo_wool_pants'); K.tekstur_warna(c, '#3a4252'); h = K.pakai(b, 'cortu_short_messy_hair', 'Hair'); f = K.pakai(b, 'elvs_male_flip_flop_sandals1')
b2, r2 = K.badan(0, .55, .4, .6, .42); K.kulit(b2, 'cutoff3d_indian_female_skin', (.95, .85, .76))
q = K.pakai(b2, 'toigo_long_full_skirt'); q2 = K.pakai(b2, 'toigo_fisherman_sweater'); K.tekstur_warna(q2, '#5b8f7b'); q3 = K.pakai(b2, 'dressupdoc_sandals1'); k = K.kerudung(b2, r2, A.bahan('kerudung', '#d8a35c', .85, benjol=.1))
from PIL import Image
A.lantai(-3, -3, 3, 3, 0, A.bahan('l', '#c9b9a2', .8)); A.langit('#a9cdf5', .9); A.matahari(4.2, (.55, .55, -1), '#ffe9c4', 4); A.kamera((.35, 0, .85), 2.3, 30, 40, px=(420, 420))
L = []
for i in range(8):
    if i < 6: K.langkah(r, i / 6); K.langkah(r2, i / 6 + .08)
    else: K.berdiri(r, i); K.berdiri(r2, i)
    r.location = (0, 0, 0); r2.location = (.75, 0, 0); r.rotation_euler.z = math.radians([90, 90, 90, 0, 0, 180, 0, 180][i]); r2.rotation_euler.z = math.radians([90, 90, 90, 0, 0, 180, 0, 180][i])
    bpy.context.view_layer.update(); r.location.z = -K.alas([f, b]); r2.location.z = -K.alas([q3, b2]); A.render(f'/tmp/tk{i}.png', 12); L.append(Image.open(f'/tmp/tk{i}.png').convert('RGB'))
im = Image.new('RGB', (1680, 840)); [im.paste(x, (i % 4 * 420, i // 4 * 420)) for i, x in enumerate(L)]; im.save('/tmp/t2.png')
