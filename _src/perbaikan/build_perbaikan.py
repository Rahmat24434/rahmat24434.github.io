#!/usr/bin/env python3
"""Pembangun Bengkel Sendiri (https://urusanku.id/perbaikan/). Pakai: python3 -B _src/perbaikan/build_perbaikan.py
Teks panduan di panduan/*.mjs, model 3D di 3d/, gambar dibuat dengan b3.cjs lalu jadikan.py (menulis gambar.json)."""
import json
import os
import re
import subprocess
import sys

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
from cabang import DASAR, Cabang, e, ik, ld_tanya, remah, tanya  # noqa: E402

js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
D = json.loads(subprocess.run(['node', '-e', "import('%s/3d/kerja.mjs').then(async m=>console.log(JSON.stringify(await m.muat())))" % SINI], capture_output=True, text=True, check=True).stdout)
G = json.load(open(SINI + '/gambar.json'))
PER, CAD, ALAT = D['perangkat'], D['cadang'], {a['s']: a for a in D['alat']}
P1 = {d['s']: d for d in PER}
PD = {f"{d['s']}/{p['s']}": (d, p) for d in PER for p in d['panduan']}
C1 = {c['s']: c for c in CAD}
KAT = [('elektronik', 'Elektronik rumah'), ('listrik', 'Listrik'), ('air', 'Air dan kamar mandi'), ('dapur', 'Dapur'), ('rumah', 'Rumah dan perabot'), ('kendaraan', 'Kendaraan'), ('gawai', 'HP dan komputer'), ('barang', 'Barang pribadi'), ('dasar', 'Keterampilan dasar')]
NK = dict(KAT)
TK = {1: 'Mudah', 2: 'Sedang', 3: 'Butuh ketelitian'}
BAHAYA = {
    'listrik': ('Listrik', 'Cabut steker atau turunkan MCB sebelum membuka apa pun, lalu pastikan mati dengan tespen.'),
    'kapasitor': ('Kapasitor', 'Menyimpan listrik walau alat sudah dicabut. Kosongkan muatannya dan jangan menyentuh kakinya dengan tangan.'),
    'panas': ('Panas', 'Tunggu sampai dingin, minimal 30 menit setelah alat dipakai.'), 'tajam': ('Benda tajam', 'Pegang mata pisau dengan kain, bukan tangan kosong.'),
    'tinggi': ('Tempat tinggi', 'Pakai tangga yang kokoh dan minta seseorang menemani.'), 'solder': ('Solder panas', 'Ujungnya lebih dari 300°C. Kerjakan di tempat berangin dan cuci tangan sesudahnya.'),
    'kimia': ('Bahan kimia', 'Buka ventilasi, pakai sarung tangan, dan jangan mencampur dua cairan pembersih.'), 'gas': ('Gas', 'Tidak boleh ada api, rokok, atau saklar yang dinyalakan selama bekerja. Buka pintu dan jendela.'),
    'debu': ('Debu', 'Pakai masker dan kacamata saat mengamplas.'), 'gaslift': ('Tabung bertekanan', 'Jangan mengebor, membelah, atau memanaskan tabung gasnya.'),
    'lalulintas': ('Lalu lintas', 'Menepi jauh dari jalan dan nyalakan lampu hazard.'), 'mesinpanas': ('Mesin panas', 'Knalpot dan oli bisa melepuhkan kulit. Tunggu mesin hangat, bukan panas.'),
    'rem': ('Rem', 'Jangan memberi oli di kampas atau cakram, dan jangan jalan sebelum tuas rem terasa keras.'), 'aki': ('Aki', 'Berisi asam dan bisa memercik. Jauhkan dari api, lepas cincin dan jam tangan.'),
    'jari': ('Jari terjepit', 'Mesin harus mati selama tangan berada di dekat rantai.'), 'dongkrak': ('Mobil terangkat', 'Jangan memasukkan badan ke kolong mobil yang hanya ditahan dongkrak.'),
    'baterai': ('Baterai litium', 'Bisa terbakar kalau tertusuk, tertekuk, atau terlalu panas. Baterai menggembung harus dibawa ke tempat servis.'),
    'statis': ('Listrik statis', 'Sentuh logam yang terhubung ke tanah sebelum memegang komponen.'), 'data': ('Data', 'Salin dulu semua data penting ke tempat lain.'),
}
SINONIM = {'kulkas': 'lemari es freezer', 'kloset': 'wc toilet closet jamban', 'keran': 'kran', 'stopkontak-saklar': 'colokan sakelar listrik jeglek mcb steker', 'hp': 'handphone ponsel telepon android iphone', 'laptop': 'notebook komputer', 'motor': 'sepeda motor matic bebek', 'ac': 'pendingin ruangan air conditioner', 'pompa-air': 'sanyo jet pump sumur', 'rice-cooker': 'magic com magicom penanak nasi', 'resleting': 'ritsleting zipper celana jaket tas', 'lampu': 'bohlam led neon', 'kabel-lan': 'ethernet internet wifi router', 'wastafel': 'bak cuci piring sink', 'kompor-gas': 'elpiji lpg tungku', 'dispenser': 'galon', 'pintu-lemari': 'engsel kitchen set', 'kunci-pintu': 'gembok anak kunci', 'tembok': 'dinding cat retak bocor', 'kursi-kantor': 'hidrolik gaming', 'setrika': 'strika gosokan', 'pipa-air': 'paralon ledeng', 'mobil': 'ban serep aki', 'sepeda': 'ban rantai gowes', 'jam-dinding': 'jam', 'mesin-cuci': 'pengering laundry', 'kipas-angin': 'fan dinamo', 'sepatu': 'sol sandal', 'dasar': 'multitester avometer solder timah'}
LUAR = {'mobil': '<section class="bagian bacaan"><header><h2>Cari video untuk mobilmu</h2></header><p>Letak lampu, sekering, dan filter berbeda di tiap mobil. <a href="https://www.carcarekiosk.com/" rel="noopener">CarCareKiosk</a> punya video gratis berbahasa Inggris yang dicari menurut merek, model, dan tahun mobil. Situs itu milik pihak lain dan isinya lebih banyak mobil pasar Amerika.</p></section>'}
ALATKU = {'motor': [('catatan-servis-kendaraan', 'Catatan servis kendaraan', 'Pengingat ganti oli, ban, dan pajak'), ('kode-ban', 'Arti kode ban', 'Baca ukuran, beban, dan tahun produksi ban')], 'mobil': [('catatan-servis-kendaraan', 'Catatan servis kendaraan', 'Pengingat ganti oli, ban, dan pajak'), ('kode-ban', 'Arti kode ban', 'Baca ukuran, beban, dan tahun produksi ban')],
          'stopkontak-saklar': [('mcb-dan-kabel', 'Hitung MCB dan ukuran kabel', 'Dari total watt alat di rumah'), ('biaya-listrik-alat', 'Biaya listrik per alat', 'Hitung rupiah per bulan')], 'mouse': [('tes-mouse', 'Tes mouse', 'Cek klik ganda dan scroll')], 'laptop': [('tes-keyboard', 'Tes keyboard', 'Cek tombol yang mati'), ('tes-layar', 'Tes layar', 'Cari titik mati')],
          'hp': [('keluarkan-air-speaker', 'Keluarkan air dari speaker', 'Bunyi getar untuk mendorong air'), ('tes-layar-sentuh', 'Tes layar sentuh', 'Cari bagian yang tidak merespons'), ('tes-speaker', 'Tes speaker', 'Cek kiri dan kanan')], 'kabel-lan': [('tes-kecepatan-internet', 'Tes kecepatan internet', 'Bandingkan kabel dan wifi')], 'tembok': [('kebutuhan-cat', 'Hitung kebutuhan cat', 'Dari ukuran dinding')], 'dasar': [('kode-warna-resistor', 'Kode warna resistor', 'Baca nilai dari gelangnya'), ('mcb-dan-kabel', 'Hitung MCB dan ukuran kabel', 'Dari total watt alat')], 'pompa-air': [('debit-air', 'Hitung debit air', 'Berapa liter per menit')], 'lampu': [('biaya-listrik-alat', 'Biaya listrik per alat', 'Hitung rupiah per bulan')], 'kulkas': [('biaya-listrik-alat', 'Biaya listrik per alat', 'Hitung rupiah per bulan')], 'ac': [('biaya-listrik-alat', 'Biaya listrik per alat', 'Hitung rupiah per bulan')]}
