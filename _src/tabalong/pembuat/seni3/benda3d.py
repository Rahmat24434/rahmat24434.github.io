# benda3d.py: kendaraan versi mode 3D (badan dibentuk dari penampang), menimpa fungsi mobil/roda/motor duniaseni. Ukuran luar tetap sama.
import bmesh as _bm
def putarp(pf, sg, m, di, ke=1, sumbu='y', nama='putar'):
    """benda putar: pf [(jari, letak sepanjang sumbu)] mengelilingi sumbu y di titik di"""
    b = _bm.new(); R_ = [[b.verts.new((di[0] + r * cos(2 * pi * i / sg), di[1] + a * ke, di[2] + r * sin(2 * pi * i / sg))) for i in range(sg)] if r > 1e-4 else [b.verts.new((di[0], di[1] + a * ke, di[2]))] for r, a in pf]
    for p, q in zip(R_, R_[1:]):
        for i in range(sg):
            j = (i + 1) % sg; f = [p[i % len(p)], p[j % len(p)], q[j % len(q)], q[i % len(q)]]; u = []; [u.append(v) for v in f if v not in u]
            if len(u) > 2: b.faces.new(u)
    _bm.ops.recalc_face_normals(b, faces=b.faces[:]); o = A.dari_bm(b, nama, m, True); A.datar(o, 40); return o
def roda_baru(x, y, r, l, *a, **k):
    s_ = 1 if y > 0 else -1 if y < 0 else 0; ban, bsr, pk = hitam(), A.bahan('velg', '#c9cdd2', .28, .85), A.bahan('rem', '#3a3d41', .6, .4); mt = s_ == 0; q = [putarp([(r * .66, -l / 2 + .005), (r * .90, -l / 2), (r * .985, -l * .32), (r, 0), (r * .985, l * .32), (r * .90, l / 2), (r * .66, l / 2 - .005)], 22, ban, (x, y, r))]
    if mt:
        q += [putarp([(r * .60, -.022), (r * .70, -.022), (r * .70, .022), (r * .60, .022), (r * .60, -.022)], 22, bsr, (x, y, r)), putarp([(0, -.045), (r * .17, -.045), (r * .17, .045), (0, .045)], 10, bsr, (x, y, r))]
        for i in range(5): c, d = cos(2 * pi * i / 5 + .3), sin(2 * pi * i / 5 + .3); q.append(A.kotak((r * .52, .024, .030), (x + c * r * .37, y, r + d * r * .37), bsr, 0, putar=(0, -(2 * pi * i / 5 + .3), 0)))
        q.append(putarp([(r * .22, 0), (r * .44, 0), (r * .44, .006), (r * .22, .006), (r * .22, 0)], 16, pk, (x, y + .05, r)))
    else:
        yo = y + s_ * (l / 2 - .012); q += [putarp([(0, -.05), (r * .67, -.05), (r * .67, 0), (r * .63, .012), (r * .60, 0), (r * .60, -.045)], 22, bsr, (x, yo, r), s_), putarp([(0, .008), (r * .13, .004), (r * .16, -.02)], 10, bsr, (x, yo, r), s_)]
        for i in range(5): t = 2 * pi * i / 5 + .2; c, d = cos(t), sin(t); q.append(A.kotak((r * .50, .022, r * .17), (x + c * r * .36, yo - s_ * .008, r + d * r * .36), bsr, 0, putar=(0, -t, 0)))
        q.append(putarp([(0, -.046), (r * .59, -.046)], 16, pk, (x, yo, r), s_))
    return q
def badan(ST, mts, sj=40):
    """ST: [(x, [(y, z)...])] penampang dari bawah tengah ke atas tengah; mts(i, j) -> indeks bahan"""
    b = _bm.new(); n = len(ST[0][1]); V = [[(b.verts.new((x, y, z)), b.verts.new((x, -y, z))) if y > 1e-4 else (lambda v: (v, v))(b.verts.new((x, 0, z))) for y, z in P] for x, P in ST]
    def muka(L, mi):
        u = []; [u.append(v) for v in L if v not in u]
        if len(u) > 2:
            try: f = b.faces.new(u); f.material_index = mi
            except ValueError: pass
    for i in range(len(ST) - 1):
        for j in range(n - 1): mi = mts(i, j); [muka((V[i][j][k], V[i][j + 1][k], V[i + 1][j + 1][k], V[i + 1][j][k]), mi) for k in (0, 1)]
    for i, mi in ((0, 0), (len(ST) - 1, 0)): muka([V[i][j][0] for j in range(n)] + [V[i][j][1] for j in range(n - 1, -1, -1)], mi)
    _bm.ops.remove_doubles(b, verts=b.verts[:], dist=.0015); _bm.ops.recalc_face_normals(b, faces=b.faces[:]); return b
