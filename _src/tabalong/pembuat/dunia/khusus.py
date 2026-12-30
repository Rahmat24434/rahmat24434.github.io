"""khusus.py: letak bangunan khusus dan penanda (tidak menutupi jalan asli), sembunyikan bangunan yang tertimpa, pita air/landasan/lapangan."""
import json, re, gzip
from dasar import *
from scipy.spatial import cKDTree
from shapely.strtree import STRtree
from shapely import affinity
K = '/home/claude/tabalong/keluar/'; TP = json.load(open('tempat.json')); J = np.asarray(json.load(open(K + 'jenis.json'))); B, _ = pickle.load(open('bangunan.pkl', 'rb')); B = np.asarray(B, 'float64')
NO, E, NM, UTAMA = pickle.load(open('jalan.pkl', 'rb')); M = np.load('/home/claude/tabalong/data/lapis.npz')
from danau import terap
sd = terap(M['sd']); DN = json.load(open('danau.json'))
def airb(x, y):
    fx, fy = (x - X0) / 10 - .5, (Y0 + NY * CH - y) / 10 - .5; c, r = int(fx // 1), int(fy // 1); a, b = fx - c, fy - r; q = sd[r:r + 2, c:c + 2].astype(float) / 4 - 32
    return (q[0, 0] * (1 - a) + q[0, 1] * a) * (1 - b) + (q[1, 0] * (1 - a) + q[1, 1] * a) * b
for d in DN.values():                                    # dermaga tepat di garis air
    y = d['dy'] + 14
    while airb(d['dx'], y) < 0 and y > d['dy'] - 40: y -= .25
    d['dy'] = round(y + 1.5, 1)
garis = [LineString(e[4]) for e in E]; lb = [LEBAR[e[2]] / 2 for e in E]; TG = STRtree(garis); TB = cKDTree(B[:, :2]); P = prep(T.buffer(200))
def air(x, y): r, c = int((Y0 + NY * CH - y) // 10), int((x - X0) // 10); return sd[r, c] / 4 - 32
UK = {'kolampancing': (17, 14), 'kdesa': (15, 13), 'kdesa2': (14, 13), 'kcamat': (22, 14), 'kantor': (20, 13), 'sekolah': (26, 17), 'masjid1': (17, 14), 'masjid2': (16, 13), 'langgar': (9, 9), 'gereja': (10, 16), 'puskesmas': (19, 13), 'rsud': (31, 17), 'pasar': (28, 15), 'spbu': (23, 14), 'lapak1': (4, 3), 'lapak2': (4, 3), 'lapak3': (4, 3), 'obor': (17, 17), 'masjidagung': (30, 28), 'tugu1des': (9, 9), 'masjidpusaka': (22, 21), 'nuruliman': (16, 15), 'balaiadat': (21, 14), 'rumahbanjar': (16, 21), 'gapura': (4, 4), 'gapurabesar': (17, 4), 'tugu': (7, 7), 'tuguburung': (11, 11), 'kubahnafis': (22, 13), 'cungkup': (8, 8), 'goa': (18, 12), 'airterjun': (18, 15), 'riam': (19, 11), 'pompa': (13, 7), 'gazebo': (9, 6), 'panggung': (14, 8), 'pesawat': (20, 21), 'menara': (6, 6), 'bendungan': (28, 9), 'warungku': (10, 9), 'jukung': (6, 2), 'rusa': (2, 2), 'sutt': (6, 6), 'tangki': (13, 13), 'rumahmakan': (13, 11), 'kafe': (10, 11), 'cepatsaji': (14, 12), 'warungtenda': (7, 5), 'angkringan': (8, 6), 'tokokue': (8, 9), 'minimarket': (13, 12), 'tokohp': (9, 11), 'tokobaju': (9, 11), 'tokomebel': (9, 11), 'karaoke': (9, 11), 'bank': (14, 12), 'hotelbesar': (21, 14), 'hotelsedang': (15, 13), 'penginapan': (13, 10), 'dinas1': (20, 13), 'dinas2': (19, 13), 'polisi': (18, 12), 'damkar': (18, 14), 'kantorpos': (13, 11), 'terminal': (26, 15), 'futsal': (23, 16), 'gor': (25, 20), 'gym': (10, 10), 'kolamrenang': (30, 17), 'lapbasket': (29, 17), 'laptenis': (27, 15), 'lapvoli': (21, 13), 'gawang': (8, 3), 'tribun': (31, 10), 'panjattebing': (9, 5), 'benderagolf': (10, 9), 'apotek': (9, 9), 'klinik': (12, 11), 'cucikendaraan': (13, 9), 'pangkas': (7, 8), 'kampus': (25, 15), 'perpus': (17, 12), 'serbaguna': (21, 16), 'bioskop': (16, 13), 'tokobunga': (8, 9), 'panti': (15, 14), 'dealer': (19, 15), 'gerobak': (3, 2), 'showroom': (17, 17), 'tokobangunan': (14, 12), 'bengkel': (11, 11)}
SUDUT = {'kdesa': 1, 'kdesa2': 1, 'kcamat': 1, 'kantor': 1, 'sekolah': 1, 'masjid1': 1, 'masjid2': 1, 'langgar': 1, 'gereja': 1, 'puskesmas': 1, 'rsud': 1, 'pasar': 1, 'spbu': 1}; A4 = [-50, -18, 18, 50]
DUA = {'rumahmakan', 'kafe', 'cepatsaji', 'warungtenda', 'angkringan', 'tokokue', 'minimarket', 'tokohp', 'tokobaju', 'tokomebel', 'karaoke', 'bank', 'hotelbesar', 'hotelsedang', 'penginapan', 'dinas1', 'dinas2', 'polisi', 'damkar', 'kantorpos', 'terminal', 'futsal', 'gor', 'gym', 'kolamrenang', 'lapbasket', 'laptenis', 'lapvoli', 'tribun', 'panjattebing', 'apotek', 'klinik', 'cucikendaraan', 'pangkas', 'kampus', 'perpus', 'serbaguna', 'bioskop', 'tokobunga', 'panti', 'dealer'}  # dua arah: 0 = -18 derajat, 1 = 18
TETAP = {'masjidpusaka': -16, 'nuruliman': 16, 'balaiadat': -20, 'rumahbanjar': 20, 'tuguburung': 28, 'kubahnafis': 18, 'cungkup': 24, 'pompa': 20, 'panggung': -14, 'pesawat': 24, 'bendungan': 14}
out = []; pakai = []; tutup = np.zeros(len(B), bool)
for d in DN.values():
    for i in TB.query_ball_point((d['x'], d['y']), max(d['rx'], d['ry']) * 1.4):
        if air(B[i, 0], B[i, 1]) > -5: tutup[i] = True


def kotak(x, y, w, d, a): return affinity.translate(affinity.rotate(box(-w / 2, -d / 2, w / 2, d / 2), a, origin=(0, 0)), x, y)
def biaya(g, x, y, sp):
    c = 0
    for i in TG.query(g.buffer(6)):
        q = garis[i].distance(g) - lb[i]
        if q < .8: c += 60 + garis[i].intersection(g).length * 4
        elif q < 2: c += 3
    if sp not in ('riam', 'bendungan', 'jukung', 'dermaga', 'airterjun'):
        if air(x, y) > -6: c += 80
        l_, b_, r_, t_ = g.bounds
        c += 26 * sum(air(u, v) > -3.5 for u, v in ((l_, b_), (r_, b_), (l_, t_), (r_, t_), (x, b_ - 4), (x, b_ - 9)))      # tapak dan halaman depan harus di darat
    for h in pakai[-400:]:
        if abs(h.centroid.x - x) < 45 and abs(h.centroid.y - y) < 45 and h.intersects(g): c += 120
    return c


def taruh(sp, x, y, nama='', jenis='', geser=60, skala=1, sudut=None, label=1):
    w, d = UK.get(sp, (3, 3)); w, d = w * skala, d * skala; k = -1
    if sp in DUA:
        if sudut is None: i = TB.query((x, y))[1]; a = math.degrees(B[i, 4]) % 90 if math.dist(B[i, :2], (x, y)) < 40 else 18; a = a - 90 if a > 45 else a
        else: a = sudut
        k = 0 if a < 0 else 1; a = -18 if k == 0 else 18
    elif sp in SUDUT:
        i = TB.query((x, y))[1]; a = math.degrees(B[i, 4]) % 180 if math.dist(B[i, :2], (x, y)) < 30 else 18; a = a - 180 if a > 90 else a; k = min(range(4), key=lambda q: min(abs(A4[q] - a), 180 - abs(A4[q] - a))); a = A4[k]
    else: a = TETAP.get(sp, 0) if sudut is None else sudut
    terbaik = None
    for r in ([0] if not geser else [0, 4, 8, 12, 17, 23, 30, 38, 48, 60]):
        if r > geser: break
        for t in range(1 if r == 0 else 12):
            u, v = x + r * math.cos(t * math.pi / 6), y + r * math.sin(t * math.pi / 6); c = biaya(kotak(u, v, w, d, a), u, v, sp) + r * .5
            if terbaik is None or c < terbaik[0]: terbaik = (c, u, v)
        if terbaik[0] < 6 + r * .5: break
    c, u, v = terbaik; g = kotak(u, v, w + 1.5, d + 1.5, a); pakai.append(g)
    for i in TB.query_ball_point((u, v), max(w, d) * .75 + 12):
        if not tutup[i] and kotak(B[i, 0], B[i, 1], B[i, 2], B[i, 3], math.degrees(B[i, 4])).intersection(g).area > .12 * min(B[i, 2] * B[i, 3], w * d): tutup[i] = True
    out.append([sp, k, round(u, 1), round(v, 1), nama, jenis, round(skala, 2)] if label else [sp, k, round(u, 1), round(v, 1), '', '', round(skala, 2)]); return u, v, c


# 1. wisata lebih dulu (tetap di tempat bila titiknya asli)
def spwisata(n):
    l = n.lower()
    for p, s in [('tugu obor', ['obor']), ('masjid agung', ['masjidagung']), ('taman kota', ['tugu1des', 'gazebo']), ('tugu peringatan', ['tugu']), ('stadion', ['gapurabesar']), ('islamic center', ['masjid1*1.7']), ('expo', ['panggung', 'gapurabesar']), ('tanjung bersinar', ['gazebo', 'gapurabesar']), ('taman 10k', ['gazebo', 'gapura']), ('rusa', ['gazebo', 'rusa', 'rusa', 'rusa', 'rusa']), ('kodok', ['gazebo']), ('sirkuit', ['gapurabesar']), ('pahlawan', ['tugu']), ('masjid pusaka nurul', ['nuruliman']), ('masjid pusaka banua', ['masjidpusaka']), ('nafis', ['kubahnafis']), ('warukin', ['balaiadat', 'gapura']), ('bandar udara', ['pesawat']), ('air panas', ['riam', 'gazebo']), ('makam', ['cungkup']), ('danau', ['gazebo', 'jukung']), ('sapana', ['gapurabesar', 'gazebo', 'gazebo']), ('jembatan', ['gazebo', 'jukung']), ('rumah banjar', ['rumahbanjar']), ('burung', ['tuguburung']), ('pasar ikan', ['pasar', 'lapak1', 'lapak2']), ('idaman', ['gazebo', 'gapura']), ('haruai', ['tugu', 'gazebo']), ('goa', ['goa', 'gazebo']), ('air terjun', ['airterjun', 'gazebo']), ('bendungan', ['bendungan', 'gazebo']), ('pangelak', ['panggung', 'balaiadat', 'gapura']), ('riam', ['riam', 'gazebo']), ('sungai', ['riam', 'gazebo']), ('salikung', ['riam', 'gazebo']), ('gerbang', ['gapurabesar'])]:
        if p in l: return s
    return ['gazebo']
if True:
    for w in TP['wisata']:
        n, i, x, y, kira, foto, ket, rx, ry = w
        if kira: x, y = rx, ry
        if n.startswith('Jembatan'):                      # letakkan di ujung jembatan asli terdekat
            jb = sorted((math.dist((x, y), e[4][0]), i_) for i_, e in enumerate(E) if e[7] and LineString(e[4]).length > 25)[:1]
            if jb and jb[0][0] < 2500: q_ = E[jb[0][1]][4]; print(n, 'ke jembatan', round(jb[0][0]), 'm', E[jb[0][1]][2:4]); x, y = q_[0]; v_ = (q_[0][0] - q_[1][0], q_[0][1] - q_[1][1]); l_ = math.hypot(*v_) or 1; x, y = x + v_[0] / l_ * 14, y + v_[1] / l_ * 14
        dn = DN.get(n)
        if dn: x, y = dn['gx'], dn['gy']
        for q, s in enumerate(spwisata(n)):
            sp, sk = (s.split('*') + ['1'])[:2]; sk = float(sk); h = q * 2.4 + 1
            g = 0 if sp in ('obor', 'tuguburung') and not kira else 8 if dn else 60
            if dn and sp == 'jukung': ju = max(((7, -8.5), (-7, -8.5), (9, -13), (-9, -13), (0, -15)), key=lambda q: min(airb(dn['dx'] + q[0], dn['dy'] + q[1]), 3) - math.hypot(*q) * .05); taruh(sp, dn['dx'] + ju[0], dn['dy'] + ju[1], geser=0, label=0); taruh('dermaga', dn['dx'], dn['dy'], geser=0, label=0); continue
            u, v, c = taruh(sp, x + (q > 0) * 17 * math.cos(h), y + (q > 0) * 17 * math.sin(h), n if q == 0 else '', 'wisata', g, .85 if sp == 'obor' else .8 if sp == 'tuguburung' else sk, label=q == 0)
            if q == 0: w.append(round(u)); w.append(round(v)); w.append(sp)
print('wisata', len(out))
# 2. desa, kecamatan, layanan
GAWANG = []
def LAPANGAN(x, y):
    """lapangan bola: dua gawang di ujung lapangan asli (OSM), atau lapangan baru 74 x 46 m bila tidak tercatat"""
    c = None
    for i, t, p, r in W:
        if t.get('leisure') == 'pitch' and t.get('sport') in (None, 'soccer') and len(p) > 3:
            o = Polygon([xy(*q) for q in p]).minimum_rotated_rectangle
            if o.centroid.distance(Point(x, y)) < 60 and (c is None or o.area > c.area): c = o
    if c is None:
        b = None
        for r in range(0, 90, 10):
            for t in range(1 if r == 0 else 14):
                u, v = x + r * math.cos(t * .449), y + r * math.sin(t * .449); q = kotak(u, v, 78, 50, 0); k = sum(60 for i in TG.query(q) if garis[i].distance(q) < 3) + sum(1 for i in TB.query_ball_point((u, v), 46) if q.contains(Point(B[i, 0], B[i, 1]))) * 9 + (80 if air(u, v) > -8 else 0) + r * .4
                if b is None or k < b[0]: b = (k, u, v)
            if b[0] < 12: break
        c = kotak(b[1], b[2], 74, 46, 0); PITA_BARU.append(c)
    P_ = list(c.exterior.coords); a, b = math.dist(P_[0], P_[1]), math.dist(P_[1], P_[2]); q = (P_[0], P_[1], P_[2], P_[3]) if a < b else (P_[1], P_[2], P_[3], P_[0]); pusat = c.centroid; m = [((q[0][0] + q[1][0]) / 2, (q[0][1] + q[1][1]) / 2), ((q[2][0] + q[3][0]) / 2, (q[2][1] + q[3][1]) / 2)]
    for e in m:
        h = math.atan2(pusat.y - e[1], pusat.x - e[0]); k = round((math.degrees(h) + 90) / 30) % 12; f = 3.2; GAWANG.append(['gawang', k, round(e[0] + math.cos(h) * f, 1), round(e[1] + math.sin(h) * f, 1), '', '', 1])
    pakai.append(c.buffer(-2))
    for i in TB.query_ball_point((pusat.x, pusat.y), max(a, b) * .6):
        if c.contains(Point(B[i, 0], B[i, 1])): tutup[i] = True
    return pusat.x, pusat.y
PITA_BARU = []
MKN = {'kopi': 'kafe', 'crispy': 'cepatsaji', 'angkringan': 'angkringan', 'kue': 'tokokue', 'laut': 'warungtenda', 'mie': 'warungtenda', 'es': 'kafe'}
OLR = {'renang': 'kolamrenang', 'gor': 'gor', 'panjat': 'panjattebing', 'futsal': 'futsal', 'gym': 'gym', 'tenis': 'laptenis', 'basket': 'lapbasket', 'voli': 'lapvoli', 'golf': 'benderagolf', 'bola': '', 'sepeda': ''}
TOK = {'mini': 'minimarket', 'hp': 'tokohp', 'baju': 'tokobaju', 'mebel': 'tokomebel', 'bunga': 'tokobunga', 'pancing': 'tokohp', 'sport': 'tokobaju', 'bayi': 'tokobaju', 'bangunan': 'tokobangunan'}
def gambar_untuk(j, sub, n):
    h = sum(map(ord, n))
    if j == 'makan': return MKN.get(sub) or ('warungtenda' if n.startswith('Warung') and h % 2 else 'rumahmakan')
    if j == 'olahraga': return OLR[sub]
    if j == 'dinas': return {'bbi': 'dinas1', 'bpp': 'dinas1', 'kua': 'dinas1', 'telkom': 'kantor', 'pajak': 'kantor', 'bpjs': 'kantor', 'bupati': 'dinas2', 'dprd': 'dinas2', 'mpp': 'dinas2'}.get(sub) or ('dinas1', 'dinas2')[h % 2]
    if j == 'hotel': return {'besar': 'hotelbesar', 'sedang': 'hotelsedang', 'kecil': 'penginapan'}[sub]
    if j == 'toko': return TOK[sub]
    if j == 'motor': return {'dealer': 'dealer', 'cuci': 'cucikendaraan', 'bengkel': 'bengkel'}[sub]
    if j == 'hiburan': return {'bioskop': 'bioskop', 'karaoke': 'karaoke', 'biliar': 'karaoke', 'pancing': 'kolampancing', 'foto': 'tokohp', 'anak': 'tokobaju'}[sub]
    if j == 'sosial': return {'pmi': 'klinik', 'baznas': 'dinas1', 'panti': 'panti'}[sub]
    return {'polisi': 'polisi', 'damkar': 'damkar', 'pos': 'kantorpos', 'terminal': 'terminal', 'bank': 'bank', 'klinik': 'klinik', 'apotek': 'apotek', 'kampus': 'kampus', 'perpus': 'perpus', 'salon': 'pangkas', 'gedung': 'serbaguna'}.get(j)
PET = {'kec': 'kcamat', 'kantor': 'kantor', 'sekolah': 'sekolah', 'langgar': 'langgar', 'gereja': 'gereja', 'pura': 'gapura', 'pasar': 'pasar', 'spbu': 'spbu', 'sehat': 'puskesmas', 'tugu': 'tugu', 'taman': 'gazebo', 'makam': 'cungkup'}
nw = {re.sub(r'\W', '', w[0].lower()): w for w in TP['wisata']}; buang = []
TP['titik'] = [g for g in TP['titik'] if 'Benua Lima' not in g[0]]
for g in TP['titik']:
    n, j, x, y = g[:4]; q = re.sub(r'\W', '', n.lower())
    if any(math.dist((x, y), (w[2], w[3])) < 45 and w[4] == 0 for w in TP['wisata']) and j in ('taman', 'tugu', 'makam', 'masjid', 'pasar'): buang.append(n); g.append(None); continue
    sp = PET.get(j) or gambar_untuk(j, g[8], n)
    if j == 'masjid': sp = 'masjid1' if sum(map(ord, n)) % 2 else 'masjid2'
    if n.startswith('RS'): sp = 'rsud'
    if n.startswith('Gerbang'): sp = 'gapurabesar'
    if 'Pos Polisi' in n: sp = 'kdesa2'
    if sp == '': u, v = LAPANGAN(x, y); out.append(['', -1, round(u, 1), round(v, 1), n, j, 1])
    else: u, v, c = taruh(sp, x, y, n, j, 17 if j == 'olahraga' and g[8] in ('basket', 'voli', 'tenis', 'renang') else 60, *([1.35] if g[8] == 'renang' else []))
    g.append([round(u), round(v), round((UK.get(sp, (3, 6))[1] * (1.35 if g[8] == 'renang' else 1.7 if sp == 'x' else 1)) / 2 + 1.2, 1) if sp else 3])
    if j == 'pasar':
        for q in range(9): taruh(['lapak1', 'lapak2', 'lapak3'][q % 3], x + 24 * math.cos(q * .7), y + 24 * math.sin(q * .7), geser=23, label=0)
TP['titik'] = [g for g in TP['titik'] if g[-1] is not None]
for i, d in enumerate(TP['desa']):
    if d[4]: u, v, c = taruh('kdesa2' if i % 3 == 0 else 'kdesa', d[2], d[3], ('Kantor Kelurahan ' if d[5] else 'Kantor Desa ') + d[0], 'desa'); d += [round(u), round(v)]
    else: u, v, c = taruh('papandesa', d[7], d[8], 'Desa ' + d[0], 'desa', 17); d += [round(u), round(v)]
sx_, sy_ = LAPANGAN(1322, -884); taruh('tribun', sx_, sy_ + 31, geser=12, sudut=18, label=0); print('stadion', round(sx_), round(sy_))
# 2b. tempat untuk hidup sehari-hari (rekaan permainan, bukan usaha sungguhan)
for sp, x, y, n in [('showroom', 3085, -560, 'Dealer Banua'), ('bengkel', 3260, -640, 'Bengkel Rudi'), ('tokobangunan', 330, 420, 'Toko Bangunan Kawa'), ('kantor', 470, 640, 'Kantor Pencatatan Nikah')]:
    u, v, c = taruh(sp, x, y, n, 'hidup', 60); print(n, round(u), round(v), round(c))
# 2c. tambang dan perusahaan di letak aslinya (nama hanya penanda tempat)
UK.update({'cerobong': (5.4, 5.4), 'boiler': (30, 14), 'menaradingin': (23, 8), 'konveyor': (28, 4), 'tumpukarang': (27, 14), 'silo': (23, 7), 'praheater': (12, 10), 'kiln': (32, 6), 'tangkiminyak': (14, 14), 'garduinduk': (20, 13), 'gerbangtambang': (23, 4), 'tiangcctv': (1.4, 1), 'baksampah': (2, 1), 'gazebo': (6, 6)})
IND = []
def situs(kode, nama, pemilik, x, y, isi, ket, fakta, rad=30):
    for sp, u, v, *l in isi: taruh(sp, u, v, '', '', l[1] if len(l) > 1 else 30, l[0] if l else 1, label=0)
    r = min(((garis[i].distance(Point(x, y)), i) for i in TG.query_nearest(Point(x, y))), default=(0, 0)); q = garis[r[1]].interpolate(garis[r[1]].project(Point(x, y))); IND.append(dict(k=kode, n=nama, p=pemilik, x=round(x), y=round(y), rx=round(q.x), ry=round(q.y), t=ket, f=fakta, r=rad)); out.append(['', -1, round(x, 1), round(y, 1), nama, 'industri', 1]); print(kode, 'jalan', round(r[0]), 'm kelas', E[r[1]][2])
situs('wara', 'Tambang Wara', 'PT Adaro Indonesia', 12438, -874, [('gerbangtambang', 12392, -846, 1, 0), ('barak', 12330, -905, .8, 17), ('tumpukarang', 12062, -1110, 1, 0), ('tumpukarang', 12096, -1066, .9, 0), ('konveyor', 12110, -1128, .9, 8)], 'Lubang tambang batu bara Wara. Dari gerbang ini truk pengangkut keluar masuk siang dan malam.', ['Izin tambang ini membentang di Tabalong dan Balangan, kira-kira 23.942 hektare.', 'Batu bara diangkut truk gandeng lewat jalan khusus tambang, bukan jalan umum.', 'Lubang yang sudah selesai ditambang ditimbun dan ditanami lagi. Itu disebut reklamasi.'], 26)
situs('tutupan', 'Pandang Tambang Tutupan', 'PT Adaro Indonesia', 11406, -5180, [('gazebo', 11418, -5168, 1, 17)], 'Tempat melihat tambang Tutupan dari jauh, salah satu lubang tambang batu bara terbesar di Indonesia.', ['Tambang Tutupan mulai beroperasi tahun 1990-an.', 'Bagian selatan lubangnya masuk Kabupaten Balangan.', 'Di dalam tambang ada batas kecepatan, jalur satu arah, dan aturan jarak antartruk.'])
situs('km73', 'Kantor Tambang KM 73', 'PT Adaro Indonesia', 10700, -3850, [('kantor', 10760, -3835, 1, 30), ('barak', 10800, -3870, 1, 30)], 'Kantor di pinggir jalan angkut batu bara, kilometer 73.', ['Angka kilometer dihitung dari pelabuhan di tepi Sungai Barito.', 'Semua tamu wajib mendengarkan pengarahan keselamatan sebelum masuk.', 'Rompi berwarna terang membuat orang terlihat dari kabin truk yang tinggi.'])
situs('tpi', 'PLTU Tabalong', 'PT Tanjung Power Indonesia', 6214, 925, [('boiler', 6326, 690, 1.15, 23), ('boiler', 6384, 652, 1.15, 23), ('cerobong', 6418, 700, 1.25, 23), ('menaradingin', 6292, 606, 1, 23), ('menaradingin', 6268, 566, 1, 23), ('tumpukarang', 6520, 566, 1.3, 12), ('tumpukarang', 6556, 536, 1.2, 12), ('konveyor', 6458, 612, 1.1, 23), ('garduinduk', 6206, 742, 1.2, 23), ('gudang', 6616, 500, 1.4, 12)], 'Pembangkit listrik 2 x 100 megawatt di Mabuun. Listriknya dijual ke PLN.', ['Pembangkit ini berkapasitas 2 kali 100 megawatt.', 'Air dipanaskan sampai menjadi uap, uapnya memutar turbin, turbin memutar generator.', 'Batu baranya datang dari tambang yang dekat, jadi disebut PLTU mulut tambang.'])
situs('msw', 'PLTU MSW', 'PT Makmur Sejahtera Wisesa', 6452, 1106, [('boiler', 6694, 1168, 1, 23), ('cerobong', 6744, 1160, 1, 23), ('menaradingin', 6652, 1056, 1, 23), ('tumpukarang', 6902, 1016, 1.1, 12), ('konveyor', 6838, 1070, 1, 23), ('gudang', 6536, 1156, 1, 23)], 'Pembangkit 2 x 30 megawatt, memasok listrik untuk kegiatan tambang.', ['Pembangkit ini berkapasitas 2 kali 30 megawatt dan beroperasi sejak 2013.', 'Uap bekas didinginkan di menara pendingin, lalu airnya dipakai lagi.', 'Abu sisa pembakaran bisa dipakai sebagai campuran semen.'])
situs('semen', 'Pabrik Semen Saradang', 'PT Conch South Kalimantan Cement', 20500, 12566, [('silo', 20652, 11955, 1.2, 12), ('silo', 20556, 11906, 1.1, 12), ('praheater', 20690, 11722, 1.3, 23), ('kiln', 20742, 11664, 1.2, 23), ('cerobong', 20652, 11694, 1, 23), ('boiler', 20586, 11566, 1, 23), ('tumpukarang', 20652, 11432, 1.1, 12), ('gudang', 20880, 11830, 1.5, 17), ('gudang', 20910, 11760, 1.5, 17), ('gudang', 20940, 11690, 1.5, 17), ('konveyor', 20800, 11760, 1, 30)], 'Pabrik semen terpadu di Desa Saradang, Kecamatan Haruai.', ['Kapasitas semennya kira-kira 1,5 juta ton setahun.', 'Batu kapur dan tanah liat dibakar di tanur putar sampai jadi klinker.', 'Klinker digiling bersama gips supaya semen tidak terlalu cepat mengeras.'])
situs('minyak', 'Lapangan Minyak Tanjung', 'PT Pertamina EP', 1700, 2036, [('pompa', 1660, 2090, 1, 30), ('tangkiminyak', 1420, 2010, .8, 38), ('tangkiminyak', 1380, 1976, .8, 38)], 'Lapangan minyak tua di Murung Pudak. Pompa angguknya masih bergerak sampai sekarang.', ['Pengeboran pertama di lapangan ini dilakukan tahun 1898.', 'Pompa angguk menarik minyak dari sumur yang tekanannya sudah berkurang.', 'Perumahan Murung Pudak tumbuh bersama lapangan minyak ini.'])
situs('manunggul', 'Pusat Pengumpul Manunggul', 'PT Pertamina EP', 7440, 7180, [('tangkiminyak', 7470, 7324, 1, 12), ('tangkiminyak', 7516, 7302, 1, 12), ('tangkiminyak', 7336, 7262, 1, 12), ('pompa', 7600, 7230, 1, 38), ('kantor', 7400, 7210, .9, 30)], 'Tempat minyak dari banyak sumur dikumpulkan dan dipisahkan dari air.', ['Minyak mentah, air, dan gas keluar bersama dari sumur, lalu dipisahkan di sini.', 'Tangki dibuat putih supaya tidak cepat panas.', 'Tanggul di sekeliling tangki menahan minyak kalau sampai bocor.'])
situs('gi', 'Gardu Induk Tanjung', 'PLN', 7300, -3052, [('garduinduk', 7300, -2985, 1.5, 12), ('garduinduk', 7345, -2990, 1.4, 12)], 'Tegangan 150 ribu volt dari menara diturunkan dulu di sini sebelum masuk ke kampung.', ['Tegangan di menara 150.000 volt, di jaringan kampung 20.000 volt, di rumah 220 volt.', 'Trafo menurunkan tegangan tanpa ada bagian yang berputar.', 'Jangan bermain layang-layang di dekat menara listrik.'])
TP['industri'] = IND; TP['tambang'] = [[[round(a), round(b)] for a, b in Polygon(p).simplify(25).exterior.coords] for t, x, y, a, p in pickle.load(open('/home/claude/tabalong/data/industri.pkl', 'rb')) if p and t.get('landuse') == 'quarry' and a > 50]
# 2d. RTH: taman yang ada, ditambah satu RTH dekat kantor camat (perkiraan). Setiap RTH punya tiang WiFi dan CCTV
RTH = []; WI = {w[0]: i for i, w in enumerate(TP['wisata'])}
def rth(nama, x, y, kira=0, wis=-1):
    if kira: x, y, c = taruh('gazebo', x, y, nama, 'rth', 60)
    a, b, c = taruh('tiangcctv', x + 7.5, y - 6.5, geser=17, label=0); taruh('baksampah', x - 6, y - 6, geser=12, label=0); q = garis[min(TG.query_nearest(Point(x, y)))]; q = q.interpolate(q.project(Point(x, y))); k = min(range(len(TP['desa'])), key=lambda i: math.dist(TP['desa'][i][2:4], (x, y))); RTH.append([nama, k, round(x), round(y), round(a, 1), round(b, 1), round(q.x), round(q.y), kira, wis])
for n, m in [('Monumen Tanjung Puri (Tugu Obor)', 'RTH Tugu Obor'), ('Taman Kota Tanjung', 'RTH Taman Kota Tanjung'), ('Taman Tanjung Bersinar', 'RTH Tanjung Bersinar'), ('Taman 10K', 'RTH Taman 10K'), ('Taman Kodok dan Taman K3', 'RTH Taman Kodok dan K3'), ('Penangkaran Rusa Murung Pudak', 'RTH Penangkaran Rusa'), ('Danau Marido', 'RTH Danau Marido'), ('Taman Edukasi Idaman', 'RTH Taman Edukasi Idaman'), ('Taman Sapana', 'RTH Taman Sapana'), ('Taman dan Tugu Haruai', 'RTH Taman Haruai')]: w = TP['wisata'][WI[n]]; rth(m, w[9], w[10], 0, WI[n])
for n in ('Lapangan Pendopo',): g = next(g for g in TP['titik'] if g[0] == n); rth('RTH Lapangan Pendopo', *g[-1])
for k in ('Tanta', 'Kelua', 'Banua Lawas', 'Pugaan', 'Muara Uya', 'Jaro', 'Bintang Ara', 'Upau'):
    g = next(g for g in TP['titik'] if g[0] == 'Kantor Kecamatan ' + k); rth('RTH ' + k, g[-1][0] + 34, g[-1][1] - 6, 1)
TP['rth'] = RTH; print('rth', len(RTH), [(r[0], r[4:6]) for r in RTH])
# 3. menara listrik, tangki, lampu merah, pompa angguk di lapangan minyak Tanjung
lampu = []
for x, y, t in N:
    q = xy(x, y)
    if not P.contains(Point(*q)): continue
    if t.get('power') == 'tower': taruh('sutt', *q, geser=8, label=0)
    elif t.get('man_made') == 'mast': taruh('menara', *q, geser=12, label=0)
    elif t.get('highway') == 'traffic_signals': lampu.append(q)
for i, t, p, r in W:
    if t.get('man_made') == 'storage_tank' and P.contains(Point(*xy(*p[0]))): c = Polygon([xy(*a) for a in p]).centroid; taruh('tangki', c.x, c.y, geser=0, label=0, skala=.9)
for x, y, t in [(*p[0], t) for i, t, p, r in W if t.get('man_made') == 'tower'] + [(x, y, t) for x, y, t in N if t.get('name') == 'Menara Transmisi TVRI Haruai']:
    if P.contains(Point(*xy(x, y))): taruh('menara', *xy(x, y), geser=17, label=0, skala=1.4 if 'TVRI' in (t.get('name') or '') else 1)
g = np.random.default_rng(12); L0 = xy(115.405, -2.146); n = 0
while n < 22:
    x, y = L0[0] + g.normal() * 1500, L0[1] + g.normal() * 1300
    if len(TB.query_ball_point((x, y), 28)) > 3: continue
    if min(garis[i].distance(Point(x, y)) for i in TG.query_nearest(Point(x, y))) < 90: taruh('pompa', x, y, geser=23, label=0); n += 1
# 4. warung pemain: tepi utara jalan timur-barat di Kota Tanjung, dekat pasar
c0 = xy(115.3868, -2.1662); best = None
for e, l in zip(E, garis):
    if e[2] not in (3, 4) or l.length < 40 or l.distance(Point(*c0)) > 700: continue
    q = l.interpolate(.5, True); a, b = l.interpolate(max(0, l.project(q) - 12)), l.interpolate(l.project(q) + 12); s = abs(math.degrees(math.atan2(b.y - a.y, b.x - a.x))); s = min(s, 180 - s)
    if s > 14: continue
    y = q.y + LEBAR[e[2]] / 2 + 6.2; k = kotak(q.x, y, 10, 9, 0); c = biaya(k, q.x, y, 'warungku') + s * .6 + len(TB.query_ball_point((q.x, y), 9)) * 3 + q.distance(Point(*c0)) / 60
    if best is None or c < best[0]: best = (c, q.x, y, NM[e[3]], q.y)
print('warung', best); taruh('warungku', best[1], best[2], 'Warung Nini', 'warung', 0); TP['warung'] = [round(best[1], 1), round(best[2], 1), round(best[1], 1), round(best[4], 1)]
print(len(out), 'benda khusus; bangunan disembunyikan', int(tutup.sum()), '; dilebur ke wisata:', buang)
KW = [prep(Polygon(p).buffer(5)) for t, x, y, a, p in pickle.load(open('/home/claude/tabalong/data/industri.pkl', 'rb')) if p and len(p) > 3 and (t.get('landuse') in ('industrial', 'quarry') or t.get('man_made') == 'works' or t.get('power') == 'plant')] + [prep(Point(20680, 11740).buffer(520))]; ub = 0
for i in range(len(B)):
    if any(k.contains(Point(B[i, 0], B[i, 1])) for k in KW): J[i] = 8 if B[i, 2] * B[i, 3] > 70 else 13 if B[i, 2] > 11 else 12 if B[i, 2] * B[i, 3] < 17 else 8; ub += 1
print('bangunan di kawasan industri:', ub)
J2 = J.copy(); J2[tutup] = 255; json.dump(J2.tolist(), open(K + 'jenis.json', 'w')) if '--kering' not in __import__('sys').argv else None
# pita: air kecil, landasan, lapangan
def zz(v): return (v << 1) ^ (v >> 31)
def vi(b, v):
    v &= 0xffffffff
    while v > 127: b.append(v & 127 | 128); v >>= 7
    b.append(v)
PT = []; Pb = prep(T.buffer(1500))
for i, t, p, r in W:
    q = [xy(*a) for a in p]
    if len(q) < 2 or not Pb.intersects(LineString(q)): continue
    w = t.get('waterway'); a = t.get('aeroway')
    if w in ('stream', 'canal', 'ditch', 'drain'): PT.append((0, {'stream': 5, 'canal': 7, 'ditch': 2.6, 'drain': 2.2}[w], q))
    elif a in ('runway', 'taxiway'): PT.append((1, 30 if a == 'runway' else 12, q))
    elif t.get('leisure') == 'pitch' and len(q) > 3:
        o = Polygon(q).minimum_rotated_rectangle
        if o.geom_type != 'Polygon': continue
        c = list(o.exterior.coords); a, b = math.dist(c[0], c[1]), math.dist(c[1], c[2]); m = lambda u, v: ((u[0] + v[0]) / 2, (u[1] + v[1]) / 2)
        if a > b: PT.append((2, b, [m(c[1], c[2]), m(c[3], c[0])]))
        else: PT.append((2, a, [m(c[0], c[1]), m(c[2], c[3])]))
for c in PITA_BARU: p = list(c.exterior.coords); m = lambda u, v: ((u[0] + v[0]) / 2, (u[1] + v[1]) / 2); PT.append((2, 46, [m(p[1], p[2]), m(p[3], p[0])] if math.dist(p[0], p[1]) > math.dist(p[1], p[2]) else [m(p[0], p[1]), m(p[2], p[3])]))
o = bytearray(); vi(o, len(PT))
for k, w, q in PT:
    q = list(LineString(q).simplify(1.5).coords); o.append(k); vi(o, round(w * 4)); vi(o, len(q)); x = y = 0
    for a in q: u, v = round(a[0] * 4), round(a[1] * 4); vi(o, zz(u - x)); vi(o, zz(v - y)); x, y = u, v
open(K + 'pita.bin', 'wb').write(o)
bt = [[round(a), round(b)] for a, b in T.simplify(45).exterior.coords]
out += GAWANG; TP['lampu'] = [[round(a, 1), round(b, 1)] for a, b in lampu]; TP['batas'] = bt; TP['khusus'] = out; TP['danau'] = [[d['x'], d['y'], round(max(d['rx'], d['ry']) * 1.35), d['j'], n, d['dx'], d['dy']] for n, d in DN.items()]
TP['sungai'] = json.load(open('../data/sungai.json'))['s']; json.dump(TP, open(K + 'tempat.json', 'w'), ensure_ascii=False, separators=(',', ':')); import shutil; shutil.copy('jalan.bin', K); shutil.copy('jalan-nama.json', K)
print('pita', len(PT), len(o) // 1024, 'KB; batas', len(bt), 'titik; tempat.json', os.path.getsize(K + 'tempat.json') // 1024 if (os := __import__('os')) else 0, 'KB')
