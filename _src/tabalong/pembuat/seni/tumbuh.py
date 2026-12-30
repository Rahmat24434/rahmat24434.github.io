"""Tumbuhan: semak, pisang, kelapa, pohon rindang, pot."""
import bpy, math, random, numpy as np
from mathutils import Vector, Matrix, Euler
import alat as A
R = random.Random(11)


def bahan_daun(nama, warna, warna2=None, ragam=.28, kilap=.5):
    if nama in A._M and A._M[nama].name in bpy.data.materials: return A._M[nama]
    m = bpy.data.materials.new(nama); m.use_nodes = True; n = m.node_tree.nodes; L = m.node_tree.links; p = n['Principled BSDF']; o = n['Material Output']
    a = n.new('ShaderNodeAttribute'); a.attribute_name = 'acak'; mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[6].default_value = A.srgb(warna); mx.inputs[7].default_value = A.srgb(warna2 or warna); L.new(a.outputs['Fac'], mx.inputs['Factor'])
    i = n.new('ShaderNodeObjectInfo'); h = n.new('ShaderNodeHueSaturation'); mr = n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = 1 - ragam; mr.inputs['To Max'].default_value = 1 + ragam; L.new(i.outputs['Random'], mr.inputs['Value']); L.new(mr.outputs[0], h.inputs['Value']); L.new(mx.outputs[2], h.inputs['Color'])
    p.inputs['Roughness'].default_value = kilap; p.inputs['Specular IOR Level'].default_value = .35; L.new(h.outputs[0], p.inputs['Base Color'])
    t = n.new('ShaderNodeBsdfTranslucent'); g = n.new('ShaderNodeGamma'); g.inputs['Gamma'].default_value = .8; L.new(h.outputs[0], g.inputs['Color']); L.new(g.outputs[0], t.inputs['Color']); x = n.new('ShaderNodeMixShader'); x.inputs['Fac'].default_value = .32; L.new(p.outputs[0], x.inputs[1]); L.new(t.outputs[0], x.inputs[2]); L.new(x.outputs[0], o.inputs['Surface'])
    A._M[nama] = m; return m


def helai(p, l, n=4, lengkung=.35, lipat=.16, ujung=1.4):
    """titik dan muka satu daun (numpy), pangkal di asal, memanjang ke +y"""
    V, F = [], []
    for j in range(n + 1):
        t = j / n; w = l * math.sin(math.pi * min(1, t ** (1 / ujung) * .97 + .02)) ** .85 / 2; y = p * t * (1 - lengkung * .25 * t); z = -lengkung * p * t * t
        V += [(-w, y, z + w * lipat * 2), (0, y, z), (w, y, z + w * lipat * 2)]
    for j in range(n):
        for k in range(2): a = j * 3 + k; F.append((a, a + 1, a + 4, a + 3))
    return np.array(V), F


def rangkai(bagian, nama, m, halus=True, **k):
    """bagian: [(V,F,Matrix,acak)] -> satu mesh"""
    VV, FF, AC, n = [], [], [], 0
    for V, F, M, a in bagian:
        M = np.array(M); W = V @ M[:3, :3].T + M[:3, 3]; VV.append(W); FF += [tuple(i + n for i in f) for f in F]; AC += [a] * len(V); n += len(V)
    me = bpy.data.meshes.new(nama); me.from_pydata(np.concatenate(VV).tolist(), [], FF); at = me.attributes.new('acak', 'FLOAT', 'POINT'); at.data.foreach_set('value', AC)
    if halus: me.shade_smooth()
    return A.objek(nama, me, m, **k)


def arah(v, putar=0):
    q = Vector(v).to_track_quat('Y', 'Z'); return (q.to_matrix() @ Matrix.Rotation(putar, 3, 'Y')).to_4x4()


def semak(r, n, p, l, m, pipih=.8, lengkung=.5, benih=0, nama='semak', isi=.55, **k):
    g = random.Random(benih); V, F = helai(p, l, 4, lengkung); B = []
    for i in range(n):
        z = g.uniform(-.15, 1); a = g.uniform(0, 2 * math.pi); q = math.sqrt(max(0, 1 - z * z)); d = Vector((q * math.cos(a), q * math.sin(a), z)); rr = r * g.uniform(isi, 1); s = g.uniform(.65, 1.2)
        M = Matrix.Translation((d.x * rr, d.y * rr, max(.02, (d.z * .5 + .5) * rr * 2 * pipih * .55))) @ arah((d.x + g.uniform(-.4, .4), d.y + g.uniform(-.4, .4), d.z * .6 + g.uniform(.0, .55)), g.uniform(-.5, .5)) @ Matrix.Scale(s, 4); B.append((V, F, M, g.random()))
    return rangkai(B, nama, m, **k)


