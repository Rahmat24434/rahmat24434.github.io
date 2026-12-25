"""Membangun halaman induk urusanku.id (Urusanku).

Menghasilkan index.html, 404.html, cari.json (indeks pencarian lintas situs dari sitemap
setiap aplikasi), sitemap.xml, dan robots.txt.

Pakai:  python3 _src/build.py <folder-induk-repo-aplikasi>
        (folder yang berisi alatku-repo/ dan situs/<aplikasi>/)"""
import datetime
import hashlib
import html
import json
import os
import re
import sys

DASAR = 'https://urusanku.id'
AKAR_HUB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AKAR_REPO = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(AKAR_HUB)
FOLDER = {'alatku': 'alatku-repo'}
SAWERIA = 'https://saweria.co/raditsalju'

# kode, nama, ikon, deskripsi, kata kunci pencarian, tautan utama
APLIKASI = {
    'alatku': ('Alatku', '/alatku/assets/favicon.svg',
               'Kompres PDF dan foto, gabung atau pisah PDF, ubah PDF ke Word, dan tanda tangan online.',
               'pdf kompres gabung pisah word jpg foto gambar tanda tangan qr terbilang zip rar 7z watermark kata sandi umur persen diskon',
               [('kompres-pdf.html', 'Kompres PDF'), ('pdf-ke-word.html', 'PDF ke Word'), ('jpg-ke-pdf.html', 'JPG ke PDF'),
                ('kompres-gambar.html', 'Kompres foto'), ('tanda-tangan.html', 'Tanda tangan')]),
    'suratku': ('Suratku', '/suratku/assets/img/favicon.svg',
                'Surat izin, surat kuasa, nota dinas, formulir cuti ASN, kuitansi, dan kalender 2027 siap cetak.',
                'surat izin kuasa pernyataan pengunduran diri cuti keterangan permohonan undangan kuitansi nota dinas telaahan tugas perjalanan notula daftar hadir kak rab formulir asn kalender libur terbilang meterai',
                [('surat-izin-tidak-masuk-kerja/', 'Surat izin kerja'), ('surat-kuasa/', 'Surat kuasa'), ('kuitansi/', 'Kuitansi'),
                 ('formulir-cuti-asn/', 'Formulir cuti ASN'), ('kalender-2027/', 'Kalender 2027')]),
    'cvku': ('CVku', '/cvku/assets/img/favicon.svg',
             'CV ramah ATS dan surat lamaran kerja, langsung jadi PDF.',
             'cv ats lamaran kerja surat lamaran email fresh graduate resume berkas',
             [('buat-cv/', 'Buat CV'), ('surat-lamaran/', 'Surat lamaran'), ('panduan/contoh-cv-fresh-graduate/', 'Contoh CV fresh graduate')]),
    'pasfotoku': ('PasFotoku', '/pasfotoku/assets/img/favicon.svg',
                  'Ganti latar pas foto jadi merah, biru, atau putih, lalu cetak ukuran 2x3, 3x4, atau 4x6.',
                  'pas foto latar background merah biru putih 2x3 3x4 4x6 cetak 4r',
                  [('latar-merah/', 'Latar merah'), ('latar-biru/', 'Latar biru'), ('pas-foto-3x4/', 'Pas foto 3x4'),
                   ('cetak-pas-foto/', 'Cetak di kertas 4R')]),
    'hitungku': ('Hitungku', '/hitungku/assets/favicon.svg',
                 'Kalkulator PPh 21, gaji bersih, THR, gaji dan pensiun PNS, pesangon, KPR, zakat, serta jadwal imsakiyah.',
                 'gaji pajak pph 21 ter thr bpjs jht lembur pns pensiun pesangon phk kpr cicilan rumah kendaraan hari kerja ump umk spt coretax zakat fidyah hijriah waris imsakiyah puasa ramadan sholat masjid kalender libur',
                 [('kalkulator-pph-21.html', 'PPh 21'), ('kalkulator-thr.html', 'THR 2027'), ('kalkulator-gaji-pns.html', 'Gaji PNS'),
                  ('jadwal-imsakiyah-2027.html', 'Imsakiyah 2027'), ('zakat-fitrah-fidyah-2027.html', 'Zakat fitrah')]),
    'bendaharaku': ('Bendaharaku', '/bendaharaku/assets/img/favicon.svg',
                    'Pajak yang dipungut bendahara (PPN, PPh 22, 23, dan 21), honorarium, dan biaya perjalanan dinas.',
                    'pajak bendahara ppn pph 22 23 21 honorarium perjalanan dinas sbm uang harian penginapan taksi makan minum katering konstruksi',
                    [('tarif-pajak-bendahara/', 'Tarif pajak bendahara'), ('honorarium/', 'Honorarium'),
                     ('perjalanan-dinas/', 'Perjalanan dinas'), ('pajak-makan-minum/', 'Pajak makan minum')]),
    'tanahku': ('Tanahku', '/tanahku/assets/img/favicon.svg',
                'Hitung luas tanah dari ukuran sisinya, lalu ubah ke tumbak, bata, ru, are, atau hektare.',
                'luas tanah tumbak bata ru ubin bahu rante borong are hektare harga tanah meter persegi',
                [('', 'Hitung luas tanah'), ('konversi-satuan-luas-tanah/', 'Konversi satuan'), ('tumbak/', 'Tumbak'),
                 ('harga-tanah/', 'Harga tanah')]),
    'siapcpns': ('SiapCPNS', '/siapcpns/assets/img/favicon.svg',
                 'Simulasi CAT SKD 110 soal dan latihan TWK, TIU, TKP lengkap dengan pembahasan.',
                 'cpns skd cat twk tiu tkp simulasi passing grade sscasn pppk kedinasan latihan soal asn',
                 [('simulasi/', 'Simulasi CAT'), ('latihan/tiu/', 'Latihan TIU'), ('info/passing-grade-skd-2026/', 'Passing grade'),
                  ('info/jadwal-cpns-2026/', 'Jadwal CPNS 2026'), ('info/cpns-2027/', 'CPNS 2027')]),
    'psikotesku': ('Psikotesku', '/psikotesku/assets/img/favicon.svg',
                   'Latihan psikotes kerja: Kraepelin, Pauli, deret angka, logika, Wartegg, dan simulasi lengkap.',
                   'psikotes kraepelin pauli deret angka hitungan verbal logika wartegg ketelitian tes kerja koran',
                   [('tes-kraepelin/', 'Tes Kraepelin'), ('tes-pauli/', 'Tes Pauli'), ('deret-angka/', 'Deret angka'),
                    ('simulasi-psikotes/', 'Simulasi psikotes')]),
    'pangkatku': ('Pangkatku', '/pangkatku/assets/img/favicon.svg',
                  'Angka kredit jabatan fungsional, kenaikan pangkat, gaji berkala, tabel gaji, dan pensiun PNS.',
                  'angka kredit pak jabatan fungsional pangkat golongan kgb gaji berkala tabel gaji pensiun nip skp e kinerja ukom ujian dinas',
                  [('', 'Hitung angka kredit'), ('kenaikan-gaji-berkala/', 'Gaji berkala'), ('tabel-gaji-pns/', 'Tabel gaji PNS'),
                   ('cek-nip/', 'Cek NIP')]),
}
KELOMPOK = [
    ('Dokumen dan berkas', ['alatku', 'suratku', 'cvku', 'pasfotoku']),
    ('Gaji, pajak, dan hitungan', ['hitungku', 'bendaharaku', 'tanahku']),
    ('ASN dan seleksi kerja', ['siapcpns', 'psikotesku', 'pangkatku']),
]
SERING = [('psikotesku/tes-kraepelin/', 'tes Kraepelin'), ('alatku/kompres-pdf.html', 'kompres PDF'),
          ('siapcpns/simulasi/', 'simulasi CAT CPNS'), ('hitungku/kalkulator-thr.html', 'THR 2027'),
          ('suratku/kalender-2027/', 'kalender 2027'), ('pasfotoku/latar-merah/', 'pas foto latar merah')]
