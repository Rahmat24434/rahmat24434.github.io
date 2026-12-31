"""Membangun halaman induk urusanku.id (Urusanku).

Menghasilkan index.html, 404.html, cari.json (indeks pencarian lintas situs dari sitemap
setiap aplikasi), sitemap.xml, dan robots.txt.

Pakai:  python3 _src/baca/build_baca.py              (Ruang Baca, bagian dari repo ini; jalankan lebih dulu bila isinya berubah)
        python3 _src/build.py <folder-induk-repo-aplikasi>
        (folder yang berisi alatku-repo/ dan situs/<aplikasi>/)"""
import datetime
import hashlib
import html
import json
import os
import random
import re
import subprocess
import sys
import tempfile
from urllib.parse import quote

sys.dont_write_bytecode = True
import urusan as U

DASAR = 'https://urusanku.id'
AKAR_HUB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AKAR_REPO = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(AKAR_HUB)
CABANG = ['tabalong', 'pemrograman', 'perbaikan', 'baca', 'buku', 'makalah', 'lagu', 'loker', 'kodepos', 'undangan', 'sim', 'dokumen', 'hapus-akun', 'etalase']  # bagian yang tinggal di repo ini
FOLDER = {'alatku': 'alatku-repo', **{c: os.path.join(AKAR_HUB, c) for c in CABANG}}
SAWERIA = 'https://saweria.co/raditsalju'
_alatku = os.path.join(AKAR_REPO, 'alatku-repo')
_bk = json.load(open(os.path.join(AKAR_HUB, 'buku', 'aset', 'katalog.json'), encoding='utf-8'))['b']
_pb = json.load(open(os.path.join(AKAR_HUB, '_src', 'perbaikan', 'daftar.json'), encoding='utf-8'))  # {panduan, langkah, cadang, perangkat, kunci}
_bc = json.load(open(os.path.join(AKAR_HUB, 'baca', 'aset', 'jumlah.json'), encoding='utf-8'))  # {cerita, komik}
JUMLAH_ALAT = int(re.search(r'(\d+) alat online gratis', open(os.path.join(_alatku, 'README.md'), encoding='utf-8').read()).group(1))

# kode, nama, ikon, deskripsi, kata kunci pencarian, tautan utama
APLIKASI = {
    'alatku': ('Alatku', '/alatku/assets/favicon.svg',
               f'{JUMLAH_ALAT} alat: edit video, template video, desain gambar, hapus objek di foto, stiker WA, kompres dan ubah PDF, kasir, template Excel, sampai game ringan.',
               'pdf kompres gabung pisah word jpg foto gambar tanda tangan qr terbilang zip rar 7z watermark kata sandi umur persen diskon alat kalkulator undian waktu tes teks edit video editor desain poster undangan sertifikat stiker caption hashtag bio konten medsos instagram tiktok youtube subtitle musik efek suara template capcut jedag jedug transkrip kasir excel game cuaca gempa catatan koordinat',
               [('kompres-pdf.html', 'Kompres PDF'), ('word-ke-pdf.html', 'Word ke PDF'), ('edit-video.html', 'Edit video'), ('hapus-objek.html', 'Hapus objek foto'),
                ('transkrip-audio.html', 'Audio ke teks'), ('kasir-gratis.html', 'Kasir'), ('game-online.html', 'Game'), ('', 'Semua alat')]),
    'desainku': ('Desainku', '/alatku/assets/ikon-desainku.svg',
                 'Studio desain grafis untuk presentasi, poster, undangan, dokumen, dan papan tulis, lengkap dengan template Indonesia.',
                 'desain design grafis gambar canva template poster feed story undangan kartu nama logo spanduk banner infografis presentasi slide edit ppt powerpoint pptx carousel dokumen proposal planner mockup papan tulis mind map peta pikiran diagram',
                 [('buat-presentasi.html', 'Presentasi'), ('edit-ppt.html', 'Edit PPT'), ('buat-poster.html', 'Poster'), ('buat-undangan.html', 'Undangan'), ('buat-infografis.html', 'Infografis'),
                  ('template-dokumen.html', 'Dokumen'), ('papan-tulis.html', 'Papan tulis'), ('mockup-desain.html', 'Mockup')]),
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
                    'pajak bendahara ppn pph 22 23 21 honorarium perjalanan dinas sbm uang harian penginapan taksi makan minum katering konstruksi spj pertanggungjawaban kwitansi belanja',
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
                   'Program latihan harian sampai hari tes, 52 latihan psikotes, dan simulasi untuk pabrik, bank, kasir, admin, dan BUMN.',
                   'psikotes kraepelin pauli deret angka hitungan verbal logika wartegg ketelitian tes kerja koran ist iq gambar kepribadian disc konsentrasi buta warna program jadwal harian pabrik bank kasir admin bumn excel',
                   [('program-latihan/', 'Program latihan harian'), ('tes-kraepelin/', 'Tes Kraepelin'), ('simulasi-psikotes/', 'Simulasi psikotes'), ('psikotes-operator-pabrik/', 'Operator pabrik'),
                    ('psikotes-bank/', 'Bank'), ('tes-kepribadian/', 'Tes kepribadian')]),
    'loker': ('Loker', '/loker/favicon.svg',
              'Lowongan kerja di 514 kabupaten dan kota lewat situs resminya, pemeriksa loker palsu, latihan interview, dan catatan lamaran.',
              'lowongan kerja loker info karir karier pekerjaan melamar rekrutmen recruitment bumn cpns magang freelance part time disnaker karirhub jobstreet wfh',
              [('', 'Info lowongan kerja'), ('rekrutmen-resmi/', 'Rekrutmen resmi'), ('cek-loker-palsu/', 'Cek loker palsu'), ('latihan-interview/', 'Latihan interview'), ('catatan-lamaran/', 'Catatan lamaran'),
               ('posisi/lulusan-sma-smk/', 'Lulusan SMA dan SMK')]),
    'undangan': ('Undangan', '/undangan/favicon.svg',
                 'Undangan digital dengan nama tamu, peta, musik, dan konfirmasi WhatsApp. Ada 24 tema untuk nikah, ulang tahun, aqiqah, dan khitanan.',
                 'undangan digital online website nikah pernikahan ultah gratis tamu rsvp walimah acara pesta',
                 [('', 'Undangan digital'), ('buat/', 'Buat undangan'), ('pernikahan/', 'Undangan nikah'), ('ulang-tahun/', 'Ulang tahun'), ('aqiqah/', 'Aqiqah'), ('ceklis-nikah/', 'Ceklis nikah'), ('biaya-nikah/', 'Anggaran nikah')]),
    'sim': ('Ujian SIM', '/sim/favicon.svg',
            'Latihan ujian teori SIM C dan SIM A: 75 soal bergambar gerak, 174 rambu dengan artinya, marka jalan, biaya, dan denda tilang.',
            'ujian teori sim c sim a soal latihan simulasi rambu lalu lintas marka jalan persepsi bahaya tilang satpas motor mobil',
            [('', 'Latihan ujian SIM'), ('ujian-sim-c/', 'Ujian SIM C'), ('ujian-sim-a/', 'Ujian SIM A'), ('rambu/', 'Arti rambu'), ('tes-rambu/', 'Tebak rambu'), ('biaya-syarat/', 'Biaya SIM')]),
    'dokumen': ('Urus Dokumen', '/dokumen/favicon.svg',
                'Syarat, biaya, dan langkah mengurus KTP, KK, akta, paspor, SKCK, STNK, sertifikat, dan izin usaha. Ceklisnya mengikuti keadaanmu.',
                'syarat cara mengurus bikin buat urus surat dokumen ktp kk akta paspor skck stnk sertifikat npwp nib disdukcapil samsat imigrasi kua hilang',
                [('', 'Urus dokumen'), ('ktp-hilang/', 'KTP hilang'), ('paspor/', 'Paspor'), ('skck/', 'SKCK'), ('akta-kelahiran/', 'Akta kelahiran'), ('balik-nama-kendaraan/', 'Balik nama motor'), ('dompet-hilang/', 'Dompet hilang')]),
    'kodepos': ('Kode Pos', '/kodepos/favicon.svg',
                'Kode pos 83.762 desa dan kelurahan, bisa dicari dari nama atau dari angkanya.',
                'kode pos kodepos zip code alamat desa kelurahan kecamatan kiriman paket ekspedisi ongkir cek',
                [('', 'Cari kode pos'), ('dki-jakarta/', 'Kode pos Jakarta'), ('jawa-barat/', 'Jawa Barat'), ('jawa-tengah/', 'Jawa Tengah'), ('jawa-timur/', 'Jawa Timur')]),
    'baca': ('Ruang Baca', '/baca/favicon.svg',
             f'{_bc["cerita"]} cerita rakyat, fabel, dan dongeng yang bisa dibacakan, komik asli, serta pembaca EPUB dan PDF dengan stabilo.',
             'baca buku membaca bacaan cerita dongeng komik novel ebook epub pdf perpustakaan literasi rak anak cerpen',
             [('komik/', 'Komik'), ('cerita-rakyat/', 'Cerita rakyat'), ('dongeng-sebelum-tidur/', 'Dongeng sebelum tidur'), ('pembaca/', 'Pembaca buku'),
              ('buat-komik/', 'Buat komik'), ('tes-kecepatan/', 'Tes kecepatan membaca'), ('jurnal/', 'Jurnal membaca')]),
    'buku': ('Toko Buku', '/buku/favicon.svg',
             f'{len(_bk)} buku gratis dibaca sampai tamat: novel klasik, detektif, petualangan, buku anak, filsafat, dan buku lama Indonesia.',
             'buku novel ebook baca gratis toko buku gramedia perpustakaan pdf epub detektif sherlock romantis horor sastra klasik kartini chairil anwar buku sekolah kurikulum merdeka resep',
             [('', 'Toko buku'), ('indonesia/', 'Buku lama Indonesia'), ('kategori/detektif/', 'Detektif'), ('kategori/romansa/', 'Kisah cinta'), ('kategori/anak/', 'Buku anak'), ('sekolah/', 'Buku sekolah')]),
    'makalah': ('Cari Makalah', '/makalah/favicon.svg',
                'Cari jurnal Indonesia dan makalah dunia yang boleh dibaca lengkap, lengkap dengan abstrak, PDF, dan kutipan APA.',
                'jurnal makalah artikel ilmiah skripsi tesis referensi penelitian pdf sinta garuda google scholar doaj daftar pustaka kutipan',
                [('', 'Cari jurnal dan makalah'), ('pendidikan/', 'Jurnal pendidikan'), ('kesehatan/', 'Jurnal kesehatan'), ('manajemen/', 'Jurnal manajemen'), ('hukum/', 'Jurnal hukum')]),
    'tabalong': ('Keliling Tabalong', '/tabalong/favicon.svg',
                 'Game gratis di peta Kabupaten Tabalong yang sebenarnya. Jaga warung, jelajahi 131 desa, memancing, main catur, dan bangun rumah.',
                 'game tabalong permainan simulator simulasi warung kasir jelajah keliling peta tanjung kalimantan selatan banjar wisata memancing catur harvest moon open world motor truk',
                 [('', 'Game Keliling Tabalong'), ('wisata/', 'Tempat wisata Tabalong'), ('cara-main/', 'Cara main')]),
    'pemrograman': ('Kodingku', '/pemrograman/favicon.svg',
                    'Belajar 45 bahasa pemrograman dari nol: Python, JavaScript, Java, C++, PHP, dan lainnya. Contohnya langsung dijalankan, latihannya diperiksa otomatis.',
                    'belajar bahasa pemrograman koding coding ngoding programming program tutorial kursus w3schools petani kode python javascript java c c++ cpp php html css sql kotlin go golang rust swift dart flutter ruby r pascal lua bash visual basic vb assembly compiler online kompilator editor ide algoritma',
                    [('', 'Belajar bahasa pemrograman'), ('python/', 'Python'), ('html/', 'HTML'), ('javascript/', 'JavaScript'), ('java/', 'Java'), ('cpp/', 'C++'), ('php/', 'PHP'), ('editor/', 'Editor kode online'), ('pilih/', 'Bantu memilih bahasa')]),
    'lagu': ('Lagu Gratis', '/lagu/favicon.svg',
             'Cari, dengarkan, dan unduh MP3 yang memang dibagikan musisinya: pop, akustik, lofi, backsound, lagu daerah, dan album musisi Indonesia.',
             'lagu musik mp3 download unduh dengar putar gratis streaming spotify joox backsound no copyright instrumental karaoke lofi akustik piano indonesia raya daerah gamelan klasik netlabel',
             [('', 'Cari lagu'), ('backsound/', 'Backsound video'), ('indonesia/', 'Musisi Indonesia'), ('daerah/', 'Lagu daerah'), ('indonesia-raya/', 'Indonesia Raya')]),
    'hapus-akun': ('Hapus Akun', '/hapus-akun/favicon.svg',
                   'Cara menghapus akun di 2.698 aplikasi dan situs, lengkap dengan tautan resmi, masa tunggu, dan surat permintaannya.',
                   'hapus akun permanen tutup akun nonaktifkan delete account justdelete.me instagram facebook tiktok whatsapp telegram shopee tokopedia dana gojek google data pribadi privasi',
                   [('', 'Cari layanan'), ('instagram/', 'Instagram'), ('facebook/', 'Facebook'), ('tiktok/', 'TikTok'), ('whatsapp/', 'WhatsApp'), ('surat/', 'Surat permintaan')]),
    'perbaikan': ('Bengkel Sendiri', '/perbaikan/favicon.svg',
                  f'{_pb["panduan"]} panduan bergambar untuk memperbaiki barang rusak: kipas angin, mesin cuci, keran, motor, HP, dan laptop. Barangnya bisa dibongkar dalam 3D.',
                  'perbaikan perbaiki memperbaiki betulkan servis service reparasi bengkel rusak mati total bocor mampet panduan tutorial bongkar pasang suku cadang sparepart teknisi tukang listrik elektronik',
                  [('', 'Perbaiki barang rusak'), ('kipas-angin/', 'Kipas angin'), ('mesin-cuci/', 'Mesin cuci'), ('keran/', 'Keran menetes'), ('motor/', 'Motor'), ('hp/', 'HP'), ('laptop/', 'Laptop'), ('suku-cadang/', 'Suku cadang')]),
    'pangkatku': ('Pangkatku', '/pangkatku/assets/img/favicon.svg',
                  'Angka kredit jabatan fungsional, kenaikan pangkat, gaji berkala, tabel gaji, dan pensiun PNS.',
                  'angka kredit pak jabatan fungsional pangkat golongan kgb gaji berkala tabel gaji pensiun nip skp e kinerja ukom ujian dinas',
                  [('', 'Hitung angka kredit'), ('kenaikan-gaji-berkala/', 'Gaji berkala'), ('tabel-gaji-pns/', 'Tabel gaji PNS'),
                   ('cek-nip/', 'Cek NIP')]),
}
KELOMPOK = [
    ('Dokumen dan berkas', ['alatku', 'desainku', 'suratku', 'cvku', 'pasfotoku']),
    ('Belajar, bacaan, musik, dan game', ['tabalong', 'pemrograman', 'buku', 'baca', 'makalah', 'lagu']),
    ('Urusan harian', ['perbaikan', 'dokumen', 'undangan', 'kodepos', 'sim', 'hapus-akun']),
    ('Gaji, pajak, dan hitungan', ['hitungku', 'bendaharaku', 'tanahku']),
    ('Kerja, ASN, dan seleksi', ['loker', 'siapcpns', 'psikotesku', 'pangkatku']),
]
SERING = [('alatku/hitung-mundur-tahun-baru.html', 'tahun baru berapa hari lagi'), ('psikotesku/tes-kraepelin/', 'tes Kraepelin'), ('alatku/kompres-pdf.html', 'kompres PDF'),
          ('siapcpns/simulasi/', 'simulasi CAT CPNS'), ('dokumen/ktp-hilang/', 'KTP hilang'), ('sim/', 'latihan ujian SIM'), ('loker/', 'lowongan kerja'), ('undangan/', 'undangan digital'), ('buku/', 'baca buku gratis'), ('pemrograman/python/', 'belajar Python'), ('perbaikan/', 'perbaiki barang rusak'), ('kodepos/', 'cek kode pos'), ('baca/komik/', 'baca komik'), ('hitungku/kalkulator-thr.html', 'THR 2027'),
          ('suratku/kalender-2027/', 'kalender 2027'), ('pasfotoku/latar-merah/', 'pas foto latar merah'), ('alatku/cuaca-hari-ini.html', 'cuaca hari ini'), ('alatku/gempa-terkini.html', 'gempa hari ini'),
          ('baca/dongeng-sebelum-tidur/', 'dongeng sebelum tidur'), ('alatku/latihan-snbt.html', 'latihan UTBK'), ('alatku/cek-desil.html', 'cek desil'), ('alatku/denah-rumah.html', 'denah rumah'), ('alatku/template-excel.html', 'template Excel'), ('alatku/buat-stiker.html', 'stiker WA'), ('alatku/roda-undian.html', 'spin undian')]
URUT = [k for _, ks in KELOMPOK for k in ks]
# Desainku tinggal di folder Alatku, tetapi tampil sebagai aplikasi sendiri
RUMAH = {'desainku': ('alatku', 'desainku.html')}
HAL_DESAINKU = set('desainku desain-gambar buat-presentasi edit-ppt buat-infografis buat-carousel papan-tulis template-dokumen buat-planner mockup-desain thumbnail-youtube buat-quotes kartu-ucapan buat-poster buat-undangan buat-sertifikat daftar-menu template-story buat-logo kartu-nama buat-spanduk'.split())


def alamat(k, p=''):
    r = RUMAH.get(k)
    return f'/{r[0]}/{p or r[1]}' if r else f'/{k}/{p}'


UTAMA = {k: {p for p, _ in APLIKASI[k][4] if p} for k in APLIKASI}
for _p, _ in SERING:
    _k, _j = _p.split('/', 1)
    UTAMA[_k].add(_j)
UTAMA['pemrograman'] |= {'banding/', 'semua/'} | {x + '/' for x in U.BAHASA_KODING}
UTAMA['alatku'] |= UTAMA['desainku'] | {'desainku.html', 'fotoku.html', 'dimensiku.html'}

LEWATI = re.compile(r'(^|/)(ringkasan|tentang|privasi|kebijakan-privasi)(\.html|/)$')
DAERAH = re.compile(r'(jadwal-(imsakiyah-2027|sholat|salat)-(kabupaten|kota)-|pajak-kendaraan-[a-z]|umk-2027-[a-z]|perjalanan-dinas/[a-z])')

e = html.escape


def bersih(t):
    t = re.sub(r'<[^>]+>', ' ', t)
    return re.sub(r'\s+', ' ', html.unescape(t)).strip()


def kata(t):
    t = re.sub(r'\b([cf])#', r'\1sharp', re.sub(r'\bc\+\+', 'cpp', t.lower()))
    t = re.sub(r'([a-z])([0-9])', r'\1 \2', t)
    t = re.sub(r'([0-9])([a-z])', r'\1 \2', t)
    return set(re.sub(r'[^a-z0-9]+', ' ', t).split())


def kata_alatku():
    """Kata kunci tiap alat Alatku, diambil dari kartu di berandanya."""
    isi = open(os.path.join(_alatku, 'index.html'), encoding='utf-8').read()
    return {u: kata(html.unescape(k)) for u, k in re.findall(r'<a class="tool-card" href="([a-z0-9-]+\.html)" data-search="([^"]*)"', isi)}


BUANG = set('kodingku hitungku siapcpns cvku pasfotoku suratku psikotesku tanahku pangkatku bendaharaku contoh cara cek tabel terbaru praktis mudah cepat otomatis resmi siap'.split())
UMUM = set('dan atau di ke dari yang untuk dengan jadi satu dua tanpa lengkap sampai bisa ada juga serta lainnya hasil hitung online alat gratis'.split())


