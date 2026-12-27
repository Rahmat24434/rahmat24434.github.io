"""Bank pertanyaan interview dan halaman-halamannya: latihan, pertanyaan per posisi, dan perkenalan diri.
Sumber tulisannya wawancara/*.txt. Huruf depan tiap baris: I pengantar, U tes yang menyertai, B yang disiapkan, Y tanya balik,
T pertanyaan, N yang dinilai, C cara menjawab, J contoh jawaban, H yang dihindari."""
import json
import os
import re

SINI = os.path.dirname(os.path.abspath(__file__))
UMUM5 = ('buka', 'diri', 'cerita', 'situasi', 'gaji')
# id -> (slug, nama untuk judul, nama pendek, slug halaman lowongan bila ada)
HAL = {
    'admin': ('admin', 'Admin', 'Admin', 'admin'),
    'kasir': ('kasir', 'Kasir dan Pramuniaga', 'Kasir dan pramuniaga', 'kasir'),
    'cs': ('customer-service', 'Customer Service', 'Customer service', 'customer-service'),
    'sales': ('sales', 'Sales dan Marketing', 'Sales dan marketing', 'sales'),
    'gudang': ('staf-gudang', 'Staf Gudang', 'Staf gudang', 'staf-gudang'),
    'produksi': ('operator-produksi', 'Operator Produksi', 'Operator produksi', 'operator-produksi'),
    'sopir': ('driver-kurir', 'Driver dan Kurir', 'Driver dan kurir', 'driver'),
    'it': ('it-programmer', 'IT dan Programmer', 'IT dan programmer', 'it'),
    'keuangan': ('akuntansi', 'Staf Akuntansi', 'Akuntansi dan keuangan', 'akuntansi'),
    'guru': ('guru', 'Guru', 'Guru dan pengajar', 'guru'),
    'nakes': ('perawat', 'Perawat dan Nakes', 'Perawat dan nakes', 'perawat'),
    'resto': ('restoran-hotel', 'Barista, Waiter, dan Hotel', 'Restoran, kafe, dan hotel', 'barista'),
    'bank': ('teller-bank', 'Teller dan CS Bank', 'Teller dan CS bank', ''),
    'satpam': ('satpam', 'Satpam', 'Satpam', 'satpam'),
    'konten': ('admin-media-sosial', 'Admin Medsos dan Konten', 'Admin medsos dan konten', ''),
    'teknisi': ('teknisi-mekanik', 'Teknisi dan Mekanik', 'Teknisi dan mekanik', ''),
    'pimpin': ('supervisor-manajer', 'Supervisor dan Manajer', 'Supervisor dan manajer', ''),
    'magang': ('magang-pkl', 'Magang dan PKL', 'Magang dan PKL', 'fresh-graduate'),
    'bersih': ('cleaning-service', 'Cleaning Service dan OB', 'Cleaning service dan OB', 'cleaning-service'),
    'remote': ('kerja-dari-rumah', 'Kerja dari Rumah', 'Kerja dari rumah', 'kerja-dari-rumah'),
    'inggris': ('bahasa-inggris', 'Bahasa Inggris', 'Bahasa Inggris', ''),
    'lulusan': ('fresh-graduate', 'Fresh Graduate', 'Fresh graduate', 'fresh-graduate'),
    'pindah': ('pindah-kerja-phk', 'Pindah Kerja dan PHK', 'Pindah kerja, jeda, dan PHK', ''),
}
# slug halaman lowongan -> id kelompok pertanyaan
KE_ID = {'admin': 'admin', 'kasir': 'kasir', 'pramuniaga': 'kasir', 'customer-service': 'cs', 'sales': 'sales', 'staf-gudang': 'gudang', 'operator-produksi': 'produksi', 'driver': 'sopir', 'it': 'it', 'akuntansi': 'keuangan',
         'guru': 'guru', 'perawat': 'nakes', 'barista': 'resto', 'satpam': 'satpam', 'fresh-graduate': 'lulusan', 'lulusan-sma-smk': 'lulusan', 'cleaning-service': 'bersih', 'kerja-dari-rumah': 'remote', 'part-time': 'kasir'}
ALAMAT = {'alatku': lambda x: f'/alatku/{x}.html', 'psikotesku': lambda x: f'/psikotesku/{x}/', 'hub': lambda x: f'/{x}', 'situs': lambda x: f'/{x}'}


