#!/usr/bin/env python3
"""Pembangun Toko Buku Gratis (https://urusanku.id/buku/). Pakai: python3 -B _src/buku/build_buku.py
Buku dunia: teks dari Standard Ebooks (CC0 dan domain publik) dibaca langsung dari CDN. Buku Indonesia: Wikisumber. Sampul buatan sendiri ada di buku/sampul/."""
import datetime
import hashlib
import json
import os
import re
import sys
from urllib.parse import quote

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
import data_baca  # noqa: E402
from cabang import DASAR, HUB, Cabang, e, ik, ld_tanya, lucide, remah, ribu, tanya  # noqa: E402

HARI_INI = os.environ.get('HARI_INI') or datetime.date.today().isoformat()
D = [x for x in json.load(open(os.path.join(SINI, 'data.json'), encoding='utf-8')) if x.get('mulai', '') <= HARI_INI]
_PI = os.path.join(SINI, 'indonesia.json')
IDN = json.load(open(_PI, encoding='utf-8')) if os.path.exists(_PI) else []
NEG = json.load(open(os.path.join(SINI, 'penulis.json'), encoding='utf-8'))
KAT = {  # kode: (jalur, nama, warna papan, keterangan)
    'det': ('detektif', 'Detektif dan misteri', '#24355c', 'Kasus Sherlock Holmes, Arsène Lupin, Pastor Brown, dan puluhan detektif lain. Tebak pelakunya sebelum bab terakhir.'),
    'pet': ('petualangan', 'Petualangan', '#8a4a12', 'Pulau harta, balon udara, bajak laut, dan rimba. Buku yang membuat lupa waktu.'),
    'cin': ('romansa', 'Kisah cinta', '#9a2b50', 'Dari Elizabeth Bennet dan Tuan Darcy sampai cinta lewat telegraf.'),
    'nov': ('novel', 'Novel klasik', '#0b5a44', 'Novel besar dunia dari Inggris, Rusia, Prancis, Amerika, dan Asia.'),
    'ank': ('anak', 'Anak dan remaja', '#b0410e', 'Alice, Peter Pan, Pinokio, Anne, dan taman rahasia. Cocok juga untuk belajar bahasa Inggris.'),
    'gbr': ('bergambar', 'Buku bergambar', '#5d3a86', 'Buku dengan gambar asli dari terbitan lamanya: Peter Pan, Oz, Robinson Crusoe, sampai Dickens. Gambarnya muncul tepat di halaman ceritanya.'),
    'hor': ('horor', 'Horor dan gotik', '#41131f', 'Dracula, Frankenstein, hantu di rumah tua, dan cerita yang enaknya dibaca saat lampu masih menyala.'),
    'sfi': ('fiksi-ilmiah', 'Fiksi ilmiah', '#2d2a70', 'Mesin waktu, perang antarplanet, dan masa depan seperti yang dibayangkan seratus tahun lalu.'),
    'fan': ('fantasi', 'Fantasi dan mitologi', '#5a2a72', 'Dongeng, peri, dewa-dewi, dan epos dari berbagai bangsa.'),
    'cpn': ('cerita-pendek', 'Cerita pendek', '#165f70', 'Kumpulan cerita dari Poe, Chekhov, O. Henry, dan lainnya. Satu cerita selesai sekali duduk.'),
    'hum': ('humor', 'Humor dan satire', '#735300', 'Buku yang membuat tersenyum, dari tiga lelaki di perahu sampai kamus yang sinis.'),
    'dra': ('drama', 'Drama dan naskah', '#7a1b31', 'Naskah Shakespeare, Shaw, Wilde, dan drama Yunani. Bisa dipakai untuk pentas sekolah.'),
    'pui': ('puisi', 'Puisi', '#6a3a80', 'Soneta, epos, dan sajak dari penyair Timur dan Barat.'),
    'fil': ('filsafat', 'Filsafat', '#2f4166', 'Plato, Marcus Aurelius, Laozi, Nietzsche, dan buku yang mengajak berpikir pelan-pelan.'),
    'sej': ('sejarah', 'Sejarah', '#5c3a1c', 'Perang, kerajaan, dan kejadian besar, sebagian ditulis oleh pelakunya sendiri.'),
    'bio': ('biografi', 'Biografi', '#2b5239', 'Kisah hidup penemu, pejuang, penjelajah, dan orang biasa yang luar biasa.'),
    'jal': ('perjalanan', 'Perjalanan dan alam', '#0c5c7c', 'Berlayar keliling dunia, mendaki gunung, dan berjalan kaki lintas negara.'),
    'ilm': ('ilmu', 'Ilmu dan ekonomi', '#3c4a10', 'Buku yang meletakkan dasar ekonomi, biologi, pendidikan, dan ilmu masyarakat.'),
    'asi': ('asia', 'Suara Asia dan Timur', '#8b361b', 'Tagore, Gibran, Rizal, Laozi, dan penulis Asia lainnya.'),
    'nus': ('nusantara', 'Berlatar Nusantara', '#0a5c50', 'Novel Joseph Conrad yang terjadi di Kalimantan, Sulawesi, Jawa, dan Selat Melaka.'),
    'roh': ('rohani', 'Rohani', '#49397c', 'Renungan dan karya keagamaan yang dibaca turun-temurun.')}
POPULER = ('romeo-dan-juliet petualangan-sherlock-holmes pride-and-prejudice-kesombongan-dan-prasangka dracula sang-nabi alice-di-negeri-ajaib the-great-gatsby frankenstein arsene-lupin-pencuri-budiman gadis-gadis-march sang-pangeran meditasi-marcus-aurelius '
           'pangeran-monte-cristo kejahatan-dan-hukuman peter-pan keliling-dunia-dalam-80-hari pulau-harta-karun kitab-rimba les-miserables jane-eyre wuthering-heights hamlet anne-dari-green-gables sherlock kumpulan-cerita-edgar-allan-poe taman-rahasia mesin-waktu perang-antarplanet '
           'potret-dorian-gray petualangan-tom-sawyer penyihir-oz-yang-menakjubkan petualangan-pinokio tiga-musketir moby-dick anna-karenina perang-dan-damai macbeth odisseia dr-jekyll-dan-mr-hyde manusia-tak-terlihat perjalanan-ke-pusat-bumi emma kidung-natal putri-kecil dongeng-grimm fabel-aesop '
           'tao-te-ching gitanjali hantu-opera penelusuran-benang-merah anjing-setan tarzan-anak-kera don-quixote karamazov-bersaudara oliver-twist harapan-besar robinson-crusoe perjalanan-gulliver iliad julius-caesar lord-jim walden asal-usul-spesies kekayaan-bangsa-bangsa dialog-plato '
           'pangeran-bahagia-dan-cerita-lain petualangan-nils heidi black-beauty kumpulan-cerita-o-henry kumpulan-cerita-anton-chekhov kisah-conan sense-and-sensibility-akal-dan-perasaan si-bongkok-dari-notre-dame noli-me-tangere komedi-ilahi zarathustra dunia-yang-hilang').split()
