"""kemascatur.py [folder]: papan dan 12 buah catur -> keluar/catur/papan.webp dan buah.webp (kolom pion kuda gajah benteng menteri raja; baris putih, hitam)"""
import sys, os
import numpy as np
from PIL import Image
G = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/tabalong/data/akhir/catur3d'; K = '/home/claude/tabalong/keluar/catur/'; os.makedirs(K, exist_ok=True)
P = Image.open(f'{G}/papan.png').convert('RGB'); assert P.size == (1680, 1050), P.size; P.save(K + 'papan.webp', quality=82, method=6)
S = Image.new('RGBA', (156 * 6, 183 * 2), (0, 0, 0, 0))
for r, g in enumerate('ph'):
    for c, j in enumerate('pkgbmr'):
        q = np.asarray(Image.open(f'{G}/{g}{j}.png').convert('RGBA')).astype('float32'); assert q.shape[:2] == (183, 156), q.shape; a = q[..., 3] / 255; by = (q[..., :3].max(-1) < 26) & (a < .97); a2 = np.where(by | (a < .5), np.clip((a - .06) / .94, 0, 1), a); m = np.zeros_like(a2); n = 8; m[:, :] = 1
        for i in range(n): m[i] *= i / n; m[-1 - i] *= i / n; m[:, i] *= i / n; m[:, -1 - i] *= i / n
        q[..., 3] = np.where(a2 < .5, a2 * m, a2) * 255; S.paste(Image.fromarray(q.round().astype('uint8'), 'RGBA'), (c * 156, r * 183))
S.save(K + 'buah.webp', quality=90, method=6, alpha_quality=92); print([(f, os.path.getsize(K + f) // 1024) for f in os.listdir(K)], 'KB')