def baca():
    G = {}
    for f in ('1-umum.txt', '2-posisi.txt', '3-inggris.txt'):
        t = open(os.path.join(SINI, 'wawancara', f), encoding='utf-8').read()
        for b in re.split(r'^== ', t, flags=re.M)[1:]:
            kep, isi = b.split('\n', 1)
            i, nama, sub = [x.strip() for x in kep.split('|')]
            g = {'id': i, 'nama': nama, 'sub': sub, 'q': []}
            for br in isi.split('\n'):
                br = br.strip()
                if not br:
                    continue
                k, v = br[0], br[3:].strip()
                assert br[1:3] == ': ' and k in 'IUBYTNCJH', br
                if k == 'T':
                    g['q'].append({'T': v})
                elif k in 'NCJH':
                    assert k not in g['q'][-1], br
                    g['q'][-1][k] = v
                else:
                    g[k] = v if k == 'I' else [x.strip() for x in v.split(' ; ')]
            assert g['q'] and all(len(x) == 5 for x in g['q']), i
            G[i] = g
    return G


G = baca()
JML = sum(len(g['q']) for g in G.values())


def taut(t):
    """[teks](situs:halaman) menjadi tautan."""
    return re.sub(r'\[([^\]]+)\]\((\w+):([^)]*)\)', lambda m: f'<a href="{ALAMAT[m[2]](m[3])}">{m[1]}</a>', t)


def polos(t):
    return re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', t)


def data():
    """Untuk latihan di peramban: {id: [nama, [[tanya, nilai, cara, contoh, hindari], ...]]}."""
    return json.dumps({i: [HAL[i][2] if i in HAL else g['nama'], [[polos(x[k]) for k in 'TNCJH'] for x in g['q']]] for i, g in G.items()}, ensure_ascii=False, separators=(',', ':'))


def kutip(i, x, n, tag='h2', bahasa=''):
    lg = f' lang="{bahasa}"' if bahasa else ''
    return (f'<article class="wcr" id="{i}-{n + 1}"><{tag}{lg}>{x["T"]}</{tag}><div class="wcr-j"><b>Contoh jawaban</b><p{lg}>{taut(x["J"])}</p></div>'
            f'<dl><div><dt>Yang dinilai</dt><dd>{x["N"]}</dd></div><div><dt>Cara menjawab</dt><dd>{x["C"]}</dd></div><div class="wcr-h"><dt>Hindari</dt><dd>{x["H"]}</dd></div></dl></article>')


def ld(ids):
    return [(x['T'], polos(x['C'] + ' Contoh: ' + x['J'])) for i in ids for x in G[i]['q']]