GBR = {k: v for k, v in json.load(open(os.path.join(SINI, 'gambar.json'), encoding='utf-8')).items() if v.get('mulai', '') <= HARI_INI}
_BG = set(GBR) | set(json.load(open(os.path.join(SINI, 'bergambar.json'))))
for _x in D:
    if _x['k'] in _BG and 'gbr' not in _x['kat']:
        _x['kat'].append('gbr')
KECIL = {k: {'asi': 'Suara Asia dan Timur', 'nus': 'berlatar Nusantara'}.get(k, v[1][0].lower() + v[1][1:]) for k, v in KAT.items()}
RANK = {k: i for i, k in enumerate(POPULER)}
for i, x in enumerate(D):
    x['urut'] = RANK.get(x['k'], 200 + i)
    x['sumber'] = 'se'
    x['mnt'] = max(5, round(x['kata'] / 200))
for i, x in enumerate(IDN):
    x['urut'], x['sumber'] = 20 + i, 'ws'
    x['mnt'] = max(3, round(x['kata'] / 200))
SEMUA = {x['k']: x for x in D + IDN}
assert len(SEMUA) == len(D) + len(IDN), 'jalur kembar'
CADANGAN = {'kategori', 'baca', 'rak', 'cari', 'dunia', 'indonesia', 'penulis', 'sampul', 'aset', 'sekolah'}
assert not CADANGAN & set(SEMUA)
TOKO = sorted(D, key=lambda x: x['urut'])
N_CERITA = len([d for d in os.listdir(os.path.join(HUB, 'baca', 'cerita')) if os.path.isdir(os.path.join(HUB, 'baca', 'cerita', d))])

C = Cabang('buku', 'Toko Buku Gratis', [('/buku/#kategori', 'Kategori'), ('/buku/indonesia/', 'Buku Indonesia'), ('/buku/penulis/', 'Penulis'), ('/buku/rak/', 'Rak saya'), ('/makalah/', 'Makalah')], '#0a4d3a', '#0b3e30',
           'Buku dunia di sini berasal dari <a href="https://standardebooks.org/" rel="noopener">Standard Ebooks</a>, buku lama Indonesia dari <a href="https://id.wikisource.org/" rel="noopener">Wikisumber</a>. Penulis dan penerjemahnya sudah lama wafat sehingga hak ciptanya habis. Judul Indonesia, ringkasan, dan sampulnya dibuat Urusanku.',
           huruf=['/buku/aset/gabarito-latin-wght-normal.woff2', '/baca/aset/figtree-latin-wght-normal.woff2'], tanggal='2026-12-28', desk='Baca ratusan buku klasik gratis: detektif, novel, petualangan, anak, filsafat, dan buku lama Indonesia.')
C.atas_ekstra = (f'<form class="cr" role="search" action="/buku/cari/"><div class="kt">{ik("search")}<input type="search" name="q" id="cr" placeholder="Judul, penulis, atau topik" aria-label="Cari buku" autocomplete="off" enterkeyhint="search"><button>Cari</button></div><ul class="usul" id="usul" hidden></ul></form>')
V_SAMPUL = {}


def sampul(k):
    if k not in V_SAMPUL:
        p = os.path.join(C.keluar, 'sampul', k + '.webp')
        V_SAMPUL[k] = f'/buku/sampul/{k}.webp?v=' + (hashlib.sha1(open(p, 'rb').read()).hexdigest()[:6] if os.path.exists(p) else '0')
    return V_SAMPUL[k]


def lama(m, pendek=False):
    if m < 60:
        return f'{m} mnt' if pendek else f'{m} menit'
    j = m / 60
    if j < 10 and pendek:
        a, b = divmod(5 * round(m / 5), 60)
        return f'{a} jam {b}' if b and a < 4 else f'{round(j)} jam'
    if pendek:
        return f'{round(j)} jam'
    a, b = divmod(5 * round(m / 5), 60)
    return f'{a} jam {b} menit' if b and a < 6 else f'{round(j)} jam'


def penulis(x, taut=False):
    n = [p.replace('Departemen Pendidikan dan Kebudayaan', 'Depdikbud') for p in x['pen']]
    t = n[0] if len(n) == 1 else ' dan '.join(n) if len(n) == 2 else n[0] + ' dkk.'
    return t


def harga(x):
    return f'<span class="hg">Rp0<i>{lama(x["mnt"], True)}</i></span>'


def buku_li(x, malas=True):
    return (f'<li><a class="bu" href="/buku/{x["k"]}/"><span class="sp"><span><img src="{sampul(x["k"])}" width="360" height="540" alt=""{" loading=lazy" if malas else ""}></span></span>'
            f'<span class="rl">{harga(x)}</span><span class="jj"><b>{e(x["id"], False)}</b><small>{e(penulis(x), False)}</small></span></a></li>')


def rak(judul, xs, taut='', ket='', teks='Lihat semua', attr=''):
    t = f'<a href="{taut}">{teks}</a>' if taut else ''
    k = f'<p>{ket}</p>' if ket else ''
    return (f'<section class="rak"{attr}><header><h2>{judul}</h2>{t}<div class="panah"><button type="button" data-g="-1" aria-label="Geser ke kiri" disabled>{ik("chevron-left")}</button><button type="button" data-g="1" aria-label="Geser ke kanan">{ik("chevron-right")}</button></div>{k}</header>'
            f'<ul class="bk">{"".join(buku_li(x) for x in xs)}</ul></section>')


def ambil(*k):
    for a in k:
        assert a in SEMUA, a
    return [SEMUA[a] for a in k]


def kat(kode, n=None):
    xs = [x for x in TOKO if kode in x['kat']]
    xs.sort(key=lambda x: (x['urut'] if x['urut'] < 200 else 200 + 1000 * x['kat'].index(kode) + x['urut']))
    return xs[:n] if n else xs


def tingkat(x):
    """Perkiraan tingkat bahasa Inggris dari skor keterbacaan Flesch dan umur teksnya."""
    th = int(re.sub(r'\D', '', x['th'][:5]) or 1900)
    if 'SM' in x['th']:
        th = 1880
    if th < 1700 and not x['ptj']:
        return 4, 'Sulit, bahasa Inggris abad ke-16 dan ke-17'
    m = x['mdh'] - (6 if th < 1830 and not x['ptj'] else 0)
    if m >= 82:
        return 1, 'Mudah, setara A2 sampai B1'
    if m >= 74:
        return 2, 'Cukup mudah, sekitar B1'
    if m >= 62:
        return 3, 'Menengah, sekitar B2'
    return 4, 'Sulit, C1 ke atas'


def pas(*pilihan, maks=70):
    for p in pilihan:
        if len(p) <= maks:
            return p
    return pilihan[-1][:maks - 1].rsplit(' ', 1)[0] + '…'


