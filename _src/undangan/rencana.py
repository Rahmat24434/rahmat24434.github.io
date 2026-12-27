"""Isi halaman ceklis nikah. Aturan KUA diperiksa 27 Desember 2026 (PMA 30/2024 dan halaman SIMKAH Kemenag)."""

# (nama masa, hari sebelum acara, [(kegiatan, keterangan, khusus)])
CEKLIS = [
    ('6 sampai 12 bulan sebelumnya', 180, [
        ('Sepakati tanggal bersama kedua keluarga', 'Hindari bentrok dengan Ramadan, libur panjang, dan acara keluarga lain.', ''),
        ('Tentukan anggaran dan siapa menanggung apa', '<a href="/undangan/biaya-nikah/">Hitung anggaran nikah</a>', ''),
        ('Buat daftar tamu kasar', 'Jumlah tamu menentukan gedung dan katering.', ''),
        ('Pesan gedung atau urus izin tenda di rumah', '', ''),
        ('Pesan katering', 'Minta uji rasa sebelum membayar uang muka.', ''),
        ('Pilih perias, busana, dan dekorasi', '', ''),
        ('Pesan foto dan video', '', '')]),
    ('3 bulan sebelumnya', 90, [
        ('Periksa kesehatan pranikah berdua', 'Di puskesmas atau rumah sakit. Surat keterangan sehat termasuk syarat pendaftaran di KUA.', ''),
        ('Pastikan nama di KTP, KK, dan akta kelahiran sama persis', 'Perbedaan satu huruf bisa memperlambat pendaftaran.', ''),
        ('Pesan cincin', '', ''),
        ('Siapkan mahar dan isi seserahan', '', 'is'),
        ('Daftar bimbingan perkawinan', 'Tanyakan jadwalnya di KUA.', 'is'),
        ('Ikut katekisasi atau kursus persiapan perkawinan', 'Tiap gereja punya jadwal sendiri, tanyakan jauh hari.', 'kr'),
        ('Tentukan pembawa acara, hiburan, dan pengeras suara', '', ''),
        ('Tentukan suvenir dan seragam keluarga', '', '')]),
    ('1 bulan sebelumnya', 30, [
        ('Minta surat pengantar nikah di kelurahan atau desa', 'Bawa KTP, KK, dan akta kelahiran.', 'is'),
        ('Minta surat rekomendasi nikah', 'Hanya kalau akadnya di luar kecamatan tempat tinggal. Diurus di KUA asal.', 'is'),
        ('Siapkan izin tertulis orang tua', 'Hanya untuk calon pengantin yang belum berumur 21 tahun.', 'is'),
        ('Daftar di KUA atau lewat SIMKAH', 'Paling lambat 10 hari kerja sebelum akad. Kalau kurang dari itu perlu dispensasi dari kecamatan.', 'is'),
        ('Pastikan wali dan dua saksi', 'Siapkan salinan KTP mereka.', 'is'),
        ('Lengkapi berkas gereja dan Dinas Dukcapil', 'Surat baptis, surat pengantar, dan berkas pencatatan sipil.', 'kr'),
        ('Lengkapi berkas pencatatan perkawinan di Dinas Dukcapil', 'Dilampiri bukti upacara menurut agama masing-masing.', 'um'),
        ('Buat dan kirim undangan', '<a href="/undangan/buat/#nikah">Buat undangan digital</a>, atau cetak <a href="/suratku/label-undangan/">label untuk undangan cetak</a>.', ''),
        ('Coba busana lengkap', '', ''),
        ('Susun panitia keluarga', 'Penerima tamu, konsumsi, parkir, dan pemegang amplop.', '')]),
    ('1 minggu sebelumnya', 7, [
        ('Hitung ulang jumlah tamu yang mengonfirmasi', 'Kabari katering kalau jumlahnya berubah.', ''),
        ('Lunasi pembayaran yang jatuh tempo', '', ''),
        ('Bagikan susunan acara ke semua petugas', '<a href="/alatku/susunan-acara.html">Buat susunan acara</a>', ''),
        ('Pastikan jam kedatangan penghulu', 'Simpan nomor teleponnya.', 'is'),
        ('Gladi bersih', '', ''),
        ('Izin ke ketua RT dan tetangga', 'Terutama kalau jalan ditutup atau ada hiburan malam.', ''),
        ('Siapkan tas darurat', 'Peniti, jarum dan benang, obat pusing, plester, tisu, dan pengisi daya.', '')]),
    ('Sehari sebelumnya', 1, [
        ('Taruh cincin, mahar, dan berkas dalam satu tas', 'Titipkan ke satu orang yang dipercaya.', ''),
        ('Kirim pesan pengingat ke tamu', '<a href="/undangan/pernikahan/">Contoh kata pengingat</a>', ''),
        ('Tidur cukup dan makan teratur', '', '')]),
    ('Setelah acara', -14, [
        ('Periksa ejaan nama di buku nikah atau akta', 'Minta diperbaiki saat itu juga kalau ada yang salah.', ''),
        ('Ubah status di KTP dan buat KK baru', 'Di Dinas Dukcapil atau lewat layanan daringnya.', ''),
        ('Ubah data tanggungan di kantor dan BPJS', '', ''),
        ('Kirim ucapan terima kasih', '', '')]),
]