def mobil(w, L=4.2, l=1.66, h=1.66, hidung=.95, buritan=.12, kaca0=1.55, bak=False, r=.31, atap=None):
    m, g, hh = cat('mobil', w, .28, .9), gelapk(), hitam(); ma = cat('mobil', atap or w, .28, .9); K_ = A.kotak; x1, x0, hw = L / 2, -L / 2, l / 2 - .012; pn_ = hidung < .7; zb = .94 if h < 1.9 else 1.0; zl = .24; kp = zb + (.07 if not pn_ else .02); xc = x1 - hidung + (.10 if not pn_ else .16); xr = xc - (.66 if not pn_ else .52); xb = x0 + (.10 if not bak else 1.72); xe = xb + (.24 if not bak else .10); hr = hw - (.17 if not pn_ else .11); zf = .76 if not pn_ else .84
    def P(x, zt, k=1, top=None, a=0): y = hw * k; b = min(zb, zt - .02) if top is None else zb; return (x, [(0, zl + a), (y * .84, zl + a), (y - .035, zl + .07 + a), (y, .48), (y - .004, .68), (y - .035, b), (top[0], top[1] - .055) if top else (y - .13, zt - .012), (top[0] - .085, top[1] - .005) if top else (y - .30, zt), (0, zt + .018)])
    ek = [P(x0, .80 if not bak else .74, .80, a=.10), P(x0 + .025, .90 if not bak else .78, .90, a=.05), P(x0 + .10, zb if not bak else .80, .975)] if not bak else [P(x0, .74, .90, a=.08), P(x0 + .06, .80, .98), P(xb - .02, .80, 1)]
    S_ = ek + [P(xb, zb + .015, 1, (hw - .045, zb + .06))]; xs = [xe, xe + .05]; pb = (xe + .05 + xr) / 2 - .02; xk = xr - .02
    X = [xe] + ([xe + .42, xe + .50] if not bak and xr - xe > 1.9 else []) + [pb - .04, pb + .045, xr]
    for i, x in enumerate(X): t = (x - xe) / max(.1, xr - xe); S_.append(P(x, h - .005 - .035 * (1 - 4 * t * (1 - t)) * .8, 1, (hr, h - .02 - .03 * abs(2 * t - 1))))
    for f in (.5, 1): z = h - .05 + (kp + .02 - h + .05) * f; S_.append(P(xr + (xc - xr) * f, z, 1, (hr + (hw - .055 - hr) * f, max(z, zb + .03))))
    nk = len(S_) - 1; S_ += [P(xc + .03, kp, 1), P((xc + x1 - .30) / 2, (kp + zf) / 2 + .035, 1), P(x1 - .26, zf + .03, .985), P(x1 - .10, zf - .03, .93), P(x1 - .02, zf - .13, .84, a=.03), P(x1, .60, .78, a=.07)]; ib = len(ek); ik = ib + 1; ip = nk - 2
    pil = {ik + X.index(pb - .04)} | ({ik + X.index(xe + .42)} if len(X) > 4 else set())
    def mts(i, j):
        if ib <= i < nk and j == 5: return 2 if i in pil else 1 if i >= ib else 0
        if ip <= i < nk and j in (6, 7): return 1
        if i == ib and j in (6, 7): return 1
        if ik <= i < ip and j in (6, 7): return 3
        if j <= 1: return 2
        return 0
    o = A.dari_bm(badan(S_, mts), 'badan', None, True); [o.data.materials.append(x) for x in (m, g, hh, ma)]; A.datar(o, 34); q = [o]
    for t in (-1, 1):
        q += [A.pipa([(xc + .02, t * (hw - .055), zb + .02), ((xc + xr) / 2, t * ((hw - .055 + hr) / 2 + .004), (zb + h) / 2 - .01), (xr, t * hr, h - .055)], .030, ma, 6), A.pipa([(xb, t * (hw - .045), zb + .02), (xe, t * hr, h - .06)], .034, ma, 6), A.pipa([(xb + .05, t * (hw - .022), zb + .012), (xc - .02, t * (hw - .022), zb + .012)], .012, hh, 5), A.pipa([(xe, t * (hr - .02), h - .012), (xr, t * (hr - .02), h - .012)], .012, hh, 5)]
        q += [elips((.075, .055, .055), (xc - .10, t * (hw + .10), zb + .12), m), K_((.06, .12, .03), (xc - .10, t * (hw + .03), zb + .05), hh, 0), K_((.012, .012, .52), (pb, t * (hw - .002), .66), hh, 0), K_((.012, .012, .50), (xc - .06, t * (hw - .002), .64), hh, 0)] + [K_((.15, .025, .028), (x, t * (hw + .004), .80), krom(), 0) for x in ([pb + .14] + ([pb - .72] if not bak else []))] + [K_((L * .50, .018, .05), (.02, t * (hw + .003), .46), hh, 0)]
        q += [elips((.10, .19, .085), (x1 - .115, t * (hw - .27), zf - .055), A.bahan('lampurumah', '#8b9096', .2, .8)), elips((.10, .13, .060), (x1 - .095, t * (hw - .26), zf - .055), lampuk()), elips((.03, .06, .035), (x1 - .035, t * (hw - .30), .39), lampuk()), elips((.045, .075, .17 if not bak else .13), (x0 + .045, t * (hw - .10), .74 if not bak else .62), lampum()), elips((.03, .05, .05), (x0 + .03, t * (hw - .13), .50), A.bahan('sein', '#e8862a', .3))]
        for xw in (x1 - .78, x0 + .76): q += roda(xw, t * (l / 2 - .1), r, .2) + [putarp([(0, 0), (r * 1.16, 0), (r * 1.20, -.02)], 20, hh, (xw, t * (hw + .004), r + .015), t), putarp([(r * 1.16, -.01), (r * 1.17, .016), (r * 1.23, .016), (r * 1.25, -.01)], 20, m if not bak else hh, (xw, t * (hw + .002), r + .015), t)]
    pl, hf = A.bahan('plat', '#f1f1ee', .5), A.bahan('plath', '#1a1a1c', .6); q += [K_((.03, .72, .13), (x1 - .012, 0, .60), hh, 0)] + [K_((.02, .70, .014), (x1 + .008, 0, .56 + .04 * i), krom(), 0) for i in range(3)] + [K_((.05, l * .62, .11), (x1 - .03, 0, .36), hh, 0), K_((.02, .44, .13), (x1 + .012, 0, .46), pl, 0), K_((.02, .44, .13), (x0 - .012, 0, .52), pl, 0), K_((.05, l * .74, .10), (x0 + .012, 0, .37), hh, 0), K_((.04, .14, .035), (x1 + .004, 0, .60), krom(), 0)] + [K_((.006, .05, .07), (s_ * (L / 2 + .024), -.15 + .06 * i, .46 if s_ > 0 else .52), hf, 0) for s_ in (-1, 1) for i in (0, 1.2, 2, 2.8, 3.6, 4.8)]
    if not bak: q += [K_((.012, l * .70, .012), (x0 + .012, 0, zb - .06), hh, 0), K_((.03, .5, .04), (x0 + .006, 0, zb - .13), krom(), 0), A.pipa([(xb - .02, -.2, zb + .06), (xb + .10, .28, zb + .12)], .010, hh, 4), K_((.10, .60, .025), (xe - .02, 0, h + .01), ma, 0), A.pipa([(xe + .2, 0, h), (xe + .02, 0, h + .16)], .007, hh, 4)]
    q += [A.pipa([(xc + .03, .30, kp + .03), (xc - .25, -.05, kp + .25)], .009, hh, 4), A.pipa([(xc + .03, -.30, kp + .03), (xc - .25, -.62, kp + .25)], .009, hh, 4)]
    if bak: d = A.bahan('bak', '#3b3e42', .7); q += [K_((1.62, l - .12, .05), (x0 + .84, 0, .82), d, 0)] + [K_((1.70, .06, .42), (x0 + .86, t * (l / 2 - .04), 1.0), m, 0) for t in (-1, 1)] + [K_((1.72, .09, .035), (x0 + .86, t * (l / 2 - .04), 1.22), hh, 0) for t in (-1, 1)] + [K_((.06, l - .06, .42), (x0 + .05, 0, 1.0), m, 0), K_((.02, .50, .10), (x0 + .012, 0, 1.06), krom(), 0)] + [K_((.03, .07, .40), (x0 + .4 * i + .25, t * (l / 2 - .005), 1.0), m, 0) for i in range(4) for t in (-1, 1)]
    return q
