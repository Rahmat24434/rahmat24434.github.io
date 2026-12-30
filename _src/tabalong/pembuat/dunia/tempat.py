"""Tempat asli Tabalong: desa, kantor, sekolah, masjid, pasar, SPBU, wisata, foto -> tempat.json + jenis bangunan -> jenis.json"""
import json, re, os
from dasar import *
from scipy.spatial import cKDTree
K = '/home/claude/tabalong/keluar/'; P = prep(T.buffer(150)); KD = json.load(open('kecamatan.json')); KEC = ['Tanjung', 'Murung Pudak', 'Tanta', 'Kelua', 'Muara Harus', 'Pugaan', 'Banua Lawas', 'Haruai', 'Bintang Ara', 'Upau', 'Muara Uya', 'Jaro']
nn = lambda s: re.sub(r'[^a-z0-9]', '', s.lower().replace('ii', '2').replace(' i', '1')).replace('surian', 'suriyan')
desa = {}
for k, v in KD.items():
    for d in v: desa[(nn(d), KEC.index(k))] = {'n': d if d != 'Surian' else 'Suriyan', 'k': KEC.index(k)}
KL = {'Agung', 'Hikun', 'Jangkung', 'Tanjung', 'Belimbing', 'Belimbing Raya', "Mabu'un", 'Pembataan', 'Sulingan', 'Pulau'}
# titik pusat desa
V = {}
for x, y, t in N:
    if t.get('place') in ('village', 'town') and t.get('name') and P.contains(Point(*xy(x, y))): V.setdefault(nn(t['name']), []).append(xy(x, y))
pusat = {}                                                        # pusat kecamatan (kantor kecamatan) untuk memilah nama kembar (Padangin)
semua = [(x, y, t) for x, y, t in N] + [(*p[0], t) for i, t, p, r in W if p and t.get('name')] + [(*o[0][0][0], t) for i, t, o in AR if t.get('name')]
for x, y, t in semua:
    m = re.match(r'Kantor Kecamatan (.+)', t.get('name') or '')
    if m and m.group(1) in KEC and P.contains(Point(*xy(x, y))): pusat[KEC.index(m.group(1))] = xy(x, y)
for (n, k), d in desa.items():
    c = V.get(n, []); c = sorted(c, key=lambda q: math.dist(q, pusat[k])); d['x'], d['y'] = c[0]; d['asal'] = 'desa'
DS = list(desa.values()); TD = cKDTree([(d['x'], d['y']) for d in DS])

# jalan (komponen terbesar) untuk titik berhenti
NO, E, NM, UTAMA = pickle.load(open('jalan.pkl', 'rb')); pt = []; kl = []
for a, b, k, n, g, L, sf, jb in E:
    if not UTAMA[a] or k > 6: continue
    l = LineString(g)
    for s in np.arange(0, l.length + 6, 12): q = l.interpolate(s); pt.append((q.x, q.y)); kl.append(k)
TJ = cKDTree(pt); kl = np.asarray(kl); pt = np.asarray(pt)
def henti(x, y, maks=5):
    d, i = TJ.query((x, y), 60); i = np.asarray(i); d = np.asarray(d) + (kl[i] > maks) * 60 + kl[i] * 2; j = i[d.argmin()]; return round(float(pt[j][0])), round(float(pt[j][1]))
