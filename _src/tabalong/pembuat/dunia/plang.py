"""plang.py: menggambar papan petunjuk jurusan ke halaman gambar tersendiri (q0, q1, ...) dan menambahkannya ke sprit.json. Jalankan sesudah kemas2.py dan rambu.mjs."""
import json, math, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
K = '/home/claude/tabalong/keluar/gambar/'; X = json.load(open('/home/claude/tabalong/data/rambu/papan.json')); PT = json.load(open('/home/claude/tabalong/keluar/rambu.json'))['p']
SE, CE = math.sin(math.radians(48)), math.cos(math.radians(48)); PM = 80; Q = 3; F = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'; FN = '/usr/share/fonts/truetype/liberation/LiberationSansNarrow-Bold.ttf'
HJ, PT_ = (8, 96, 58), (244, 247, 244)
def papan(L):
    n = len(L); lb, tg = 4.5, .30 + n * .56; bw = 2.25; H = bw + tg + .04; S = PM * Q; W_, H_ = int((lb + .1) * S), int((H + .06) * S)   # ruang tegak, S piksel per meter
    im = Image.new('RGBA', (W_, H_), (0, 0, 0, 0)); d = ImageDraw.Draw(im); m = Image.new('RGB', (W_, H_), (0, 0, 0)); dm = ImageDraw.Draw(m); y = lambda z: H_ - z * S; x0 = .05 * S
    for px in (.75, lb - .75):                                    # dua tiang besi
        a, r = x0 + px * S, .062 * S
        for i in range(int(2 * r)): t = i / (2 * r); v = int(120 + 95 * math.sin(math.pi * (t * .8 + .12))); d.line([(a - r + i, y(H - .1)), (a - r + i, y(0))], fill=(v, v + 2, v + 4, 255))
        dm.rectangle([a - r, y(H - .1), a + r, y(0)], fill=(1, 0, 0)); d.rounded_rectangle([a - r * 2.1, y(.1), a + r * 2.1, y(-.02)], 6, fill=(168, 164, 156, 255)); dm.rectangle([a - r * 2.1, y(.1), a + r * 2.1, y(-.02)], fill=(3, 0, 0))
    b = [x0, y(bw + tg), x0 + lb * S, y(bw)]; d.rounded_rectangle(b, .13 * S, fill=PT_ + (255,)); e = .045 * S; d.rounded_rectangle([b[0] + e, b[1] + e, b[2] - e, b[3] - e], .10 * S, fill=HJ + (255,)); dm.rounded_rectangle(b, .13 * S, fill=(2, 0, 0))
    for i, (ar, nm, km) in enumerate(L):
        cy = b[1] + (.15 + .56 * (i + .5)) * S; u = .17 * S; cx = b[0] + .36 * S; w_ = .052 * S
        if i and L[i - 1][0] != ar: d.line([(b[0] + .12 * S, cy - .28 * S), (b[2] - .12 * S, cy - .28 * S)], fill=PT_ + (255,), width=int(.022 * S))
        if ar == 'l': G = [(cx, cy + u), (cx, cy - u)]; T = [(cx - u * .72, cy - u * .25), (cx, cy - u * 1.12), (cx + u * .72, cy - u * .25)]
        elif ar == 'i': G = [(cx + u, cy), (cx - u, cy)]; T = [(cx - u * .25, cy - u * .72), (cx - u * 1.12, cy), (cx - u * .25, cy + u * .72)]
        else: G = [(cx - u, cy), (cx + u, cy)]; T = [(cx + u * .25, cy - u * .72), (cx + u * 1.12, cy), (cx + u * .25, cy + u * .72)]
        d.line(G, fill=PT_ + (255,), width=int(w_ * 2)); d.line(T, fill=PT_ + (255,), width=int(w_ * 2), joint='curve')
        f = ImageFont.truetype(F if len(nm) < 12 else FN, int(.43 * S)); d.text((b[0] + .72 * S, cy), nm, font=f, fill=PT_ + (255,), anchor='lm'); d.text((b[2] - .17 * S, cy), str(km), font=ImageFont.truetype(F, int(.43 * S)), fill=PT_ + (255,), anchor='rm')
    w, h = round(W_ / Q), round(H_ / Q * CE); im = im.resize((w, h), Image.LANCZOS); m = m.resize((w, h), Image.NEAREST); return im, m, H
P = []; urut = sorted(range(len(X)), key=lambda i: (round((PT[i][0] * .55 + PT[i][1] * .83) / 9000), PT[i][0]))
hal = []; cur = None
for i in urut:
    im, m, H = papan(X[i]); w, h = im.size
    if cur is None or cur['x'] + w + 6 > 2048:
        if cur: cur['x'] = 4; cur['y'] += cur['t'] + 6; cur['t'] = 0
        if cur is None or cur['y'] + 260 > 2048: cur = {'c': Image.new('RGBA', (2048, 2048), (0, 0, 0, 0)), 'b': np.zeros((5, 2048, 2048), np.uint8), 'x': 4, 'y': 4, 't': 0}; cur['b'][0] = 128; cur['b'][1] = 128; hal.append(cur)
    x, y = cur['x'], cur['y']; cur['c'].paste(im, (x, y)); M = np.array(m)[..., 0]; al = np.array(im)[..., 3]; B = cur['b'][:, y:y + h, x:x + w]; ada = al > 40; kaki = h - .06 * PM * CE; z = np.clip((kaki - np.arange(h)) / (PM * CE), 0, H)[:, None] * np.ones((1, w))
    B[0][ada] = 128; B[1][ada] = round((1 - SE) / 2 * 255); B[2][ada] = np.where(M == 1, 95, 135)[ada]; B[3][ada] = np.where(M == 1, 70, np.where(M == 2, 200, 0))[ada]; B[4][ada] = (z / H * 255)[ada]
    P.append((i, len(hal) - 1, x, y, w, h, round(w / 2, 1), round(kaki, 1), H)); cur['x'] += w + 6; cur['t'] = max(cur['t'], h)
J = json.load(open(K + 'sprit.json')); n0 = next((i for i, q in enumerate(J['h']) if q[1] == 'q'), len(J['h'])); J['h'] = J['h'][:n0]; J['s'] = {k: v for k, v in J['s'].items() if not k.startswith('plang-')}
for a, H in enumerate(hal):
    J['h'].append([f'q{a}', 'q']); c = H['c']; c.save(K + f'q{a}.webp', quality=84, method=6); c.resize((1024, 1024), Image.LANCZOS).save(K + f'q{a}-k.webp', quality=82, method=6)
    b = np.concatenate([np.array(Image.fromarray(H['b'][q]).resize((1024, 1024), Image.BOX)) for q in range(5)]); Image.fromarray(b).convert('RGB').save(K + f'q{a}-b.webp', quality=86, method=6); b = np.concatenate([np.array(Image.fromarray(H['b'][q]).resize((512, 512), Image.BOX)) for q in range(5)]); Image.fromarray(b).convert('RGB').save(K + f'q{a}-kb.webp', quality=86, method=6)
for i, a, x, y, w, h, ax, ay, H in P: J['s'][f'plang-{i}'] = [n0 + a, x, y, w, h, ax, ay, PM, round(ay + 1), round(H, 2)]
json.dump(J, open(K + 'sprit.json', 'w'), separators=(',', ':')); import os; print(len(P), 'papan', len(hal), 'halaman', [os.path.getsize(K + f'q{a}{s}.webp') >> 10 for a in range(len(hal)) for s in ('', '-b', '-k', '-kb')], 'KB')
hal[0]['c'].convert('RGBA').crop((0, 0, 1200, 900)).save('/tmp/plang.png')
