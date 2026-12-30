"""ekspor.py [bagian...]: gambar siap web ke keluar/: tanah, ikon, potret, warung (adegan + tokoh), dalam rumah, foto CC."""
import sys, os, glob, json, re
import numpy as np
from PIL import Image
R = '/home/claude/tabalong/'; K = R + 'keluar/'; G1, G2 = R + 'data/gambar/', R + 'data/akhir/'; mau = sys.argv[1:] or ['tanah', 'ikon', 'potret', 'warung', 'tokohw', 'dalam', 'foto']
def uk(*p): return sum(os.path.getsize(f) for q in p for f in glob.glob(q)) // 1024
if 'tanah' in mau:
    os.makedirs(K + 'gambar', exist_ok=True)
    for n in ['rumput', 'tanah', 'sawah', 'kebun', 'hutan']: Image.open(f'{G2}tanah/{n}.png').convert('RGB').resize((512, 512), Image.LANCZOS).save(f'{K}gambar/tn-{n}.webp', quality=80, method=6)
    print('tanah', uk(K + 'gambar/tn-*'), 'KB')
if 'ikon' in mau:
    L = {}
    for f in sorted(glob.glob(G1 + 'ikon/*.png')) + sorted(glob.glob(G2 + 'ikon2/*.png')) + sorted(glob.glob(G2 + 'ikon3/*.png')) + sorted(glob.glob(G2 + 'ikon4/*.png')): L[os.path.basename(f)[:-4]] = f
    n = 10; m = -(-len(L) // n); C = 128; S = Image.new('RGBA', (n * C, m * C), (0, 0, 0, 0)); D = {}
    for i, (k, f) in enumerate(L.items()):
        q = np.asarray(Image.open(f).convert('RGBA')).copy(); al = q[..., 3].astype('float32') / 255; bayang = q[..., :3].max(-1) < 30; q[..., 3] = (np.where(bayang & (al < .97), np.clip((al - .2) / .8, 0, 1) * .8, al) * 255).astype('uint8'); a = Image.fromarray(q); b = Image.fromarray(((q[..., 3] > 8) * 255).astype('uint8')).getbbox(); a = a.crop(b); s = (C - 6) / max(a.size); a = a.resize((max(1, round(a.width * s)), max(1, round(a.height * s))), Image.LANCZOS); S.paste(a, (i % n * C + (C - a.width) // 2, i // n * C + (C - a.height) // 2)); D[k] = i
    S.save(K + 'ikon.webp', quality=86, method=6, alpha_quality=90); json.dump({'n': n, 'm': m, 'd': D}, open(K + 'ikon.json', 'w'), separators=(',', ':')); print('ikon', len(L), uk(K + 'ikon.webp'), 'KB', sorted(D))
if 'potret' in mau:
    os.makedirs(K + 'potret', exist_ok=True)
    for f in glob.glob(R + 'data/muka/warga-*/*.png'): b = os.path.basename(f)[:-4]; Image.open(f).convert('RGBA').resize((276, 312), Image.LANCZOS).save(f'{K}potret/{b}.webp', quality=76, method=6, alpha_quality=82)
    for f in glob.glob(R + 'data/muka/potret-*/*.png'):
        b = os.path.basename(f)[:-4]
        if re.search(r'-p[bdk]?$', b): Image.open(f).convert('RGBA').resize((322, 364), Image.LANCZOS).save(f'{K}potret/{b}.webp', quality=80, method=6, alpha_quality=85)
    print('potret', len(glob.glob(K + 'potret/*')), uk(K + 'potret/*'), 'KB')
if 'warung' in mau:
    os.makedirs(K + 'warung', exist_ok=True); s = 1920 / 2048; J = {}
    for t in ['siang', 'senja', 'malam', 'hujan', 'malamhujan']:
        A = G1 if t in ('siang', 'senja', 'malam') else G2; Image.open(f'{A}adegan-{t}-dasar/{t}-dasar.png').convert('RGB').resize((1920, 1080), Image.LANCZOS).save(f'{K}warung/{t}.webp', quality=80, method=6)
        for i, b in enumerate(['kulkas', 'rak2', 'gas', 'pulsa', 'meja', 'freezer', 'lampu', 'khas']):
            p = f'{A}adegan-{t}-{b}/{t}-{b}'; j = json.load(open(p + '.json')); im = Image.open(p + '.png').convert('RGBA'); x0, y0, x1, y1 = [round(v * s) for v in (j['x'], j['y'], j['x'] + j['w'], j['y'] + j['h'])]; im = im.resize((x1 - x0, y1 - y0), Image.LANCZOS); q = im.getbbox(); im = im.crop(q); im.save(f'{K}warung/{t}-{i + 1}.webp', quality=80, method=6, alpha_quality=80); J[f'{t}-{i + 1}'] = [x0 + q[0], y0 + q[1], im.width, im.height]
    p = G1 + 'adegan-siang-etalase/siang-etalase'; j = json.load(open(p + '.json')); im = Image.open(p + '.png').convert('RGBA'); im = im.resize((round(j['w'] * s), round(j['h'] * s)), Image.LANCZOS); a = im.getchannel('A'); im = Image.merge('RGBA', [Image.new('L', im.size, 0)] * 3 + [a]); im.save(K + 'warung/etalase.webp', quality=60, method=6, alpha_quality=90); J['etalase'] = [round(j['x'] * s), round(j['y'] * s), im.width, im.height]
    g = Image.open(G2 + 'adegan-hujan-genang/genang.png'); print('genang', g.mode, np.asarray(g).reshape(-1, len(g.getbands())).max(0)); g.convert('L').resize((480, 270), Image.LANCZOS).save(K + 'warung/genang.webp', quality=70)
    json.dump(J, open(K + 'warung/letak.json', 'w'), separators=(',', ':')); print('warung', uk(K + 'warung/*'), 'KB', {t: uk(f'{K}warung/{t}*') for t in ['siang', 'senja', 'malam', 'hujan', 'malamhujan']})
if 'tokohw' in mau:
    from rectpack import newPacker, MaxRectsBssf
    os.makedirs(K + 'warung/orang', exist_ok=True); J = {}
    for d in sorted(glob.glob(G1 + 'tokoh-*')):
        n = os.path.basename(d)[6:]; d = R + 'data/muka/tokohw-' + n if os.path.isdir(R + 'data/muka/tokohw-' + n) else d; I = json.load(open(f'{d}/{n}.json')); F = {}
        for k, v in I.items():
            if v['ppm'] != 200 or (n in ('utuh', 'nini') and k[0] == 'x'): continue
            a = np.asarray(Image.open(f'{d}/{n}-{k}.png').convert('RGBA')).copy(); al = a[..., 3].astype('float32') / 255; bayang = (a[..., :3].max(-1) < 26); al = np.where(bayang, np.clip((al - .06) / .94, 0, 1) * .95, al); a[..., 3] = (al * 255).astype('uint8'); im = Image.fromarray(a); b = Image.fromarray(((a[..., 3] > 6) * 255).astype('uint8')).getbbox(); F[k] = (im.crop(b), v['x'] * v['w'] - b[0], v['y'] * v['h'] - b[1])
        W = 1024; p = newPacker(rotation=False, pack_algo=MaxRectsBssf); [p.add_rect(f[0].width + 3, f[0].height + 3, k) for k, f in F.items()]
        for H in (256, 384, 512, 640, 768, 896, 1024, 1280, 1536, 1792, 2048, 2560):
            p = newPacker(rotation=False, pack_algo=MaxRectsBssf); [p.add_rect(f[0].width + 3, f[0].height + 3, k) for k, f in F.items()]; p.add_bin(W, H); p.pack()
            if len(p.rect_list()) == len(F): break
        S = Image.new('RGBA', (W, H), (0, 0, 0, 0)); J[n] = {}
        for _, x, y, w, h, k in p.rect_list(): S.paste(F[k][0], (x, y)); J[n][k] = [x, y, F[k][0].width, F[k][0].height, round(F[k][1], 1), round(F[k][2], 1)]
        S.save(f'{K}warung/orang/{n}.webp', quality=80, method=6, alpha_quality=82)
    json.dump(J, open(K + 'warung/orang.json', 'w'), separators=(',', ':')); print('tokohw', len(J), uk(K + 'warung/orang/*'), 'KB', uk(K + 'warung/orang.json'))
if 'dalam' in mau:
    os.makedirs(K + 'dalam', exist_ok=True); J = {}; s = 1600 / 2048
    for g in ('kayu', 'beton'):
        for t in ('siang', 'malam'):
            Image.open(f'{G2}dalam-{g}-{t}-dasar/{g}-{t}-dasar.png').convert('RGB').resize((1600, 900), Image.LANCZOS).save(f'{K}dalam/{g}-{t}.webp', quality=80, method=6)
            for b in ['dapur', 'lemari', 'tv', 'sofa', 'kulkas', 'foto']:
                p = f'{G2}dalam-{g}-{t}-{b}/{g}-{t}-{b}'; j = json.load(open(p + '.json')); im = Image.open(p + '.png').convert('RGBA'); x0, y0, x1, y1 = [round(v * s) for v in (j['x'], j['y'], j['x'] + j['w'], j['y'] + j['h'])]; im = im.resize((x1 - x0, y1 - y0), Image.LANCZOS); im.save(f'{K}dalam/{g}-{t}-{b}.webp', quality=80, method=6, alpha_quality=80); J[f'{g}-{t}-{b}'] = [x0, y0, im.width, im.height]
    json.dump(J, open(K + 'dalam/letak.json', 'w'), separators=(',', ':')); print('dalam', uk(K + 'dalam/*'), 'KB')
if 'foto' in mau:
    os.makedirs(K + 'foto', exist_ok=True); T = json.load(open(K + 'tempat.json')); F = json.load(open(R + 'data/foto/foto.json')); s = sorted((set(d[6] for d in T['desa']) | set(t[5] for t in T['titik']) | set(w[5] for w in T['wisata'])) - {-1}); J = {}
    for i in s:
        f = F[i]; im = Image.open(R + 'data/foto/foto/' + f['f']).convert('RGB'); im.thumbnail((860, 860), Image.LANCZOS); im.save(f'{K}foto/{i}.webp', quality=74, method=6); J[i] = [re.sub(r'^File:|\.\w+$', '', f['t']), re.sub(r'<[^>]+>', '', f['art'] or '')[:60].strip(), f['lis'], f['u'], im.width, im.height]
    json.dump(J, open(K + 'foto/foto.json', 'w'), ensure_ascii=False, separators=(',', ':')); print('foto', len(J), uk(K + 'foto/*'), 'KB', sorted(set(v[2] for v in J.values())))
