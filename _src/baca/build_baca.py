#!/usr/bin/env python3
"""Pembangun Ruang Baca (https://urusanku.id/baca/).
Pakai: python3 _src/baca/build_baca.py
Isi cerita ada di _src/baca/cerita/*.txt, halaman alat di _src/baca/halaman/*.html, gaya dan skrip di _src/baca/aset/."""
import glob
import hashlib
import html
import json
import os
import re
import shutil
import subprocess
import sys

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, SINI)
import kain  # noqa: E402

HUB = os.path.dirname(os.path.dirname(SINI))
KELUAR = os.path.join(HUB, 'baca')
DASAR = 'https://urusanku.id'
SAWERIA = 'https://saweria.co/raditsalju'
LUCIDE = os.environ.get('LUCIDE', '/home/claude/alat-libs/node_modules/lucide-static') + '/icons/'
_IK = os.path.join(SINI, 'ikon.json')
IKON = json.load(open(_IK, encoding='utf-8')) if os.path.exists(_IK) else {}
TANGGAL = '2026-12-27'
e = html.escape


def lucide(n):
    if n not in IKON:
        t = open(LUCIDE + n + '.svg', encoding='utf-8').read()
        IKON[n] = re.sub(r'\s+', ' ', re.sub(r'(?s)^.*?<svg[^>]*>|</svg>.*$', '', t)).strip().replace(' />', '/>')
    return IKON[n]


def ik(n, kls='ik'):
    return f'<svg class="{kls}" viewBox="0 0 24 24" aria-hidden="true">{lucide(n)}</svg>'


def tulis(p, isi):
    p = os.path.join(KELUAR, p)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    mode = {'mode': 'wb'} if isinstance(isi, bytes) else {'mode': 'w', 'encoding': 'utf-8'}
    with open(p, **mode) as f:
        f.write(isi)


# ---------- cerita ----------
def baca_cerita():
    o = {}
    for f in sorted(glob.glob(os.path.join(SINI, 'cerita', '*.txt'))):
        s = os.path.basename(f)[:-4]
        kepala_, badan_ = open(f, encoding='utf-8').read().split('\n---\n', 1)
        c = {'slug': s, 'tokoh': [], 'kata': [], 'tanya': []}
        for b in kepala_.split('\n'):
            m = re.match(r'@(\w+) (.+)$', b.strip())
            if not m:
                continue
            k, v = m.groups()
            if k == 'tokoh':
                c[k].append([x.strip() for x in v.split(':', 1)])
            elif k == 'kata':
                c[k].append([x.strip() for x in v.split('=', 1)])
            elif k == 'tanya':
                c[k].append([x.strip() for x in v.split('|', 1)])
            else:
                c[k] = v.strip()
        bag = re.split(r'\n--- (en|jw|su) (.+)\n', '\n' + badan_)
        par = lambda t: [re.sub(r'\s+', ' ', p).strip() for p in t.strip().split('\n\n') if p.strip()]
        c['par'] = par(bag[0])
        c['bhs'] = {bag[i]: {'judul': bag[i + 1].strip(), 'par': par(bag[i + 2])} for i in range(1, len(bag), 3)}
        c['nkata'] = sum(len(p.split()) for p in c['par'])
        c['menit'] = max(1, round(c['nkata'] / 130))
        c['usia'] = int(c['usia'])
        c['mirip'] = [x.strip() for x in c.get('mirip', '').split(',') if x.strip()]
        o[s] = c
    return o


C = baca_cerita()
PULAU = {'Sumatera': ['Aceh', 'Sumatera Utara', 'Sumatera Barat', 'Jambi', 'Sumatera Selatan'], 'Jawa': ['Jawa Barat', 'Jawa Tengah', 'Daerah Istimewa Yogyakarta', 'Jawa Timur'],
         'Kalimantan': ['Kalimantan Barat', 'Kalimantan Timur', 'Kalimantan Selatan'], 'Bali dan Nusa Tenggara': ['Bali', 'Nusa Tenggara Barat', 'Nusa Tenggara Timur'], 'Sulawesi': ['Sulawesi Selatan'], 'Papua': ['Papua']}
P2P = {a: p for p, xs in PULAU.items() for a in xs}
for c in C.values():
    c['pulau'] = P2P.get(c['asal'], '')
    j, asal = c['jenis'], c['asal']
    c['rakyat'] = bool(c['pulau']) and j in ('legenda', 'dongeng', 'cerita lucu', 'fabel')
    # keterangan pendek di sampul
    c['kecil'] = ({'Daerah Istimewa Yogyakarta': 'Yogyakarta'}.get(asal, asal) if c['pulau'] else {'fabel': 'Fabel', 'cerita lucu': 'Cerita lucu', 'dongeng dunia': 'Dongeng dunia', 'kisah nabi': 'Kisah nabi', 'kisah Alkitab': 'Kisah Alkitab',
                  'dongeng sebelum tidur': 'Sebelum tidur', 'cerita pendek': 'Cerita pendek', 'cerita anak': 'Cerita anak', 'dongeng': 'Dongeng'}[j])
    dari = re.sub(r' \(.+\)$', '', asal)
    nama_asal = {'Nusantara': 'Nusantara', 'Yunani Kuno': 'Yunani Kuno, dari kumpulan Aesop', 'India Kuno': 'India Kuno, dari kumpulan Pancatantra', 'Jerman': 'Jerman, dari kumpulan Grimm Bersaudara',
                 'Denmark': 'Denmark, karya Hans Christian Andersen', 'Prancis': 'Prancis, versi Charles Perrault'}.get(dari, dari)
    if asal == 'Cerita asli Ruang Baca':
        c['kalimat_asal'] = {'dongeng sebelum tidur': 'Dongeng sebelum tidur', 'cerita anak': 'Cerita anak', 'cerita pendek': 'Cerita pendek'}[j] + ' asli Ruang Baca.'
    elif j == 'kisah nabi':
        c['kalimat_asal'] = "Kisah nabi yang diceritakan dalam Al-Qur'an."
    elif j == 'kisah Alkitab':
        c['kalimat_asal'] = 'Kisah dari ' + asal + '.'
    else:
        c['kalimat_asal'] = {'legenda': 'Legenda', 'dongeng': 'Dongeng', 'fabel': 'Fabel', 'cerita lucu': 'Cerita lucu', 'dongeng dunia': 'Dongeng'}[j] + (' dari ' if dari != 'Nusantara' else ' ') + nama_asal + '.'
    for m in c['mirip']:
        assert m in C, (c['slug'], m)

URUT = ('malin-kundang kancil-dan-buaya sangkuriang bulan-yang-mengantuk timun-mas danau-toba cinderella roro-jonggrang kelinci-dan-kura-kura putri-junjung-buih bawang-merah-bawang-putih kisah-nabi-nuh '
        'lutung-kasarung gagak-yang-haus rapunzel selat-bali keong-mas singa-dan-tikus hari-pertama-dika putri-mandalika kancil-mencuri-timun batu-menangis penjaga-mercusuar-dan-bulan jaka-tarub itik-buruk-rupa '
        'si-kabayan semut-dan-belalang suri-ikun hansel-dan-gretel kisah-nabi-yunus rawa-pening gajah-dan-semut putri-tandampalik daud-dan-goliat selimut-awan pesut-mahakam tiga-babi-kecil ande-ande-lumut').split()
URUT += [s for s in C if s not in URUT]
assert len(URUT) == len(set(URUT)) == len(C), set(C) ^ set(URUT)
DAFTAR = [C[s] for s in URUT]

BHS = {'en': ('en', 'Bahasa Inggris', 'bahasa-inggris'), 'jw': ('jv', 'Bahasa Jawa', 'basa-jawa'), 'su': ('su', 'Bahasa Sunda', 'basa-sunda')}

# ---------- kumpulan ----------
TIDUR = ('bulan-yang-mengantuk selimut-awan penjaga-mercusuar-dan-bulan putri-dan-kacang-polong itik-buruk-rupa semut-dan-merpati singa-dan-tikus telaga-warna keong-mas cinderella gagak-yang-haus semut-dan-kepompong '
         'abu-nawas-memindahkan-istana si-kabayan monyet-dan-kura-kura kancil-dan-siput').split()