URUT = [k for _, ks in KELOMPOK for k in ks]
UTAMA = {k: {p for p, _ in APLIKASI[k][4] if p} for k in APLIKASI}
for _p, _ in SERING:
    _k, _j = _p.split('/', 1)
    UTAMA[_k].add(_j)

LEWATI = re.compile(r'(^|/)(tentang|privasi|kebijakan-privasi)(\.html|/)$')
DAERAH = re.compile(r'(jadwal-(imsakiyah-2027|sholat|salat)-(kabupaten|kota)-|pajak-kendaraan-[a-z]|umk-2027-[a-z]|perjalanan-dinas/[a-z])')

e = html.escape


def bersih(t):
    t = re.sub(r'<[^>]+>', ' ', t)
    return re.sub(r'\s+', ' ', html.unescape(t)).strip()


def kata(t):
    t = t.lower()
    t = re.sub(r'([a-z])([0-9])', r'\1 \2', t)
    t = re.sub(r'([0-9])([a-z])', r'\1 \2', t)
    return set(re.sub(r'[^a-z0-9]+', ' ', t).split())


def buat_indeks():
    situs = [[k, APLIKASI[k][0], APLIKASI[k][1]] for k in URUT]
    baris = []
    for i, k in enumerate(URUT):
        folder = os.path.join(AKAR_REPO, FOLDER.get(k, os.path.join('situs', k)))
        peta = open(os.path.join(folder, 'sitemap.xml'), encoding='utf-8').read()
        for url in re.findall(r'<loc>([^<]+)</loc>', peta):
            jalur = url.split('/' + k + '/', 1)[1]
            if LEWATI.search(jalur):
                continue
            berkas = os.path.join(folder, jalur + 'index.html' if jalur == '' or jalur.endswith('/') else jalur)
            if not os.path.exists(berkas):
                print('lewati (berkas tidak ada):', url, file=sys.stderr)
                continue
            if jalur == '':
                baris.append([i, '', APLIKASI[k][2], APLIKASI[k][3]])
                # aplikasi yang alat utamanya ada di beranda (Tanahku, Pangkatku): beri baris alat tersendiri
                for p, t in APLIKASI[k][4]:
                    if p == '':
                        baris.append([i, '', t, '', 3])
                continue
            isi = open(berkas, encoding='utf-8').read()
            h1 = re.search(r'<h1[^>]*>(.*?)</h1>', isi, re.S)
            judul = re.search(r'<title>(.*?)</title>', isi, re.S)
            label = bersih(h1.group(1)) if h1 else ''
            if not label or len(label) > 70:
                label = re.split(r'\s[|—–]\s', bersih(judul.group(1)))[0] if judul else label
            sisa = [w for w in sorted(kata(re.sub(r'(index)?\.html$', '', jalur)) - kata(label)) if w not in ('html', 'info', 'panduan')]
            r = [i, jalur, label, ' '.join(sisa)]
            if DAERAH.search(jalur):
                r.append(1)
            elif jalur in UTAMA.get(k, ()):
                r.append(2)
            baris.append(r)
    return {'s': situs, 'h': baris}


