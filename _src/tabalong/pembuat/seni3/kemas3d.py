"""kemas3d.py: gabungkan model hasil ekspor3d.py -> keluar/tiga/{daftar.json, dasar.bin, m/<nama>.bin (gzip), label.webp, daun.webp, bahan.webp}"""
import json, glob, os, gzip, sys, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import tingkat, mampat
from PIL import Image
DR, KE = os.environ.get('DR3', '/home/claude/tabalong/data/tiga'), os.environ.get('KE3', '/home/claude/tabalong/keluar/tiga'); JR = os.path.join(os.path.dirname(KE), 'jaring2'); os.makedirs(KE, exist_ok=True); os.makedirs(JR + '/m', exist_ok=True); os.makedirs(JR + '/o', exist_ok=True)  # tekstur di tiga/, jala di jaring/
for f in glob.glob(JR + '/*/*') + glob.glob(JR + '/*.*'): os.remove(f)
N = sorted(os.path.basename(f)[:-5] for f in glob.glob(DR + '/*.json')); J = {n: json.load(open(f'{DR}/{n}.json')) for n in N}
# ---------- atlas papan nama ----------
L = {}
for n in N:
    for f, i in J[n].get('lb') or []: L.setdefault(f, 0); L[f] = max(L[f], 1)
im = {f: Image.open(f).convert('RGBA') for f in L}; LB, TG = 2048, 2048
def susun(maks):
    q = []
    for f, g in im.items(): k = min(1, maks / g.size[0], maks / g.size[1]); q.append((max(8, round(g.size[1] * k)), max(8, round(g.size[0] * k)), f))
    q.sort(reverse=True); X = Y = H = P = 0; O = {}
    for h, w, f in q:
        if X + w + 4 > LB: X = 0; Y += H + 4; H = 0
        if Y + h + 4 > TG: X = Y = H = 0; P += 1
        O[f] = (P, X + 2, Y + 2, w, h); X += w + 4; H = max(H, h)
    return O, P + 1
m = 640
while True:
    O, np_ = susun(m)
    if np_ <= 2: break
    m -= 16
A = [Image.new('RGBA', (LB, TG), (255, 255, 255, 0)) for _ in range(np_)]
for f, (p, x, y, w, h) in O.items():
    g = im[f].resize((w, h), Image.LANCZOS); A[p].paste(g.resize((w + 4, h + 4)), (x - 2, y - 2)); A[p].paste(g, (x, y))