# Kata yang sering dipakai orang tetapi tidak ada di judul halamannya.
sys.path.insert(0, os.path.join(AKAR_HUB, '_src', 'dokumen'))
from data import DOK as _DOK  # noqa: E402
sys.path.pop(0)
sys.modules.pop('data', None)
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
        'program-latihan/': 'jadwal harian belajar persiapan target hari tes tanggal rutin pengingat rencana',
        'psikotes-operator-pabrik/': 'operator produksi garmen astra honda toyota manufaktur smk teknisi buruh karyawan',
        'psikotes-bank/': 'teller customer service cs bri bca mandiri bni odp frontliner perbankan',
        'psikotes-kasir-pramuniaga/': 'indomaret alfamart minimarket swalayan spg toko ritel crew store pramusaji',
        'psikotes-admin/': 'administrasi sekretaris tata usaha staf kantor data entry',
        'soal-hitungan-kasir/': 'kembalian diskon belanja struk toko',
        'soal-hitungan-bank/': 'bunga deposito kurs angsuran numerik',
        'soal-excel/': 'vlookup if sum countif rumus spreadsheet tes komputer',
        'tes-mengarsip/': 'filing urut abjad alfabet nomor surat kearsipan',
    },
    'suratku': {
        'surat-izin-tidak-masuk-kerja/': 'sakit absen cuti', 'surat-izin-sekolah/': 'sakit anak murid siswa', 'surat-pengunduran-diri/': 'resign keluar kerja', 'surat-kuasa/': 'bpkb bank pengambilan ijazah',
        'surat-keterangan/': 'domisili usaha paklaring', 'kuitansi/': 'kwitansi bukti pembayaran invoice tagihan', 'nota/': 'bon toko invoice tagihan faktur', 'notula-rapat/': 'notulen risalah', 'daftar-hadir/': 'absen absensi presensi',
        'surat-pengantar-rt/': 'rw kelurahan skck kk ktp nikah domisili sktm', 'surat-keterangan-usaha/': 'sku kur bank umkm warung desa', 'surat-keterangan-penghasilan/': 'gaji orang tua kip kuliah ukt beasiswa', 'surat-izin-keramaian/': 'polsek polisi hajatan pesta resepsi konser',
        'surat-peringatan/': 'sp teguran karyawan siswa hrd', 'surat-rekomendasi/': 'recommendation letter lpdp dosen atasan', 'surat-perintah-lembur/': 'spl overtime karyawan', 'surat-keputusan/': 'sk panitia pengurus kepala sekolah menimbang mengingat', 'berita-acara/': 'ba kejadian rapat musyawarah ujian pemusnahan',
        'surat-edaran/': 'pengumuman pemberitahuan libur', 'surat-balasan/': 'magang pkl penelitian jawaban', 'surat-pengantar/': 'dokumen berkas kiriman', 'surat-permohonan-magang/': 'pkl prakerin kerja praktik kp', 'surat-izin-penelitian/': 'skripsi observasi riset kampus',
        'surat-panggilan-orang-tua/': 'wali murid siswa bk', 'surat-pindah-sekolah/': 'mutasi siswa sd smp sma', 'surat-dispensasi/': 'lomba siswa izin', 'surat-somasi/': 'teguran tagih utang wanprestasi hukum', 'tanda-terima/': 'bukti serah terima barang dokumen',
        'surat-permohonan-cuti/': 'melahirkan tahunan', 'terbilang/': 'angka huruf rupiah', 'kalender-2027/': 'cetak pdf dinding libur',
    },
    'siapcpns': {
        'latihan/twk/': 'wawasan kebangsaan pancasila', 'latihan/tiu/': 'intelegensia umum silogisme deret', 'latihan/tkp/': 'karakteristik pribadi',
        'materi/uud-1945/': 'pasal amendemen undang undang dasar twk', 'materi/pancasila/': 'sila bpupki ppki', 'materi/sejarah-nasional/': 'proklamasi pahlawan tokoh perjanjian',
        'materi/rumus-tiu/': 'cara cepat persen silogisme deret', 'materi/kunci-tkp/': 'jawaban tips pelayanan',
        'simulasi/': 'tryout try out soal ujian', 'latihan/': 'soal kilat pembahasan',
    },
    'lagu': {
        'backsound/': 'backsound no copyright musik latar video youtube tiktok reels bebas hak cipta instrumen', 'indonesia/': 'album band indie netlabel frau silampukau white shoes bottlesmoker senyawa', 'daerah/': 'lagu tradisional nusantara ampar ampar pisang yamko rambe soleram janger karaoke minus one', 'indonesia-raya/': 'lagu kebangsaan upacara bendera instrumental stanza wr supratman mp3',
        'gamelan/': 'karawitan gending jawa sinden keraton', 'klasik/': 'mozart beethoven bach chopin fur elise canon pernikahan wisuda bayi', 'lofi/': 'musik belajar chill study', 'relaksasi/': 'musik tidur meditasi yoga bayi', 'akustik/': 'gitar', 'edm/': 'house techno dugem', 'backsound/ceria/': 'happy ukulele', 'backsound/sedih/': 'piano haru', 'backsound/semangat/': 'motivasi olahraga', 'backsound/sinematik/': 'epic trailer', 'backsound/presentasi/': 'corporate profil perusahaan', 'backsound/horor/': 'seram misteri',
    },
    'pemrograman': U.KUNCI_KODING,
    'hapus-akun': {'surat/': 'contoh surat permohonan hapus data pribadi uu pdp email', 'x-twitter/': 'twitter', 'google/': 'gmail android', 'dana/': 'dompet digital premium', 'garena/': 'free fire ff', 'jobstreet/': 'lamaran kerja'},
    'loker': {
        'rekrutmen-resmi/': 'bumn pertamina pln kai bri bca mandiri tni polri astra indomaret alfamart website asli luar negeri tki pmi', 'cek-loker-palsu/': 'penipuan lowongan scam modus hoaks', 'latihan-interview/': 'wawancara kerja pertanyaan jawaban hrd simulasi star cerita pengalaman', 'perkenalan-diri/': 'introduction tell me about yourself hrd wawancara contoh english', 'latihan-interview/pertanyaan-umum/': 'wawancara hrd kelebihan kekurangan gaji diharapkan', 'latihan-interview/bahasa-inggris/': 'english interview wawancara tell me about yourself', 'latihan-interview/pindah-kerja-phk/': 'alasan resign gap jeda cv',
        'catatan-lamaran/': 'tracker lacak status job', 'posisi/kerja-dari-rumah/': 'wfh remote online freelance sampingan', 'posisi/part-time/': 'paruh waktu mahasiswa sampingan', 'posisi/fresh-graduate/': 'lulusan baru internship mt', 'posisi/driver/': 'sopir ojol kurir paket',
        'posisi/admin/': 'administrasi online shop', 'posisi/satpam/': 'security gada pratama', 'posisi/it/': 'programmer developer web', 'posisi/operator-produksi/': 'pabrik garmen', 'posisi/barista/': 'waiter kafe cafe restoran crew',
    },
    'sim': {
        'ujian-sim-c/': 'tes teori sim motor latihan simulasi soal satpas e avis', 'ujian-sim-a/': 'tes teori sim mobil latihan simulasi soal satpas', 'soal-sim-c/': 'contoh soal kunci jawaban pdf motor', 'soal-sim-a/': 'contoh soal kunci jawaban pdf mobil',
        'persepsi-bahaya/': 'hazard perception tes video', 'rambu/': 'rambu rambu lalu lintas dan artinya gambar semua', 'rambu/peringatan/': 'kuning tikungan persimpangan', 'rambu/larangan/': 'merah dilarang parkir stop masuk putar balik s coret p coret', 'rambu/perintah/': 'biru wajib', 'rambu/petunjuk/': 'hijau cokelat papan',
        'marka-jalan/': 'garis putih kuning utuh putus putus zebra cross yellow box', 'tes-rambu/': 'kuis tebak gambar kartu hafalan flashcard anak', 'cetak-rambu/': 'poster gambar mewarnai lembar kerja lkpd print', 'ujian-praktik/': 'praktek lintasan huruf s angka 8 zigzag slalom', 'biaya-syarat/': 'bikin buat perpanjang harga pnbp usia tes psikologi bpjs', 'denda-tilang/': 'etle pasal helm stnk ponsel knalpot brong biaya',
    },
    'dokumen': {**{x['slug'] + '/': x['kata'] for x in _DOK}, 'dompet-hilang/': 'kecopetan dicopet ilang blokir atm', 'anak-lahir/': 'bayi baru lahir akta', 'keluarga-meninggal/': 'wafat meninggal dunia waris', 'umur-17/': 'ktp pertama 17 tahun', 'buka-usaha/': 'izin umkm pirt', 'beli-motor-bekas/': 'motor second mobil bekas', 'pindah-rumah/': 'pindahan alamat', 'setelah-menikah/': 'pasutri nikah kk'},
    'undangan': {
        'pernikahan/': 'nikah nikahan kawin resepsi akad walimatul ursy wedding kata kata wa contoh teks', 'ulang-tahun/': 'ultah birthday anak kata kata contoh', 'aqiqah/': 'akikah kelahiran bayi tasyakuran', 'khitanan/': 'sunatan khitan sunat walimatul khitan',
        'lamaran/': 'tunangan engagement', 'syukuran/': 'tasyakuran rumah baru haji umrah walimatus safar wisuda', 'buka-bersama/': 'bukber iftar ramadan puasa', 'halalbihalal/': 'halal bihalal lebaran idul fitri', 'pengajian/': 'tahlil tahlilan haul yasinan maulid isra miraj tabligh',
        'reuni/': 'alumni sekolah angkatan', 'acara/': 'rapat arisan peresmian perpisahan kerja bakti grand opening', 'ceklis-nikah/': 'checklist persiapan pernikahan syarat kua daftar n1 n2 n4 wedding planner', 'biaya-nikah/': 'budget pernikahan rincian katering dekorasi wedding', 'buat/': 'bikin membuat generator maker',
    },
    'baca': {
        'pembaca/': 'baca buka file ebook novel mobi azw cbz word docx txt reader stabilo catatan membaca buku digital',
        'komik/': 'buku baca manga manhwa webtoon komik strip lucu bergambar anak', 'buat-komik/': 'bikin membuat kartun strip balon kata dialog tokoh karakter',
        'tes-kecepatan/': 'kpm kem kata per menit efektif wpm', 'baca-cepat/': 'speed reading rsvp schulte', 'jurnal/': 'literasi harian sekolah paraf guru catatan pagi',
        'khatam/': 'quran juz ramadan khataman tadarus one day odoj target', 'flipbook/': 'pdf buku balik majalah katalog digital', 'gratis/': 'unduh download pdf novel sibi budi ipusnas perpustakaan digital manga jurnal ilmiah',
        'cerita-rakyat/': 'legenda nusantara dongeng daerah asal usul', 'fabel/': 'binatang hewan dongeng kancil', 'dongeng-sebelum-tidur/': 'anak bobo pengantar tidur suara', 'dongeng-dunia/': 'putri grimm andersen aesop',
        'cerita-pendek/': 'cerpen singkat baca', 'cerita-bahasa-inggris/': 'narrative text english story terjemahan', 'cerita-bahasa-jawa/': 'cerkak crita cekak', 'dongeng-sunda/': 'carita sakadang', 'cerita-islami/': 'kisah nabi rasul teladan',
        'cerita-sekolah-minggu/': 'alkitab kristen kisah yesus', 'cerita/': 'semua daftar dongeng baca buku cerpen', 'komik/awas-undangan-apk/': 'penipuan undangan pernikahan wa hacker', 'komik/bimo-dan-naya/': 'pendidikan karakter lingkungan sd',
        'komik/oyen-kucing-oren/': 'kucing oren lucu strip', 'komik/kancil-menyeberang-sungai/': 'fabel buaya', 'komik/lomba-lari-kura-kura/': 'fabel kelinci',
    },
}

KUNCI['perbaikan'] = _pb['kunci']  # keluhan yang ditangani tiap panduan


# kata tambahan untuk baris pencarian halaman utama satu bagian
KATA_BERANDA = {'tabalong': 'game permainan simulator warung peta kalimantan selatan', 'pemrograman': 'belajar bahasa pemrograman koding coding ngoding programming', 'lagu': 'download unduh mp3 musik gratis situs', 'hapus-akun': 'hapus tutup nonaktifkan delete akun medsos'}


# aplikasi Android berbayar di /etalase/: (id, nama, sebutan dan kata pencarian)
ETALASE = [
    {'id': 'kasira', 'nama': 'Kasira', 'cari': ('kasir Android', 'pos point of sale warung toko stok barang struk printer bluetooth barcode laba rugi kasbon offline apk demo'), 'ket': 'Kasir, stok, dan laba untuk warung dan toko. Aplikasi Android berbayar, bisa dicoba di browser.', 'ikon': 'shopping-cart'},
    {'id': 'cucira', 'nama': 'Cucira', 'cari': ('laundry Android', 'loundry cucian kiloan satuan nota status rak kasbon offline apk demo'), 'ket': 'Nota dan status cucian untuk laundry. Aplikasi Android berbayar, bisa dicoba di browser.', 'ikon': 'washing-machine'},
    {'id': 'kosira', 'nama': 'Kosira', 'cari': ('kos dan kontrakan Android', 'kost kosan kontrakan kamar penyewa tagihan sewa kuitansi meteran listrik offline apk demo'), 'ket': 'Kamar, penyewa, dan tagihan kos. Aplikasi Android berbayar, bisa dicoba di browser.', 'ikon': 'door-open'},
    {'id': 'montira', 'nama': 'Montira', 'cari': ('bengkel motor Android', 'servis sepeda motor mekanik sparepart suku cadang plat nomor komisi garansi nota offline apk demo'), 'ket': 'Nota servis, sparepart, dan komisi mekanik bengkel motor. Aplikasi Android berbayar, bisa dicoba di browser.', 'ikon': 'bike'},
    {'id': 'servira', 'nama': 'Servira', 'cari': ('servis HP Android', 'service handphone laptop elektronik konter teknisi tanda terima garansi imei nota offline apk demo'), 'ket': 'Tanda terima, biaya, dan garansi servis HP. Aplikasi Android berbayar, bisa dicoba di browser.', 'ikon': 'smartphone'},
]


def buat_indeks():
    situs = [[RUMAH[k][0] if k in RUMAH else k, APLIKASI[k][0], APLIKASI[k][1]] for k in URUT]
    i_desain = URUT.index('desainku')
    kunci = kata_alatku()
    baris = []
    for i, k in enumerate(URUT):
        if k in RUMAH:
            continue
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
                        baris.append([i, '', t, KATA_BERANDA.get(k, ''), 3])
                continue
            if jalur == 'desainku.html':
                # kata khusus (logo, presentasi, mockup) dibiarkan milik halamannya masing-masing
                baris.append([i_desain, jalur, 'Desainku', 'desain design grafis gambar canva template studio aplikasi', 2])
                continue
            isi = open(berkas, encoding='utf-8').read()
            h1 = re.search(r'<h1[^>]*>(.*?)</h1>', isi, re.S)
            judul = re.search(r'<title>(.*?)</title>', isi, re.S)
            label = U.HALAMAN['perbaikan'][jalur][0] if k == 'perbaikan' and jalur in U.HALAMAN['perbaikan'] else bersih(h1.group(1)) if h1 else ''
            if not label or len(label) > 70:
                label = re.split(r'\s[|—–]\s', bersih(judul.group(1)))[0] if judul else label
            semua = kata(re.sub(r'(index)?\.html$', '', jalur)) | (kunci.get(jalur, set()) - UMUM if k == 'alatku' else set())
            if jalur.startswith('umk-2027-'):  # nama kabupaten dan kota di tabel UMK
                semua |= kata(' '.join(re.findall(r'<t[dh][^>]*>\s*(?:<[^>]+>)*\s*(?:Kabupaten|Kota|Kab\.)\s([^<]{3,40})', isi)))
            if k == 'loker' and 'class="tb1 daerah"' in isi:  # nama kabupaten dan kota di halaman provinsi
                semua |= kata(' '.join(re.findall(r'<tr><td>(?:Kabupaten|Kota)(?: Administrasi)? ([^<]+)</td>', isi)))
            if k != 'alatku' and not DAERAH.search(jalur):
                semua |= (kata(bersih(judul.group(1)) if judul else '') - UMUM - BUANG) | kata(KUNCI.get(k, {}).get(jalur, ''))
            sisa = [w for w in sorted(semua - kata(label)) if w not in ('html', 'info', 'panduan') and (len(w) > 1 or w.isdigit())]
            r = [i_desain if k == 'alatku' and jalur[:-5] in HAL_DESAINKU else i, jalur, label, ' '.join(sisa)]
            if DAERAH.search(jalur) or k == 'kodepos' or k == 'buku' and jalur not in UTAMA['buku'] and not jalur.startswith(('kategori/', 'sekolah/')) or k == 'makalah' and jalur not in UTAMA['makalah'] or k == 'perbaikan' and jalur.startswith('suku-cadang/') and jalur != 'suku-cadang/' or k == 'lagu' and jalur.startswith('indonesia/') and jalur != 'indonesia/' or k == 'hapus-akun' and jalur not in UTAMA['hapus-akun'] or k == 'pemrograman' and jalur not in UTAMA['pemrograman'] or k == 'loker' and re.fullmatch(r'[a-z-]+/', jalur) and jalur not in UTAMA['loker'] and jalur != 'perkenalan-diri/':
                r.append(1)
            elif jalur in UTAMA.get(k, ()):
                r.append(2)
            baris.append(r)
    # aplikasi berbayar di etalase: bisa dicari, tetapi tidak dihitung sebagai alat gratis
    situs.append(['wallpaper', 'Wallpaper', '/wallpaper/aset/ikon.png'])
    baris.append([len(situs) - 1, '', 'Wallpaper HP 4K', 'walpaper gambar latar hp android iphone keren aesthetic lucu gelap amoled sasirangan batik nusantara islami abstrak gratis hd layar kunci', 3])
    baris.append([len(situs) - 1, 'tema/', 'Tema HP Android', 'theme thema launcher ikon icon pack jam widget samsung xiaomi oppo vivo realme infinix gratis ganti tampilan layar depan', 3])
    situs.append(['etalase', 'Etalase', '/etalase/favicon.svg'])
    baris.append([len(situs) - 1, '', 'Etalase aplikasi usaha', 'aplikasi android offline berbayar demo lisensi beli jual umkm bisnis usaha toko', 2])
    for a in ETALASE:
        baris.append([len(situs) - 1, a['id'] + '/', f"{a['nama']}, aplikasi {a['cari'][0]}", a['cari'][1], 2])
    # kategori ikut bisa dicari; alamatnya langsung di akar situs
    situs.append(['', 'Kategori', '/favicon.svg?v=3'])
    for u in U.URUSAN:
        baris.append([len(situs) - 1, u['slug'] + '/', u['nama'], '', 2])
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
GAMBAR['desainku'] = ('<div class="gbr"><svg class="lembaran" viewBox="0 0 324 150"><g><rect y="44" width="148" height="84" rx="5" fill="#0f3d2e"/><path d="M16 62h58M16 74h38" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M18 114v-14M34 114V92M50 114v-9" stroke="#c9f26b" stroke-width="9"/><circle cx="112" cy="86" r="22" fill="#c9f26b"/></g>'
                      '<g><rect x="168" y="7" width="70" height="122" rx="5" fill="#fff"/><circle cx="203" cy="42" r="19" fill="#ffd43b"/><path d="M168 129V96l22-20 20 18 14-11 14 12v34z" fill="#3338c9"/><rect x="164" y="3" width="78" height="130" fill="none" stroke="#3338c9" stroke-width="2.5"/><g fill="#fff" stroke="#3338c9" stroke-width="2.5"><circle cx="164" cy="3" r="5"/><circle cx="242" cy="3" r="5"/><circle cx="164" cy="133" r="5"/><circle cx="242" cy="133" r="5"/></g></g>'
                      '<g><rect x="260" y="64" width="64" height="64" rx="5" fill="#1c0f08"/><path d="M292 78l19 34h-38z" fill="#ff9fc0"/></g></svg></div>')


def punggung(ringkas=False):
    """Punggung buku yang bisa diketuk, memakai motif kain dari Ruang Baca."""
    o = []
    for n, (s, j, k, t) in enumerate(RAK_BUKU[:5] if ringkas else RAK_BUKU):
        dua = len(j) > 17
        g = f'--t:{t * 2 + (14 if ringkas else 0)}px;--l:{54 if dua else 46}px'
        o.append(f'<i class="punggung k-{k}" style="{g}"><span>{e(j)}</span></i>' if ringkas else f'<li><a class="punggung k-{k}" style="{g}" href="/baca/cerita/{s}/" data-stat="unggul-rak"><span>{e(j)}</span></a></li>')
    return ''.join(o)


# slug cerita, tulisan di punggung, motif kain, tinggi (100 = 200 px)
RAK_BUKU = [('malin-kundang', 'Malin Kundang', 'songket', 88), ('timun-mas', 'Timun Mas', 'kawung', 78), ('kancil-dan-buaya', 'Kancil dan Buaya', 'daun', 96), ('bulan-yang-mengantuk', 'Bulan yang Mengantuk', 'malam', 84),
            ('danau-toba', 'Asal-usul Danau Toba', 'ulos', 92), ('putri-junjung-buih', 'Putri Junjung Buih', 'sasirangan', 100), ('cinderella', 'Cinderella', 'bintang', 80), ('kisah-nabi-nuh', 'Kisah Nabi Nuh', 'arabes', 90),
            ('selat-bali', 'Asal-usul Selat Bali', 'poleng', 86), ('kelinci-dan-kura-kura', 'Kelinci dan Kura-Kura', 'daun', 98), ('putri-mandalika', 'Putri Mandalika', 'sasak', 82), ('keong-mas', 'Keong Mas', 'kawung', 74), ('roro-jonggrang', 'Roro Jonggrang', 'songket', 94)]
for _s, _, _k, _ in RAK_BUKU:
    assert os.path.exists(os.path.join(AKAR_HUB, 'baca', 'cerita', _s, 'index.html')), _s
sys.path.insert(0, os.path.join(AKAR_HUB, '_src', 'sim'))
from rambu import SEMUA as _RAMBU, svg as _svg_rambu  # noqa: E402
_rambu_svg = lambda i: _svg_rambu(next(r[4] for r in _RAMBU if r[1] == i), kls='g-rambu')
GAMBAR['loker'] = ('<div class="gbr g-loker"><p>Dicari <mark>admin</mark> di <mark>Banjarmasin</mark></p><ul><li><b>Kasir</b> Jujur, siap kerja sif.</li><li><b>Kurir</b> SIM C aktif.</li>'
                   '<li class="ya"><b>Lulusan SMA</b> Operator, kru toko.<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M86 9C58 -3 20 0 7 21C-7 46 1 86 35 96C63 103 97 93 99 57C101 28 82 6 44 4"/></svg></li><li><b>Guru les</b> Sabar dan jelas.</li></ul></div>')
GAMBAR['undangan'] = '<div class="gbr g-undangan">' + ''.join(f'<img src="/undangan/tema/{k}.webp" alt="" width="240" height="426" loading="lazy" decoding="async">' for k in ('melati', 'pesta', 'gunungan')) + '</div>'
GAMBAR['kodepos'] = ('<div class="gbr g-kodepos"><p>Mabu\'un<br>Kec. Murung Pudak<br>Kab. Tabalong</p><div>' + ''.join(f'<i>{n}</i>' for n in '71571') + '</div></div>')
GAMBAR['sim'] = '<div class="gbr g-sim">' + ''.join(f'<span>{_rambu_svg(i)}</span>' for i in ('tikungan-ganda-kiri', 'dilarang-parkir', 'wajib-lurus')) + '</div>'
GAMBAR['dokumen'] = '<div class="gbr g-dokumen"><p>Surat keterangan hilang</p><p>Fotokopi KK</p><p>Pas foto</p><b>Lengkap</b></div>'
GAMBAR['buku'] = '<div class="gbr g-buku">' + ''.join(f'<img src="/buku/sampul/{k}.webp" alt="" width="360" height="540" loading="lazy" decoding="async">' for k in ('petualangan-sherlock-holmes', 'habis-gelap-terbitlah-terang', 'romeo-dan-juliet')) + '</div>'
GAMBAR['makalah'] = '<div class="gbr g-makalah"><div><b>Dukungan sosial dan kesehatan mental remaja</b><i></i><i></i><i></i></div><span>Kesehatan</span></div>'
GAMBAR['lagu'] = '<div class="gbr g-lagu">' + ''.join(f'<i style="--k:{w};--t:{t};--h:P{h}">{e(n)}</i>' for n, w, t, h in (('Pop', '#ef2b6d', '#fff', 'Shrikhand'), ('Akustik', '#f47a1f', '#241300', 'Yellowtail'), ('Lo-fi', '#6552e0', '#fff', 'Titan'), ('Jazz', '#16316e', '#ffd56b', 'Limelight'), ('Rock', '#d4202c', '#fff', 'Anton'))) + '</div>'
GAMBAR['tabalong'] = '<div class="gbr g-tabalong"><img src="/tabalong/gbr/tugu-k.webp" alt="" width="900" height="1080" loading="lazy" decoding="async"></div>'
GAMBAR['pemrograman'] = '<div class="gbr g-koding">' + ''.join(f'<i style="--a:{a};--b:{b}"><b>{t}</b></i>' for t, a, b in (('Py', '#88dbaa', '#4fa877'), ('JS', '#ff9c7d', '#cf6a4b'), ('Java', '#8dbfff', '#588fd6'), ('C++', '#c6d0d9', '#94a2af'), ('PHP', '#ff9c7d', '#cf6a4b'), ('Lua', '#ffd05a', '#d29d24'), ('Hs', '#cbb2ff', '#9878d8'), ('SQL', '#88dbaa', '#4fa877'))) + '</div>'
GAMBAR['hapus-akun'] = '<div class="gbr g-hapus"><i class="a"><b>Akun lama</b><u>4471 2093</u></i><i class="b"></i></div>'
GAMBAR['perbaikan'] = '<div class="gbr g-perbaikan"><img src="/perbaikan/g/kipas-angin/isi.webp" alt="" width="960" height="720" loading="lazy" decoding="async"></div>'
GAMBAR['baca'] = f'<div class="gbr g-baca">{punggung(True)}</div>'
# urutan dan ukuran kotak: 2 + 3 + 2 + 3 + 2 + 3 + 2 + 3 + 2
PAPAN = [('alatku', ' lebar'), ('hitungku', ' sedang'), ('siapcpns', ''), ('pasfotoku', ''), ('suratku', ''), ('psikotesku', ' sedang'), ('buku', ' lebar'), ('baca', ''), ('makalah', ''), ('dokumen', ''),
         ('lagu', ' lebar'), ('loker', ' sedang'), ('tabalong', ''), ('sim', ''), ('kodepos', ''), ('hapus-akun', ''), ('undangan', ''), ('pemrograman', ''), ('perbaikan', ''), ('tanahku', ''), ('bendaharaku', ''), ('pangkatku', ''), ('desainku', ' lebar'), ('cvku', ' sedang')]