def sidik(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()[:10]


def kop(utama=True):
    judul = ('<h1>Urusanku</h1>' if utama
             else '<p class="kop-judul"><a href="/" style="color:inherit;text-decoration:none">Urusanku</a></p>')
    return f"""<header class="kop">
  <svg class="kop-logo" viewBox="0 0 64 64" aria-hidden="true"><rect x="2" y="2" width="60" height="60" rx="11" fill="#3a3c9c"/><rect x="14" y="15" width="36" height="6" rx="3" fill="#fff"/><path d="M14 33h36M14 46h22" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="0.01 9.3"/></svg>
  <div class="kop-teks">
    {judul}
    <p>Sepuluh aplikasi web gratis berbahasa Indonesia untuk kompres PDF, buat surat dan CV, ganti latar pas foto, hitung gaji dan pajak, serta latihan CPNS dan psikotes. Tanpa daftar.</p>
  </div>
  <a class="kop-dukung" href="{SAWERIA}" rel="noopener">Dukung lewat Saweria</a>
</header>"""


def isian(v_indeks):
    return f"""<form class="isian" role="search" action="/" onsubmit="return false">
  <div class="isian-baris">
    <label for="cari">Saya mau</label>
    <input id="cari" type="search" name="q" autocomplete="off" spellcheck="false" enterkeyhint="go"
      placeholder="kompres PDF, hitung THR, latihan CPNS" data-indeks="/cari.json?v={v_indeks}"
      role="combobox" aria-expanded="false" aria-controls="hasil" aria-autocomplete="list" aria-describedby="cari-bantu">
  </div>
  <p class="isian-bantu" id="cari-bantu">Ketik yang ingin kamu kerjakan, lalu pilih alatnya dari daftar.</p>
  <ul class="hasil" id="hasil" role="listbox" aria-label="Alat yang cocok" hidden></ul>
  <p class="hasil-kosong" id="hasil-kosong" hidden></p>
  <p class="lompat" id="hasil-status" role="status" aria-live="polite"></p>
</form>"""


def daftar_aplikasi(ringkas=False):
    out = []
    for nama_k, kode in KELOMPOK:
        li = []
        for k in kode:
            nama, ikon, desk, _, tautan = APLIKASI[k]
            dasar = f'/{k}/'
            bagian = [f'<li class="aplikasi"><img src="{ikon}" alt="" width="40" height="40" loading="lazy">',
                      f'<div class="ap-teks"><h4><a href="{dasar}">{e(nama)}</a></h4><p>{e(desk)}</p></div>']
            if not ringkas:
                bagian.append(f'<ul class="ap-tautan" aria-label="Alat di {e(nama)}">' + ''.join(f'<li><a href="{dasar}{p}">{e(t)}</a></li>' for p, t in tautan) + '</ul>')
            bagian.append('</li>')
            li.append(''.join(bagian))
        out.append(f'<section class="kelompok"><h3>{e(nama_k)}</h3><ul class="aplikasi-daftar">{"".join(li)}</ul></section>')
    return '\n'.join(out)


KAKI = f"""<footer class="kaki">
  <p>Semua alat gratis dan tanpa daftar. File dan isianmu diolah di perangkatmu sendiri, tidak diunggah ke server.</p>
  <p>Kunjungan dihitung tanpa cookie lewat GoatCounter: hanya alamat halaman, judul, situs perujuk, ukuran layar, dan alat yang dipakai.</p>
  <p>Kalau bermanfaat, kamu bisa mendukung lewat <a href="{SAWERIA}" rel="noopener">Saweria</a>.</p>
</footer>"""

STAT = """<script>(function () { try { if (location.hostname === 'urusanku.id' && !window.__rAlih && !window.__rStatMuat) { window.__rStatMuat = 1; var s = document.createElement('script'); s.src = '/alatku/assets/stat.js?v=1'; s.async = true; document.head.appendChild(s); } } catch (e) { /* abaikan */ } })();</script>"""


def kepala(judul, desk, kanonik, v_css, tambahan=''):
    return f"""<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(judul)}</title>
<meta name="description" content="{e(desk)}">
{kanonik}<meta name="theme-color" content="#e7ebf0" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0e131a" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/ikon-180.png">
<link rel="preload" href="/aset/courier-prime-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/aset/hub.css?v={v_css}">
{tambahan}</head>"""


def halaman_induk(v):
    judul = 'Urusanku: Aplikasi Web Gratis untuk PDF, Surat, CV, Gaji, dan CPNS'
    desk = ('Sepuluh aplikasi web gratis berbahasa Indonesia: kompres PDF, buat surat dan CV, ganti latar pas foto, '
            'hitung gaji, pajak, dan THR, simulasi CAT CPNS, latihan psikotes, dan angka kredit PNS. Tanpa daftar.')
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebSite', '@id': DASAR + '/#situs', 'url': DASAR + '/', 'name': 'Urusanku', 'alternateName': ['urusanku.id', 'Aplikasi web gratis berbahasa Indonesia'], 'inLanguage': 'id'},
        {'@type': 'ItemList', 'name': 'Daftar aplikasi', 'itemListElement': [
            {'@type': 'ListItem', 'position': n + 1, 'url': f'{DASAR}/{k}/', 'name': APLIKASI[k][0]} for n, k in enumerate(URUT)]}]}
    og = f"""<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Urusanku">
<meta property="og:url" content="{DASAR}/">
<meta property="og:title" content="Urusanku: aplikasi web gratis berbahasa Indonesia">
<meta property="og:description" content="{e(desk)}">
<meta property="og:image" content="{DASAR}/og.png?v={v['og']}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False, separators=(',', ':'))}</script>
"""
    sering = ', '.join(f'<a href="/{p}">{e(t)}</a>' for p, t in SERING)
    return kepala(judul, desk, f'<link rel="canonical" href="{DASAR}/">\n', v['css'], og) + f"""
<body>
<a class="lompat" href="#daftar">Langsung ke daftar aplikasi</a>
<main class="lembar">
{kop(True)}
{isian(v['indeks'])}
<p class="sering">Sering dicari: {sering}.</p>
<section class="daftar" id="daftar" aria-labelledby="daftar-judul">
  <h2 id="daftar-judul">Semua aplikasi</h2>
  <p>Setiap aplikasi bisa dipasang di HP seperti aplikasi biasa.</p>
{daftar_aplikasi()}
</section>
{KAKI}
</main>
<script src="/aset/hub.js?v={v['js']}" defer></script>
{STAT}
</body>
</html>
"""


