"""lintasan.py: simpan gambar + peta bahan (normal pandang, kekasaran, logam, nyala, ketinggian) dari satu kali render Cycles"""
import bpy, math, os, numpy as np
from PIL import Image
SE, CE = math.sin(math.radians(48)), math.cos(math.radians(48))


def siapkan():
    v = bpy.context.view_layer; v.use_pass_normal = True; v.use_pass_position = True
    if 'bahan' not in [a.name for a in v.aovs]: a = v.aovs.add(); a.name = 'bahan'; a.type = 'COLOR'


def tandai():
    """tiap bahan menulis (kekasaran, logam, nyala) ke AOV"""
    for m in bpy.data.materials:
        if not m.use_nodes or m.get('aov') or m.name == 'l': continue
        n, L = m.node_tree.nodes, m.node_tree.links; p = next((x for x in n if x.type == 'BSDF_PRINCIPLED'), None); o = n.new('ShaderNodeOutputAOV'); o.aov_name = 'bahan'; m['aov'] = 1
        if not p: o.inputs['Color'].default_value = (.06, 0, 0, 1); continue
        c = n.new('ShaderNodeCombineColor'); mx = n.new('ShaderNodeMath'); mx.operation = 'MAXIMUM'; mx.inputs[1].default_value = .05
        lp = p.inputs['Coat Weight'].default_value; rk = p.inputs['Roughness']
        if rk.is_linked: L.new(rk.links[0].from_socket, mx.inputs[0])
        else: mx.inputs[0].default_value = rk.default_value * (1 - .62 * min(1, lp))          # lapisan bening membuat permukaan tampak lebih mengkilap
        L.new(mx.outputs[0], c.inputs[0]); c.inputs[1].default_value = p.inputs['Metallic'].default_value; e = p.inputs['Emission Strength'].default_value; c.inputs[2].default_value = .5 if m.name.startswith('jdl') else .8 if m.name == 'dalam' or m.name.startswith('lblt') else min(1, e / 3) if e else 0; L.new(c.outputs[0], o.inputs['Color'])


def render(ke, tinggi=None, se=SE, ce=CE):
    """ke tanpa akhiran. Hasil: ke.png, ke_n.png (nx, ny, kasar), ke_m.png (logam, nyala, tinggi/tinggi_maks). Balik tinggi maks (m)."""
    import OpenEXR
    s = bpy.context.scene; siapkan(); tandai(); f = s.render.image_settings; mt_ = hasattr(f, 'media_type')
    if mt_: f.media_type = 'MULTI_LAYER_IMAGE'
    f.file_format = 'OPEN_EXR_MULTILAYER'; f.color_depth = '16'; s.render.filepath = ke + '.exr'; bpy.ops.render.render(write_still=True)
    if mt_: f.media_type = 'IMAGE'
    f.file_format = 'PNG'; f.color_mode = 'RGBA'; f.color_depth = '8'; bpy.data.images['Render Result'].save_render(ke + '.png', scene=s)
    with OpenEXR.File(ke + '.exr', separate_channels=True) as x: C = {(p.name() or '') + '|' + k: np.asarray(v.pixels, 'f4') for p in x.parts for k, v in p.channels.items()}
    os.remove(ke + '.exr'); os.environ.get('KANAL') and print(sorted((k, v.shape, float(v.max())) for k, v in C.items())); g = lambda a, b: next((v for k, v in C.items() if a in k and k.endswith('.' + b)), None)
    r, mt, ny = g('bahan', 'R'), g('bahan', 'G'), g('bahan', 'B'); a = g('bahan', 'A'); X, Y, Z = g('Normal', 'X'), g('Normal', 'Y'), g('Normal', 'Z'); T = g('Position', 'Z')
    al = np.maximum(a if a is not None else (r > 0) * 1., 1e-4); ada = al > .04; l = np.maximum(np.sqrt(X * X + Y * Y + Z * Z), 1e-4); nx = X / l; nu = (Y * se + Z * ce) / l; r, mt, ny, T = r / al, mt / al, ny / al, T / al
    H = max(.5, float(T[al > .5].max())) if (al > .5).any() else .5
    if tinggi: H = tinggi
    u8 = lambda v: (np.clip(np.where(ada, v, 0), 0, 1) * 255 + .5).astype('u1')
    Image.fromarray(np.dstack([np.where(ada, u8(nx * .5 + .5), 128).astype('u1'), np.where(ada, u8(nu * .5 + .5), 200).astype('u1'), u8(np.maximum(r, .03))])).save(ke + '_n.png'); Image.fromarray(np.dstack([u8(mt), u8(ny), u8(T / H)])).save(ke + '_m.png'); return H