# ---------- perkenalan diri ----------
BARIS = {
    'id': [('n', 'Nama saya', 'nama lengkap atau panggilan'), ('l', 'Saya', 'siapa kamu sekarang, misalnya lulusan apa atau bekerja di mana'), ('p', 'Saya pernah', 'pengalaman yang paling dekat dengan posisi ini'), ('t', 'Di sana saya', 'yang kamu kerjakan sehari-hari'),
           ('h', 'Hasilnya,', 'akibat baiknya, kalau bisa dengan angka'), ('k', 'Saya terbiasa dengan', 'dua atau tiga keahlian'), ('o', 'Saya melamar sebagai', 'posisi yang dilamar'), ('a', 'karena', 'alasan yang jujur dan spesifik'), ('r', 'Di luar pekerjaan, saya', 'satu kegiatan, hanya dipakai di versi panjang')],
    'en': [('n', 'My name is', 'nama lengkap atau panggilan'), ('l', 'I', 'siapa kamu sekarang, awali dengan kata kerja'), ('p', 'I have', 'pengalaman, awali dengan done, worked, atau helped'), ('t', 'There, I', 'tugasmu, pakai kata kerja lampau'),
           ('h', 'As a result,', 'akibat baiknya'), ('k', "I'm comfortable with", 'dua atau tiga keahlian'), ('o', "I'm applying for the position of", 'posisi yang dilamar'), ('a', 'because', 'alasan yang jujur dan spesifik'), ('r', 'Outside of work, I', 'satu kegiatan, hanya dipakai di versi panjang')],
}
CONTOH = [
    ('sma', 'Lulusan SMA atau SMK', {
        'id': ['Siti Aminah', 'baru lulus dari SMK jurusan akuntansi', 'praktik kerja tiga bulan di bagian keuangan koperasi', 'mencatat setoran sekitar 60 anggota setiap hari', 'catatan harian selalu selesai sebelum kantor tutup', 'Excel, kas kecil, dan melayani orang', 'staf administrasi', 'saya ingin menguasai administrasi dari dasar sampai dipercaya memegang sendiri', 'mengajari anak-anak tetangga membaca setiap sore'],
        'en': ['Siti Aminah', 'graduated from a vocational high school this year, majoring in accounting', 'done a three-month internship at a cooperative', 'recorded about sixty deposits every day', 'the daily records were always finished before closing time', 'Excel, petty cash, and serving people', 'administration staff', 'I want to learn office work from the basics until I can handle it on my own', 'teach the children in my neighbourhood to read']}),
    ('sarjana', 'Sarjana yang baru lulus', {
        'id': ['Raka Pratama', 'lulusan S1 Manajemen tahun ini', 'magang empat bulan di bagian pemasaran perusahaan makanan ringan', 'menyusun jadwal unggahan dan membalas pesan pelanggan', 'pesan yang tadinya dibalas keesokan hari bisa terjawab dalam satu jam', 'spreadsheet, menulis, dan berbicara di depan orang', 'staf pemasaran', 'saya ingin mengerjakan promosi dari rencana sampai evaluasinya', 'mengurus klub membaca bersama lima belas teman'],
        'en': ['Raka Pratama', 'graduated this year with a degree in management', 'done a four-month internship in the marketing team of a snack company', 'planned the weekly posts and answered messages from customers', 'customers got a reply within an hour instead of the next day', 'spreadsheets, writing, and speaking in front of people', 'marketing staff', 'I want to work on a campaign from the plan to the final report', 'run a small book club with fifteen friends']}),
    ('kerja', 'Sudah berpengalaman', {
        'id': ['Dewi Lestari', 'kasir di sebuah minimarket sejak 2024', 'dipercaya melatih empat kasir baru', 'melayani sekitar 200 pembeli dalam satu shift dan menutup kas setiap malam', 'selama setahun terakhir kas saya tidak pernah selisih', 'mesin kasir, menghitung stok, dan menghadapi keluhan', 'kepala toko', 'saya ingin mengurus tim dan stok, tidak hanya meja kasir', 'berjualan kue kering pesanan setiap akhir pekan'],
        'en': ['Dewi Lestari', 'have been a cashier at a minimarket since 2024', 'trained four new cashiers at the store', 'served about two hundred customers per shift and closed the register every night', 'my register has matched the records for the past year', 'the point-of-sale system, stock counting, and handling complaints', 'store supervisor', 'I want to manage a team and the stock, not only the register', 'sell home-made cookies at the weekend']}),
    ('pindah', 'Pindah bidang', {
        'id': ['Bagus Santoso', 'guru matematika selama tujuh tahun', 'menyusun pelatihan untuk dua puluh guru di kecamatan saya', 'membuat modulnya, memandu latihannya, dan menilai hasilnya', 'modul itu masih dipakai sampai sekarang', 'menjelaskan hal rumit dengan sederhana, membuat bahan ajar, dan mengatur waktu', 'staf pelatihan karyawan', 'bagian yang paling saya nikmati dari mengajar adalah melatih orang dewasa', 'bersepeda jarak jauh sebulan sekali'],
        'en': ['Bagus Santoso', 'have been a mathematics teacher for seven years', 'designed a training programme for twenty teachers in my district', 'wrote the module, led the sessions, and checked the results', 'the module is still used today', 'explaining difficult things in a simple way, making materials, and managing time', 'training staff', 'the part of teaching I enjoy most is training adults', 'go on a long bicycle ride once a month']}),
    ('kembali', 'Kembali bekerja setelah jeda', {
        'id': ['Rina Wulandari', 'kembali mencari kerja setelah tiga tahun mengurus anak', 'bekerja lima tahun sebagai staf gudang', 'mengatur barang masuk dan menyiapkan sekitar 80 pesanan sehari', 'salah kirim di bagian saya turun menjadi kurang dari satu dalam sebulan', 'kartu stok, barcode, dan Excel', 'admin gudang', 'anak saya sudah sekolah dan saya ingin kembali ke pekerjaan yang paling saya kuasai', 'mengelola pesanan toko daring milik adik saya'],
        'en': ['Rina Wulandari', 'am returning to work after three years of taking care of my children', 'worked as warehouse staff for five years', 'handled incoming goods and prepared about eighty orders a day', 'wrong deliveries in my section dropped to less than one a month', 'stock cards, barcode scanners, and Excel', 'warehouse administrator', 'my child is at school now and I want to go back to the work I know best', "manage the orders for my sister's online shop"]}),
    ('magang', 'Magang atau PKL', {
        'id': ['Fajar Hidayat', 'mahasiswa Teknik Informatika semester enam', 'membuat aplikasi antrean untuk klinik kampus bersama dua teman', 'mengerjakan halaman pendaftaran dan mengujinya dengan petugas', 'pasien tidak perlu lagi menulis di buku antrean', 'JavaScript, basis data, dan Git', 'peserta magang di tim pengembang', 'saya ingin melihat bagaimana aplikasi dirawat setelah dipakai banyak orang', 'ikut mengurus jaringan internet di asrama'],
        'en': ['Fajar Hidayat', 'study computer science and I am in my sixth semester', 'built a queue app for the campus clinic with two friends', 'worked on the registration page and tested it with the staff', 'patients no longer need to write in a queue book', 'JavaScript, databases, and Git', 'developer intern', 'I want to see how an app is maintained once many people use it', 'help to look after the internet network in my dormitory']}),
]