UMUR = {'kipas-angin': 7, 'setrika': 6, 'rice-cooker': 6, 'dispenser': 6, 'blender': 6, 'mesin-cuci': 9, 'kulkas': 12, 'ac': 10, 'pompa-air': 8, 'kompor-gas': 10, 'hp': 4, 'laptop': 6, 'printer': 5, 'kursi-kantor': 6}

C = Cabang('perbaikan', 'Bengkel Sendiri', [('/perbaikan/#perangkat', 'Perangkat'), ('/perbaikan/suku-cadang/', 'Suku cadang'), ('/perbaikan/alat/', 'Perkakas'), ('/perbaikan/layak-diperbaiki/', 'Perbaiki atau ganti'), ('/perbaikan/punya-saya/', 'Punya saya')], '#ffffff', '#1e262a',
           'Semua teks, gambar, dan model 3D di sini dibuat sendiri. Kami tidak menjual suku cadang dan tidak bekerja sama dengan merek mana pun. Bentuk barangmu bisa berbeda dari gambar. Berhenti dan panggil teknisi kalau ada bau gosong, percikan, atau kamu ragu.',
           huruf=['/perbaikan/aset/bricolage-grotesque-latin-wght-normal.woff2', '/dokumen/aset/atkinson-hyperlegible-next-latin-wght-normal.woff2'], tanggal='2026-12-28', desk='Panduan memperbaiki barang rusak langkah demi langkah dengan gambar dan 3D: alat rumah, motor, HP, laptop, dan lainnya.')
C.atas_ekstra = f'<form class="cr" role="search" action="/perbaikan/cari/"><div class="kt">{ik("search")}<input type="search" name="q" placeholder="Cari barang rusak" aria-label="Cari panduan" autocomplete="off" enterkeyhint="search"></div><ul class="usul" hidden></ul></form>'
JALUR = lambda *x: [('Bengkel Sendiri', '/perbaikan/'), *x]
SK = ('cari-data.js', 'bengkel.js')
SKRUP = '<svg viewBox="0 0 24 24" aria-hidden="true"{k}><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M12 6.500v11M6.500 12h11" stroke="var(--dasar)" stroke-width="3" stroke-linecap="round"/></svg>'
sulit = lambda n: '<span class="skr">' + ''.join(SKRUP.format(k='' if i < n else ' class="m"') for i in range(3)) + '</span>'
img = lambda n: '/perbaikan/' + G[n]['f'] + '.webp'
kecil = lambda f: f'/perbaikan/g/{f}.webp'
polos = lambda t: re.sub(r'<[^>]+>', '', t)


def gambar(n, alt, adegan=None, model='', malas=True, kls='', banyak=99, tombol=True):
    """Gambar dengan nomor di atasnya. adegan dipakai untuk memutar gambar dalam 3D."""
    g = G[n]
    w, h = g['u']
    garis, no = '', ''
    for i, (x, y, u, v) in enumerate(g['n'][:banyak]):
        garis += f'<line x1="{x}" y1="{y}" x2="{u}" y2="{v}"/>' * 2
        no += f'<i class="ttk" style="left:{u}%;top:{v}%"></i><b class="no" data-n="{i + 1}" style="left:{x}%;top:{y}%" aria-hidden="true">{i + 1}</b>'
    d = f" data-m='{model}' data-g='{e(js(adegan), quote=False).replace(chr(39), '&#39;')}'" + (f" data-p3='{js(g['p'][:banyak])}'" if g['p'][:banyak] else '') if adegan is not None else ''
    t = f'<div class="t3 jangan-cetak"><button type="button" class="b3">{ik("rotate-3d")}Putar</button></div>' if adegan is not None and tombol else ''
    rasio = '' if abs(w / h - 4 / 3) < .01 else f' style="--as:{w}/{h}"'
    return f'''<figure class="gb{' ' + kls if kls else ''}"{rasio}{d}><img src="{img(n)}" alt="{e(alt)}" width="{w}" height="{h}"{' loading="lazy"' if malas else ' fetchpriority="high"'} decoding="async">{f'<svg class="grs" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{garis}</svg>' if garis else ''}{no}{t}</figure>'''


