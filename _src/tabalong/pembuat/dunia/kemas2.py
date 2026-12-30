"""kemas2.py: seperti kemas.py, ditambah semua arah (rumah 16, bangunan dan benda 12). kemas.py <folder...> : rapikan sprite, kemas ke halaman 2048x2048 + peta bahan setengah ukuran (lembar abu-abu 1024x5120: nx, ny, kasar, logam/nyala, tinggi) + sprit.json"""
import sys, os, glob, json, re
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from rectpack import newPacker, MaxRectsBssf
A_ = ['/home/claude/tabalong/data/akhir', '/home/claude/tabalong/data/arah'] + (['/home/claude/tabalong/data/muka'] if os.path.isdir('/home/claude/tabalong/data/muka') else []); A_ += [PTG] if os.path.isdir(PTG := '/home/claude/tabalong/data/petugas') else []; K = '/home/claude/tabalong/keluar/gambar/'; os.makedirs(K, exist_ok=True)
info, berkas = {}, {}
for G in A_:
    for j in glob.glob(G + '/**/*.json', recursive=True):
        if '/.git/' in j or os.path.basename(os.path.dirname(j)).startswith(('tokohw-', 'adegan-', 'dalam-')): continue
        d = json.load(open(j)); m = re.match(r'(.+)-dunia\.json$', os.path.basename(j))
        for k, v in d.items():
            if isinstance(v, dict) and 'ppm' in v: info[f'{m.group(1)}-{k}' if m else k] = v
    for f in glob.glob(G + '/**/*.png', recursive=True):
        b = os.path.basename(f)[:-4]; fol = os.path.basename(os.path.dirname(f))
        if fol in ('tanah', 'ikon2', 'ikon3', 'ikon4', 'catur3d', 'ikon') or fol.startswith(('adegan-', 'dalam-', 'tokohw-', 'potret-', 'warga-')): continue
        if not b.endswith(('_n', '_m')): berkas[b] = f