def halaman_404(v):
    alih = """<script>(function () {
  var APL = ['alatku','hitungku','siapcpns','cvku','pasfotoku','suratku','psikotesku','tanahku','pangkatku','bendaharaku'];
  var ALIAS = {'siap-cpns':'siapcpns','cpns':'siapcpns','pas-foto':'pasfotoku','pasfoto':'pasfotoku','cv':'cvku','psikotes':'psikotesku','surat':'suratku','hitung':'hitungku','tanah':'tanahku','pangkat':'pangkatku','bendahara':'bendaharaku','alat':'alatku'};
  try {
    var p = location.pathname, s = p.split('/'), a = (s[1] || '').toLowerCase();
    if (APL.indexOf(a) >= 0 && s[1] !== a) { window.__rAlih = 1; s[1] = a; location.replace(s.join('/') + location.search + location.hash); }
    else if (ALIAS[a] && s.length <= 3) { window.__rAlih = 1; location.replace('/' + ALIAS[a] + '/'); }
  } catch (e) { /* abaikan */ }
})();</script>
<meta name="robots" content="noindex">
"""
    return kepala('Halaman tidak ditemukan | Urusanku', 'Halaman yang kamu cari tidak ada. Cari alatnya di sini.', '', v['css'], alih) + f"""
<body data-halaman="404">
<main class="lembar">
{kop(False)}
<section class="hilang" aria-labelledby="hilang-judul">
  <h1 id="hilang-judul">Halaman tidak ditemukan</h1>
  <p>Alamat <code id="alamat-salah"></code> tidak ada. Mungkin salah ketik atau halamannya sudah pindah. Cari alatnya di bawah, atau buka <a href="/">halaman utama</a>.</p>
</section>
{isian(v['indeks'])}
<section class="daftar ringkas" aria-labelledby="daftar-judul">
  <h2 id="daftar-judul">Semua aplikasi</h2>
{daftar_aplikasi(ringkas=True)}
</section>
{KAKI}
</main>
<script src="/aset/hub.js?v={v['js']}" defer></script>
{STAT}
</body>
</html>
"""


