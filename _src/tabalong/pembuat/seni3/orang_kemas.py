"""Merapikan jala orang dan hewan sebelum dikemas: arah permukaan per sudut (lipatan tajam dan lapisan kain yang berdekatan tidak saling mencampur),
gelap celah dihitung ulang, tanda bagian yang boleh berganti warna (baju, bukan kulit atau wajah), dan dua tingkat sederhana untuk jarak jauh."""
import ctypes, numpy as np, scipy.sparse as sp, tingkat as K
_f = np.ctypeslib.ndpointer('f4', flags='C'); _u = np.ctypeslib.ndpointer('u4', flags='C'); K._L.gelap.restype = None; K._L.gelap.argtypes = [_f, _u, ctypes.c_int, _f, _f, ctypes.c_int, ctypes.c_int, ctypes.c_double, ctypes.c_double, _f]
def okt(n):
    """arah -> dua bilangan 0..63 (oktahedral)"""
    n = n / (np.abs(n).sum(-1, keepdims=True) + 1e-12); x, y, z = n[..., 0], n[..., 1], n[..., 2]; m = z < 0; x2, y2 = (1 - np.abs(y)) * np.where(x >= 0, 1, -1), (1 - np.abs(x)) * np.where(y >= 0, 1, -1); x, y = np.where(m, x2, x), np.where(m, y2, y); return np.stack([np.round((x * .5 + .5) * 63), np.round((y * .5 + .5) * 63)], -1).astype('u1')
