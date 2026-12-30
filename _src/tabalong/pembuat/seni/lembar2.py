"""lembar2.py <folder> <keluar.jpg> : lembar contoh"""
import glob, sys
from PIL import Image
F = [f for f in sorted(glob.glob(sys.argv[1] + '/*.png')) if not f.endswith(('_m.png', '_n.png'))]; W = 1700; mk = int(sys.argv[3]) if len(sys.argv) > 3 else 560; x = y = h = 0; P = []
for f in F:
    i = Image.open(f).convert('RGBA'); k = min(1, mk / i.height, mk * 1.3 / i.width); i = i.resize((max(1, int(i.width * k)), max(1, int(i.height * k))))
    if x + i.width > W: x = 0; y += h; h = 0
    P.append((i, x, y)); x += i.width + 6; h = max(h, i.height + 6)
c = Image.new('RGB', (W, y + h), (150, 165, 110))
for i, x, y in P: c.paste(i, (x, y), i)
c.save(sys.argv[2], quality=86)
