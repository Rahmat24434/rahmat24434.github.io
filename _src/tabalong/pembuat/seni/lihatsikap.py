"""lihatsikap.py <nama> <keluaran.png> [kode...]: lembar contoh sikap2 (pandangan serong)"""
import sys, os, math; NM, KE, KD = sys.argv[1], sys.argv[2], sys.argv[3:]; SENI = '/home/claude/tabalong/seni'; sys.path.insert(0, SENI)
src = open(SENI + '/orang.py').read(); sys.argv = ['orang.py', NM, '/tmp/or3d']; NS = {'__name__': 'orang', '__file__': SENI + '/orang.py'}
exec(compile(src.split("for nm, d, alt, f in F:")[0], SENI + '/orang.py', 'exec'), NS)
import bpy, sikap2; from mathutils import Vector
s, r, b, K, kk, al, A = NS['s'], NS['r'], NS['b'], NS['K'], NS['kk'], NS['al'], NS['A']; S2 = sikap2.buat(K, r, NS['ay']); L = [(k, i, *q) for k in (KD or S2) for i, q in enumerate(S2[k])]
s.cycles.samples = 6; s.render.film_transparent = False; al.is_shadow_catcher = False; from PIL import Image as I_; W = 190; H = 220; n = len(L); kol = min(8, n); lb = I_.new('RGB', (kol * W, math.ceil(n / kol) * H)); 
for j, (k, i, alt, f) in enumerate(L):
    f(); r.location = (0, 0, 0); r.rotation_euler.z = math.radians(38); bpy.context.view_layer.update(); r.location.z = -K.alas(kk); bpy.context.view_layer.update(); q = NS['alat_tangan'](alt, i) if alt else []
    for c in [x for x in bpy.data.objects if x.type == 'CAMERA']: bpy.data.objects.remove(c)
    A.kamera((0, 0, .85), 2.05, 16, 0, 40, px=(W, H)); s.render.image_settings.file_format = 'PNG'; s.render.filepath = '/tmp/ls.png'; bpy.ops.render.render(write_still=True); lb.paste(I_.open('/tmp/ls.png').convert('RGB'), ((j % kol) * W, (j // kol) * H)); [bpy.data.objects.remove(x) for x in q]
lb.save(KE); print('selesai', n, [f'{k}{i}' for k, i, *_ in L])