def wajah(c, P, T):
    """Kepala hasil penyederhanaan kehilangan bola mata sehingga yang tampak rongga merah. Warna merah diganti warna kulit dan bibir wajar,
    lalu tiap sisi diberi mata (putih, selaput pelangi, kilau, garis bulu mata) yang ikut gerak kepala. Hasil: c, P, T, jumlah segitiga mata"""
    al = (c[:, :3] == [29, 22, 18]).all(1); p = P[0]
    if al.sum() != 12 or (p[al, 1] > 0).sum() != 6 or np.ptp(p[al, 0]) > .06 or np.ptp(p[al, 1]) > .16: return c, P, T, 0, np.zeros(len(c), bool)
    kr, kn = p[al & (p[:, 1] > 0)], p[al & (p[:, 1] < 0)]; bx, bz = p[al, 0].mean(), p[al, 2].mean(); sk = float(np.clip(abs(kr[:, 1].mean() - kn[:, 1].mean()) / .066, .92, 1.08)); q = c[:, :3].astype('f8'); r, g, b = q.T; mg = r / np.maximum(g, 1)
    kot = (np.abs(p[:, 1]) < .066) & (p[:, 2] > bz - .118) & (p[:, 2] < bz + .016) & (p[:, 0] > bx - .135) & ~al; kt = kot & (mg > 1.15) & (mg < 1.62) & (g > b) & (r > 70); kulit = np.median(q[kt], 0) if kt.sum() > 8 else np.array([200., 140, 100])
    c = c.copy(); mk = kulit[0] / max(kulit[1], 1); ck = kot & (mg > mk * 1.13) & (r > 1.75 * b) & (r > 60); sb = kt.copy()  # hanya yang menyambung dengan kulit wajah, jadi kerudung atau topi merah tidak ikut
    while True:
        t_ = sb[T].any(1); n_ = np.zeros(len(c), bool); n_[T[t_].reshape(-1)] = True; n_ &= ck & ~sb
        if not n_.any(): break
        sb |= n_
    me = sb & ck; sf = sb.copy()  # seluruh kulit wajah yang menyambung: tidak pernah ikut berganti warna
    while True:
        n_ = np.zeros(len(c), bool); n_[T[sf[T].any(1)].reshape(-1)] = True; n_ &= kot & ~sf
        if not n_.any(): break
        sf |= n_
    mata = p[:, 2] > bz - .050
    for i in np.where(me)[0]:
        t = np.clip((mg[i] / mk - 1.13) / 1.0, 0, 1); dl = p[i, 0] < bx - .030
        c[i, :3] = np.clip(kulit * (.80 if mata[i] else 1) if mata[i] else kulit * (1 - t) + kulit * (np.array([.46, .34, .34]) if dl else np.array([.84, .66, .68])) * t, 0, 255)
    e = p[T]; dk = (np.abs(e[:, :, 1]).min(1) < .06) & (e[:, :, 2].max(1) > bz - .05) & (e[:, :, 2].min(1) < bz + .02) & (e[:, :, 0].max(1) > bx - .06); E = e[dk]; Tk = T[dk]
    def depan(y, z):
        """letak x permukaan terdepan pada (y,z)"""
        a, b_, d = E[:, 0], E[:, 1], E[:, 2]; ar = (b_[:, 1] - a[:, 1]) * (d[:, 2] - a[:, 2]) - (b_[:, 2] - a[:, 2]) * (d[:, 1] - a[:, 1]); ok = np.abs(ar) > 1e-12; ar = np.where(ok, ar, 1); u = ((y - a[:, 1]) * (d[:, 2] - a[:, 2]) - (z - a[:, 2]) * (d[:, 1] - a[:, 1])) / ar; v = ((b_[:, 1] - a[:, 1]) * (z - a[:, 2]) - (b_[:, 2] - a[:, 2]) * (y - a[:, 1])) / ar; m = ok & (u >= -1e-6) & (v >= -1e-6) & (u + v <= 1 + 1e-6); X_ = np.where(m, a[:, 0] + u * (b_[:, 0] - a[:, 0]) + v * (d[:, 0] - a[:, 0]), -9); k = int(X_.argmax()); return (float(X_[k]), k) if m.any() else None
    V, W, F = [], [], []; HW, HU, HL = .0152 * sk, .0058 * sk, .0050 * sk; atas = lambda t: HU * np.maximum(0, 1 - t * t) ** .75; bawah = lambda t: -HL * np.maximum(0, 1 - t * t) ** .9
    for sg in (1, -1):
        rm = me & mata & (p[:, 1] * sg > .004); yc = sg * float(np.clip((np.abs(p[rm, 1]).min() + np.abs(p[rm, 1]).max()) / 2 if rm.sum() > 4 else .031, .0285, .0335)); zc = bz - .0150 * sk
        # bidang mata mengikuti permukaan wajah di sekelilingnya
        h = depan(yc, zc); w_ = c[Tk[h[1]], :3].mean(0) if h else kulit
        if h and not me[Tk[h[1]]].any() and np.ptp(w_) < .16 * w_.max(): continue  # kacamata menutupi mata
        A, B = [], []
        for u in np.linspace(-.021, .021, 7):
            for w in (-.016, -.011, -.006, 0, .005):
                x = depan(yc + u, zc + w)
                if x is not None: A.append([1, u, w]); B.append(x[0])
        A, B = np.array(A), np.array(B); o = B > np.median(B) - .012; k, *_ = np.linalg.lstsq(np.vstack([A[o], [[0, .02, 0], [0, 0, .03]]]), np.append(B[o], [-.02 * sg * .28, 0]), rcond=None); k[1] = np.clip(k[1] * sg, -.62, -.10) * sg; k[2] = np.clip(k[2], -.35, .25); lebih = [B[i] - A[i] @ k for i in range(len(B)) if abs(A[i][1]) < .012 and -.008 < A[i][2] < .006]; k[0] += float(np.clip(max(lebih) if lebih else 0, -.002, .006)) + .0008
        def titik(u, w, n, wr): V.append([k[0] + k[1] * u + k[2] * w + n - .10 * (abs(u) / HW) ** 2 * .012, yc + u, zc + w]); W.append(wr); return len(V) - 1
        def lurus(L): 
            for a, b_, d in L: x = np.cross(np.array(V[b_]) - V[a], np.array(V[d]) - V[a])[0]; F.append((a, b_, d) if x > 0 else (a, d, b_))
        tt = np.linspace(-1, 1, 9); naik = lambda t: .0011 * t * sg  # sudut luar sedikit lebih tinggi
        a = [titik(t * HW, atas(t) + naik(t), 0, (236, 232, 226)) for t in tt]; d = [titik(t * HW, bawah(t) + naik(t), 0, (226, 218, 210)) for t in tt]; lurus([x for i in range(8) for x in ((a[i], a[i + 1], d[i]), (a[i + 1], d[i + 1], d[i]))])
        def cakram(R, n, wr, m, cy=.0006): o = titik(0, cy, n, wr); L = [titik(R * np.cos(h), float(np.clip(cy + R * np.sin(h), bawah(R * np.cos(h) / HW) + .0002, atas(R * np.cos(h) / HW) - .0002)), n, wr) for h in np.linspace(0, 2 * np.pi, m, endpoint=False)]; lurus([(o, L[i], L[(i + 1) % m]) for i in range(m)])
        cakram(.0061 * sk, .0005, (62, 38, 24), 10); cakram(.0031 * sk, .0009, (14, 10, 8), 6); z = [titik(x, y, .0013, (252, 252, 250)) for x, y in ((.0010, .0016), (.0028, .0016), (.0028, .0034), (.0010, .0034))]; lurus([(z[0], z[1], z[2]), (z[0], z[2], z[3])])
        tb = lambda t: .0022 * sk * max(.15, 1 - (.5 * (1 - t * sg)) ** 3); a = [titik(t * HW * 1.04, atas(t) + naik(t) - .0003, .0011, (26, 18, 14)) for t in tt]; d = [titik(t * HW * 1.04, atas(t) + naik(t) + tb(t), .0004, (26, 18, 14)) for t in tt]; lurus([x for i in range(8) for x in ((a[i], a[i + 1], d[i]), (a[i + 1], d[i + 1], d[i]))])
    if not V: return c, P, T, 0, sf | al
    # gerak kepala: putaran dan geseran terbaik dari titik wajah tiap sikap
    V = np.array(V); K_ = kot | al; X = p[K_]; mx = X.mean(0); N = np.zeros((len(P), len(V), 3))
    for f in range(len(P)): Y = P[f][K_]; my = Y.mean(0); u, s_, vt = np.linalg.svd((X - mx).T @ (Y - my)); D = np.diag([1, 1, np.sign(np.linalg.det(vt.T @ u.T))]); N[f] = (V - mx) @ (vt.T @ D @ u.T).T + my
    n = len(c); return np.concatenate([c, np.concatenate([np.array(W, 'u1'), np.full((len(W), 1), 255, 'u1')], 1)]), np.concatenate([P, N], 1), np.concatenate([T, np.array(F) + n]), len(F), np.concatenate([sf | al, np.ones(len(W), bool)])