def daftar_isi(x, n=140):
    b = [t for t in x['bab'] if not re.match(r'(titlepage|imprint|colophon|uncopyright|halftitlepage|loi|endnotes)\b', t[2])]
    if not b:
        return '', 0
    d0 = min(t[0] for t in b)
    # daun saja yang dihitung sebagai bab
    daun = [i for i, t in enumerate(b) if i + 1 >= len(b) or b[i + 1][0] <= t[0]]
    li = ''.join(f'<li class="d{min(2, t[0] - d0)}{"" if i in set(daun) else " grp"}"><a href="/buku/baca/?b={x["k"]}&amp;h={quote(t[2])}" rel="nofollow">{e(t[1], False)}</a></li>' for i, t in enumerate(b[:n]))
    return li, len(daun), len(b)


def mirip(x, lewati=(), n=14):
    skor = []
    for y in D:
        if y is x or y in lewati:
            continue
        s = 5 * len(set(y['pen']) & set(x['pen'])) + sum(3 if a == x['kat'][0] else 1.2 for a in y['kat'] if a in x['kat']) + (2 if y['kat'][0] == x['kat'][0] else 0) - abs(tingkat(y)[0] - tingkat(x)[0]) * .3 + (1.5 if y['urut'] < 200 else 0)
        s += int(hashlib.sha1((x['k'] + y['k']).encode()).hexdigest()[:3], 16) / 4096 * 1.6
        skor.append((s, y['k']))
    skor.sort(reverse=True)
    return [SEMUA[k] for _, k in skor[:n]]


CARA_ID = '''<section class="bagian"><header><h2>Belum lancar bahasa Inggris?</h2></header><div class="dua">
<p>Bukunya bisa dibaca dalam bahasa Indonesia. Di pembaca buku, tekan <b>Terjemahkan</b> lalu pilih Indonesia atau dua bahasa. Pilihanmu diingat, jadi buku berikutnya langsung ikut. Ini bekerja di Chrome pada laptop.</p>
<p>Di HP, buka menu titik tiga di Chrome lalu pilih <b>Terjemahkan</b>. Seluruh bab langsung berubah ke bahasa Indonesia. Hasil terjemahan mesin kadang kaku, tetapi alurnya bisa diikuti.</p></div></section>'''


def galeri(x):
    g = GBR.get(x['k'])
    if not g:
        return ''
    l = ([g['d']] + g['g'])[:8]
    li = ''.join(f'<li><a href="/buku/baca/?b={x["k"]}" rel="nofollow"><img src="/buku/gambar/{x["k"]}/{q["s"]}" width="{q["w"]}" height="{q["h"]}" alt="{e(q.get("t") or "Gambar dari buku " + x["id"])}" loading="lazy"></a></li>' for q in l)
    return f'<section class="bagian"><header><h2>Gambar di dalam bukunya</h2></header><p class="bacaan">Ada {len(g["g"]) + 1} gambar karya {e(g["o"], False)}{", " + g["th"] if g.get("th") else ""}. Gambarnya muncul di halaman ceritanya. Bebas hak cipta, pindaiannya dari <a href="https://github.com/GITenberg/" rel="noopener">arsip GITenberg</a>.</p><ul class="galeri">{li}</ul></section>\n'


def halaman_buku(x):
    asli = x['j'] if x['j'].lower() not in x['id'].lower() else ''
    p0 = x['pen'][0]
    th_p, neg = NEG.get(p0, ['', ''])
    dfi, nbab, nsemua = daftar_isi(x)
    tk, tks = tingkat(x)
    k0 = KAT[x['kat'][0]]
    jejak = [('Toko Buku', '/buku/'), (k0[1], f'/buku/kategori/{k0[0]}/'), (x['id'], f'/buku/{x["k"]}/')]
    ptj = f'<div><dt>Penerjemah ke bahasa Inggris</dt><dd>{e(" dan ".join(x["ptj"][:3]), False)}</dd></div>' if x['ptj'] and len(x['ptj']) < 4 else ''
    hari = max(2, round(x['mnt'] / 20))
    orang = '' if p0 == 'Anonim' else f' ({", ".join(t for t in (neg, th_p) if t)})' if th_p or neg else ''
    lain = [y for y in TOKO if p0 != 'Anonim' and p0 in y['pen'] and y is not x][:14]
    th_t = x['th'].replace('±', 'sekitar ')
    ld = {'@type': 'Book', 'name': x['id'], 'alternateName': x['j'], 'author': [{'@type': 'Person', 'name': n} for n in x['pen']], 'url': f'{DASAR}/buku/{x["k"]}/', 'image': DASAR + sampul(x['k']).split('?')[0], 'inLanguage': 'en', 'bookFormat': 'https://schema.org/EBook',
          'isAccessibleForFree': True, 'genre': [KAT[a][1] for a in x['kat']], 'description': x['ring'], 'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'IDR', 'availability': 'https://schema.org/InStock'},
          'potentialAction': {'@type': 'ReadAction', 'target': f'{DASAR}/buku/baca/?b={x["k"]}'}}
    if x['th'].isdigit():
        ld['datePublished'] = x['th']
    if x['ptj']:
        ld['translator'] = [{'@type': 'Person', 'name': n} for n in x['ptj'][:3]]
    awal = f'<figure class="awal"><p lang="en"><small lang="id">Kalimat pembukanya</small>{e(x["awal"], False)}</p></figure>' if x['awal'] else ''
    isi = f'''<main id="isi"><div class="lebar">{remah([(a, b) for a, b in jejak])}
<div class="buku"><div class="dpn"><span class="sp2"><span><img src="{sampul(x['k'])}" width="360" height="540" alt="Sampul {e(x['id'])}"></span></span><div class="rl">{harga(x)}</div></div>
<div><h1>{e(x['id'], False)}</h1>{f'<p class="asli" lang="en">{e(asli, False)}</p>' if asli else ''}
<p class="pen">Karya {'penulis yang tidak dikenal' if p0 == 'Anonim' else f'<a href="/buku/penulis/#{slug_p(p0)}">{e(penulis(x), False)}</a>'}{e(orang, False)}</p>
<p class="ring">{e(x['ring'], False)}</p>
<div class="baris aksi"><a class="tb isi" href="/buku/baca/?b={x['k']}" data-stat="buku-baca" id="mulai">{ik('book-open')}<span>Baca sekarang</span></a><button type="button" class="tb" id="simpan" data-b="{x['k']}" aria-pressed="false">{ik('bookmark')}<span>Simpan ke rak</span></button><button type="button" class="tb" id="bagi">{ik('share-2')}<span>Bagikan</span></button></div>
<dl class="fakta"><div><dt>Terbit</dt><dd>{th_t}</dd></div><div><dt>Tebal</dt><dd>{ribu(round(x['kata'], -2 if x['kata'] > 9999 else -1))} kata{f', {nbab} bab' if nbab > 1 else ''}</dd></div><div><dt>Lama baca</dt><dd>{lama(x['mnt'])}</dd></div><div><dt>Bahasa</dt><dd>Inggris</dd></div><div><dt>Tingkat bahasa</dt><dd>{tks}</dd></div>{ptj}</dl>
{awal}</div></div>
{galeri(x)}<section class="bagian"><header><h2>Sekali duduk atau dicicil?</h2></header><p class="bacaan">{f'Buku ini selesai dalam sekali duduk, sekitar {lama(x["mnt"])}.' if x['mnt'] <= 90 else f'Kalau dibaca 20 menit sehari, buku ini selesai dalam {hari} hari. Pembacanya mengingat halaman terakhir, jadi kamu bisa berhenti kapan saja.' if hari <= 120 else f'Ini buku tebal. Dibaca 20 menit sehari pun butuh sekitar {round(hari / 30)} bulan, jadi nikmati pelan-pelan. Pembacanya mengingat halaman terakhirmu.'} Ada juga di rak {', '.join(f'<a href="/buku/kategori/{KAT[a][0]}/">{KECIL[a]}</a>' for a in x['kat'])}.</p></section>
{f'<section class="bagian"><header><h2>Daftar isi</h2></header>' + (f'<ul class="isi-buku">{dfi}</ul>' if nsemua <= 26 else f'<details class="lebih"><summary>Lihat {nbab} bab</summary><ul class="isi-buku">{dfi}</ul>{"<p class=bantu>Bab berikutnya ada di daftar isi pembaca buku.</p>" if nsemua > 140 else ""}</details>') + '</section>' if nbab > 1 else ''}
{CARA_ID}
{rak('Karya lain ' + e(p0, False), lain, '/buku/penulis/#' + slug_p(p0), teks='Semua penulis') if len(lain) > 1 else ''}
{rak('Di rak yang sama', mirip(x, lain if len(lain) > 1 else ()), f'/buku/kategori/{k0[0]}/', teks=f'Rak {KECIL[x["kat"][0]]}')}
<section class="bagian bacaan"><header><h2>Dari mana bukunya?</h2></header><p>Teksnya disunting oleh <a href="https://standardebooks.org/ebooks/{x['r'].replace('_', '/')}" rel="noopener">Standard Ebooks</a> dari buku yang hak ciptanya sudah habis. {f"Penulisnya wafat lebih dari 70 tahun lalu, jadi menurut undang-undang hak cipta Indonesia bukunya boleh dibaca dan disalin siapa saja." if p0 != 'Anonim' else 'Bukunya boleh dibaca dan disalin siapa saja.'}</p></section>
</div></main>'''
    nm = x['id'] if len(x['id']) < 46 else re.sub(r' \(.*', '', x['id'])
    judul = pas(f'Baca {nm} ({x["j"]}) Gratis - {p0}', f'Baca {nm} Gratis Online - {p0}', f'{nm} - {p0} | Baca Gratis', f'{nm} - {p0.split()[-1]} | Baca Gratis', f'Baca {nm} Gratis')
    desk = pas(f'{x["ring"]} Baca gratis sampai tamat, {nbab} bab, sekitar {lama(x["mnt"])}. Bisa diterjemahkan ke bahasa Indonesia.', f'{x["ring"]} Baca gratis sampai tamat, bisa diterjemahkan ke bahasa Indonesia.', f'{x["ring"]} Baca gratis sampai tamat di sini.', maks=172)
    C.halaman(x['k'] + '/', judul, desk, isi, ld=[ld], jejak=jejak, skrip=('toko.js',), og=sampul(x['k']).split('?')[0], attr=f' data-buku="{x["k"]}"')