# ---------- bahan gambar: cuplikan editor video, jenis desain, dan kotak contoh ----------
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


# Desainku: kode, nama jenis, id template, nama template, lebar, tinggi
JENIS_DESAIN = [
    ('presentasi', 'Presentasi', 'pr-usaha', 'Proposal usaha', 1920, 1080),
    ('undangan', 'Undangan', 'd2-nikahbiru', 'Undangan nikah biru', 1080, 1350),
    ('spanduk', 'Spanduk', 'b2-wisuda', 'Spanduk wisuda', 3000, 1000),
    ('story', 'Story', 's2-testi', 'Story testimoni', 1080, 1920),
    ('kartu', 'Kartu nama', 'k-terang', 'Kartu nama terang', 1063, 650),
    ('poster', 'Poster', 'f2-bazar', 'Bazar UMKM', 1080, 1350),
    ('sertifikat', 'Sertifikat', 'c2-emas', 'Penghargaan hitam emas', 1754, 1240),
    ('infografis', 'Infografis', 'if-data', 'Data dalam grafik', 1080, 2000),
]
JUMLAH_HURUF = int(re.search(r'(\d+) huruf<', open(os.path.join(_alatku, 'desainku.html'), encoding='utf-8').read()).group(1))
for _j in JENIS_DESAIN:
    assert os.path.exists(os.path.join(AKAR_HUB, 'aset', 'unggulan', f'dk-{_j[0]}.webp')), _j[0]


def lembar_ljk():
    """Lembar jawaban kecil dengan bingkai kamera, digambar sebagai SVG."""
    isi, o = 'BDACBADCAB', ['<rect x="38" y="6" width="224" height="196" rx="8" fill="#fff"/>']
    for sudut in ((46, 14), (240, 14), (46, 180), (240, 180)):
        o.append(f'<rect x="{sudut[0]}" y="{sudut[1]}" width="14" height="14" fill="#111"/>')
    for n, k in enumerate(isi):
        x0, y = 72 + (n // 5) * 92, 44 + (n % 5) * 27
        o.append(f'<text x="{x0 - 6}" y="{y + 4}" text-anchor="end" font-size="11" font-weight="700" fill="#33415c">{n + 1}</text>')
        for j, h in enumerate('ABCD'):
            nyala = h == k
            o.append(f'<circle cx="{x0 + 8 + j * 17}" cy="{y}" r="6.6" fill="{"#1c2331" if nyala else "none"}" stroke="#7b879c" stroke-width="1.2"/>')
    o.append('<path d="M20 34V-4H58M242 -4h38v38M280 176v38h-38M58 214H20v-38" fill="none" stroke="#17a34a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')
    o.append('<rect x="232" y="84" width="66" height="36" rx="12" fill="#17a34a"/><text x="265" y="109" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">87,5</text>')
    return '<svg viewBox="12 -12 288 234">' + ''.join(o) + '</svg>'


def roda():
    # roda undian delapan nama
    from math import cos, pi, sin
    warna = ['#ff6b57', '#ffd43b', '#1fa391', '#7c5cff', '#ff8ec3', '#2f7cf6', '#4fc163', '#ff9f43']
    nama = ['Rina', 'Budi', 'Sari', 'Joko', 'Dewi', 'Andi', 'Putri', 'Eko']
    d = ''
    for i in range(8):
        a, b = (i - 0.5) * pi / 4, (i + 0.5) * pi / 4
        d += f'<path d="M0 0L{150 * cos(a):.1f} {150 * sin(a):.1f}A150 150 0 0 1 {150 * cos(b):.1f} {150 * sin(b):.1f}z" fill="{warna[i]}"/>'
        d += f'<text transform="rotate({i * 45 + 180})" x="-136" y="8"{"" if i in (1, 4, 6, 7) else " fill=\"#fff\""}>{nama[i]}</text>'
    return f'<svg viewBox="-172 -160 332 320"><g class="putar">{d}<circle r="150" fill="none" stroke="#fff" stroke-width="7"/></g><circle r="27" fill="#fff"/><circle r="9" fill="#2b1d00"/><path d="M-172 -17v34l34-17z" fill="#2b1d00" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>'


def jendela_hujan():
    """Kucing duduk di ambang jendela saat hujan malam. Hujannya digerakkan CSS."""
    import random
    r = random.Random(11)
    lampu = ''.join(f'<circle cx="{r.randint(34, 266)}" cy="{r.randint(62, 132)}" r="{r.choice([5, 7, 9, 12])}" fill="{r.choice(["#ffb65c", "#ff8f6b", "#8fd0ff", "#ffd98a"])}" opacity="{r.choice([".28", ".4", ".5"])}"/>' for _ in range(22))
    garis = lambda: ''.join(f'M{r.randint(26, 272)} {r.randint(-150, 140)}l-3 {r.randint(11, 20)}' for _ in range(74))
    tetes = ''.join(f'<ellipse cx="{r.randint(34, 266)}" cy="{r.randint(18, 128)}" rx="1.7" ry="2.4" fill="#dcebff" opacity=".7"/>' for _ in range(20))
    return ('<svg viewBox="0 0 300 186"><defs><linearGradient id="jh-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1730"/><stop offset="1" stop-color="#33527f"/></linearGradient><clipPath id="jh-k"><path d="M30 10h114v132H30zM156 10h114v132H156z"/></clipPath></defs>'
            '<rect x="20" width="260" height="152" rx="6" fill="#f3e4cf"/><g clip-path="url(#jh-k)"><path d="M30 10h240v132H30z" fill="url(#jh-l)"/>'
            '<path d="M30 142V104h22V88h20v26h16V76h26v38h18V98h28v22h14V84h22v24h20V92h26v18h28v32z" fill="#0b1426" opacity=".75"/>' + lampu
            + f'<g class="tetes" stroke="#cfe2ff" stroke-width="1.5" stroke-linecap="round" opacity=".62"><path d="{garis()}"/></g>' + tetes + '</g>'
            '<rect x="6" y="148" width="288" height="15" rx="4" fill="#d99a58"/><rect x="14" y="163" width="272" height="7" fill="#a96d33"/>'
            '<path d="M54 122h30v19a7 7 0 0 1-7 7H61a7 7 0 0 1-7-7z" fill="#fff"/><path d="M84 127h5a6 6 0 0 1 0 12h-5" fill="none" stroke="#fff" stroke-width="4"/><path d="M63 115c-4-6 4-8 0-15M74 115c-4-6 4-8 0-15" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>'
            '<path d="M225 145c22 1 30 10 27 22-2 8-11 8-12 1" fill="none" stroke="#f08a32" stroke-width="10" stroke-linecap="round"/><path d="M180 150c-7-31 5-57 26-57s33 26 26 57z" fill="#f08a32"/>'
            '<path d="M188 74l-4-22 17 10M224 74l4-22-17 10" fill="#f08a32"/><circle cx="206" cy="80" r="22" fill="#f08a32"/>'
            '<path d="M206 60v11M197 62l1 9M215 62l-1 9M192 112q14 7 28 0M189 126q17 8 34 0" fill="none" stroke="#c4611a" stroke-width="4" stroke-linecap="round"/></svg>')


def petak_iuran():
    """Contoh lima bulan iuran empat rumah. Angka 0 berarti belum bayar."""
    b = [('Pak Adi', '11111'), ('Bu Ratna', '11101'), ('Pak Joko', '11111'), ('Bu Wulan', '10110')]
    kepala = '<span></span>' + ''.join(f'<i>{x}</i>' for x in ('Jan', 'Feb', 'Mar', 'Apr', 'Mei'))
    return '<div class="petak">' + kepala + ''.join(f'<span>{n}</span>' + ''.join('<b></b>' if c == '1' else '<b class="k"></b>' for c in p) for n, p in b) + '</div>'


def surat_suara():
    """Tiga calon, nomor dua sudah dicoblos."""
    return '<div class="surat">' + ''.join(f'<div{" class=ya" if n == 2 else ""}><b>{n}</b><i style="background:{w}">{i}</i><s></s><s></s></div>' for n, i, w in ((1, 'AP', '#1f5cd6'), (2, 'BP', '#0f7a5c'), (3, 'CL', '#8a5a00'))) + '</div>'


def _ubin():
    """Kotak bergambar, masing-masing memperlihatkan hasil alatnya. Kunci: kelas uk-nya."""
    G = '/aset/unggulan/'
    ubin = ''.join('<p>' + ''.join(f'<i class="{w}">{h}</i>' for h, w in zip(kata, warna)) + '</p>' for kata, warna in (('HUJAN', 'xyxyx'), ('MALAM', 'ygyxx'), ('LAMPU', 'ggggg')))
    belah = ''.join(f'<i style="background-image:url({G}efek-{n}.webp)"></i>' for n in ('asli', 'glitch', 'neon', 'film'))
    dok = '<div class="hal"><b></b><i></i><i></i><i class="p"></i><u><s></s><s></s><s></s><s></s><s></s><s></s></u><i></i><i class="p"></i><em>PDF</em></div>'
    lapis3 = ''.join(f'<img src="/aset/sorot/foto-{k}.webp?v={sidik("aset/sorot/foto-" + k + ".webp")}" style="--i:{n}" alt="" width="480" height="600" loading="lazy" decoding="async">' for n, k in enumerate(('senja', 'bingkai', 'liburan', 'akhir')))
    semua = f"""
<li class="kotak uk-ucapan"><h3><a href="/alatku/kartu-ucapan-online.html" data-stat="unggul-ucapan">Web ucapan</a></h3><p>Tulis pesan, pilih suasananya, lalu kirim tautannya.</p><ul><li><a href="/alatku/ucapan-tahun-baru.html" data-stat="unggul-ucapan-tb">Tahun baru</a></li><li><a href="/alatku/ucapan-ulang-tahun.html" data-stat="unggul-ucapan-ut">Ulang tahun</a></li><li><a href="/alatku/resolusi-tahun-baru.html" data-stat="unggul-resolusi">Resolusi</a></li></ul><div class="gbr layar3" aria-hidden="true"><img src="{G}uc-ultah.webp" alt="" width="400" height="820" loading="lazy" decoding="async"><img src="{G}uc-tahunbaru.webp" alt="" width="400" height="820" loading="lazy" decoding="async"><img src="{G}uc-pacar.webp" alt="" width="400" height="820" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-roda"><h3><a href="/alatku/roda-undian.html" data-stat="unggul-roda">Spin undian</a></h3><p>Tulis nama-namanya, lalu putar rodanya. Pas untuk arisan, giveaway, dan giliran piket.</p><div class="gbr roda" aria-hidden="true">{roda()}</div></li>
<li class="kotak uk-hapus"><h3><a href="/alatku/hapus-background.html" data-stat="unggul-hapus">Hapus background</a></h3><p>Latar foto hilang sendiri, hasilnya PNG transparan.</p><div class="gbr" aria-hidden="true"><div class="geserlat"><img src="{G}potong-asli.webp" alt="" width="640" height="640" loading="lazy" decoding="async"><img class="jadi" src="{G}potong-jadi.webp" alt="" width="640" height="640" loading="lazy" decoding="async"><s></s></div></div></li>
<li class="kotak uk-stiker"><h3><a href="/alatku/buat-stiker.html" data-stat="unggul-stiker">Stiker WhatsApp</a></h3><p>Foto kucing, anak, atau wajah teman jadi stiker bergaris putih.</p><div class="gbr obrol" aria-hidden="true"><b>Kamu di mana?</b><img src="{G}stiker.webp" alt="" width="420" height="420" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-fotoku"><h3><a href="/alatku/fotoku.html" data-stat="unggul-fotoku">Fotoku</a></h3><p>Edit foto berlapis seperti di Photoshop. File PSD bisa dibuka dan disimpan.</p><ul><li><a href="/alatku/buka-psd.html" data-stat="unggul-psd">Buka PSD</a></li></ul><div class="gbr" aria-hidden="true"><div class="tumpuk3">{lapis3}</div></div></li>
<li class="kotak uk-efek"><h3><a href="/alatku/efek-foto.html" data-stat="unggul-efek">Efek foto</a></h3><p>Satu foto, {EF['efek']['n']} efek dan {EF['filter']['n']} filter. Yang bergerak bisa disimpan jadi video.</p><div class="gbr belah" aria-hidden="true">{belah}</div></li>
<li class="kotak uk-word"><h3><a href="/alatku/pdf-ke-word.html" data-stat="unggul-word">PDF ke Word</a></h3><p>Susunan halaman, tabel, dan gambarnya dipertahankan, tulisannya bisa diubah lagi.</p><div class="gbr dok" aria-hidden="true">{dok}{dok.replace('<em>PDF</em>', '<em>DOCX</em>').replace('<i></i><i></i>', '<i></i><i class="kursor"></i>', 1)}</div></li>
<li class="kotak uk-kartu"><h3><a href="/alatku/solitaire.html" data-stat="unggul-solitaire">Solitaire</a></h3><p>Tiap soal sudah dicek komputer dan pasti bisa diselesaikan.</p><ul><li><a href="/alatku/spider-solitaire.html" data-stat="unggul-spider">Spider</a></li><li><a href="/alatku/freecell.html" data-stat="unggul-freecell">FreeCell</a></li><li><a href="/alatku/ludo.html" data-stat="unggul-ludo">Ludo</a></li></ul><div class="gbr kipas" aria-hidden="true"><span>10<i>♠</i></span><span class="mr">J<i>♥</i></span><span>Q<i>♣</i></span><span class="mr">K<i>♦</i></span><span>A<i>♠</i></span></div></li>
<li class="kotak uk-drum"><h3><a href="/alatku/drum-online.html" data-stat="unggul-drum">Drum online</a></h3><p>Main dengan jari atau keyboard, buat polanya, lalu unduh MP3.</p><ul><li><a href="/alatku/kunci-gitar.html" data-stat="unggul-kunci">Kunci gitar</a></li><li><a href="/alatku/transpose-chord.html" data-stat="unggul-transpose">Transpose chord</a></li><li><a href="/alatku/stem-gitar.html" data-stat="unggul-stem">Stem gitar</a></li><li><a href="/alatku/piano-online.html" data-stat="unggul-piano">Piano</a></li></ul><div class="gbr" aria-hidden="true"><img src="{G}drum.svg" alt="" width="772" height="412" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-kartun"><h3><a href="/alatku/foto-jadi-kartun.html" data-stat="unggul-kartun">Foto jadi kartun</a></h3><p>Enam gaya, dari komik sampai cat air. Fotonya diolah di perangkatmu.</p><div class="gbr" aria-hidden="true"><img src="{G}kucing-asli.webp" alt="" width="540" height="360" loading="lazy" decoding="async"><img class="jadi" src="{G}kucing-komik.webp" alt="" width="540" height="360" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-ejaan"><h3><a href="/alatku/cek-ejaan.html" data-stat="unggul-ejaan">Cek ejaan</a></h3><p>Kata baku, <em>di</em> yang dipisah atau digabung, huruf besar, dan tanda baca.</p><div class="gbr" aria-hidden="true"><p>Rapat <s>di laksanakan</s> hari <s>senin</s> di <s>apotik</s> pusat.</p><b>apotik <i></i> apotek</b></div></li>
<li class="kotak uk-tebak"><h3><a href="/alatku/tebak-kata.html" data-stat="unggul-tebak">Tebak kata</a></h3><p>Satu kata baru tiap hari, enam kesempatan.</p><div class="gbr" aria-hidden="true">{ubin}</div><ul><li><a href="/alatku/tebak-bendera.html" data-stat="unggul-bendera">Bendera</a></li><li><a href="/alatku/tebak-emoji.html" data-stat="unggul-emoji">Emoji</a></li></ul></li>
<li class="kotak uk-isra"><h3><a href="/alatku/ucapan-isra-miraj.html" data-stat="unggul-isra">Isra Mikraj, 5 Januari</a></h3><p>Ucapan untuk grup dan kantor, tema spanduk, dan kartu gambarnya.</p><ul><li><a href="/alatku/susunan-acara.html#isra" data-stat="unggul-isra-acara">Susunan acara</a></li><li><a href="/alatku/teks-mc.html#isra" data-stat="unggul-isra-mc">Teks MC</a></li><li><a href="/alatku/teks-pidato.html#t=isra" data-stat="unggul-isra-pidato">Ceramah</a></li></ul></li>
<li class="kotak uk-imlek"><h3><a href="/alatku/ucapan-imlek.html" data-stat="unggul-imlek">Imlek, 6 Februari</a></h3><p>Ucapan untuk keluarga dan pelanggan, lengkap dengan Mandarin dan artinya.</p><ul><li><a href="/alatku/shio-2027.html" data-stat="unggul-imlek-shio">Shio 2027</a></li><li><a href="/alatku/amplop-lebaran.html" data-stat="unggul-imlek-amplop">Amplop angpao</a></li></ul></li>
<li class="kotak uk-kumpul"><h3><a href="/alatku/siapa-mata-mata.html" data-stat="unggul-matamata">Siapa mata-mata</a></h3><p>Game kumpul 3 sampai 15 orang. Cukup satu HP, tanpa kartu, tanpa sinyal.</p><ul><li><a href="/alatku/werewolf.html" data-stat="unggul-werewolf">Werewolf</a></li><li><a href="/alatku/tebak-di-dahi.html" data-stat="unggul-dahi">Tebak di dahi</a></li><li><a href="/alatku/pilih-mana.html" data-stat="unggul-pilihmana">Pilih mana</a></li></ul><div class="gbr rahasia" aria-hidden="true"><span>bakso</span><span>bakso</span><span class="beda">soto</span></div></li>
<li class="kotak uk-mundur"><h3><a href="/alatku/hitung-mundur-tahun-baru.html" data-stat="unggul-mundur">Hitung mundur tahun baru</a></h3><p>Tampilkan di TV atau proyektor. Kembang apinya menyala tepat tengah malam.</p><div class="gbr hitung" data-mundur aria-hidden="true"><div><b>0</b><span>hari</span></div><div><b>0</b><span>jam</span></div><div><b>0</b><span>menit</span></div><div><b>0</b><span>detik</span></div></div></li>
<li class="kotak uk-twibbon"><h3><a href="/alatku/twibbon-tahun-baru.html" data-stat="unggul-twibbon">Twibbon Tahun Baru 2027</a></h3><p>Pasang fotomu di bingkainya, atau bagikan bingkai buatanmu ke satu grup.</p><ul><li><a href="/alatku/twibbon-isra-miraj.html" data-stat="unggul-twibbon-isra">Isra Mikraj</a></li><li><a href="/alatku/twibbon-acara.html" data-stat="unggul-twibbon-acara">Acara sendiri</a></li></ul><div class="gbr" aria-hidden="true"><img src="{G}twibbon.webp" alt="" width="1240" height="560" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-kalfoto"><h3><a href="/alatku/kalender-foto.html" data-stat="unggul-kalfoto">Kalender 2027 dari fotomu</a></h3><p>Lengkap dengan tanggal merah, Hijriah, dan pasaran. Tinggal cetak.</p><ul><li><a href="/alatku/kalender-toko.html" data-stat="unggul-kaltoko">Untuk toko</a></li><li><a href="/alatku/kalender-meja.html" data-stat="unggul-kalmeja">Meja</a></li><li><a href="/alatku/wallpaper-kalender.html" data-stat="unggul-kalhp">Wallpaper HP</a></li></ul><div class="gbr" aria-hidden="true"><img src="{G}kalender.webp" alt="" width="1240" height="650" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-motor"><h3><a href="/alatku/game-motor.html" data-stat="unggul-motor">Game motor selap-selip</a></h3><p>Lewati macet sebelum telat kerja.</p><ul><li><a href="/alatku/catur.html" data-stat="unggul-catur">Catur</a></li><li><a href="/alatku/gabung-angka.html" data-stat="unggul-2048">2048</a></li><li><a href="/alatku/game-online.html" data-stat="unggul-game">Semua game</a></li></ul></li>
<li class="kotak uk-mudik"><h3><a href="/alatku/perencana-mudik.html" data-stat="unggul-perencanamudik">Perencana mudik 2027</a></h3><p>Geser mobilnya untuk mencari jam berangkat. Biaya bensin dan tolnya langsung terhitung.</p><ul><li><a href="/alatku/barang-bawaan-mudik.html" data-stat="unggul-bawaanmudik">Daftar bawaan</a></li></ul><div class="gbr" aria-hidden="true"><img src="{G}mudik.webp" alt="" width="760" height="420" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-hampers"><h3><a href="/alatku/modal-hampers.html" data-stat="unggul-hampers">Modal hampers dan kue Lebaran</a></h3><p>Dari resep nastar sampai harga jual, jadwal PO, dan label toplesnya.</p><div class="gbr" aria-hidden="true"><img src="{G}hampers.webp" alt="" width="760" height="464" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-spmb"><h3><a href="/alatku/spmb.html" data-stat="unggul-spmb">Siap SPMB 2027</a></h3><p>Cek usia masuk, jarak rumah ke sekolah, jalur yang cocok, dan berkasnya.</p><ul><li><a href="/alatku/latihan-tka.html" data-stat="unggul-spmb-tka">Latihan TKA</a></li></ul><div class="gbr" aria-hidden="true"><img src="{G}spmb.webp" alt="" width="760" height="420" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-tipu"><h3><a href="/alatku/tes-kebal-tipu.html" data-stat="unggul-tipu">Tes kebal tipu</a></h3><p>Sepuluh pesan masuk ke HP. Tebak mana yang tipuan.</p><ul><li><a href="/alatku/cek-pesan-penipuan.html" data-stat="unggul-tipu-cek">Cek pesan</a></li><li><a href="/alatku/cek-link.html" data-stat="unggul-tipu-link">Cek link</a></li></ul><div class="gbr" aria-hidden="true"><img src="{G}tipu.webp" alt="" width="640" height="448" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-kasir"><h3><a href="/alatku/kasir-gratis.html" data-stat="unggul-kasir">Kasir gratis</a></h3><p>Untuk warung, kafe, dan toko. Jalan tanpa internet, tanpa batas transaksi.</p><ul><li><a href="/alatku/catatan-pesanan.html" data-stat="unggul-pesanan">Pesanan</a></li><li><a href="/alatku/aplikasi-servis.html" data-stat="unggul-servis">Servis</a></li><li><a href="/alatku/kelola-kos.html" data-stat="unggul-kos">Kos</a></li><li><a href="/alatku/stok-barang.html" data-stat="unggul-stok">Stok</a></li></ul><div class="gbr" aria-hidden="true"><div class="struk"><b>Warung Kopi Pojok</b><p><span>2 Kopi susu</span><span>36.000</span></p><p><span>1 Nasi goreng</span><span>22.000</span></p><p class="tot"><span>Total</span><span>58.000</span></p><p><span>Tunai</span><span>100.000</span></p><p class="kem"><span>Kembali</span><span>42.000</span></p></div></div></li>
<li class="kotak uk-excel"><h3><a href="/alatku/template-excel.html" data-stat="unggul-excel">Template Excel</a></h3><p>25 file siap isi: keuangan, stok, absensi, slip gaji, dan RAB.</p><div class="gbr tumpuk" aria-hidden="true"><img src="/alatku/assets/excel/pra/stok-barang-1.webp" alt="" width="920" height="622" loading="lazy" decoding="async"><img src="/alatku/assets/excel/pra/keuangan-pribadi-1.webp" alt="" width="920" height="561" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-alam"><h3><a href="/alatku/gempa-terkini.html" data-stat="unggul-gempa">Gempa dan cuaca</a></h3><p>Gempa terbaru dari BMKG, dan hujan jam berapa di kotamu.</p><div class="gbr" aria-hidden="true"><img src="{G}gempa.webp" alt="" width="1000" height="385" loading="lazy" decoding="async"></div><ul><li><a href="/alatku/gempa-terkini.html" data-stat="unggul-gempa">Gempa terkini</a></li><li><a href="/alatku/cuaca-hari-ini.html" data-stat="unggul-cuaca">Cuaca hari ini</a></li></ul></li>
<li class="kotak uk-snbt"><h3><a href="/alatku/latihan-snbt.html" data-stat="unggul-snbt">Latihan UTBK SNBT</a></h3><p>Tujuh subtes sesuai susunan 2027. Pembahasannya muncul begitu jawaban diperiksa.</p><ul><li><a href="/alatku/latihan-tka.html" data-stat="unggul-tka">TKA SD dan SMP</a></li><li><a href="/alatku/kalkulator-snbp.html" data-stat="unggul-snbp">Nilai SNBP</a></li><li><a href="/alatku/peta-buta.html" data-stat="unggul-peta">Peta buta</a></li></ul><div class="gbr" aria-hidden="true"><div class="soal"><p>Jika x + 1/x = 5, berapakah x² + 1/x²?</p><span><i>A</i>20</span><span><i>B</i>22</span><span class="ya"><i>C</i>23</span><span><i>D</i>25</span></div></div></li>
<li class="kotak uk-ljk"><h3><a href="/alatku/koreksi-ljk.html" data-stat="unggul-ljk">Koreksi LJK dengan HP</a></h3><p>Arahkan kamera ke lembar jawaban, nilainya langsung keluar.</p><ul><li><a href="/alatku/buat-ljk.html" data-stat="unggul-buatljk">Buat LJK</a></li><li><a href="/alatku/buat-soal.html" data-stat="unggul-soal">Acak soal</a></li><li><a href="/alatku/modul-ajar.html" data-stat="unggul-modul">Modul ajar</a></li></ul><div class="gbr" aria-hidden="true">{lembar_ljk()}</div></li>
<li class="kotak uk-denah"><h3><a href="/alatku/denah-rumah.html" data-stat="unggul-denah">Denah rumah</a></h3><p>Geser dinding dan perabotnya, lalu lihat dalam 3D.</p><div class="gbr" aria-hidden="true"><img src="{G}denah.webp" alt="" width="1000" height="825" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-akun"><h3><a href="/alatku/jurnal-umum.html" data-stat="unggul-akun">Jurnal umum</a></h3><p>Catat transaksi, lalu laba rugi dan neracanya jadi sendiri.</p><div class="gbr" aria-hidden="true"><div class="buku"><p><span>Kas</span><b>4.350.000</b><b></b></p><p class="k"><span>Pendapatan jasa</span><b></b><b>4.350.000</b></p><p><span>Beban gaji</span><b>3.000.000</b><b></b></p><p class="k"><span>Kas</span><b></b><b>3.000.000</b></p><p class="tot"><span>Laba bersih</span><b></b><b>1.350.000</b></p></div></div></li>
<li class="kotak uk-komik"><h3><a href="/baca/buat-komik/" data-stat="unggul-buatkomik">Buat komik</a></h3><p>Pilih tokoh dan latarnya, ketik dialognya, lalu bagikan.</p><ul><li><a href="/baca/komik/" data-stat="unggul-komik">Baca komik</a></li><li><a href="/baca/flipbook/" data-stat="unggul-flipbook">PDF jadi flipbook</a></li></ul><div class="gbr" aria-hidden="true"><img src="{G}baca-studio.webp" alt="" width="1000" height="1000" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-buku"><h3><a href="/alatku/buku-ramadan.html" data-stat="unggul-buku-ramadan">Buku kegiatan Ramadan</a></h3><p>Catatan puasa, salat, tadarus, dan ceramah untuk TK sampai SMA. Nama siswa sudah tercetak.</p><div class="gbr" aria-hidden="true"><img src="{G}buku-ramadan-2.webp" alt="" width="460" height="650" loading="lazy" decoding="async"><img src="{G}buku-ramadan.webp" alt="" width="460" height="650" loading="lazy" decoding="async"></div></li>
<li class="kotak uk-hujan"><h3><a href="/alatku/suara-hujan.html" data-stat="unggul-hujan">Suara hujan</a></h3><p>Hujan, ombak, dan kipas angin untuk tidur atau belajar. Tidak putus dan bisa mati sendiri.</p><div class="gbr" aria-hidden="true">{jendela_hujan()}</div></li>
<li class="kotak uk-iuran"><h3><a href="/alatku/iuran-warga.html" data-stat="unggul-iuran">Iuran warga</a></h3><p>Siapa yang belum bayar langsung kelihatan, lalu salin tagihannya ke WhatsApp.</p><ul><li><a href="/alatku/kas-kelas.html" data-stat="unggul-kas">Kas kelas</a></li><li><a href="/alatku/jadwal-ronda.html" data-stat="unggul-ronda">Jadwal ronda</a></li></ul><div class="gbr" aria-hidden="true">{petak_iuran()}</div></li>
<li class="kotak uk-pilih"><h3><a href="/alatku/pemilihan-ketua.html" data-stat="unggul-pilih">Pemilihan ketua</a></h3><p>Bilik suara rahasia di satu laptop untuk OSIS, kelas, dan RT.</p><div class="gbr" aria-hidden="true">{surat_suara()}</div></li>
<li class="kotak uk-tas"><h3><a href="/alatku/tas-persalinan.html" data-stat="unggul-tas">Tas persalinan</a></h3><p>Jumlah barangnya mengikuti lama menginap. Centang sambil berkemas.</p><ul><li><a href="/alatku/barang-bawaan-mudik.html" data-stat="unggul-mudik">Mudik</a></li><li><a href="/alatku/barang-bawaan-umrah.html" data-stat="unggul-umrah">Umrah</a></li><li><a href="/alatku/tas-siaga-bencana.html" data-stat="unggul-siaga">Siaga bencana</a></li></ul><div class="gbr" aria-hidden="true"><div class="kertas"><p class="s">KTP, KK, dan buku KIA</p><p class="s">Baju bayi <b>6</b></p><p>Popok baru lahir <b>24</b></p><p>Kain bedong <b>6</b></p></div></div></li>
<li class="kotak uk-krama"><h3><a href="/alatku/kamus-bahasa-daerah.html" data-stat="unggul-daerah">Sepuluh bahasa daerah</a></h3><p>Satu kalimat langsung ke sepuluh bahasa. Ini kata enak dalam bahasa Sunda, Minang, dan Batak.</p><div class="gbr" aria-hidden="true"><b>raos</b><b>lamak</b><b>tabo</b></div><ul><li><a href="/alatku/kamus-krama.html" data-stat="unggul-krama">Jawa krama</a></li><li><a href="/alatku/kamus-bali.html" data-stat="unggul-bali">Bali</a></li></ul></li>
"""
    return {re.search(r'uk-\w+', x)[0]: x for x in semua.strip().split('\n')}


UBIN = _ubin()


# ---------- dasbor: kategori, umur alat, dan ikon ----------
LUCIDE = os.environ.get('LUCIDE', '/home/claude/alat-libs/node_modules/lucide-static') + '/icons/'
_IK = os.path.join(AKAR_HUB, '_src', 'ikon.json')
IKON = json.load(open(_IK, encoding='utf-8')) if os.path.exists(_IK) else {}


def lucide(n):
    """Isi SVG satu ikon Lucide. Disimpan di _src/ikon.json supaya halaman tetap bisa dibangun tanpa paketnya."""
    if n not in IKON:
        s = open(LUCIDE + n + '.svg', encoding='utf-8').read()
        IKON[n] = re.sub(r'\s*/>', '/>', re.sub(r'>\s+<', '><', re.search(r'<svg[^>]*>(.*)</svg>', s, re.S)[1].strip()))
    return IKON[n]


def svg(n, isi=None):
    return f'<svg viewBox="0 0 24 24" aria-hidden="true">{isi if isi is not None else lucide(n)}</svg>'


def kartu_alatku():
    """Kartu di beranda Alatku: id -> (kategori, nama, keterangan, isi ikon), urut seperti di sana."""
    s = open(os.path.join(_alatku, 'index.html'), encoding='utf-8').read()
    blok, o = re.split(r'<section class="cat-block" data-cat-block id="([a-z]+)">', s), {}
    for i in range(1, len(blok), 2):
        for m in re.finditer(r'<a class="tool-card" href="([a-z0-9-]+\.html)"[^>]*>\s*<span class="ticon[^>]*><svg[^>]*>(.*?)</svg></span><span class="tc-text"><b>(.*?)</b><span>(.*?)</span>', blok[i + 1].split('</section>')[0], re.S):
            o['alatku/' + m[1]] = (blok[i], html.unescape(m[3]), html.unescape(m[4]), m[2])
    return o


NAMA_DIRI = set('Isra Mikraj Imlek Korea Mandarin Asia Eropa Afrika Amerika Oseania Id Ramadhan Hangul Pancasila Proklamasi Word Excel PowerPoint Google WhatsApp Instagram TikTok YouTube Shopee Tokopedia Jawa Bali Sunda Lontara Bugis Minang Batak Toba Madura Aceh Dayak Ngaju Arab Melayu Indonesia Inggris Jepang Unix Kraepelin Hijaiyah Hiragana Ramadan Lebaran Idul Fitri '
                'Venn Gantt Fishbone Morse Romawi Imlek Android Windows Markdown Wartegg Pancasila Merdeka Belajar Slovin Fibonacci Pythagoras Canva Photoshop Husna Hijriah Jawi H Mr Hz Shop Katakana'.split())


NAMA_KHUSUS = {'Tebak-Tebakan Lucu': 'Tebak-tebakan lucu', 'Game Motor Selap-Selip': 'Game motor selap-selip', 'Pengukur Suara (dB)': 'Pengukur suara (dB)', 'Kalkulator Weton Jawa': 'Kalkulator weton Jawa',
               'Kalkulator CC Motor': 'Kalkulator cc motor', 'Tabel t, r, F, Chi-Square': 'Tabel t, r, F, chi-square', 'Kalkulator': 'Kalkulator biasa', 'Kalkulator Online': 'Kalkulator ilmiah', 'Jurnal Umum & Laporan Keuangan': 'Jurnal umum', 'Hapus Background Foto': 'Hapus background foto'}


def kalimat(n):
    kata = n.replace(' & ', ' dan ').split(' ')
    if n in NAMA_KHUSUS:
        return NAMA_KHUSUS[n]
    return ' '.join(k if not i or k == 'pH' or k.strip('()/,').split('-')[0] in NAMA_DIRI or sum(c.isupper() for c in k) > 1 or re.search(r'\d', k) else k.lower() for i, k in enumerate(kata))


def siapkan_katalog():
    """Mengisi ALAT (jalur -> data tampilan) dan menyusun kelompok tiap kategori."""
    kartu = kartu_alatku()
    for p, (_, n, k, i) in kartu.items():
        ALAT[p] = {'u': '/' + p, 'n': kalimat(n), 'k': k, 'i': i}
    for a, h in U.HALAMAN.items():
        for j, (n, k, i) in h.items():
            ALAT[a + '/' + j] = {'u': f'/{a}/{j}', 'n': n, 'k': k, 'i': lucide(i)}
    sudah = {x for u in U.URUSAN for _, isi in u['kelompok'] for x in isi if not x.startswith('cat:')}
    sisa = {}
    for p, v in kartu.items():
        if p not in sudah:
            sisa.setdefault(v[0], []).append(p)
    for u in U.URUSAN:
        u['isi'] = [(g, [p for x in isi for p in (sisa.pop(x[4:], []) if x.startswith('cat:') else [x])]) for g, isi in u['kelompok']]
    for kat, ps in sisa.items():
        next(u for u in U.URUSAN if u['slug'] == U.CADANGAN[kat])['isi'][-1][1].extend(ps)
        print('masuk kelompok cadangan', U.CADANGAN[kat], ':', ' '.join(ps), file=sys.stderr)
    for u in U.URUSAN:
        u['isi'] = [(g, ps) for g, ps in u['isi'] if ps]
        for p in (p for _, ps in u['isi'] for p in ps):
            ALAT[p]['ur'] = u
        u['n'] = sum(len(ps) for _, ps in u['isi'])
    tanpa = [p for p, x in ALAT.items() if 'ur' not in x]
    if tanpa:
        raise SystemExit('belum masuk kategori mana pun: ' + ' '.join(tanpa))


def catat_lahir():
    """Tanggal pertama kali tiap alat dipasang. Alat yang belum tercatat dianggap baru hari ini, jadi bagian "Baru" terisi sendiri."""
    berkas = os.path.join(AKAR_HUB, '_src', 'lahir.json')
    d = json.load(open(berkas, encoding='utf-8')) if os.path.exists(berkas) else {}
    kini = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).strftime('%Y-%m-%dT%H:%M+08:00')
    baru = [p for p in ALAT if p not in d]
    for p in baru:
        d[p] = kini
    if baru:
        print(f'{len(baru)} alat baru dicatat:', ' '.join(baru[:12]), file=sys.stderr)
        with open(berkas, 'w', encoding='utf-8') as f:
            json.dump(dict(sorted(d.items())), f, ensure_ascii=False, indent=0)
    for p, x in ALAT.items():
        x['lahir'] = d[p]