def buatmotor(w='#d42a22', w2='#f4f2ec', kotakb=None):
    """motor bebek/matic: tebeng, sayap, jok, lampu, mesin, knalpot, spion, spatbor"""
    m, m2, h, kr, ms = cat('motor', w), cat('motor', w2), hitam(), krom(), A.bahan('mesin', '#5a5e63', .4, .6); K_ = A.kotak; q = roda(.64, 0, .285, .095) + roda(-.60, 0, .285, .11)
    def lof(P, mt): return A.dari_bm(badan(P, lambda i, j: 0), 'bdn', mt, True)
    def pn_(x, z0, z1, y, k=.55): zm = z0 + (z1 - z0) * k; return (x, [(0, z0), (y * .62, z0 + .01), (y * .94, z0 + (zm - z0) * .5), (y, zm), (y * .86, z1 - (z1 - zm) * .35), (y * .5, z1 - .008), (0, z1)])
    ek = lof([pn_(-.90, .655, .72, .022), pn_(-.82, .60, .755, .072), pn_(-.66, .50, .775, .118), pn_(-.44, .40, .765, .138), pn_(-.20, .38, .72, .132), pn_(-.04, .36, .56, .115), pn_(.10, .34, .46, .10)], m); A.datar(ek, 50); q.append(ek)
    dp = lof([pn_(.27, .36, .92, .16, .5), pn_(.33, .36, .97, .185, .52), pn_(.40, .42, .96, .165, .55), pn_(.47, .52, .90, .095, .55), pn_(.505, .60, .84, .03, .5)], m); A.datar(dp, 50); q.append(dp); q += [K_((.012, .27, .40), (.262, 0, .64), m2, 0, putar=(0, -.06, 0)), K_((.46, .30, .045), (.12, 0, .335), h, 0), K_((.34, .20, .012), (.12, 0, .362), A.bahan('karpet', '#3c3f44', .9), 0)]
    kp = lof([pn_(.27, .95, 1.06, .10), pn_(.34, .92, 1.09, .155), pn_(.44, .92, 1.08, .15), pn_(.53, .94, 1.04, .10), pn_(.565, .96, 1.01, .04)], m); A.datar(kp, 50); q += [kp, elips((.055, .095, .050), (.525, 0, .985), lampuk()), elips((.035, .05, .025), (.49, .085, .80), A.bahan('sein', '#e8862a', .3)), elips((.035, .05, .025), (.49, -.085, .80), A.bahan('sein', '#e8862a', .3)), K_((.05, .16, .05), (.29, 0, 1.075), h, 0, putar=(0, -.4, 0))]
    jk = lof([pn_(-.80, .755, .82, .07), pn_(-.70, .745, .855, .115), pn_(-.45, .735, .86, .125), pn_(-.28, .72, .815, .13), pn_(-.08, .70, .80, .115), pn_(.0, .68, .74, .06)], A.bahan('jok', '#1d1d20', .55)); A.datar(jk, 60); q.append(jk)
    q += [elips((.045, .085, .040), (-.865, 0, .685), lampum()), K_((.02, .17, .12), (-.885, 0, .50), A.bahan('platm', '#f1f1ee', .5), 0, putar=(0, .2, 0))] + [K_((.006, .022, .05), (-.898, -.05 + .035 * i, .50), A.bahan('plath', '#1a1a1c', .6), 0) for i in range(4)] + [elips((.022, .03, .022), (-.84, .10 * t, .60), A.bahan('sein', '#e8862a', .3)) for t in (-1, 1)] + [A.pipa([(-.62, .085 * t, .80), (-.86, .085 * t, .84), (-.90, .05 * t, .84)], .013, kr, 5) for t in (-1, 1)] + [A.pipa([(-.90, -.05, .84), (-.90, .05, .84)], .013, kr, 5)]
    q += [K_((.34, .16, .20), (-.36, 0, .335), ms, 0), putarp([(0, 0), (.095, 0), (.095, .03), (.06, .045), (0, .045)], 12, ms, (-.42, .085, .32)), putarp([(0, 0), (.085, 0), (.085, .03), (0, .04)], 12, ms, (-.36, -.085, .32), -1), A.pipa([(-.24, -.10, .26), (-.34, -.15, .23), (-.50, -.175, .27)], .022, kr, 6), A.pipa([(-.48, -.175, .265), (-.62, -.18, .31), (-.88, -.18, .39)], .046, h, 8), A.pipa([(-.60, -.225, .315), (-.82, -.225, .385)], .012, kr, 4)] + [A.pipa([(-.60, .075 * t, .285), (-.60, .10 * t, .60)], .022, kr if t < 0 else A.bahan('per', '#c93a2a', .4), 6) for t in (-1, 1)]
    q += [A.pipa([(.64, .07 * t, .285), (.555, .07 * t, .60), (.47, .06 * t, .88)], .020, kr, 6) for t in (-1, 1)] + [A.pipa([(.64 + .325 * cos(a), 0, .285 + .325 * sin(a)) for a in [radians_(d) for d in range(35, 165, 16)]], .052, m, 7), A.pipa([(-.60 + .33 * cos(a), 0, .285 + .33 * sin(a)) for a in [radians_(d) for d in range(60, 185, 18)]], .055, h, 6), K_((.10, .05, .02), (-.05, .20, .30), h, 0), A.pipa([(-.12, .10, .30), (-.02, .20, .05)], .010, kr, 4)]
    q += [A.pipa([(.27, -.35, 1.035), (.33, -.20, 1.07), (.35, 0, 1.06), (.33, .20, 1.07), (.27, .35, 1.035)], .014, kr, 6)]
    for t in (-1, 1): q += [A.pipa([(.285, .31 * t, 1.045), (.25, .43 * t, 1.02)], .020, h, 7), A.pipa([(.335, .22 * t, 1.055), (.325, .40 * t, 1.035)], .006, kr, 4), A.pipa([(.33, .22 * t, 1.07), (.31, .27 * t, 1.18), (.30, .31 * t, 1.22)], .007, h, 4), elips((.016, .072, .046), (.295, .325 * t, 1.255), h), elips((.006, .060, .037), (.279, .325 * t, 1.255), A.bahan('cermin', '#cfdde6', .05, .9))]
    if kotakb: q += [K_((.44, .46, .34), (-.74, 0, 1.04), A.bahan('boks' + kotakb, kotakb, .5), .02), K_((.47, .49, .05), (-.74, 0, 1.225), A.bahan('tutupboks', '#f3f0e6', .5), 0), K_((.45, .22, .16), (-.74, 0, 1.05), A.bahan('labelboks', '#f7e6b0', .5), 0), K_((.012, .30, .10), (-.965, 0, 1.05), A.bahan('labelboks', '#f7e6b0', .5), 0)]
    return q

