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
_alatku = os.path.join(AKAR_REPO, 'alatku-repo')
JUMLAH_ALAT = int(re.search(r'(\d+) alat online gratis', open(os.path.join(_alatku, 'README.md'), encoding='utf-8').read()).group(1))

# kode, nama, ikon, deskripsi, kata kunci pencarian, tautan utama
APLIKASI = {
    'alatku': ('Alatku', '/alatku/assets/favicon.svg',
               f'{JUMLAH_ALAT} alat: edit video, template video, desain gambar, hapus objek di foto, stiker WA, kompres dan ubah PDF, kurs dolar, sampai spin undian.',
               'pdf kompres gabung pisah word jpg foto gambar tanda tangan qr terbilang zip rar 7z watermark kata sandi umur persen diskon alat kalkulator undian waktu tes teks edit video editor desain poster undangan sertifikat stiker caption hashtag bio konten medsos instagram tiktok youtube subtitle musik efek suara template capcut jedag jedug transkrip',
               [('kompres-pdf.html', 'Kompres PDF'), ('word-ke-pdf.html', 'Word ke PDF'), ('edit-video.html', 'Edit video'), ('hapus-objek.html', 'Hapus objek foto'),
                ('transkrip-audio.html', 'Audio ke teks'), ('kurs-dollar.html', 'Kurs dolar'), ('', 'Semua alat')]),
    'suratku': ('Suratku', '/suratku/assets/img/favicon.svg',
                'Surat izin, surat kuasa, nota dinas, invoice, kuitansi, cover makalah, label undangan, dan kalender 2027 siap cetak.',
                'surat izin kuasa pernyataan pengunduran diri cuti keterangan permohonan undangan kuitansi nota dinas telaahan tugas perjalanan notula daftar hadir kak rab formulir asn kalender libur terbilang meterai invoice faktur cover sampul makalah label undangan 103 121',
                [('surat-izin-tidak-masuk-kerja/', 'Surat izin kerja'), ('surat-kuasa/', 'Surat kuasa'), ('kuitansi/', 'Kuitansi'), ('invoice/', 'Invoice'),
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
                 'Simulasi CAT SKD 110 soal, latihan TWK, TIU, TKP dengan pembahasan, dan rangkuman materi siap cetak.',
                 'cpns skd cat twk tiu tkp simulasi passing grade sscasn pppk kedinasan latihan soal asn materi rangkuman pancasila uud 1945 sejarah',
                 [('simulasi/', 'Simulasi CAT'), ('latihan/tiu/', 'Latihan TIU'), ('materi/', 'Rangkuman materi'), ('info/passing-grade-skd-2026/', 'Passing grade'),
                  ('info/jadwal-cpns-2026/', 'Jadwal CPNS 2026'), ('info/cpns-2027/', 'CPNS 2027')]),
    'psikotesku': ('Psikotesku', '/psikotesku/assets/img/favicon.svg',
                   '27 latihan psikotes kerja: Kraepelin, IST, IQ, Wartegg, kepribadian, dan simulasi lengkap.',
                   'psikotes kraepelin pauli deret angka hitungan verbal logika wartegg ketelitian tes kerja koran ist iq gambar kepribadian disc konsentrasi buta warna',
                   [('tes-kraepelin/', 'Tes Kraepelin'), ('simulasi-psikotes/', 'Simulasi psikotes'), ('tes-ist/', 'Tes IST'),
                    ('tes-kepribadian/', 'Tes kepribadian'), ('tes-pauli/', 'Tes Pauli'), ('deret-angka/', 'Deret angka')]),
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
          ('suratku/kalender-2027/', 'kalender 2027'), ('pasfotoku/latar-merah/', 'pas foto latar merah'),
          ('alatku/kurs-dollar.html', 'kurs dolar'), ('alatku/video-tahun-baru.html', 'video tahun baru 2027'), ('alatku/buat-stiker.html', 'stiker WA'), ('alatku/roda-undian.html', 'spin undian')]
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


def kata_alatku():
    """Kata kunci tiap alat Alatku, diambil dari kartu di berandanya."""
    isi = open(os.path.join(_alatku, 'index.html'), encoding='utf-8').read()
    return {u: kata(html.unescape(k)) for u, k in re.findall(r'<a class="tool-card" href="([a-z0-9-]+\.html)" data-search="([^"]*)"', isi)}


BUANG = set('hitungku siapcpns cvku pasfotoku suratku psikotesku tanahku pangkatku bendaharaku contoh cara cek tabel terbaru praktis mudah cepat otomatis resmi siap'.split())
UMUM = set('dan atau di ke dari yang untuk dengan jadi satu dua tanpa lengkap sampai bisa ada juga serta lainnya hasil hitung online alat gratis'.split())


# Kata yang sering dipakai orang tetapi tidak ada di judul halamannya.
KUNCI = {
    'psikotesku': {
        'tes-verbal/': 'sinonim antonim analogi persamaan lawan padanan hubungan kata kelompok',
        'tes-logika/': 'silogisme premis kesimpulan penalaran analitis tpa',
        'tes-gambar/': 'raven matriks pola deret spm apm figural cfit',
        'tes-spasial/': 'kubus jaring balok rotasi potongan bangun ruang dimensi',
        'tes-hafalan/': 'memori ingatan angka kata digit span',
        'tes-ist/': 'se wa an ge ra zr fa wu me intelligenz struktur',
        'tes-iq/': 'kecerdasan intelegensi inteligensi cfit raven',
        'tes-konsentrasi/': 'schulte stroop bourdon fokus perhatian',
        'tes-reaksi/': 'refleks respons milidetik klik',
        'tes-buta-warna/': 'ishihara parsial total',
        'tes-gambar-orang-pohon/': 'dap baum htp proyektif',
        'tes-kepribadian/': 'mbti karakter introvert ekstrovert',
        'tes-16-kepribadian/': 'mbti introvert ekstrovert karakter infp intj enfp',
        'tes-disc/': 'dominan intim stabil cermat karakter',
        'tes-temperamen/': 'sanguinis koleris melankolis plegmatis kepribadian',
        'tes-gaya-kerja/': 'papi kostick kepribadian',
        'tes-big-five/': 'ocean kepribadian ekstraversi',
        'tes-minat-karier/': 'riasec holland bakat kuliah pekerjaan rmib',
        'tes-gaya-belajar/': 'visual auditori kinestetik vak',
        'soal-cerita/': 'matematika aritmetika numerik tabel grafik',
        'lembar-kraepelin/': 'pdf print kertas koran a4',
    },
    'suratku': {
        'surat-izin-tidak-masuk-kerja/': 'sakit absen cuti', 'surat-izin-sekolah/': 'sakit anak murid siswa', 'surat-pengunduran-diri/': 'resign keluar kerja', 'surat-kuasa/': 'bpkb bank pengambilan ijazah',
        'surat-keterangan/': 'domisili usaha paklaring', 'kuitansi/': 'kwitansi bukti pembayaran invoice tagihan', 'nota/': 'bon toko invoice tagihan faktur', 'notula-rapat/': 'notulen risalah', 'daftar-hadir/': 'absen absensi presensi',
        'surat-permohonan-cuti/': 'melahirkan tahunan', 'terbilang/': 'angka huruf rupiah', 'kalender-2027/': 'cetak pdf dinding libur',
    },
    'siapcpns': {
        'latihan/twk/': 'wawasan kebangsaan pancasila', 'latihan/tiu/': 'intelegensia umum silogisme deret', 'latihan/tkp/': 'karakteristik pribadi',
        'materi/uud-1945/': 'pasal amendemen undang undang dasar twk', 'materi/pancasila/': 'sila bpupki ppki', 'materi/sejarah-nasional/': 'proklamasi pahlawan tokoh perjanjian',
        'materi/rumus-tiu/': 'cara cepat persen silogisme deret', 'materi/kunci-tkp/': 'jawaban tips pelayanan',
        'simulasi/': 'tryout try out soal ujian', 'latihan/': 'soal kilat pembahasan',
    },
}


def buat_indeks():
    situs = [[k, APLIKASI[k][0], APLIKASI[k][1]] for k in URUT]
    kunci = kata_alatku()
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
                    if p == '' and k != 'alatku':
                        baris.append([i, '', t, '', 3])
                continue
            isi = open(berkas, encoding='utf-8').read()
            h1 = re.search(r'<h1[^>]*>(.*?)</h1>', isi, re.S)
            judul = re.search(r'<title>(.*?)</title>', isi, re.S)
            label = bersih(h1.group(1)) if h1 else ''
            if not label or len(label) > 70:
                label = re.split(r'\s[|—–]\s', bersih(judul.group(1)))[0] if judul else label
            semua = kata(re.sub(r'(index)?\.html$', '', jalur)) | (kunci.get(jalur, set()) - UMUM if k == 'alatku' else set())
            if jalur.startswith('umk-2027-'):  # nama kabupaten dan kota di tabel UMK
                semua |= kata(' '.join(re.findall(r'<t[dh][^>]*>\s*(?:<[^>]+>)*\s*(?:Kabupaten|Kota|Kab\.)\s([^<]{3,40})', isi)))
            if k != 'alatku' and not DAERAH.search(jalur):
                semua |= (kata(bersih(judul.group(1)) if judul else '') - UMUM - BUANG) | kata(KUNCI.get(k, {}).get(jalur, ''))
            sisa = [w for w in sorted(semua - kata(label)) if w not in ('html', 'info', 'panduan') and (len(w) > 1 or w.isdigit())]
            r = [i, jalur, label, ' '.join(sisa)]
            if DAERAH.search(jalur):
                r.append(1)
            elif jalur in UTAMA.get(k, ()):
                r.append(2)
            baris.append(r)
    return {'s': situs, 'h': baris}


def sidik(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()[:10]


BUST = ('<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMax slice"><rect width="300" height="400" fill="{w}"/>'
        '<rect x="128" y="226" width="44" height="90" rx="16" fill="#26314a"/><path d="M24 400c4-58 46-92 126-96 80 4 122 38 126 96z" fill="#172033"/>'
        '<path d="M124 304l26 58 26-58z" fill="#fff"/><ellipse cx="150" cy="146" rx="80" ry="106" fill="#26314a"/></svg>')

# Contoh hasil di tiap kotak. Angkanya sama dengan hasil hitungan aplikasinya.
GAMBAR = {
    'alatku': '<div class="gbr g-alatku"><b>laporan.pdf, sebelum</b><i>8,4 MB</i><b>sesudah dikompres</b><i>1,1 MB</i></div>',
    'hitungku': ('<div class="gbr"><div class="slip"><div><span>Gaji bersih</span><span>Rp7.554.552</span></div>'
                 '<div><span>BPJS</span><span>-Rp320.000</span></div><div><span>PPh 21</span><span>-Rp125.448</span></div></div></div>'),
    'siapcpns': ('<div class="gbr"><div class="nilai">'
                 '<div><span>TWK</span><i style="--n:63.3%;--a:43.3%"></i><span>95</span></div>'
                 '<div><span>TIU</span><i style="--n:60%;--a:45.7%"></i><span>105</span></div>'
                 '<div><span>TKP</span><i style="--n:79.1%;--a:73.8%"></i><span>178</span></div><small>ambang batas</small></div></div>'),
    'pasfotoku': '<div class="gbr"><div class="foto">' + ''.join(f'<span>{BUST.format(w=w)}</span>' for w in ('#db1514', '#0090ff', '#ffffff')) + '</div></div>',
    'suratku': ('<div class="gbr"><div class="lembar">Yang bertanda tangan di bawah ini:<br>Nama: <em>Siti Rahma</em><br>'
                'Jabatan: <u></u><br>Alamat: <u></u></div></div>'),
    # Kraepelin: jumlahkan dua angka bersebelahan dari bawah, tulis angka satuannya (7+2=9, 9+7=16, 6+9=15)
    'psikotesku': ('<div class="gbr g-psikotesku"><div class="lajur"><div><span>3</span><span>8</span><span class="dua">6</span><span class="dua">9</span><span>7</span><span>2</span></div>'
                   '<div class="jwb"><span></span><span></span><span class="kini">5</span><span>6</span><span>9</span></div></div></div>'),
    'cvku': ('<div class="gbr g-cvku"><div class="cv"><b></b><i style="width:82%"></i><i></i><i style="width:90%"></i><i style="width:64%"></i><i></i><i style="width:76%"></i></div>'
             '<svg class="amplop" viewBox="0 0 280 172" preserveAspectRatio="none"><path d="M0 14 140 96 280 14v158H0z" fill="#c89466"/><path d="M0 172 118 84h44l118 88z" fill="#b98355"/></svg></div>'),
    'bendaharaku': ('<div class="gbr"><div class="struk"><div><span>Tagihan</span><span>Rp11.100.000</span></div><div><span>PPN dipungut</span><span>-Rp1.100.000</span></div>'
                    '<div><span>PPh 22</span><span>-Rp150.000</span></div><div><span>Dibayar</span><span>Rp9.850.000</span></div></div></div>'),
    'pangkatku': ('<div class="gbr"><div class="tangga"><span style="--t:34%">III/a</span><span style="--t:55%">III/b</span>'
                  '<span style="--t:77%">III/c</span><span style="--t:100%">III/d</span></div></div>'),
    'tanahku': ('<div class="gbr"><div class="bidang"><svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid meet"><path d="M22 128 54 18 262 10 298 138z"/>'
                '<text x="160" y="74" text-anchor="middle" style="font-size:25px">612 m²</text><text x="160" y="97" text-anchor="middle">43,7 tumbak</text>'
                '<circle cx="22" cy="128" r="6"/><circle cx="54" cy="18" r="6"/><circle cx="262" cy="10" r="6"/><circle cx="298" cy="138" r="6"/></svg></div></div>'),
}
# urutan dan ukuran kotak: 2 + 3 + 2 + 3
PAPAN = [('alatku', ' lebar'), ('hitungku', ' sedang'), ('siapcpns', ''), ('pasfotoku', ''), ('suratku', ''),
         ('psikotesku', ' sedang'), ('cvku', ' lebar'), ('bendaharaku', ''), ('pangkatku', ''), ('tanahku', '')]


def kop(utama=True):
    t = 'h1' if utama else 'p'
    return f"""<header class="atas">
  <{t} class="merek"><a href="/"><img src="/favicon.svg?v=2" alt="" width="38" height="38">Urusanku</a></{t}>
  <nav aria-label="Menu utama"><a href="/#daftar">Semua aplikasi</a><a class="dukung" href="{SAWERIA}" rel="noopener">Dukung</a></nav>
</header>"""


def isian(v_indeks):
    return f"""<form class="isian" role="search" action="/" onsubmit="return false">
  <div class="kalimat">
    <label for="cari">Saya mau</label>
    <div class="kotak-isi"><input id="cari" type="search" name="q" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"
      placeholder="kompres PDF" data-indeks="/cari.json?v={v_indeks}"
      role="combobox" aria-expanded="false" aria-controls="hasil" aria-autocomplete="list" aria-describedby="cari-bantu"><button class="tuju" id="tuju" type="button" aria-label="Buka alatnya"><img src="/alatku/assets/favicon.svg" alt=""></button></div>
  </div>
  <p class="isian-bantu" id="cari-bantu">Ketik urusanmu, alatnya langsung muncul.</p>
  <ul class="hasil" id="hasil" role="listbox" aria-label="Alat yang cocok" hidden></ul>
  <p class="hasil-kosong" id="hasil-kosong" hidden></p>
  <p class="lompat" id="hasil-status" role="status" aria-live="polite"></p>
</form>"""


def peluncur():
    return '<ul class="peluncur" aria-label="Aplikasi">' + ''.join(
        f'<li><a href="/{k}/"><img src="{APLIKASI[k][1]}" alt="" width="54" height="54">{e(APLIKASI[k][0])}</a></li>' for k, _ in PAPAN) + '</ul>'


def papan():
    out = []
    for k, ukuran in PAPAN:
        nama, ikon, desk, _, tautan = APLIKASI[k]
        li = ''.join(f'<li><a href="/{k}/{p}">{e(t)}</a></li>' for p, t in tautan)
        gbr = GAMBAR[k].replace('<div class="gbr', '<div aria-hidden="true" class="gbr', 1)
        out.append(f'<li class="kotak k-{k}{ukuran}"><h3><img src="{ikon}" alt="" width="44" height="44" loading="lazy"><a href="/{k}/">{e(nama)}</a></h3><p>{e(desk)}</p>{gbr}<ul aria-label="Alat di {e(nama)}">{li}</ul></li>')
    return '<ul class="papan">\n' + '\n'.join(out) + '\n</ul>'


# ---------- unggulan: editor video dengan contoh yang benar-benar jalan, lalu lima alat lain ----------
EF = json.load(open(os.path.join(_alatku, '_src', 'efek.json'), encoding='utf-8'))
JUMLAH_TEMPLATE = len(re.findall(r"^  t\('", open(os.path.join(_alatku, 'assets', 'template-video.js'), encoding='utf-8').read(), re.M))
JUMLAH_DESAIN = int(re.search(r'(\d+) template siap ubah', open(os.path.join(_alatku, 'desain-gambar.html'), encoding='utf-8').read()).group(1))
KLIP = 'pantai gunung kota sawah pasar kopi nasi kue bunga kucing pesawat wisuda nikah masjid produk anak konser hutan sepatu keluarga'.split()
# id template, nama, tulisan di garis waktu, efek, klip
CUPLIKAN = [
    ('tahunbaru', 'Selamat tahun baru', 'Selamat Tahun Baru', 'Kembang api', 'kota konser pantai keluarga'),
    ('jj-neon', 'JJ neon', 'night vibes', 'Tepi neon', 'konser kota sepatu pantai kucing bunga'),
    ('kilasbalik', 'Kilas balik setahun', 'Kilas Balik 2026', 'Zoom beat', 'gunung kopi anak sawah kue konser'),
    ('polaroid', 'Polaroid bertumpuk', 'kenangan manis', 'Cahaya jendela', 'pantai gunung kopi bunga kota sawah'),
    ('diskonbesar', 'Diskon besar', 'Promo Akhir Tahun', 'Konfeti', 'sepatu produk kopi nasi kue'),
    ('undangannikah', 'Undangan nikah', 'Siti & Ahmad', 'Kelopak putih', 'nikah bunga pantai produk'),
    ('pestaultah', 'Pesta ulang tahun', 'Selamat Ulang Tahun', 'Balon dan konfeti', 'kue anak bunga keluarga pantai'),
    ('kutipanmalam', 'Kutipan malam', 'Tidak apa-apa istirahat', 'Malam berbintang', 'kota pantai gunung'),
]
for _c in CUPLIKAN:
    for _x in ('webp', 'mp4'):
        assert os.path.exists(os.path.join(_alatku, 'contoh', 'tv', f'{_c[0]}.{_x}')), _c[0]


def gelombang(n=150):
    # batang gelombang suara; tingginya mengikuti pola empat ketukan
    d = []
    for i in range(n):
        k = i % 8
        t = (0.95, 0.5, 0.34, 0.62, 0.8, 0.42, 0.3, 0.55)[k] * (0.72 + 0.28 * ((i * 37 % 11) / 10))
        d.append(f'M{i * 6 + 2} {15 - 13 * t:.1f}v{26 * t:.1f}')
    return f'<svg viewBox="0 0 {n * 6} 30" preserveAspectRatio="none"><path d="{"".join(d)}"/></svg>'


def unggulan(v):
    a = CUPLIKAN[0]
    pilih = ''.join(
        f'<li><button type="button" data-t="{i}" data-judul="{e(j)}" data-efek="{e(ef)}" data-klip="{" ".join(str(KLIP.index(x)) for x in kl.split())}" aria-pressed="{"true" if not n else "false"}" title="{e(nm)}">'
        f'<img src="/alatku/contoh/tv/{i}.webp" alt="{e(nm)}" width="288" height="512" loading="lazy" decoding="async"></button></li>' for n, (i, nm, j, ef, kl) in enumerate(CUPLIKAN))
    klip = ''.join(f'<i style="--k:{KLIP.index(x)}"></i>' for x in (a[4].split() * 4)[:9])
    waktu = ''.join(f'<b>00:{n:02d}</b>' for n in range(12))
    G = '/aset/unggulan/'
    fan = ''.join(f'<img src="{G}desain-{n}.webp" alt="" width="360" height="450" loading="lazy" decoding="async">' for n in ('q-pastel', 'p-diskon', 'n-tahunbaru', 'i-ramadan', 'm-papan'))
    belah = ''.join(f'<i style="background-image:url({G}efek-{n}.webp)"></i>' for n in ('asli', 'glitch', 'neon', 'film'))
    dok = '<div class="hal"><b></b><i></i><i></i><i class="p"></i><u><s></s><s></s><s></s><s></s><s></s><s></s></u><i></i><i class="p"></i><em>PDF</em></div>'
    return f"""<section class="unggul" id="unggulan" aria-labelledby="unggul-judul">
  <h2 id="unggul-judul">Coba yang ini dulu</h2>
  <div class="ev" data-ev>
    <div class="ev-teks">
      <h3><a href="/alatku/edit-video.html" data-stat="unggul-editor">Editor video</a></h3>
      <p>Potong dan gabung klip, beri teks, musik, dan efek langsung di browser. Tidak perlu memasang aplikasi, dan videonya tidak diberi watermark.</p>
      <div class="ev-tombol"><a class="tombol" href="/alatku/edit-video.html" data-stat="unggul-editor">Buka editor</a><a class="tombol garis" href="/alatku/template-video.html" data-stat="unggul-template">Lihat {JUMLAH_TEMPLATE} template</a></div>
      <p class="ev-isi">Isinya {EF['efek']['n']} efek, {EF['transisi']['n']} transisi, {EF['filter']['n']} filter, dan {EF['judul']['n']} judul bergerak.</p>
    </div>
    <div class="ev-panggung">
      <a class="ev-layar" href="/alatku/template-video.html#{a[0]}" data-stat="unggul-cuplikan"><img src="/alatku/contoh/tv/{a[0]}.webp" alt="Contoh video {e(a[1])}" width="288" height="512"><span>Pakai template ini</span></a>
      <ul class="ev-pilih" aria-label="Contoh template lain">{pilih}</ul>
    </div>
    <div class="ev-garis" aria-hidden="true"><div class="ev-waktu">{waktu}</div><div class="ev-klip">{klip}</div><div class="ev-lapis"><b data-judul>{e(a[2])}</b><b data-efek>Efek {e(a[3])}</b></div><div class="ev-suara">{gelombang()}</div><span class="ev-jarum"></span></div>
  </div>
  <ul class="papan u-papan">
    <li class="kotak lebar uk-desain"><h3><a href="/alatku/desain-gambar.html" data-stat="unggul-desain">Studio desain gambar</a></h3><p>{JUMLAH_DESAIN} template poster, feed, undangan, menu, sertifikat, dan logo. Ganti tulisannya, lalu simpan PNG atau PDF.</p><div class="gbr kipas" aria-hidden="true">{fan}</div></li>
    <li class="kotak sedang uk-hapus"><h3><a href="/alatku/hapus-background.html" data-stat="unggul-hapus">Hapus background</a></h3><p>Latar foto hilang sendiri, hasilnya PNG transparan.</p><div class="gbr" aria-hidden="true"><div class="geserlat"><img src="{G}potong-asli.webp" alt="" width="640" height="640" loading="lazy" decoding="async"><img class="jadi" src="{G}potong-jadi.webp" alt="" width="640" height="640" loading="lazy" decoding="async"><s></s></div></div></li>
    <li class="kotak uk-stiker"><h3><a href="/alatku/buat-stiker.html" data-stat="unggul-stiker">Stiker WhatsApp</a></h3><p>Foto kucing, anak, atau wajah teman jadi stiker bergaris putih.</p><div class="gbr obrol" aria-hidden="true"><b>Kamu di mana?</b><img src="{G}stiker.webp" alt="" width="420" height="420" loading="lazy" decoding="async"></div></li>
    <li class="kotak uk-efek"><h3><a href="/alatku/efek-foto.html" data-stat="unggul-efek">Efek foto</a></h3><p>Satu foto, {EF['efek']['n']} efek dan {EF['filter']['n']} filter. Yang bergerak bisa disimpan jadi video.</p><div class="gbr belah" aria-hidden="true">{belah}</div></li>
    <li class="kotak uk-word"><h3><a href="/alatku/pdf-ke-word.html" data-stat="unggul-word">PDF ke Word</a></h3><p>Susunan halaman, tabel, dan gambarnya dipertahankan, tulisannya bisa diubah lagi.</p><div class="gbr dok" aria-hidden="true">{dok}{dok.replace('<em>PDF</em>', '<em>DOCX</em>').replace('<i></i><i></i>', '<i></i><i class="kursor"></i>', 1)}</div></li>
  </ul>
</section>"""


KAKI = f"""<footer class="kaki">
  <p class="pembuat">Created by Rahmat Ridhatullah</p>
  <p>Kunjungan dihitung tanpa cookie lewat GoatCounter: hanya alamat halaman, judul, situs perujuk, ukuran layar, dan alat yang dipakai. Tombol suka, komentar, kata pencarian yang tidak ketemu, dan catatan galat disimpan di Google Sheets milik pembuat situs, tanpa nama kecuali kamu menulisnya.</p>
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
{kanonik}<meta name="author" content="Rahmat Ridhatullah">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0e1120" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="/ikon-180.png?v=2">
<link rel="preload" href="/aset/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/aset/hub.css?v={v_css}">
{tambahan}</head>"""


def halaman_induk(v):
    judul = 'Urusanku: Aplikasi Web Gratis untuk PDF, Surat, CV, Gaji, dan CPNS'
    desk = ('Aplikasi web gratis berbahasa Indonesia: kompres PDF, buat surat dan CV, ganti latar pas foto, '
            'hitung gaji, pajak, dan THR, simulasi CAT CPNS, latihan psikotes, dan ratusan alat lain. Tanpa daftar.')
    ld = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebSite', '@id': DASAR + '/#situs', 'url': DASAR + '/', 'name': 'Urusanku', 'alternateName': ['urusanku.id', 'Aplikasi web gratis berbahasa Indonesia'],
         'inLanguage': 'id', 'creator': {'@type': 'Person', 'name': 'Rahmat Ridhatullah'}},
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
    sering = ''.join(f'<li><a href="/{p}">{e(t)}</a></li>' for p, t in SERING)
    return kepala(judul, desk, f'<link rel="canonical" href="{DASAR}/">\n', v['css'], og) + f"""
<body>
<a class="lompat" href="#daftar">Langsung ke daftar aplikasi</a>
<div class="wadah">
{kop(True)}
<main>
{isian(v['indeks'])}
<ul class="sering" aria-label="Sering dicari">{sering}</ul>
{peluncur()}
{unggulan(v)}
<section class="daftar" id="daftar" aria-labelledby="daftar-judul">
  <h2 id="daftar-judul">Atau pilih aplikasinya</h2>
{papan()}
</section>
<p class="janji">Semua gratis dan tanpa daftar. Berkas dan isianmu <mark>diolah di perangkatmu sendiri</mark>, tidak diunggah ke server.</p>
<p>Setiap aplikasi bisa dipasang di HP: buka aplikasinya, lalu pilih Tambahkan ke layar utama. Kalau terbantu, kamu bisa mendukung lewat <a href="{SAWERIA}" rel="noopener">Saweria</a>.</p>
</main>
{KAKI}
</div>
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
<div class="wadah">
{kop(False)}
<main>
<section class="hilang" aria-labelledby="hilang-judul">
  <h1 id="hilang-judul">Halaman tidak ditemukan</h1>
  <p>Alamat <code id="alamat-salah"></code> tidak ada. Mungkin salah ketik atau halamannya sudah pindah. Cari alatnya di bawah, atau buka <a href="/">halaman utama</a>.</p>
</section>
{isian(v['indeks'])}
{peluncur()}
</main>
{KAKI}
</div>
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