def rapikan(f, jenuh, terang, ambang=.075):
    a = np.asarray(Image.open(f).convert('RGBA')).astype('float32') / 255; c, al = a[..., :3], a[..., 3]; n = m = None
    if os.path.exists(f[:-4] + '_n.png'): n = np.asarray(Image.open(f[:-4] + '_n.png')).astype('float32') / 255; m = np.asarray(Image.open(f[:-4] + '_m.png')).astype('float32') / 255
    benda = n[..., 2] > .02 if n is not None else c.max(-1) >= .10; bayang = ~benda
    al = np.where(bayang, np.clip((al - ambang) / (1 - ambang), 0, 1) * .92, al); c = np.where(bayang[..., None] & (c.max(-1) < .22)[..., None], 0, c)
    l = c @ np.array([.3, .59, .11], 'float32'); c = np.clip((l[..., None] + (c - l[..., None]) * jenuh) * terang, 0, 1); q = (np.dstack([c, al]) * 255 + .5).astype('uint8')
    b = Image.fromarray(((q[..., 3] > 5) * 255).astype('uint8')).getbbox() or (0, 0, 2, 2); b = (b[0] // 2 * 2, b[1] // 2 * 2, min(q.shape[1], (b[2] + 1) // 2 * 2), min(q.shape[0], (b[3] + 1) // 2 * 2)); im = q[b[1]:b[3], b[0]:b[2]]; by = np.nonzero((benda & (al > .4))[b[1]:b[3], b[0]:b[2]].any(1))[0]; bawah = int(by[-1]) + 1 if len(by) else im.shape[0]
    peta = None
    if n is not None:
        g = np.where(m[..., 1] > .9, 1.0, np.where(m[..., 1] > .65, .8, np.where(m[..., 1] > .3, .6, m[..., 0] * .42))); P = np.dstack([n[..., 0], n[..., 1], .10 + .90 * np.maximum(n[..., 2], .045) , g, m[..., 2]])[b[1]:b[3], b[0]:b[2]]; w = (benda & (al > .3))[b[1]:b[3], b[0]:b[2]].astype('float32')
        h, l_ = P.shape[0] // 2 * 2, P.shape[1] // 2 * 2; P, w = P[:h, :l_], w[:h, :l_]; s = lambda v: v[::2, ::2] + v[1::2, ::2] + v[::2, 1::2] + v[1::2, 1::2]; ws = s(w); Q = s(P * w[..., None]) / np.maximum(ws, 1e-3)[..., None]; ada = ws > .5
        if ada.any() and not ada.all():
            T0 = Q[..., 4].copy(); d, ix = nd.distance_transform_edt(~ada, return_indices=True); R = Q[ix[0], ix[1]]; dekat = d < 2.5; Q = np.where(dekat[..., None], R, np.array([.5, .85, 0, 0, 0], 'float32')); Q[..., 4] = np.where(dekat, R[..., 4], 0)
            if re.search(r'-v\d\d\.png$', f):      # tinggi di tepi diambil dari bagian dalam yang utuh, bukan dari piksel tepi yang setengah tembus
                inti = nd.binary_erosion(ws > 3.9, iterations=2)
                if inti.any():
                    di, jx = nd.distance_transform_edt(~inti, return_indices=True); H = T0[jx[0], jx[1]]; H = np.where(inti, H, nd.gaussian_filter(H, 1.6)); Q[..., 4] = np.where(inti, T0, np.where(di < 4.5, H, np.where(ada, T0, np.where(di < 18, H, 0))))
        elif not ada.any(): Q = np.broadcast_to(np.array([.5, .85, 0, 0, 0], 'float32'), Q.shape)
        peta = (np.clip(Q, 0, 1) * 255 + .5).astype('uint8')
    return Image.fromarray(im, 'RGBA'), b, bawah, peta


LAMBAT = re.compile(r'^(catur[abcl]|mejacatur|lanting|batang|keramba|kolampancing|bangkutaman|mc_\w+?|sp(tahunbaru|pengajian|voli|anak|bibit|kerja|ramadan|hutri|harijadi)|kiosbensin|gerobakpentol|posronda|jemur\w+|papangang|parkirmotor|tikarkeluarga|jagungbakar|tiangtrafo|motor_(karet|sayur|galon|gas|anak)|tossa|colt|truksawit|trukkayu|truktangki|pikaplangsat|rumahmakan|kafe|cepatsaji|warungtenda|angkringan|tokokue|minimarket|tokohp|tokobaju|tokomebel|tokobunga|bank|hotelbesar|hotelsedang|penginapan|dinas1|dinas2|polisi|damkar|kantorpos|terminal|futsal|gor|gym|kolamrenang|lapbasket|laptenis|lapvoli|gawang|tribun|panjattebing|benderagolf|apotek|klinik|cucikendaraan|pangkas|kampus|perpus|serbaguna|bioskop|karaoke|panti|dealer|dumptruk0?|ekskavator|gerbangtambang|cerobong|boiler|menaradingin|konveyor|tumpukarang|silo|praheater|kiln|tangkiminyak|garduinduk|sampah|tendaacara\d|umbul\d|bianglala|panggungmusik|gapuraacara|panjatpinang|karungl|jukung(merah|hijau|kuning_[lp]))(-\d+)?$')


# keluarga baru yang dimuat saat terlihat; urutannya membuat yang sering tampil bersama satu halaman
BARU = [(-50, 'jamaah|jamaah2|santri|mukena|mukena2|sandalmasjid|tikarhidang'), (-40, 'siswasmp|siswismp|siswasma|siswisma|pramuka|pramukap|sepeda_[abc]|motor_sma|motor_sekolah|bus_sekolah|rbsekolah|rbzebra'), (-30, 'polisi|polantas|polwan|dishub|satpol|tni|satpam|parkir|mobil_polisi|motor_polisi|mobil_dishub|mobil_satpol|pospolisi|rb(tikungkanan|tikungkiri|jembatan|simpang|tiga|lampu|licin|40|stop|masjid)'), (-20, 'damkar|relawan|bpbd|listrik|perawat|truk_damkar|pikap_bpk|mobil_bpbd|ambulans|pompaapi|apilahan|tendaposko|tanggalistrik'), (-10, 'kebersihan|pedagang|bakul|pnsw|operator|truk_sampah|angkot|bus_karyawan|motor_pentol|mobil_pusling|lapakikan|lapaksayur|lapakbuah|gerobakbakso|gerobakes|gerobakgoreng|gerobakmartabak|mejawadai|tendaposyandu|halte|pangkalanojek|menarabts')]
BARU = [(u, re.compile(r'^(' + q + r')-')) for u, q in BARU]
def baru(n):
    for u, q in BARU:
        if q.match(n): return u
    if re.match(r'(?!pemain)\w+-[mspjc]\d', n) and re.match(r'(julak2?|acil[23]?|utuh|anak2?|pns|petani)-', n): return -5
    return None


def grup(n):
    if baru(n) is not None: return 'l'
    if re.match(r'(sapi|kerbau|kambing2?|rusa|kucing[23]?|itik|ayam2?|bekantan|enggang|pipit|bangau)-[imwt]\d', n) or re.match(r'(maya|intan|tari|wulan|galuh|yuni|risma|monika)-', n): return 'l'
    if LAMBAT.match(n): return 'l'
    if re.match(r'(motor|motorb|trail|rakit)_l', n) or n.startswith('pemain_l'): return 'pl'
    if re.match(r'(motor|motorb|trail|rakit)_p', n) or n.startswith('pemain_p'): return 'pp'
    if re.match(r'(julak2?|acil[23]?|utuh|pemuda2|anak2?|pns|pakrt|tambang|petani|mahasiswi|ojek|nini|rahmah|nadia|lina|sefa|ratih|maya|intan|tari|wulan|galuh|yuni|risma|monika|anang|rudi|salim|markus|bimo|pengantin_[lp])-', n): return 'o'
    return 'u'



from multiprocessing import Pool
ARAH = {}
for f in glob.glob('/home/claude/tabalong/data/arah/**/*.meta', recursive=True): ARAH.update(json.load(open(f)))
for f in glob.glob('/home/claude/tabalong/data/petugas/**/*.meta', recursive=True): ARAH.update(json.load(open(f)))
LAMA = json.load(open('/home/claude/hub/tabalong/gambar/sprit.json')); LAMA = LAMA.get('l0') or [k for k in LAMA['s']]   # nama lama yang masih dipakai kode
RUMAH = [k for k in ARAH if ARAH[k]['n'] == 16]; DEPAN = {4: [-50, -18, 18, 50], 2: [-18, 18], 3: [-30, 0, 30]}; alias = {}
for n in LAMA:
    m = re.match(r'(.+?)-(\d+)$', n); d, i = (m.group(1), int(m.group(2))) if m and m.group(1) in ARAH else (n, -1)
    if n == 'pagary': d, i = 'pagarx', -90
    if d not in ARAH: continue
    A0 = ARAH[d]; jm = sum(1 for k in LAMA if re.fullmatch(re.escape(d) + r'-\d+', k)); sd = A0['a0'] if i == -1 else 90 if i == -90 else A0['a0'] + A0['da'] * i if A0['n'] == 16 or d == 'gawang' else [-16, 0, 16][i] if d == 'warungku' else {'tribun': [-8, 8], 'kolampancing': [-14, 14], 'pondok': [-56, -11, 34, 79]}.get(d, DEPAN.get(jm, [A0['a0']]))[i]
    alias[n] = [d, round((sd - A0['a0']) / A0['da']) % A0['n']]
for d in ARAH: alias.setdefault(d, [d, 0])
DAUN = re.compile(r'^(kelapa|karet|rindang|hutan|pisang|semak|bunga|ilalang|rumput|padi|sawit|bambu|pinang|langsatb|bibit|kangkung|cabai|tomat|jagung|timun|singkong|semangka)')


def satu(a):
    n, f = a; m = re.match(r'(.+)-(\d\d)$', n); d = info.get(n) or (info.get(m.group(1)) if m else None)
    if not d or re.search(r'-p[bdk]?$', n): return None
    h = bool(DAUN.match(n)); im, b, bw, P = rapikan(f, 1.26 if h else 1.18, 1.07 if h else 1.03); return n, dict(im=im, px=d['x'] * d['w'] - b[0], py=d['y'] * d['h'] - b[1], ppm=d['ppm'], b=bw, P=P, t=d.get('t', 3))


def kelompok(n):
    if baru(n) is not None: return 'l', baru(n) + (sorted(ARAH).index(n.split('-')[0]) / 1000 if n.split('-')[0] in ARAH else 0)
    m = re.match(r'(.+)-v(\d\d)$', n)
    if m: return ('r', int(m.group(2)) * 1000 + RUMAH.index(m.group(1))) if m.group(1) in RUMAH else ('l', 1000 + sorted(ARAH).index(m.group(1)) + int(m.group(2)) / 100)
    if re.search(r'^(?!pemain).*-(k|i|w|t)\d', n) and grup(n) == 'o': return 'o', 0
    return grup(n), 0


if __name__ == '__main__':
    L = [(n, f) for n, f in sorted(berkas.items()) if n not in alias]; D = {}; H = {}
    with Pool(2) as p:
        for r in p.imap_unordered(satu, L, chunksize=24):
            if r: D[r[0]] = r[1]
    for n in sorted(D): g, u = kelompok(n); H.setdefault(g, []).append((u, n))
    out = {'h': [], 's': {}, 'a': {k: [v['a0'], v['da'], v['n']] for k, v in ARAH.items()}, 'l': alias, 'l0': LAMA}; PD = 4; tot = [0, 0]
    def simpan(nm, g, R):
        im = Image.new('RGBA', (2048, 2048), (0, 0, 0, 0)); M = np.zeros((5, 1024, 1024), 'uint8'); M[0] = 128; M[1] = 217; no = len(out['h'])
        for x, y, w, h, k in R:
            x, y, d = x // 2 * 2 + 2, y // 2 * 2 + 2, D[k]; im.paste(d['im'], (x, y)); out['s'][k] = [no, x, y, d['im'].width, d['im'].height, round(d['px'], 1), round(d['py'], 1), d['ppm'], d['b'], round(d['t'], 1)]
            if d['P'] is not None: q = d['P']; M[:, y // 2:y // 2 + q.shape[0], x // 2:x // 2 + q.shape[1]] = q.transpose(2, 0, 1)[:, :1024 - y // 2, :1024 - x // 2]
        im.save(K + nm + '.webp', quality=80, method=5, alpha_quality=84); im.resize((1024, 1024), Image.LANCZOS).save(K + nm + '-k.webp', quality=78, method=5, alpha_quality=82); B = Image.fromarray(M.reshape(5120, 1024)); B.convert('RGB').save(K + nm + '-b.webp', quality=74, method=5); B.resize((512, 2560), Image.BOX).convert('RGB').save(K + nm + '-kb.webp', quality=74, method=5)
        u = [os.path.getsize(K + nm + s) // 1024 for s in ('.webp', '-k.webp', '-b.webp', '-kb.webp')]; tot[0] += u[0] + u[2]; tot[1] += u[1] + u[3]; out['h'].append([nm, g]); print(nm, len(R), 'gambar', u, 'KB', flush=True)
    for f in glob.glob(K + '[a-z]*[0-9]*.webp'): os.remove(f)
    for g in ('u', 'o', 'pl', 'pp', 'r', 'l'):
        L = [n for _, n in sorted(H.get(g, []))]; no = 0
        while L:
            if g in ('r', 'l'):                                     # berurutan: arah atau keluarga yang sama berkumpul di satu halaman
                n, a = 0, 0
                while n < len(L) and a < 2048 * 2048 * .97: a += (D[L[n]]['im'].width + PD) * (D[L[n]]['im'].height + PD); n += 1
                while True:
                    p = newPacker(rotation=False, pack_algo=MaxRectsBssf); [p.add_rect(D[k]['im'].width + PD, D[k]['im'].height + PD, k) for k in L[:n]]; p.add_bin(2048, 2048); p.pack(); R = p.rect_list()
                    if len(R) == n: break
                    n -= max(1, (n - len(R)) // 2)
                simpan(f'{g}{no}', g, [r[1:] for r in R]); L = L[n:]; no += 1
            else:
                p = newPacker(rotation=False, pack_algo=MaxRectsBssf); [p.add_rect(D[k]['im'].width + PD, D[k]['im'].height + PD, k) for k in L]; p.add_bin(2048, 2048, count=40); p.pack(); R = p.rect_list(); assert len(R) == len(L)
                for b in range(max(r[0] for r in R) + 1): simpan(f'{g}{no}', g, [r[1:] for r in R if r[0] == b]); no += 1
                L = []
    json.dump(out, open(K + 'sprit.json', 'w'), separators=(',', ':')); print('sprit', len(out['s']), 'alias', len(alias), 'json', os.path.getsize(K + 'sprit.json') // 1024, 'KB; total', tot, 'KB; halaman', len(out['h']))