def _karung(m, x, y, z, rz=0, uk=(.30, .23, .125)): o = elips(uk, (x, y, z), m, (0, 0, rz)); return [o, A.kotak((.05, .10, .07), (x + cos(rz) * uk[0] * .98, y + sin(rz) * uk[0] * .98, z + .02), m, 0, putar=(0, 0, rz))]
def _pikap():
    q = mobil('#f3f3f0', L=4.6, l=1.72, h=1.76, hidung=.9, bak=True); g = random.Random(4); kr, kr2, hj = A.bahan('krgb1', '#cdb07a', .95), A.bahan('krgb2', '#d9c7a0', .95), A.bahan('sayurbk', '#5f8f35', .9)
    for i in range(12): q += _karung((kr, kr2)[i % 2], -2.02 + .54 * (i % 3), -.52 + .345 * (i // 3), .96, g.uniform(-.12, .12))
    for i in range(5): q += _karung((kr, kr2)[i % 2], -1.85 + .56 * (i % 2), -.38 + .36 * (i // 2), 1.17, g.uniform(-.3, .3))
    q += [A.kotak((.52, .40, .30), (-1.0, .42, 1.0), A.bahan('krtbk', '#b8894a', .9), 0)] + [elips((.10, .10, .09), (-1.16 + .16 * (k % 3), .30 + .13 * (k // 3), 1.18), hj) for k in range(9)]; return wadah(q), 32, 28, (2.9, 2.25, 2.85)
D['pikap'] = _pikap