def adegan(d, p, x):
    g = {k: v for k, v in x['g'].items() if k not in ('model', 'wh', 'k2', 'm2', 'urut', 'n')}
    return x['g'].get('model') or (p or {}).get('m') or d['m'], g


tuju = lambda d, t: f"/perbaikan/{t if '/' in t else d['s'] + '/' + t}/" if t else ''
nama_t = lambda d, t: PD[t if '/' in t else d['s'] + '/' + t][1]['j']


def kartu_pd(daftar):
    return '<ul class="pd">' + ''.join(f'''<li><a href="/perbaikan/{d['s']}/{p['s']}/"><span class="g"><img src="{kecil(d['s'] + '/' + p['s'] + '-kecil')}" alt="" width="440" height="330" loading="lazy" decoding="async"></span><b>{p['j']}</b><span>{TK[p['sulit']]}, {p['waktu']}, {len(p['l'])} langkah</span></a></li>''' for d, p in daftar) + '</ul>'


def kartu_sc(daftar, teks=None):
    r = ''
    for s, t in daftar:
        c = C1.get(s)
        g = f'<img src="{kecil("cadang/" + s + "-kecil")}" alt="" width="320" height="240" loading="lazy" decoding="async">' if c else f'<img src="{kecil("alat/botolsemprot")}" alt="" width="92" height="69" loading="lazy" decoding="async" style="object-fit:contain">'
        r += f'<li><a href="/perbaikan/suku-cadang/{s}/">{g}<b>{c["n"]}</b><span>{t if t is not None else c["f"]}</span></a></li>' if c else f'<li><div class="tk">{g}<b>{t}</b></div></li>'
    return f'<ul class="sc">{r}</ul>'


# ---------------------------------------------------------------- halaman panduan
def panduan(d, p):
    s, n = f"{d['s']}/{p['s']}", len(p['l'])
    ut = f"/perbaikan/{s}/"
    jj = JALUR((d['n'], f"/perbaikan/{d['s']}/"), (p['j'], ut))
    alat = [(a.rstrip('?'), a.endswith('?')) for a in p['alat'] if not ALAT[a.rstrip('?')].get('x')]
    papan = '<ul class="pk">' + ''.join(f'<li><label><input type="checkbox" aria-label="{ALAT[a]["n"]} sudah ada"><img src="{kecil("alat/" + a)}" alt="" width="92" height="92" loading="lazy" decoding="async"><span>{ALAT[a]["n"]}{"<small>kalau perlu</small>" if o else ""}</span></label></li>' for a, o in alat) + '</ul>'
    bahan = kartu_sc([(b, t) for b, t in p['bahan']]) if p['bahan'] else '<p class="bantu" style="margin-top:10px">Tidak perlu membeli apa pun.</p>'
    bh = ''.join(f'<li><b>{BAHAYA[b][0]}.</b> {BAHAYA[b][1]}</li>' for b in p['bahaya'])
    lk = ''
    for i, x in enumerate(p['l'], 1):
        no, bt = 0, ''
        for b in x['b']:
            if isinstance(b, list):
                no += 1
                bt += f'<li class="pn" data-n="{no}"><b class="no">{no}</b>{b[1]}</li>'
            else:
                bt += f'<li>{b}</li>'
        m, g = adegan(d, p, x)
        ban = len(G[f'{s}-{i}']['n']) if x['g'].get('urut') else no
        lk += f'''<li id="langkah-{i}">{gambar(f'{s}-{i}', f"{p['j']}, langkah {i}: {x['j'].lower()}", g, m, malas=i > 1, banyak=ban)}
<div class="tx"><h2><span>Langkah {i}</span>{x['j']}</h2><ul class="bt">{bt}</ul>{f'<p class="catat awas">{x["a"]}</p>' if x.get('a') else ''}{f'<p class="catat saran">{x["t"]}</p>' if x.get('t') else ''}<label class="cek jangan-cetak"><input type="checkbox" data-l="{i}">Selesai</label></div></li>\n'''
    x_ = ''.join(f'<li><b>{a}</b><div>{b}{f""" <a href="{tuju(d, t)}">{nama_t(d, t)}</a>.""" if t else ""}</div></li>' for a, b, t in p['x'])
    lain = [(d, q) for q in d['panduan'] if q is not p] + [(P1[k], q) for k in [z['s'] for z in PER if z['kat'] == d['kat'] and z is not d] for q in P1[k]['panduan'][:1]]
    ld = [{'@type': 'HowTo', 'name': p['j'], 'description': p['d'], 'image': f"{DASAR}/perbaikan/og/{d['s']}-{p['s']}.jpg", 'inLanguage': 'id', 'tool': [{'@type': 'HowToTool', 'name': ALAT[a]['n']} for a, _ in alat], 'supply': [{'@type': 'HowToSupply', 'name': t} for _, t in p['bahan']],
           'step': [{'@type': 'HowToStep', 'position': i, 'name': x['j'], 'url': f'{DASAR}{ut}#langkah-{i}', 'image': DASAR + img(f'{s}-{i}'), 'text': ' '.join(b[1] if isinstance(b, list) else b for b in x['b'])} for i, x in enumerate(p['l'], 1)]}]
    if p['q']:
        ld.append(ld_tanya(p['q']))
    isi = f'''<main id="isi" class="lebar panduan">
{remah(jj)}
<header class="kep"><h1>{p['j']}</h1><p class="ri">{p['r']}</p>
<ul class="fakta"><li>{sulit(p['sulit'])}{TK[p['sulit']]}</li><li>{ik('clock')}{p['waktu']}</li><li>{ik('list-ordered')}{n} langkah</li></ul>
<div class="baris jangan-cetak"><button type="button" class="tb isi" id="b-mode">{ik('maximize')}Mode bengkel</button><button type="button" class="tb" id="b-simpan" aria-pressed="false">{ik('bookmark')}<span>Simpan</span></button><button type="button" class="tb" id="b-cetak">{ik('printer')}Cetak</button><button type="button" class="tb" id="b-bagi">{ik('share-2')}Bagikan</button></div></header>
<section class="siap"><div class="papan"><h2>Siapkan perkakasnya</h2><p class="cttn jangan-cetak" style="margin-top:10px">Ketuk yang sudah ada di tanganmu.</p>{papan}</div><div class="bh"><h2>Yang perlu dibeli</h2>{bahan}</div></section>
{f'<section class="pita"><h2>Sebelum mulai</h2><ul>{bh}</ul></section>' if bh else ''}
<nav class="mtr jangan-cetak" aria-label="Langkah"><div class="ukur"></div><ol>{''.join(f'<li><a href="#langkah-{i}">{i}</a></li>' for i in range(1, n + 1))}</ol></nav>
<ol class="lk">
{lk}</ol>
<section class="usai jangan-cetak" id="usai"><div><h2>Sudah beres?</h2><p>Catat di sini supaya kamu ingat kapan terakhir diperbaiki. Catatannya hanya tersimpan di perangkat ini.</p></div><div class="baris"><button type="button" class="tb isi" id="b-beres">{ik('check')}Tandai beres</button></div></section>
{f'<section class="bagian"><header><h2>Kalau belum berhasil</h2></header><ul class="gagal">{x_}</ul></section>' if x_ else ''}
{f'<section class="bagian bacaan"><header><h2>Pertanyaan yang sering muncul</h2></header>{tanya(p["q"])}</section>' if p['q'] else ''}
<section class="bagian jangan-cetak"><header><h2>Panduan lain</h2></header>{kartu_pd(lain[:3])}</section>
</main>'''
    C.halaman(s + '/', p['t'], p['d'], isi, ld=ld, skrip=SK, og=f"/perbaikan/og/{d['s']}-{p['s']}.jpg", jejak=jj, data=f'<script>window.BS={js({"h": s, "j": p["j"], "n": n, "d": d["n"]})}</script>')


