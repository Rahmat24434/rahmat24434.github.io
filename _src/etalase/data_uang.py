"""Etalase, kelompok keuangan dan organisasi. Aturan penulisan adegan: lihat data_toko.py."""
CADANG = 'Backup dengan kata sandi, bisa disimpan ke Google Drive'

APP = [
 dict(id='catatira', nama='Catatira', harga=59000, jenis='Dompet, anggaran, tabungan', untuk='keuangan pribadi dan keluarga', utama='Catatan', ikon='wallet', cari=('catatan keuangan Android', 'pengeluaran pemasukan pribadi keluarga rumah tangga dompet rekening anggaran budget tabungan tagihan bulanan apk'),
  judul='Aplikasi Catatan Keuangan Pribadi Android Offline | Catatira',
  desk='Catatira mencatat uang masuk dan keluar dari beberapa dompet dan rekening, anggaran bulanan, tabungan, dan tagihan rutin di HP Android tanpa internet.',
  h1='Tahu uangnya ke mana sebelum akhir bulan', p='Dompet, rekening, dan tabungan dicatat terpisah. Anggaran yang hampir habis diberi tahu sejak awal, bukan setelah lewat.',
  adegan=[
   ('Catat pengeluaran dalam hitungan detik', 'Isi jumlahnya, pilih untuk apa. Tanggal dan dompetnya sudah terisi.', [['m', 'Catatan'], ['k', 'Catat'], ['t', 350], ['i', '~Jumlah', '35000'], ['k', 'Makan & minum'], ['i', '~Keterangan', 'Makan siang'], ['t', 300], ['k', 'Simpan'], ['t', 600]], 6),
   ('Anggaran dan sisa per harinya', 'Berapa lagi yang boleh dipakai sampai akhir bulan, sudah dibagi per hari.', [['m', 'Anggaran'], ['t', 600]]),
   ('Tabungan untuk tujuan tertentu', 'Umrah, sekolah, atau dana darurat. Terlihat sudah berapa persen dan perlu menyisihkan berapa.', [['m', 'Tabungan'], ['t', 600]]),
   ('Ke mana uangnya pergi', 'Pengeluaran bulan lalu dikelompokkan, dari belanja dapur sampai hiburan.', [['m', 'Laporan'], ['k', 'Arus Uang'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Pindah uang antar dompet tanpa dihitung belanja', 'Tagihan rutin yang belum dibayar diingatkan', 'Jenis pengeluaran bisa ditambah sendiri', 'Laporan bulanan jadi PDF atau Excel', 'Bisa dikunci dengan PIN', CADANG],
  batas='Tidak tersambung ke rekening bank, jadi semua dicatat sendiri. Datanya hanya ada di satu HP.', gratis=('/alatku/catatan-keuangan.html', 'Catatan keuangan gratis di browser', 'Lebih sederhana, dan gratis selamanya.')),

 dict(id='lunasira', nama='Lunasira', harga=49000, jenis='Utang dan pengingat sopan', untuk='catatan utang piutang', utama='Orang', ikon='handshake', cari=('catatan utang piutang Android', 'hutang pinjaman teman kasbon cicilan pengingat tagih jatuh tempo apk'),
  judul='Aplikasi Catatan Utang Piutang Android Offline | Lunasira',
  desk='Lunasira mencatat siapa berutang, berapa, dan kapan janjinya, lengkap dengan pengingat WhatsApp yang sopan. Jalan di HP Android tanpa internet.',
  h1='Menagih teman tanpa merusak pertemanan', p='Catatannya jelas, pengingatnya sopan, dan kalian berdua melihat angka yang sama.',
  adegan=[
   ('Semua urusan dengan satu orang', 'Utang yang mana, sudah dibayar berapa, dan sisanya berapa. Kalau saling berutang, bisa dipotong.', [['m', 'Orang'], ['k', 'Anton'], ['t', 500]]),
   ('Pengingat yang enak dibaca', 'Pesannya sudah tertulis, lengkap dengan jumlah dan janji bayarnya. Tinggal dikirim lewat WhatsApp.', [['m', 'Orang'], ['k', 'Anton'], ['t', 400], ['k', 'Ingatkan'], ['t', 600]], 1),
   ('Yang janjinya sudah dekat atau lewat', 'Diurutkan menurut tanggalnya, baik yang kamu pinjamkan maupun yang kamu pinjam.', [['m', 'Jatuh Tempo'], ['t', 600]]),
   ('Catat utang baru', 'Boleh dari dua arah: dia berutang kepadamu, atau kamu yang berutang.', [['m', 'Orang'], ['k', 'Catat'], ['t', 350], ['k', 'Pilih atau tambah orang'], ['t', 350], ['k', 'Bu Salma'], ['t', 350], ['i', '~Jumlah', '150000'], ['i', '~Untuk apa', 'Beli token listrik'], ['k', '1 minggu'], ['t', 500]])],
  juga=['Bayar sebagian berkali-kali', 'Riwayat semua uang masuk dan keluar', 'Isi pesan pengingat bisa diganti', 'Cetak catatan lewat printer Bluetooth', 'Bisa dikunci dengan PIN', CADANG],
  batas='Hanya catatan pribadi, bukan perjanjian yang mengikat. Datanya hanya ada di satu HP.', gratis=('/alatku/catatan-utang.html', 'Catatan utang gratis di browser', 'Lebih sederhana, dan gratis selamanya.')),

 dict(id='arisira', nama='Arisira', harga=79000, jenis='Kocokan dan setoran arisan', untuk='ketua dan bendahara arisan', utama='Arisan', ikon='dices', cari=('arisan Android', 'kocok arisan undian setoran peserta bendahara ibu ibu arisan barang keluarga kantor apk'),
  judul='Aplikasi Arisan Android: Kocok dan Catat Setoran | Arisira',
  desk='Arisira untuk arisan: kocok pemenang di HP, catat setoran tiap putaran, dan lihat siapa yang belum bayar. Bisa beberapa arisan, tanpa internet.',
  h1='Siapa yang sudah setor dan siapa yang dapat, semuanya terang', p='Yang sudah pernah dapat tidak ikut dikocok lagi. Hasilnya bisa langsung dibagikan ke grup.',
  adegan=[
   ('Kocok di depan semua anggota', 'Namanya berputar di layar, lalu berhenti di pemenangnya. Yang sudah dapat tidak ikut lagi.', [['m', 'Arisan'], ['k', 'Arisan kantor'], ['t', 400], ['k', '=.sheet-foot .primary'], ['t', 400], ['k', 'Kocok sekarang'], ['t', 4200]]),
   ('Setoran putaran ini', 'Centang yang sudah bayar. Yang belum bisa diingatkan satu per satu lewat WhatsApp.', [['m', 'Arisan'], ['k', 'Ibu-ibu Melati'], ['t', 500]]),
   ('Beberapa arisan sekaligus', 'Arisan kantor, keluarga, atau panci set punya jadwal dan jumlah setoran sendiri-sendiri.', [['m', 'Arisan'], ['t', 600]]),
   ('Yang belum setor', 'Terkumpul dari semua arisan, lengkap dengan putaran ke berapa.', [['m', 'Setoran'], ['t', 600]])],
  juga=['Arisan uang atau arisan barang', 'Urutan pemenang bisa juga ditentukan sendiri', 'Kuitansi setoran dicetak atau dikirim', 'Ringkasan putaran untuk grup WhatsApp', 'Bisa dikunci dengan PIN', CADANG],
  batas='Uangnya tetap dipegang bendahara, aplikasinya hanya mencatat. Peserta tidak perlu memasang apa pun. Datanya hanya ada di satu HP.', gratis=('/alatku/kocok-arisan.html', 'Kocok arisan gratis di browser', 'Untuk mengocok saja, gratis selamanya.')),

 dict(id='cicilira', nama='Cicilira', harga=149000, jenis='Angsuran dan tunggakan', untuk='usaha kredit barang', utama='Tagihan', ikon='calendar-clock', cari=('kredit barang Android', 'cicilan angsuran tukang kredit barang elektronik hp tunggakan jatuh tempo tagihan kolektor apk'),
  judul='Aplikasi Kredit Barang Android: Angsuran, Tunggakan | Cicilira',
  desk='Cicilira untuk usaha kredit barang: hitung angsuran, jadwal otomatis, tunggakan, dan kuitansi di HP Android tanpa internet. Coba langsung di browser.',
  h1='Hari ini harus menagih siapa, berapa, dan sudah telat berapa hari', p='Angsuran dan jadwalnya dibuat sekali di awal. Selanjutnya aplikasi yang mengingat.',
  adegan=[
   ('Hitung cicilan di depan pelanggan', 'Harga, uang muka, dan lama cicilannya diisi, angsurannya langsung keluar. Boleh harian, mingguan, atau bulanan.', [['m', 'Hitung Cicilan'], ['i', '~Harga tunai', '2500000'], ['i', '~Uang muka', '500000'], ['k', '10x'], ['t', 600]]),
   ('Tagihan yang belum dibayar', 'Yang sudah lewat jatuh tempo ada di atas, beserta jumlah harinya.', [['m', 'Tagihan'], ['t', 600]]),
   ('Kartu kredit tiap pelanggan', 'Barang apa, angsuran ke berapa, dan sisanya. Kuitansinya dicetak atau dikirim.', [['m', 'Kredit'], ['t', 300], ['k', '=main .lrow, main .kcard, main .card button'], ['t', 500]]),
   ('Sisa kredit dan labanya', 'Uang yang masih di pelanggan dan laba yang sudah masuk tiap bulan.', [['m', 'Laporan'], ['k', 'Sisa Kredit'], ['t', 500]])],
  juga=['Bayar sebagian atau beberapa angsuran sekaligus', 'Pengingat WhatsApp untuk yang hampir jatuh tempo', 'Harga kredit bisa ditentukan sendiri', 'Catatan nomor seri dan kondisi barang', 'Akun kolektor dengan PIN, tanpa akses ke laporan', CADANG],
  batas='Hanya untuk mencatat kredit barangmu sendiri, bukan aplikasi pinjaman uang. Pastikan perjanjian dan izin usahanya sesuai aturan. Satu HP untuk satu usaha.', gratis=('/alatku/kalkulator-cicilan.html', 'Kalkulator cicilan gratis', 'Untuk menghitung angsuran saja.')),

 dict(id='wargira', nama='Wargira', harga=99000, jenis='Iuran dan kas warga', untuk='pengurus RT dan RW', utama='Warga', ikon='house', cari=('iuran RT Android', 'kas rt rw warga iuran kebersihan keamanan bendahara jadwal ronda laporan grup perumahan apk'),
  judul='Aplikasi Iuran dan Kas RT Android: Laporan Warga | Wargira',
  desk='Wargira untuk pengurus RT: iuran bulanan dibuat otomatis, buku kas, kuitansi, jadwal ronda, dan laporan siap kirim ke grup warga. Tanpa internet.',
  h1='Laporan kas RT siap dikirim ke grup tiap bulan', p='Iuran tiap rumah dibuat otomatis, pengeluaran dicatat, lalu laporannya tersusun sendiri.',
  adegan=[
   ('Laporan kas untuk grup warga', 'Saldo awal, pemasukan, pengeluaran, dan saldo akhir dalam bahasa yang mudah dibaca.', [['m', 'Laporan Warga'], ['k', '=[aria-label="Bulan sebelumnya"]'], ['t', 600]]),
   ('Rumah mana yang belum bayar', 'Iuran kebersihan, keamanan, dan kas RT dihitung per rumah. Rumah kosong tidak ikut ditagih.', [['m', 'Iuran'], ['t', 600]]),
   ('Kartu tiap warga', 'Riwayat iuran dan kuitansinya ada di satu tempat, jadi tidak ada yang merasa sudah bayar tetapi belum tercatat.', [['m', 'Warga'], ['k', 'Bu Salasiah'], ['t', 500]]),
   ('Jadwal ronda', 'Dibagi per malam, bisa dicetak untuk pos atau dikirim ke grup.', [['m', 'Jadwal Ronda'], ['t', 600]])],
  juga=['Kuitansi iuran dicetak atau dikirim', 'Kas dipisah: tunai di bendahara dan di bank', 'Nama yang belum lunas bisa disembunyikan dari laporan', 'Pengingat iuran lewat WhatsApp', 'Akun pengurus dengan PIN', CADANG],
  batas='Dipakai pengurus di satu HP. Warga tidak punya akun sendiri, dan pembayaran tidak terpotong otomatis.', gratis=('/alatku/jadwal-ronda.html', 'Jadwal ronda gratis', 'Untuk membuat dan mencetak jadwal ronda.')),

 dict(id='amanira', nama='Amanira', harga=79000, jenis='Kas masjid dan laporan Jumat', untuk='takmir masjid dan musala', utama='Buku Kas', ikon='moon-star', cari=('kas masjid Android', 'takmir dkm musala langgar infak kotak amal laporan jumat khatib jadwal petugas donatur pembangunan yatim apk'),
  judul='Aplikasi Kas Masjid Android: Laporan Jumat Siap Baca | Amanira',
  desk='Amanira untuk takmir: kas umum, pembangunan, dan yatim dipisah, laporan Jumat siap dibacakan, serta jadwal khatib dan kegiatan. Tanpa internet di Android.',
  h1='Laporan kas Jumat selesai sebelum azan', p='Infak dan pengeluaran sepekan dijumlahkan sendiri, lengkap dengan petugas Jumat hari itu.',
  adegan=[
   ('Laporan Jumat siap dibacakan', 'Saldo pekan lalu, pemasukan, pengeluaran, dan saldo tiap dana. Bisa dicetak atau dikirim ke grup jamaah.', [['m', 'Laporan Jumat'], ['t', 600]]),
   ('Buku kas masjid', 'Infak, kotak amal, dan donatur masuk ke dananya masing-masing.', [['m', 'Buku Kas'], ['k', '7 hari'], ['t', 500]]),
   ('Dana umum, pembangunan, dan yatim terpisah', 'Dana titipan tidak tercampur, dan sisanya selalu terlihat.', [['m', 'Dana'], ['t', 600]]),
   ('Jadwal khatib, imam, dan muazin', 'Disusun beberapa pekan ke depan, dan khatibnya bisa diingatkan lewat WhatsApp.', [['m', 'Petugas Jumat'], ['t', 600]])],
  juga=['Kegiatan dan pengajian beserta tanggalnya', 'Pengeluaran rutin seperti honor dan listrik', 'Laporan bulanan jadi PDF atau Excel', 'Kalimat penutup laporan bisa diganti', 'Akun pengurus dengan PIN', CADANG],
  batas='Hanya mencatat, tidak menerima uang infak. Datanya ada di satu HP, jadi rajinlah membuat backup saat pengurus berganti.', gratis=('/alatku/kas-masjid.html', 'Kas masjid gratis di browser', 'Lebih sederhana, dan gratis selamanya.')),

 dict(id='gajira', nama='Gajira', harga=149000, jenis='Absen, lembur, dan slip gaji', untuk='usaha dengan beberapa karyawan', utama='Gaji', ikon='banknote', cari=('gaji karyawan Android', 'penggajian payroll slip gaji absensi lembur kasbon potongan harian bulanan toko umkm apk'),
  judul='Aplikasi Gaji Karyawan Android: Absen, Slip Gaji | Gajira',
  desk='Gajira menghitung gaji dari absensi, lembur, dan kasbon, lalu mencetak slipnya. Untuk toko dan usaha kecil, jalan di HP Android tanpa internet.',
  h1='Gaji dihitung dari absen, kasbon terpotong sendiri', p='Bulanan, harian, atau dengan uang makan. Slipnya dicetak atau dikirim ke karyawan lewat WhatsApp.',
  adegan=[
   ('Slip gaji yang jelas rinciannya', 'Gaji pokok, tunjangan, lembur, bonus, dan potongan kasbon. Karyawan tahu angkanya dari mana.', [['m', 'Gaji'], ['k', 'Agus'], ['t', 500]]),
   ('Absen sekali ketuk', 'Hadir, izin, sakit, atau alpa untuk semua karyawan dalam satu layar, termasuk jam lemburnya.', [['m', 'Absensi'], ['k', 'Semua hadir'], ['t', 600]]),
   ('Kasbon dan potongannya', 'Kasbon yang belum lunas dipotong saat gajian, dan jumlah potongannya bisa diubah.', [['m', 'Kasbon'], ['t', 600]]),
   ('Rekap gaji bulan lalu', 'Jumlah yang dibayarkan untuk tiap orang, siap dijadikan PDF atau Excel.', [['m', 'Laporan'], ['k', 'Rekap Gaji'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Gaji bulanan, harian, atau per periode', 'Uang makan dan transport menurut kehadiran', 'Potongan alpa bisa diatur', 'Laporan kehadiran tiap karyawan', 'Akun pengabsen dengan PIN, tanpa melihat gaji', CADANG],
  batas='Tidak menghitung PPh 21 dan BPJS secara otomatis, tetapi bisa diisi sebagai potongan. Satu HP untuk satu usaha.', gratis=('/alatku/template-slip-gaji.html', 'Template slip gaji gratis', 'Untuk membuat satu slip gaji.')),
]