KUMPULAN = {
    'cerita-rakyat': {'judul': 'Kumpulan Cerita Rakyat Nusantara Lengkap dengan Pesan Moral', 'h1': 'Cerita rakyat dari berbagai daerah',
                      'desk': '{n} cerita rakyat dari Aceh sampai Papua: legenda, dongeng, dan asal-usul tempat, lengkap dengan pesan moral, unsur intrinsik, dan soal untuk tugas sekolah.',
                      'isi': 'Pilih daerahnya, lalu baca atau dengarkan. Tiap cerita dilengkapi tokoh, latar, alur, amanat, arti kata sulit, dan lima pertanyaan beserta jawabannya, jadi bisa langsung dipakai untuk tugas Bahasa Indonesia.',
                      'kel': [(p, [c for c in DAFTAR if c['rakyat'] and c['pulau'] == p]) for p in PULAU], 'ikon': 'map-pinned', 'nama': 'Cerita rakyat Nusantara'},
    'fabel': {'judul': 'Kumpulan Cerita Fabel Pendek dan Pesan Moralnya', 'h1': 'Fabel, cerita binatang yang pandai bicara',
              'desk': '{n} cerita fabel pendek seperti Kancil dan Buaya, Kelinci dan Kura-Kura, serta Semut dan Belalang, lengkap dengan pesan moral dan versi bahasa Jawa atau Inggris.',
              'isi': 'Fabel memakai binatang untuk menunjukkan sifat manusia. Ceritanya pendek, rata-rata dua menit, sehingga cocok untuk anak yang baru belajar membaca.',
              'kel': [('Si Kancil dan fabel Nusantara', [c for c in DAFTAR if c['jenis'] == 'fabel' and (c['asal'] == 'Nusantara' or c['pulau'])]), ('Fabel dari Aesop dan Pancatantra', [c for c in DAFTAR if c['jenis'] == 'fabel' and '(' in c['asal']])], 'ikon': 'rabbit', 'nama': 'Fabel'},
    'dongeng-sebelum-tidur': {'judul': 'Dongeng Sebelum Tidur: Pendek, Panjang, Lucu, dan untuk Pacar', 'h1': 'Dongeng sebelum tidur',
                              'desk': '{n} dongeng sebelum tidur yang menenangkan, dari yang pendek untuk balita sampai yang panjang untuk pasangan. Bisa dibacakan otomatis dengan suara pelan.',
                              'isi': 'Ceritanya sengaja melambat menjelang akhir. Kalau matamu sudah berat, ketuk Dengarkan dan pilih kecepatan pelan. Layarnya boleh digelapkan lewat tombol Tampilan.',
                              'kel': [('Pendek, di bawah dua setengah menit', [C[s] for s in TIDUR if C[s]['nkata'] <= 300 and C[s]['jenis'] not in ('cerita lucu',)]), ('Agak panjang', [C[s] for s in TIDUR if C[s]['nkata'] > 300 and C[s]['usia'] < 13 and C[s]['jenis'] != 'cerita lucu']),
                                      ('Yang lucu', [C[s] for s in ('si-kabayan', 'abu-nawas-memindahkan-istana', 'abu-nawas-dan-telur-raja', 'kancil-dan-siput')]), ('Untuk pacar atau pasangan yang sulit tidur', [C['penjaga-mercusuar-dan-bulan'], C['selimut-awan'], C['bulan-yang-mengantuk']])], 'ikon': 'moon-star', 'nama': 'Dongeng sebelum tidur'},
    'dongeng-dunia': {'judul': 'Dongeng Anak dari Seluruh Dunia dan Pesan Moralnya', 'h1': 'Dongeng dari seluruh dunia',
                      'desk': '{n} dongeng klasik seperti Cinderella, Putri Salju, Rapunzel, dan Hansel dan Gretel, diceritakan ulang dalam Bahasa Indonesia yang enak dibacakan.',
                      'isi': 'Cerita lama dari Jerman, Denmark, Prancis, Inggris, dan Baghdad, ditulis ulang dari versi aslinya supaya ringkas dan ramah untuk anak.',
                      'kel': [('Dongeng Eropa', [c for c in DAFTAR if c['jenis'] == 'dongeng dunia']), ('Abu Nawas', [c for c in DAFTAR if c['asal'] == 'Baghdad'])], 'ikon': 'castle', 'nama': 'Dongeng dunia'},
    'cerita-pendek': {'judul': 'Cerita Pendek Anak tentang Sekolah, Liburan, dan Persahabatan', 'h1': 'Cerita pendek untuk anak sekolah',
                      'desk': '{n} cerita pendek anak tentang hari pertama sekolah, liburan di rumah, dan persahabatan, sebagian dengan versi Bahasa Inggris dan artinya.',
                      'isi': 'Cerita asli Ruang Baca, dekat dengan keseharian anak Indonesia. Boleh dicetak dan dipakai di kelas.',
                      'kel': [('Semua cerita pendek', [c for c in DAFTAR if c['jenis'] in ('cerita pendek', 'cerita anak')])], 'ikon': 'backpack', 'nama': 'Cerita pendek anak'},
    'cerita-bahasa-inggris': {'judul': 'Cerita Pendek Bahasa Inggris dan Artinya untuk Pemula', 'h1': 'Cerita Bahasa Inggris dan artinya',
                              'desk': '{n} cerita pendek Bahasa Inggris dan artinya per paragraf: narrative text, fabel, dan cerita sekolah, lengkap dengan pembaca suara untuk latihan listening.',
                              'isi': 'Kalimatnya sederhana, memakai simple past tense seperti yang dipelajari di SMP dan SMA. Tampilkan artinya di bawah setiap paragraf, atau dengarkan dulu tanpa melihat terjemahannya.',
                              'kel': [('Narrative text: legenda dan fabel', [c for c in DAFTAR if 'en' in c['bhs'] and c['jenis'] != 'cerita pendek']), ('Tentang sekolah dan liburan', [c for c in DAFTAR if 'en' in c['bhs'] and c['jenis'] == 'cerita pendek'])], 'jangkar': '#bahasa-inggris', 'ikon': 'languages', 'nama': 'Bahasa Inggris dan artinya', 'versi': 'en'},
    'cerita-bahasa-jawa': {'judul': 'Cerita Rakyat Bahasa Jawa Singkat 2 Paragraf', 'h1': 'Cerita rakyat bahasa Jawa, dua paragraf',
                           'desk': '{n} cerita rakyat dan fabel bahasa Jawa ngoko singkat, masing-masing dua paragraf: Malin Kundang, Timun Mas, Roro Jonggrang, Rawa Pening, dan Kancil. Tinggal salin.',
                           'isi': 'Ditulis dalam basa Jawa ngoko, pas untuk tugas sekolah. Ketuk Salin untuk mengambil teksnya, atau buka cerita lengkapnya dalam Bahasa Indonesia.',
                           'kel': [], 'teks': 'jw', 'ikon': 'scroll-text', 'nama': 'Bahasa Jawa, dua paragraf'},
    'dongeng-sunda': {'judul': 'Dongeng Sunda Pendek: Sangkuriang, Lutung Kasarung, Kabayan', 'h1': 'Dongeng Sunda pendek',
                      'desk': '{n} dongeng Sunda pendek dalam basa Sunda: Sangkuriang, Lutung Kasarung, Si Kabayan, dan Sakadang Monyet jeung Sakadang Kuya. Bisa disalin untuk tugas sekolah.',
                      'isi': 'Setiap dongeng ditulis dua paragraf dalam basa Sunda, dengan tautan ke cerita lengkapnya dalam Bahasa Indonesia.',
                      'kel': [], 'teks': 'su', 'ikon': 'mountain', 'nama': 'Dongeng Sunda'},
    'cerita-islami': {'judul': 'Cerita Anak Islami tentang Akhlak dan Kisah Nabi', 'h1': 'Cerita anak islami',
                      'desk': '{n} cerita anak islami pendek: kisah Nabi Nuh, Yunus, Musa, dan Sulaiman, serta cerita tentang jujur, amanah, dan sedekah.',
                      'isi': "Kisah para nabi ditulis ringkas mengikuti ayat Al-Qur'an yang disebutkan di setiap halaman. Untuk teks Al-Qur'an dan terjemahannya, bukalah situs resmi Kementerian Agama.",
                      'kel': [('Kisah nabi', [c for c in DAFTAR if c['jenis'] == 'kisah nabi']), ('Cerita tentang akhlak', [c for c in DAFTAR if c.get('sub') == 'islami' and c['jenis'] != 'kisah nabi'])], 'ikon': 'moon', 'nama': 'Cerita islami'},
    'cerita-sekolah-minggu': {'judul': 'Cerita Sekolah Minggu Singkat untuk Anak', 'h1': 'Cerita sekolah minggu',
                              'desk': '{n} cerita sekolah minggu yang singkat dan menarik: Daud dan Goliat, Domba yang Hilang, dan Orang Samaria yang Baik Hati, dengan pertanyaan untuk diskusi.',
                              'isi': 'Setiap cerita mencantumkan bagian Alkitab yang diceritakan. Mode bercerita menampilkan satu paragraf per layar, enak dipakai di depan kelas dengan proyektor.',
                              'kel': [('Semua cerita', [c for c in DAFTAR if c.get('sub') == 'sekolah minggu'])], 'ikon': 'church', 'nama': 'Cerita sekolah minggu'},
}
KOMIK = json.loads(subprocess.run(['node', os.path.join(SINI, 'komik', 'susun.cjs')], capture_output=True, text=True, check=True).stdout)
ALAT = [
    ('pembaca', 'Pembaca buku', 'Buka EPUB, PDF, Word, TXT, dan komik dari perangkatmu. Ada penanda, stabilo, catatan, dan suara.', 'book-open'),
    ('tes-kecepatan', 'Tes kecepatan membaca', 'Baca satu teks, jawab soalnya, lalu ketahui berapa kata per menit yang kamu pahami.', 'gauge'),
    ('baca-cepat', 'Latihan baca cepat', 'Kata berkedip, penunjuk baris, dan tabel Schulte untuk melatih mata.', 'zap'),
    ('jurnal', 'Jurnal membaca', 'Catat bacaan harian, lihat runtutannya, lalu cetak sebagai jurnal literasi sekolah.', 'notebook-pen'),
    ('khatam', 'Target khatam dan bagi juz', "Hitung halaman per hari untuk khatam Al-Qur'an atau menamatkan buku, dan bagi juz untuk khataman bersama.", 'calendar-check'),
    ('buat-komik', 'Buat komik sendiri', 'Pilih tokoh, ekspresi, latar, dan balon kata, lalu unduh sebagai gambar atau PDF.', 'pen-tool'),
    ('flipbook', 'PDF jadi flipbook', 'Ubah PDF atau foto menjadi buku yang halamannya bisa dibalik, lalu unduh satu berkas HTML.', 'book-copy'),
    ('gratis', 'Tempat baca buku gratis', 'Daftar perpustakaan digital resmi untuk buku sekolah, novel, komik anak, dan jurnal.', 'library-big'),
]