# ---------------------------------------------------------------- halaman perangkat
def perangkat(d):
    s, jj = d['s'], JALUR((d['n'], f"/perbaikan/{d['s']}/"))
    m, g = adegan(d, None, {'g': d['cover']})
    gj = ''
    for i, x in enumerate(d['gejala'], 1):
        sb = ''.join(f'''<li><b>{a}</b>{f'<p>{b}</p>' if b else ''}<div class="tj2">{f'<a class="tb kecil isi" href="{tuju(d, t)}">{nama_t(d, t)}</a>' if t else ''}</div></li>''' for a, b, t in x['c'])
        gj += f'<details id="gejala-{i}"{" open" if i == 1 else ""}><summary>{x["g"]}</summary><ol class="sbb">{sb}</ol></details>'
    bk = ''
    if d.get('bongkar'):
        b = d['bongkar']
        mb, gb = adegan(d, None, b)
        lg = ''.join(f'<li class="pn" data-n="{i}"><b class="no">{i}</b><div><b>{n}</b>{f"<p>{t}</p>" if t else ""}</div></li>' for i, (_, n, t) in enumerate(b['n'], 1))
        bk = f'<section class="bagian"><header><h2>Isi dalamnya</h2><p>Tekan Putar untuk melihatnya dari sisi lain.</p></header><div class="isi2">{gambar(s + "/_bongkar", "Bagian dalam " + d["n"].lower() + " yang dibongkar: " + ", ".join(x[1].lower() for x in b["n"]), gb, mb)}<ol class="lgd">{lg}</ol></div></section>'
    sc = []
    for p in d['panduan']:
        for b, _ in p['bahan']:
            if b and b not in sc:
                sc.append(b)
    at = ALATKU.get(s, [])
    judul = 'Dasar Perbaikan: Multimeter, Solder, dan Sambungan Kabel' if s == 'dasar' else f"{d['n']} Rusak? Cari Penyebab dan Cara Memperbaikinya"
    sejenis = [x for x in PER if x['kat'] == d['kat'] and x is not d][:6]
    sejenis += [x for x in PER if x not in sejenis and x is not d][:max(0, 6 - len(sejenis))]
    isi = f'''<main id="isi" class="lebar perangkat">
{remah(jj)}
<header class="kep"><div><h1>{d['n']}</h1><p class="ri">{d['ket']}</p></div>{gambar(s + '/_', d['n'], g, m, malas=False)}</header>
<section class="bagian" id="penyebab" style="margin-top:30px"><header><h2>{'Mulai dari mana' if s == 'dasar' else 'Apa keluhannya?'}</h2>{'' if s == 'dasar' else '<p>Periksa dari urutan pertama. Yang paling murah dan paling sering ada di atas.</p>'}</header><div class="gjl">{gj}</div></section>
<section class="bagian" id="panduan"><header><h2>Panduan bergambar</h2></header>{kartu_pd([(d, p) for p in d['panduan']])}</section>
{bk}
{f'<section class="bagian"><header><h2>Suku cadang yang sering diganti</h2></header>{kartu_sc([(x, None) for x in sc])}</section>' if sc else ''}
<section class="bagian dua"><div><h2>Supaya awet</h2><ul>{''.join(f'<li>{x}</li>' for x in d['rawat'])}</ul></div><div><h2>Kapan ke teknisi</h2><p class="catat awas" style="margin-top:12px">{d['teknisi']}</p>{'' if s not in UMUR else f'<p><a href="/perbaikan/layak-diperbaiki/?b={s}">Hitung lebih untung diperbaiki atau diganti</a></p>'}</div></section>
{f'<section class="bagian"><header><h2>Alat hitung yang berkaitan</h2></header><ul class="tj">{"".join(f"""<li><a href="/alatku/{a}.html">{ik("calculator")}<b>{n}</b><span>{k}</span></a></li>""" for a, n, k in at)}</ul></section>' if at else ''}
{LUAR.get(s, '')}
<section class="bagian"><header><h2>Barang lain</h2></header>{rak(sejenis)}</section>
</main>'''
    ld = [{'@type': 'ItemList', 'name': f"Panduan memperbaiki {d['n'].lower()}", 'itemListElement': [{'@type': 'ListItem', 'position': i, 'name': p['j'], 'url': f"{DASAR}/perbaikan/{s}/{p['s']}/"} for i, p in enumerate(d['panduan'], 1)]}]
    C.halaman(s + '/', judul, d['d'], isi, ld=ld, skrip=SK, og=f'/perbaikan/og/{s}.jpg', jejak=jj)


def rak(daftar):
    return '<ul class="pr">' + ''.join(f'''<li data-k="{d['kat']}"><a href="/perbaikan/{d['s']}/"><span class="g"><img src="{kecil(d['s'] + '/kecil')}" alt="" width="400" height="300" loading="lazy" decoding="async"></span><b>{d['n']}</b><small>{len(d['panduan'])} panduan</small></a></li>''' for d in daftar) + '</ul>'