kecdari = lambda x, y: DS[TD.query((x, y))[1]]['k']
BUANG = re.compile(r"^(kantor kecamatan benua lima|institut teknologi sapta|abdul|agustiawan|arif|hasan|karmina|t4 |rumah sams|mm flash|ud |tb\.|kos |inul|java|lihum|maritza|minimarket|satnet|sarabakawa post|trio|btd|hunian|pondok hijau|gardu|cooling|mechanical|helicot|driving|oil field|kilang|pemukiman|proper|perkebunan|workshop|pusat peng|mabuun asri|batas desa|tambal|warung|apotek|apotik|bca|bni|bank|adaro|mess|kantor pt|mine|tpa|klinik|hotel|aston|penginapan|anugerah|lembaga pemas|polindes|poskesdes|pltu|pltd|bioskop|kapala|smk tanjung|smpn 4|lapangan basket|lapangan tennis|kolam renang$|ccod|kantor pertamina|menara|unit trans|posko pmi|tk )", re.I)
G = []; ada = {}
def jenis(t):
    n = (t.get('name') or '').lower(); a = t.get('amenity')
    if n.startswith('kantor kecamatan'): return 'kec'
    if n.startswith(('kantor desa', 'kantor kelurahan')): return 'desa'
    if a == 'place_of_worship' or t.get('building') in ('mosque', 'church'):
        if t.get('religion') == 'christian' or 'gereja' in n or n.startswith(('gbi', 'gke', 'gpdi')): return 'gereja'
        if t.get('religion') == 'hindu' or n.startswith('pura'): return 'pura'
        return 'masjid' if not n.startswith(('langgar', 'mushal', 'mushol', 'musol', 'surau')) else 'langgar'
    if re.match(r'(masjid|mesjid|islamic center)', n): return 'masjid'
    if n.startswith('puskesmas') or n.startswith('rs') or a == 'hospital': return 'sehat'
    if n.startswith('spbu') or n.startswith('perthashop'): return 'spbu'
    if a == 'marketplace' or n.startswith('pasar'): return 'pasar'
    if a in ('school', 'kindergarten', 'college', 'university') or re.match(r'(sd|sdn|smp|smpn|sma|smk|mts|mi|ma|min|mtsn|man|paud|institut)[ .]', n): return 'sekolah'
    if n.startswith(('makam', 'kubah')) and not n.startswith('makam pahl'): return 'makam'
    if n.startswith(('tugu', 'monumen', 'gerbang', 'simpang tugu', 'batas provinsi', 'simpang guru')): return 'tugu'
    if t.get('leisure') or n.startswith(('taman', 'stadion', 'sirkuit', 'tanjung expo', 'penangkaran', 'rumah banjar', 'bendungan', 'posko wisata', 'kolam')): return 'taman'
    if t.get('office') or a in ('townhall', 'police', 'courthouse', 'fire_station') or n.startswith(('kantor', 'dinas', 'polsek', 'markas', 'gedung', 'kua', 'mal pel', 'pendopo', 'pmi', 'pengadilan', 'pos polisi', 'balai', 'terminal', 'bandar udara', 'tmp', 'upt')): return 'kantor'
RAPI = {'Masjid Shiratal Mustaqim': 'Masjid Agung Ash-Shirathal Mustaqim', 'PUSKESMAS MURUNG PUDAK': 'Puskesmas Murung Pudak', 'Tugu Peringatan Sejarah Tabalong': 'Tugu Peringatan Sejarah Tabalong', 'Batas Provinsi Kalsel-Kaltim': 'Gerbang batas Kalsel dan Kaltim', 'Markas Kepolisian Resor Kabupaten Tabalong': 'Polres Tabalong', 'Mal Pelayanan Publik (MPP) Kab. Tabalong': 'Mal Pelayanan Publik Tabalong', 'Dinas Lingkungan Hidup Kabupaten Tabalong': 'Dinas Lingkungan Hidup', 'Dinas Perpustakaan dan Kearsipan Kabupaten Tabalong': 'Dinas Perpustakaan dan Kearsipan', 'Gedung DPRD Kabupaten Tabalong': 'Gedung DPRD Tabalong', 'SPBU 64.715.01': 'SPBU Mabuun', 'SPBU 64.715.03': 'SPBU Maburai', 'SPBU 65.715.01 Mahe Pasar': 'SPBU Mahe Pasar', 'SPBU 65.715.02': 'SPBU Kasiau', 'Gerbang Perbatasan Kab. Tabalong-HSU': 'Gerbang batas Tabalong dan HSU', 'TMP Tanjung Kencana': 'Taman Makam Pahlawan Tanjung Kencana', 'PMI Kabupaten Tabalong': 'PMI Tabalong', 'Kantor Bupati': 'Kantor Bupati Tabalong', 'Pendopo Bupati Tabalong': 'Pendopo Bersinar', 'RSUD H. Badaruddin': 'RSUD H. Badaruddin (Tanjung)', 'RSUD Badaruddin Kasim': 'RSUD H. Badaruddin Kasim (Maburai)', 'Posko Wisata Desa Sialing': 'Posko Wisata Sialing', 'Makam Syekh M. Nafis Al-Banjari': 'Makam Syekh Muhammad Nafis Al-Banjari', 'Lapangan Golf Pertamina EP Tanjung Field': 'Lapangan golf Tanjung', 'Lapangan Sepak Bola PERTAMINA': 'Lapangan sepak bola Murung Pudak'}
def pusatnya(x, y, t, g=None): return (x, y) if g is None else (g.centroid.x, g.centroid.y)
cal = [(*xy(x, y), t) for x, y, t in N if t.get('name') and not t.get('place')]
for i, t, p, r in W:
    if t.get('name') and 'highway' not in t and 'waterway' not in t and len(p) > 3: g = Polygon([xy(*q) for q in p]).buffer(0); cal.append((g.centroid.x, g.centroid.y, t))