def ada(p):
    return os.path.exists(os.path.join(SINI, 'halaman', p + '.html'))


# ---------- kerangka halaman ----------
def sidik(*p):
    h = hashlib.sha1()
    for x in p:
        h.update(open(x, 'rb').read() if os.path.exists(x) else x.encode())
    return h.hexdigest()[:10]


ASET = os.path.join(SINI, 'aset')
CSS = open(os.path.join(ASET, 'baca.css'), encoding='utf-8').read().rstrip() + '\n\n/* motif kain untuk sampul */\n' + kain.css() + '\n'
V = {f: sidik(os.path.join(ASET, f)) for f in os.listdir(ASET) if f.endswith(('.js', '.css'))}
V['komik-naskah.json'] = hashlib.sha1(json.dumps(KOMIK['naskah']).encode()).hexdigest()[:10]
V['baca.css'] = hashlib.sha1(CSS.encode()).hexdigest()[:10]


def aset(f):
    return f'/baca/aset/{f}?v={V[f]}'


STAT = "<script>(function () { try { if (location.hostname === 'urusanku.id' && !window.__rStatMuat) { window.__rStatMuat = 1; var s = document.createElement('script'); s.src = '/alatku/assets/stat.js?v=1'; s.async = true; document.head.appendChild(s); } } catch (e) { /* abaikan */ } })();</script>"
AWAL = "<script>(function () { try { var t = JSON.parse(localStorage.getItem('baca-tampilan') || '{}'), r = document.documentElement; if (t.uk) r.style.setProperty('--uk', t.uk / 16 + 'rem'); if (t.jb) r.style.setProperty('--jb', t.jb); if (t.huruf && t.huruf !== 'literata') r.setAttribute('data-huruf', t.huruf); if (t.tema && t.tema !== 'auto') r.setAttribute('data-tema', t.tema); } catch (e) { /* abaikan */ } })();</script>"
SW = "<script>if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', function () { navigator.serviceWorker.register('/baca/sw.js', { scope: '/baca/' }).catch(function () { /* abaikan */ }); });</script>"
MENU = [('/baca/cerita/', 'Cerita'), ('/baca/komik/', 'Komik'), ('/baca/pembaca/', 'Pembaca buku'), ('/baca/#alat', 'Alat baca'), ('/baca/gratis/', 'Buku gratis')]


def ikon_skrip(nama):
    """Ikon yang dipakai skrip, disimpan sekali per halaman sebagai <template>-seperti simpul tersembunyi."""
    return '<svg hidden aria-hidden="true">' + ''.join(f'<g id="ikon-{k}">{lucide(v)}</g>' for k, v in nama.items()) + '</svg>'


def halaman(p, judul, desk, isi, *, aktif='', ld=None, attr='', skrip=(), css=(), og='/baca/og.png', atas_=True, kaki_=True, ikon=None, remah=None):
    """p = jalur di bawah /baca/ (berakhir garis miring, atau kosong)."""
    url = f'{DASAR}/baca/{p}'
    assert len(judul) <= 68, (p, len(judul), judul)
    assert 70 <= len(desk) <= 175, (p, len(desk), desk)
    lds = list(ld or [])
    if remah:
        lds.append({'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': DASAR + u} for i, (n, u) in enumerate(remah)]})
    skrip_ld = f'<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@graph": lds}, ensure_ascii=False, separators=(",", ":"))}</script>\n' if lds else ''
    menu = ''.join(f'<li><a href="{u}"{" aria-current=page" if u == aktif else ""}>{n}</a></li>' for u, n in MENU)
    kepala_ = f'''<header class="atas"><div class="lebar">
  <a class="merek" href="/baca/"><img src="/baca/favicon.svg?v={V_IKON}" alt="" width="34" height="34">Ruang Baca</a>
  <nav aria-label="Menu Ruang Baca"><ul>{menu}<li><a href="/">Urusanku</a></li></ul></nav>
</div></header>''' if atas_ else ''
    kaki = f'''<footer class="kaki"><div class="lebar">
  <p class="pembuat">Created by Rahmat Ridhatullah</p>
  <p>Ruang Baca adalah bagian dari <a href="/">Urusanku</a>, kumpulan alat online gratis. Situs ini hidup dari dukungan pembacanya. Kalau ceritanya terpakai, kamu bisa <a href="{SAWERIA}" rel="noopener" data-stat="saweria">mentraktir kopi lewat Saweria</a>.</p>
  <p>Buku yang kamu buka, catatan, dan riwayat baca tersimpan di perangkatmu sendiri dan tidak diunggah. Kunjungan dihitung tanpa cookie. <a href="/baca/gratis/#hak-cipta">Tentang cerita dan hak cipta</a></p>
</div></footer>''' if kaki_ else ''
    dok = f'''<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(judul, quote=False)}</title>
<meta name="description" content="{e(desk)}">
<link rel="canonical" href="{url}">
<meta name="author" content="Rahmat Ridhatullah">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#182040" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/baca/favicon.svg?v={V_IKON}" type="image/svg+xml">
<link rel="apple-touch-icon" href="/baca/ikon-180.png?v={V_IKON}">
<link rel="manifest" href="/baca/manifest.webmanifest">
<link rel="preload" href="/baca/aset/literata-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/baca/aset/figtree-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{aset('baca.css')}">
{''.join(f'<link rel="stylesheet" href="{aset(x)}">' for x in css)}{AWAL}
<meta property="og:type" content="{'article' if re.match(r'(cerita|komik)/.', p) else 'website'}">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Ruang Baca">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(judul)}">
<meta property="og:description" content="{e(desk)}">
<meta property="og:image" content="{DASAR}{og}">
<meta name="twitter:card" content="summary_large_image">
{skrip_ld}</head>
<body{attr}>
<a class="lompat" href="#isi">Langsung ke isi</a>
{kepala_}
{isi}
{kaki}
{ikon_skrip(ikon) if ikon else ''}
{''.join(f'<script src="{aset(x)}" defer></script>' for x in skrip)}
{SW}
{STAT}
</body>
</html>
'''
    tulis(p + 'index.html', re.sub(r'\n{2,}', '\n', dok))
    PETA.append((url, TANGGAL))


PETA = []
V_IKON = sidik(os.path.join(SINI, 'favicon.svg'))


def sampul(c, tag='a', jangkar=''):
    isi = f'<span class="label"><b>{e(c["judul"])}</b><small>{e(c["kecil"])}</small></span>'
    if tag == 'a':
        return f'<a class="sampul k-{c["kain"]}" href="/baca/cerita/{c["slug"]}/{jangkar}">{isi}</a>'
    return f'<div class="sampul k-{c["kain"]}" aria-hidden="true">{isi}</div>'


def satu(t):
    """Kalimat pertama."""
    return t.split('. ')[0].rstrip('.') + '.'


def lama(c):
    return f'{c["menit"]} menit'


def jajar(daftar, jangkar='', ket=True):
    o = []
    for c in daftar:
        t = f'<p class="ket">{e(c["ringkas"])}</p>' if ket else ''
        o.append(f'<li>{sampul(c, jangkar=jangkar)}{t}</li>')
    return '<ul class="jajar">' + ''.join(o) + '</ul>'


def remah_html(r):
    return '<nav class="remah" aria-label="Jejak halaman">' + ' / '.join(f'<a href="{u}">{n}</a>' for n, u in r[:-1]) + f' / {r[-1][0]}</nav>'