ALAT = {}
siapkan_katalog()
catat_lahir()
JUMLAH_SEMUA = len(ALAT)
_urut = {p: n for n, p in enumerate(U.DAHULU)}
TERBARU = sorted(ALAT, key=lambda p: (_urut.get(p, 999)))
TERBARU = sorted(TERBARU, key=lambda p: ALAT[p]['lahir'], reverse=True)[:100]
TANDAI = set(TERBARU[:80])  # yang diberi tanda "Baru" di daftar kategori
LAHIR_APLIKASI = {'program-psikotes': '2026-12-31T20:00+08:00', 'siapkerja': '2026-12-31T20:00+08:00', 'tabalong': '2026-12-29T15:30+08:00', 'pemrograman': '2026-12-29T08:30+08:00', 'dimensiku': '2026-12-28T23:50+08:00', 'fotoku': '2026-12-28T21:40+08:00', 'lagu': '2026-12-28T20:15+08:00', 'hapus-akun': '2026-12-28T20:15+08:00', 'perbaikan': '2026-12-28T09:30+08:00', 'buku': '2026-12-28T10:00+08:00', 'makalah': '2026-12-28T10:00+08:00', 'desainku': '2026-12-25T22:00+08:00', 'video': '2026-12-25T16:30+08:00', 'baca': '2026-12-27T09:00+08:00', 'loker': '2026-12-27T09:40+08:00', 'kodepos': '2026-12-27T09:53+08:00', 'undangan': '2026-12-27T10:45+08:00', 'sim': '2026-12-27T11:30+08:00', 'dokumen': '2026-12-27T12:29+08:00'}


def warna(u):
    return f'--w:{u["warna"][0]};--wg:{u["warna"][1]}'


def baris(p, tanda=True, umur=False, ket=True):
    x = ALAT[p]
    lahir = f' data-lahir="{x["lahir"]}"' if umur or (tanda and p in TANDAI) else ''
    return (f'<li{lahir} style="{warna(x["ur"])}"><a href="{x["u"]}">{svg("", x["i"])}<span><b>{e(x["n"])}</b>' + (f'<small>{e(x["k"])}</small>' if ket else '') + '</span></a></li>')


# ---------- bingkai: kepala di atas, menu bawah di HP, isian "Saya mau", dan kaki ----------
# senyum Laci, dari mulut di logonya: huruf U yang juga tanda centang
SENYUM = '<svg viewBox="43 73 32 23" aria-hidden="true"><path d="M47.5 78v3.2c0 6.2 4.2 10.2 10 10.2 4.8 0 7.7-2.3 9.3-6.5l3.6-9.4"/></svg>'


def isian(v_indeks, ringkas=False):
    """Kolom kuning "Saya mau ...". Di halaman depan besar, di halaman lain ikut di kepala."""
    return f"""<form class="isian{' ringkas' if ringkas else ''}" role="search" action="/" onsubmit="return false">
  <div class="kotak-isi">
    <label for="cari">Saya mau</label>
    <input id="cari" type="search" name="q" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"
      placeholder="kompres PDF" data-indeks="/cari.json?v={v_indeks}"
      role="combobox" aria-expanded="false" aria-controls="hasil" aria-autocomplete="list" aria-describedby="cari-bantu">
    <button class="tuju" id="tuju" type="button" aria-label="Buka alatnya">{SENYUM}</button>
  </div>
  <p class="lompat" id="cari-bantu">Ketik urusanmu, alatnya langsung muncul.</p>
  <ul class="hasil" id="hasil" role="listbox" aria-label="Alat yang cocok" hidden></ul>
  <p class="hasil-kosong" id="hasil-kosong" hidden></p>
  <p class="lompat" id="hasil-status" role="status" aria-live="polite"></p>
</form>"""


def atas(aktif='', v=None):
    """Kepala semua halaman. Halaman depan dan halaman Laci punya kolomnya sendiri, jadi di sana kolom di kepala tidak dipasang."""
    kat = ''.join(f'<li style="{warna(u)}"><a href="/{u["slug"]}/"{" aria-current=page" if aktif == u["slug"] else ""}>{svg(u["ikon"])}<span>{e(u["nama"])}</span><small>{u["n"]}</small></a></li>' for u in U.URUSAN)
    m = [('/aplikasi/', 'Aplikasi', 'aplikasi', ''), ('/baru/', 'Baru', 'baru', ' data-adabaru'), ('/tanya/', 'Tanya Laci', 'tanya', '')]
    menu = ''.join(f'<a href="{u}"{a}{" aria-current=page" if aktif == k else ""}>{n}</a>' for u, n, k, a in m)
    cari = isian(v['indeks'], True) if aktif not in ('/', 'tanya', '404') else ''
    return f"""<header class="atas{' polos' if aktif == '/' else ''}"><div class="atas-isi">
  <p class="merek"><a href="/"{' aria-current="page"' if aktif == '/' else ''}><img src="/favicon.svg?v=3" alt="" width="36" height="36">Urusanku</a></p>
  {cari}
  <nav class="menu" aria-label="Menu utama"><details class="mk"><summary>Kategori{svg('chevron-down')}</summary><div class="mk-isi"><ul>{kat}</ul></div></details>{menu}</nav>
  <p class="atas-kanan">{f'<button type="button" class="cari-lagi" data-cari>{svg("search")}<span>Cari</span></button>' if aktif == '/' else ''}<button type="button" class="pasang" data-pasang hidden>{svg('download')}<span>Pasang</span></button><a class="dukung" href="{SAWERIA}" rel="noopener">{svg('coffee')}<span>Dukung</span></a></p>
</div></header>"""


def bawah(aktif=''):
    b = [('/', 'house', 'Beranda', aktif == '/', ''), ('/#kategori', 'layout-grid', 'Kategori', aktif not in ('/', 'baru', 'aplikasi', '404', 'tanya'), ''), ('/tanya/', 'message-circle-question-mark', 'Tanya', aktif == 'tanya', ' data-tanya'), ('#cari', 'search', 'Cari', False, ' data-cari'),
         (SAWERIA, 'coffee', 'Dukung', False, '')]
    return '<nav class="bawah" aria-label="Menu cepat">' + ''.join(
        f'<a href="{u}"{a}{" aria-current=page" if k else ""}{" rel=noopener" if u == SAWERIA else ""}>{svg(i)}<span>{n}</span></a>' for u, i, n, k, a in b) + '</nav>'


def badan(aktif, isi, v, attr='', utama=False):
    """Bingkai yang sama untuk semua halaman: kepala, isi, kaki, dan menu bawah di HP."""
    skrip = f'<script src="/aset/hub.js?v={v["js"]}" defer></script>\n' + (f'<script src="/aset/tanya-ui.js?v={v["ty"]}" defer></script>\n' if 'data-laci=' in isi else '') + (f'<script src="/aset/beranda.js?v={v["jsb"]}" defer></script>\n' if utama else '')
    return f"""
<body{attr}>
<a class="lompat" href="#isi">Langsung ke isi</a>
{atas(aktif, v)}
<main id="isi">
{isi}
</main>
{KAKI}
{bawah(aktif)}
{skrip}{STAT}
{PRA}
</body>
</html>
"""


# ---------- hari ini: tanggal dan empat kabar ----------
def hari_ini():
    return f"""<section class="hariini" aria-label="Hari ini">
  <a class="sobek" href="/hitungku/kalender-2027.html" data-stat="hariini-kalender"><b class="s-tgl"></b><span><strong><span class="s-hari"></span>, <span class="s-bln"></span></strong><small class="s-hij"></small></span></a>
  <ul class="kabar">
    <li><a href="/hitungku/kalender-2027.html" data-stat="hariini-libur"><span data-kapan>Libur berikutnya</span><b data-libur>Lihat kalender</b></a></li>
    <li><a href="/alatku/cuaca-hari-ini.html" data-stat="hariini-cuaca"><span data-kota>Cuaca</span><b data-cuaca>Pilih kotamu</b></a></li>
    <li><a href="/alatku/gempa-terkini.html" data-stat="hariini-gempa"><span>Gempa terakhir</span><b data-gempa>Lihat peta</b></a></li>
    <li><a href="/alatku/kurs-dollar.html" data-stat="hariini-kurs"><span>1 dolar</span><b data-kurs>Lihat kurs</b></a></li>
  </ul>
</section>
<script>(function () {{
  var D = {data_hari()}, d = document, S = d.querySelector('.hariini'), n = new Date(), H = Math.round(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 864e5), i;
  function q(s) {{ return S.querySelector(s); }}
  q('.s-hari').textContent = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'][n.getDay()] + ' ' + ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'][(H + 8902) % 5];
  q('.s-tgl').textContent = n.getDate();
  q('.s-bln').textContent = n.getDate() + ' ' + ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'][n.getMonth()] + ' ' + n.getFullYear();
  for (i = D.b.length - 2; i >= 0 && D.b[i][0] > H; i--);
  if (i >= 0 && H < D.b[D.b.length - 1][0]) q('.s-hij').textContent = (H - D.b[i][0] + 1) + ' ' + ['Muharam', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jumadilawal', 'Jumadilakhir', 'Rajab', 'Syakban', 'Ramadan', 'Syawal', 'Zulkaidah', 'Zulhijah'][D.b[i][1] - 1] + ' ' + D.b[i][2] + ' H';
  var L = D.l.filter(function (x) {{ return x[0] >= H; }})[0], s = L && L[0] - H;
  if (L) {{ q('[data-libur]').textContent = L[1]; q('[data-kapan]').textContent = s ? (s === 1 ? 'Libur besok' : 'Libur ' + s + ' hari lagi') : 'Libur hari ini'; }}
  if (!n.getDay() || s === 0) S.classList.add('merah');
}})();</script>"""