def pisang(t, m_daun, m_batang, benih=0, nd=8, **k):
    g = random.Random(benih); b = A.bubut([(0, 0), (.115, 0), (.1, t * .5), (.07, t), (0, t + .05)], 14, m_batang, 'batangpisang'); B = []
    V, F = helai(1.75, .5, 12, .62, .1, 1.15)
    for i in range(nd):
        a = i * 2.4 + g.uniform(-.3, .3); el = g.uniform(.45, 1.15); s = g.uniform(.75, 1.1); M = Matrix.Translation((0, 0, t * .98)) @ arah((math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el)), g.uniform(-.25, .25)) @ Matrix.Scale(s, 4); B.append((V, F, M, g.random()))
    d = rangkai(B, 'daunpisang', m_daun); return A.gabung([b, d], 'pisang') if not k else A.gabung([b, d], 'pisang')


def kelapa(t, m_daun, m_batang, benih=0, condong=.6):
    g = random.Random(benih); P = [(condong * (i / 8) ** 1.7, 0, t * i / 8) for i in range(9)]; b = A.pipa(P, .13, m_batang, 12, 'batangkelapa'); B = []; V, F = helai(.62, .055, 2, .45, .1, 1.2)
    for i in range(17):
        a = i * 2.4 + g.uniform(-.2, .2); el = g.uniform(-.15, 1.2); pj = g.uniform(1.9, 2.6); d = Vector((math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el))); sm = d.cross(Vector((0, 0, 1))).normalized(); q = Vector(P[-1])
        for j in range(22):
            t2 = j / 21; tk = q + d * pj * t2 + Vector((0, 0, -1)) * (pj * .55 * t2 * t2); tg = (d + Vector((0, 0, -1)) * 1.1 * t2).normalized(); s = .45 + .75 * math.sin(math.pi * min(1, t2 * .9 + .12))
            for sd in (-1, 1): B.append((V, F, Matrix.Translation(tk) @ arah(sm * sd * .9 + tg * .55 + Vector((0, 0, -.25)), 0) @ Matrix.Scale(s, 4), g.random()))
    d = rangkai(B, 'daunkelapa', m_daun); return A.gabung([b, d], 'kelapa')


def pohon(t, r, m_daun, m_batang, benih=0, n=900, p=.3, l=.17, gumpal=9, rb=.035):
    """pohon rindang: batang bercabang dan beberapa gumpal daun"""
    g = random.Random(benih); ob = [A.pipa([(0, 0, 0), (.04, .02, t * .3), (.0, .05, t * .62)], rb * t, m_batang, 10)]; B = []; V, F = helai(p, l, 3, .4)
    for c in range(gumpal):
        a = c * 2.4; q = math.sqrt((c + .5) / gumpal); pc = Vector((r * .72 * q * math.cos(a), r * .72 * q * math.sin(a), t * .62 + r * (.75 - .55 * q) + g.uniform(-.1, .1) * r)); rc = r * g.uniform(.42, .58)
        ob.append(A.pipa([(0, .04, t * .5), tuple(pc * .55 + Vector((0, 0, t * .28))), tuple(pc)], .34 * rb * t, m_batang, 6))
        for i in range(n // gumpal):
            z = g.uniform(-.5, 1); an = g.uniform(0, 2 * math.pi); s = math.sqrt(1 - z * z); d = Vector((s * math.cos(an), s * math.sin(an), z)); B.append((V, F, Matrix.Translation(pc + d * rc * g.uniform(.75, 1.05)) @ arah((d.x + g.uniform(-.5, .5), d.y + g.uniform(-.5, .5), d.z * .4 + g.uniform(-.3, .4)), g.uniform(-.6, .6)) @ Matrix.Scale(g.uniform(.7, 1.3), 4), g.random()))
    ob.append(rangkai(B, 'daunpohon', m_daun)); return A.gabung(ob, 'pohon')
