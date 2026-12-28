"""Merangkai kipas yang terbongkar untuk halaman depan: aset/sorot/kipas.avif (16 bingkai, 2 kolom x 8 baris) dan kipas.webp (keadaan akhirnya).
Bingkainya dipotret lebih dulu dengan b3.cjs dari model "kipas" di _src/perbaikan/3d (lihat BINGKAI), lalu: python3 kipas.py <folder png>"""
import glob
import os
import sys

from PIL import Image

# pekerjaan untuk b3.cjs: 16 potret, maju 0 sampai 1, 1120 x 840, PNG
BINGKAI = {'model': 'kipas', 'g': {'k': [58, 20], 'h': ['klip', 'kapasitor', 'sekruptutup'], 'm': {k: 1 for k in 'jaringdepan kuncibaling baling murjaring jaringbelakang tutupmotor kenopayun'.split()}}, 'w': 1120, 'h': 840}
POTONG, LATAR, W = (116, 146, 1069, 725), (221, 228, 231), 720
KELUAR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'aset', 'sorot')

if __name__ == '__main__':
    fr = []
    for f in sorted(glob.glob(sys.argv[1] + '/f*.png')):
        x = Image.open(f).convert('RGBA').crop(POTONG)
        c = Image.new('RGB', x.size, LATAR)
        c.paste(x, (0, 0), x)
        fr.append(c)
    w, h = fr[0].size
    H = round(W * h / w / 2) * 2
    s = Image.new('RGB', (W * 2, H * 8))
    for n, f in enumerate(fr):
        s.paste(f.resize((W, H), Image.LANCZOS), (n % 2 * W, n // 2 * H))
    s.save(KELUAR + '/kipas.avif', 'AVIF', quality=42, speed=3)
    fr[-1].save(KELUAR + '/kipas.webp', 'WEBP', quality=72, method=6)
    print(len(fr), 'bingkai', (W, H), {k: os.path.getsize(f'{KELUAR}/{k}') // 1024 for k in ('kipas.avif', 'kipas.webp')}, 'KB; ukuran akhir', fr[-1].size)