def rangkai(b, d, gaya=0):
    """Versi 60 detik, sama susunannya dengan perkenalan.js."""
    n, l, p, t, h, k, o, a, _ = d
    if b == 'id':
        return [f'Selamat pagi, Bapak dan Ibu. Nama saya {n}. Saya {l}. Saya pernah {p}. Di sana saya {t}. Hasilnya, {h}. Dari situ saya terbiasa dengan {k}. Saya melamar sebagai {o} karena {a}. Terima kasih atas kesempatannya.',
                f'Terima kasih atas waktunya, Bapak dan Ibu. Perkenalkan, saya {n}, {l}. Pengalaman yang paling dekat dengan posisi ini, saya pernah {p}. Tugas saya di sana {t}, dan hasilnya {h}. Saya terbiasa dengan {k}. Saya melamar sebagai {o} karena {a}.'][gaya]
    return [f"Good morning, and thank you for having me today. My name is {n}, and I {l}. I have {p}. There, I {t}. As a result, {h}. I'm comfortable with {k}. I'm applying for the position of {o} because {a}. Thank you.",
            f"Hello, it's nice to meet you. I'm {n}. I {l}. I have {p}. During that time, I {t}. As a result, {h}. I'm good with {k}, and I'm applying for the position of {o} because {a}."][gaya]