def slug_p(n):
    from siapkan_slug import slug
    return slug(n)


def halaman_indo(x):
    """Halaman buku lama Indonesia dari Wikisumber."""
    k0 = x['rak']
    jejak = [('Toko Buku', '/buku/'), ('Buku Indonesia', '/buku/indonesia/'), (x['id'], f'/buku/{x["k"]}/')]
    lain = [y for y in IDN if y is not x and y['rak'] == k0] + [y for y in IDN if y is not x and y['rak'] != k0]
    ld = {'@type': 'Book', 'name': x['id'], 'alternateName': x['ws'], 'author': [{'@type': 'Person', 'name': n} for n in x['pen']], 'url': f'{DASAR}/buku/{x["k"]}/', 'image': DASAR + sampul(x['k']).split('?')[0], 'inLanguage': 'id', 'bookFormat': 'https://schema.org/EBook', 'isAccessibleForFree': True,
          'description': x['ring'], 'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'IDR', 'availability': 'https://schema.org/InStock'}, 'potentialAction': {'@type': 'ReadAction', 'target': f'{DASAR}/buku/baca/?b={x["k"]}'}}
    asli = x['ws'] if x['ws'].lower() != x['id'].lower() else ''
    isi = f'''<main id="isi"><div class="lebar">{remah(jejak)}
<div class="buku"><div class="dpn"><span class="sp2"><span><img src="{sampul(x['k'])}" width="360" height="540" alt="Sampul {e(x['id'])}"></span></span><div class="rl">{harga(x)}</div></div>
<div><h1>{e(x['id'], False)}</h1>{f'<p class="asli">{e(asli, False)}</p>' if asli else ''}
<p class="pen">{e(x['oleh'], False)}</p><p class="ring">{e(x['ring'], False)}</p>
<div class="baris aksi"><a class="tb isi" href="/buku/baca/?b={x['k']}" data-stat="buku-baca" id="mulai">{ik('book-open')}<span>Baca sekarang</span></a><button type="button" class="tb" id="simpan" data-b="{x['k']}" aria-pressed="false">{ik('bookmark')}<span>Simpan ke rak</span></button><button type="button" class="tb" id="bagi">{ik('share-2')}<span>Bagikan</span></button></div>
<dl class="fakta"><div><dt>Terbit</dt><dd>{x['th']}</dd></div><div><dt>Tebal</dt><dd>{ribu(round(x['kata'], -2 if x['kata'] > 9999 else -1))} kata{f", {x['nbab']} bagian" if x['nbab'] > 1 else ''}</dd></div><div><dt>Lama baca</dt><dd>{lama(x['mnt'])}</dd></div><div><dt>Bahasa</dt><dd>{x['bhs']}</dd></div>{'<div><dt>Ejaan</dt><dd>Lama, bisa diubah ke ejaan sekarang</dd></div>' if x['lama'] else ''}</dl></div></div>
<section class="bagian bacaan"><header><h2>Tentang buku ini</h2></header>{''.join(f'<p>{p}</p>' for p in x['ttg'])}
{'<p>Teksnya memakai ejaan lama seperti <i>oe</i>, <i>tj</i>, dan <i>dj</i>. Di pembaca buku ada tombol <b>Ejaan sekarang</b> yang mengubahnya menjadi <i>u</i>, <i>c</i>, dan <i>j</i>.</p>' if x['lama'] else ''}</section>
{rak('Buku Indonesia lainnya', lain[:14], '/buku/indonesia/')}
<section class="bagian bacaan"><header><h2>Dari mana bukunya?</h2></header><p>Teksnya diketik ulang oleh relawan <a href="https://id.wikisource.org/wiki/{quote(x['ws'].replace(' ', '_'))}" rel="noopener">Wikisumber</a> dari pindaian buku aslinya dan dinyatakan bebas hak cipta di Indonesia. Kalau ada salah ketik, kamu bisa ikut membetulkannya di sana.</p></section>
</div></main>'''
    judul = pas(f'Baca {x["id"]} Gratis Online - {x["pen"][0]}', f'Baca {x["id"]} Gratis Online', f'{x["id"]} | Baca Gratis')
    desk = pas(f'{x["ring"]} Baca gratis sampai tamat, sekitar {lama(x["mnt"])}{", bisa diubah ke ejaan sekarang" if x["lama"] else ""}.', f'{x["ring"]} Baca gratis sampai tamat.', maks=172)
    C.halaman(x['k'] + '/', judul, desk, isi, ld=[ld], jejak=jejak, skrip=('toko.js',), og=sampul(x['k']).split('?')[0], attr=f' data-buku="{x["k"]}"')


def beranda():
    paj = ambil('romeo-dan-juliet', 'petualangan-sherlock-holmes', 'alice-di-negeri-ajaib' if not IDN else 'habis-gelap-terbitlah-terang', 'dracula', 'sang-nabi')
    pajang = ''.join(f'<li><a href="/buku/{x["k"]}/"><img src="{sampul(x["k"])}" width="360" height="540" alt="{e(x["id"])}, {e(penulis(x))}"{" fetchpriority=high" if i == 2 else ""}></a>{harga(x)}</li>' for i, x in enumerate(paj))
    papan = ''
    sudah = set()
    for k, (jl, nm, w, _) in KAT.items():
        xs = kat(k)
        g = [x for x in xs if x['k'] not in sudah and x['kat'][0] == k][:2] or xs[:2]
        if len(g) < 2:
            g = (g + [x for x in xs if x not in g])[:2]
        sudah |= {x['k'] for x in g}
        papan += f'<li><a href="/buku/kategori/{jl}/" style="--k:{w}"><b>{nm}</b><span>{len(xs)} buku</span>' + ''.join(f'<img src="{sampul(x["k"])}" width="62" height="93" alt="" loading="lazy">' for x in g) + '</a></li>'
    duduk = sorted([x for x in TOKO if x['mnt'] <= 95 and x['kat'][0] not in ('pui', 'dra')], key=lambda x: x['urut'])[:16]
    mudah = ambil('fabel-aesop', 'peter-si-kelinci-dan-teman-teman', 'alice-di-negeri-ajaib', 'penyihir-oz-yang-menakjubkan', 'pangeran-bahagia-dan-cerita-lain', 'peter-pan', 'cerita-begitulah-asalnya', 'kisah-dokter-dolittle', 'black-beauty', 'taman-rahasia', 'pollyanna', 'anak-anak-kereta-api', 'heidi', 'petualangan-pinokio', 'putri-kecil', 'petualangan-sherlock-holmes')
    kisi = lambda k, n=16: [x for x in kat(k) if x['kat'][0] == k][:n]
    indo = rak('Buku lama Indonesia', IDN[:18], '/buku/indonesia/', 'Azab dan Sengsara, surat-surat Kartini, sajak Chairil Anwar, sampai 1.600 resep Mustika Rasa. Ejaan lamanya bisa diubah.') if IDN else ''
    seri = [x for x in TOKO if x['pen'][0] == 'Arthur Conan Doyle' and 'det' in x['kat']] + [x for x in TOKO if x['pen'][0] == 'Maurice Leblanc']
    isi = f'''<main id="isi">
<section class="etalase"><div class="lebar"><div class="teks"><h1>Semua bukunya Rp0</h1>
<p class="kata">{len(D)} karya klasik dunia, {len(IDN)} buku lama Indonesia, dan {N_CERITA} cerita Nusantara. Pilih dari raknya, buka, lalu baca sampai tamat. Bayarnya cukup pakai waktu.</p>
<div class="baris"><a class="tb isi" href="#kategori">Pilih kategori</a><button type="button" class="tb" id="acak">{ik("shuffle")}Pilihkan satu buku</button></div></div>
<ul class="pajang">{pajang}</ul></div></section>
<div class="lebar">
<section class="rak" id="lanjut" hidden><header><h2>Lanjutkan membaca</h2><a href="/buku/rak/">Rak saya</a></header><ul class="bk" id="lanjut-isi"></ul></section>
<section class="bagian" id="kategori"><header><h2>Mau baca apa?</h2></header><ul class="papan">{papan}</ul></section>
{rak('Buku bergambar', ambil('peter-pan', 'ozma-dari-oz', 'robinson-crusoe', 'penyihir-oz-yang-menakjubkan', 'alice-di-negeri-ajaib', 'fabel-aesop', 'petualangan-sherlock-holmes', 'kidung-natal', 'peter-si-kelinci-dan-teman-teman', 'sleepy-hollow-dan-rip-van-winkle', 'cranford', 'kitab-rimba', 'dongeng-india', 'diculik', 'perjalanan-gulliver', 'don-quixote', 'dongeng-peri-irlandia', 'cerita-begitulah-asalnya'), '/buku/kategori/bergambar/', 'Gambar asli dari terbitan lamanya, muncul di halaman ceritanya. Balik halamannya seperti buku sungguhan.')}
{rak('Paling sering dicari', TOKO[:20], '/buku/cari/', teks='Semua buku')}
{indo}
{rak('Selesai sekali duduk', duduk, '/buku/cari/?lama=1', 'Paling lama satu setengah jam.')}
{rak('Detektif dan misteri', kisi('det'), '/buku/kategori/detektif/')}
{rak('Berlatar Nusantara', kat('nus') + [x for x in kat('asi') if 'nus' not in x['kat']][:9], '/buku/kategori/nusantara/', 'Joseph Conrad pernah berlayar di perairan Kalimantan dan Sulawesi. Novel-novelnya terjadi di sini.')}
{rak('Belajar bahasa Inggris dari yang mudah', mudah, '/buku/cari/?mudah=1', 'Kalimatnya pendek dan ceritanya dikenal. Terjemahannya bisa ditampilkan di bawah tiap paragraf.')}
{rak('Kisah cinta', kisi('cin'), '/buku/kategori/romansa/')}
{rak('Fiksi ilmiah', kisi('sfi'), '/buku/kategori/fiksi-ilmiah/')}
{rak('Horor dan gotik', kisi('hor'), '/buku/kategori/horor/')}
{rak('Filsafat dan cara hidup', kisi('fil') , '/buku/kategori/filsafat/')}
{rak('Seri Sherlock Holmes dan Arsène Lupin', seri[:20], '/buku/penulis/#arthur-conan-doyle', teks='Semua penulis')}
<section class="bagian"><header><h2>Rak lain di Urusanku</h2></header>
<ul class="tj"><li><a href="/alatku/buku-audio.html">{ik('headphones')}<b>Buku audio gratis</b><span>Dengarkan ribuan buku klasik, kebanyakan berbahasa Inggris.</span></a></li>
<li><a href="/baca/cerita/">{ik('book-heart')}<b>{N_CERITA} cerita rakyat, fabel, dan dongeng</b><span>Ditulis dalam bahasa Indonesia, sebagian juga dalam bahasa Jawa, Sunda, dan Inggris.</span></a></li>
<li><a href="/baca/komik/">{ik('messages-square')}<b>Komik Indonesia</b><span>Komik asli berwarna untuk dibaca di HP.</span></a></li>
<li><a href="/buku/sekolah/">{ik('graduation-cap')}<b>Buku sekolah SD, SMP, SMA, dan SMK</b><span>Unduh buku resmi Kurikulum Merdeka per kelas.</span></a></li>
<li><a href="/makalah/">{ik('file-text')}<b>Makalah dan jurnal gratis</b><span>Cari jutaan artikel ilmiah yang boleh dibaca lengkap.</span></a></li>
<li><a href="/buku/cari/?dunia=1">{ik('globe')}<b>Perpustakaan sedunia</b><span>Cari buku digital di Open Library dan Internet Archive.</span></a></li>
<li><a href="/baca/pembaca/">{ik('folder-open')}<b>Buka buku digital milikmu</b><span>EPUB, PDF, dan Word dengan stabilo serta catatan.</span></a></li></ul></section>
<section class="bagian bacaan"><header><h2>Pertanyaan yang sering muncul</h2></header>{tanya(TANYA)}</section>
</div></main>'''
    C.halaman('', 'Toko Buku Gratis: Baca Ratusan Buku Online Sampai Tamat', f'Baca {len(D) + len(IDN)} buku gratis sampai tamat: detektif, novel, petualangan, anak, filsafat, dan buku lama Indonesia. Ada terjemahan, tanpa daftar dan tanpa instal.', isi,
              aktif='/buku/', ld=[ld_tanya(TANYA), {'@type': 'WebSite', 'name': 'Toko Buku Gratis Urusanku', 'url': DASAR + '/buku/', 'potentialAction': {'@type': 'SearchAction', 'target': DASAR + '/buku/cari/?q={kata}', 'query-input': 'required name=kata'}}], skrip=('toko.js',))


TANYA = [
    ('Apakah semua bukunya benar-benar gratis dan legal?', 'Ya. Isinya buku yang hak ciptanya sudah habis, yaitu karya penulis yang wafat lebih dari 70 tahun lalu, ditambah cerita yang ditulis sendiri oleh Urusanku. Tidak ada biaya, uji coba, atau langganan.'),
    ('Kenapa novel Indonesia terbaru tidak ada?', 'Buku baru masih dilindungi hak cipta dan penulisnya hidup dari penjualannya. Untuk itu, pinjam gratis secara resmi lewat iPusnas milik Perpustakaan Nasional atau beli di toko buku. Daftar tempat baca resminya ada di <a href="/baca/gratis/">halaman buku gratis</a>.'),
    ('Bukunya bahasa Inggris, bisa dibaca dalam bahasa Indonesia?', 'Bisa. Pembacanya punya tombol Terjemahkan. Pada Chrome di laptop, terjemahannya muncul di bawah tiap paragraf. Di HP, pakai menu Terjemahkan di Chrome.'),
    ('Bisa dibaca tanpa internet?', 'Bisa. Buka bukunya, tekan Simpan, dan seluruh bab disimpan di perangkatmu. Bukunya juga bisa diunduh sebagai EPUB untuk dibuka di aplikasi pembaca buku mana pun.')]


def halaman_kategori(k):
    jl, nm, w, ket = KAT[k]
    xs = kat(k)
    jejak = [('Toko Buku', '/buku/'), (nm, f'/buku/kategori/{jl}/')]
    li = ''.join(buku_li(x, i > 7).replace('<li>', f'<li data-m="{x["mnt"]}" data-t="{tingkat(x)[0]}" data-n="{e(x["id"])}" data-p="{e(x["pen"][0].split()[-1])}" data-y="{re.sub(chr(92) + "D", "", x["th"][:5]) or 0}">', 1) for i, x in enumerate(xs))
    pil = [('0-120', 'Sampai 2 jam'), ('121-360', '2 sampai 6 jam'), ('361-99999', 'Lebih dari 6 jam')]
    pil = [(v, n) for v, n in pil if any(int(v.split('-')[0]) <= x['mnt'] <= int(v.split('-')[1]) for x in xs)]
    saring = f'''<div class="saring"><label class="isian">Urutkan<select id="urut"><option value="">Paling dikenal</option><option value="m">Paling tipis</option><option value="-m">Paling tebal</option><option value="t">Bahasa paling mudah</option><option value="n">Judul A sampai Z</option><option value="p">Nama penulis</option></select></label>
{'<fieldset class="pil" id="tebal"><legend>Lama baca</legend><label><input type="radio" name="tb" value="0-99999" checked><span>Semua</span></label>' + ''.join(f'<label><input type="radio" name="tb" value="{v}"><span>{n}</span></label>' for v, n in pil) + '</fieldset>' if len(pil) > 1 else ''}</div>''' if len(xs) > 12 else ''
    lain = ''.join(f'<a class="tb kecil" href="/buku/kategori/{KAT[a][0]}/">{KAT[a][1]}</a>' for a in KAT if a != k)
    isi = f'''<main id="isi"><div class="kepala-k" style="--k:{w}"><div class="lebar">{remah(jejak)}<h1>{nm}</h1><p>{ket}</p></div></div>
<div class="lebar">{saring}<p class="jml" id="jml" role="status">{len(xs)} buku</p><ul class="bk kisi" id="kisi">{li}</ul>
<section class="bagian"><header><h2>Rak lain</h2></header><div class="baris">{lain}</div></section></div></main>'''
    tiga = ', '.join(x['id'] for x in xs[:3])
    C.halaman(f'kategori/{jl}/', pas(f'{nm}: {len(xs)} Buku Gratis untuk Dibaca Online', f'{nm}: {len(xs)} Buku Gratis'), pas(f'{ket} {len(xs)} buku gratis, dibaca online sampai tamat.', f'{len(xs)} buku {nm.lower()} gratis, dibaca online sampai tamat: {tiga}.', maks=172), isi, jejak=jejak, skrip=('toko.js',),
              ld=[{'@type': 'CollectionPage', 'name': nm, 'url': f'{DASAR}/buku/kategori/{jl}/', 'mainEntity': {'@type': 'ItemList', 'numberOfItems': len(xs), 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'url': f'{DASAR}/buku/{x["k"]}/', 'name': x['id']} for i, x in enumerate(xs[:30])]}}])