# ---------- halaman cerita ----------
def judul_seo(c):
    n, j = c['judul'], c['jenis']
    if j in ('legenda', 'dongeng') and c['pulau']:
        asal = c['asal'].replace('Daerah Istimewa ', '')
        pil = [f'Cerita {n}: Legenda {asal}, Pesan Moral, dan Unsur Intrinsik' if j == 'legenda' else f'Cerita {n}: Dongeng {asal}, Pesan Moral, dan Unsur Intrinsik',
               f'{n}: Cerita Rakyat {asal}, Pesan Moral, dan Soal', f'{n}: Cerita Rakyat {asal} dan Pesan Moral', f'{n}: Cerita Rakyat {asal}']
    elif 'en' in c['bhs'] and j == 'cerita pendek':
        pil = [f'{n}: Cerita Pendek Bahasa Inggris dan Artinya', f'{n}: Cerpen Inggris dan Artinya']
    elif j == 'fabel':
        pil = [f'Cerita Fabel {n}: Pesan Moral, Unsur Intrinsik, dan Soal', f'Cerita Fabel {n} dan Pesan Moralnya', f'Fabel {n} dan Pesan Moral']
    elif j == 'dongeng':
        pil = [f'Cerita {n}: Dongeng Nusantara, Pesan Moral, dan Soal', f'Dongeng {n} dan Pesan Moralnya']
    elif j == 'cerita lucu':
        pil = [f'{n}: Cerita Lucu dan Pesan Moralnya', f'Cerita Lucu {n}']
    elif j == 'dongeng dunia':
        pil = [f'Dongeng {n}: Cerita Lengkap, Pesan Moral, dan Soal', f'Dongeng {n} dan Pesan Moralnya']
    elif j == 'kisah nabi':
        pil = [f'{n if n.startswith("Kisah") else "Kisah " + n}: Cerita Nabi untuk Anak', f'{n}: Kisah untuk Anak']
    elif j == 'kisah Alkitab':
        pil = [f'{n}: Cerita Sekolah Minggu untuk Anak', f'{n}: Cerita Sekolah Minggu']
    elif j == 'dongeng sebelum tidur':
        pil = [f'{n}: Dongeng Sebelum Tidur untuk Pacar' if c['usia'] >= 13 else f'{n}: Dongeng Sebelum Tidur untuk Anak']
    elif j == 'cerita anak':
        pil = [f'{n}: Cerita Anak Islami tentang {c["tema"].split(" dan ")[0]}', f'{n}: Cerita Anak Islami']
    else:
        pil = [f'{n}: Cerita Pendek Anak dan Pesan Moralnya', f'{n}: Cerita Pendek Anak']
    return next(x for x in pil if len(x) <= 66)


def desk_seo(c):
    d = c['ringkas'].rstrip('.') + '. '
    tamb = [b for b in ('Lengkap dengan pesan moral, unsur intrinsik, dan 5 soal beserta jawaban.', 'Ada pesan moral, unsur intrinsik, dan soal.', 'Ada pesan moral dan soal.')]
    if 'jw' in c['bhs'] or 'su' in c['bhs']:
        nm = 'Jawa' if 'jw' in c['bhs'] else 'Sunda'
        tamb = [f'Ada versi bahasa {nm} singkat, pesan moral, dan soal.', f'Ada versi bahasa {nm} dan soal.'] + tamb
    if c['jenis'] in ('dongeng sebelum tidur',):
        tamb = ['Bisa dibacakan otomatis dengan suara pelan sebelum tidur.', 'Bisa dibacakan dengan suara.']
    for t in tamb:
        if 70 <= len(d + t) <= 165:
            return d + t
    return d.strip()


def induk(c):
    j = c['jenis']
    if c['rakyat']:
        k = 'cerita-rakyat'
    else:
        k = {'fabel': 'fabel', 'dongeng dunia': 'dongeng-dunia', 'cerita lucu': 'dongeng-dunia', 'kisah nabi': 'cerita-islami', 'kisah Alkitab': 'cerita-sekolah-minggu', 'dongeng sebelum tidur': 'dongeng-sebelum-tidur',
             'cerita anak': 'cerita-pendek', 'cerita pendek': 'cerita-pendek', 'dongeng': 'cerita-rakyat'}[j]
    return KUMPULAN[k]['nama'], f'/baca/{k}/'


def halaman_cerita(c):
    s = c['slug']
    ps = lambda xs: ''.join(f'<p>{e(x, quote=False)}</p>' for x in xs)
    ada_bhs = [b for b in ('en', 'jw', 'su') if b in c['bhs']]
    lompat = ''
    if ada_bhs:
        lompat = '<p class="lompatan jgn-cetak">Baca juga dalam ' + ' atau '.join(f'<a href="#{BHS[b][2]}">{BHS[b][1]}</a>' for b in ada_bhs) + '.</p>'
    kisah = c['jenis'] in ('kisah nabi', 'kisah Alkitab')
    unsur = ''.join(f'<tr><th scope="row">{k}</th><td>{v}</td></tr>' for k, v in [
        ('Tema', e(c['tema'])), ('Tokoh dan watak', '<ul class="sifat">' + ''.join(f'<li><b>{e(a)}</b>: {e(b)}</li>' for a, b in c['tokoh']) + '</ul>'),
        ('Latar', e(c['latar'])), ('Alur', e(c['alur'])), ('Sudut pandang', 'Orang ketiga'), ('Amanat', e(c['amanat']))])
    bhs_html = ''
    for b in ada_bhs:
        kode, nama, jangkar = BHS[b]
        v = c['bhs'][b]
        h2 = {'en': f'{v["judul"]}, versi Bahasa Inggris', 'jw': f'{v["judul"]}, bahasa Jawa singkat', 'su': f'{v["judul"]}, bahasa Sunda singkat'}[b]
        tb = f'<button type="button" class="tb kecil" data-dengar="teks-{b}">{ik("volume-2")}Dengarkan</button>' + ('<button type="button" class="tb kecil" id="tb-arti" aria-pressed="false">Tampilkan artinya</button>' if b == 'en' else '') + f'<button type="button" class="tb kecil" data-salin="teks-{b}">{ik("copy")}Salin</button>'
        ket = {'en': 'Ketuk "Tampilkan artinya" untuk melihat terjemahan di bawah setiap paragraf.', 'jw': 'Dua paragraf dalam basa Jawa ngoko.', 'su': 'Dua paragraf dalam basa Sunda.'}[b]
        bhs_html += f'<section class="lj" id="{jangkar}"><h2>{e(h2)}</h2><p class="bantu{' jgn-cetak' if b == 'en' else ''}">{ket}</p><div class="baris jgn-cetak">{tb}</div><div class="teks" id="teks-{b}" lang="{kode}" data-judul="{e(v["judul"])}">{ps(v["par"])}</div></section>'
    rujuk = f'<section class="lj"><h2>Sumber kisah</h2><div class="catat"><p>{e(c["rujukan"])}. Kisah ini ditulis ringkas untuk anak. Bacalah sumbernya, dan bila ada yang kurang tepat, kabari lewat kolom masukan di bawah.</p></div></section>' if c.get('rujukan') else ''
    r = [('Ruang Baca', '/baca/'), induk(c), (c['judul'], f'/baca/cerita/{s}/')]
    kn = kain.NAMA[c['kain']]
    cat_kain = f'<p class="bantu">Pola pada sampulnya diambil dari motif {kn}.</p>' if kn else ''
    asli = c['asal'] == 'Cerita asli Ruang Baca'
    samping = ''.join(f'<li><a href="#{a}">{b}</a></li>' for a, b in [('teks', 'Cerita'), ('pesan-moral', 'Pesan moral'), ('unsur-intrinsik', 'Unsur intrinsik'), ('arti-kata', 'Arti kata'), ('soal', 'Pertanyaan dan jawaban')] + [(BHS[b][2], BHS[b][1]) for b in ada_bhs] + [('tahukah-kamu', 'Tahukah kamu?')])
    izin = ('Cerita asli Ruang Baca.' if asli else 'Diceritakan ulang untuk Ruang Baca.' + (' Di tempat lain jalan ceritanya bisa sedikit berbeda.' if not kisah else '')) + ' Boleh dibacakan, dicetak, dan dipakai untuk belajar di rumah atau di kelas.'
    isi = f'''<main id="isi" class="k-{c['kain']}"><div class="lebar">
{remah_html(r)}
<header class="jdl">{sampul(c, 'div')}<div><h1>{e(c['judul'])}</h1><p>{e(c['kalimat_asal'])} {'Untuk remaja dan dewasa' if c['usia'] >= 13 else f'Untuk usia {c["usia"]} tahun ke atas'}, sekitar {lama(c)} dibacakan.</p></div><p class="rg">{e(c['ringkas'])}</p></header>
<div class="alat jgn-cetak"><button type="button" class="tb kecil isi tx" data-dengar="teks">{ik('volume-2')}Dengarkan</button><button type="button" class="tb kecil tx" id="tb-panggung">{ik('presentation')}<span class="pj">Mode bercerita</span><span class="pd">Bercerita</span></button><button type="button" class="tb kecil" id="tb-tampilan" aria-expanded="false" aria-controls="panel-tampilan">{ik('a-large-small')}<span class="nm">Tampilan</span></button><button type="button" class="tb kecil" id="tb-cetak">{ik('printer')}<span class="nm">Cetak</span></button><button type="button" class="tb kecil" id="tb-bagikan">{ik('share-2')}<span class="nm">Bagikan</span></button><div class="panel" id="panel-tampilan" hidden></div></div>
<div class="crt"><div>
{lompat}
<article class="teks utama" id="teks" lang="id">{ps(c['par'])}</article>
<span id="akhir"></span>
<section class="lj" id="pesan-moral"><h2>Pesan moral</h2><p class="pesan">{e(c['amanat'], quote=False)}</p></section>
<section class="lj" id="unsur-intrinsik"><h2>Unsur intrinsik {e(c['judul'])}</h2><div class="gulir"><table class="tb1">{unsur}</table></div></section>
<section class="lj" id="arti-kata"><h2>Arti kata</h2><dl class="istilah">{''.join(f'<div><dt>{e(a)}</dt><dd>{e(b)}</dd></div>' for a, b in c['kata'])}</dl></section>
<section class="lj" id="soal"><h2>Pertanyaan<span class="jgn-cetak"> dan jawaban</span></h2><ol class="soal">{''.join(f'<li><details><summary>{e(a, quote=False)}</summary><p>{e(b, quote=False)}</p></details></li>' for a, b in c['tanya'])}</ol><p class="jgn-cetak" style="margin-top:14px"><label class="baris" style="gap:10px"><input type="checkbox" id="cetak-kunci" checked> Ikut cetak jawabannya</label></p></section>
{bhs_html}
<section class="lj" id="tahukah-kamu"><h2>Tahukah kamu?</h2><p>{e(c['fakta'], quote=False)}</p>{cat_kain}</section>
{rujuk}
</div><aside class="jgn-cetak"><nav aria-label="Di halaman ini"><b>Di halaman ini</b><ul>{samping}</ul></nav></aside></div>
<section class="bagian jgn-cetak"><header><h2>Cerita berikutnya</h2><a href="/baca/cerita/">Semua cerita</a></header>{jajar([C[x] for x in c['mirip']] + [x for x in DAFTAR if x['jenis'] == c['jenis'] and x['slug'] not in c['mirip'] + [s]][:3])}</section>
<p class="bantu jgn-cetak" style="margin-top:30px;max-width:44rem">{izin}</p>
</div></main>'''
    ld = [{'@type': 'ShortStory', '@id': f'{DASAR}/baca/cerita/{s}/#cerita', 'name': c['judul'], 'headline': c['judul'], 'description': c['ringkas'], 'inLanguage': ['id'] + [BHS[b][0] for b in ada_bhs], 'genre': c['jenis'], 'isAccessibleForFree': True,
           'typicalAgeRange': f'{c["usia"]}-', 'timeRequired': f'PT{c["menit"]}M', 'wordCount': c['nkata'], 'keywords': c['tema'], 'image': f'{DASAR}/baca/og/{s}.png', 'publisher': {'@type': 'Organization', 'name': 'Urusanku', 'url': DASAR + '/'}}]
    og = f'/baca/og/{s}.png' if os.path.exists(os.path.join(KELUAR, 'og', s + '.png')) else '/baca/og.png'
    halaman(f'cerita/{s}/', judul_seo(c), desk_seo(c), isi, attr=f' data-slug="{s}" data-kain="k-{c["kain"]}"', skrip=('umum.js', 'cerita.js'), ld=ld, remah=r, og=og,
            ikon={'putar': 'play', 'jeda': 'pause', 'mundur': 'skip-back', 'maju': 'skip-forward'})


