"""tekstur3d.py: 16 lapis tekstur halus 512x512 yang bersambung (R,G = normal, B = terang relatif, 128 = netral) -> tiga/bahan.webp"""
import numpy as np, sys
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
N = 512; K = '/home/claude/tabalong/keluar/tiga/'; Y, X = np.mgrid[0:N, 0:N] / N      # X = u, Y = v (baris makin besar = makin ke atas)
def derau(beta=1.8, sd=1, ax=1, ay=1, lo=0, hi=1e9):
    r = np.random.default_rng(sd); fx = np.fft.fftfreq(N) * N * ax; fy = np.fft.fftfreq(N) * N * ay; f = np.hypot(*np.meshgrid(fx, fy)); f[0, 0] = 1; a = f ** (-beta / 1); a[(f < lo) | (f > hi)] = 0; a[0, 0] = 0
    z = np.fft.ifft2(np.fft.fft2(r.normal(size=(N, N))) * a).real; z -= z.mean(); z /= z.std() + 1e-9; return z
def u01(z, k=.25): return np.clip(.5 + z * k, 0, 1)
def halus(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def sel(n, sd, ax=1):
    r = np.random.default_rng(sd); p = r.random((n, 2)); q = np.concatenate([p + (i, j) for i in (-1, 0, 1) for j in (-1, 0, 1)]); d, i = cKDTree(q).query(np.stack([X.ravel(), Y.ravel()], 1), k=2); return d[:, 0].reshape(N, N), d[:, 1].reshape(N, N), (i[:, 0] % n).reshape(N, N)
def lapis(h, al, S, kuat=1):
    px = S / N; dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / (2 * px); dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / (2 * px); n = np.stack([-dx * kuat, -dy * kuat, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return np.stack([n[..., 0] * .5 + .5, n[..., 1] * .5 + .5, np.clip(al, 0, 1)], -1)
def bata_(nx, ny, geser=.5, celah=.03, sd=3, miring=.0):
    y = Y * ny; j = np.floor(y).astype(int); x = X * nx + (j % 2) * geser; i = np.floor(x).astype(int); fx, fy = x - i, y - j; r = np.random.default_rng(sd).random((ny, nx)); q = r[j % ny, i % nx]; tepi = np.minimum(np.minimum(fx, 1 - fx) * (1 / nx) / (1 / ny), np.minimum(fy, 1 - fy)); return fx, fy, q, tepi
L = []; S = []
def t(s, r): S.append(s); L.append(r)
t(2, lapis(np.zeros((N, N)), .5 + .02 * derau(1.2, 1), 2))                                                                                              # 0 polos
b, e = derau(1.7, 2), derau(.6, 3, lo=30); g = derau(1.5, 4, ax=6, ay=.5); t(2.6, lapis(b * .0022 + e * .0007, .50 + .022 * b + .020 * e + .022 * g - .05 * halus(.8, 2.4, derau(1.6, 41)), 2.6))   # 1 tembok
cu = X * 8; fu = cu - np.floor(cu); rv = Y * 6; fv = rv - np.floor(rv); q = np.random.default_rng(5).random((6, 8))[np.floor(rv).astype(int) % 6, np.floor(cu).astype(int) % 8]                         # 2 genteng
h = .030 * (.5 + .5 * np.cos(2 * np.pi * (fu - .30))) ** 1.25 + .020 * (1 - fv) + .0011 * derau(.8, 6, lo=20); al = .50 + (q - .5) * .16 - .22 * halus(.90, 1.0, fv) - .09 * halus(.80, 1, 1 - np.abs(fu - .80) * 5) + .025 * derau(1.4, 7) - .06 * halus(.9, 2.2, derau(1.8, 8)); t(1.8, lapis(gaussian_filter(h, 1.0, mode='wrap'), al, 1.8, .85))
w = np.cos(2 * np.pi * X * 18); kr = halus(.35, 1.6, derau(1.6, 9, ax=3, ay=.6)); sb = halus(.012, 0, np.abs((X * 2) % 1 - .02)); t(1.44, lapis(.0095 * w + .003 * sb, .50 + .035 * w - .12 * kr + .03 * derau(1.2, 10) - .08 * sb, 1.44))    # 3 seng
r8 = Y * 8; j = np.floor(r8).astype(int); fv = r8 - j; rg = np.random.default_rng(11); pr, po = rg.random(8)[j % 8], rg.random(8)[j % 8]; sj = halus(.006, 0, np.abs(((X + po) % 1) - .5)); sr = derau(1.35, 12, ax=5, ay=.35); h = .012 * (1 - fv) - .010 * halus(.07, 0, 1 - fv) + .0012 * sr; t(1.6, lapis(gaussian_filter(h, .8, mode='wrap'), .50 + (pr - .5) * .13 + .045 * sr - .22 * halus(.90, 1, fv) - .18 * sj - .05 * halus(.6, 2, derau(1.7, 13)), 1.6, .8))   # 4 papan
sr = derau(1.4, 14, ax=.3, ay=6); t(1.0, lapis(.0016 * sr, .5 + .06 * sr + .02 * derau(1.6, 15), 1.0))                                               # 5 kayu
b, e = derau(1.7, 16), derau(.4, 17, lo=60); pr = halus(2.0, 3.2, derau(.3, 18, lo=40)); t(3.0, lapis(b * .0018 + e * .0006 - pr * .004, .5 + .035 * b + .02 * e - .10 * pr - .05 * halus(.7, 2, derau(1.9, 19)), 3.0))   # 6 beton
fx, fy, q, tp = bata_(6, 12, .5, sd=20); cl = halus(.10, .02, tp); t(1.2, lapis(-.008 * halus(.16, .02, tp) + .0008 * derau(.5, 21, lo=30), .52 + (q - .5) * .20 - .26 * cl + .03 * derau(.8, 22), 1.2, .8))    # 7 paving
a, b2, i = sel(70, 23); d = b2 - a; q = np.random.default_rng(24).random(70)[i]; t(2.4, lapis(.05 * halus(0, .06, d) + .004 * derau(1.3, 25), .52 + (q - .5) * .22 - .30 * halus(.022, .004, d) + .04 * derau(1, 26), 2.4, .7))   # 8 batu
fx, fy, q, tp = bata_(5, 20, .5, sd=27); cl = halus(.13, .05, tp); t(1.25, lapis(-.005 * cl + .0009 * derau(.6, 28, lo=20), .47 + (q - .5) * .20 + .16 * cl + .03 * derau(.9, 29), 1.25, .8))   # 9 bata
a, b2, i = sel(5200, 30); q = np.random.default_rng(31).random(5200)[i]; bt = halus(.010, .003, a); t(2.2, lapis(.0035 * bt * (.4 + q) + .0010 * derau(.4, 32, lo=40), .47 + .10 * bt * (q - .35) + .030 * derau(1.6, 33) + .025 * derau(.3, 34, lo=80), 2.2))   # 10 aspal
b = derau(1.8, 35); a, b2, i = sel(420, 36); q = np.random.default_rng(37).random(420)[i]; ks = halus(.020, .010, a) * (q > .62); t(3.6, lapis(.010 * b + .012 * ks + .0025 * derau(.6, 38, lo=25), .5 + .055 * b + .12 * ks * (q - .5) + .03 * derau(.5, 39, lo=40), 3.6))   # 11 tanah
rm = np.zeros((N, N)); al = np.zeros((N, N))
for k, (ax, ay) in enumerate(((1, 6), (2, 5), (.8, 4), (1.4, 7))):
    z = derau(.55, 50 + k, ax=ay * .5, ay=ax * .25, lo=14); z = np.roll(z, k * 37, 1); th = (k - 1.5) * .35; Xi = (X * N + th * Y * N).astype(int) % N if k % 2 == 0 else np.arange(N)[None, :].repeat(N, 0); z = z[np.arange(N)[:, None], Xi]; rm = np.maximum(rm, z)
t(2.4, lapis(gaussian_filter(rm, .7, mode='wrap') * .010, .36 + .085 * rm + .05 * derau(1.7, 58), 2.4, .9))                                             # 12 rumput
t(2.0, lapis(derau(2.6, 40) * .0012, .5 + 0 * X, 2.0))                                                                                                 # 13 kaca
wv = np.sin(2 * np.pi * X * 64) * np.sin(2 * np.pi * Y * 64); lp = derau(2.2, 42, ax=2, ay=.5); t(1.4, lapis(.0004 * wv + .010 * lp, .5 + .03 * wv + .05 * lp, 1.4, .7))   # 14 kain
sr = derau(.6, 43, ax=.2, ay=8, lo=8); t(1.0, lapis(.0003 * sr, .5 + .03 * sr + .03 * derau(1.7, 44), 1.0))                                               # 15 logam
im = np.concatenate(L, 0); im = Image.fromarray((im * 255).round().astype('u1'), 'RGB'); im.save(K + 'bahan.webp', quality=90, method=6); im.resize((256, 256 * 16), Image.BOX).save(K + 'bahan-k.webp', quality=88, method=6)
import os; print(im.size, os.path.getsize(K + 'bahan.webp') >> 10, 'KB', os.path.getsize(K + 'bahan-k.webp') >> 10, 'KB', 'ukuran', S)
o = Image.new('RGB', (4 * 260, 4 * 260))
for i, l in enumerate(L):
    s = np.clip(l[..., 2] * 1.6 * (l[..., 0] * -.9 + .45 + l[..., 1] * .9 - .45 + .75), 0, 1); o.paste(Image.fromarray((np.repeat(s[..., None], 3, -1) * 255).astype('u1')).resize((256, 256)), (i % 4 * 260, i // 4 * 260))
o.save('/tmp/bahan.png')