def halaman_penulis():
    P = {}
    for x in TOKO + IDN:
        for n in x['pen']:
            if n != 'Anonim' and not n.startswith('Departemen'):
                P.setdefault(n, []).append(x)
    kunci = lambda n: slug_p(n.split()[-1] + ' ' + n) if n not in ('Omar Khayyam',) else slug_p(n)
    urut = sorted(P, key=kunci)
    huruf, blok = [], ''
    for n in urut:
        h = kunci(n)[0].upper()
        if h not in huruf:
            if huruf:
                blok += '</ul></section>'
            huruf.append(h)
            blok += f'<section class="bagian" id="{h}" style="margin-top:34px"><header><h2>{h}</h2></header><ul class="pn">'
        th, ng = NEG.get(n, ['', ''])
        ket = ', '.join(t for t in (ng, th) if t)
        blok += f'<li id="{slug_p(n)}"><b>{e(n, False)}</b>{f"<small>{ket}</small>" if ket else ""}<div>' + ', '.join(f'<a href="/buku/{x["k"]}/">{e(x["id"], False)}</a>' for x in P[n]) + '</div></li>'
    blok += '</ul></section>'
    jejak = [('Toko Buku', '/buku/'), ('Penulis', '/buku/penulis/')]
    isi = f'''<main id="isi"><div class="lebar">{remah(jejak)}<div class="pembuka"><h1>Daftar penulis</h1><p>{len(P)} penulis, diurutkan menurut nama belakang.</p></div>
<nav class="abjad" aria-label="Lompat ke huruf">{''.join(f'<a href="#{h}">{h}</a>' for h in huruf)}</nav>{blok}</div></main>'''
    C.halaman('penulis/', 'Daftar Penulis Buku Klasik dan Karyanya yang Bisa Dibaca Gratis', f'{len(P)} penulis dari berbagai negara beserta karyanya yang bisa dibaca gratis: Shakespeare, Jane Austen, Conan Doyle, Tolstoy, Tagore, Kartini, dan lainnya.', isi, aktif='/buku/penulis/', jejak=jejak, skrip=('toko.js',))