# ---------- kumpulan dan daftar ----------
def halaman_kumpulan(k, v):
    r = [('Ruang Baca', '/baca/'), (v['nama'], f'/baca/{k}/')]
    if v.get('teks'):
        b = v['teks']
        ds = [c for c in DAFTAR if b in c['bhs']]
        kode = BHS[b][0]
        badan_ = '<nav class="kotak" aria-label="Daftar cerita" style="margin-bottom:12px"><ol style="margin:0;columns:2 230px">' + ''.join(f'<li><a href="#{c["slug"]}">{e(c["bhs"][b]["judul"])}</a></li>' for c in ds) + '</ol></nav>'
        for c in ds:
            t = c['bhs'][b]
            badan_ += (f'<section class="lj" id="{c["slug"]}"><h2>{e(t["judul"])}</h2><div class="baris"><button type="button" class="tb kecil" data-salin="t-{c["slug"]}">{ik("copy")}Salin</button><a class="tb kecil" href="/baca/cerita/{c["slug"]}/">{ik("book-open")}Cerita lengkapnya</a></div>'
                       f'<div class="teks" id="t-{c["slug"]}" lang="{kode}" data-judul="{e(t["judul"])}">' + ''.join(f'<p>{e(x, quote=False)}</p>' for x in t['par']) + '</div></section>')
        skrip = ('umum.js', 'salin.js')
    else:
        ds, badan_ = [], ''
        for n, xs in v['kel']:
            if not xs:
                continue
            ds += [x for x in xs if x not in ds]
            badan_ += f'<section class="bagian"><header><h2>{n}</h2></header>{jajar(xs, v.get("jangkar", ""))}</section>'
        skrip = ('umum.js', 'daftar.js')
    v['n'] = len(ds)
    lain = ''.join(f'<li><a href="/baca/{x}/">{ik(y["ikon"])}<b>{y["nama"]}</b><span>{satu(y["isi"])}</span>{ik("chevron-right", "ik pn")}</a></li>' for x, y in KUMPULAN.items() if x != k)
    isi = f'''<main id="isi"><div class="lebar">{remah_html(r)}
<div class="pembuka"><h1>{v['h1']}</h1><p>{v['isi']}</p></div>
{badan_}
<section class="bagian"><header><h2>Kumpulan lain</h2></header><ul class="tj dua">{lain}</ul></section></div></main>'''
    ld = [{'@type': 'CollectionPage', 'name': v['h1'], 'url': f'{DASAR}/baca/{k}/', 'inLanguage': 'id', 'mainEntity': {'@type': 'ItemList', 'numberOfItems': len(ds), 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'url': f'{DASAR}/baca/cerita/{c["slug"]}/', 'name': c['judul']} for i, c in enumerate(ds)]}}]
    halaman(f'{k}/', v['judul'], v['desk'].format(n=len(ds)), isi, aktif='/baca/cerita/', skrip=skrip, ld=ld, remah=r)


