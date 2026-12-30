"""Kemasan jala yang kecil bila di-gzip. Semua bagian berupa bita polos; pembukanya js/tiga/bongkar.js.
Titik diurutkan menurut pemakaian pertama di tingkat 0, jadi daftar segitiga cukup mencatat jarak dari titik terbaru."""
import numpy as np
def zz(a): s = a.astype('i4'); s = ((s + 32768) & 65535) - 32768; return ((s << 1) ^ (s >> 15)).astype('u2')
def bidang(a): b = np.ascontiguousarray(a).reshape(-1); return b.view('u1').reshape(len(b), -1).T.tobytes()
def beda(a, ax=-1): b = a.copy(); s = [slice(None)] * a.ndim; t = list(s); s[ax] = slice(1, None); t[ax] = slice(None, -1); b[tuple(s)] = a[tuple(s)] - a[tuple(t)]; return b
def urut(I):
    """titik menurut pemakaian pertama; hasil: daftar titik lama, dan nomor baru tiap titik"""
    u, w = np.unique(I, return_index=True); ur = I[np.sort(w)]; ba = np.zeros(int(I.max()) + 1, 'i8'); ba[ur] = np.arange(len(ur)); return ur, ba
def tanda(I):
    o = np.zeros(len(I), 'i8'); hw = 0
    for i, x in enumerate(I.tolist()):
        o[i] = hw - x; hw += x == hw
    assert (o >= 0).all(); return o
def bulat(P, a, s): q = np.round((P - np.array(a)) / s).astype('i8'); assert q.min() >= 0 and q.max() < 65536, (q.min(), q.max()); return q
def langkah(d): m = float(max(d)); return max(.0005 if m < 8 else .001, float(np.ceil(m / 65500 * 1e4) / 1e4))
def model(P, a, d, nm, wn, bh, uv, H):
    """P titik dalam meter relatif a; H daftar segitiga gabungan (n,3). Hasil: bita, jumlah titik, langkah"""
    ur, ba = urut(H.reshape(-1)); I = tanda(ba[H.reshape(-1)]); s = langkah(d); Q = bulat(P[ur], (0, 0, 0), s); v = len(ur)
    ao = np.clip(np.round(wn[ur, 3] / 4), 0, 63).astype('u1'); b = bidang(zz(beda(Q.T))) + nm[ur, :3].tobytes() + wn[ur, :3].tobytes() + ao.tobytes() + bh[ur].tobytes()
    if uv is not None: b += bidang(zz(beda(uv[ur].astype('i4').T)))
    return b + bidang(I.astype('u4' if v > 65535 else 'u2')), v, s
def orang(c, P, N2, tn, H):
    """c warna (v,4), P sikap (f,v,3) meter dari sudut kotaknya, N2 arah (f,v,2) 0..63, tn tanda ganti warna, H daftar segitiga gabungan. Hasil: bita, jumlah titik, langkah"""
    ur, ba = urut(H.reshape(-1)); I = tanda(ba[H.reshape(-1)]); s = langkah(P.reshape(-1, 3).max(0)); Q = np.stack([bulat(P[i][ur], (0, 0, 0), s) for i in range(len(P))]); Q[1:] -= Q[:1]; w = N2[:, ur].copy(); w[1:] -= w[:1]
    return c[ur].tobytes() + tn[ur].tobytes() + bidang(zz(beda(Q.transpose(0, 2, 1)).reshape(-1, len(ur)))) + w[..., 0].tobytes() + w[..., 1].tobytes() + bidang(I.astype('u2')), len(ur), s
def gerak(P, N2, H):
    """sikap tambahan satu tokoh, urutan titiknya sama dengan orang(): sikap pertama utuh, sisanya selisih dari yang pertama"""
    ur, _ = urut(H.reshape(-1)); s = langkah(P.reshape(-1, 3).max(0)); Q = np.stack([bulat(P[i][ur], (0, 0, 0), s) for i in range(len(P))]); Q[1:] -= Q[:1]; w = N2[:, ur].copy(); w[1:] -= w[:1]
    return bidang(zz(beda(Q.transpose(0, 2, 1)).reshape(-1, len(ur)))) + w[..., 0].tobytes() + w[..., 1].tobytes(), s