def halaman_rak():
    isi = f'''<main id="isi"><div class="lebar">{remah([('Toko Buku', '/buku/'), ('Rak saya', '')])}<div class="pembuka"><h1>Rak saya</h1><p>Buku yang sedang dibaca, disimpan, dan sudah tamat. Catatannya tersimpan di perangkat ini.</p></div>
<div id="rakku"><p class="tunggu">Membuka rak</p></div>
<section class="bagian" id="pindah" hidden><header><h2>Pindah ke perangkat lain</h2></header><div class="baris"><button type="button" class="tb" id="cadang">{ik('download')}Simpan catatan rak</button><label class="tb" style="cursor:pointer">{ik('upload')}Buka catatan rak<input type="file" id="pulih" accept=".json,application/json" hidden></label></div></section></div></main>'''
    C.halaman('rak/', 'Rak Buku Saya', 'Buku yang sedang kamu baca, yang disimpan untuk nanti, dan yang sudah tamat. Tersimpan di perangkatmu sendiri, tanpa akun dan tanpa daftar.', isi, aktif='/buku/rak/', skrip=('toko.js', 'rak.js'), peta=False)


def halaman_cari():
    isi = f'''<main id="isi"><div class="lebar">{remah([('Toko Buku', '/buku/'), ('Cari buku', '')])}<div class="pembuka" style="padding-bottom:10px"><h1 id="jd-cari">Semua buku</h1></div>
<fieldset class="pil tab" id="tempat"><legend class="sr">Tempat mencari</legend><label><input type="radio" name="tp" value="sini" checked><span>Di toko ini</span></label><label><input type="radio" name="tp" value="indonesia"><span>Wikisumber Indonesia</span></label><label><input type="radio" name="tp" value="dunia"><span>Perpustakaan sedunia</span></label></fieldset>
<p class="jml" id="jml" role="status"></p><div id="hasil"></div><div class="baris" style="margin-top:26px"><button type="button" class="tb" id="lagi" hidden>Tampilkan lebih banyak</button></div>
<noscript><p>Pencarian memerlukan JavaScript. Kamu tetap bisa memilih buku lewat <a href="/buku/#kategori">kategori</a>.</p></noscript></div></main>'''
    C.halaman('cari/', 'Cari Buku Gratis', 'Cari buku gratis menurut judul, penulis, atau topik. Mencari di toko ini, Wikisumber Indonesia, dan jutaan buku digital di Open Library.', isi, skrip=('toko.js', 'cari.js'), peta=False)