# PAPAN JURUSAN: satu halaman berisi semua papan petunjuk, modelnya dibuat langsung di sini
from PIL import ImageDraw, ImageFont
X = json.load(open('/home/claude/tabalong/data/rambu/papan.json')) if not os.environ.get('DR3') else []; PJ = []
if X:
    Q, pw = 2, 222; hal = Image.new('RGB', (LB * Q, TG * Q), (8, 96, 58)); d = ImageDraw.Draw(hal); F1 = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'; F2 = '/usr/share/fonts/truetype/liberation/LiberationSansNarrow-Bold.ttf'; x = y = 0; tm = 0
    for i, L_ in enumerate(X):
        tg = .30 + len(L_) * .56; S = pw * Q / 4.5; w, h = pw * Q, round(tg * S)
        if x + w + 8 > LB * Q: x = 0; y += tm + 8; tm = 0
        a, b = x + 4, y + 4; W_ = (244, 247, 244); d.rectangle([a - 4, b - 4, a + w + 4, b + h + 4], fill=W_); d.rounded_rectangle([a + .05 * S, b + .05 * S, a + w - .05 * S, b + h - .05 * S], .10 * S, fill=(8, 96, 58))
        for j, (ar, nm, km) in enumerate(L_):
            cy = b + (.15 + .56 * (j + .5)) * S; u = .17 * S; cx = a + .36 * S
            if j and L_[j - 1][0] != ar: d.line([(a + .12 * S, cy - .28 * S), (a + w - .12 * S, cy - .28 * S)], fill=W_, width=max(2, int(.022 * S)))
            if ar == 'l': G_ = [(cx, cy + u), (cx, cy - u)]; T_ = [(cx - u * .72, cy - u * .25), (cx, cy - u * 1.12), (cx + u * .72, cy - u * .25)]
            elif ar == 'i': G_ = [(cx + u, cy), (cx - u, cy)]; T_ = [(cx - u * .25, cy - u * .72), (cx - u * 1.12, cy), (cx - u * .25, cy + u * .72)]
            else: G_ = [(cx - u, cy), (cx + u, cy)]; T_ = [(cx + u * .25, cy - u * .72), (cx + u * 1.12, cy), (cx + u * .25, cy + u * .72)]
            d.line(G_, fill=W_, width=int(.104 * S)); d.line(T_, fill=W_, width=int(.104 * S), joint='curve'); d.text((a + .72 * S, cy), nm, font=ImageFont.truetype(F1 if len(nm) < 12 else F2, int(.43 * S)), fill=W_, anchor='lm'); d.text((a + w - .17 * S, cy), str(km), font=ImageFont.truetype(F1, int(.43 * S)), fill=W_, anchor='rm')
        PJ.append((a / (LB * Q), b / (TG * Q), (a + w) / (LB * Q), (b + h) / (TG * Q), tg)); x += w + 8; tm = max(tm, h)
    assert y + tm < TG * Q, (y, tm); A.append(hal.resize((LB, TG), Image.LANCZOS).convert('RGBA')); np_ += 1
def model_papan(u0, v0, u1, v1, tg):
    lb, bw = 4.5, 2.25; V, N, C, M_, U, I = [], [], [], [], [], []
    def sisi(P, n, c, m, uv=None): k = len(V); V.extend(P); N.extend([n] * 4); C.extend([c] * 4); M_.extend([m] * 4); U.extend(uv or [(0, 0)] * 4); I.extend([k, k + 1, k + 2, k, k + 2, k + 3])
    def kubus(x0, x1, y0, y1, z0, z1, c, m, muka=True):
        if muka: sisi([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], (0, -1, 0), c, m)
        sisi([(x1, y1, z0), (x0, y1, z0), (x0, y1, z1), (x1, y1, z1)], (0, 1, 0), c, m); sisi([(x0, y1, z0), (x0, y0, z0), (x0, y0, z1), (x0, y1, z1)], (-1, 0, 0), c, m); sisi([(x1, y0, z0), (x1, y1, z0), (x1, y1, z1), (x1, y0, z1)], (1, 0, 0), c, m); sisi([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], (0, 0, 1), c, m)
    for px in (-1.5, 1.5): kubus(px - .07, px + .07, .02, .16, 0, bw + tg - .1, (176, 180, 184, 235), (0, 110, 60, 0)); kubus(px - .2, px + .2, -.12, .30, 0, .10, (168, 164, 156, 220), (6, 230, 0, 0))
    kubus(-lb / 2, lb / 2, -.05, .02, bw, bw + tg, (150, 154, 158, 240), (0, 120, 50, 0), False); sisi([(-lb / 2, -.05, bw), (lb / 2, -.05, bw), (lb / 2, -.05, bw + tg), (-lb / 2, -.05, bw + tg)], (0, -1, 0), (255, 255, 255, 255), (16 + np_ - 1, 130, 0, 0), [(u0, v1), (u1, v1), (u1, v0), (u0, v0)])
    P = np.array(V, 'f8'); a = P.min(0); dd = P.max(0) - a; nm = (np.array(N) * 127).round().astype('i1'); T = np.array(I, 'u4').reshape(-1, 3); t = len(T); dt, n, st = mampat.model(P - a, a, dd, nm, np.array(C, 'u1'), np.array(M_, 'u1'), (np.array(U) * 65535).round().astype('u2'), T)
    return dt, dict(v=n, q=[t, 0, t, 0, t, 0, t, 0, t], s=round(st, 4), l=[2] * 5, a=[round(float(q), 4) for q in a], d=[round(float(q), 4) for q in dd], r=2.3)