# ---------- hari ini: kalender sobek dan empat kabar ----------
def data_hari():
    """Tabel awal bulan Hijriah dan libur nasional, diambil dari mesin hitung Hitungku (Kemenag dan SKB 3 Menteri)."""
    s = open(os.path.join(AKAR_REPO, 'situs', 'hitungku', 'assets', 'calc.js'), encoding='utf-8').read()

    def h(t):
        return (datetime.date.fromisoformat(t) - datetime.date(1970, 1, 1)).days
    bulan = [[h(t), int(b), int(y)] for t, b, y in re.findall(r"\['(\d{4}-\d\d-\d\d)', (\d+), (\d{4})\]", s[s.index('hijriahBulan: ['):][:1600])]
    SINGKAT = {'Kelahiran Yesus Kristus (Natal)': 'Natal', 'Tahun Baru 2027 Masehi': 'Tahun Baru 2027', 'Isra Mikraj Nabi Muhammad SAW': 'Isra Mikraj', 'Tahun Baru Imlek 2578 Kongzili': 'Imlek',
               'Hari Suci Nyepi Tahun Baru Saka 1949': 'Nyepi', 'Idulfitri 1448 Hijriah': 'Idulfitri', 'Wafat Yesus Kristus': 'Wafat Yesus Kristus', 'Kebangkitan Yesus Kristus (Paskah)': 'Paskah',
               'Hari Buruh Internasional': 'Hari Buruh', 'Kenaikan Yesus Kristus': 'Kenaikan Yesus Kristus', 'Iduladha 1448 Hijriah': 'Iduladha', 'Hari Raya Waisak 2571 BE': 'Waisak',
               '1 Muharam Tahun Baru Islam 1449 Hijriah': 'Tahun Baru Islam', 'Maulid Nabi Muhammad SAW': 'Maulid Nabi', 'Proklamasi Kemerdekaan RI': 'Hari Kemerdekaan'}
    libur = [[h(t), SINGKAT.get(n, n)] for t, n in re.findall(r"\{ t: '(\d{4}-\d\d-\d\d)', jenis: 'libur', nama: '([^']+)' \}", s)]
    assert len(bulan) >= 13 and len(libur) >= 15
    hari = (datetime.date.today() - datetime.date(1970, 1, 1)).days
    return json.dumps({'b': bulan, 'l': [x for x in libur if x[0] >= hari - 2]}, ensure_ascii=False, separators=(',', ':'))


# ---------- unggulan: editor video dan Desainku ----------
def panel_video():
    a = CUPLIKAN[0]
    pilih = ''.join(
        f'<li><button type="button" data-t="{i}" data-judul="{e(j)}" data-efek="{e(ef)}" data-klip="{" ".join(str(KLIP.index(x)) for x in kl.split())}" aria-pressed="{"true" if not n else "false"}" title="{e(nm)}">'
        f'<img src="/alatku/contoh/tv/{i}.webp" alt="{e(nm)}" width="288" height="512" loading="lazy" decoding="async"></button></li>' for n, (i, nm, j, ef, kl) in enumerate(CUPLIKAN))
    klip = ''.join(f'<i style="--k:{KLIP.index(x)}"></i>' for x in (a[4].split() * 4)[:9])
    return f"""<div class="ev" data-ev>
    <div class="ev-teks">
      <h3><a href="/alatku/edit-video.html" data-stat="unggul-editor">Editor video</a></h3>
      <p>Potong dan gabung klip, beri teks, musik, dan efek langsung di browser. Tanpa watermark.</p>
      <div class="ev-tombol"><a class="tombol" href="/alatku/edit-video.html" data-stat="unggul-editor">Buka editor</a><a class="tombol garis" href="/alatku/template-video.html" data-stat="unggul-template">{JUMLAH_TEMPLATE} template</a></div>
      <p class="ev-isi">{EF['efek']['n']} efek, {EF['transisi']['n']} transisi, {EF['filter']['n']} filter, dan {EF['judul']['n']} judul bergerak.</p>
    </div>
    <div class="ev-panggung">
      <a class="ev-layar" href="/alatku/template-video.html#{a[0]}" data-stat="unggul-cuplikan"><img src="/alatku/contoh/tv/{a[0]}.webp" alt="Contoh video {e(a[1])}" width="288" height="512"><span>Pakai template</span></a>
      <ul class="ev-pilih" aria-label="Contoh template lain">{pilih}</ul>
    </div>
    <div class="ev-garis" aria-hidden="true"><div class="ev-klip">{klip}</div><div class="ev-lapis"><b data-judul>{e(a[2])}</b><b data-efek>Efek {e(a[3])}</b></div><div class="ev-suara">{gelombang()}</div><span class="ev-jarum"></span></div>
  </div>"""


def panel_desainku():
    G = '/aset/unggulan/dk-'
    a = JENIS_DESAIN[0]
    jenis = ''
    for n, (k, nama, t, tn, w, h) in enumerate(JENIS_DESAIN):
        r = w / h
        lb = min(30, 23 * r)
        jenis += (f'<li><button type="button" data-t="{t}" data-g="{G}{k}.webp" data-j="{e(nama)}" data-n="{e(tn)}" data-u="{w} × {h}" data-r="{r:.4f}" aria-label="{e(nama)}" title="{e(nama)}" aria-pressed="{"true" if not n else "false"}">'
                  f'<i style="width:{lb:.0f}px;height:{lb / r:.0f}px"></i></button></li>')
    return f"""<div class="dk" data-dk>
    <div class="dk-teks">
      <h3><a href="/alatku/desainku.html" data-stat="unggul-desain">Desainku</a></h3>
      <p>Presentasi, poster, undangan, sampai papan tulis, dari {JUMLAH_DESAIN} template.</p>
    </div>
    <div class="dk-meja"><a class="dk-lembar" style="--r:{a[4] / a[5]:.4f}" href="/alatku/desainku.html#{a[2]}" data-stat="unggul-desain-contoh" aria-label="Pakai template {e(a[3])}"><img src="{G}{a[0]}.webp" alt="" width="1080" height="608" decoding="async"><s></s><s></s><s></s><s></s><b>{a[1]}, {a[4]} × {a[5]}</b></a></div>
    <ul class="dk-jenis" aria-label="Contoh jenis desain">{jenis}</ul>
    <div class="ev-tombol"><a class="tombol" href="/alatku/desainku.html" data-stat="unggul-desain">Mulai desain</a><a class="tombol garis" href="/alatku/desainku.html#template" data-stat="unggul-desain-template">Lihat template</a></div>
  </div>"""


def papan():
    out = []
    for k, ukuran in PAPAN:
        out.append(kotak_aplikasi(k, ukuran))
    return '<ul class="papan">\n' + '\n'.join(out) + '\n</ul>'


def kotak_aplikasi(k, ukuran=''):
    nama, ikon, desk, _, tautan = APLIKASI[k]
    li = ''.join(f'<li><a href="{alamat(k, p)}">{e(t)}</a></li>' for p, t in tautan)
    gbr = GAMBAR[k].replace('<div class="gbr', '<div aria-hidden="true" class="gbr', 1)
    return f'<li class="kotak k-{k}{ukuran}"><h3><img src="{ikon}" alt="" width="44" height="44" loading="lazy"><a href="{alamat(k)}">{e(nama)}</a></h3><p>{e(desk)}</p>{gbr}<ul aria-label="Alat di {e(nama)}">{li}</ul></li>'


# umur alat dihitung di browser pengunjung: lewat 7 hari, tandanya hilang dan alatnya keluar dari bagian "Baru" tanpa perlu membangun ulang
UMUR = """<script>window.__umur = function (s) {
  var n = Date.now(), ada = 0;
  s.querySelectorAll('[data-lahir]').forEach(function (x) {
    var t = Date.parse(x.getAttribute('data-lahir')), daftar = x.parentNode.hasAttribute('data-hanya-baru');
    if (n - t > 6048e5) { if (daftar) x.remove(); return; }
    ada++;
    if (daftar) return;
    var b = document.createElement('em'), a = x.querySelector('h3 a') || x.querySelector('a > span') || x.querySelector('a');
    b.className = 'umur'; b.textContent = 'Baru'; a.insertBefore(b, a.firstChild);
  });
  if (!ada && s.hasAttribute('data-bagian-baru')) s.remove();
};</script>"""




KAKI_TAUT = [('/aplikasi/', 'Semua aplikasi'), ('/baru/', 'Alat baru'), ('/tanya/', 'Tanya Laci'), ('/tabalong/', 'Game Keliling Tabalong'), ('/pemrograman/', 'Belajar pemrograman'), ('/buku/', 'Toko Buku'), ('/makalah/', 'Cari makalah'), ('/lagu/', 'Lagu gratis'), ('/perbaikan/', 'Bengkel Sendiri'), ('/loker/', 'Lowongan kerja'), ('/wallpaper/', 'Wallpaper dan tema HP'), ('/etalase/', 'Etalase aplikasi usaha'), ('/alatku/edit-video.html', 'Editor video'), ('/alatku/desainku.html', 'Desainku'), ('/alatku/dimensiku.html', 'Dimensiku 3D'), ('/kodepos/', 'Kode pos'), ('/hapus-akun/', 'Hapus akun')]
KAKI = f"""<footer class="kaki"><div class="kaki-isi">
  <div><p class="janji">Semua alatnya gratis dan tanpa daftar. Berkas dan isianmu diolah di perangkatmu sendiri, tidak diunggah ke server.</p><p>Kalau terbantu, kamu bisa <a href="{SAWERIA}" rel="noopener">mendukung lewat Saweria</a>. Yang berbayar hanya aplikasi Android di <a href="/etalase/">etalase</a>.</p></div>
  <nav aria-label="Halaman lain"><ul>{''.join(f'<li><a href="{u}">{n}</a></li>' for u, n in KAKI_TAUT)}</ul></nav>
  <div class="kaki-bawah"><p class="pembuat">Created by Rahmat Ridhatullah</p><p class="catatan">Kunjungan dihitung tanpa cookie lewat GoatCounter: hanya alamat halaman, judul, situs perujuk, ukuran layar, dan alat yang dipakai. Tombol suka, komentar, kata pencarian yang tidak ketemu, dan catatan galat disimpan di Google Sheets milik pembuat situs, tanpa nama kecuali kamu menulisnya. Daftar alat yang terakhir dibuka hanya tersimpan di perangkatmu. Data gempa dari BMKG, cuaca dari MET Norway, kurs dari Bank Sentral Eropa, dan hari libur dari SKB 3 Menteri.</p></div>
</div></footer>"""

STAT = """<script>(function () { try { if (location.hostname === 'urusanku.id' && !window.__rAlih && !window.__rStatMuat) { window.__rStatMuat = 1; var s = document.createElement('script'); s.src = '/alatku/assets/stat.js?v=1'; s.async = true; document.head.appendChild(s); } } catch (e) { /* abaikan */ } })();</script>"""

PRA = '<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/admin/*"}}]},"eagerness":"moderate"}]}</script>'


RAK, RAK_DIPAKAI = '', re.compile(r'urusanku\.id/(aplikasi/|buku-cerita/)"')


def rak_css():
    """Motif kain untuk punggung buku. Berkas terpisah, hanya dimuat halaman yang menampilkan rak."""
    sys.path.insert(0, os.path.join(AKAR_HUB, '_src', 'baca'))
    import kain
    pakai = {k for _, _, k, _ in RAK_BUKU}
    return '\n'.join(b for b in kain.css().split('\n') if re.match(r'\.k-([a-z]+)', b) and re.match(r'\.k-([a-z]+)', b)[1] in pakai) + '\n'


def kepala(judul, desk, kanonik, v_css, tambahan=''):
    return f"""<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(judul)}</title>
<meta name="description" content="{e(desk)}">
{kanonik}<meta name="author" content="Rahmat Ridhatullah">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#101326" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/favicon.svg?v=3" type="image/svg+xml">
<link rel="apple-touch-icon" href="/ikon-180.png?v=3">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/aset/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/aset/hub.css?v={v_css}">
{RAK if RAK_DIPAKAI.search(kanonik) else ''}<script>if (Date.now() - Date.parse('{ALAT[TERBARU[0]]['lahir']}') > 6048e5) document.documentElement.classList.add('tanpa-baru');</script>
{UMUR}
{tambahan}</head>"""


def og(judul, desk, u, v):
    return f"""<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Urusanku">
<meta property="og:url" content="{DASAR}{u}">
<meta property="og:title" content="{e(judul)}">
<meta property="og:description" content="{e(desk)}">
<meta property="og:image" content="{DASAR}/og.png?v={v['og']}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
"""


def ld(o):
    return '<script type="application/ld+json">' + json.dumps(o, ensure_ascii=False, separators=(',', ':')) + '</script>\n'


# ---------- Laci: asisten tanya jawab ----------
MUKA_LACI = ('<svg viewBox="0 0 120 128"><rect x="20" y="112" width="16" height="14" rx="5" fill="#1c1f86"/><rect x="84" y="112" width="16" height="14" rx="5" fill="#1c1f86"/><rect x="4" y="4" width="112" height="114" rx="30" fill="#6a70ff"/>'
             '<rect x="22" y="21" width="76" height="33" rx="16.5" fill="#fff"/><circle cx="45" cy="37.5" r="6" fill="#12152b"/><circle cx="75" cy="37.5" r="6" fill="#12152b"/>'
             '<rect x="20" y="66" width="80" height="28" rx="10" fill="#1c1f86"/><rect x="34" y="70" width="52" height="23" rx="4" fill="#fff"/><path d="M42 77h30" stroke="#b9bdf5" stroke-width="3.4" stroke-linecap="round"/>'
             # mulutnya memakai bentuk logo: huruf U yang juga tanda centang
             '<g class="kotak-laci"><rect x="14" y="65" width="92" height="42" rx="14" fill="#ffe14a"/><path d="M47.5 78v3.2c0 6.2 4.2 10.2 10 10.2 4.8 0 7.7-2.3 9.3-6.5l3.6-9.4" fill="none" stroke="#12152b" stroke-width="6.6" stroke-linecap="round" stroke-linejoin="round"/></g></svg>')
CIP_LACI = [('File saya kebesaran', 'file saya kebesaran mau diunggah'), ('KTP saya hilang', None), ('Kipas angin mendengung', None), ('Mau melamar kerja', None), ('Bikin undangan nikah', None), ('Ini website apa?', None)]


def muatan_laci():
    return json.dumps({'mesin': f"/aset/tanya.js?v={sidik('aset/tanya.js')}", 'data': f"/aset/tanya.json?v={sidik('aset/tanya.json')}", 'ikon': f"/aset/katalog.json?v={sidik('aset/katalog.json')}"}, separators=(',', ':'))


def panel_laci(judul='h2', penuh=False):
    v = muatan_laci()
    cip = ''.join(f'<li><button type="button"{f" data-q={chr(34)}{e(q)}{chr(34)}" if q else ""}>{e(t)}</button></li>' for t, q in CIP_LACI)
    return f"""<section class="laci" id="tanya" aria-labelledby="laci-judul" data-laci='{v}'{' data-penuh' if penuh else ''}>
  <div class="laci-muka" aria-hidden="true">{MUKA_LACI}</div>
  <div class="laci-isi">
    <{judul} id="laci-judul">{'Tanya Laci' if penuh else '<span class="laci-diam">Bingung pakai yang mana? Tanya Laci</span><span class="laci-ada">Laci</span>'}</{judul}>
    <p class="laci-ket">Tulis kebutuhanmu seperti mengobrol. Laci mencarikan alatnya dan menjelaskan caranya.</p>
    <div class="laci-log" role="log" aria-label="Percakapan dengan Laci" tabindex="0" hidden></div>
    <form action="/tanya/" method="get"><label class="lompat" for="laci-q">Pertanyaanmu</label><input id="laci-q" name="q" type="text" maxlength="300" autocomplete="off" enterkeyhint="send" placeholder="Mau cari alat apa?"><button type="submit">Tanya</button></form>
    <ul class="laci-cip" aria-label="Contoh pertanyaan">{cip}</ul>
    <p class="laci-kaki">Asisten otomatis. Pertanyaanmu dijawab di perangkatmu dan tidak dikirim ke mana pun.</p>
  </div>
  <button type="button" class="laci-ulang" hidden>Mulai ulang</button>
</section>"""


CONTOH_TANYA = [
    ('Berkas dan foto', ['Mau ngecilin PDF buat daftar kerja', 'Foto jadi PDF gimana?', 'Hapus background foto', 'Pas foto latar merah 3x4', 'Tulisan di foto mau dijadikan teks', 'Tanda tangan di PDF']),
    ('Kerja dan uang', ['Cari lowongan di Banjarmasin', 'Cek CV saya lolos ATS tidak', 'Gaji bersih dari 7 juta', 'THR kalau baru kerja 6 bulan', 'UMK Surabaya 2027', 'Cicilan motor 24 bulan']),
    ('Dokumen resmi', ['KTP saya hilang', 'Syarat bikin paspor', 'Balik nama motor', 'Bikin SKCK buat apa saja syaratnya', 'Latihan ujian SIM C', 'Kode pos Mabuun']),
    ('Sekolah dan keluarga', ['Bikin soal ujian acak', 'Soal matematika kelas 4', 'Latihan SNBT', 'Undangan ulang tahun anak', 'Dongeng sebelum tidur', 'Nama bayi perempuan']),
    ('Hitung cepat', ['15% dari 250 ribu', 'Diskon 30% dari 199.000', '5 km berapa meter', 'Berapa hari lagi lebaran?', 'Umur kalau lahir 17 Agustus 1999', 'Jam berapa sekarang di Tokyo?']),
    ('Tentang situs ini', ['Ini website apa?', 'Bisa apa saja?', 'Apa benar gratis?', 'Berkas saya aman?', 'Cara pasang di HP', 'Usul alat baru']),
]


def halaman_tanya(v):
    judul = 'Tanya Laci: Cari Alat Gratis dengan Bahasa Sehari-hari'
    desk = f'Tulis kebutuhanmu seperti mengobrol, misalnya "foto saya kebesaran". Laci mencarikan alat yang cocok dari {f'{JUMLAH_SEMUA:,}'.replace(',', '.')} alat gratis dan menjelaskan cara memakainya.'
    contoh = ''.join(f'<section><h2>{e(j)}</h2><ul>' + ''.join(f'<li><a href="/tanya/?q={quote(t)}" rel="nofollow">{e(t)}</a></li>' for t in l) + '</ul></section>' for j, l in CONTOH_TANYA)
    isi = f"""{panel_laci('h1', True)}
<div class="tanya-contoh">{contoh}</div>
<section class="tanya-tentang"><h2>Siapa Laci?</h2><p>Laci adalah asisten otomatis Urusanku. Tugasnya mencocokkan kalimatmu dengan alat yang ada di situs ini, menjelaskan cara memakainya, dan menjawab hitungan ringan. Laci bukan AI umum, jadi belum bisa mengobrol soal apa saja atau mengerjakan tugasmu.</p><p>Semua prosesnya berjalan di browser perangkatmu. Kalau alat yang kamu cari belum ada, Laci akan menawarkan untuk mengusulkannya ke pembuat situs, dan pesannya baru terkirim setelah kamu menekan tombol kirim.</p></section>"""
    kn = f'<link rel="canonical" href="{DASAR}/tanya/">\n'
    return kepala(judul, desk, kn, v['css'], og(judul, desk, '/tanya/', v) + ld({'@context': 'https://schema.org', '@type': 'WebApplication', 'name': 'Laci, asisten Urusanku', 'url': DASAR + '/tanya/', 'applicationCategory': 'UtilitiesApplication', 'operatingSystem': 'Web', 'inLanguage': 'id', 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'IDR'}})) + badan('tanya', isi, v)


# ---------- halaman depan ----------
# urutan kategori di lemari halaman depan: yang paling sering dicari di depan. Di HP sebelas yang pertama tampil, sisanya di balik "Lainnya"
LEMARI = 'pdf foto video-audio desain-konten surat-cv cari-kerja asn-cpns psikotes sekolah buku-cerita rumah-keluarga game kalkulator gaji-pajak usaha urusan-resmi acara-undangan sim-kendaraan waktu-ibadah ramadan teks info-perangkat'.split()
assert sorted(LEMARI) == sorted(u['slug'] for u in U.URUSAN)
MATA = '<svg class="mata" viewBox="0 0 132 58" aria-hidden="true"><rect width="132" height="58" rx="29"/><g><circle cx="40" cy="29" r="10.5"/><circle cx="92" cy="29" r="10.5"/></g></svg>'
# yang paling banyak dibuka, satu kolom satu jenis urusan
POPULER = (['alatku/%s.html' % x for x in 'kompres-pdf pdf-ke-word word-ke-pdf gabung-pdf jpg-ke-pdf tanda-tangan-pdf hapus-background kompres-gambar perjelas-foto gambar-ke-teks'.split()] + ['pasfotoku/', 'alatku/qr-code.html']
           + 'siapcpns/simulasi/ psikotesku/tes-kraepelin/ psikotesku/tes-kecermatan/ cvku/buat-cv/ cvku/surat-lamaran/ suratku/surat-izin-tidak-masuk-kerja/'.split()
           + 'hitungku/kalkulator-gaji-bersih.html hitungku/kalkulator-thr.html alatku/hitung-umur.html hitungku/kalender-2027.html alatku/roda-undian.html alatku/video-ke-mp3.html'.split())
BUKU_DEPAN = ['alice-di-negeri-ajaib', 'petualangan-sherlock-holmes', 'habis-gelap-terbitlah-terang', 'the-great-gatsby']


def ribu(n):
    return f'{n:,}'.replace(',', '.')