def halaman_daftar():
    r = [('Ruang Baca', '/baca/'), ('Semua cerita', '/baca/cerita/')]
    kel = lambda c: ('rakyat' if c['rakyat'] else '') + ' ' + {'fabel': 'fabel', 'dongeng dunia': 'dunia', 'cerita lucu': 'lucu', 'dongeng sebelum tidur': 'tidur', 'kisah nabi': 'islami', 'kisah Alkitab': 'minggu', 'cerita pendek': 'pendek', 'cerita anak': 'pendek'}.get(c['jenis'], '') + (' islami' if c.get('sub') == 'islami' else '') + (' tidur' if c['slug'] in TIDUR else '')
    li = ''.join(f'<li data-j="{" ".join(sorted(set(kel(c).split())))}" data-p="{e(c["pulau"])}" data-u="{c["usia"]}" data-b="{" ".join(c["bhs"])}" data-n="{c["nkata"]}" data-c="{e((c["judul"] + " " + c["asal"] + " " + c["tema"] + " " + " ".join(a for a, _ in c["tokoh"])).lower())}">{sampul(c)}<p class="ket">{e(c["ringkas"])}</p></li>' for c in DAFTAR)
    op = lambda xs: ''.join(f'<option value="{a}">{b}</option>' for a, b in xs)
    isi = f'''<main id="isi"><div class="lebar">{remah_html(r)}
<div class="pembuka"><h1>Semua cerita</h1><p>{len(DAFTAR)} cerita siap dibaca, didengarkan, atau dicetak. Saring menurut jenis, asal, usia, atau bahasanya.</p></div>
<form class="saring" id="saring" role="search"><div class="cari">{ik('search')}<label class="sr" for="cari">Cari cerita</label><input type="search" id="cari" placeholder="Cari judul, tokoh, atau daerah" autocomplete="off"></div>
<div class="pil" role="radiogroup" aria-label="Jenis cerita">{''.join(f'<label><input type="radio" name="j" value="{a}"{" checked" if not a else ""}><span>{b}</span></label>' for a, b in (('', 'Semua'), ('rakyat', 'Cerita rakyat'), ('fabel', 'Fabel'), ('tidur', 'Sebelum tidur'), ('dunia', 'Dongeng dunia'), ('pendek', 'Cerita pendek'), ('lucu', 'Lucu'), ('islami', 'Islami'), ('minggu', 'Sekolah minggu')))}</div>
<div class="dua"><label class="isian">Asal<select name="p">{op([('', 'Semua daerah')] + [(p, p) for p in PULAU])}</select></label><label class="isian">Usia pembaca<select name="u">{op([('', 'Semua usia'), ('4', 'Sampai 4 tahun'), ('6', 'Sampai 6 tahun'), ('8', 'Sampai 8 tahun')])}</select></label><label class="isian">Bahasa tambahan<select name="b">{op([('', 'Tidak harus ada'), ('en', 'Bahasa Inggris'), ('jw', 'Bahasa Jawa'), ('su', 'Bahasa Sunda')])}</select></label><label class="isian">Urutan<select name="o">{op([('', 'Yang disarankan'), ('az', 'Judul A sampai Z'), ('pendek', 'Paling pendek'), ('panjang', 'Paling panjang')])}</select></label></div></form>
<p id="jumlah" role="status" class="bantu"></p>
<ul class="jajar" id="daftar">{li.replace('<ul class="jajar">', '')}</ul>
<div class="kotak" id="nihil" hidden><p style="margin:0">Belum ada cerita yang cocok. Coba kata lain, atau <button type="button" class="tb kecil" id="reset">hapus saringan</button></p></div>
<section class="bagian"><header><h2>Menurut kumpulan</h2></header><ul class="tj dua">{''.join(f'<li><a href="/baca/{k}/">{ik(v["ikon"])}<b>{v["nama"]}</b><span>{satu(v["isi"])}</span>{ik("chevron-right", "ik pn")}</a></li>' for k, v in KUMPULAN.items())}</ul></section>
</div></main>'''
    halaman('cerita/', 'Kumpulan Cerita Anak, Dongeng, Fabel, dan Cerita Rakyat', f'{len(DAFTAR)} cerita anak gratis: cerita rakyat Nusantara, fabel, dongeng dunia, dan dongeng sebelum tidur. Bisa dibacakan dengan suara, lengkap dengan soal dan jawaban.', isi,
            aktif='/baca/cerita/', skrip=('umum.js', 'daftar.js'), remah=r, ld=[{'@type': 'CollectionPage', 'name': 'Semua cerita Ruang Baca', 'url': f'{DASAR}/baca/cerita/', 'inLanguage': 'id'}])


def beranda():
    def ukur(c, i):  # judul panjang dibagi dua baris di punggung yang lebih tebal
        n = len(c['judul'])
        dua = n > 19
        return max(196 + (i * 37 % 5) * 12, int((n * .62 if dua else n) * 8.3) + 72), 60 if dua else (44, 48, 52)[i % 3]
    rak = ''.join(f'<li><a class="punggung k-{c["kain"]}" style="--t:{ukur(c, i)[0]}px;--l:{ukur(c, i)[1]}px" href="/baca/cerita/{c["slug"]}/"><span>{e(c["judul"])}</span></a></li>' for i, c in enumerate(DAFTAR))
    pilih = ['cerita-rakyat', 'dongeng-sebelum-tidur', 'fabel', 'cerita-bahasa-inggris']
    awal = {'cerita-rakyat': 'sangkuriang danau-toba putri-junjung-buih selat-bali suri-ikun roro-jonggrang', 'dongeng-sebelum-tidur': 'bulan-yang-mengantuk selimut-awan penjaga-mercusuar-dan-bulan itik-buruk-rupa keong-mas telaga-warna',
            'fabel': 'kancil-dan-buaya kelinci-dan-kura-kura singa-dan-tikus gagak-yang-haus semut-dan-belalang kasuari-dan-dara-mahkota', 'cerita-bahasa-inggris': 'hari-pertama-dika malin-kundang liburan-hujan-di-rumah-nenek kancil-dan-buaya timun-mas gagak-yang-haus'}
    bag = ''.join(f'<section class="bagian"><header><h2>{KUMPULAN[k]["nama"]}</h2><a href="/baca/{k}/">Lihat semuanya</a></header>{jajar([C[s] for s in awal[k].split()], KUMPULAN[k].get("jangkar", ""), ket=False)}</section>' for k in pilih)
    alat = ''.join(f'<li><a href="/baca/{p}/">{ik(i)}<b>{n}</b><span>{t}</span>{ik("chevron-right", "ik pn")}</a></li>' for p, n, t, i in ALAT if ada(p))
    kum = ''.join(f'<li><a href="/baca/{k}/">{ik(v["ikon"])}<b>{v["nama"]}</b><span>{satu(v["isi"])}</span>{ik("chevron-right", "ik pn")}</a></li>' for k, v in KUMPULAN.items() if k not in pilih)
    isi = f'''<main id="isi">
<div class="lebar pembuka"><h1>{len(DAFTAR)} cerita di rak ini, dan masih ada tempat untuk bukumu</h1>
<p>Ambil satu cerita untuk dibaca atau didengarkan. Punya buku digital sendiri? Buka EPUB, PDF, Word, atau komikmu di sini, lengkap dengan penanda dan stabilo.</p>
<div class="baris" style="margin-top:22px"><a class="tb isi" href="/baca/pembaca/">{ik('book-open')}Buka buku sendiri</a><a class="tb" href="/baca/cerita/">{ik('search')}Cari cerita</a></div></div>
<nav class="rak" aria-label="Rak cerita"><ul>{rak}</ul><div class="papan"></div></nav>
<div class="lebar">
<section class="bagian" id="lanjut" hidden><header><h2>Lanjutkan membaca</h2></header><ul class="tj dua"></ul></section>
<section class="bagian"><header><h2>Komik</h2><a href="/baca/komik/">Semua komik</a></header>{rak_komik(KOMIK['komik'])}</section>
{bag}
<section class="bagian" id="alat"><header><h2>Alat untuk pembaca</h2><p>Semuanya berjalan di peramban. Bukumu tidak pernah dikirim ke mana pun.</p></header><ul class="tj dua">{alat}</ul></section>
<section class="bagian"><header><h2>Kumpulan lain</h2></header><ul class="tj dua">{kum}</ul></section>
</div></main>'''
    halaman('', 'Baca Buku Online Gratis: Cerita, Dongeng, dan Pembaca EPUB', f'{len(DAFTAR)} cerita rakyat, fabel, dan dongeng yang bisa dibaca atau didengarkan, plus pembaca EPUB, PDF, dan komik, tes kecepatan membaca, serta jurnal literasi. Gratis.', isi,
            aktif='/baca/', skrip=('umum.js', 'beranda.js'), css=('komik.css',), ld=[{'@type': 'WebSite', '@id': DASAR + '/baca/#situs', 'name': 'Ruang Baca', 'url': DASAR + '/baca/', 'inLanguage': 'id', 'publisher': {'@type': 'Organization', 'name': 'Urusanku', 'url': DASAR + '/'}}])


# ---------- komik ----------
APK_INFO = '''<section class="lj"><h2>Kalau ini terjadi padamu</h2><ol><li>Matikan data seluler dan Wi-Fi supaya aplikasinya tidak bisa mengirim apa pun.</li><li>Hapus aplikasi yang baru terpasang. Kalau tidak bisa dihapus, minta bantuan orang yang paham atau kembalikan HP ke setelan pabrik.</li><li>Hubungi bank lewat nomor yang tertera di kartu ATM atau aplikasi resminya, lalu minta rekening diblokir sementara.</li><li>Ganti kata sandi dan PIN dari perangkat lain.</li><li>Simpan bukti percakapan dan mutasi rekening, lalu laporkan. Penipuan transaksi keuangan dilaporkan ke <a href="https://iasc.ojk.go.id" rel="noopener">Indonesia Anti-Scam Centre</a>. Alamat resminya hanya iasc.ojk.go.id, dan kalau ragu bisa bertanya ke Kontak OJK 157.</li></ol></section>'''


def sampul_komik(k, tag='a'):
    return f'<a class="sk" href="/baca/komik/{k["slug"]}/" aria-label="{e(k["judul"])}">{k["sampul"]}</a>' if tag == 'a' else f'<div class="sk">{k["sampul"]}</div>'


def rak_komik(ks):
    return '<ul class="rk">' + ''.join(f'<li>{sampul_komik(k)}<p><b>{e(k["judul"])}</b>{e(k["ringkas"])}</p></li>' for k in ks) + '</ul>'