def halaman_dunia():
    isi = f'''<main id="isi"><div class="lebar">{remah([('Toko Buku', '/buku/'), ('Perpustakaan sedunia', '/buku/cari/?dunia=1'), ('Baca', '')])}<div class="pembuka" style="padding-bottom:12px"><h1 id="jd" style="font-size:1.75rem">Buku dari Internet Archive</h1><p id="ket" style="font-size:1.0625rem"></p></div>
<div class="dunia" id="dunia"></div></div></main>'''
    C.halaman('dunia/', 'Baca Buku dari Internet Archive', 'Pembaca untuk buku digital bebas hak cipta yang disimpan Internet Archive, perpustakaan digital nirlaba. Halaman aslinya ditampilkan seperti buku.', isi, skrip=('toko.js', 'dunia.js'), peta=False)


def halaman_baca():
    tb = lambda i, ikon, nama, extra='': f'<button type="button" id="{i}" aria-label="{nama}" title="{nama}"{extra}>{ik(ikon)}<span>{nama}</span></button>'
    isi = f'''<div class="bc" id="bc" data-mode="buku"><header class="bc-atas" translate="no"><a href="/buku/" id="bc-balik" aria-label="Kembali ke halaman buku">{ik('arrow-left')}</a><div class="bc-jdl"><b id="bc-buku">Membuka buku</b><span id="bc-bab"></span></div>
<div class="bc-alat">{tb('b-isi', 'list', 'Daftar isi', ' aria-expanded="false"')}{tb('b-huruf', 'a-large-small', 'Tampilan', ' aria-expanded="false"')}{tb('b-terjemah', 'languages', 'Terjemahkan', ' aria-pressed="false"')}{tb('b-suara', 'volume-2', 'Bacakan', ' aria-pressed="false"')}{tb('b-simpan', 'download', 'Simpan', ' aria-expanded="false"')}</div></header>
<div class="bc-maju" aria-hidden="true"><i id="bc-maju"></i></div>
<aside class="bc-panel" id="panel" hidden translate="no"></aside>
<main id="isi" class="bc-kertas" tabindex="-1"><div class="meja" id="meja"><div class="bk" id="bk"><i class="bk-papan"></i><i class="bk-tepi kr"></i><i class="bk-tepi kn"></i><i class="bk-lbr kr"></i><i class="bk-lbr kn"></i><div class="bk-isi" id="bk-isi"><article class="bacaan-b" id="teks"><p class="tunggu">Mengambil bab pertama</p></article></div>
<div class="bk-kk" translate="no" aria-hidden="true"><span class="kp kr" id="kp-kr"></span><span class="kp kn" id="kp-kn"></span><span class="hl kr" id="hl-kr"></span><span class="hl kn" id="hl-kn"></span></div><div class="bk-balik" id="bk-balik" aria-hidden="true" translate="no"></div></div>
<button type="button" class="bk-pn kr" id="p-mundur" aria-label="Halaman sebelumnya">{ik('chevron-left')}</button><button type="button" class="bk-pn kn" id="p-maju" aria-label="Halaman berikutnya">{ik('chevron-right')}</button></div>
<div class="bk-kaki" translate="no"><button type="button" id="k-mundur" aria-label="Halaman sebelumnya">{ik('chevron-left')}</button><output id="k-hal"></output><input type="range" id="k-geser" min="1" max="1" value="1" aria-label="Pindah halaman"><span id="k-sisa"></span><button type="button" id="k-maju" aria-label="Halaman berikutnya">{ik('chevron-right')}</button></div>
<nav class="bc-antar" id="antar" hidden translate="no" aria-label="Pindah bab"><button type="button" class="tb" id="b-mundur">{ik('arrow-left')}<span>Bab sebelumnya</span></button><button type="button" class="tb isi" id="b-maju"><span>Bab berikutnya</span>{ik('arrow-right')}</button></nav></main></div>'''
    ikn = '<svg hidden aria-hidden="true">' + ''.join(f'<g id="ik-{n}">{lucide(n)}</g>' for n in ('play', 'pause', 'skip-back', 'skip-forward', 'x', 'check', 'trash-2')) + '</svg>'
    C.halaman('baca/', 'Pembaca Buku', 'Pembaca buku Toko Buku Gratis: atur huruf, terjemahkan ke bahasa Indonesia, dengarkan, dan simpan untuk dibaca tanpa internet.', isi, skrip=('balik.js', 'baca.js'), css=('baca.css',), kerangka=False, peta=False, data=ikn)