for i, t, o in AR:
    if t.get('name') and t.get('boundary') is None and 'landuse' not in t: g = Polygon([xy(*q) for q in o[0][0]]).buffer(0); cal.append((g.centroid.x, g.centroid.y, t))
for x, y, t in cal:
    if BUANG.match(t['name']) or not P.contains(Point(x, y)): continue
    j = jenis(t)
    if not j: continue
    n = RAPI.get(t['name'], t['name']); n = re.sub(r'\bMesjid\b', 'Masjid', n)
    kunci = (nn(n), j)
    if any(math.dist((x, y), q) < 900 for q in ada.get(kunci, [])): continue
    ada.setdefault(kunci, []).append((x, y)); G.append([n, j, round(x), round(y), kecdari(x, y)])
# foto
F = json.load(open(D + 'foto/foto.json')); fj = {}
for i, f in enumerate(F):
    if not f.get('f'): continue
    t = f['t'][5:].rsplit('.', 1)[0]; m = re.match(r'(Kantor (?:Desa|Kelurahan|Kecamatan) [^,(]+), Tabalong', t)
    if m: fj.setdefault(nn(m.group(1)), i)
fj[nn('Kantor Desa Suriyan')] = 407; fj[nn('Kantor Desa Kitang')] = 408
# desa: pakai titik kantor desa bila ada
for d in DS:
    c = [g for g in G if g[1] == 'desa' and nn(re.sub(r'Kantor (Desa|Kelurahan) ', '', g[0])) == nn(d['n']) and math.dist(g[2:4], (d['x'], d['y'])) < 6000]
    c.sort(key=lambda g: math.dist(g[2:4], (d['x'], d['y'])))
    d['kantor'] = 0
    if c: d['kx'], d['ky'] = c[0][2], c[0][3]; d['kantor'] = 1; c[0].append('pakai')
    d['kel'] = 1 if d['n'] in KL else 0; w = 'Kelurahan' if d['kel'] else 'Desa'; d['foto'] = fj.get(nn(f"Kantor {w} {d['n']}"), -1)
ASLI = [list(g) for g in G]                                                  # titik OSM lengkap, dipakai mencari letak wisata
G = [g for g in G if g[1] not in ('desa', 'kantor')]                          # kantor lain diganti daftar pilihan di bawah
G = [g for g in G if not (g[1] == 'taman' and re.match(r'(Stadion|Lapangan (?!Pendopo)|Sirkuit|Kolam Pemancingan|Tanjung Expo)', g[0]))]
P0 = prep(T.buffer(25)); G = [g for g in G if g[1] == 'tugu' or P0.contains(Point(g[2], g[3])) or print('di luar Tabalong:', g[0], g[2:4])]
for g in G: g.append(fj.get(nn(g[0]), -1)) if len(g) == 5 else None
for g in G: g.append('')
# arahan 29 Des 11.40: kuliner, olahraga, dinas, bank, hotel, toko, dan tempat lain (tempatpilih.txt)
for q in open('tempatpilih.txt', encoding='utf8'):
    q = q.strip()
    if not q or q[0] == '#': continue
    j, sub, n, x, y = q.split('|'); x, y = float(x), float(y)
    if not P.contains(Point(x, y)): print('di luar batas, dilewati:', n); continue
    kembar = [g for g in G if nn(g[0]) == nn(n) and math.dist(g[2:4], (x, y)) < 1500]
    if kembar: print('sudah ada, dilewati:', n, kembar[0][1]); continue
    G.append([n, j, round(x), round(y), kecdari(x, y), fj.get(nn(n), -1), sub])
