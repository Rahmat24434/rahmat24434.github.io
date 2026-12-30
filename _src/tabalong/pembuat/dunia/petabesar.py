"""petabesar.py: gambar ikhtisar seluruh kabupaten dari petak satelit -> keluar/peta.webp"""
import json, os
from PIL import Image
K = '/home/claude/tabalong/keluar/'; NX, NY, P = 19, 30, 72
im = Image.new('RGB', (NX * P, NY * P), (32, 48, 31))
for i, j in [(a[0], a[1]) for a in json.load(open(K + 'petak.json'))]:
    q = Image.open(f'{K}petak/s{i}_{j}.webp').convert('RGB').crop((1, 1, 401, 401)).resize((P, P), Image.LANCZOS); im.paste(q, (i * P, (NY - 1 - j) * P))
im.save(K + 'peta.webp', quality=78, method=6); print(im.size, os.path.getsize(K + 'peta.webp') // 1024, 'KB')
