"""Ubah hasil potret 3D (PNG) menjadi gambar halaman: WebP, gambar kecil, dan gambar bagikan.
Pakai: python3 jadikan.py [map hasil]. Menulis ke /perbaikan/g/ dan _src/perbaikan/gambar.json."""
import hashlib
import json
import os
import subprocess
import sys
from multiprocessing import Pool

from PIL import Image, ImageDraw, ImageFont

SINI = os.path.dirname(os.path.abspath(__file__))
HUB = os.path.dirname(os.path.dirname(SINI))
H = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/bengkel3d/hasil'
K = os.path.join(HUB, 'perbaikan')
CACHE = os.path.join(H, '_jadi.json')
D = json.loads(subprocess.run(['node', '-e', "import('%s/3d/kerja.mjs').then(async m=>console.log(JSON.stringify(await m.muat())))" % SINI], capture_output=True, text=True, check=True).stdout)
NOMOR = json.load(open(H + '/_nomor.json'))
P3 = json.load(open(H + '/_p3.json'))


def huruf(sumber, berat, ukuran):
    f = f'/tmp/{os.path.basename(sumber)}-{berat}.ttf'
    if not os.path.exists(f):
        from fontTools.ttLib import TTFont
        from fontTools.varLib import instancer
        t = instancer.instantiateVariableFont(TTFont(sumber), {'wght': berat})
        t.flavor = None
        t.save(f)
    return ImageFont.truetype(f, ukuran)


def kecil_ke(p):
    """Langkah yang paling menggambarkan panduan: ada alat atau panah, bukan yang pertama atau terakhir."""
    if 'u' in p:
        return p['u']
    n = len(p['l'])
    nilai = [(bool(x['g'].get('a')) * 2 + bool(x['g'].get('p')) + bool(x['g'].get('s')) * 1.5 + bool(x['g'].get('m')) - (i in (0, n - 1)) * 3, -i) for i, x in enumerate(p['l'])]
    return -max(nilai)[1] + 1


def tugas():
    t = []
    for d in D['perangkat']:
        s = d['s']
        t.append((f'{s}/_', f'g/{s}/sampul', 960, f'g/{s}/kecil', 400))
        if d.get('bongkar'):
            t.append((f'{s}/_bongkar', f'g/{s}/isi', 960, None, 0))
        for p in d['panduan']:
            k = kecil_ke(p)
            p['_u'] = k
            for i in range(len(p['l'])):
                t.append((f"{s}/{p['s']}-{i + 1}", f"g/{s}/{p['s']}-{i + 1}", 960, f"g/{s}/{p['s']}-kecil" if i + 1 == k else None, 440))
    for c in D['cadang']:
        t.append((f"_cadang/{c['s']}", f"g/cadang/{c['s']}", 720, f"g/cadang/{c['s']}-kecil", 320))
    for a in D['alat']:
        t.append((f"_alat/{a['s']}", f"g/alat/{a['s']}", 256, None, 0))
    return t


def tulis(im, f, lebar, q):
    if im.width != lebar:
        im = im.resize((lebar, round(im.height * lebar / im.width)), Image.LANCZOS)
    f = os.path.join(K, f + '.webp')
    os.makedirs(os.path.dirname(f), exist_ok=True)
    im.save(f, 'WEBP', quality=q, method=6, alpha_quality=70)
    return im.size


def satu(a):
    n, f, w, fk, wk, h, pakai = a
    im = Image.open(f'{H}/{n}.png').convert('RGBA')
    u = tulis(im, f, min(w, im.width), 80) if pakai else im.size
    if fk:
        tulis(im, fk, wk, 78)
    return n, u


def bungkus(d, t, f, lebar):
    b, k = [], ''
    for w in t.split():
        if d.textlength(f'{k} {w}'.strip(), font=f) > lebar and k:
            b.append(k)
            k = w
        else:
            k = f'{k} {w}'.strip()
    return b + [k]