G = Image.new('RGBA', (LB, TG * np_));
for i, a in enumerate(A): G.paste(a, (0, i * TG))
G.save(KE + '/label.webp', quality=86, method=6); G.resize((LB // 2, TG * np_ // 2), Image.LANCZOS).save(KE + '/label-k.webp', quality=84, method=6); print('label', np_, 'halaman, lebar maks', m, os.path.getsize(KE + '/label.webp') >> 10, 'KB')
# ---------- model ----------
DASAR = [n for n in N if n.startswith(('rm_', 'tk_', 'rb', 'sp', 'motor_', 'motorb_l', 'motorb_p', 'motorb_k', 'mobil_a', 'mobil_b', 'mobil_c', 'tiang', 'jemur')) and n not in ('sphutri', 'spharijadi', 'spramadan', 'spbu', 'motor_karet', 'motor_anak')] + [n for n in ('barak', 'gudang', 'walet', 'pondok', 'lampujalan', 'lampumerah', 'kiosbensin', 'gerobakpentol', 'posronda', 'parkirmotor', 'papangang', 'bangkutaman', 'pikap', 'langgar', 'sekolah', 'kdesa', 'papandesa', 'gapura', 'tandon', 'sampah') if n in N]
def olah(n):
    j = J[n]; b = open(f'{DR}/{n}.bin', 'rb').read(); v, t, l = j['v'], j['t'], j['l']; p = 0
    ps = np.frombuffer(b, 'u2', v * 4, p).reshape(-1, 4); p += v * 8; nm = np.frombuffer(b, 'i1', v * 4, p).reshape(-1, 4); p += v * 4; wn = np.frombuffer(b, 'u1', v * 4, p).reshape(-1, 4); p += v * 4; bh = np.frombuffer(b, 'u1', v * 4, p).reshape(-1, 4).copy(); p += v * 4; uv = None
    if l: uv = np.frombuffer(b, 'f4', v * 2, p).reshape(-1, 2).copy(); p += v * 8
    ix = np.frombuffer(b, 'u4' if j['u'] else 'u2', t * 3, p)
    if l:
        nf = {i: f for f, i in j['lb']}; T = ix.reshape(-1, 3)[t - l:]; U = np.clip(uv, 0, 1); q = np.zeros((v, 2), 'f8')
        for k, li in zip(T, j['li']):
            if li not in nf: continue
            P, x, y, w, h = O[nf[li]]; bh[k, 0] = 16 + P; q[k, 0] = (x + U[k, 0] * w) / LB; q[k, 1] = (y + (1 - U[k, 1]) * h) / TG
        uv = (q * 65535).round().astype('u2')
    a, dd = j['a'], j['d']; r = float(np.hypot(max(abs(a[0]), abs(a[0] + dd[0])), max(abs(a[1]), abs(a[1] + dd[1])))); T = ix.reshape(-1, 3)
    # empat tingkat rincian (tingkat.py), lalu dikemas kecil (mampat.py); titik yang tidak terpakai dibuang
    P = ps[:, :3] / 65535 * np.array(dd); H = tingkat.simpanan(P, wn, T, r, bh, uv, 34 if j.get('rd') else None); q = [len(H[0])]; Z = [H[0]]; o = len(H[0])
    for i in (1, 2, 3, 4):
        if H[i] is H[i - 1]: q += [q[-2], q[-1]] if i > 1 else [0, q[0]]
        else: q += [o, len(H[i])]; Z.append(H[i]); o += len(H[i])
    d, v, st = mampat.model(P, a, dd, nm, wn, bh, uv, np.concatenate(Z)); e = dict(v=v, q=q, s=round(st, 4), a=a, d=dd, r=round(r, 2))
    if l: e['l'] = [int((bh[h[:, 0], 0] > 15).sum()) for h in H]
    if v > 65535: e['u'] = 1
    if j.get('rd'): e['w'] = j['rd']
    return d, e
def simpan(f, b):
    z = gzip.compress(b, 9, mtime=0)
    if os.environ.get('ZOPFLI'): from zopfli import gzip as zg; y = zg.compress(b, numiterations=9); z = min(z, y, key=len)
    open(f, 'wb').write(z); return len(z)
M = {}; D = b''; tot = 0; S = np.zeros(5, 'i8')
from multiprocessing import Pool
with Pool(int(os.environ.get('INTI', 2))) as pl: HS = dict(zip(N, pl.imap(olah, N, 4)))
for n in N:
    d, e = HS[n]; S += e['q'][::2]
    if n in DASAR: e['o'] = len(D); e['n'] = len(d); D += d
    else: tot += simpan(f'{JR}/m/{n}.bin', d)
    M[n] = e
for i, q in enumerate(PJ): d, e = model_papan(*q); e['o'] = len(D); e['n'] = len(d); D += d; M[f'plang-{i}'] = e
z = simpan(JR + '/dasar.bin', D); json.dump(dict(m=M, lb=np_), open(JR + '/daftar.json', 'w'), separators=(',', ':')); print('segitiga per tingkat', S.tolist()); print('dasar', len(DASAR), 'model', len(D) >> 10, '->', z >> 10, 'KB; lainnya', len(N) - len(DASAR), 'model', tot >> 10, 'KB; daftar', os.path.getsize(JR + '/daftar.json') >> 10, 'KB')
# ---------- daun ----------
a = Image.open('/home/claude/tabalong/data/daun/atlas.png'); a.save(KE + '/daun.webp', quality=88, method=6, exact=True, alpha_quality=95); a.resize((1024, 1024), Image.LANCZOS).save(KE + '/daun-k.webp', quality=86, method=6, exact=True); print('daun', os.path.getsize(KE + '/daun.webp') >> 10, 'KB')
# ---------- orang dan hewan ----------
OR = os.environ.get('OR3', '/home/claude/tabalong/data/orang3'); JO = {}; tot = 0; import orang_kemas
def olah_o(n):
    j = json.load(open(f'{OR}/{n}.json')); b = open(f'{OR}/{n}.bin', 'rb').read(); v, nf = j['v'], len(j['f']); c, P, N2, tn, H = orang_kemas.rapikan(np.frombuffer(b, 'u1', v * 4).reshape(-1, 4), np.frombuffer(b, 'u2', v * nf * 4, v * 4).reshape(nf, v, 4)[:, :, :3] / 65535 * np.array(j['d']) + np.array(j['a']), np.frombuffer(b, 'u2', j['t'] * 3, v * 4 + v * nf * 8).reshape(-1, 3)); d, v, st = mampat.orang(c, np.maximum(P - np.array(j['a']), 0), orang_kemas.okt(N2), tn, np.concatenate(H))
    return d, dict(v=v, q=[len(H[0]), len(H[0]), len(H[1]), len(H[0]) + len(H[1]), len(H[2])], s=round(st, 4), f=j['f'], a=j['a'], d=j['d'])
NO = sorted(os.path.basename(f)[:-5] for f in glob.glob(OR + '/*.json')); S = np.zeros(3, 'i8')
with Pool(int(os.environ.get('INTI', 2))) as pl: HO = dict(zip(NO, pl.imap(olah_o, NO, 2)))
for n in NO: d, JO[n] = HO[n]; tot += simpan(f'{JR}/o/{n}.bin', d); S += JO[n]['q'][::2]
dj = json.load(open(JR + '/daftar.json')); dj['o'] = JO; json.dump(dj, open(JR + '/daftar.json', 'w'), separators=(',', ':')); print('orang dan hewan', len(JO), tot >> 10, 'KB; segitiga per tingkat', S.tolist())