# ---------------------------------------------------------------- beranda
KELUHAN = [('kipas-angin', 0, 'Kipas angin mendengung, tidak berputar'), ('rice-cooker', 0, 'Rice cooker mati total'), ('kloset', 0, 'Air kloset mengalir terus'), ('ac', 1, 'AC menetes ke lantai'), ('pompa-air', 0, 'Pompa hidup, air tidak keluar'), ('motor', 0, 'Motor susah dihidupkan'),
           ('laptop', 0, 'Laptop panas dan bising'), ('hp', 0, 'HP tidak mau dicas'), ('mesin-cuci', 0, 'Mesin cuci tidak membuang air'), ('stopkontak-saklar', 3, 'MCB sering turun'), ('kompor-gas', 1, 'Api kompor merah'), ('resleting', 0, 'Resleting terbuka lagi')]
BEDAH = ['kipas-angin', 'rice-cooker', 'blender', 'keran', 'laptop', 'hp']
AWAL = ['obengplus', 'obengminus', 'tangkombinasi', 'tanglancip', 'tespen', 'multimeter', 'kunciinggris', 'cutter', 'isolasi', 'sealtape', 'sikat', 'pelumas']


def beranda():
    np, nl = sum(len(d['panduan']) for d in PER), sum(len(p['l']) for d in PER for p in d['panduan'])
    bd = [{'s': k, 'n': P1[k]['n'], 'm': adegan(P1[k], None, P1[k]['bongkar'])[0], 'g': adegan(P1[k], None, P1[k]['bongkar'])[1], 'i': img(k + '/_bongkar')} for k in BEDAH]
    q = [('Apakah semua panduannya gratis?', 'Ya. Tidak perlu mendaftar dan tidak ada barang yang dijual di sini.'), ('Barang saya bentuknya berbeda dari gambar, bagaimana?', 'Gambarnya memperlihatkan susunan yang umum. Letak sekrup dan kabel bisa berbeda, tetapi urutan kerja dan cara memeriksanya sama. Foto dulu sebelum melepas apa pun.'),
         ('Bagaimana kalau internet mati di tengah jalan?', 'Cetak panduannya atau buka Mode bengkel lebih dulu. Gambar yang sudah tampil tetap bisa dibaca.'), ('Bisa minta panduan baru?', 'Bisa. Tulis barang dan keluhannya lewat tautan komentar di bagian bawah halaman.')]
    kl = ''.join(f'<li><a href="/perbaikan/{s}/#gejala-{i + 1}"><img src="{kecil(s + "/kecil")}" alt="" width="84" height="63" loading="lazy" decoding="async"><b>{t}</b><span>{P1[s]["gejala"][i]["c"][0][0]}, atau {len(P1[s]["gejala"][i]["c"]) - 1} penyebab lain</span></a></li>' if len(P1[s]['gejala'][i]['c']) > 1 else f'<li><a href="/perbaikan/{s}/#gejala-{i + 1}"><img src="{kecil(s + "/kecil")}" alt="" width="84" height="63" loading="lazy" decoding="async"><b>{t}</b><span>{P1[s]["gejala"][i]["c"][0][0]}</span></a></li>' for s, i, t in KELUHAN)
    sar = ''.join(f'<label><input type="radio" name="k" value="{k}"{" checked" if not k else ""}><span>{n}</span></label>' for k, n in [('', 'Semua'), *KAT])
    isi = f'''<main id="isi" class="lebar">
<section class="depan"><div>
<h1>Barang rusak? Betulkan sendiri.</h1>
<p class="ri">{np} panduan bergambar, langkah demi langkah. Cari penyebabnya, siapkan alatnya, lalu ikuti gambarnya.</p>
<form class="cari" role="search" action="/perbaikan/cari/"><div class="kt">{ik('search')}<input type="search" name="q" id="cari" placeholder="Apa yang rusak?" aria-label="Apa yang rusak?" autocomplete="off" enterkeyhint="search"><button>Cari</button></div><ul class="usul" hidden></ul></form>
<ul class="contoh"><li>Contoh:</li><li><a href="/perbaikan/cari/?q=kipas+mendengung">kipas mendengung</a></li><li><a href="/perbaikan/cari/?q=keran+menetes">keran menetes</a></li><li><a href="/perbaikan/cari/?q=ban+bocor">ban bocor</a></li></ul>
</div><div class="bedah" id="bedah"><figure class="gb"><img src="{img('kipas-angin/_bongkar')}" alt="Kipas angin yang dibongkar: jaring, baling, dinamo, dan tutup motor" width="960" height="720" fetchpriority="high"></figure>
<label class="tarik"><span>Tarik untuk membongkar</span><input type="range" min="0" max="100" value="100" aria-label="Bongkar barang"></label>
<ul class="ganti" aria-label="Pilih barang">{''.join(f'<li><button type="button" data-b="{i}" aria-pressed="{"true" if not i else "false"}">{x["n"]}</button></li>' for i, x in enumerate(bd))}</ul></div></section>
<section class="bagian"><header><h2>Keluhan yang sering dicari</h2></header><ul class="keluh">{kl}</ul></section>
<section class="bagian" id="perangkat"><header><h2>Pilih barangnya</h2></header><div class="pil saring" role="group" aria-label="Kategori">{sar}</div>{rak(PER)}</section>
<section class="bagian papan"><h2>Perkakas pertama untuk di rumah</h2><p class="cttn" style="margin-top:10px">Dua belas alat ini cukup untuk sebagian besar panduan.</p><ul class="pk">{''.join(f'<li><a href="/perbaikan/alat/#{a}"><img src="{kecil("alat/" + a)}" alt="" width="92" height="92" loading="lazy" decoding="async"><span>{ALAT[a]["n"]}</span></a></li>' for a in AWAL)}</ul></section>
<section class="bagian"><header><h2>Suku cadang</h2><p>Kenali bentuknya, tanda rusaknya, dan cara memilih ukuran yang cocok. Kami tidak berjualan.</p></header>{kartu_sc([(x, None) for x in ('kapasitor-kipas', 'sekring-suhu', 'kartrid-keran', 'karet-tabung-gas', 'busi', 'kampas-rem', 'ram-laptop', 'konektor-rj45', 'sikat-arang')])}<p style="margin-top:18px"><a class="tb" href="/perbaikan/suku-cadang/">Lihat {len(CAD)} suku cadang</a></p></section>
<section class="bagian dua"><div><h2>Perbaiki atau beli baru?</h2><p style="margin-top:10px">Masukkan biaya servis, harga baru, dan umur barangnya. Kalkulatornya memberi tahu mana yang lebih masuk akal.</p><p><a class="tb" href="/perbaikan/layak-diperbaiki/">Buka kalkulator</a></p></div><div><h2>Yang jangan dibuka sendiri</h2><p style="margin-top:10px">Microwave, TV tabung, unit luar AC, dan beberapa barang lain menyimpan bahaya walau sudah dicabut.</p><p><a class="tb" href="/perbaikan/jangan-dibuka/">Lihat daftarnya</a></p></div></section>
<section class="bagian bacaan"><header><h2>Pertanyaan umum</h2></header>{tanya(q)}</section>
</main>'''
    ld = [{'@type': 'WebSite', 'name': 'Bengkel Sendiri', 'url': DASAR + '/perbaikan/', 'inLanguage': 'id', 'potentialAction': {'@type': 'SearchAction', 'target': DASAR + '/perbaikan/cari/?q={q}', 'query-input': 'required name=q'}}, ld_tanya(q)]
    C.halaman('', 'Cara Memperbaiki Barang Rusak Sendiri, Bergambar dan 3D', f'{np} panduan perbaikan bergambar gratis: kipas angin, rice cooker, keran, kloset, motor, HP, laptop, dan lainnya. Lengkap dengan penyebab, alat, dan suku cadang.', isi, aktif='/perbaikan/', ld=ld, skrip=SK, attr=' class="beranda"', data=f'<script>window.BEDAH={js(bd)}</script>')
    return np, nl