def halaman_komik(k):
    s = k['slug']
    r = [('Ruang Baca', '/baca/'), ('Komik', '/baca/komik/'), (k['judul'], f'/baca/komik/{s}/')]
    banyak = len(k['strip']) > 1
    bag = ''
    for i, st in enumerate(k['strip']):
        fig = ''.join(f'<figure class="{"lb" if p["lebar"] else ""}" data-teks="{e(p["t"])}">{p["svg"]}{p["hp"]}</figure>' for p in st['p']).replace(' class=""', '')
        kep = f'<header><h2>{e(st["j"])}</h2>' + (f'<p>Tema: {e(st["tema"])}</p>' if st['tema'] else '') + '</header>' if banyak else ''
        jk = re.sub(r'[^a-z0-9]+', '-', (st['j'] or 'komik').lower()).strip('-')
        bag += (f'<section class="strip" id="{jk}">{kep}<div class="panels{"" if banyak else " dua"}">{fig}</div><div class="baris jgn-cetak"><button type="button" class="tb kecil" data-unduh="png">{ik("image-down")}Unduh gambar</button>'
                f'<button type="button" class="tb kecil" data-unduh="bagi">{ik("share-2")}Kirim gambarnya</button><a class="tb kecil" href="/baca/buat-komik/#{s}.{i}">{ik("pen-tool")}Ubah komik ini</a></div></section>')
    tamb = ''
    if k['cerita']:
        c = C[k['cerita']]
        tamb = f'<section class="lj"><h2>Versi ceritanya</h2><p>Baca <a href="/baca/cerita/{c["slug"]}/">{e(c["judul"])}</a> dalam bentuk teks, lengkap dengan pesan moral, unsur intrinsik, dan soal.</p></section>'
    if s == 'awas-undangan-apk':
        tamb = APK_INFO
    isi = f'''<main id="isi"><div class="lebar">{remah_html(r)}
<header class="jdl km">{sampul_komik(k, 'div')}<div><h1>{e(k['judul'])}</h1><p>{e(k['kecil'])}, {k['npanel']} panel{f" dalam {len(k['strip'])} cerita" if banyak else ''}. Untuk usia {k['usia']} tahun ke atas.</p></div><p class="rg">{e(k['ringkas'])}</p></header>
<div class="alat jgn-cetak"><button type="button" class="tb kecil isi tx" id="tb-mode">{ik('gallery-horizontal-end')}Baca per panel</button><button type="button" class="tb kecil" id="tb-cetak">{ik('printer')}<span class="nm">Cetak atau PDF</span></button><button type="button" class="tb kecil" id="tb-bagikan">{ik('share-2')}<span class="nm">Bagikan</span></button></div>
{bag}
{tamb}
<p class="bantu jgn-cetak" style="margin-top:34px;max-width:44rem">Komik asli Ruang Baca. Boleh dibagikan, dicetak, dan dipakai untuk belajar, asal tidak dijual.</p>
<section class="bagian jgn-cetak"><header><h2>Komik lain</h2><a href="/baca/komik/">Semua komik</a></header>{rak_komik([x for x in KOMIK['komik'] if x['slug'] != s])}</section>
</div></main>'''
    og = f'/baca/og/komik-{s}.png' if os.path.exists(os.path.join(KELUAR, 'og', f'komik-{s}.png')) else '/baca/og.png'
    halaman(f'komik/{s}/', k['seo'], k['desk'], isi, aktif='/baca/komik/', attr=f' data-slug="{s}"', skrip=('umum.js', 'komik.js'), css=('komik.css',), remah=r, og=og,
            ld=[{'@type': 'ComicStory', 'name': k['judul'], 'description': k['ringkas'], 'url': f'{DASAR}/baca/komik/{s}/', 'inLanguage': 'id', 'isAccessibleForFree': True, 'typicalAgeRange': f'{k["usia"]}-', 'image': f'{DASAR}{og}', 'publisher': {'@type': 'Organization', 'name': 'Urusanku', 'url': DASAR + '/'}}])


def halaman_semua_komik():
    r = [('Ruang Baca', '/baca/'), ('Komik', '/baca/komik/')]
    n = sum(k['npanel'] for k in KOMIK['komik'])
    tema = ''.join(f'<li><a href="/baca/komik/bimo-dan-naya/#{re.sub(r"[^a-z0-9]+", "-", st["j"].lower()).strip("-")}">{ik("message-circle")}<b>{e(st["j"])}</b><span>{e(st["tema"])}</span>{ik("chevron-right", "ik pn")}</a></li>' for st in next(k for k in KOMIK['komik'] if k['slug'] == 'bimo-dan-naya')['strip'])
    isi = f'''<main id="isi"><div class="lebar">{remah_html(r)}
<div class="pembuka"><h1>Komik untuk dibaca bareng</h1><p>{len(KOMIK['komik'])} komik asli Ruang Baca, {n} panel. Di HP tampil satu panel per layar, dan semuanya bisa diunduh sebagai gambar.</p></div>
{rak_komik(KOMIK['komik'])}
<section class="bagian"><header><h2>Contoh komik 4 panel menurut tema</h2><p>Cocok sebagai contoh tugas Bahasa Indonesia, Seni Budaya, atau poster kelas.</p></header><ul class="tj dua">{tema}</ul></section>
<section class="bagian"><header><h2>Buat atau buka komik lain</h2></header><ul class="tj dua">
<li><a href="/baca/buat-komik/">{ik('pen-tool')}<b>Buat komik sendiri</b><span>Susun panel dengan tokoh, ekspresi, latar, dan balon kata yang sudah jadi.</span>{ik('chevron-right', 'ik pn')}</a></li>
<li><a href="/baca/pembaca/">{ik('book-open')}<b>Buka komik CBZ atau kumpulan gambar</b><span>Pembaca komik dengan mode manga dan gulir panjang.</span>{ik('chevron-right', 'ik pn')}</a></li>
<li><a href="/baca/gratis/#komik">{ik('library-big')}<b>Tempat baca komik gratis yang resmi</b><span>Webtoon, manga, dan komik anak dari penerbitnya langsung.</span>{ik('chevron-right', 'ik pn')}</a></li></ul></section>
</div></main>'''
    halaman('komik/', 'Baca Komik Online Gratis: Komik Lucu, Anak, dan 4 Panel', f'{len(KOMIK["komik"])} komik asli bahasa Indonesia: komik lucu kucing oren, komik Kancil dan buaya, komik keamanan internet, dan contoh komik strip 4 panel untuk tugas sekolah.', isi,
            aktif='/baca/komik/', skrip=('umum.js',), css=('komik.css',), remah=r, ld=[{'@type': 'CollectionPage', 'name': 'Komik Ruang Baca', 'url': f'{DASAR}/baca/komik/', 'inLanguage': 'id'}])


# ---------- halaman alat: berkas HTML dengan kepala "kunci: nilai" ----------
def halaman_alat(f):
    p = os.path.basename(f)[:-5]
    t = open(f, encoding='utf-8').read()
    kep, isi = t.split('\n---\n', 1)
    m = dict(re.match(r'(\w+): (.*)', b).groups() for b in kep.strip().split('\n'))
    isi = re.sub(r'\{\{ik ([\w-]+)\}\}', lambda x: ik(x.group(1)), isi)
    isi = isi.replace('{{saweria}}', SAWERIA)
    ikon = dict(x.split('=') for x in m.get('ikon', '').split()) or None
    r = [('Ruang Baca', '/baca/'), (m['nama'], f'/baca/{p}/')]
    isi = isi.replace('{{remah}}', remah_html(r))
    ld = [{'@type': 'WebApplication', 'name': m['nama'], 'url': f'{DASAR}/baca/{p}/', 'applicationCategory': m.get('kategori', 'EducationalApplication'), 'operatingSystem': 'Semua', 'inLanguage': 'id', 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'IDR'}, 'description': m['desk']}] if p != 'gratis' else []
    halaman(p + '/', m['judul'], m['desk'], isi, aktif={'pembaca': '/baca/pembaca/', 'gratis': '/baca/gratis/'}.get(p, '/baca/#alat'), skrip=m.get('skrip', '').split(), css=m.get('css', '').split(), ld=ld, remah=r, ikon=ikon, attr=m.get('attr', '') and ' ' + m['attr'])