def buat(C, H):
    """H: fungsi dari build_loker (ik, tanya, ld_tanya, remah, P)."""
    ik, tanya, ld_tanya, remah, P, BARU = H['ik'], H['tanya'], H['ld_tanya'], H['remah'], H['P'], H['BARU']
    low = {x['slug']: x for x in P}
    C.tambah('wawancara.json', data())
    C.tambah('perkenalan.json', json.dumps({'baris': BARIS, 'contoh': [[k, n, d] for k, n, d in CONTOH]}, ensure_ascii=False, separators=(',', ':')))
    nu = sum(len(G[i]['q']) for i in UMUM5)
    urut = ['lulusan', 'pindah'] + [i for i in HAL if i not in ('lulusan', 'pindah', 'inggris')] + ['inggris']

    def daftar(kecuali=''):
        a = [('pertanyaan-umum', 'Pertanyaan umum', nu)] + [(HAL[i][0], HAL[i][2], len(G[i]['q'])) for i in urut]
        return '<ul class="harga">' + ''.join(f'<li><a href="/loker/latihan-interview/{s}/"><b>{n}</b><i></i><span>{j} pertanyaan</span></a></li>' for s, n, j in a if s != kecuali) + '</ul>'

    # ----- halaman latihan -----
    grup = lambda lb, ids: f'<optgroup label="{lb}">' + ''.join(f'<option value="{i}">{HAL[i][2]}</option>' for i in ids) + '</optgroup>'
    pil = lambda nm, isi, cek: ''.join(f'<label><input type="radio" name="{nm}" value="{v}"{" checked" if v == cek else ""}><span>{t}</span></label>' for v, t in isi)
    isi = f'''<main id="isi"><div class="lebar">{remah([('Loker', '/loker/'), ('Latihan interview', '')])}
<header class="pembuka"><h1>Latihan interview kerja</h1><p>Pewawancara bertanya, kamu menjawab dengan suara. Setelah itu lihat apa yang dinilai, contoh jawabannya, dan bagian yang perlu diulang.</p></header>
<div class="rw-siap" id="rw-siap"><form id="atur" class="kotak rw-atur">
<label class="isian">Posisi yang dilamar<select id="posisi-latih"><option value="">Umum, semua posisi</option>{grup('Pekerjaan', [i for i in HAL if i not in ('lulusan', 'pindah', 'inggris')])}{grup('Khusus', ['inggris'])}</select></label>
<fieldset class="pil"><legend>Keadaanmu</legend>{pil('keadaan', [('lulusan', 'Baru lulus'), ('pindah', 'Sudah pernah bekerja')], 'lulusan')}</fieldset>
<fieldset class="pil"><legend>Jumlah pertanyaan</legend>{pil('jumlah', [('5', '5'), ('8', '8'), ('12', '12')], '5')}</fieldset>
<fieldset class="pil"><legend>Waktu tiap jawaban</legend>{pil('waktu', [('60', '1 menit'), ('90', '1,5 menit'), ('120', '2 menit')], '90')}</fieldset>
<fieldset class="pil"><legend>Rekam jawaban</legend>{pil('rekam', [('tidak', 'Tidak'), ('suara', 'Suara'), ('video', 'Video')], 'tidak')}</fieldset>
<div class="rw-centang"><label class="centang"><input type="checkbox" id="bacakan" checked><span>Bacakan pertanyaannya</span></label>
<label class="centang" id="k-teks" hidden><input type="checkbox" id="teks"><span>Tulis ucapanku menjadi teks, lalu hitung kecepatan dan kata yang berulang</span></label></div>
<div class="baris"><button type="submit" class="tb isi" id="mulai">Masuk ruang interview</button></div>
<p class="bantu" id="ket-rekam">Rekaman hanya ada di halaman ini dan hilang saat ditutup. Tidak ada yang dikirim.</p></form><div class="rw-tamu" id="rw-tamu"></div></div>
<div id="sesi" data-soal="{C.aset('wawancara.json')}" hidden></div>
<section class="bagian" id="cerita"><header><h2>Siapkan cerita pengalamanmu</h2><p>Pertanyaan yang diawali "Ceritakan saat Anda..." bisa dijawab dengan empat atau lima cerita yang sama. Tulis ceritanya di sini, lalu tandai pertanyaan yang cocok. Tersimpan di perangkat ini.</p></header><div id="kotak-cerita"><noscript><p>Bagian ini membutuhkan JavaScript.</p></noscript></div></section>
<section class="bagian"><header><h2>Pertanyaan dan contoh jawaban menurut posisi</h2><p>{JML} pertanyaan. Tiap pertanyaan dilengkapi yang dinilai, cara menjawab, contoh, dan yang sebaiknya dihindari.</p></header>{daftar()}</section>
<section class="bagian"><header><h2>Perkenalan diri</h2><p>Hampir semua interview dimulai dari sini.</p></header><a class="tb" href="/loker/perkenalan-diri/">Susun perkenalan diri, bahasa Indonesia atau Inggris</a></section>
<section class="bagian"><header><h2>Hari interview</h2></header><div class="dua" id="hari">
<section><h3>Datang langsung</h3>{centang('l', ['Baca lagi iklan lowongannya, dan siapkan satu bukti untuk tiap syarat', 'Bawa dua salinan CV, ijazah, KTP, dan pulpen', 'Pakaian sudah disetrika sejak malam sebelumnya', 'Cek rute, lalu datang 15 menit lebih awal', 'Simpan nama dan nomor orang yang mengundangmu', 'Matikan suara HP sebelum masuk'])}</section>
<section><h3>Lewat video</h3>{centang('v', ['Coba tautannya sehari sebelumnya', '<a href="/alatku/tes-kamera.html">Tes kamera</a> dan <a href="/alatku/tes-mikrofon.html">tes mikrofon</a>', 'Cahaya datang dari depan, latar belakang rapi', 'Kamera setinggi mata, dan pandang kameranya saat berbicara', 'Siapkan internet cadangan dari HP', 'Tutup aplikasi lain dan beri tahu orang rumah'])}</section></div></section>
<section class="bagian bacaan"><h2>Hak kamu sebagai pelamar</h2>
<p>Surat Edaran Menteri Ketenagakerjaan <a href="https://www.hukumonline.com/berita/a/se-menaker-terbaru-lt683d7731b1d8a"{BARU}>M/6/HK.04/V/2025</a> melarang diskriminasi dalam rekrutmen. Kemnaker juga mengingatkan bahwa syarat seperti <a href="https://www.detik.com/jogja/bisnis/d-8120180/catat-syarat-good-looking-tinggi-badan-di-lowongan-kerja-kini-dilarang"{BARU}>penampilan menarik dan status pernikahan</a> tidak boleh dipakai untuk menyaring pelamar.</p>
<p>Surat Edaran <a href="https://www.cnbcindonesia.com/news/20250520162331-4-634752/resmi-perusahaan-dilarang-tahan-ijazah-dan-dokumen-pribadi-karyawan/amp"{BARU}>M/5/HK.04.00/V/2025</a> melarang perusahaan menahan ijazah dan dokumen pribadi sebagai jaminan bekerja.</p>
<p>Kalau ada yang meminta uang untuk seragam, tes, atau pelatihan, berhenti dulu dan <a href="/loker/cek-loker-palsu/">periksa lowongannya</a>.</p></section>
</div></main>'''
    C.halaman('latihan-interview/', 'Latihan Interview Kerja Online: Tanya Jawab, Rekam, dan Nilai', f'Latihan interview kerja dengan pewawancara yang bertanya, waktu, rekaman, dan {JML} pertanyaan per posisi lengkap dengan contoh jawaban. Gratis, tanpa daftar.', isi,
              aktif='/loker/latihan-interview/', skrip=['interview.js', 'cerita.js'], jejak=[('Loker', '/loker/'), ('Latihan interview', '/loker/latihan-interview/')], ld=[ld_tanya([(x['T'], polos(x['C'])) for i in UMUM5 for x in G[i]['q'][:2]])])

    # ----- halaman per posisi -----
    LI = lambda d: '<ul>' + ''.join(f'<li>{taut(x)}</li>' for x in d) + '</ul>'
    for i, (s, judul, pdk, lw) in HAL.items():
        g, n, en = G[i], len(G[i]['q']), i == 'inggris'
        nm = pdk[0].lower() + pdk[1:] if i not in ('it', 'inggris', 'cs', 'sales', 'nakes', 'bank', 'remote') else pdk
        frasa = {'inggris': 'dalam bahasa Inggris', 'lulusan': 'untuk fresh graduate', 'pindah': 'tentang pindah kerja, jeda, dan PHK', 'remote': 'untuk kerja dari rumah', 'magang': 'untuk magang dan PKL', 'cs': 'customer service', 'sales': 'sales dan marketing', 'nakes': 'perawat dan tenaga kesehatan', 'bank': 'teller dan CS bank'}.get(i, nm)
        jud = f'{n} Pertanyaan Interview {judul} dan Contoh Jawabannya'
        if len(jud) > 70:
            jud = f'{n} Pertanyaan Interview {judul} dan Jawabannya'
        pengantar = {'lulusan': 'Belum punya pengalaman kerja bukan masalah besar. Yang dicari adalah bukti bahwa kamu bisa menyelesaikan sesuatu, mau belajar, dan bisa diandalkan.',
                     'pindah': 'Pertanyaan ini sering membuat gugup, padahal jawabannya bisa disiapkan. Kuncinya singkat, jujur, dan berakhir pada apa yang kamu cari sekarang.'}.get(i) or g['I']
        tengah = ''
        if g.get('U'):
            tengah = f'''<div class="dua bagian"><section><h2>Tes yang sering menyertai</h2>{LI(g['U'])}</section><section><h2>Yang perlu disiapkan</h2>{LI(g['B'])}</section></div>
<section class="bagian bacaan"><h2>Pertanyaan yang bisa kamu ajukan balik</h2><p>Pilih dua. Pewawancara hampir selalu memberi kesempatan bertanya di akhir.</p><ul{' lang="en"' if en else ''}>{''.join(f'<li>{x}</li>' for x in g['Y'])}</ul></section>'''
        lowong = f'<a class="tb" href="/loker/posisi/{lw}/">Lihat lowongannya</a>' if lw in low else ''
        isi = f'''<main id="isi"><div class="lebar">{remah([('Loker', '/loker/'), ('Latihan interview', '/loker/latihan-interview/'), (pdk, '')])}
<header class="pembuka"><h1>{n} pertanyaan interview {frasa}</h1><p>{pengantar}</p>
<div class="baris" style="margin-top:20px"><a class="tb isi" href="/loker/latihan-interview/#{i}">Latihan menjawab dengan suara</a>{lowong}</div></header>
<p class="bantu wcr-ket">Contoh jawabannya hanya untuk menunjukkan susunannya. Ganti dengan pengalamanmu sendiri, karena pewawancara biasanya menanyakan rinciannya.</p>
<div class="wcr-daftar">{''.join(kutip(i, x, k, bahasa='en' if en else '') for k, x in enumerate(g['q']))}</div>
{tengah}
<section class="bagian"><header><h2>Pertanyaan lain</h2><p>Pertanyaan umum hampir pasti muncul untuk posisi apa pun.</p></header>{daftar(s)}</section>
</div></main>'''
        desk = f'{n} pertanyaan interview {frasa} lengkap dengan yang dinilai, cara menjawab, contoh jawaban, dan yang dihindari. Bisa langsung latihan dengan suara.'
        C.halaman(f'latihan-interview/{s}/', jud, desk, isi, aktif='/loker/latihan-interview/', skrip=['salin.js'], jejak=[('Loker', '/loker/'), ('Latihan interview', '/loker/latihan-interview/'), (pdk, f'/loker/latihan-interview/{s}/')], ld=[ld_tanya(ld([i]))])

    # ----- pertanyaan umum -----
    bag = ''.join(f'<section class="bagian" id="{i}"><header><h2>{G[i]["nama"]}</h2><p>{G[i]["sub"]}.</p></header><div class="wcr-daftar">{"".join(kutip(i, x, k, "h3") for k, x in enumerate(G[i]["q"]))}</div></section>' for i in UMUM5)
    isi = f'''<main id="isi"><div class="lebar">{remah([('Loker', '/loker/'), ('Latihan interview', '/loker/latihan-interview/'), ('Pertanyaan umum', '')])}
<header class="pembuka"><h1>{nu} pertanyaan interview kerja dan contoh jawabannya</h1><p>Pertanyaan yang bisa muncul untuk posisi apa pun, dari perkenalan sampai gaji.</p>
<div class="baris" style="margin-top:20px"><a class="tb isi" href="/loker/latihan-interview/">Latihan menjawab dengan suara</a><a class="tb" href="/loker/perkenalan-diri/">Susun perkenalan diri</a></div>
<div class="lain"><p>Langsung ke</p><ul>{''.join(f'<li><a href="#{i}">{G[i]["nama"]}</a></li>' for i in UMUM5)}</ul></div></header>
<p class="bantu wcr-ket">Contoh jawabannya hanya untuk menunjukkan susunannya. Ganti dengan pengalamanmu sendiri, karena pewawancara biasanya menanyakan rinciannya.</p>
{bag}
<section class="bagian"><header><h2>Pertanyaan menurut posisi dan keadaan</h2></header>{daftar('pertanyaan-umum')}</section>
</div></main>'''
    C.halaman('latihan-interview/pertanyaan-umum/', f'{nu} Pertanyaan Interview Kerja dan Contoh Jawabannya', f'{nu} pertanyaan interview kerja yang sering muncul: perkenalan diri, kelebihan dan kekurangan, pengalaman, situasi, sampai gaji, dengan cara menjawab dan contohnya.', isi,
              aktif='/loker/latihan-interview/', skrip=['salin.js'], jejak=[('Loker', '/loker/'), ('Latihan interview', '/loker/latihan-interview/'), ('Pertanyaan umum', '/loker/latihan-interview/pertanyaan-umum/')], ld=[ld_tanya(ld(UMUM5))])

    # ----- perkenalan diri -----
    kartu = lambda b: ''.join(f'<article class="kenal" id="{b}-{k}"><h3>{n}</h3><p{" lang=en" if b == "en" else ""} id="t-{b}-{k}">{rangkai(b, d[b], j % 2)}</p><button type="button" class="tx-tb" data-salin="#t-{b}-{k}">Salin</button></article>' for j, (k, n, d) in enumerate(CONTOH))
    fq = [('Berapa lama perkenalan diri saat interview?', 'Antara 40 detik dan satu setengah menit, atau 80 sampai 180 kata. Lebih dari dua menit biasanya mulai kehilangan perhatian.'),
          ('Apakah perlu menyebut umur, alamat, dan status?', 'Tidak perlu kecuali ditanya. Data itu sudah ada di CV. Pakai waktunya untuk menceritakan pengalaman yang berkaitan dengan posisi.'),
          ('Bolehkah dihafal?', 'Hafalkan urutannya, bukan kalimatnya. Kalau satu kata terlupa, kamu masih bisa melanjutkan.'),
          ('Bagaimana kalau belum punya pengalaman kerja?', 'Pakai praktik kerja, organisasi, tugas sekolah, atau usaha keluarga. Yang penting ada yang kamu kerjakan dan ada hasilnya.')]
    isi = f'''<main id="isi"><div class="lebar">{remah([('Loker', '/loker/'), ('Latihan interview', '/loker/latihan-interview/'), ('Perkenalan diri', '')])}
<header class="pembuka"><h1>Perkenalan diri saat interview</h1><p>Lengkapi kalimatnya, lalu kamu mendapat perkenalan yang siap diucapkan dalam bahasa Indonesia atau Inggris.</p></header>
<div class="kn2" id="kenal" data-isi="{C.aset('perkenalan.json')}">
<form class="kotak kn2-form" id="f-kenal">
<fieldset class="pil"><legend class="sr">Bahasa</legend>{pil('bahasa', [('id', 'Bahasa Indonesia'), ('en', 'Bahasa Inggris')], 'id')}</fieldset>
<label class="isian">Mulai dari contoh<select id="kn-contoh"><option value="">Pilih yang paling dekat denganmu</option>{''.join(f'<option value="{k}">{n}</option>' for k, n, _ in CONTOH)}</select></label>
<div id="kn-baris"></div></form>
<section class="kn2-hasil" aria-label="Hasil"><div class="baris" style="justify-content:space-between"><fieldset class="pil"><legend class="sr">Panjang</legend>{pil('panjang', [('30', 'Singkat'), ('60', 'Sedang'), ('90', 'Lengkap')], '60')}</fieldset></div>
<textarea id="kn-teks" aria-label="Teks perkenalan" spellcheck="false"></textarea><p class="bantu" id="kn-ket" aria-live="polite"></p>
<div class="baris"><button type="button" class="tb isi" id="kn-salin">Salin</button><button type="button" class="tb" id="kn-lain">Susunan lain</button><button type="button" class="tb" id="kn-dengar">Dengarkan</button></div>
<p class="bantu" style="margin-top:14px">Sudah pas? <a href="/loker/latihan-interview/#perkenalan">Coba ucapkan di ruang latihan</a>, atau baca lewat <a href="/alatku/teleprompter.html">teleprompter</a>.</p></section></div>
<section class="bagian bacaan"><h2>Susunan yang mudah diingat</h2><ol><li><b>Sekarang:</b> nama dan siapa kamu saat ini, satu kalimat.</li><li><b>Sebelumnya:</b> satu pengalaman yang paling dekat dengan posisinya, dengan satu hasil.</li><li><b>Berikutnya:</b> posisi yang kamu lamar dan alasannya.</li></ol><p>Yang sering membuat perkenalan terasa panjang adalah membaca ulang CV, menceritakan keluarga, dan mengulang kata "saya orangnya". Pilih satu cerita saja.</p></section>
<section class="bagian"><header><h2>Contoh perkenalan diri dalam bahasa Indonesia</h2></header><div class="kenal-daftar">{kartu('id')}</div></section>
<section class="bagian"><header><h2>Contoh perkenalan diri dalam bahasa Inggris</h2><p>Kalimatnya sengaja pendek supaya mudah diucapkan.</p></header><div class="kenal-daftar">{kartu('en')}</div></section>
<section class="bagian bacaan"><h2>Pertanyaan umum</h2>{tanya(fq)}</section>
</div></main>'''
    C.halaman('perkenalan-diri/', 'Contoh Perkenalan Diri Saat Interview, Indonesia dan Inggris', 'Buat perkenalan diri untuk interview kerja dalam bahasa Indonesia atau Inggris. Lengkapi kalimatnya, pilih versi singkat atau lengkap, dan lihat 12 contohnya.', isi,
              aktif='/loker/latihan-interview/', skrip=['perkenalan.js'], jejak=[('Loker', '/loker/'), ('Latihan interview', '/loker/latihan-interview/'), ('Perkenalan diri', '/loker/perkenalan-diri/')], ld=[ld_tanya(fq)])
    return 2 + len(HAL) + 1


def centang(k, d):
    return '<div class="hr-c">' + ''.join(f'<label class="centang"><input type="checkbox" data-hari="{k}{j}"><span>{t}</span></label>' for j, t in enumerate(d)) + '</div>'