def rapikan(c, P, T, sudut=66, dekat=38, hewan=False):
    """c warna (v,4), P letak (f,v,3) meter, T segitiga (t,3) -> warna, letak, arah, tanda, daftar segitiga per tingkat"""
    P = P.astype('f8'); T = T.astype('i8'); c, P, T, nm, tt_ = wajah(c, P, T); nf = len(P); mt = np.arange(len(T)) >= len(T) - nm; e = np.cross(P[:, T[:, 1]] - P[:, T[:, 0]], P[:, T[:, 2]] - P[:, T[:, 0]]); lu = np.linalg.norm(e, axis=-1); r = np.where(lu[0] > 2e-7, 0, lu.argmax(0)); hidup = lu.max(0) > 1e-9; T, e, lu, r, mt = T[hidup], e[:, hidup], lu[:, hidup], r[hidup], mt[hidup]; nt = len(T); t_ = np.arange(nt)
    n0 = e[r, t_] / (lu[r, t_][:, None] + 1e-15); pj = np.repeat(t_, 3); vj = T.reshape(-1); kc = np.concatenate([r[pj][:, None], np.round(P[r[pj], vj] / .004).astype('i8')], 1); _, g = np.unique(kc, axis=0, return_inverse=True); g = g.reshape(-1)
    # tiap sudut memakai segitiga tetangga yang arahnya cukup sejalan
    o = np.argsort(g, kind='stable'); bt = np.flatnonzero(np.diff(g[o])) + 1; I, J = [], []; cs = np.cos(np.radians(sudut))
    for q in np.split(o, bt): d = n0[pj[q]] @ n0[pj[q]].T > cs; a, b = np.nonzero(d); I.append(q[a]); J.append(pj[q[b]])
    S = sp.csr_matrix((np.ones(sum(map(len, I))), (np.concatenate(I), np.concatenate(J))), shape=(nt * 3, nt)); S.data[:] = 1; w = r[pj]; N0 = np.zeros((nt * 3, 3)); 
    for f in np.unique(w): m = w == f; N0[m] = (S[m] @ e[f])
    N0 /= np.linalg.norm(N0, axis=1, keepdims=True) + 1e-15
    # titik lama yang sama persis (letak semua sikap dan warna) disatukan, lalu dipecah menurut arah
    _, b = np.unique(np.concatenate([np.round(P.transpose(1, 0, 2).reshape(P.shape[1], -1) * 4000).astype('i8'), c.astype('i8') // 6], 1), axis=0, return_inverse=True); b = b.reshape(-1); kl = np.zeros(nt * 3, 'i8'); L = {}; as_ = []; cd = np.cos(np.radians(dekat)); wk = []
    for i in range(nt * 3):
        k = int(b[vj[i]]); D = L.setdefault(k, [])
        for z in D:
            if wk[z] @ N0[i] > cd and w[i] == as_[z][1]: kl[i] = z; break
        else: kl[i] = len(as_); D.append(len(as_)); as_.append((int(vj[i]), int(w[i]))); wk.append(N0[i])
    m = len(as_); C = sp.csr_matrix((np.ones(nt * 3), (kl, np.arange(nt * 3))), shape=(m, nt * 3)) @ S; asal = np.array([q[0] for q in as_]); rf = np.array([q[1] for q in as_]); N = np.stack([C @ e[f] for f in range(nf)]); p = np.linalg.norm(N, axis=-1, keepdims=True); cad = N[rf, np.arange(m)]; cad = cad / (np.linalg.norm(cad, axis=-1, keepdims=True) + 1e-15); N = np.where(p > 1e-9, N / (p + 1e-15), cad[None]); T2 = kl.reshape(-1, 3); P2 = P[:, asal]; c2 = c[asal].copy()
    # gelap celah dari sikap diam; alat tangan yang tidak tampak saat diam dianggap terang
    bd = r == 0; h = np.zeros(m, 'f4'); Pf = np.ascontiguousarray(P2[0], 'f4'); K._L.gelap(Pf, np.ascontiguousarray(T2[bd].reshape(-1), 'u4'), int(bd.sum()), Pf, np.ascontiguousarray(N[0], 'f4'), m, 32, .35, .018, h); c2[:, 3] = np.round(255 * np.where(rf == 0, .35 + .65 * (1 - h), 1))
    # bagian yang boleh berganti warna: berwarna, bukan kulit, dan bukan bibir, mata, atau alis
    q = c2[:, :3] / 255.; mx, mn = q.max(1), q.min(1); sa = (mx - mn) / np.maximum(mx, .02); hr = (q[:, 1] - q[:, 2]) / np.where(np.abs(q[:, 0] - q[:, 2]) < .02, .02, q[:, 0] - q[:, 2]); ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); kulit = (q[:, 1] <= q[:, 0] + 1e-9) * (q[:, 2] <= q[:, 1] + 1e-9) * ss(.16, .30, hr) * ss(.84, .70, hr); tn = ss(.14, .30, sa) * (1 - kulit)
    tn[tt_[asal]] = 0
    # tingkat jauh: hanya bagian yang tampak pada beberapa sikap; alat tangan ikut disederhanakan pada sikap saat dipakai
    Q = P2[rf, np.arange(m)].copy(); Q[:, 0] += rf * 5.; Q = np.ascontiguousarray(Q, 'f4'); A = np.ascontiguousarray(c2[:, :3] / 255., 'f4'); H = [T2]; TT = np.ascontiguousarray(T2, 'u4'); lh = np.zeros(nt, 'i8')
    for f in sorted({0, *np.linspace(0, nf - 1, 5).astype(int).tolist()}): lh += K.lihat(np.ascontiguousarray(P2[f], 'f4'), TT, .012, [-4, 12, 45], 14)
    V = TT[(lh > 0) & ~mt]; vm = TT[mt]; vm = vm[(c2[vm[:, 0], :3] != [252, 252, 250]).any(1) & (c2[vm[:, 0], :3] != [14, 10, 8]).any(1)]  # mata tetap ada di jarak sedang, tanpa kilau dan anak mata
    for s in (.011, .034): X = K.sederhana(V, Q, A, s, .25); X = X[(X[:, 0] != X[:, 1]) & (X[:, 1] != X[:, 2]) & (X[:, 0] != X[:, 2])]; X = np.concatenate([X, vm]) if s < .02 else X; H.append(X if len(X) else H[-1])
    return c2, P2, N, np.round(tn * 255).astype('u1'), [K.rapi(np.ascontiguousarray(x, 'u4'), m) for x in H]
if __name__ == '__main__':
    import json, glob, os, sys, time
    O = '/home/claude/tabalong/data/orang3/'
    for n in sys.argv[1:]:
        j = json.load(open(O + n + '.json')); b = open(O + n + '.bin', 'rb').read(); v, nf = j['v'], len(j['f']); c = np.frombuffer(b, 'u1', v * 4).reshape(-1, 4); P = np.frombuffer(b, 'u2', v * nf * 4, v * 4).reshape(nf, v, 4)[:, :, :3] / 65535 * np.array(j['d']) + np.array(j['a']); T = np.frombuffer(b, 'u2', j['t'] * 3, v * 4 + v * nf * 8).reshape(-1, 3); t0 = time.time(); c2, P2, N, tn, H = rapikan(c, P, T); print(n, 'titik', v, '->', len(c2), 'segitiga', len(T), [len(h) for h in H], 'boleh ganti warna', round(float((tn > 128).mean()), 2), round(time.time() - t0, 2), 's')