def lemari(v):
    """Lemari Laci: kepala dan matanya di atas, kolom kuning sebagai laci yang terbuka, lalu satu laci untuk tiap kategori."""
    kat = {u['slug']: u for u in U.URUSAN}
    li = ''.join(f'<li><a href="/{k}/">{svg(kat[k]["ikon"])}<span>{e(kat[k]["nama"])}</span></a></li>' + ('<li class="lagi"><button type="button" aria-expanded="false" data-lagi>' + svg('ellipsis') + '<span>Lainnya</span></button></li>' if n == 10 else '') for n, k in enumerate(LEMARI))
    li += f'<li><a href="/aplikasi/">{svg("layout-grid")}<span>Semua aplikasi</span></a></li><li data-adabaru><a href="/baru/">{svg("sparkles")}<span>Alat baru</span></a></li>'
    cip = ''.join(f'<li><button type="button"{f" data-q={chr(34)}{e(q)}{chr(34)}" if q else ""}>{e(t)}</button></li>' for t, q in CIP_LACI)
    return f"""<section class="lemari" id="tanya" aria-labelledby="lemari-judul" data-laci='{muatan_laci()}'>
  <div class="lm-atas"><div><h1 id="lemari-judul">Mau urus apa hari ini?</h1><p>Ketik nama alatnya, atau ceritakan masalahmu. Laci yang mencarikan dari {ribu(JUMLAH_SEMUA)} alat gratis.</p></div>{MATA}</div>
  {isian(v['indeks'])}
  <div class="laci-log" role="log" aria-label="Percakapan dengan Laci" tabindex="0" hidden></div><button type="button" class="laci-ulang" hidden>Tutup jawaban</button>
  <ul class="lima" aria-label="Unggulan">{lima()}</ul>
  <ul class="lm-laci" id="kategori" aria-label="Kategori">{li}</ul>
  <div class="terakhir" data-terakhir hidden><p>Terakhir dibuka</p><ul></ul><button type="button">Hapus</button></div>
  <ul class="laci-cip" aria-label="Contoh pertanyaan untuk Laci">{cip}</ul>
</section>"""


def lima():
    """Lima unggulan yang selalu di paling atas: urutannya permintaan pemilik situs."""
    def v(p):
        return f'{p}?v={sidik(p[1:])}'
    D = [('game', '/tabalong/', 'Keliling Tabalong', 'Game di peta asli', v('/tabalong/gbr/tugu-k.webp')), ('video', '/alatku/edit-video.html', 'Editor video', 'Tanpa watermark', '/alatku/contoh/ef/konser-glitch.webp'),
         ('foto', '/alatku/fotoku.html', 'Fotoku', 'Edit foto dan PSD', v('/aset/sorot/foto-pantai.webp')), ('tiga', '/alatku/dimensiku.html', 'Dimensiku', 'Desain 3D', v('/aset/sorot/warung3d.webp')), ('radio', '/alatku/radio-online.html', 'Radio Online', 'Ratusan stasiun', '/alatku/assets/ikon-radio.svg')]
    return ''.join(f'<li class="l-{k}"><a href="{u}" data-stat="lima-{k}"><img src="{g}" alt="" decoding="async"><span><b>{e(n)}</b><small>{e(t)}</small></span></a></li>' for k, u, n, t, g in D)


# ---------- kapasitas dan kondisi seluruh situs ----------
SITUS_SEMUA = [('Halaman depan', '/', AKAR_HUB), ('Alatku', '/alatku/', '/home/claude/alatku-repo')] + [(n, f'/{k}/', f'/home/claude/situs/{k}') for k, n in (('hitungku', 'Hitungku'), ('siapcpns', 'SiapCPNS'), ('pasfotoku', 'PasFotoku'), ('suratku', 'Suratku'), ('cvku', 'CVku'), ('psikotesku', 'Psikotesku'), ('pangkatku', 'Pangkatku'), ('bendaharaku', 'Bendaharaku'), ('tanahku', 'Tanahku'))]


def kapasitas():
    """Ukuran yang tampil di tiap situs (MB) terhadap batas resmi GitHub Pages, 1 GB per situs."""
    if kapasitas.simpan is None:
        o = []
        for n, u, d in SITUS_SEMUA:
            t = b = 0
            for r, ds, fs in os.walk(d):
                ds[:] = [x for x in ds if x not in ('.git', 'node_modules')]
                for f in fs:
                    t += os.path.getsize(os.path.join(r, f)); b += 1
            o.append((n, u, t / 1048576, b))
        kapasitas.simpan = o
    o = kapasitas.simpan
    puncak = max(o, key=lambda x: x[2])
    p = puncak[2] / 1024 * 100
    return {'situs': o, 'puncak': puncak, 'p': p, 'kata': 'Aman' if p < 60 else 'Mulai penuh' if p < 80 else 'Perlu dirapikan', 'kls': 'aman' if p < 60 else 'awas' if p < 80 else 'penuh'}


kapasitas.simpan = None


PINDAH_KONDISI = True  # permintaan 29 Des: kapasitas hanya di menu admin


def halaman_kondisi(v):
    K = kapasitas()
    total = sum(s[2] for s in K['situs'])
    hari = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8)))
    BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']
    B = json.load(open('admin/berat.json', encoding='utf-8'))

    def mb(x):
        return (f'{x:.0f}' if x >= 10 else f'{x:.1f}'.replace('.', ',')) + ' MB'
    li = ''.join(f'<li data-cek="{u}"><b>{e(n)}</b><span class="nl">{mb(t)}</span><i class="jalur"><i style="width:{max(.6, t / 10.24):.1f}%"></i></i><small>{ribu(b)} berkas</small><small class="hs"></small></li>' for n, u, t, b in sorted(K['situs'], key=lambda x: -x[2]))
    isi = f"""<div class="kondisi">
<h1>Kapasitas dan kondisi situs</h1>
<p class="putus {K['kls']}"><b>{K['kata']}</b><span>{'Masih longgar untuk ditambah.' if K['kls'] == 'aman' else 'Tambah berkas seperlunya saja.' if K['kls'] == 'awas' else 'Berkas besar perlu dipindahkan dulu.'} Bagian yang paling penuh, {e(K['puncak'][0].lower())}, baru memakai {K['p']:.0f}% dari jatahnya.</span></p>
<dl class="tiga"><div><dt>Penyimpanan</dt><dd>{K['p']:.0f}%</dd><p>{mb(K['puncak'][2])} dari 1 GB di bagian yang paling penuh. Semua bagian dijumlah: {mb(total)}.</p></div>
<div><dt>Kuota kunjungan</dt><dd>di bawah 1%</dd><p>Jatahnya 100 GB per bulan untuk tiap bagian.</p></div>
<div><dt>Berat halaman</dt><dd>{ribu(B['semua'][0])} KB</dd><p>Rata-rata saat pertama dibuka, dari {ribu(B['n'])} halaman yang diukur.</p></div></dl>
<h2>Tiap bagian</h2>
<p class="kt">Setiap bagian punya jatah 1 GB sendiri. <span data-hasil>Memeriksa apakah semuanya menjawab.</span></p>
<ul class="meter">{li}</ul>
<h2>Prosesor dan memori</h2>
<p class="kt">Tidak ada server yang bisa kepenuhan. GitHub hanya mengirim berkasnya, lalu semua alat bekerja di HP atau laptopmu. Berapa pun jumlah alatnya, prosesor dan memori server tidak ikut naik.</p>
<p class="kt">Ukuran dihitung {hari.day} {BLN[hari.month - 1]} {hari.year}. Batas resminya ada di <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits" rel="noopener">dokumentasi GitHub Pages</a>.</p>
</div>
<style>.kondisi{{max-width:860px;margin:clamp(20px,4vw,48px) auto 0}}.kondisi h1{{font-size:clamp(1.9rem,1.3rem + 2.4vw,3rem);letter-spacing:-.045em;line-height:1.05}}.kondisi h2{{margin-top:44px;font-size:1.5rem;letter-spacing:-.03em}}.putus{{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;margin-top:22px;padding:20px 24px;border-radius:22px;background:#0b6b3d;color:#fff;font-size:1.05rem}}.putus b{{font-size:2.2rem;letter-spacing:-.04em;line-height:1.1}}.putus span{{flex:1 1 300px}}.putus.awas{{background:#8a5200}}.putus.penuh{{background:#a3271f}}.tiga{{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:22px 30px;margin-top:28px}}.tiga dt{{color:var(--redup)}}.tiga dd{{margin:0;font-size:1.8rem;font-weight:800;letter-spacing:-.04em}}.tiga p,.kt{{margin-top:6px;color:var(--redup);line-height:1.5;max-width:62ch}}.meter{{list-style:none;padding:0;margin-top:18px;display:grid;gap:18px}}.meter li{{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 14px}}.meter .nl{{font-weight:700}}.jalur{{grid-column:1/-1;display:block;height:9px;border-radius:5px;background:var(--garis);overflow:hidden}}.jalur i{{display:block;height:100%;border-radius:5px;background:#17a35d}}.meter small{{color:var(--redup)}}.meter .hs{{text-align:right}}</style>
<script>(function () {{ var L = [].slice.call(document.querySelectorAll('[data-cek]')), ok = 0, n = 0, h = document.querySelector('[data-hasil]'); L.forEach(function (x) {{ var t = performance.now(), s = x.querySelector('.hs'); fetch(x.getAttribute('data-cek') + '?cek=' + Date.now(), {{ cache: 'no-store' }}).then(function (r) {{ if (!r.ok) throw 0; ok++; s.textContent = 'Menjawab dalam ' + (Math.round((performance.now() - t) / 10) / 100).toLocaleString('id-ID') + ' detik'; }}).catch(function () {{ s.textContent = 'Tidak menjawab'; }}).then(function () {{ if (++n === L.length) h.textContent = ok === n ? 'Barusan diperiksa dari perangkatmu: semuanya menjawab.' : ok + ' dari ' + n + ' menjawab. Periksa internetmu, lalu muat ulang.'; }}); }}); }})();</script>"""
    if PINDAH_KONDISI: return f'<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Kapasitas situs</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=/admin/#kapasitas"></head><body><p><a href="/admin/#kapasitas">Kapasitas situs ada di menu admin</a></p></body></html>'
    return kepala('Kapasitas dan Kondisi Situs | Urusanku', 'Ukuran, kuota, dan kondisi seluruh bagian Urusanku saat ini.', f'<link rel="canonical" href="{DASAR}/kondisi/">\n<meta name="robots" content="noindex, follow">\n', v['css'], og('Kapasitas dan kondisi Urusanku', 'Ukuran, kuota, dan kondisi seluruh bagian situs.', '/kondisi/', v)) + badan('kondisi', isi, v)


def tautan(l, awal):
    return '<ul class="cip">' + ''.join(f'<li><a href="{u}" data-stat="{awal}-{k}">{e(t)}</a></li>' for u, t, k in l) + '</ul>'


def besar_tabalong():
    kl = [('/tabalong/main/', 'Main sekarang', 'main'), ('/tabalong/wisata/', 'Tempat wisata Tabalong', 'wisata'), ('/tabalong/cara-main/', 'Cara main', 'cara')]
    return f"""<li class="bs bs-tabalong" data-lahir="{LAHIR_APLIKASI['tabalong']}"><img class="bs-latar" src="/tabalong/gbr/tugu.webp?v={sidik('tabalong/gbr/tugu.webp')}" alt="Tugu Obor Tabalong saat senja di dalam permainan" width="1920" height="1080" loading="lazy" decoding="async"><div class="bs-teks"><h3><a href="/tabalong/" data-stat="sorot-tabalong">Keliling Tabalong</a></h3><p>Game di peta Tabalong yang sebenarnya. Jaga warung Nini, jelajahi 131 desa, memancing, main catur, dan bangun rumah.</p>{tautan(kl, 'sorot-tabalong')}</div></li>"""


def besar_psikotes():
    """Lembar Kraepelin yang bisa diisi: tujuh lajur kiri sudah dikerjakan, lajur tengah menunggu jari pengunjung."""
    kl = [('/psikotesku/program-latihan/', 'Program latihan harian', 'program'), ('/psikotesku/psikotes-operator-pabrik/', 'Operator pabrik', 'pabrik'), ('/psikotesku/psikotes-bank/', 'Bank', 'bank'), ('/psikotesku/psikotes-admin/', 'Admin', 'admin'), ('/psikotesku/tes-akhlak-bumn/', 'BUMN', 'bumn')]
    LJ, BR, SX, SY, X0, DASAR = 14, 9, 44, 36, 24, 316
    acak = random.Random(20270120)
    A = [[acak.randint(1, 9) for _ in range(BR)] for _ in range(LJ)]
    isi = [4, 5, 5, 6, 5, 6, 6]
    x, y = (lambda k: X0 + k * SX), (lambda r: DASAR - r * SY)
    angka = ''.join(f'<text class="pk-a{" lalu" if k < len(isi) else ""}">' + ''.join(f'<tspan x="{x(k)}" y="{y(r)}">{d}</tspan>' for r, d in enumerate(L)) + '</text>' for k, L in enumerate(A))
    tulis = ''.join('<text class="pk-t">' + ''.join(f'<tspan x="{x(k) + 17}" y="{y(r) - SY / 2}">{(A[k][r] + A[k][r + 1]) % 10}</tspan>' for r in range(n)) + '</text>' for k, n in enumerate(isi))
    pena = ' '.join(f'{x(k) + 17},{y(n)}' for k, n in enumerate(isi))
    k0 = len(isi)
    tombol = ''.join(f'<button type="button" data-v="{d}">{d}</button>' for d in (1, 2, 3, 4, 5, 6, 7, 8, 9, 0))
    data = json.dumps({'a': A[k0:], 'k': k0, 'x': X0, 'sx': SX, 'sy': SY, 'y': DASAR}, separators=(',', ':'))
    return f"""<li class="bs bs-psikotes" data-lahir="{LAHIR_APLIKASI['program-psikotes']}"><div class="bs-teks"><h3><a href="/psikotesku/" data-stat="sorot-psikotes">Psikotesku</a></h3><p>Isi tanggal tesmu, dapatkan latihan psikotes harian yang makin lama makin mirip tes sungguhan. Ada simulasi untuk pabrik, bank, kasir, admin, dan BUMN.</p><p class="pk-program" data-program hidden></p>{tautan(kl, 'sorot-psikotes')}</div>
    <div class="pk" data-lembar='{data}'><svg viewBox="0 0 620 340" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Lembar tes Kraepelin dengan garis hasil kerja"><rect class="pk-s" x="{x(k0) - 15}" y="{y(1) - 26}" width="46" height="{SY + 33}" rx="8"/>{angka}{tulis}<polyline class="pk-g" points="{pena}"/></svg>
    <div class="pk-papan" role="group" aria-label="Tombol angka">{tombol}</div><p class="pk-ket" aria-live="polite">Coba: jumlahkan dua angka yang disorot, ketuk angka terakhirnya. 7 + 8 = 15, ketuk 5.</p></div></li>"""


def besar_koding():
    kl = [('/pemrograman/html/', 'HTML', 'html'), ('/pemrograman/sql/', 'SQL', 'sql'), ('/pemrograman/pilih/', 'Bantu memilih bahasa', 'pilih'), ('/pemrograman/banding/', 'Bandingkan dua bahasa', 'banding'), ('/pemrograman/editor/', 'Editor kode online', 'editor')]
    W = {'web': ('#ff9c7d', '#cf6a4b'), 'app': ('#8dbfff', '#588fd6'), 'sis': ('#c6d0d9', '#94a2af'), 'dat': ('#88dbaa', '#4fa877'), 'skr': ('#ffd05a', '#d29d24'), 'kla': ('#eee1c2', '#bfae84')}
    T = [('python', 'Py', 'Python', 'dat', 'print("Halo, dunia!")'), ('javascript', 'JS', 'JavaScript', 'web', 'console.log("Halo, dunia!");'), ('java', 'Java', 'Java', 'app', 'System.out.println("Halo, dunia!");'), ('c', 'C', 'C', 'sis', 'printf("Halo, dunia!\\n");'), ('cpp', 'C++', 'C++', 'sis', 'cout << "Halo, dunia!";'),
         ('csharp', 'C#', 'C#', 'app', 'Console.WriteLine("Halo, dunia!");'), ('php', 'PHP', 'PHP', 'web', 'echo "Halo, dunia!";'), ('kotlin', 'Kt', 'Kotlin', 'app', 'println("Halo, dunia!")'), ('go', 'Go', 'Go', 'sis', 'fmt.Println("Halo, dunia!")'), ('rust', 'Rs', 'Rust', 'sis', 'println!("Halo, dunia!");'),
         ('ruby', 'Rb', 'Ruby', 'skr', 'puts "Halo, dunia!"'), ('pascal', 'Pas', 'Pascal', 'kla', "writeln('Halo, dunia!');"), ('lua', 'Lua', 'Lua', 'skr', 'print("Halo, dunia!")'), ('r', 'R', 'R', 'dat', 'cat("Halo, dunia!")'), ('bash', 'Sh', 'Bash', 'skr', 'echo "Halo, dunia!"')]
    tb = ''.join(f'<button type="button" style="--a:{W[r][0]};--b:{W[r][1]}" data-id="{i}" data-nm="{e(n)}" data-kd="{e(k)}" aria-pressed="{"true" if i == "python" else "false"}" aria-label="{e(n)}"><span>{e(s)}</span></button>' for i, s, n, r, k in T)
    return f"""<li class="bs bs-koding" data-lahir="{LAHIR_APLIKASI['pemrograman']}"><div class="bs-teks"><h3><a href="/pemrograman/" data-stat="sorot-koding">Kodingku</a></h3><p>Belajar 45 bahasa pemrograman dari nol. Contohnya langsung dijalankan, latihannya diperiksa otomatis.</p>{tautan(kl, 'sorot-koding')}</div>
    <div class="kd" data-koding><div class="kd-layar"><code>{e(T[0][4])}</code><a href="/pemrograman/python/" data-stat="sorot-koding-bahasa">Belajar Python</a></div><div class="kd-papan" role="group" aria-label="Pilih bahasa">{tb}</div></div></li>"""


def besar_buku():
    sampul = ''.join(f'<li><a href="/buku/{k}/" data-stat="sorot-buku"><img src="/buku/sampul/{k}.webp" alt="{e(next(b for b in _bk if b[0] == k)[1])}" width="360" height="540" loading="lazy" decoding="async"></a></li>' for k in BUKU_DEPAN)
    kt = [('/buku/kategori/detektif/', 'Detektif', 'detektif'), ('/buku/kategori/romansa/', 'Kisah cinta', 'romansa'), ('/buku/kategori/anak/', 'Anak', 'anak'), ('/buku/indonesia/', 'Buku lama Indonesia', 'indonesia'), ('/buku/sekolah/', 'Buku sekolah', 'sekolah'), ('/makalah/', 'Jurnal dan makalah', 'makalah')]
    return f"""<li class="bs bs-buku" data-lahir="{LAHIR_APLIKASI['buku']}"><div class="bs-teks"><h3><a href="/buku/" data-stat="sorot-buku">Toko Buku</a></h3><p>{len(_bk)} buku gratis. Halamannya dibalik seperti buku asli, banyak yang bergambar.</p>{tautan(kt, 'sorot-buku')}</div>
    <ul class="bs-rak" aria-label="Buku di rak">{sampul}</ul></li>"""


def besar_perbaikan():
    kl = [('/perbaikan/kipas-angin/#gejala-1', 'Kipas mendengung', 'kipas'), ('/perbaikan/keran/#gejala-1', 'Keran menetes', 'keran'), ('/perbaikan/mesin-cuci/', 'Mesin cuci', 'mesin-cuci'), ('/perbaikan/motor/', 'Motor', 'motor'), ('/perbaikan/hp/', 'HP', 'hp'), ('/perbaikan/laptop/', 'Laptop', 'laptop')]
    return f"""<li class="bs bs-bengkel" data-lahir="{LAHIR_APLIKASI['perbaikan']}"><div class="bs-teks"><h3><a href="/perbaikan/" data-stat="sorot-bengkel">Bengkel Sendiri</a></h3><p>{_pb["panduan"]} panduan bergambar untuk memperbaiki barang rusak, langkah demi langkah.</p>{tautan(kl, 'sorot-bengkel')}</div>
    <div class="bs-kipas" data-kipas="/aset/sorot/kipas.avif?v={sidik('aset/sorot/kipas.avif')}"><img src="/aset/sorot/kipas.webp?v={sidik('aset/sorot/kipas.webp')}" alt="Kipas angin yang terbongkar: jaring, baling, dinamo, dan tutupnya" width="953" height="579" loading="lazy" decoding="async"></div>
    <div class="bs-meteran"><label for="bongkar">Geser untuk membongkar</label><input id="bongkar" type="range" min="0" max="100" value="100"></div></li>"""


def besar_foto():
    kl = [('/alatku/buka-psd.html', 'Buka file PSD', 'psd'), ('/alatku/hapus-background.html', 'Hapus latar foto', 'latar'), ('/alatku/hapus-objek.html', 'Hapus objek', 'objek'), ('/alatku/perjelas-foto.html', 'Perjelas foto', 'perjelas')]
    lp = [('akhir', 'akhir tahun'), ('liburan', 'LIBURAN'), ('bingkai', 'Bingkai'), ('senja', 'Warna senja')]

    def im(k, x='alt=""'):
        return f'<img src="/aset/sorot/foto-{k}.webp?v={sidik("aset/sorot/foto-" + k + ".webp")}" {x} width="480" height="600" loading="lazy" decoding="async">'
    tumpuk = im('pantai', 'alt="Contoh poster liburan yang tersusun dari lima lapisan"') + ''.join(im(k, f'alt="" data-k="{k}"') for k, _ in reversed(lp))
    baris_lapis = ''.join(f'<li><label title="Tampilkan atau sembunyikan">{im(k)}<span>{n}</span><input type="checkbox" checked data-l="{k}" aria-label="Tampilkan lapisan {n}">{svg("eye")}{svg("eye-off")}</label></li>' for k, n in lp)
    return f"""<li class="bs bs-foto" data-lahir="{LAHIR_APLIKASI['fotoku']}"><div class="bs-teks"><h3><a href="/alatku/fotoku.html" data-stat="sorot-foto">Fotoku</a></h3><p>Edit foto berlapis seperti di Photoshop, langsung di browser. File PSD bisa dibuka dan disimpan.</p>{tautan(kl, 'sorot-foto')}</div>
    <div class="fl" data-fl><a class="fl-kanvas" href="/alatku/fotoku.html" data-stat="sorot-foto-contoh" aria-label="Buka Fotoku">{tumpuk}</a>
    <ul class="fl-lapis" aria-label="Lapisan contoh">{baris_lapis}<li><div>{im('pantai')}<span>Pantai</span>{svg('lock')}</div></li></ul></div></li>"""