# ---------------------------------------------------------------- suku cadang, perkakas, kalkulator, larangan, cari, punya saya
def pakai_cadang(s):
    return [(d, p) for d in PER for p in d['panduan'] if any(b[0] == s for b in p['bahan'])]


def cadang():
    kl = ''
    for k, n in KAT:
        x = [c for c in CAD if c['kat'] == k]
        if x:
            kl += f'<section class="bagian" id="{k}"><header><h2>{n}</h2></header>{kartu_sc([(c["s"], None) for c in x])}</section>'
    jj = JALUR(('Suku cadang', '/perbaikan/suku-cadang/'))
    C.halaman('suku-cadang/', 'Suku Cadang: Kenali Bentuk, Tanda Rusak, dan Ukurannya', f'{len(CAD)} suku cadang yang sering diganti sendiri: kapasitor, thermofuse, kartrid keran, busi, kampas rem, dan lainnya, lengkap dengan gambar dan cara memilih.',
              f'<main id="isi" class="lebar">{remah(jj)}<header class="kep"><h1>Suku cadang</h1><p class="ri">Kenali bentuknya, pastikan memang rusak, lalu beli ukuran yang tepat. Kami tidak menjual apa pun. Di tiap halaman ada kata pencarian yang bisa kamu salin ke toko mana saja.</p></header>{kl}</main>', aktif='/perbaikan/suku-cadang/', skrip=SK, jejak=jj)
    for c in CAD:
        s, jj = c['s'], JALUR(('Suku cadang', '/perbaikan/suku-cadang/'), (c['n'], f"/perbaikan/suku-cadang/{c['s']}/"))
        pk = pakai_cadang(s)
        t = next(x for x in (f"{c['n']}: Tanda Rusak, Cara Memilih, dan Ukurannya", f"{c['n']}: Tanda Rusak dan Cara Memilih", c['n']) if len(x) <= 70)
        ds = f"{c['f']} Kenali tanda rusaknya, cara memilih ukuran yang cocok, cara menguji, dan panduan bergambar menggantinya."
        g = {k: v for k, v in c['g'].items()}
        q = [(f"Apa tanda {c['n'].lower()} yang rusak?", '. '.join(c['t']) + '.'), (f"Bagaimana memilih {c['n'].lower()} yang cocok?", ' '.join(c['c']))]
        isi = f'''<main id="isi" class="lebar perangkat">
{remah(jj)}
<header class="kep"><div><h1>{c['n']}</h1><p class="ri">{c['f']}</p></div>{gambar('_cadang/' + s, c['n'], g, c['m'], malas=False)}</header>
<section class="bagian dua" style="margin-top:26px"><div><h2>Tanda harus diganti</h2><ul>{''.join(f'<li>{x}</li>' for x in c['t'])}</ul>{f'<p class="catat saran" style="margin-top:14px"><b>Uji cepat.</b> {c["u"]}</p>' if c.get('u') else ''}</div><div><h2>Cara memilih</h2><ul>{''.join(f'<li>{x}</li>' for x in c['c'])}</ul></div></section>
<section class="bagian bacaan"><header><h2>Kata pencarian di toko</h2><p>Ganti angkanya sesuai barangmu, lalu salin.</p></header><ul class="kunci">{''.join(f'<li><span>{k}</span><button type="button" class="tb kecil" data-kunci="{e(k)}">{ik("copy")}Salin</button></li>' for k in c['k'])}</ul></section>
{f'<section class="bagian"><header><h2>Cara menggantinya</h2></header>{kartu_pd(pk[:6])}</section>' if pk else ''}
<section class="bagian"><header><h2>Suku cadang lain</h2></header>{kartu_sc([(x["s"], None) for x in [y for y in CAD if y["kat"] == c["kat"] and y is not c][:3] + [y for y in CAD if y["kat"] != c["kat"]][:3]])}</section>
</main>'''
        C.halaman(f'suku-cadang/{s}/', t, ds if len(ds) <= 175 else f"{c['f']} Kenali tanda rusaknya, cara memilih ukuran yang cocok, dan cara menggantinya.", isi, ld=[ld_tanya(q)], skrip=SK, og=f"/perbaikan/og/{pk[0][0]['s']}-{pk[0][1]['s']}.jpg" if pk else None, jejak=jj)