def bagikan(a):
    n, judul, sub, keluar = a
    S = Image.new('RGB', (1200, 630), '#dde4e7')
    im = Image.open(f'{H}/{n}.png').convert('RGBA')
    b = 800 / im.width
    im = im.resize((800, round(im.height * b)), Image.LANCZOS)
    from PIL import ImageChops
    pudar = Image.linear_gradient('L').rotate(90).resize((170, im.height)).transpose(Image.FLIP_LEFT_RIGHT)  # tepi kiri memudar supaya tidak terpotong tajam
    m = Image.new('L', im.size, 255)
    m.paste(pudar, (0, 0))
    im.putalpha(ImageChops.multiply(im.getchannel('A'), m))
    S.paste(im, (452, (590 - im.height) // 2), im)
    d = ImageDraw.Draw(S)
    BR = os.path.join(SINI, 'aset/bricolage-grotesque-latin-wght-normal.woff2')
    AT = os.path.join(HUB, 'dokumen/aset/atkinson-hyperlegible-next-latin-wght-normal.woff2')
    for u in (72, 64, 57, 50):
        f = huruf(BR, 800, u)
        br = bungkus(d, judul, f, 500)
        if len(br) * u * 1.04 < 340 and max(d.textlength(x, font=f) for x in br) < 520:
            break
    y = 62
    for x in br:
        d.text((60, y), x, font=f, fill='#1c262c', stroke_width=9, stroke_fill='#dde4e7')
        d.text((60, y), x, font=f, fill='#1c262c')
        y += round(u * 1.04)
    d.text((60, y + 26), sub, font=huruf(AT, 600, 29), fill='#43525a', stroke_width=6, stroke_fill='#dde4e7')
    d.rectangle([0, 566, 1200, 630], fill='#ffd02b')
    for i in range(0, 1200, 20):
        d.rectangle([i, 566, i + 2, 566 + (26 if i % 100 == 0 else 14)], fill='#1c262c')
    d.text((60, 596), 'Bengkel Sendiri di urusanku.id', font=huruf(BR, 700, 25), fill='#1c262c')
    f = os.path.join(K, keluar)
    os.makedirs(os.path.dirname(f), exist_ok=True)
    S.save(f, 'JPEG', quality=80, optimize=True, progressive=True)


if __name__ == '__main__':
    T = tugas()
    lama = json.load(open(CACHE)) if os.path.exists(CACHE) else {}
    baru, G, dulu, kerja = {}, {}, {}, []
    for n, f, w, fk, wk in T:
        h = hashlib.sha1(open(f'{H}/{n}.png', 'rb').read()).hexdigest()[:16]
        pakai = h not in dulu or n.startswith('_')
        if pakai:
            dulu[h] = f
        G[n] = {'f': dulu[h] if not n.startswith('_') else f, 'n': NOMOR.get(n, []), 'p': P3.get(n, [])}
        c = [h, f if pakai else '', fk or '']
        baru[n] = c
        ada = all(os.path.exists(os.path.join(K, x + '.webp')) for x in c[1:] if x)
        if lama.get(n) != c or not ada:
            kerja.append((n, f, w, fk, wk, h, pakai))
    huruf(os.path.join(SINI, 'aset/bricolage-grotesque-latin-wght-normal.woff2'), 800, 20)
    huruf(os.path.join(SINI, 'aset/bricolage-grotesque-latin-wght-normal.woff2'), 700, 20)
    huruf(os.path.join(HUB, 'dokumen/aset/atkinson-hyperlegible-next-latin-wght-normal.woff2'), 600, 20)
    og = []
    for d in D['perangkat']:
        og.append((f"{d['s']}/_", d['n'], f"{len(d['panduan'])} panduan perbaikan bergambar", f"og/{d['s']}.jpg"))
        for p in d['panduan']:
            og.append((f"{d['s']}/{p['s']}-{p['_u']}", p['j'], f"{len(p['l'])} langkah bergambar, {p['waktu']}", f"og/{d['s']}-{p['s']}.jpg"))
    og = [o for o in og if lama.get('og:' + o[3]) != [baru[o[0]][0], o[1], o[2]] or not os.path.exists(os.path.join(K, o[3]))]
    with Pool(2) as p:
        p.map(satu, kerja, chunksize=4)
        p.map(bagikan, og, chunksize=4)
    for d in D['perangkat']:
        baru['og:' + f"og/{d['s']}.jpg"] = [baru[f"{d['s']}/_"][0], d['n'], f"{len(d['panduan'])} panduan perbaikan bergambar"]
        for p in d['panduan']:
            baru['og:' + f"og/{d['s']}-{p['s']}.jpg"] = [baru[f"{d['s']}/{p['s']}-{p['_u']}"][0], p['j'], f"{len(p['l'])} langkah bergambar, {p['waktu']}"]
    for n, f, w, fk, wk in T:
        im = Image.open(os.path.join(K, G[n]['f'] + '.webp'))
        G[n]['u'] = list(im.size)
    json.dump(baru, open(CACHE, 'w'))
    json.dump(G, open(SINI + '/gambar.json', 'w'), separators=(',', ':'))
    b = sum(os.path.getsize(os.path.join(a, x)) for a, _, fs in os.walk(K + '/g') for x in fs)
    o = sum(os.path.getsize(os.path.join(a, x)) for a, _, fs in os.walk(K + '/og') for x in fs)
    print(len(kerja), 'gambar diubah,', len(og), 'gambar bagikan,', round(b / 1e6, 1), 'MB +', round(o / 1e6, 1), 'MB')