def main():
    os.chdir(AKAR_HUB)
    indeks = buat_indeks()
    with open('cari.json', 'w', encoding='utf-8') as f:
        json.dump(indeks, f, ensure_ascii=False, separators=(',', ':'))
    v = {'css': sidik('aset/hub.css'), 'js': sidik('aset/hub.js'), 'indeks': sidik('cari.json'),
         'og': sidik('og.png') if os.path.exists('og.png') else '1'}
    open('index.html', 'w', encoding='utf-8').write(halaman_induk(v))
    open('404.html', 'w', encoding='utf-8').write(halaman_404(v))
    hari = datetime.date.today().isoformat()
    open('sitemap.xml', 'w', encoding='utf-8').write(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f'  <url><loc>{DASAR}/</loc><lastmod>{hari}</lastmod></url>\n</urlset>\n')
    peta = [f'{DASAR}/sitemap.xml'] + [f'{DASAR}/{k}/sitemap.xml' for k in ['alatku', 'hitungku', 'siapcpns', 'cvku', 'pasfotoku', 'suratku', 'psikotesku', 'tanahku', 'pangkatku', 'bendaharaku']]
    open('robots.txt', 'w', encoding='utf-8').write('User-agent: *\nAllow: /\n\n' + ''.join(f'Sitemap: {u}\n' for u in peta))
    print(f"{len(indeks['h'])} halaman di indeks ({os.path.getsize('cari.json')} byte); css {v['css']}, js {v['js']}, indeks {v['indeks']}")


if __name__ == '__main__':
    main()