def besar_tiga():
    kl = [('/alatku/tulisan-3d.html', 'Tulisan 3D', 'tulisan'), ('/alatku/logo-3d.html', 'Logo jadi 3D', 'logo'), ('/alatku/ikon-3d.html', 'Ikon 3D gratis', 'ikon'), ('/alatku/buka-file-3d.html', 'Buka file GLB dan STL', 'buka')]
    return f"""<li class="bs bs-tiga" data-lahir="{LAHIR_APLIKASI['dimensiku']}"><div class="bs-teks"><h3><a href="/alatku/dimensiku.html" data-stat="sorot-tiga">Dimensiku</a></h3><p>Desain 3D langsung di browser. Susun model yang sudah jadi, ganti bahannya, beri gerak, lalu unduh sebagai gambar, video, atau file untuk dicetak 3D.</p>{tautan(kl, 'sorot-tiga')}</div>
    <div class="bs-putar" data-putar="/aset/sorot/warung3d.avif?v={sidik('aset/sorot/warung3d.avif')}" tabindex="0" role="slider" aria-label="Putar warung 3D" aria-valuemin="0" aria-valuemax="350" aria-valuenow="0" aria-valuetext="0 derajat"><img src="/aset/sorot/warung3d.webp?v={sidik('aset/sorot/warung3d.webp')}" alt="Warung kecil 3D dengan mobil merah, pohon, dan seorang pembeli" width="482" height="372" loading="lazy" decoding="async" draggable="false"><span aria-hidden="true">Geser untuk memutar</span></div></li>"""


def besar_radio():
    g = [('berita', 'Berita'), ('pop', 'Pop'), ('dangdut', 'Dangdut'), ('kenangan', 'Kenangan'), ('daerah', 'Musik daerah'), ('islami', 'Islami'), ('rohani', 'Rohani'), ('santai', 'Santai')]
    lb = ''.join(f'<li><a href="/alatku/radio-online.html#{k}" data-stat="sorot-radio-{k}"{" class=on" if k == "dangdut" else ""}>{n}</a></li>' for k, n in g)
    return f"""<li class="bs bs-radio"><div class="bs-teks"><img src="/alatku/assets/ikon-radio.svg" alt="" width="96" height="96" loading="lazy" decoding="async"><div><h3><a href="/alatku/radio-online.html" data-stat="sorot-radio">Radio Online</a></h3><p>Ratusan radio Indonesia dan dunia. Bisa disetel berhenti sendiri saat kamu tertidur.</p></div><a class="rd-nyala" href="/alatku/radio-online.html#dangdut" data-stat="sorot-radio-nyala">Dengarkan <span>Dangdut</span></a></div>
    <div class="rd-dial" data-dial><ul aria-label="Jenis siaran">{lb}</ul><input type="range" min="0" max="7" step="0.01" value="2" aria-label="Geser jarum radio" aria-valuetext="Dangdut"></div></li>"""


def besar_lagu():
    kl = [('/lagu/backsound/', 'Backsound video', 'backsound'), ('/lagu/indonesia/', 'Musisi Indonesia', 'indonesia'), ('/lagu/daerah/', 'Lagu daerah', 'daerah'), ('/lagu/indonesia-raya/', 'Indonesia Raya', 'raya'), ('/lagu/klasik/', 'Musik klasik', 'klasik')]
    rk = [('pop', 'Pop', '#ef2b6d', '#fff', 'Shrikhand', 1.5), ('jazz', 'Jazz', '#16316e', '#ffd56b', 'Limelight', 1.6), ('akustik', 'Akustik', '#f47a1f', '#241300', 'Yellowtail', 1.9), ('rock', 'Rock', '#d4202c', '#fff', 'Anton', 1.5),
          ('lofi', 'Lo-fi', '#6552e0', '#fff', 'Titan', 1.5), ('piano', 'Piano', '#fbfbfb', '#15151a', 'Playfair', 1.5), ('hip-hop', 'Hip-hop', '#ffc400', '#1b1400', 'Bungee', 1.4), ('reggae', 'Reggae', '#0b7a40', '#fff', 'Chango', 1.28)]
    return f"""<li class="bs bs-lagu" data-lahir="{LAHIR_APLIKASI['lagu']}"><div class="bs-teks"><h3><a href="/lagu/" data-stat="sorot-lagu">Lagu Gratis</a></h3><p>Cari, dengarkan, dan unduh MP3 yang memang dibagikan musisinya. Lebih dari 290 ribu rilis.</p>
    <form class="bs-cari" action="/lagu/" role="search"><input type="search" name="q" placeholder="Judul atau suasana" aria-label="Cari lagu gratis" autocomplete="off" enterkeyhint="search"><button>Cari lagu</button></form>{tautan(kl, 'sorot-lagu')}</div>
    <ul class="bs-kaset" aria-label="Genre">{''.join(f'<li><a href="/lagu/{j}/" style="--k:{w};--t:{t};--h:P{h};--u:{u}rem" data-stat="sorot-lagu-{j}">{n}</a></li>' for j, n, w, t, h, u in rk)}</ul></li>"""


def kecil():
    R = os.path.join(AKAR_HUB, '..', 'situs', 'siapcpns')
    n = int(re.search(r'(\d+) paket tryout, ([\d.]+) soal', open(os.path.join(R, 'index.html'), encoding='utf-8').read())[2].replace('.', '')) + int(re.search(r'(\d+) soal latihan SKB', open(os.path.join(R, 'skb', 'index.html'), encoding='utf-8').read())[1])
    D = [('cpns', '/siapcpns/', 'SiapCPNS', f'Simulasi CAT dan {ribu(n)} soal berpembahasan.', None), ('siapkerja', '/loker/siap-kerja/', 'Siap kerja', 'CV, lowongan, psikotes, sampai interview.', 'siapkerja'),
         ('loker', '/loker/', 'Lowongan kerja', 'Di 514 kabupaten dan kota, plus latihan interview.', 'loker'), ('undangan', '/undangan/', 'Undangan digital', '24 tema dengan nama tamu, peta, dan musik.', 'undangan'),
         ('dokumen', '/dokumen/', 'Urus dokumen', 'Syarat, biaya, dan langkah KTP sampai paspor.', 'dokumen'), ('sim', '/sim/', 'Ujian SIM', '75 soal bergambar seperti di Satpas.', 'sim'),
         ('baca', '/baca/', 'Cerita dan komik', f'{_bc["cerita"]} cerita yang bisa dibacakan, dan komik asli.', 'baca'), ('pasfoto', '/pasfotoku/', 'Pas foto', 'Ganti latar merah, biru, atau putih, lalu cetak.', None)]
    return ''.join(f'<li{f" data-lahir={chr(34)}{LAHIR_APLIKASI[a]}{chr(34)}" if a else ""}><a href="{u}" data-stat="sorot-{k}"><img src="/aset/sorot/{k}.webp?v={sidik(f"aset/sorot/{k}.webp")}" alt="" width="640" height="460" loading="lazy" decoding="async"><span><b>{e(j)}</b></span><small>{e(t)}</small></a></li>' for k, u, j, t, a in D)


# empat kotak musiman; tanggalnya diperiksa di browser, jadi berganti sendiri
MUSIM = {'uk-twibbon': '1215-0112', 'uk-kalfoto': '1201-0131', 'uk-mundur': '1201-0102', 'uk-kumpul': '1201-0102', 'uk-isra': '1227-0105', 'uk-imlek': '0118-0207', 'uk-buku': '0103-0310', 'uk-ljk': '0311-1130', 'uk-mudik': '1231-0316', 'uk-hampers': '1231-0305', 'uk-spmb': '1231-0715'}
SOROTAN = ['uk-twibbon', 'uk-mundur', 'uk-mudik', 'uk-isra', 'uk-imlek', 'uk-buku', 'uk-hampers', 'uk-spmb', 'uk-tipu', 'uk-kalfoto', 'uk-ljk', 'uk-ucapan', 'uk-kasir', 'uk-snbt', 'uk-roda']


def musiman():
    li = '\n    '.join(UBIN[k].replace('<li ', f'<li data-musim="{MUSIM[k]}" ', 1) if k in MUSIM else UBIN[k] for k in SOROTAN)
    return f"""<section class="bagian" aria-labelledby="musim-judul">
  <div class="judul"><h2 id="musim-judul">Lagi musimnya</h2></div>
  <ul class="ubin empat">
    {li}
  </ul>
</section>
<script>(function () {{ var n = new Date(), h = (n.getMonth() + 1) * 100 + n.getDate(); document.querySelectorAll('[data-musim]').forEach(function (x) {{ var m = x.getAttribute('data-musim').split('-').map(Number); if (!(m[0] > m[1] ? h >= m[0] || h <= m[1] : h >= m[0] && h <= m[1])) x.remove(); }}); }})();</script>"""


def wallpaper():
    """Pita wallpaper dan tema HP di halaman depan; gambarnya hasil gambar aplikasi Tema HP sendiri."""
    g = ''.join(f'<img src="/wallpaper/tema/gambar/{x}.webp" alt="" width="432" height="960" loading="lazy" decoding="async">' for x in ('subuh', 'kucing', 'raksa', 'pulau', 'bara', 'kambang'))
    return f"""<section class="bagian wp" id="wallpaper" aria-labelledby="wp-judul"><div class="wp-kotak"><div class="wp-teks"><h2 id="wp-judul">Ganti suasana HP-mu</h2><p>100 wallpaper 4K dan 50 tema HP buatan sendiri. Temanya mengganti ikon dan jam sekalian.</p><div class="wp-aksi"><a href="/wallpaper/" data-stat="sorot-wallpaper">Pilih wallpaper</a><a href="/wallpaper/tema/" data-stat="sorot-tema">Lihat tema HP</a></div></div><div class="wp-hp" aria-hidden="true">{g}</div></div></section>"""


def etalase():
    """Etalase aplikasi Android berbayar, paling bawah di halaman depan. Potongannya dibuat _src/etalase/build_etalase.py."""
    ruko = open(os.path.join(AKAR_HUB, '_src', 'etalase', 'ruko.html'), encoding='utf-8').read()
    return f"""<section class="bagian etalase" id="etalase" aria-labelledby="etalase-judul">
  <div class="judul"><h2 id="etalase-judul">Etalase aplikasi usaha</h2><a href="/etalase/">Lihat semuanya</a></div>
  <p class="etalase-ket">Aplikasi Android untuk usaha kecil, jalan tanpa internet. Coba langsung di browser, pasang demonya 14 hari, beli kalau cocok.</p>
  {ruko}
</section>"""


def bagian_baru():
    return f"""<section class="bagian" data-bagian-baru aria-labelledby="baru-judul">
  <div class="judul"><h2 id="baru-judul">Baru minggu ini</h2><a href="/baru/">Semua yang baru</a></div>
  <ul class="senarai depan" data-hanya-baru>{''.join(baris(p, umur=True) for p in TERBARU[:8])}</ul>
</section>
<script>__umur(document.querySelector('[data-bagian-baru]'));</script>"""


def halaman_induk(v):
    judul = 'Urusanku: Aplikasi Web Gratis untuk PDF, Surat, CV, Gaji, dan CPNS'
    desk = ('Aplikasi web gratis: kompres PDF, desain, edit video, surat dan CV, gaji dan pajak, simulasi CAT CPNS, '
            'psikotes, buku, dan panduan memperbaiki barang.')
    data = {'@context': 'https://schema.org', '@graph': [
        {'@type': 'WebSite', '@id': DASAR + '/#situs', 'url': DASAR + '/', 'name': 'Urusanku', 'alternateName': ['urusanku.id', 'Aplikasi web gratis berbahasa Indonesia'],
         'inLanguage': 'id', 'creator': {'@type': 'Person', 'name': 'Rahmat Ridhatullah'}},
        {'@type': 'ItemList', 'name': 'Daftar aplikasi', 'itemListElement': [
            {'@type': 'ListItem', 'position': n + 1, 'url': DASAR + alamat(k), 'name': APLIKASI[k][0]} for n, k in enumerate(URUT)]}]}
    isi = f"""{lemari(v)}
{hari_ini()}
<section class="bagian" data-sorotan aria-labelledby="sorot-judul">
  <div class="judul"><h2 id="sorot-judul">Sorotan</h2><a href="/aplikasi/">Semua aplikasi</a></div>
  <ul class="besar">{besar_tabalong()}
  {besar_psikotes()}
  <li data-lahir="{LAHIR_APLIKASI['video']}">{panel_video()}</li>
  {besar_foto()}
  {besar_tiga()}
  {besar_radio()}
  {besar_buku()}
  {besar_perbaikan()}
  {besar_koding()}
  <li data-lahir="{LAHIR_APLIKASI['desainku']}">{panel_desainku()}</li>
  {besar_lagu()}</ul>
  <ul class="kecil">{kecil()}</ul>
</section>
<script>__umur(document.querySelector('[data-sorotan]'));</script>
<section class="bagian" aria-labelledby="sering-judul">
  <div class="judul"><h2 id="sering-judul">Paling sering dipakai</h2></div>
  <ul class="senarai sering">{''.join(baris(p, tanda=False, ket=False) for p in POPULER)}</ul>
</section>
{bagian_baru()}
{wallpaper()}
{musiman()}
{etalase()}"""
    css = f'<link rel="stylesheet" href="/aset/beranda.css?v={v["cssb"]}">\n'
    return kepala(judul, desk, f'<link rel="canonical" href="{DASAR}/">\n', v['css'], css + og('Urusanku: aplikasi web gratis berbahasa Indonesia', desk, '/', v) + ld(data)) + badan('/', isi, v, utama=True)


def lain(u):
    return '<nav class="lain" aria-label="Kategori lain">' + ''.join(f'<a href="/{x["slug"]}/" style="{warna(x)}">{svg(x["ikon"])}{e(x["nama"])}</a>' for x in U.URUSAN if x is not u) + '</nav>'


