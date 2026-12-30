"""kisi.py <folder> <keluar.png> [awalan] : lembar contoh di atas rumput"""
import sys, glob, os
from PIL import Image, ImageDraw
F = [f for f in sorted(glob.glob(sys.argv[1] + '/*.png')) if (len(sys.argv) < 4 or os.path.basename(f).startswith(tuple(sys.argv[3].split(',')))) and (not f.endswith('-b.png') or os.environ.get('B'))]
L = int(os.environ.get('L', '1500')); x = y = b = 0; P = []
for f in F:
    a = Image.open(f).convert('RGBA'); s = float(os.environ.get('S', '1')); a = a.resize((max(1, int(a.width * s)), max(1, int(a.height * s))), 1)
    if x + a.width > L: x = 0; y += b + 6; b = 0
    P.append((a, x, y, os.path.basename(f)[:-4])); x += a.width + 6; b = max(b, a.height)
o = Image.new('RGB', (L, y + b), '#8fa05e'); d = ImageDraw.Draw(o)
for a, x, y, n in P: o.paste(a, (x, y), a); d.text((x + 2, y + 2), n, fill='#111')
o.save(sys.argv[2]); print(o.size, len(P))