# wisata: (nama, desa, kecamatan, titik OSM bila ada, foto, keterangan)
PA = json.load(open('wisata.json')); kd = {(nn(d['n']), d['k']): i for i, d in enumerate(DS)}
der = {}
for a, b, k, n, g, L, sf, jb in E:
    if UTAMA[a]: der[a] = der.get(a, 0) + 1; der[b] = der.get(b, 0) + 1
uj = [i for i, c in der.items() if c == 1]; TU = cKDTree([NO[i] for i in uj]); M = np.load('/home/claude/tabalong/data/lapis.npz'); z, sd = M['z'], M['sd']
def alam(x, y, mau):
    """titik ujung jalan di sekitar desa yang paling berbukit (gua/air terjun) atau paling dekat air (danau)"""
    c = []
    for i in TU.query_ball_point((x, y), 3600):
        u, v = NO[uj[i]]
        if not P0.contains(Point(u, v)): continue
        r, k = int((Y0 + NY * CH - v) // 25), int((u - X0) // 25); w = z[r - 12:r + 12, k - 12:k + 12]
        if not w.size: continue
        a = sd[int((Y0 + NY * CH - v) // 10) - 12:int((Y0 + NY * CH - v) // 10) + 12, int((u - X0) // 10) - 12:int((u - X0) // 10) + 12].max() / 4 - 32; d = math.dist((x, y), (u, v))
        if d > 300: c.append(((w.max() - w.min()) * (1 if mau != 'danau' else .1) + a * (1.2 if mau != 'gua' else .2) - d / 90, u, v))
    return max(c)[1:] if c else (x, y)
WS = []
for n, ds, kc, titik, foto, ket, mau in PA:
    i = kd[(nn(ds), KEC.index(kc))]; d = DS[i]
    if titik: x, y = xy(titik[1], titik[0]); kira = 0
    elif (c := [g for g in ASLI if nn(g[0]) == nn(n)]): x, y = c[0][2], c[0][3]; kira = 0
    elif mau: x, y = alam(d['x'], d['y'], mau); kira = 1
    elif n == 'Makam Datu Puain': a = xy(115.364, -2.188); x, y = a[0] - 330, a[1] + 330; kira = 1
    else: h = sum(map(ord, n)) * 1.7; x, y = henti(d.get('kx', d['x']) + 330 * math.cos(h), d.get('ky', d['y']) + 330 * math.sin(h)); kira = 1
    WS.append([n, i, round(x), round(y), kira, foto, ket, *henti(x, y, 7)])
o = {'kec': KEC, 'desa': [[d['n'], d['k'], round(d.get('kx', d['x'])), round(d.get('ky', d['y'])), d['kantor'], d['kel'], d['foto'], *henti(d.get('kx', d['x']), d.get('ky', d['y']))] for d in DS], 'titik': [[g[0], g[1], g[2], g[3], g[4], g[5], *henti(g[2], g[3]), g[6]] for g in G], 'wisata': WS}
json.dump(o, open('tempat.json', 'w'), ensure_ascii=False, separators=(',', ':')); from collections import Counter
print(len(o['desa']), 'desa; kantor asli', sum(d[4] for d in o['desa']), '; foto', sum(d[6] >= 0 for d in o['desa']), '| titik', len(G), Counter(g[1] for g in G), '| wisata', len(WS), '| KB', os.path.getsize('tempat.json') // 1024)
print([g for g in o['titik'] if g[1] == 'kec']); print([(w[0], w[4], w[2], w[3]) for w in WS if w[4]][:12])

# jenis bangunan: 0 rumah, 1 ruko, 2 sekolah, 3 masjid, 4 kantor, 5 pasar/los, 6 spbu, 7 puskesmas/RS, 8 gudang, 9 rumah walet, 10 gereja, 11 rumah panggung, 12 pondok, 13 barak, 14 langgar, 15 balai adat
B, KH = pickle.load(open('bangunan.pkl', 'rb')); B = np.asarray(B, 'float64'); n = len(B); J = np.zeros(n, int); luas = B[:, 2] * B[:, 3]; TB = cKDTree(B[:, :2]); acak = np.random.default_rng(7).random((n, 3))
dj, ij = TJ.query(B[:, :2]); kj = kl[ij]; kecb = np.asarray([DS[i]['k'] for i in TD.query(B[:, :2])[1]]); dd = TD.query(B[:, :2])[0]
rawa = np.isin(kecb, [KEC.index(k) for k in ('Kelua', 'Muara Harus', 'Pugaan', 'Banua Lawas')]); kota = np.isin(kecb, [0, 1])
r = ((Y0 + NY * CH - B[:, 1]) // 10).astype(int).clip(0, NY * 400 - 1); c = ((B[:, 0] - X0) // 10).astype(int).clip(0, NX * 400 - 1); air = sd[r, c] / 4 - 32.
J[(rawa & (acak[:, 0] < .55)) | (~kota & (acak[:, 0] < .16)) | (air > -26) & (acak[:, 1] < .8)] = 11
rapat = np.asarray([len(q) for q in TB.query_ball_point(B[:, :2], 70)])
J[(dj < 24) & (kj <= 3) & (rapat > 14) & (acak[:, 1] < np.where(kota | (rapat > 34), .62, .3)) & (luas > 28)] = 1
J[(rapat > 10) & (acak[:, 2] < .016) & (luas > 50) & (luas < 260) & (dj > 16)] = 9
J[(B[:, 2] > 24) & (B[:, 2] / B[:, 3] > 2.6)] = 13; J[(luas > 420) & (B[:, 2] / B[:, 3] < 3.4)] = 8; J[luas < 17] = 12
def pasang(x, y, j, rad, maks=1, minl=30):
    i = [q for q in TB.query_ball_point((x, y), rad) if luas[q] > minl]; i.sort(key=lambda q: math.dist(B[q, :2], (x, y)) - min(18, luas[q] / 26))
    for q in i[:maks]: J[q] = j
PJ = {'sekolah': (2, 48, 4, 60), 'masjid': (3, 34, 1, 50), 'langgar': (14, 26, 1, 24), 'gereja': (10, 30, 1, 40), 'kantor': (4, 38, 2, 50), 'kec': (4, 45, 2, 50), 'pasar': (5, 70, 6, 60), 'spbu': (6, 40, 1, 40), 'sehat': (7, 48, 4, 60)}
for g in G:
    if g[1] in PJ: pasang(g[2], g[3], *PJ[g[1]])
for d in DS:
    if d['kantor']: pasang(d['kx'], d['ky'], 4, 32, 1, 40)
for i, t in KH:
    a, b = t.get('amenity'), t.get('building'); w = 3 if a == 'place_of_worship' and t.get('religion', 'muslim') == 'muslim' else 10 if a == 'place_of_worship' else 2 if a in ('school', 'college', 'university', 'kindergarten') or b == 'school' else 7 if a in ('hospital', 'clinic') or b == 'hospital' else 4 if t.get('office') or a in ('townhall', 'police') else 5 if a == 'marketplace' else 6 if a == 'fuel' else None
    if w is not None: J[i] = w
json.dump(J.tolist(), open(K + 'jenis.json', 'w')); print('jenis', Counter(J.tolist()))
