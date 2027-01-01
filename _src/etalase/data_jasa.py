"""Etalase, kelompok jasa. Aturan penulisan adegan: lihat data_toko.py."""
PIN = 'Akun karyawan dengan PIN, tanpa akses ke laporan'
CADANG = 'Backup dengan kata sandi, bisa disimpan ke Google Drive'
SATU = 'Satu HP untuk satu tempat usaha. Datanya tidak tersambung antar-HP'
SERVIS = ('/alatku/aplikasi-servis.html', 'Aplikasi servis gratis di browser', 'Lebih sederhana, dan gratis selamanya.')
PESANAN = ('/alatku/catatan-pesanan.html', 'Catatan pesanan gratis di browser', 'Lebih sederhana, dan gratis selamanya.')
BOOKING = ('/alatku/jadwal-booking.html', 'Jadwal booking gratis di browser', 'Lebih sederhana, dan gratis selamanya.')

APP = [
 dict(id='otomira', nama='Otomira', harga=199000, jenis='Daftar periksa dan nota servis', untuk='bengkel mobil', utama='Servis', ikon='car', cari=('bengkel mobil Android', 'servis mobil daftar periksa checklist inspeksi sparepart mekanik komisi garansi nota spk apk'),
  judul='Aplikasi Bengkel Mobil Android: Daftar Periksa, Nota | Otomira',
  desk='Otomira untuk bengkel mobil: daftar periksa yang bisa dikirim ke pemilik, persetujuan biaya, riwayat servis, dan komisi mekanik di HP tanpa internet.',
  h1='Pemilik mobil tahu apa yang perlu diganti sebelum dikerjakan', p='Hasil pemeriksaan dan perkiraan biayanya dikirim lewat WhatsApp, jadi tidak ada kejutan saat mobilnya diambil.',
  adegan=[
   ('Daftar periksa mobil tinggal diketuk', 'Oli, rem, ban, aki, sampai kaki-kaki ditandai baik, perlu perhatian, atau harus diganti. Hasilnya dicetak atau dikirim ke pemiliknya.', [['m', 'Servis'], ['k', 'DA 2020 TB'], ['t', 400], ['k', 'Isi daftar periksa'], ['t', 400], ['k', '=[aria-label="Oli mesin: Harus diganti"]'], ['k', '=[aria-label="Kampas rem depan: Perlu perhatian"]'], ['k', '=[aria-label="Ban depan: Baik"]'], ['t', 400]]),
   ('Mobil masuk, surat kerjanya langsung jadi', 'Catat plat, kilometer, keluhan, dan sisa BBM saat masuk. Mobil yang pernah datang langsung dikenali dari platnya.', [['m', 'Servis'], ['k', 'Servis baru'], ['t', 350], ['i', '=.plat-in', 'DA 7788 KX'], ['i', '~Merek dan tipe', 'Avanza 2020'], ['k', 'Ganti oli'], ['k', 'Bunyi kaki-kaki'], ['k', 'Hendri'], ['k', '1/2'], ['k', 'Simpan'], ['t', 600], ['k?', 'Cetak'], ['k?', 'Surat perintah kerja']]),
   ('Biaya disetujui dulu lewat WhatsApp', 'Rincian jasa dan sparepart dikirim lengkap dengan totalnya. Statusnya menunggu sampai pemiliknya menjawab.', [['m', 'Servis'], ['k', 'DA 1010 TA'], ['t', 400], ['k', '=.sheet [aria-label="Pilihan lain"]'], ['t', 350], ['k', 'Minta persetujuan'], ['t', 600]], 3),
   ('Riwayat tiap mobil dan servis berikutnya', 'Cari platnya, semua servis dan part yang pernah diganti muncul. Pemiliknya bisa diingatkan saat waktunya servis lagi.', [['m', 'Mobil'], ['t', 300], ['k', 'DA 1010 TA'], ['t', 500]])],
  juga=['Foto kondisi mobil saat masuk', 'Komisi tiap mekanik dihitung dari jasanya', 'Uang muka untuk part yang harus dipesan', 'Stok oli dan sparepart dengan barcode', PIN, CADANG],
  batas=SATU + ', dan daftar harga partnya diisi sendiri.', gratis=SERVIS),

 dict(id='kilapira', nama='Kilapira', harga=149000, jenis='Antrean dan komisi pencuci', untuk='cuci mobil dan motor', utama='Cucian', ikon='droplets', cari=('cuci mobil dan motor Android', 'car wash steam doorsmeer salju antrean plat nomor komisi tukang cuci kartu langganan kasir apk'),
  judul='Aplikasi Cuci Mobil dan Motor Android: Antrean, Komisi | Kilapira',
  desk='Kilapira untuk tempat cuci mobil dan motor: antrean per plat nomor, komisi pencuci, dan kartu langganan di HP Android tanpa internet. Coba di browser.',
  h1='Antrean rapi, komisi pencuci terhitung sendiri', p='Ketik platnya, pilih layanannya, selesai. Siapa mencuci apa tercatat, jadi pembagian komisinya tidak perlu diperdebatkan.',
  adegan=[
   ('Kendaraan masuk dalam beberapa ketukan', 'Pilih jenis kendaraannya, harga layanannya menyesuaikan. Yang pernah datang langsung dikenali dari platnya.', [['m', 'Cucian'], ['k', 'Terima kendaraan'], ['t', 350], ['i', '=.plat-in', 'DA 4455 KL'], ['k', 'Mobil sedang'], ['t', 250], ['k', 'Cuci salju'], ['k', 'Semir ban'], ['k', 'Aldi'], ['t', 300], ['k', 'Simpan'], ['t', 600]], 9),
   ('Komisi tiap pencuci', 'Persentasenya bisa berbeda tiap orang. Yang belum dibayar terlihat, dan pembayarannya langsung masuk pengeluaran.', [['m', 'Pencuci'], ['t', 500]]),
   ('Cuci selesai, bayar, nota keluar', 'Tunai, QRIS, transfer, atau kasbon. Notanya dicetak lewat printer Bluetooth atau dikirim ke WhatsApp.', [['m', 'Cucian'], ['k', 'DA 7788 DD'], ['t', 400], ['k', 'Bayar Rp'], ['t', 450], ['k', 'Tunai'], ['t', 400], ['k', 'Uang pas'], ['t', 200], ['k', 'Selesaikan transaksi'], ['t', 600], ['k', 'Cetak Nota']]),
   ('Pendapatan dan laba harian', 'Ramai di hari apa, layanan mana yang paling laku, dan sisa bersih setelah komisi serta sabun.', [['m', 'Laporan'], ['k', 'Laba/Rugi'], ['k', '7 hari'], ['t', 400]])],
  juga=['Kartu langganan: cuci ke-10 gratis, angkanya bisa diubah', 'Riwayat cuci tiap plat nomor', 'Foto lecet sebelum dicuci', 'Jual parfum, lap, dan minuman di kasir', PIN, CADANG],
  batas=SATU + '.', gratis=None),

 dict(id='ademira', nama='Ademira', harga=149000, jenis='Jadwal teknisi dan unit AC', untuk='servis AC panggilan', utama='Jadwal', ikon='air-vent', cari=('servis AC Android', 'cuci ac teknisi panggilan jadwal kunjungan freon pasang bongkar garansi nota pengingat apk'),
  judul='Aplikasi Servis AC Android: Jadwal, Riwayat Unit | Ademira',
  desk='Ademira untuk usaha servis AC: jadwal kunjungan teknisi, riwayat tiap unit AC, dan pengingat cuci berikutnya di HP Android tanpa internet. Coba di browser.',
  h1='Pelanggan lama diingatkan sebelum mereka cari tukang lain', p='Tiap unit AC punya riwayat dan jadwal cuci berikutnya. Saat waktunya tiba, pesannya sudah siap dikirim.',
  adegan=[
   ('Jadwal teknisi dalam satu kalender', 'Siapa ke mana, jam berapa, dan untuk keperluan apa. Alamatnya bisa langsung dibuka di peta.', [['m', 'Jadwal'], ['t', 400], ['k', 'Pak Gunawan'], ['t', 500]], 2),
   ('Riwayat tiap unit AC', 'Merek, letak, dan semua pekerjaan yang pernah dilakukan pada unit itu, lengkap dengan garansinya.', [['m', 'Unit AC'], ['t', 300], ['k', 'Ruang kerja Surya'], ['t', 500]]),
   ('Yang waktunya dicuci lagi', 'Dihitung sejak cuci terakhir. Pesan pengingatnya sudah berisi nama dan unitnya.', [['m', 'Unit AC'], ['k', 'Waktunya cuci'], ['t', 400], ['k', '=main .lrow'], ['t', 400], ['k', 'Ingatkan'], ['t', 600]], 4),
   ('Komisi teknisi dari tiap kunjungan', 'Jasa, sparepart, dan freon dipisah, jadi komisi dihitung dari jasanya saja.', [['m', 'Laporan'], ['k', 'Komisi Teknisi'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Foto unit sebelum dan sesudah', 'Nota dan garansi dicetak di tempat pelanggan', 'Stok freon, kapasitor, dan pipa', 'Uang muka dan kasbon pelanggan', PIN, CADANG],
  batas=SATU + ', jadi jadwal teknisi dikirim dari HP ini lewat WhatsApp.', gratis=SERVIS),

 dict(id='cukira', nama='Cukira', harga=149000, jenis='Antrean dan catatan model', untuk='barbershop dan pangkas rambut', utama='Antrean', ikon='scissors', cari=('barbershop Android', 'pangkas rambut potong cukur capster antrean komisi kartu langganan kasir apk'),
  judul='Aplikasi Barbershop Android: Antrean, Komisi Capster | Cukira',
  desk='Cukira untuk barbershop: antrean per capster, catatan model rambut, komisi, dan kartu langganan di HP Android tanpa internet. Coba langsung di browser.',
  h1='Tahu giliran siapa, ditangani siapa, dan model apa yang biasa', p='Pelanggan lama tidak perlu menjelaskan modelnya dari awal lagi. Catatannya sudah ada di antrean.',
  adegan=[
   ('Antrean tiap capster dengan perkiraan waktunya', 'Terlihat siapa yang sedang dicukur, siapa yang menunggu, dan kira-kira berapa menit lagi.', [['m', 'Antrean'], ['k', 'Tambah antrean'], ['t', 350], ['i', '~Model rambut', 'Samping 1, atas 4 cm'], ['k', 'Potong + keramas'], ['k', 'Reza'], ['k', 'Simpan'], ['t', 700]]),
   ('Model rambut terakhir tersimpan', 'Kapan terakhir datang, model apa, dan oleh siapa. Semuanya di data pelanggan.', [['m', 'Antrean'], ['k', 'Arif'], ['t', 500]]),
   ('Bayar dan kartu langganan', 'Tiap kunjungan dihitung, dan yang ke-10 gratis. Jumlahnya bisa kamu ubah.', [['m', 'Antrean'], ['k', 'Arif'], ['t', 400], ['k', 'Bayar Rp'], ['t', 450], ['k', 'Tunai'], ['t', 400], ['k', 'Uang pas'], ['t', 200], ['k', 'Selesaikan transaksi'], ['t', 600], ['k', 'Cetak Nota']]),
   ('Komisi capster', 'Persentasenya bisa berbeda tiap orang. Yang belum dibayar langsung terlihat.', [['m', 'Capster'], ['t', 500]])],
  juga=['Jual pomade dan minuman di kasir yang sama', 'Pelanggan bisa memilih capster langganannya', 'Stok produk dengan peringatan menipis', 'Laporan pendapatan per hari sampai per bulan', PIN, CADANG],
  batas=SATU + ', dan pelanggan tidak bisa mengambil nomor antrean sendiri dari HP-nya.', gratis=('/alatku/nomor-antrian.html', 'Nomor antrean gratis di browser', 'Untuk memanggil nomor saja, gratis selamanya.')),

 dict(id='salonira', nama='Salonira', harga=179000, jenis='Janji temu dan paket perawatan', untuk='salon dan spa', utama='Jadwal', ikon='sparkles', cari=('salon dan spa Android', 'salon kecantikan klinik nail art creambath janji temu booking terapis komisi paket perawatan kasir apk'),
  judul='Aplikasi Salon dan Spa Android: Janji, Paket, Komisi | Salonira',
  desk='Salonira untuk salon dan spa: janji temu di kalender, paket perawatan yang dipakai beberapa kali, dan komisi terapis di HP Android tanpa internet.',
  h1='Janji tidak bentrok, sisa paket pelanggan selalu jelas', p='Tiap terapis punya jadwalnya sendiri. Paket lima kali creambath sudah terpakai berapa, langsung terlihat.',
  adegan=[
   ('Jadwal tiap terapis', 'Kalau jamnya sudah terisi, aplikasinya memberi tahu sebelum janji disimpan. Pelanggan bisa diingatkan lewat WhatsApp.', [['m', 'Jadwal'], ['t', 400], ['k', 'Anisa'], ['t', 500]], 2),
   ('Paket perawatan yang dipakai beberapa kali', 'Dibayar sekali, dipakai berkali-kali. Sisanya berkurang sendiri setiap perawatan selesai.', [['m', 'Paket'], ['t', 300], ['k', 'Facial 5x'], ['t', 500]]),
   ('Bayar perawatan dan produk sekaligus', 'Jasa dan produk yang dibeli masuk ke satu nota, lalu dicetak atau dikirim ke WhatsApp.', [['m', 'Perawatan'], ['k', 'Bu Lestari'], ['t', 400], ['k', 'Bayar Rp'], ['t', 450], ['k', 'Tunai'], ['t', 400], ['k', 'Uang pas'], ['t', 200], ['k', 'Selesaikan transaksi'], ['t', 600], ['k', 'Cetak Nota']]),
   ('Komisi terapis', 'Dihitung dari perawatan yang dikerjakan masing-masing, dengan persentase yang bisa berbeda.', [['m', 'Laporan'], ['k', 'Komisi Terapis'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Catatan perawatan, misalnya nomor cat rambut', 'Uang muka untuk janji', 'Stok produk salon dan yang dijual', 'Kasbon pelanggan beserta pengingatnya', PIN, CADANG],
  batas=SATU + ', dan pelanggan belum bisa memesan jadwal sendiri lewat internet.', gratis=BOOKING),

 dict(id='jahitira', nama='Jahitira', harga=149000, jenis='Ukuran badan dan pesanan', untuk='penjahit dan modiste', utama='Pesanan', ikon='ruler', cari=('penjahit Android', 'konveksi modiste tailor taylor ukuran badan jahit kebaya seragam permak fitting nota apk'),
  judul='Aplikasi Penjahit Android: Ukuran Badan, Pesanan | Jahitira',
  desk='Jahitira untuk penjahit: ukuran badan pelanggan tersimpan, tahap potong, jahit, dan fitting, serta uang muka di HP Android tanpa internet. Coba di browser.',
  h1='Ukuran badan pelanggan tidak perlu dicatat ulang', p='Sekali diukur, tersimpan untuk pesanan berikutnya. Modelnya difoto, tanggal fitting dan ambilnya masuk jadwal.',
  adegan=[
   ('Ukuran badan tersimpan per orang', 'Kemeja, celana, gamis, atau kebaya punya daftar ukurannya sendiri. Satu pelanggan bisa menyimpan ukuran seluruh keluarganya.', [['m', 'Ukuran'], ['t', 300], ['k', 'Pak Budi'], ['t', 500]]),
   ('Pesanan dari potong sampai siap ambil', 'Pesanan yang paling dekat waktunya ada di atas. Yang sudah siap tetapi belum diambil ikut diingatkan.', [['m', 'Pesanan'], ['t', 400], ['k', 'Bu Ani'], ['t', 500]], 2),
   ('Fitting dan tanggal ambil masuk kalender', 'Lihat hari mana yang sudah penuh sebelum menjanjikan tanggal selesai.', [['m', 'Jadwal'], ['t', 400], ['k', '=.kal-g .on ~ button em'], ['t', 500]]),
   ('Upah tiap penjahit', 'Dihitung dari pekerjaan yang dipegang masing-masing, beserta yang belum dibayar.', [['m', 'Penjahit'], ['t', 500]])],
  juga=['Foto model dan kain pelanggan', 'Uang muka dan sisa pembayaran di nota', 'Stok kain, resleting, dan benang', 'Nota dan label pesanan dicetak', PIN, CADANG],
  batas=SATU + '. Kebutuhan kain tidak dihitung otomatis dari ukuran badan.', gratis=PESANAN),

 dict(id='cetakira', nama='Cetakira', harga=179000, jenis='Harga per meter dan per lembar', untuk='percetakan dan sablon', utama='Pesanan', ikon='printer', cari=('percetakan Android', 'digital printing banner spanduk stiker undangan sablon kaos brosur kartu nama hitung harga per meter desain nota apk'),
  judul='Aplikasi Percetakan Android: Hitung Harga Banner | Cetakira',
  desk='Cetakira untuk percetakan dan sablon: hitung harga spanduk per meter dan stiker per lembar, persetujuan desain, dan uang muka di HP Android tanpa internet.',
  h1='Banner 3 x 1 meter, dua lembar, mata ayam: harganya langsung keluar', p='Harga per meter, per lembar, atau per box dengan potongan jumlah. Perkiraannya bisa langsung dikirim ke pelanggan.',
  adegan=[
   ('Hitung harga tanpa kalkulator', 'Isi ukuran, jumlah, dan finishing-nya. Potongan untuk jumlah banyak berlaku sendiri.', [['m', 'Hitung Harga'], ['k', 'Banner Flexi 280'], ['t', 400], ['i', '~Panjang', '3'], ['i', '~Lebar', '1'], ['i', '~Lembar', '2'], ['k', 'Mata ayam'], ['t', 500]]),
   ('Desain disetujui dulu sebelum dicetak', 'Pesanan menunggu sampai pelanggan menyetujui desainnya, jadi salah cetak tidak lagi jadi tanggunganmu.', [['m', 'Pesanan'], ['k', 'Tunggu setuju'], ['t', 300], ['k', 'Bu Hesti'], ['t', 500]]),
   ('Semua pesanan menurut tahapnya', 'Desain, tunggu setuju, dicetak, finishing, dan selesai. Yang paling dekat waktunya ada di atas.', [['m', 'Pesanan'], ['k', 'Semua'], ['t', 500]]),
   ('Cetakan yang paling laku', 'Lihat produk mana yang paling banyak menghasilkan tiap bulan.', [['m', 'Laporan'], ['k', 'Terlaris'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Uang muka dan jadwal selesai di nota', 'Komisi desainer dihitung sendiri', 'Stok bahan cetak dan barang jadi', 'Harga bertingkat menurut jumlah', PIN, CADANG],
  batas=SATU + ', dan berkas desain pelanggan tidak disimpan di aplikasi.', gratis=PESANAN),

 dict(id='fotira', nama='Fotira', harga=149000, jenis='Booking dan tahap edit', untuk='fotografer dan studio foto', utama='Kalender', ikon='camera', cari=('fotografer Android', 'studio foto videografer booking jadwal pemotretan wedding prewedding wisuda paket dp pelunasan edit kru apk'),
  judul='Aplikasi Fotografer Android: Booking, Paket, Edit | Fotira',
  desk='Fotira untuk fotografer dan studio foto: jadwal pemotretan, paket, uang muka, dan tahap edit sampai hasil diserahkan. Jalan di HP Android tanpa internet.',
  h1='Tidak ada tanggal yang terisi dua kali', p='Jadwal, tempat, kru, dan pembayaran tiap acara ada di satu tempat, termasuk siapa yang masih menunggu hasil editnya.',
  adegan=[
   ('Kalender pemotretan', 'Ketuk tanggalnya untuk melihat acara, tempat, dan kru yang bertugas. Kalau jamnya sudah terisi, kamu diberi tahu.', [['m', 'Kalender'], ['t', 400], ['k', 'Sari Permata'], ['t', 500]], 2),
   ('Dari booking sampai hasil diserahkan', 'Terlihat mana yang masih proses edit, sudah siap, dan kapan dijanjikan jadi.', [['m', 'Booking'], ['t', 500]]),
   ('Paket, uang muka, dan pelunasan', 'Rincian paket dan tambahannya jelas di nota. Sisa pembayarannya bisa ditagih lewat WhatsApp.', [['m', 'Booking'], ['k', 'Keluarga Pak Anwar'], ['t', 500]]),
   ('Bagian tiap kru', 'Honor fotografer dan asisten dihitung dari acara yang dikerjakan.', [['m', 'Kru'], ['t', 500]])],
  juga=['Ketentuan pemotretan tercetak di nota', 'Lama edit bisa diatur, lalu diingatkan', 'Paket dan tambahan seperti drone atau album', 'Pengeluaran transport dan sewa alat', PIN, CADANG],
  batas='Satu HP untuk satu usaha. Datanya tidak tersambung antar-HP, dan berkas fotonya tidak disimpan di aplikasi.', gratis=BOOKING),

 dict(id='satwira', nama='Satwira', harga=179000, jenis='Hewan, grooming, dan titip', untuk='pet shop dan grooming', utama='Layanan', ikon='paw-print', cari=('pet shop Android', 'grooming penitipan hewan kucing anjing vaksin pakan kasir stok groomer komisi apk'),
  judul='Aplikasi Pet Shop Android: Grooming, Titip, Kasir | Satwira',
  desk='Satwira untuk pet shop: data hewan dan vaksin, grooming, penitipan per malam, dan kasir pakan di HP Android tanpa internet. Coba langsung di browser.',
  h1='Kenal tiap hewan yang datang, bukan hanya pemiliknya', p='Berat, ciri, catatan vaksin, dan riwayat grooming-nya tersimpan, jadi perawatannya tidak salah.',
  adegan=[
   ('Grooming dan titip dalam satu antrean', 'Terlihat siapa yang sedang dirawat, menginap, dan sudah siap dijemput. Pemiliknya dikabari lewat WhatsApp.', [['m', 'Layanan'], ['t', 400], ['k', 'Bruno'], ['t', 500]], 2),
   ('Kartu tiap hewan', 'Jenis, berat, ciri, dan semua layanan yang pernah diambil.', [['m', 'Hewan'], ['t', 300], ['k', 'Oyen'], ['t', 500]]),
   ('Waktunya vaksin lagi', 'Hewan yang jadwal vaksinnya dekat dikumpulkan, dan pemiliknya tinggal diingatkan.', [['m', 'Hewan'], ['k', 'Waktunya vaksin'], ['t', 500]]),
   ('Kasir pakan dan aksesori', 'Stok pakan, pasir, dan mainan ikut berkurang, notanya dicetak atau dikirim.', [['m', 'Kasir'], ['k', '=.pcard'], ['t', 300], ['k?', 'Satuan'], ['k?', '=.cartbar'], ['t', 350], ['k', 'Bayar Tunai'], ['t', 350], ['k', 'Uang pas'], ['t', 200], ['k', 'Selesaikan transaksi'], ['t', 600], ['k', 'Cetak Nota']])],
  juga=['Penitipan dihitung per malam', 'Tanda terima hewan dengan ketentuan titip', 'Komisi groomer dihitung sendiri', 'Foto hewan saat diterima', PIN, CADANG],
  batas=SATU + '. Catatan vaksin hanya untuk pengingat, bukan pengganti buku vaksin dari dokter hewan.', gratis=None),

 dict(id='mebelira', nama='Mebelira', harga=149000, jenis='Penawaran dan laba per pesanan', untuk='bengkel mebel, las, dan aluminium', utama='Pesanan', ikon='hammer', cari=('mebel, las, dan aluminium Android', 'bengkel las furniture kitchen set kanopi pagar teralis kusen penawaran harga pesanan tukang dp bertahap apk'),
  judul='Aplikasi Mebel dan Bengkel Las Android: Penawaran | Mebelira',
  desk='Mebelira untuk bengkel mebel, las, dan aluminium: penawaran harga dari ukuran, pembayaran bertahap, dan laba tiap pesanan di HP Android tanpa internet.',
  h1='Tiap pesanan ketahuan untungnya, bukan hanya omzetnya', p='Belanja bahan dan upah tukang dicatat per pesanan, jadi kamu tahu mana yang benar-benar menguntungkan.',
  adegan=[
   ('Penawaran dikirim dari HP', 'Barang, ukuran, bahan, dan harganya disusun jadi surat penawaran, lalu dikirim ke WhatsApp pelanggan.', [['m', 'Pesanan'], ['k', 'Warung Kopi Senja'], ['t', 500], ['k', 'Kirim penawaran'], ['t', 600]], 3),
   ('Pembayaran bertahap', 'Uang muka, tengah, dan pelunasan dihitung sendiri. Yang sudah diterima dan sisanya selalu terlihat.', [['m', 'Pesanan'], ['k', 'Bu Norma'], ['t', 500]]),
   ('Semua pesanan di bengkel', 'Dari penawaran, tunggu setuju, dikerjakan, sampai siap kirim. Yang lewat janji ditandai.', [['m', 'Pesanan'], ['k', 'Semua'], ['t', 500]]),
   ('Laba tiap pesanan', 'Nilai pesanan dikurangi bahan dan upah tukangnya.', [['m', 'Laporan'], ['k', 'Laba per Pesanan'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Harga per unit atau per meter', 'Foto contoh dan hasil kerja', 'Upah tukang dihitung sendiri', 'Stok kayu, besi, dan engsel', PIN, CADANG],
  batas=SATU + '. Kebutuhan bahan tidak dihitung otomatis dari gambar.', gratis=PESANAN),
]
