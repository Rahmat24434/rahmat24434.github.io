"""Lembar 4x4 foto keluarga dan pemandangan untuk dinding rumah warga: memakai potret tokoh permainan sendiri."""
from PIL import Image, ImageDraw, ImageFilter
import math, random, os
P = '/home/claude/tabalong/keluar/potret/'; R = random.Random(4); U = 512; A = .79
def latar(j, w, h):
    g = Image.new('RGB', (w, h)); d = ImageDraw.Draw(g); W = {'studio': ('#7f93a8', '#3e4c5c'), 'krem': ('#efe2c8', '#c8ad84'), 'hijau': ('#9fc8a0', '#4f7f5a'), 'biru': ('#a8d0ec', '#5f93c0'), 'merah': ('#b8503f', '#7a2a24'), 'senja': ('#f7c078', '#c8604a')}[j]; a, b = [tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) for c in W]
    for y in range(h): t = y / h; d.line([(0, y), (w, y)], fill=tuple(int(p + (q - p) * t) for p, q in zip(a, b)))
    if j in ('hijau', 'biru', 'senja'):
        for k, c in enumerate(('#3f7a4a', '#2f6a3c', '#24552f')): y0 = h * (.55 + k * .09); d.polygon([(0, h)] + [(x, y0 - 26 * math.sin(x * .012 * (k + 1) + k * 2) - 12 * math.sin(x * .031 + k)) for x in range(0, w + 8, 8)] + [(w, h)], fill=c)
        g = g.filter(ImageFilter.GaussianBlur(5))
    return g
def foto(j, L, w=int(U * A), h=U):
    g = latar(j, w, h); n = len(L)
    for i, (nm, x, y, s) in enumerate(L): p = Image.open(P + nm + '.webp').convert('RGBA'); k = s * h / p.height; p = p.resize((int(p.width * k), int(p.height * k)), Image.LANCZOS); g.paste(p, (int(x * w - p.width / 2), int(h * 1.015 - p.height)), p)
    return g
def kotak_(f): return f.resize((U, U), Image.LANCZOS)
F = [foto('studio', [('pakrt-p', .30, .55, .74), ('acil-p', .70, .58, .72), ('anak-p', .50, .80, .56)]), foto('merah', [('pengantin_l-p', .32, .58, .80), ('pengantin_p-p', .68, .60, .80)]), foto('krem', [('julak-p', .33, .58, .78), ('nini-p', .68, .62, .74)]), foto('biru', [('mahasiswi-p', .5, .60, .92)]),
     foto('hijau', [('utuh-p', .28, .52, .66), ('acil2-p', .70, .54, .66), ('anak2-p', .36, .82, .50), ('anak-p', .66, .83, .50)]), foto('studio', [('siswasma-p', .5, .6, .94)]), foto('senja', [('petani-p', .34, .58, .76), ('acil3-p', .70, .60, .74)]), foto('krem', [('santri-p', .5, .6, .92)]),
     foto('biru', [('pns-p', .32, .56, .74), ('pnsw-p', .68, .58, .74), ('siswisma-p', .5, .84, .50)]), foto('merah', [('tni-p', .5, .6, .94)]), foto('hijau', [('julak2-p', .5, .50, .66), ('anak-p', .26, .80, .48), ('anak2-p', .74, .81, .48)]), foto('studio', [('perawat-p', .5, .6, .92)]),
     latar('senja', int(U * A), U), latar('hijau', int(U * A), U), foto('krem', [('pemuda2-p', .30, .58, .74), ('mahasiswi-p', .70, .60, .72)]), latar('biru', int(U * A), U)]
g = Image.new('RGB', (U * 4, U * 4))
for i, f in enumerate(F): g.paste(kotak_(f), ((i % 4) * U, (i // 4) * U))
g.save('bahan/fotorumah.png'); g.resize((900, 900)).save('/tmp/fotorumah.jpg', quality=84)
