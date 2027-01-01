"""Etalase, kelompok toko dan kasir. Fitur ditulis dari menu dan teks yang memang ada di aplikasinya (versi 1.0.0).
Adegan: m=menu, k=ketuk teks (k? bila ada), i=isi kolom (=selektor atau ~label), t=tunggu ms, g=gulir. Langkahnya dijalankan di aplikasi asli.
Angka setelah daftar langkah: gambar halaman diambil setelah langkah ke sekian."""
PIN = 'Akun kasir dengan PIN, tanpa akses ke laporan'
CADANG = 'Backup dengan kata sandi, bisa disimpan ke Google Drive'
SATU = 'Satu HP untuk satu toko. Datanya tidak tersambung antar-HP'
GRATIS = ('/alatku/kasir-gratis.html', 'Kasir gratis di browser', 'Lebih sederhana, dan gratis selamanya.')


def bayar(uang='Uang pas'):
    return [['k', 'Bayar Tunai'], ['t', 350], ['k', uang], ['t', 200], ['k', 'Selesaikan transaksi'], ['t', 600]]


APP = [
 dict(id='grosira', nama='Grosira', harga=199000, jenis='Harga pcs, renteng, dan dus', untuk='toko grosir dan agen', utama='Kasir', ikon='boxes', cari=('kasir grosir Android', 'agen sembako distributor harga dus renteng pcs bertingkat langganan surat jalan stok pos apk'),
  judul='Aplikasi Kasir Grosir Android: Harga Pcs dan Dus | Grosira',
  desk='Grosira untuk toko grosir dan agen: harga pcs, renteng, dan dus, harga langganan, surat jalan, dan stok di HP Android tanpa internet. Coba di browser.',
  h1='Satu barang, harga pcs, renteng, dan dus sudah siap', p='Pilih barangnya, lalu satuannya. Harga, sisa stok, dan nota grosirnya mengikuti sendiri.',
  adegan=[
   ('Jual per pcs atau per dus', 'Satu barang bisa punya beberapa satuan, masing-masing dengan harganya. Stoknya tetap dihitung dalam satuan terkecil.', [['m', 'Kasir'], ['k', 'Mie instan goreng'], ['t', 350], ['k', 'Dus'], ['t', 300], ['k', 'Minyak goreng'], ['t', 300], ['k?', 'Satuan'], ['k?', '=.cartbar'], ['t', 350]] + bayar() + [['k', 'Cetak Nota']]),
   ('Beli banyak, harganya turun sendiri', 'Tiap barang bisa diberi harga menurut jumlah. Pelanggan yang ditandai langganan mendapat harganya sendiri tanpa perlu diingat.', [['m', 'Produk'], ['k', 'Mie instan goreng'], ['t', 500], ['g', '=.sheet-body', 640], ['t', 300]]),
   ('Barang diantar dengan surat jalan', 'Alamat, nama pengantar, dan barangnya tercatat. Terlihat mana yang masih perlu dikirim, di jalan, dan sudah sampai.', [['m', 'Kiriman'], ['t', 300], ['k', 'Warung Bu Lilis'], ['t', 500]]),
   ('Daftar belanja dibuat dari stok yang menipis', 'Barang yang tinggal sedikit dikumpulkan per supplier, lengkap dengan perkiraan biayanya. Daftarnya dikirim lewat WhatsApp.', [['m', 'Daftar Belanja'], ['t', 500], ['k', 'Kirim'], ['t', 500]], 2)],
  juga=['Bayar tunai, QRIS, transfer, atau utang', 'Nota bisa ditahan saat pembeli masih memilih', 'Hutang ke supplier dan piutang pelanggan terpisah', 'Impor ratusan barang dari Excel atau CSV', PIN, CADANG],
  batas=SATU + ', jadi belum cocok untuk beberapa meja kasir sekaligus.', gratis=GRATIS),

 dict(id='pulsira', nama='Pulsira', harga=149000, jenis='Pulsa, transfer, dan aksesori', untuk='konter pulsa dan aksesori HP', utama='Layanan', ikon='signal', cari=('konter pulsa Android', 'kasir counter hp token listrik paket data transfer bank tarik tunai brilink saldo agen kartu perdana aksesori pembukuan apk'),
  judul='Aplikasi Konter Pulsa Android: Catat Transfer dan Saldo | Pulsira',
  desk='Pulsira mencatat pulsa, token, transfer, tarik tunai, dan stok aksesori konter di HP Android tanpa internet. Saldo dan laci terpantau. Coba di browser.',
  h1='Saldo aplikasi dan uang laci cocok tiap tutup konter', p='Tiap transaksi memotong saldo yang dipakai dan menambah uang di laci, jadi selisihnya ketahuan hari itu juga.',
  adegan=[
   ('Transfer bank lengkap dengan biaya adminnya', 'Isi rekening dan nominalnya. Biaya admin muncul sendiri sesuai aturanmu, dan saldo rekeningnya langsung terpotong.', [['m', 'Layanan'], ['k', 'Transfer Bank'], ['t', 350], ['i', '~Nomor rekening', '000012345678'], ['i', '~Bank tujuan', 'BRI'], ['i', '~Atas nama', 'Siti'], ['i', '~Nominal', '500000'], ['t', 250], ['k', 'Lanjut ke pembayaran'], ['t', 400], ['k?', 'Tunai'], ['t', 400], ['k', 'Uang pas'], ['t', 200], ['k', 'Selesaikan transaksi'], ['t', 600], ['k', 'Cetak']], 9),
   ('Pulsa dan token dicatat cepat', 'Pilih operator dan nominalnya. Harga jual, modal, dan nomor SN atau tokennya tersimpan di riwayat.', [['m', 'Layanan'], ['k', 'Token Listrik'], ['t', 350], ['i', '~Nomor meter', '000011112222'], ['k', '100.000'], ['t', 400]]),
   ('Saldo tiap aplikasi dan laci terpantau', 'Saldo agen, rekening, dan uang tunai dihitung dari semua transaksi. Ada pengingat saat saldonya tinggal sedikit.', [['m', 'Saldo & Kas'], ['t', 500]]),
   ('Untung tiap layanan terlihat', 'Laba dari pulsa, token, transfer, dan aksesori dipisah, jadi ketahuan mana yang paling menghasilkan.', [['m', 'Laporan'], ['k', 'Per Layanan'], ['k', '7 hari'], ['t', 400]])],
  juga=['Tarik tunai, isi e-wallet, dan bayar tagihan', 'Kasir untuk casing, charger, dan kartu perdana', 'Stok aksesori dengan peringatan menipis', 'Kasbon pelanggan beserta pengingatnya', PIN, CADANG],
  batas='Pulsira mencatat transaksinya, bukan mengirim pulsanya. Pulsa, token, dan transfer tetap dikerjakan dari aplikasi agen atau bankmu.', gratis=GRATIS),

 dict(id='modira', nama='Modira', harga=179000, jenis='Stok per warna dan ukuran', untuk='toko baju dan sepatu', utama='Kasir', ikon='shirt', cari=('kasir toko baju Android', 'butik distro fashion sepatu hijab stok ukuran warna varian barcode label tukar barang pos apk'),
  judul='Aplikasi Kasir Toko Baju Android: Stok per Ukuran | Modira',
  desk='Modira untuk toko baju, butik, dan sepatu: stok tiap warna dan ukuran, tukar barang, dan label barcode di HP Android tanpa internet. Coba di browser.',
  h1='Ukuran M warna hitam masih ada? Jawabannya sekali ketuk', p='Tiap model ditampilkan sebagai tabel warna dan ukuran. Angkanya adalah sisa stok, dan angka itu juga tombol jualnya.',
  adegan=[
   ('Jual langsung dari tabel ukuran', 'Ketuk kotak warna dan ukurannya, barangnya masuk keranjang. Ukuran yang kosong langsung terlihat.', [['m', 'Kasir'], ['k', 'Kaos Polos'], ['t', 500], ['k', '=.sheet [aria-label^="Hitam, M"]'], ['k', '=.sheet [aria-label^="Putih, L"]'], ['t', 250], ['k', 'Selesai memilih'], ['t', 350], ['k?', '=.cartbar'], ['t', 350]] + bayar() + [['k', 'Cetak Nota']], 3),
   ('Tukar ukuran tanpa repot', 'Buka notanya, pilih barang yang kembali, lalu penggantinya. Selisih harganya dihitung, stok keduanya dibetulkan.', [['m', 'Transaksi'], ['k', '=main .lrow'], ['t', 450], ['k', 'Tukar barang'], ['t', 400], ['k', '=.sheet [aria-label^="Tambah"]'], ['k', 'Lanjut pilih penggantinya'], ['t', 500], ['k', 'Kaos Polos'], ['t', 400], ['k', '=.sheet [aria-label^="Hitam, XL"]'], ['k', 'Selesai memilih'], ['t', 300], ['k', '=.cartbar'], ['t', 600]]),
   ('Label harga dengan barcode', 'Cetak label untuk tiap ukuran lewat printer Bluetooth, jadi di kasir tinggal dipindai dengan kamera.', [['m', 'Model'], ['k', 'Celana Chino'], ['t', 400], ['k', 'Label harga'], ['t', 500]]),
   ('Ukuran dan warna yang paling laku', 'Laporannya menunjukkan ukuran mana yang cepat habis, jadi belanja berikutnya tidak menebak lagi.', [['m', 'Laporan'], ['k', 'Warna & Ukuran'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Harga reseller untuk pelanggan tertentu', 'Batas hari tukar barang tercetak di nota', 'Daftar belanja dari ukuran yang menipis', 'Impor barang dari Excel atau CSV', PIN, CADANG],
  batas=SATU + ', dan belum tersambung ke toko online atau marketplace.', gratis=GRATIS),

 dict(id='bangunira', nama='Bangunira', harga=199000, jenis='Hitung bahan dan bon proyek', untuk='toko bangunan', utama='Kasir', ikon='brick-wall', cari=('kasir toko bangunan Android', 'toko material besi semen hitung keramik bata cat cor atap surat jalan bon proyek stok pos apk'),
  judul='Aplikasi Kasir Toko Bangunan Android: Hitung Bahan | Bangunira',
  desk='Bangunira untuk toko bangunan: hitung keramik, bata, cat, dan cor dari ukuran ruangan, lalu jual, antar, dan catat bonnya di HP Android tanpa internet.',
  h1='Pembeli sebut ukuran ruangannya, daftar bahannya langsung jadi', p='Hitungannya bisa langsung masuk nota. Barang dijual per batang, sak, meter, atau kilogram, dan bon proyeknya tercatat.',
  adegan=[
   ('Dari ukuran lantai ke jumlah dus keramik', 'Isi panjang dan lebarnya. Jumlah keramik, semen, dan pasir muncul beserta cadangannya, dan bisa langsung dijual atau dikirim ke pembeli.', [['m', 'Hitung Bahan'], ['k', 'Keramik'], ['i', '~Panjang lantai', '4'], ['i', '~Lebar lantai', '3,5'], ['t', 500]]),
   ('Jual per batang, sak, meter, atau kilogram', 'Jumlahnya boleh pecahan, misalnya kabel 12,5 meter atau paku setengah kilogram.', [['m', 'Kasir'], ['k', 'Kabel NYM'], ['t', 350], ['i', '~Jumlah', '12,5'], ['k', 'meter Satuan'], ['t', 250], ['k', 'Semen 50 kg'], ['t', 250], ['k', '=.cartbar'], ['t', 350]] + bayar() + [['k', 'Cetak Nota']], 10),
   ('Pengantaran dengan surat jalan', 'Alamat proyek, sopir, dan barangnya tercatat, lengkap dengan tombol peta. Surat jalannya dicetak atau dikirim.', [['m', 'Kiriman'], ['t', 300], ['k', 'Bu Lina'], ['t', 500]]),
   ('Bon proyek dan tagihannya', 'Siapa yang mengambil dulu, berapa sisanya, dan sudah berapa kali dicicil. Pesan tagihannya tinggal dikirim.', [['m', 'Bon & Hutang'], ['t', 500]])],
  juga=['Hitung cat, plester, cor beton, dan atap juga', 'Takaran bahan per meter bisa disesuaikan', 'Harga khusus untuk tukang', 'Impor ratusan barang dari Excel atau CSV', PIN, CADANG],
  batas='Hitungan bahannya perkiraan untuk belanja, bukan pengganti hitungan tukang atau RAB. ' + SATU + '.', gratis=GRATIS),

 dict(id='frozira', nama='Frozira', harga=179000, jenis='Stok dengan kedaluwarsa', untuk='toko frozen food', utama='Kasir', ikon='snowflake', cari=('kasir frozen food Android', 'toko makanan beku nugget sosis kedaluwarsa expired batch reseller stok pos apk'),
  judul='Aplikasi Kasir Frozen Food Android: Kedaluwarsa | Frozira',
  desk='Frozira untuk toko frozen food: kedaluwarsa dicatat per kiriman, yang lebih dulu habis masa dijual dulu, plus harga reseller. Tanpa internet di Android.',
  h1='Barang yang hampir kedaluwarsa ketahuan sebelum terlambat', p='Tiap barang masuk membawa tanggalnya sendiri. Saat dijual, yang paling dekat kedaluwarsanya dikeluarkan lebih dulu.',
  adegan=[
   ('Yang hampir habis masanya dikumpulkan', 'Lihat yang tinggal 14, 30, atau 60 hari, beserta nilai modalnya. Masih ada waktu untuk memberi promo.', [['m', 'Kedaluwarsa'], ['k', '30 hari'], ['t', 500]]),
   ('Jual satuan atau per dus', 'Satu barang punya harga pcs, dus, dan reseller. Stok per tanggal kedaluwarsa berkurang sendiri.', [['m', 'Kasir'], ['k', 'Nugget Ayam'], ['t', 350], ['k', 'Dus'], ['t', 300], ['k?', '=.cartbar'], ['t', 350]] + bayar() + [['k', 'Cetak Nota']]),
   ('Belanja menurut stok yang menipis', 'Barang yang tinggal sedikit dikelompokkan per distributor, lengkap dengan perkiraan biayanya.', [['m', 'Daftar Belanja'], ['t', 500]]),
   ('Barang masuk membawa tanggalnya sendiri', 'Catat jumlah, harga beli, nomor batch, dan kedaluwarsanya sekali saat barang datang. Selanjutnya dihitung sendiri.', [['m', 'Stok Barang'], ['k', 'Stok masuk'], ['t', 350], ['k', 'Tambah barang'], ['t', 350], ['k', 'Nugget Ayam'], ['t', 350], ['i', '~Jumlah masuk', '5'], ['i', '~Nomor batch', 'NG-07'], ['t', 400]])],
  juga=['Nomor batch untuk tiap barang masuk', 'Pengingat kedaluwarsa dengan hari yang bisa diatur', 'Bayar tunai, QRIS, transfer, atau utang', 'Impor barang dari Excel atau CSV', PIN, CADANG],
  batas=SATU + '. Suhu freezer tidak ikut dipantau.', gratis=GRATIS),

 dict(id='partira', nama='Partira', harga=199000, jenis='Cari part menurut motornya', untuk='toko sparepart', utama='Cari Part', ikon='cog', cari=('kasir toko sparepart Android', 'suku cadang onderdil motor mobil nomor part rak bengkel langganan stok pos apk'),
  judul='Aplikasi Toko Sparepart Android: Cari Part, Rak | Partira',
  desk='Partira untuk toko sparepart: cari part menurut motor, nomor part, atau rak, dengan harga bengkel langganan dan stok. Tanpa internet di HP Android.',
  h1='Pembeli sebut motornya, part yang cocok langsung muncul', p='Nomor part, merek, letak rak, dan sisa stoknya ada di satu layar, jadi pegawai baru pun bisa mencari.',
  adegan=[
   ('Cari dari nama kendaraannya', 'Pilih Beat, semua part yang cocok tampil beserta rak dan stoknya. Bisa juga dicari dari nomor part atau dipindai.', [['m', 'Cari Part'], ['k', 'Beat'], ['t', 400], ['k', 'V-belt set roller'], ['t', 500]], 3),
   ('Harga umum dan harga bengkel', 'Bengkel langganan mendapat harganya sendiri. Notanya dicetak lewat printer Bluetooth atau dikirim ke WhatsApp.', [['m', 'Cari Part'], ['k', 'Scoopy'], ['t', 350], ['k', 'V-belt set roller'], ['t', 400], ['k', 'Jual'], ['t', 400], ['m', 'Kasir'], ['k', '=.cartbar'], ['t', 350]] + bayar() + [['k', 'Cetak Nota']]),
   ('Barang yang lama tidak laku', 'Part yang tidak terjual berbulan-bulan dikumpulkan beserta nilai modalnya, supaya uangnya tidak mengendap.', [['m', 'Laporan'], ['k', 'Barang Lama'], ['t', 500]]),
   ('Part yang tinggal sedikit masuk daftar belanja', 'Daftarnya dikelompokkan per supplier dan bisa langsung dikirim lewat WhatsApp.', [['m', 'Daftar Belanja'], ['t', 500]])],
  juga=['Label rak dan label harga dengan barcode', 'Satu part bisa cocok untuk banyak kendaraan', 'Piutang bengkel dengan pengingat', 'Impor daftar part dari Excel atau CSV', PIN, CADANG],
  batas=SATU + ', dan daftar kecocokan partnya diisi sendiri.', gratis=GRATIS),

 dict(id='gasira', nama='Gasira', harga=149000, jenis='Tabung, galon, dan antar', untuk='agen gas dan galon', utama='Kasir', ikon='cylinder', cari=('agen gas dan galon Android', 'pangkalan elpiji lpg 3 kg air isi ulang tabung kosong pinjam antar kasir stok apk'),
  judul='Aplikasi Agen Gas dan Galon Android: Tabung, Antar | Gasira',
  desk='Gasira untuk pangkalan gas dan air galon: tabung isi, kosong, dan yang dipinjam terpantau, plus pesanan antar. Jalan di HP Android tanpa internet.',
  h1='Tabung isi, kosong, dan yang dipinjam tidak lagi dikira-kira', p='Tiap penjualan mencatat apakah tabungnya ditukar, dipinjam, atau dibeli, jadi jumlahnya selalu cocok.',
  adegan=[
   ('Tukar, pinjam, atau beli tabungnya', 'Satu ketukan menentukan nasib tabungnya. Yang dipinjam tercatat atas nama pelanggannya.', [['m', 'Kasir'], ['k', 'Gas LPG 3 kg'], ['t', 500], ['k', 'Tukar yang kosong'], ['t', 350], ['k?', '=.cartbar'], ['t', 350]] + bayar() + [['k', 'Cetak Nota']], 3),
   ('Stok tabung sampai yang masih di luar', 'Berapa yang isi, kosong, dan dipinjam untuk tiap ukuran. Peminjamnya bisa diingatkan lewat WhatsApp.', [['m', 'Tabung & Galon'], ['t', 500]]),
   ('Pelanggan yang gasnya kira-kira sudah habis', 'Dihitung dari kebiasaan belinya. Tawarkan lebih dulu sebelum mereka membeli di tempat lain.', [['m', 'Waktunya Isi'], ['t', 400], ['k', '=[aria-label^="Tawarkan ke"]'], ['t', 600]], 2),
   ('Pesanan antar dengan alamatnya', 'Siapa yang mengantar, ke mana, dan sudah sampai atau belum.', [['m', 'Antar'], ['t', 500]])],
  juga=['Harga tukar isi dan harga beli tabung terpisah', 'Langganan warung yang bayar belakangan', 'Barang masuk dari agen atau distributor', 'Laba per hari sampai per bulan', PIN, CADANG],
  batas='Satu HP untuk satu pangkalan. Datanya tidak tersambung antar-HP, dan tidak terhubung ke sistem penyaluran LPG bersubsidi.', gratis=GRATIS),

 dict(id='pomira', nama='Pomira', harga=129000, jenis='Liter, meteran, dan tangki', untuk='pom mini dan penjual BBM eceran', utama='Jual BBM', ikon='fuel', cari=('pom mini Android', 'pertamini bensin eceran bbm liter meteran shift tangki kasir pembukuan apk'),
  judul='Aplikasi Pom Mini Android: Liter, Meteran, Shift | Pomira',
  desk='Pomira untuk pom mini: jual per liter atau rupiah, cocokkan meteran dengan uang di laci tiap ganti shift, dan pantau isi tangki. Tanpa internet di Android.',
  h1='Meteran, uang di laci, dan isi tangki dicocokkan tiap ganti jaga', p='Kurang seribu pun ketahuan, lengkap dengan siapa yang sedang jaga.',
  adegan=[
   ('Jual menurut rupiah atau liter', 'Ketuk nominalnya, literannya muncul sendiri. Satu penjualan selesai dalam dua ketukan.', [['m', 'Jual BBM'], ['k', '20.000'], ['t', 300], ['k', 'Tunai'], ['t', 500], ['k', 'Pertamax'], ['k', '30.000'], ['t', 500]], 9),
   ('Tutup shift dengan angka meteran', 'Masukkan meteran dan uang di laci. Selisih liter dan rupiahnya langsung terlihat.', [['m', 'Shift & Meteran'], ['t', 600]]),
   ('Isi tangki dan waktunya kulakan', 'Sisa liter dihitung dari penjualan, lalu bisa dicocokkan dengan ukuran tongkat.', [['m', 'Tangki'], ['t', 600]]),
   ('Liter terjual dan labanya', 'Tiap jenis BBM dipisah, per hari sampai per bulan.', [['m', 'Laporan'], ['k', 'Liter Terjual'], ['k', '7 hari'], ['t', 400]])],
  juga=['Kasir untuk oli, rokok, dan minuman', 'Kas awal dan pengeluaran ikut dihitung', 'Ubah harga BBM kapan saja', 'Bon pelanggan langganan', PIN, CADANG],
  batas='Angka meteran diketik dari mesinnya, karena Pomira tidak tersambung ke dispenser. Satu HP untuk satu tempat.', gratis=GRATIS),

 dict(id='apotira', nama='Apotira', harga=199000, jenis='Resep, etiket, kedaluwarsa', untuk='apotek dan toko obat', utama='Kasir', ikon='pill', cari=('apotek Android', 'toko obat farmasi resep dokter racikan etiket kedaluwarsa batch pbf kasir stok apk'),
  judul='Aplikasi Apotek Android Offline: Resep, Kedaluwarsa | Apotira',
  desk='Apotira untuk apotek dan toko obat: resep, racikan, etiket aturan pakai, batch dan kedaluwarsa, serta kasir di HP Android tanpa internet. Coba di browser.',
  h1='Resep, etiket, dan kedaluwarsa obat dalam satu aplikasi', p='Obat keras diberi peringatan, yang hampir kedaluwarsa dijual lebih dulu, dan etiketnya tercetak tanpa ditulis tangan.',
  adegan=[
   ('Etiket aturan pakai langsung tercetak', 'Nama pasien, obat, dan aturan pakainya diambil dari resep, lalu dicetak lewat printer Bluetooth.', [['m', 'Resep'], ['k', 'Laila Puspita'], ['t', 450], ['k', 'Etiket'], ['t', 500], ['k', 'Cetak 1 etiket'], ['t', 500]], 5),
   ('Obat keras tidak lolos begitu saja', 'Saat obat keras dipilih, aplikasi meminta resepnya dicatat atau dipastikan sudah diperiksa.', [['m', 'Kasir'], ['k', 'Amoxicillin'], ['t', 600]]),
   ('Kedaluwarsa per batch', 'Lihat yang tinggal 30, 90, atau 180 hari beserta nilai modalnya. Yang lebih dulu kedaluwarsa dijual lebih dulu.', [['m', 'Kedaluwarsa'], ['k', '90 hari'], ['t', 500]]),
   ('Cari menurut kandungan, golongan, atau rak', 'Obat yang dicari habis? Lihat merek lain dengan kandungan yang sama.', [['m', 'Cari Obat'], ['k', 'Paracetamol'], ['t', 500]])],
  juga=['Racikan dengan jasa racik', 'Pengingat tebus lagi untuk obat rutin', 'Salinan resep dan daftar resep per bulan', 'Impor daftar obat dari Excel atau CSV', PIN, CADANG],
  batas='Tidak memeriksa interaksi obat dan tidak terhubung ke BPJS atau SATUSEHAT. Pemeriksaan resep tetap tugas apoteker. Satu HP untuk satu apotek.', gratis=GRATIS),
]
