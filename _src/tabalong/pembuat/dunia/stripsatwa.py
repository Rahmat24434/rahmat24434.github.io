"""strip 11 gambar hewan untuk buku satwa -> keluar/potret/satwa.webp"""
from PIL import Image
G = '/home/claude/tabalong/data/akhir/satwa-'; import numpy as np
L = ['kucing', 'ayam', 'itik', 'kambing', 'sapi', 'kerbau', 'rusa', 'bekantan', 'enggang', 'bangau', 'pipit']; o = Image.new('RGBA', (11 * 176, 144))
for i, n in enumerate(L):
    f = f'{G}{n}/{n}-' + ('t07' if n in ('enggang', 'bangau', 'pipit') else 'm7' if n == 'kucing' else 'i7'); a = Image.open(f + '.png').convert('RGBA'); m = np.asarray(Image.open(f + '_n.png'))[..., 2] > 5; q = np.asarray(a).copy(); q[~m, 3] = 0; a = Image.fromarray(q); a = a.crop(a.getbbox()); k = min(164 / a.width, 134 / a.height); a = a.resize((round(a.width * k), round(a.height * k)), Image.LANCZOS); o.paste(a, (i * 176 + (176 - a.width) // 2, 140 - a.height), a)
o.save('/home/claude/tabalong/keluar/potret/satwa.webp', quality=84)