def halaman_indonesia():
    kel = {}
    for x in IDN:
        kel.setdefault({'puisi': 'sastra', 'dapur': 'budaya'}.get(x['rak'], x['rak']), []).append(x)
    RK = {'sastra': ('Novel, cerita, dan sajak lama', 'Terbit antara 1875 dan 1949. Ejaan lamanya bisa diubah ke ejaan sekarang.'), 'terjemahan': ('Terjemahan ke bahasa Indonesia', 'Karya dunia yang sudah tersedia dalam bahasa Indonesia atau Melayu.'),
          'sejarah': ('Sejarah dan pahlawan', 'Terbitan pemerintah yang boleh dibaca bebas.'), 'budaya': ('Budaya dan dapur daerah', 'Cerita rakyat, permainan, tenun, adat, dan 1.600 resep.')}
    raks = ''.join(rak(RK[k][0], kel[k], ket=RK[k][1]) for k in RK if k in kel)
    jejak = [('Toko Buku', '/buku/'), ('Buku Indonesia', '/buku/indonesia/')]
    isi = f'''<main id="isi"><div class="lebar">{remah(jejak)}<div class="pembuka"><h1>Buku berbahasa Indonesia</h1><p>{len(IDN)} buku lama yang bebas hak cipta, {N_CERITA} cerita Nusantara, dan jalan resmi ke buku sekolah serta novel baru.</p></div>
{raks}
<section class="bagian"><header><h2>Cerita Nusantara</h2><p>Ditulis dan digambar sendiri oleh Urusanku.</p></header><ul class="tj">
<li><a href="/baca/cerita-rakyat/">{ik('mountain')}<b>Cerita rakyat</b><span>Malin Kundang, Sangkuriang, Danau Toba, dan legenda daerah lain.</span></a></li><li><a href="/baca/fabel/">{ik('squirrel')}<b>Fabel</b><span>Kancil, buaya, kura-kura, dan pelajaran kecil di akhirnya.</span></a></li>
<li><a href="/baca/dongeng-sebelum-tidur/">{ik('moon-star')}<b>Dongeng sebelum tidur</b><span>Cerita tenang untuk dibacakan malam hari.</span></a></li><li><a href="/baca/komik/">{ik('messages-square')}<b>Komik</b><span>Oyen, Bimo dan Naya, serta kancil versi komik.</span></a></li></ul></section>
<section class="bagian"><header><h2>Buku baru, dipinjam atau diunduh resmi</h2><p>Buku yang masih dilindungi hak cipta tidak bisa ditaruh di sini, tetapi bisa dibaca gratis di tempat resminya.</p></header><ul class="tj">
<li><a href="/buku/sekolah/">{ik('graduation-cap')}<b>Buku sekolah per kelas</b><span>Buku teks Kurikulum Merdeka dari Kemendikdasmen.</span></a></li><li><a href="/baca/gratis/">{ik('library-big')}<b>iPusnas dan perpustakaan digital</b><span>Pinjam novel, komik, dan buku baru dengan kartu perpustakaan gratis.</span></a></li></ul></section></div></main>'''
    C.halaman('indonesia/', 'Baca Buku Bahasa Indonesia Gratis: Sastra Lama sampai Resep', f'{len(IDN)} buku berbahasa Indonesia bebas hak cipta: Azab dan Sengsara, surat Kartini, puisi, resep lama, sejarah, dan cerita rakyat. Dibaca gratis sampai tamat.', isi, aktif='/buku/indonesia/', jejak=jejak, skrip=('toko.js',))


KATA_RAK = {'sastra': ' novel sastra lama roman indonesia melayu balai pustaka', 'puisi': ' puisi sajak indonesia angkatan 45 pujangga baru', 'terjemahan': ' bahasa indonesia terjemahan', 'dapur': ' resep masakan makanan kue jajanan dapur masak minuman nusantara', 'sejarah': ' sejarah pahlawan nasional indonesia biografi perjuangan', 'budaya': ' budaya daerah adat cerita rakyat tradisi indonesia'}


def katalog():
    b = [[x['k'], x['id'], x['j'] if x['sumber'] == 'se' else x['ws'], penulis(x), x['mnt'], ' '.join(x['kat']), tingkat(x)[0] if x['sumber'] == 'se' else 0, sampul(x['k']).split('=')[1], x['ring'] + KATA_RAK.get(x.get('rak'), '')] for x in sorted(D + IDN, key=lambda y: y['urut'])]
    C.tambah('katalog.json', json.dumps({'v': 1, 'kat': {k: [v[0], v[1]] for k, v in KAT.items()}, 'b': b}, ensure_ascii=False, separators=(',', ':')))
    # peta kecil untuk pembaca: jalur -> repo sumber
    for x in D + IDN:
        C.tulis(f'data/{x["k"]}.json', data_baca.data(x, x['sumber'] != 'se'))
    C.tambah('sumber.json', json.dumps({x['k']: ([x['r'], x['id'], penulis(x), '', 0] if x['sumber'] == 'se' else ['ws:' + x['ws'], x['id'], penulis(x), x['jenis'], 1 if x['lama'] else 0]) + [sampul(x['k']).split('=')[1]] for x in D + IDN}, ensure_ascii=False, separators=(',', ':')))


if __name__ == '__main__':
    katalog()
    beranda()
    for x in D:
        halaman_buku(x)
    for x in IDN:
        halaman_indo(x)
    for k in KAT:
        halaman_kategori(k)
    halaman_penulis(), halaman_rak(), halaman_cari(), halaman_dunia(), halaman_baca(), halaman_indonesia()
    if os.path.exists(os.path.join(SINI, 'sekolah.py')):
        import sekolah
        sekolah.halaman(C, remah, ik, e)
    C.selesai(tetap=('og.png', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png', 'og/', 'sampul/', 'gambar/', 'sw.js'))