def perkakas():
    jj = JALUR(('Perkakas', '/perbaikan/alat/'))
    pakai = {a: [(d, p) for d in PER for p in d['panduan'] if a in [x.rstrip('?') for x in p['alat']]] for a in ALAT}
    li = ''
    for a, x in ALAT.items():
        if x.get('x'):
            continue
        n = len(pakai[a])
        ex = f' <a href="/perbaikan/{x["h"]}/">Cara memakainya</a>.' if x.get('h') else ''
        li += f'<li id="{a}"><img src="{kecil("alat/" + a)}" alt="{e(x["n"])}" width="104" height="104" loading="lazy" decoding="async"><div><h3>{x["n"]}</h3><p>{x["f"]}{" " + x["p"] if x["p"] else ""}{ex}</p>{f"""<p class="g">Pengganti: {x["g"]}</p>""" if x["g"] else ""}{f"""<p class="g">Dipakai di {n} panduan</p>""" if n else ""}</div></li>'
    n = sum(1 for x in ALAT.values() if not x.get('x'))
    C.halaman('alat/', 'Fungsi Perkakas dan Cara Memakainya, Lengkap Bergambar', f'{n} perkakas rumah dan elektronik bergambar: fungsi obeng, tang, tespen, multimeter, solder, dan lainnya, cara memakai, serta penggantinya kalau tidak punya.',
              f'<main id="isi" class="lebar">{remah(jj)}<header class="kep"><h1>Perkakas dan fungsinya</h1><p class="ri">{n} alat yang dipakai di panduan ini. Kalau tidak punya, lihat penggantinya.</p></header><ul class="al" style="margin-top:22px">{li}</ul></main>', aktif='/perbaikan/alat/', skrip=SK, jejak=jj)


def layak():
    jj = JALUR(('Perbaiki atau ganti', '/perbaikan/layak-diperbaiki/'))
    op = ''.join(f'<option value="{s}" data-u="{u}">{P1[s]["n"]}</option>' for s, u in UMUR.items())
    q = [('Bagaimana cara menghitungnya?', 'Barang baru dianggap layak diservis sampai setengah harga barunya. Batas itu turun pelan-pelan mengikuti umur, sampai tinggal 15 persen saat umur wajarnya habis.'), ('Dari mana angka umur wajarnya?', 'Itu perkiraan umum untuk pemakaian rumah, dan kamu bisa menggantinya. Barang yang dirawat bisa jauh lebih awet.'), ('Kapan tetap diganti walau murah diperbaiki?', 'Kalau barangnya pernah menyetrum, terbakar, atau mengeluarkan asap, keselamatan lebih penting daripada hitungan ini.')]
    isi = f'''<main id="isi" class="lebar">{remah(jj)}<header class="kep"><h1>Perbaiki atau beli baru?</h1><p class="ri">Bandingkan biaya servis dengan harga baru dan umur barangnya.</p></header>
<form id="layak" class="kotak" style="margin-top:20px"><div class="layak">
<label class="isian">Barang<select name="b"><option value="" data-u="7">Lainnya</option>{op}</select></label>
<label class="isian">Biaya perbaikan (Rp)<input type="text" inputmode="numeric" name="s" placeholder="75.000" autocomplete="off"></label>
<label class="isian">Harga barang baru (Rp)<input type="text" inputmode="numeric" name="h" placeholder="350.000" autocomplete="off"></label>
<label class="isian">Umur barang sekarang (tahun)<input type="number" name="u" min="0" max="60" step="0.5" value="3"></label>
<label class="isian">Umur wajar (tahun)<input type="number" name="w" min="1" max="60" step="1" value="7"></label></div>
<label class="centang"><input type="checkbox" name="d"><span>Dikerjakan sendiri, jadi hanya membayar suku cadang</span></label></form>
<div class="putus" id="putus" aria-live="polite"><h2>Isi biaya dan harganya</h2><p>Hasilnya muncul di sini.</p></div>
<section class="bagian bacaan"><header><h2>Dasar hitungannya</h2></header>{tanya(q)}</section>
<section class="bagian"><header><h2>Coba perbaiki sendiri dulu</h2></header>{rak([P1[s] for s in ('kipas-angin', 'rice-cooker', 'mesin-cuci', 'kulkas', 'laptop', 'hp')])}</section></main>'''
    C.halaman('layak-diperbaiki/', 'Perbaiki atau Beli Baru? Kalkulator Biaya Servis', 'Hitung apakah barang rusak lebih untung diperbaiki atau diganti baru, dari biaya servis, harga baru, dan umur barang. Untuk kulkas, AC, laptop, HP, dan lainnya.', isi, aktif='/perbaikan/layak-diperbaiki/', ld=[ld_tanya(q)], skrip=SK, jejak=jj)


LARANG = [('Microwave', 'Kapasitornya menyimpan ribuan volt dan bisa mematikan, bahkan setelah berhari-hari dicabut.'), ('TV dan monitor tabung', 'Tabung gambarnya menahan tegangan sangat tinggi dan bisa pecah ke dalam.'), ('Catu daya komputer dan adaptor', 'Kapasitor besar di dalamnya bermuatan sekitar 300 volt. Ganti satu unit, jangan dibuka.'),
          ('Freon AC dan kulkas', 'Gas bertekanan yang membuat kulit beku. Pengisiannya butuh alat ukur dan pelatihan.'), ('Pemanas air gas', 'Salah pasang bisa menghasilkan karbon monoksida yang tidak berbau dan mematikan.'), ('Tabung gas', 'Katup dan badannya hanya boleh ditangani agen resmi. Tukar tabungnya kalau bocor.'),
          ('Baterai yang menggembung', 'Bisa terbakar saat tertekan. Matikan alatnya, taruh di tempat tahan api, lalu bawa ke tempat servis.'), ('Gas lift kursi', 'Tabung bertekanan tinggi. Boleh diganti utuh, tidak boleh dibelah.'), ('Meteran dan jaringan PLN', 'Milik PLN dan bersegel. Hubungi PLN lewat 123 atau aplikasinya.'), ('Panel surya yang terpasang', 'Tetap menghasilkan listrik selama ada cahaya, walau MCB sudah turun.')]