def epub():
    """Semua cerita dalam satu EPUB 3, dipakai sebagai buku contoh di pembaca dan bisa diunduh."""
    import io
    import zipfile
    kel = [('Cerita rakyat Nusantara', [c for c in DAFTAR if c['rakyat']]), ('Fabel', [c for c in DAFTAR if c['jenis'] == 'fabel' and not c['rakyat']]), ('Dongeng', [c for c in DAFTAR if c['jenis'] in ('dongeng dunia', 'cerita lucu', 'dongeng') and not c['rakyat']]),
           ('Sebelum tidur', [c for c in DAFTAR if c['jenis'] == 'dongeng sebelum tidur']), ('Cerita pendek', [c for c in DAFTAR if c['jenis'] in ('cerita pendek', 'cerita anak')]), ('Kisah nabi', [c for c in DAFTAR if c['jenis'] == 'kisah nabi']), ('Kisah Alkitab', [c for c in DAFTAR if c['jenis'] == 'kisah Alkitab'])]
    assert sum(len(x) for _, x in kel) == len(DAFTAR)
    judul = 'Cerita Nusantara: ' + str(len(DAFTAR)) + ' Cerita untuk Dibaca Bersama'
    css_ = 'body{font-family:serif;line-height:1.6}h1{text-align:center;margin:2em 0 .3em}p{margin:0 0 .8em}.ket{text-align:center;font-style:italic;margin-bottom:2em}.pesan{font-weight:bold;margin-top:1.6em}.bag{text-align:center;margin-top:30%}'
    xh = lambda j, isi: f'<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="id" xml:lang="id"><head><title>{e(j)}</title><link rel="stylesheet" type="text/css" href="gaya.css"/></head><body>{isi}</body></html>'
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800"><defs><pattern id="k" width="48" height="48" patternUnits="userSpaceOnUse" patternTransform="scale(1.7)">{re.sub(r"^<svg[^>]*>|</svg>$", "", kain.KAIN["kawung"]["svg"])}</pattern></defs><rect width="600" height="800" fill="url(#k)"/><rect x="90" y="130" width="420" height="260" fill="#fff"/><rect x="102" y="142" width="396" height="236" fill="none" stroke="#4a2a17" stroke-width="3"/><g fill="#151c3a" text-anchor="middle" font-family="Literata,Georgia,serif"><text x="300" y="238" font-size="58" font-weight="700">Cerita</text><text x="300" y="302" font-size="58" font-weight="700">Nusantara</text><text x="300" y="350" font-size="25">{len(DAFTAR)} cerita dari Ruang Baca</text></g></svg>'
    fs = {'sampul.xhtml': xh('Sampul', '<div style="text-align:center"><img src="sampul.svg" alt="Cerita Nusantara"/></div>')}
    urut, nav = ['sampul'], ''
    for i, (n, cs) in enumerate(kel):
        fs[f'bag{i + 1}.xhtml'] = xh(n, f'<h1 class="bag">{n}</h1><p class="ket">{len(cs)} cerita</p>')
        urut.append(f'bag{i + 1}')
        li = ''
        for c in cs:
            fs[c['slug'] + '.xhtml'] = xh(c['judul'], f'<h1>{e(c["judul"])}</h1><p class="ket">{e(c["kalimat_asal"])}</p>' + ''.join(f'<p>{e(p, quote=False)}</p>' for p in c['par']) + f'<p class="pesan">Pesan moral: {e(c["amanat"], quote=False)}</p>')
            urut.append(c['slug'])
            li += f'<li><a href="{c["slug"]}.xhtml">{e(c["judul"])}</a></li>'
        nav += f'<li><a href="bag{i + 1}.xhtml">{n}</a><ol>{li}</ol></li>'
    fs['tentang.xhtml'] = xh('Tentang buku ini', f'<h1>Tentang buku ini</h1><p>Buku ini berisi {len(DAFTAR)} cerita dari Ruang Baca, urusanku.id/baca. Cerita rakyat, fabel, dan dongeng di dalamnya diceritakan ulang; sisanya cerita asli Ruang Baca.</p><p>Buku ini boleh dibagikan dan dicetak untuk belajar, tetapi tidak untuk dijual.</p><p>Created by Rahmat Ridhatullah</p>')
    urut.append('tentang')
    fs['nav.xhtml'] = xh('Daftar isi', f'<nav epub:type="toc"><h1>Daftar isi</h1><ol>{nav}<li><a href="tentang.xhtml">Tentang buku ini</a></li></ol></nav>')
    item = ''.join(f'<item id="i-{x}" href="{x}.xhtml" media-type="application/xhtml+xml"/>' for x in urut)
    opf = f'<?xml version="1.0" encoding="utf-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">urn:urusanku:baca:cerita-nusantara</dc:identifier><dc:title>{judul}</dc:title><dc:creator>Ruang Baca</dc:creator><dc:language>id</dc:language><dc:publisher>Urusanku</dc:publisher><meta property="dcterms:modified">{TANGGAL}T00:00:00Z</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="css" href="gaya.css" media-type="text/css"/><item id="spl" href="sampul.svg" media-type="image/svg+xml" properties="cover-image"/>{item}</manifest><spine>{"".join(f"<itemref idref=\"i-{x}\"/>" for x in urut)}</spine></package>'
    b = io.BytesIO()
    with zipfile.ZipFile(b, 'w') as z:
        def masuk(n, isi, cara=zipfile.ZIP_DEFLATED):
            i = zipfile.ZipInfo(n, (2026, 12, 27, 0, 0, 0))
            i.compress_type = cara
            z.writestr(i, isi)
        masuk('mimetype', 'application/epub+zip', zipfile.ZIP_STORED)
        masuk('META-INF/container.xml', '<?xml version="1.0"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/isi.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
        masuk('OEBPS/isi.opf', opf)
        masuk('OEBPS/gaya.css', css_)
        masuk('OEBPS/sampul.svg', svg)
        for n, isi in fs.items():
            masuk('OEBPS/' + n, isi)
    tulis('cerita-nusantara.epub', b.getvalue())


def main():
    simpan_og = os.path.join(KELUAR, 'og')
    for x in glob.glob(os.path.join(KELUAR, '*')):
        if x == simpan_og or os.path.basename(x) in ('og.png', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png', 'ikon-512-tepi.png'):
            continue
        shutil.rmtree(x) if os.path.isdir(x) else os.remove(x)
    os.makedirs(os.path.join(KELUAR, 'aset'), exist_ok=True)
    for f in os.listdir(ASET):
        if f != 'baca.css':
            shutil.copy2(os.path.join(ASET, f), os.path.join(KELUAR, 'aset', f))
    tulis('aset/baca.css', CSS)
    shutil.copy2(os.path.join(SINI, 'favicon.svg'), os.path.join(KELUAR, 'favicon.svg'))
    for k, v in KUMPULAN.items():
        halaman_kumpulan(k, v)
    beranda()
    halaman_daftar()
    for c in DAFTAR:
        halaman_cerita(c)
    halaman_semua_komik()
    for k in KOMIK['komik']:
        halaman_komik(k)
    tulis('aset/jumlah.json', json.dumps({'cerita': len(DAFTAR), 'komik': len(KOMIK['komik'])}))  # dibaca _src/build.py
    tulis('aset/komik-naskah.json', json.dumps(KOMIK['naskah'], ensure_ascii=False, separators=(',', ':')))
    for f in sorted(glob.glob(os.path.join(SINI, 'halaman', '*.html'))):
        halaman_alat(f)
    epub()
    PETA.sort(key=lambda x: (x[0].count('/'), x[0]))
    tulis('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{u}</loc><lastmod>{t}</lastmod></url>\n' for u, t in PETA) + '</urlset>\n')
    tulis('manifest.webmanifest', json.dumps({'name': 'Ruang Baca', 'short_name': 'Ruang Baca', 'description': 'Cerita Nusantara dan pembaca buku EPUB, PDF, serta komik.', 'lang': 'id', 'id': '/baca/', 'start_url': '/baca/', 'scope': '/baca/', 'display': 'standalone', 'background_color': '#f4f7fc', 'theme_color': '#2b3d9b',
                                          'icons': [{'src': '/baca/ikon-192.png', 'sizes': '192x192', 'type': 'image/png'}, {'src': '/baca/ikon-512.png', 'sizes': '512x512', 'type': 'image/png'}, {'src': '/baca/ikon-512-tepi.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}],
                                          'shortcuts': [{'name': 'Pembaca buku', 'url': '/baca/pembaca/'}, {'name': 'Semua cerita', 'url': '/baca/cerita/'}]}, ensure_ascii=False, indent=1))
    if os.path.exists(os.path.join(SINI, 'sw.js')):
        inti = ['/baca/', '/baca/cerita/', '/baca/pembaca/', '/baca/favicon.svg'] + [aset(f) for f in sorted(V) if f in ('baca.css', 'umum.js', 'cerita.js', 'beranda.js', 'daftar.js', 'pembaca.js', 'pembaca.css', 'buka.js')] + ['/baca/aset/literata-latin-wght-normal.woff2', '/baca/aset/figtree-latin-wght-normal.woff2']
        ver = hashlib.sha1(b''.join(open(os.path.join(a, f), 'rb').read() for a, _, fs in sorted(os.walk(KELUAR)) for f in sorted(fs) if f.endswith(('.html', '.js', '.css')))).hexdigest()[:10]
        tulis('sw.js', open(os.path.join(SINI, 'sw.js'), encoding='utf-8').read().replace('__VERSI__', ver).replace('__INTI__', json.dumps(inti)))
    json.dump(IKON, open(_IK, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)
    print(f'Ruang Baca: {len(DAFTAR)} cerita, {len(PETA)} halaman')


if __name__ == '__main__':
    main()
