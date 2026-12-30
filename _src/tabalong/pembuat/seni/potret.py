"""potret.py <nama,nama~v,...> <folder> [raut,...] : potret 460x520 dengan raut p, pb, pd, pk"""
import sys, math, os, bpy
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import alat as A
s = A.bersih(); import tokoh as K, pemeran as P
ke = sys.argv[2]; os.makedirs(ke, exist_ok=True); RT = (sys.argv[3] if len(sys.argv) > 3 else 'p,pb,pd,pk').split(','); UK = int(os.environ.get('LEBAR', '460')); U = '/home/claude/tabalong/luar/mpfb2/src/mpfb/data/targets/expression/units/asian/'
SET = {'p': {}, 'pb': {'mouth-corner-puller': .95, 'mouth-open': .07, 'eye-left-slit': .25, 'eye-right-slit': .25, 'eye-left-opened-up': 0, 'eye-right-opened-up': 0}, 'pd': {'mouth-corner-puller': 0, 'mouth-depression': .45, 'eyebrows-left-inner-up': 1, 'eyebrows-right-inner-up': 1}, 'pk': {'mouth-open': .26, 'mouth-corner-puller': .3, 'eyebrows-left-up': 1, 'eyebrows-right-up': 1, 'eye-left-opened-up': .9, 'eye-right-opened-up': .9}}
for n in sys.argv[1].split(','):
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    A._M.clear(); s.render.film_transparent = True; s.cycles.samples = int(os.environ.get('SAMPEL', '56')); A.langit('#c6defa', 1.0); A.matahari(4.4, (.4, .34, -1), '#ffeccb', 6); A.lampu((-3, -6, 4), 190, '#fff1dd', 2.5, 'AREA', (3, 6, -3.2)); s.view_settings.exposure = .4
    b, r, o, kk = P.buat(n); ks = b.data.shape_keys.key_blocks
    for t in {t for v in SET.values() for t in v}:
        if t not in ks: K.TS.load_target(b, U + t + '.target.gz', weight=0, name=t)
    ks = b.data.shape_keys.key_blocks; [setattr(k, 'slider_max', max(k.slider_max, 1.5)) for k in ks]; lama = {k.name: k.value for k in ks}
    K.berdiri(r, 1, kepala=(8, -2)); r.location = (0, 0, 0); r.rotation_euler.z = 0; bpy.context.view_layer.update(); r.location.z = -K.alas(kk); bpy.context.view_layer.update(); hd = r.matrix_world @ r.pose.bones['head'].tail; A.lampu((hd.x + .35, hd.y - 2.2, hd.z + .3), 3.4, '#ffffff', .22, 'AREA', (-.1, 1, -.15)); A.kamera((hd.x, hd.y, hd.z - .145), .60, 5, 14, px=(UK, round(UK * 520 / 460)))
    for nm in RT:
        [setattr(ks[k], 'value', v) for k, v in lama.items()]; [setattr(ks[k], 'value', v) for k, v in SET[nm].items() if k in ks]
        f = s.render.image_settings; f.file_format = 'PNG'; f.color_mode = 'RGBA'; s.render.filepath = f'{ke}/{n.replace("~", "_")}-{nm}.png'; bpy.ops.render.render(write_still=True)
    print('potret', n, flush=True)