def larangan():
    jj = JALUR(('Jangan dibuka sendiri', '/perbaikan/jangan-dibuka/'))
    q = [('Bagaimana tahu tempat servis yang baik?', 'Minta perkiraan biaya tertulis, tanyakan garansi servis, dan minta suku cadang lama dikembalikan.'), ('Apa yang dilakukan kalau tersengat listrik?', 'Putuskan listriknya dari MCB dulu, jangan menyentuh korban selagi listrik mengalir. Hubungi 119 kalau korban tidak sadar, sesak, atau terbakar.')]
    C.halaman('jangan-dibuka/', 'Barang yang Jangan Dibongkar Sendiri dan Alasannya', 'Microwave, TV tabung, freon, pemanas air gas, dan baterai menggembung berbahaya walau sudah dicabut. Kenali daftarnya sebelum mengambil obeng.',
              f'<main id="isi" class="lebar">{remah(jj)}<header class="kep"><h1>Yang jangan dibuka sendiri</h1><p class="ri">Hampir semua barang rumah bisa diperbaiki, kecuali yang ini. Bahayanya tetap ada walau stekernya sudah dicabut.</p></header><section class="pita" style="margin-top:14px"><ul class="larang" style="margin-top:0">{"".join(f"<li><b>{a}</b>{b}</li>" for a, b in LARANG)}</ul></section><section class="bagian bacaan"><header><h2>Pertanyaan yang sering muncul</h2></header>{tanya(q)}</section><section class="bagian"><header><h2>Yang aman dikerjakan pemula</h2></header>{kartu_pd([PD[x] for x in ("ac/cuci-filter", "keran/ganti-isi-keran", "resleting/resleting-tidak-mengunci")])}</section></main>', ld=[ld_tanya(q)], skrip=SK, jejak=jj)


def lain():
    jj = JALUR(('Cari', '/perbaikan/cari/'))
    C.halaman('cari/', 'Cari Panduan Perbaikan', 'Cari panduan memperbaiki barang berdasarkan nama barang atau keluhannya, misalnya kipas mendengung, keran menetes, atau ban bocor.', f'<main id="isi" class="lebar">{remah(jj)}<header class="kep"><h1 id="jc">Cari panduan</h1></header><div id="hasil" aria-live="polite" style="margin-top:16px"></div><section class="bagian"><header><h2>Atau pilih barangnya</h2></header>{rak(PER)}</section></main>', skrip=SK, jejak=jj, peta=False)
    jj = JALUR(('Punya saya', '/perbaikan/punya-saya/'))
    C.halaman('punya-saya/', 'Panduan Tersimpan dan Catatan Perbaikan', 'Panduan yang sedang dikerjakan, yang disimpan, dan catatan barang yang sudah kamu perbaiki. Semuanya hanya tersimpan di perangkat ini.', f'<main id="isi" class="lebar">{remah(jj)}<header class="kep"><h1>Punya saya</h1><p class="ri">Tersimpan di perangkat ini saja.</p></header><section class="bagian" style="margin-top:20px"><header><h2>Sedang dikerjakan</h2></header><div id="jalan"></div></section><section class="bagian"><header><h2>Disimpan</h2></header><div id="simpanan"></div></section><section class="bagian"><header><h2>Catatan perbaikan</h2></header><div id="catatan"></div></section></main>', aktif='/perbaikan/punya-saya/', skrip=SK, jejak=jj, peta=False)


def data_cari():
    r = []
    for d in PER:
        r.append([0, d['n'], NK[d['kat']] if NK[d['kat']] != d['n'] else 'Multimeter, solder, dan kabel', d['s'] + '/', d['s'] + '/kecil', SINONIM.get(d['s'], '')])
    for d in PER:
        for i, x in enumerate(d['gejala'], 1):
            r.append([1, f"{d['n']}: {x['g'][0].lower() + x['g'][1:]}", f"{len(x['c'])} kemungkinan penyebab", f"{d['s']}/#gejala-{i}", d['s'] + '/kecil', ' '.join([SINONIM.get(d['s'], ''), *[c[0] for c in x['c']]])])
    for d in PER:
        for p in d['panduan']:
            r.append([2, p['j'], f"Panduan, {p['waktu']}", f"{d['s']}/{p['s']}/", f"{d['s']}/{p['s']}-kecil", ' '.join([d['n'], SINONIM.get(d['s'], ''), p['t'], p['r']])])
    for c in CAD:
        r.append([3, c['n'], 'Suku cadang', f"suku-cadang/{c['s']}/", f"cadang/{c['s']}-kecil", ' '.join(c['k'])])
    for a, x in ALAT.items():
        if not x.get('x'):
            r.append([4, x['n'], 'Perkakas', f'alat/#{a}', f'alat/{a}', x['f']])
    r += [[5, 'Perbaiki atau beli baru?', 'Kalkulator', 'layak-diperbaiki/', '', 'layak servis ganti biaya untung rugi'], [5, 'Yang jangan dibuka sendiri', 'Daftar bahaya', 'jangan-dibuka/', '', 'microwave tv tabung freon bahaya']]
    return r


if __name__ == '__main__':
    C.tambah('cari-data.js', 'window.BSC=' + js(data_cari()))
    C.v['tiga.js'] = C.v.get('tiga.js', '')
    C.berkas['bengkel.js'] = C.berkas['bengkel.js'].replace(b'{TIGA}', C.aset('tiga.js').encode())
    C.v['bengkel.js'] = __import__('hashlib').sha1(C.berkas['bengkel.js']).hexdigest()[:10]
    np, nl = beranda()
    for d in PER:
        perangkat(d)
        for p in d['panduan']:
            panduan(d, p)
    cadang()
    perkakas()
    layak()
    larangan()
    lain()
    C.selesai(tetap=('og.png', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png', 'og/', 'g/'))
    # ringkasan untuk halaman depan: jumlah, nama, keluhan, dan kata pencarian tiap halaman
    kn = {}
    for x in data_cari():
        if x[0] in (0, 1, 2, 3, 5):
            a = x[3].split('#')[0]
            kn[a] = (kn.get(a, '') + ' ' + ' '.join([x[1] if x[0] == 1 else '', x[5] if x[0] != 2 else SINONIM.get(a.split('/')[0], '')])).strip()
    for d in PER:
        for g in d['gejala']:
            for c in g['c']:
                a = (c[2] if len(c) > 2 and c[2] else '')
                a = (d['s'] + '/' + a if '/' not in a else a).strip('/') + '/' if a else ''
                if a in kn:
                    kn[a] += ' ' + g['g']
    json.dump({'panduan': np, 'langkah': nl, 'cadang': len(CAD), 'perangkat': [[d['s'], d['n'], len(d['panduan']), [g['g'] for g in d['gejala']], [[q['s'], q['j']] for q in d['panduan']]] for d in PER], 'kunci': kn},
              open(SINI + '/daftar.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(f'{np} panduan, {nl} langkah, {len(CAD)} suku cadang')
