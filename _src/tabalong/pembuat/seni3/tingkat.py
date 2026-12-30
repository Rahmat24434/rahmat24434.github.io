"""Empat tingkat rincian untuk satu model, semuanya memakai titik sudut yang sama:
0 = semua segitiga yang bisa terlihat dari luar; 1, 2, 3 = makin sederhana untuk jarak makin jauh.
Segitiga dipilih dari yang benar-benar tampak (tampak.c), disederhanakan, lalu yang sumbangannya hampir nol dibuang."""
import ctypes, os, numpy as np, meshoptimizer as M
_L = ctypes.CDLL(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tampak/tampak.so')); _f = np.ctypeslib.ndpointer('f4', flags='C'); _u = np.ctypeslib.ndpointer('u4', flags='C'); _i = np.ctypeslib.ndpointer('i4', flags='C'); _d = np.ctypeslib.ndpointer('f8', flags='C')
_L.tampak.argtypes = [_f, ctypes.c_int, _u, ctypes.c_int, ctypes.c_double, _d, ctypes.c_int, ctypes.c_int, _i, _i]
from meshoptimizer._loader import lib as _mo
_z = ctypes.c_size_t; _S = _mo.meshopt_simplifyWithAttributes; _S.restype = _z; _S.argtypes = [_u, _u, _z, _f, _z, _z, _f, _z, _f, _z, ctypes.c_void_p, _z, ctypes.c_float, ctypes.c_uint, ctypes.c_void_p]
def lihat(P, T, s, el, naz):
    """jumlah titik gambar tiap segitiga dari semua arah, pada ukuran titik s meter"""
    if not len(T): return np.zeros(0, 'i4')
    c = np.zeros(len(T), 'i4'); t = np.zeros(len(T), 'i4'); _L.tampak(P, len(P), T.reshape(-1), len(T), s, np.radians(np.array(el, 'f8')), len(el), naz, c, t); return t
def sederhana(T, P, A, e, h=.17):
    """meshoptimizer: letak boleh bergeser e meter, warna dan gelap terang ikut dihitung seberat e/h"""
    I = np.ascontiguousarray(T.reshape(-1), 'u4'); d = np.zeros_like(I); na = A.shape[1]; k = _S(d, I, len(I), P.reshape(-1), len(P), 12, A.reshape(-1), na * 4, np.full(na, e / h if h else 0, 'f4'), na, None, 0, float(e), M.SIMPLIFY_ERROR_ABSOLUTE | M.SIMPLIFY_PRUNE, None); return d[:k].reshape(-1, 3).copy()
def satukan(P, W, B, U=None):
    """titik yang letak, bahan, dan warnanya sama dianggap satu walau arahnya berbeda; dipakai tingkat jauh yang arahnya dihitung ulang di layar"""
    K = [np.round(P * 500).astype('i4'), (W[:, :3] // 10).astype('i4'), B.astype('i4')]
    if U is not None: K.append(np.where(B[:, :1] > 15, U.astype('i4'), 0))
    _, d, b = np.unique(np.concatenate(K, 1), axis=0, return_index=True, return_inverse=True); return d[b.reshape(-1)].astype('u4')
def pangkas(T, w, q, maks=None):
    """segitiga paling penting sampai bagian q dari seluruh yang tampak, urutan asli dipertahankan"""
    o = np.argsort(-w, kind='stable'); c = np.cumsum(w[o]); n = int(np.searchsorted(c, q * c[-1]) + 1) if len(c) and c[-1] else 0
    if maks: n = min(n, maks)
    k = np.zeros(len(T), bool); k[o[:n]] = True; return T[k & (w > 0)]
def rapi(T, nv):
    if not len(T): return T
    I = np.ascontiguousarray(T.reshape(-1), 'u4'); d = np.zeros_like(I); M.optimize_vertex_cache(d, I, vertex_count=nv); return d.reshape(-1, 3)
def buat(P, W, T, r, B, U=None, jarak=None):
    """P titik (n,3) meter, W warna+gelap (n,4) 0..255, T segitiga (t,3), r jari-jari, B bahan (n,4), U letak tulisan (n,2); jarak = batas tingkat 1 ke 2.
    Hasil: lima daftar segitiga (0 = utuh, dipakai sampai setengah jarak), segitiga bertulisan (bahan > 15) selalu di akhir daftar.
    Dua yang terakhir memakai titik gabungan sehingga arah permukaannya harus dihitung di layar"""
    P = np.ascontiguousarray(P, 'f4'); A = np.ascontiguousarray(W / 255., 'f4'); T = np.ascontiguousarray(T, 'u4'); T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]; s1 = (jarak or 26 + 2.2 * r) / 844 * .92
    def susun(X): t = B[X[:, 0], 0] > 15; return np.concatenate([rapi(X[~t], len(P)), X[t]])
    H = [susun(T)]
    if len(T) < 40: return H * 5
    G = satukan(P, W, B, U); low, tg = [-8, 1, 8, 20], [50, 82]; D = T
    for i, (f, e, h, q) in enumerate(((.5, .7, .17, .992), (1, .75, .17, .985), (2.4, 1.1, .4, .955), (5.5, 1.5, 1.2, .93))):
        s = s1 * f; naz = 16 if i == 0 else 24; g = lambda X: lihat(P, X, s, low, naz) + .4 * lihat(P, X, s, tg, naz // 2); w = g(D); X = D = D[w > 0]
        if i > 1: X = G[X]; X = X[(X[:, 0] != X[:, 1]) & (X[:, 1] != X[:, 2]) & (X[:, 0] != X[:, 2])]
        if len(X) > 60: X = sederhana(X, P, A, s * e, h)
        X = pangkas(X, g(X), q); H.append(susun(X) if len(X) and len(X) < len(H[-1]) * .97 else H[-1])
    return H
SMP = os.environ.get('TINGKAT', '/home/claude/tabalong/data/tingkat'); _k = None
def simpanan(P, W, T, r, B, U=None, jarak=None):
    """seperti buat(), tetapi hasil yang sudah pernah dihitung diambil dari simpanan"""
    global _k; import hashlib; _k = _k or hashlib.sha1(open(__file__, 'rb').read()).digest(); os.makedirs(SMP, exist_ok=True); h = hashlib.sha1(_k + np.asarray(P, 'f4').tobytes() + W.tobytes() + T.tobytes() + B.tobytes() + (U.tobytes() if U is not None else b'') + repr((round(r, 4), jarak)).encode()).hexdigest(); f = f'{SMP}/{h}.npz'
    if os.path.exists(f): z = np.load(f); H = [z['h0']]; return [H.append(z[f'h{i}'] if f'h{i}' in z else H[-1]) or H for i in (1, 2, 3, 4)][-1]
    H = buat(P, W, T, r, B, U, jarak); np.savez_compressed(f, h0=H[0], **{f'h{i}': H[i] for i in (1, 2, 3, 4) if H[i] is not H[i - 1]}); return H
def seragam(H, B):
    """berapa segitiga yang ketiga titiknya berbeda bahan (harus nol atau hampir nol)"""
    return [int((np.any(B[h[:, 0]] != B[h[:, 2]], 1) | np.any(B[h[:, 1]] != B[h[:, 2]], 1)).sum()) for h in H]
if __name__ == '__main__':
    import sys, json, time
    R = '/home/claude/tabalong/data/tiga/'; S = np.zeros(7, 'i8')
    for n in sys.argv[1:]:
        j = json.load(open(R + n + '.json')); b = open(R + n + '.bin', 'rb').read(); v, t, l = j['v'], j['t'], j.get('l', 0); ps = np.frombuffer(b, 'u2', v * 4).reshape(-1, 4); wn = np.frombuffer(b, 'u1', v * 4, v * 12).reshape(-1, 4); bh = np.frombuffer(b, 'u1', v * 4, v * 16).reshape(-1, 4); T = np.frombuffer(b, 'u4' if j['u'] else 'u2', t * 3, v * 20 + (v * 8 if l else 0)).reshape(-1, 3); P = ps[:, :3] / 65535 * np.array(j['d']); a, dd = j['a'], j['d']; r = float(np.hypot(max(abs(a[0]), abs(a[0] + dd[0])), max(abs(a[1]), abs(a[1] + dd[1])))); t0 = time.time(); H = buat(P, wn, T, r, bh, None, 34 if j.get('rd') else None); x = [t, j['j']] + [len(h) for h in H]; S += x; print(n, x, 'beda bahan', seragam(H, bh), round(time.time() - t0, 2), 's')
    print('jumlah', S)