def halaman_kategori(u, v):
    contoh = [ALAT[p]['n'] for p in u['depan']]
    desk = f'{u["ket"]} Ada {u["n"]} alat gratis: {", ".join(contoh[:4])}, dan lainnya.'
    if len(desk) > 165:
        desk = f'{u["ket"]} Ada {u["n"]} alat gratis, tanpa daftar.'
    alamat_u = f'/{u["slug"]}/'
    data = {'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': u['judul'], 'url': DASAR + alamat_u, 'inLanguage': 'id', 'isPartOf': {'@id': DASAR + '/#situs'},
            'breadcrumb': {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Urusanku', 'item': DASAR + '/'}, {'@type': 'ListItem', 'position': 2, 'name': u['nama'], 'item': DASAR + alamat_u}]}}
    besar = {'ev': panel_video, 'dk': panel_desainku}
    if u['sorot'][0] in besar:
        kanan = f'<div class="sorot-besar">{besar[u["sorot"][0]]()}</div>'
    else:
        kanan = f'<ul class="ubin n{len(u["sorot"])}">' + ''.join(UBIN[k] if k.startswith('uk-') else kotak_aplikasi(k[2:]) for k in u['sorot']) + '</ul>'
    gid = [re.sub(r'[^a-z0-9]+', '-', g.lower()).strip('-') for g, _ in u['isi']]
    lompat = '<nav class="loncat" aria-label="Kelompok">' + ''.join(f'<a href="#{i}">{e(g)}<small>{len(ps)}</small></a>' for i, (g, ps) in zip(gid, u['isi'])) + '</nav>' if len(gid) > 1 else ''
    grup = '\n'.join(f'<section class="bagian" id="{i}" aria-labelledby="j-{i}"><div class="judul"><h2 id="j-{i}">{e(g)}</h2></div><ul class="senarai">{"".join(baris(p) for p in ps)}</ul></section>' for i, (g, ps) in zip(gid, u['isi']))
    isi = f"""<div class="kepala-urusan n{3 if u['sorot'][0] in besar else len(u['sorot'])}" style="{warna(u)}">
  <div class="ku-teks"><h1>{e(u['nama'])}</h1><p>{e(u['ket'])}</p>{lompat}</div>
  {kanan}
</div>
<div data-daftar>
{grup}
</div>
<script>__umur(document.querySelector('[data-daftar]'));</script>
{lain(u)}"""
    return kepala(u['judul'], desk, f'<link rel="canonical" href="{DASAR}{alamat_u}">\n', v['css'], og(u['judul'], desk, alamat_u, v) + ld(data)) + badan(u['slug'], isi, v)


def halaman_baru(v):
    hari, o = {}, ''
    for p in TERBARU:
        hari.setdefault(ALAT[p]['lahir'][:10], []).append(p)
    BL = 'Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember'.split()
    for t, ps in hari.items():
        y, m, d = map(int, t.split('-'))
        o += f'<section class="bagian" data-bagian-baru><div class="judul"><h2>{d} {BL[m - 1]} {y}</h2></div><ul class="senarai" data-hanya-baru>{"".join(baris(p, umur=True) for p in ps)}</ul></section>\n'
    isi = f"""<div class="kepala-urusan n0"><div class="ku-teks"><h1>Alat baru</h1><p>Alat yang dipasang dalam tujuh hari terakhir. Setelah itu alatnya ada di kategorinya masing-masing.</p></div></div>
{o}<p class="kosong-baru">Belum ada alat baru minggu ini. Pilih kategori untuk melihat semuanya, atau minta alat yang kamu butuhkan lewat tombol komentar di bawah.</p>
<script>document.querySelectorAll('[data-bagian-baru]').forEach(__umur);</script>
{lain(None)}"""
    return kepala('Alat Baru Minggu Ini | Urusanku', 'Alat gratis yang baru ditambahkan di Urusanku dalam tujuh hari terakhir.', f'<link rel="canonical" href="{DASAR}/baru/">\n<meta name="robots" content="noindex, follow">\n', v['css'], og('Alat baru di Urusanku', 'Alat gratis yang baru ditambahkan dalam tujuh hari terakhir.', '/baru/', v)) + badan('baru', isi, v)


def halaman_aplikasi(v):
    judul, desk = 'Semua Aplikasi Gratis di Urusanku', 'Toko Buku, Bengkel Sendiri, Alatku, Desainku, Undangan, Loker, Suratku, CVku, PasFotoku, Hitungku, SiapCPNS, Psikotesku, dan lainnya. Gratis dan tanpa daftar.'
    isi = f"""<div class="kepala-urusan n0"><div class="ku-teks"><h1>Semua aplikasi</h1><p>Setiap aplikasi bisa dipasang di HP: buka aplikasinya, lalu pilih Tambahkan ke layar utama.</p></div></div>
{papan()}"""
    return kepala(judul, desk, f'<link rel="canonical" href="{DASAR}/aplikasi/">\n', v['css'], og(judul, desk, '/aplikasi/', v)) + badan('aplikasi', isi, v)


def halaman_404(v):
    alih = """<script>(function () {
  var APL = ['tabalong','pemrograman','perbaikan','buku','makalah','alatku','hitungku','siapcpns','cvku','pasfotoku','suratku','psikotesku','tanahku','pangkatku','bendaharaku','baca','loker','kodepos','undangan','sim','dokumen','lagu','hapus-akun'];
  var ALIAS = {'perencana-mudik':'mudik','mudik-lebaran':'mudik','modal-hampers':'hampers','kue-lebaran':'hampers','parcel':'hampers','ppdb':'spmb','spmb-2027':'spmb','zonasi':'spmb','tipu':'kebaltipu','kebal-tipu':'kebaltipu','tes-kebal-tipu':'kebaltipu','penipuan':'kebaltipu','game-tabalong':'tabalong','laut-terdalam':'laut','palung-mariana':'laut','menyelam':'laut','tes-otak':'otak','asah-otak':'otak','senam':'olahraga','workout':'olahraga','sultan':'triliun','1-triliun':'triliun','habiskan-1-triliun':'triliun','surat-masa-depan':'kapsul','kapsul-waktu':'kapsul','masa-depan':'kapsul','keliling-tabalong':'tabalong','warung-banua':'tabalong','kodingku':'pemrograman','ngoding':'pemrograman','coding':'pemrograman','programming':'pemrograman','bahasa-pemrograman':'pemrograman','belajar-pemrograman':'pemrograman','program':'pemrograman','compiler':'pemrograman/editor','kompilator':'pemrograman/editor','editor-kode':'pemrograman/editor','ide':'pemrograman/editor','python':'pemrograman/python','javascript':'pemrograman/javascript','js':'pemrograman/javascript','java':'pemrograman/java','html':'pemrograman/html','css':'pemrograman/css','php':'pemrograman/php','sql':'pemrograman/sql','cpp':'pemrograman/cpp','c':'pemrograman/c','kotlin':'pemrograman/kotlin','golang':'pemrograman/go','rust':'pemrograman/rust','swift':'pemrograman/swift','dart':'pemrograman/dart','flutter':'pemrograman/dart','pascal':'pemrograman/pascal','lua':'pemrograman/lua','bash':'pemrograman/bash','assembly':'pemrograman/assembly','lab-keamanan':'labweb','keamanan':'labweb','pentest':'labweb','ctf':'labweb','caido':'labweb','hacking':'labweb','dimensiku':'3d','dimensi':'3d','tiga-dimensi':'3d','studio-3d':'3d','desain-3d':'3d','spline':'3d','blender':'3d','photoshop':'fotoku','photopea':'fotoku','edit-foto':'fotoku','editor-foto':'fotoku','musik':'lagu','lagu-gratis':'lagu','download-lagu':'lagu','mp3':'lagu','backsound':'lagu/backsound','indonesia-raya':'lagu/indonesia-raya','lagu-daerah':'lagu/daerah','hapusakun':'hapus-akun','delete':'hapus-akun','bengkel':'perbaikan','bengkel-sendiri':'perbaikan','perbaiki':'perbaikan','memperbaiki':'perbaikan','servis':'perbaikan','service':'perbaikan','reparasi':'perbaikan','suku-cadang':'perbaikan/suku-cadang','sparepart':'perbaikan/suku-cadang','perkakas':'perbaikan/alat','kipas-angin':'perbaikan/kipas-angin','mesin-cuci':'perbaikan/mesin-cuci','rice-cooker':'perbaikan/rice-cooker','kulkas':'perbaikan/kulkas','keran':'perbaikan/keran','kloset':'perbaikan/kloset','laci':'tanya','asisten':'tanya','ai':'tanya','chat':'tanya','chatbot':'tanya','bantuan':'tanya','urus-dokumen':'dokumen','ktp':'dokumen/ktp-hilang','ktp-hilang':'dokumen/ktp-hilang','kk':'dokumen/kk-baru','akta':'dokumen/akta-kelahiran','akta-kelahiran':'dokumen/akta-kelahiran','paspor':'dokumen/paspor','skck':'dokumen/skck','stnk':'dokumen/stnk-hilang','bpkb':'dokumen/bpkb-hilang','npwp':'dokumen/npwp','nib':'dokumen/nib','dompet-hilang':'dokumen/dompet-hilang','balik-nama':'dokumen/balik-nama-kendaraan','sertifikat':'dokumen/balik-nama-sertifikat','ujian-sim':'sim','sim-c':'sim/ujian-sim-c','sim-a':'sim/ujian-sim-a','rambu':'sim/rambu','rambu-lalu-lintas':'sim/rambu','marka':'sim/marka-jalan','tilang':'sim/denda-tilang','denda-tilang':'sim/denda-tilang','puasa':'ramadan','ramadhan':'ramadan','undangan-digital':'undangan','undangan-online':'undangan','undangan-nikah':'undangan/pernikahan','nikah':'undangan/pernikahan','kode-pos':'kodepos','cek-kode-pos':'kodepos','lowongan':'loker','lowongan-kerja':'loker','info-loker':'loker','karir':'loker','kerja':'loker','interview':'loker/latihan-interview','siap-cpns':'siapcpns','cpns':'siapcpns','pas-foto':'pasfotoku','pasfoto':'pasfotoku','cv':'cvku','psikotes':'psikotesku','surat':'suratku','hitung':'hitungku','tanah':'tanahku','pangkat':'pangkatku','bendahara':'bendaharaku','alat':'alatku','desainku':'desain','design':'desain','edit-video':'video','editor-video':'video','komik':'baca/komik','buat-komik':'baca/buat-komik','cerita':'baca/cerita','dongeng':'baca/cerita','buku':'baca','ruang-baca':'baca','ruangbaca':'baca','bacaan':'baca','pembaca':'baca/pembaca','khatam':'baca/khatam','flipbook':'baca/flipbook'};
  try {
    var p = location.pathname, s = p.split('/'), a = (s[1] || '').toLowerCase();
    if (APL.indexOf(a) >= 0 && s[1] !== a) { window.__rAlih = 1; s[1] = a; location.replace(s.join('/') + location.search + location.hash); }
    else if (ALIAS[a] && s.length <= 3) { window.__rAlih = 1; location.replace('/' + ALIAS[a] + '/'); }
  } catch (e) { /* abaikan */ }
})();</script>
<meta name="robots" content="noindex">
"""
    isi = f"""<section class="hilang" aria-labelledby="hilang-judul">
  <h1 id="hilang-judul">Halaman tidak ditemukan</h1>
  <p>Alamat <code id="alamat-salah"></code> tidak ada. Mungkin salah ketik atau halamannya sudah pindah. Cari alatnya di bawah, atau buka <a href="/">halaman utama</a>.</p>
</section>
{isian(v['indeks'], True)}
{lain(None)}"""
    return kepala('Halaman tidak ditemukan | Urusanku', 'Halaman yang kamu cari tidak ada. Cari alatnya di sini.', '', v['css'], alih) + badan('404', isi, v, ' data-halaman="404"')


# Alamat pendek yang mudah disebut: urusanku.id/fotoku, urusanku.id/desain, dan urusanku.id/video. Pratinjau tautannya diambil dari halaman ini juga.
PENDEK = {
    'tema': ('/wallpaper/tema/', '50 Tema HP Android Gratis', 'Wallpaper, ikon, dan jam berganti sekali ketuk. Jalan di semua Android.', '/wallpaper/aset/og-tema.jpg', '/wallpaper/aset/ikon.png'),
    'walpaper': ('/wallpaper/', '100 Wallpaper HP 4K Gratis', 'Wallpaper 4K buatan sendiri untuk HP.', '/wallpaper/aset/og.jpg', '/wallpaper/aset/ikon.png'),
    **{a['id']: (f"/etalase/{a['id']}/", f"{a['nama']}: Aplikasi {a['cari'][0]}", a['ket'], f"/etalase/og/{a['id']}.jpg", '/etalase/favicon.svg') for a in ETALASE},
    'tabalong-game': ('/tabalong/', 'Keliling Tabalong: Game di Peta Tabalong', 'Jaga warung, jelajahi 131 desa, memancing, main catur, dan bangun rumah di peta Tabalong yang sebenarnya.', '/tabalong/og.png', '/tabalong/favicon.svg'),
    'kodingku': ('/pemrograman/', 'Kodingku: Belajar 45 Bahasa Pemrograman', 'Python, JavaScript, Java, C++, PHP, dan lainnya. Contohnya langsung dijalankan, latihannya diperiksa otomatis.', '/pemrograman/og.png', '/pemrograman/favicon.svg'),
    '3d': ('/alatku/dimensiku.html', 'Dimensiku: Desain 3D Online Gratis', 'Buat tulisan, logo, ikon, dan animasi 3D di browser, lalu unduh sebagai gambar, video, atau file 3D.', 'og-3d.jpg', 'ikon-dimensiku.svg'),
    'fotoku': ('/alatku/fotoku.html', 'Fotoku: Edit Foto Berlapis Online seperti Photoshop', 'Lapisan, topeng, kurva, penghilang noda, filter, efek teks, dan berkas PSD, langsung di browser.', 'og-foto.jpg', 'ikon-fotoku.svg'),
    'desain': ('/alatku/desainku.html', 'Desainku: Desain Grafis Online Gratis, Tanpa Watermark', 'Presentasi, poster, undangan, feed, dokumen, dan papan tulis. Tinggal ganti tulisan dan foto, lalu simpan.', 'og-desain.jpg', 'ikon-desainku.svg'),
    'kirim': ('/alatku/kirim-file.html', 'Kirim File HP ke Laptop Tanpa Kabel', 'Pindai QR atau masukkan kode, lalu kirim foto, video, dan dokumen langsung antarperangkat.', 'og.png', 'favicon.svg'),
    'ikut': ('/alatku/kuis-langsung.html#ikut', 'Ikut Kuis atau Polling: Masukkan Kode di Layar', 'Masukkan kode yang tampil di layar depan, tulis namamu, lalu jawab dari HP.', 'og.png', 'favicon.svg'),
    'lukis': ('/alatku/menggambar-online.html', 'Menggambar Online Gratis', 'Kanvas gambar dengan kuas, krayon, lapisan, dan simetri mandala, langsung di browser.', 'og.png', 'favicon.svg'),
    'koding': ('/alatku/belajar-koding.html', 'Belajar Koding untuk Anak', 'Susun blok perintah dan bantu Kobi sampai ke tujuan. 48 tantangan, langsung di browser.', 'og.png', 'favicon.svg'),
    'lab': ('/alatku/simulasi-ipa.html', 'Lab IPA Virtual', 'Praktikum fisika dan kimia langsung di browser HP atau laptop.', 'og.png', 'favicon.svg'),
    'labweb': ('/alatku/lab-keamanan.html', 'Lab Keamanan Web Berbahasa Indonesia', 'Temukan celah di situs tiruan, lalu pilih cara menutupnya. Langsung di browser.', 'og.png', 'favicon.svg'),
    'laut': ('/alatku/laut-terdalam.html', 'Laut Terdalam: Menyelam ke Dasar Palung Mariana', 'Gulir dari permukaan sampai 10.935 meter dan temui raja laut, cumi-cumi raksasa, dan bangkai Titanic.', 'og-laut.jpg', 'favicon.svg'),
    'otak': ('/alatku/tes-otak.html', 'Tes Otak Online: Reaksi, Daya Ingat, dan Ketelitian', 'Tujuh permainan pendek. Rekor dan riwayatmu tersimpan otomatis.', 'og-otak.jpg', 'favicon.svg'),
    'triliun': ('/alatku/habiskan-1-triliun.html', 'Habiskan 1 Triliun: Game Belanja Uang Sultan', 'Kamu punya satu triliun rupiah. Sanggup menghabiskannya tepat Rp0?', 'og-triliun.jpg', 'favicon.svg'),
    'olahraga': ('/alatku/olahraga-di-rumah.html', 'Olahraga di Rumah Tanpa Alat', 'Latihan 5 sampai 15 menit dengan peraga bergerak, hitungan waktu, dan aba-aba suara.', 'og-olahraga.jpg', 'favicon.svg'),
    'kapsul': ('/alatku/surat-masa-depan.html', 'Surat untuk Diri Sendiri di Masa Depan', 'Tulis surat, segel, lalu buka lagi pada tanggal yang kamu pilih.', 'og-surat.jpg', 'favicon.svg'),
    'mudik': ('/alatku/perencana-mudik.html', 'Perencana Mudik Lebaran 2027', 'Jam berangkat, titik istirahat, waktu buka puasa di jalan, biaya bensin dan tol, serta patungan.', 'og-mudik.jpg', 'favicon.svg'),
    'hampers': ('/alatku/modal-hampers.html', 'Modal Hampers dan Kue Lebaran', 'Hitung modal, harga jual, daftar belanja, jadwal PO, dan cetak label toples.', 'og-hampers.jpg', 'favicon.svg'),
    'spmb': ('/alatku/spmb.html', 'SPMB 2027: Usia, Jarak Rumah ke Sekolah, dan Jalur', 'Tandai rumah di peta, lihat sekolah terdekat, jalur yang cocok, dan daftar berkasnya.', 'og-spmb.jpg', 'favicon.svg'),
    'kebaltipu': ('/alatku/tes-kebal-tipu.html', 'Tes Kebal Tipu: Mana Pesan yang Tipuan?', 'Sepuluh pesan masuk ke HP-mu. Tebak mana yang tipuan, lalu lihat tanda bahayanya.', 'og-tipu.jpg', 'favicon.svg'),
    'langit': ('/alatku/peta-bintang.html', 'Peta Bintang Malam Ini', 'Arahkan HP ke langit untuk mengenali rasi, planet, dan Bulan.', 'og.png', 'favicon.svg'),
    'dengar': ('/alatku/buku-audio.html', 'Buku Audio Gratis', 'Dengarkan ribuan buku klasik dan dongeng.', 'og.png', 'favicon.svg'),
    'radio': ('/alatku/radio-online.html', 'Radio Online Indonesia', 'Dengarkan radio Indonesia dan dunia langsung di browser.', 'og-radio.jpg', 'ikon-radio.svg'),
    'siap-kerja': ('/loker/siap-kerja/', 'Siap Kerja: Lima Langkah dari CV sampai Interview', 'Buat CV, cari lowongan, latihan psikotes harian, latihan interview, dan daftar periksa hari H.', '/loker/og.png', '/loker/favicon.svg'),
    'psikotes-harian': ('/psikotesku/program-latihan/', 'Program Latihan Psikotes Harian sampai Hari Tes', 'Isi tanggal tesmu, dapatkan latihan harian yang naik bertahap.', '/psikotesku/assets/img/og.png', '/psikotesku/assets/img/favicon.svg'),
    'video': ('/alatku/edit-video.html', 'Editor Video Online Gratis, Tanpa Watermark', 'Potong, gabung, beri teks, musik, dan efek langsung di browser HP atau laptop.', 'og-video.jpg', 'ikon-video.svg'),
}

assert not {x['slug'] for x in U.URUSAN} & set(PENDEK), 'alamat pendek menimpa halaman kategori'


def halaman_pendek(k):
    ke, judul, desk, og, ikon = PENDEK[k]
    resmi = ke.split('#')[0]
    return f"""<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(judul)}</title>
<meta name="description" content="{e(desk)}">
<link rel="canonical" href="{DASAR}{resmi}">
<meta http-equiv="refresh" content="0; url={ke}">
<script>location.replace('{ke}' + location.search + location.hash);</script>
<link rel="icon" href="{ikon if ikon[0] == "/" else "/alatku/assets/" + ikon}" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta property="og:site_name" content="Urusanku">
<meta property="og:url" content="{DASAR}{resmi}">
<meta property="og:title" content="{e(judul)}">
<meta property="og:description" content="{e(desk)}">
<meta property="og:image" content="{DASAR}{og if og[0] == "/" else "/alatku/assets/" + og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
</head>
<body><p><a href="{ke}">Buka {e(judul.split(':')[0])}</a></p></body>
</html>
"""


# supaya seluruh situs bisa dipasang sebagai satu aplikasi
MANIFES = {
    'id': '/', 'name': 'Urusanku', 'short_name': 'Urusanku', 'description': 'Ratusan alat gratis: PDF, foto, video, desain, surat, bacaan, gaji, dan CPNS.', 'lang': 'id',
    'start_url': '/', 'scope': '/', 'display': 'standalone', 'background_color': '#ffffff', 'theme_color': '#ffffff',
    'icons': [{'src': '/ikon-192.png?v=3', 'sizes': '192x192', 'type': 'image/png'}, {'src': '/ikon-512.png?v=3', 'sizes': '512x512', 'type': 'image/png'},
              {'src': '/ikon-512-tepi.png?v=3', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'maskable'}],
    'shortcuts': [{'name': n, 'url': u, 'icons': [{'src': g, 'sizes': 'any', 'type': 'image/svg+xml'}]} for n, u, g in
                  [('Editor video', '/alatku/edit-video.html', '/alatku/assets/ikon-video.svg'), ('Desainku', '/alatku/desainku.html', '/alatku/assets/ikon-desainku.svg'), ('Ruang Baca', '/baca/', '/baca/favicon.svg'), ('Kompres PDF', '/alatku/kompres-pdf.html', '/alatku/assets/favicon.svg')]],
}


sys.path.insert(0, os.path.join(AKAR_HUB, '_src', 'loker'))
import interview as _IV  # noqa: E402
from posisi import P as _LOWONG  # noqa: E402
sys.path.pop(0)
# halaman isi yang dikenal asisten tetapi tidak dihitung sebagai alat: (alamat, nama, keterangan, ikon, kategori)
PENDAMPING = [(f'/loker/latihan-interview/{s}/', 'Interview ' + (n if i in ('it', 'inggris', 'cs', 'sales') else n[0].lower() + n[1:]), f'{len(_IV.G[i]["q"])} pertanyaan dan contoh jawabannya.', 'message-square-quote', 'cari-kerja')
              for i, (s, _, n, _) in _IV.HAL.items() if f'loker/latihan-interview/{s}/' not in ALAT] + [
                  (f'/loker/posisi/{x["slug"]}/', f'Loker {x["nama"] if x["slug"] == "it" else x["nama"][0].lower() + x["nama"][1:]}', 'Tugas, syarat, tes, dan lowongannya.', 'briefcase-business', 'cari-kerja') for x in _LOWONG if f'loker/posisi/{x["slug"]}/' not in ALAT] + [
                  ('/wallpaper/', 'Wallpaper HP 4K', '100 wallpaper 4K buatan sendiri untuk layar HP. Gratis diunduh.', 'image', 'desain-konten'), ('/wallpaper/tema/', 'Tema HP Android', '50 tema: wallpaper, ikon, dan jam berganti sekali ketuk.', 'palette', 'desain-konten'),
                  ('/etalase/', 'Etalase aplikasi usaha', 'Aplikasi Android berbayar untuk warung, laundry, kos, bengkel, dan servis HP. Bisa dicoba di browser.', 'store', 'usaha')] + [(f"/etalase/{a['id']}/", f"{a['nama']}, aplikasi {a['cari'][0]}", a['ket'], a['ikon'], 'usaha') for a in ETALASE]


def data_tanya(indeks):
    """Bahan asisten (aset/tanya.json): semua alat beserta kategori, kata kunci, dan langkah pemakaiannya, daftar daerah, dan kalender Hijriah."""
    kata_u = {}
    for r in indeks['h']:
        k = indeks['s'][r[0]][0]
        kata_u[('/' + k if k else '') + '/' + r[1]] = ' '.join(dict.fromkeys((r[2].lower() + ' ' + re.sub(r'\.html$', '', r[1]).replace('-', ' ').replace('/', ' ') + ' ' + (r[3] or '')).split())) if len(r) < 5 or r[4] != 3 else ''
    ke = {u['slug']: i for i, u in enumerate(U.URUSAN)}
    utama = {('/' + indeks['s'][r[0]][0] if indeks['s'][r[0]][0] else '') + '/' + r[1] for r in indeks['h'] if len(r) > 4 and r[4] in (2, 3)} | {'/' + p for u in U.URUSAN for p in u['depan']}
    alat = []
    BUANG_T = set('yang dan atau untuk dengan dari pada di ke ini itu apa apakah bagaimana kenapa mengapa berapa bisa bisakah tidak saya kamu mu nya ada adalah harus boleh jika kalau saat lain lainnya juga lebih cara pertanyaan umum lihat semua alat daftar isi contoh catatan memakai pakai penting sebelum sesudah kapan mana siapa supaya agar hasil hasilnya'.split())
    for p, x in ALAT.items():
        langkah = None
        app, jl = p.split('/', 1)
        berkas = os.path.join(_alatku, jl) if app == 'alatku' else os.path.join(AKAR_HUB, p, 'index.html') if app in CABANG else os.path.join(AKAR_REPO, 'situs', app, jl + 'index.html' if jl == '' or jl.endswith('/') else jl)
        isi = open(berkas, encoding='utf-8').read() if os.path.exists(berkas) else ''
        isi = re.sub(r'<(nav|footer|header|aside|script|style)\b.*?</\1>', ' ', isi, flags=re.S)
        soal = ' '.join(bersih(t) for t in re.findall(r'<dt>(.*?)</dt>|<summary>(.*?)</summary>|<h2[^>]*>(.*?)</h2>|<h3[^>]*>(.*?)</h3>', isi, re.S) for t in t if t)
        dikenal = set(re.findall(r'[a-z0-9]+', (x['n'] + ' ' + x['k'] + ' ' + kata_u.get(x['u'], '')).lower()))
        soal = ' '.join([w for w in dict.fromkeys(re.findall(r'[a-z0-9]+', soal.lower())) if w not in dikenal and w not in BUANG_T and len(w) > 2 and not w.isdigit()][:28])
        if app == 'alatku':
            m = re.search(r'<ol class="how">(.*?)</ol>', isi, re.S)
            if m:
                langkah = [re.sub(r'\b(kotak|area|kolom|formulir|panel|tabel|daftar|pilihan|isian)( [a-z]+)? di (?:atas|bawah|samping|kiri|kanan)\b', r'\1\2', re.sub(r'\s+([.,;:])', r'\1', bersih(re.sub(r'</?(?:strong|b)>', '**', t)))) for t in re.findall(r'<li>(.*?)</li>', m[1], re.S)][:3]
        alat.append([x['u'], x['n'], x['k'], ke[x['ur']['slug']], kata_u.get(x['u'], ''), langkah, 1 if x['u'] in utama else 0, 0, soal])
    for u, n, k, _, kt in PENDAMPING:
        alat.append([u, n, k, ke[kt], kata_u.get(u, ''), None, 0, 0, ''])
    daerah = []
    for pv, slug in re.findall(r'/kodepos/([a-z-]+)/((?:kabupaten|kota)-[a-z0-9-]+)/<', open(os.path.join(AKAR_HUB, 'kodepos', 'sitemap.xml'), encoding='utf-8').read()):
        h = open(os.path.join(AKAR_HUB, 'kodepos', pv, slug, 'index.html'), encoding='utf-8').read()
        nama = re.search(r'(Kabupaten|Kota(?: Administrasi)?) ([^<|,:]+)', bersih(re.search(r'<h1[^>]*>(.*?)</h1>', h, re.S)[1]))
        jenis = 'Kota' if slug.startswith('kota') else 'Kabupaten'
        if not os.path.exists(os.path.join(AKAR_REPO, 'situs', 'hitungku', f'jadwal-sholat-{slug}.html')) and slug != 'kabupaten-ogan-komering-ilir':  # di Hitungku alamatnya kabupaten-ogan-komering
            print('daerah tanpa jadwal sholat:', slug, file=sys.stderr)
        daerah.append([jenis, nama[2].strip(), pv])
    hijri = json.loads(data_hari())['b']
    sementara = os.path.join(tempfile.gettempdir(), 'tanya-alat.json')
    with open(sementara, 'w', encoding='utf-8') as f:
        json.dump({'alat': alat, 'kat': [[u['slug'], u['nama']] for u in U.URUSAN], 'daerah': daerah, 'hijri': hijri, 'jumlah': JUMLAH_SEMUA}, f, ensure_ascii=False, separators=(',', ':'))
    r = subprocess.run(['node', os.path.join(AKAR_HUB, '_src', 'tanya', 'build_tanya.mjs'), sementara], capture_output=True, text=True)
    print((r.stdout + r.stderr).strip())
    if r.returncode:
        raise SystemExit('asisten gagal dirakit')


def main():
    os.chdir(AKAR_HUB)
    indeks = buat_indeks()
    with open('cari.json', 'w', encoding='utf-8') as f:
        json.dump(indeks, f, ensure_ascii=False, separators=(',', ':'))
    data_tanya(indeks)
    # nama dan ikon semua alat, dibaca halaman depan hanya bila ada riwayat "Terakhir dibuka"
    with open('aset/katalog.json', 'w', encoding='utf-8') as f:
        warna = {u['slug']: u['warna'] for u in U.URUSAN}
        json.dump({x['u']: [x['n'], x['i'], *x['ur']['warna']] for x in ALAT.values()} | {u: [n, lucide(i), *warna[kt]] for u, n, _, i, kt in PENDAMPING}, f, ensure_ascii=False, separators=(',', ':'))
    global RAK
    open('aset/rak.css', 'w', encoding='utf-8').write(rak_css())
    RAK = f'<link rel="stylesheet" href="/aset/rak.css?v={sidik("aset/rak.css")}">\n'
    v = {'css': sidik('aset/hub.css'), 'cssb': sidik('aset/beranda.css'), 'jsb': sidik('aset/beranda.js'), 'js': sidik('aset/hub.js'), 'ty': sidik('aset/tanya-ui.js'), 'indeks': sidik('cari.json'),
         'og': sidik('og.png') if os.path.exists('og.png') else '1'}
    open('index.html', 'w', encoding='utf-8').write(halaman_induk(v))
    open('404.html', 'w', encoding='utf-8').write(halaman_404(v))
    for k, isi in [(u['slug'], halaman_kategori(u, v)) for u in U.URUSAN] + [('baru', halaman_baru(v)), ('aplikasi', halaman_aplikasi(v)), ('tanya', halaman_tanya(v)), ('kondisi', halaman_kondisi(v))]:
        os.makedirs(k, exist_ok=True)
        open(os.path.join(k, 'index.html'), 'w', encoding='utf-8').write(isi)
    with open('manifest.webmanifest', 'w', encoding='utf-8') as f:
        json.dump(MANIFES, f, ensure_ascii=False, indent=1)
    with open(_IK, 'w', encoding='utf-8') as f:
        json.dump(dict(sorted(IKON.items())), f, ensure_ascii=False, indent=0)
    for k in PENDEK:
        os.makedirs(k, exist_ok=True)
        open(os.path.join(k, 'index.html'), 'w', encoding='utf-8').write(halaman_pendek(k))
    hari = datetime.date.today().isoformat()
    open('sitemap.xml', 'w', encoding='utf-8').write(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + ''.join(f'  <url><loc>{DASAR}/{k}</loc><lastmod>{hari}</lastmod></url>\n' for k in [''] + [u['slug'] + '/' for u in U.URUSAN] + ['aplikasi/', 'tanya/']) + '</urlset>\n')
    peta = [f'{DASAR}/sitemap.xml'] + [f'{DASAR}/{k}/sitemap.xml' for k in ['alatku', 'hitungku', 'siapcpns', 'cvku', 'pasfotoku', 'suratku', 'psikotesku', 'tanahku', 'pangkatku', 'bendaharaku', 'wallpaper'] + CABANG]
    open('robots.txt', 'w', encoding='utf-8').write('User-agent: *\nAllow: /\n\n' + ''.join(f'Sitemap: {u}\n' for u in peta))
    print(f"{len(indeks['h'])} halaman di indeks ({os.path.getsize('cari.json')} byte); css {v['css']}, js {v['js']}, indeks {v['indeks']}")


if __name__ == '__main__':
    main()
