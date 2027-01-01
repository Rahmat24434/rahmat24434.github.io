"""Etalase, kelompok kuliner. Aturan penulisan adegan: lihat data_toko.py."""
PIN = 'Akun pegawai dengan PIN, tanpa akses ke laporan'
CADANG = 'Backup dengan kata sandi, bisa disimpan ke Google Drive'
SATU = 'Satu HP untuk satu tempat usaha. Datanya tidak tersambung antar-HP'


def bayar(uang='Uang pas'):
    return [['k', 'Bayar Tunai'], ['t', 350], ['k', uang], ['t', 200], ['k', 'Selesaikan transaksi'], ['t', 600]]


APP = [
 dict(id='rasira', nama='Rasira', harga=179000, jenis='Meja, dapur, dan kasir', untuk='warung makan dan rumah makan', utama='Meja', ikon='utensils', cari=('rumah makan dan warung makan Android', 'kasir resto restoran depot warteg pesanan per meja dapur tiket level pedas pos apk'),
  judul='Aplikasi Kasir Rumah Makan Android: Meja dan Dapur | Rasira',
  desk='Rasira untuk warung makan: pesanan per meja, tiket dapur, level pedas, pindah meja, dan bayar sebagian di HP Android tanpa internet. Coba di browser.',
  h1='Meja mana pesan apa, sudah berapa lama menunggu', p='Pesanan dicatat di meja, dapur melihat urutannya, dan kasir tinggal menerima bayarannya.',
  adegan=[
   ('Catat pesanan langsung di mejanya', 'Pilih menunya, tentukan level pedas dan tambahannya. Tiketnya dicetak untuk dapur.', [['m', 'Meja'], ['k', 'Meja 1'], ['t', 350], ['k', 'Pilih menu'], ['t', 400], ['k', 'Ayam geprek'], ['t', 350], ['k', 'Pedas'], ['k', 'Telur'], ['t', 250], ['k', 'Masukkan'], ['t', 300], ['k', 'Jeruk es'], ['t', 500]], 10),
   ('Semua meja dalam satu layar', 'Yang terisi menampilkan jumlah pesanan, total, dan lama menunggu. Meja bisa dipindah atau digabung.', [['m', 'Meja'], ['t', 600]]),
   ('Layar dapur menurut urutan datang', 'Dapur menandai pesanan yang sudah siap, jadi tidak ada piring yang terlewat.', [['m', 'Dapur'], ['t', 600]]),
   ('Jam ramai dan menu terlaris', 'Tahu kapan perlu tambah orang, dan menu apa yang sebaiknya disiapkan lebih banyak.', [['m', 'Laporan'], ['k', 'Menu Terlaris'], ['k', '7 hari'], ['t', 400]])],
  juga=['Tamu satu meja bisa membayar sendiri-sendiri', 'Bungkus dan antar dicatat terpisah', 'Cetak tagihan sebelum dibayar', 'Daftar belanja bahan dari stok menipis', PIN, CADANG],
  batas=SATU + ', jadi dapur dan kasir memakai HP yang sama atau tiket cetak.', gratis=('/alatku/daftar-menu.html', 'Pembuat daftar menu gratis', 'Untuk mencetak daftar menu warung.')),

 dict(id='kopira', nama='Kopira', harga=179000, jenis='Kasir kafe dan resep', untuk='kedai kopi dan kafe', utama='Kasir', ikon='coffee', cari=('kedai kopi dan kafe Android', 'coffee shop cafe kopi susu topping ukuran resep hpp modal bahan antrean kasir pos apk'),
  judul='Aplikasi Kasir Kafe Android: Resep dan Stok Bahan | Kopira',
  desk='Kopira untuk kedai kopi: ukuran dan topping, nomor antrean, serta resep yang mengurangi stok bahan di HP Android tanpa internet. Coba di browser.',
  h1='Tiap gelas terjual, stok kopi dan susunya ikut berkurang', p='Modal per gelas dihitung dari resep, jadi kamu tahu menu mana yang untungnya tipis.',
  adegan=[
   ('Ukuran, suhu, gula, dan topping', 'Pilihannya kamu atur sendiri, lengkap dengan tambahan harganya. Nomor antrean tercetak di nota.', [['m', 'Kasir'], ['k', 'Kopi susu gula aren'], ['t', 350], ['k', 'Besar'], ['k', 'Sedikit'], ['k', 'Extra shot'], ['t', 300], ['k', 'Masukkan'], ['t', 350], ['k', '=.cartbar'], ['t', 350]] + bayar() + [['k', 'Cetak Nota']], 6),
   ('Modal dan laba tiap gelas', 'Takaran biji kopi, susu, sirup, sampai cup-nya dihitung. Harga bahan naik, modalnya ikut berubah.', [['m', 'Resep & Modal'], ['k', 'Kopi susu gula aren'], ['t', 500]]),
   ('Bahan yang benar-benar terpakai', 'Bandingkan pemakaian menurut resep dengan sisa di rak. Selisihnya ketahuan.', [['m', 'Laporan'], ['k', 'Pemakaian Bahan'], ['k', '7 hari'], ['t', 400]]),
   ('Jam ramai tiap hari', 'Lihat jam berapa pembeli paling banyak, jadi jadwal barista bisa menyesuaikan.', [['m', 'Laporan'], ['k', 'Jam Ramai'], ['k', '7 hari'], ['t', 400]])],
  juga=['Pesanan per meja, bungkus, atau antar', 'Layar antrean untuk barista', 'Daftar belanja bahan yang menipis', 'Foto menu di tombol kasir', PIN, CADANG],
  batas=SATU + ', dan belum tersambung ke aplikasi pesan antar.', gratis=('/alatku/hpp-makanan.html', 'Hitung HPP gratis di browser', 'Untuk menghitung modal satu menu.')),

 dict(id='katerira', nama='Katerira', harga=149000, jenis='Pesanan dan rekap masak', untuk='katering dan nasi kotak', utama='Pesanan', ikon='chef-hat', cari=('katering Android', 'catering nasi kotak tumpeng snack box prasmanan rekap dapur belanja bahan pesanan dp apk'),
  judul='Aplikasi Katering Android: Pesanan, Rekap Masak | Katerira',
  desk='Katerira untuk usaha katering: pesanan per tanggal acara, rekap masak, daftar belanja bahan dari semua pesanan, dan uang muka. Tanpa internet di Android.',
  h1='Besok masak apa, berapa porsi, dan beli apa saja', p='Semua pesanan di tanggal yang sama dijumlahkan jadi satu daftar masak dan satu daftar belanja.',
  adegan=[
   ('Rekap masak dan bahannya', 'Jumlah porsi tiap menu dan bahan yang diperlukan, sekaligus mana yang masih kurang.', [['m', 'Rekap Dapur'], ['t', 600]]),
   ('Tiap pesanan lengkap dengan acaranya', 'Alamat, jam antar, jumlah porsi, uang muka, dan sisanya ada di satu halaman.', [['m', 'Pesanan'], ['k', 'Bu Ratna'], ['t', 500]]),
   ('Kalender pesanan', 'Lihat hari yang sudah penuh sebelum menerima pesanan baru.', [['m', 'Kalender'], ['t', 400], ['k', '=.kal-g .on ~ button em'], ['t', 500]]),
   ('Laba setelah bahan dan tenaga masak', 'Pendapatan dikurangi belanja, gas, dan upah tenaga masak.', [['m', 'Laporan'], ['k', 'Laba/Rugi'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Resep dan modal per porsi', 'Nota pesanan dicetak atau dikirim', 'Ketentuan pemesanan tercetak di nota', 'Upah tenaga masak dihitung sendiri', PIN, CADANG],
  batas=SATU + '.', gratis=('/alatku/skala-resep.html', 'Hitung ulang takaran resep', 'Gratis, untuk mengubah porsi satu resep.')),

 dict(id='rotira', nama='Rotira', harga=179000, jenis='Kue pesanan dan etalase', untuk='toko kue dan roti', utama='Pesanan Kue', ikon='cake', cari=('toko kue Android', 'bakery roti kue ulang tahun ultah pesanan tulisan baker produksi harian kasir resep modal apk'),
  judul='Aplikasi Toko Kue Android: Pesanan Kue Ulang Tahun | Rotira',
  desk='Rotira untuk toko kue dan roti: pesanan dengan tulisan, ukuran, dan jam ambil, produksi harian, dan kue siap jual di HP Android tanpa internet.',
  h1='Tulisan di kue, lilin, dan jam ambilnya tidak tertukar', p='Kue pesanan dan kue di etalase dicatat di satu aplikasi, dari dapur sampai kasir.',
  adegan=[
   ('Pesanan kue dengan semua permintaannya', 'Rasa, tulisan, warna, angka lilin, dan jam ambilnya tercatat, lengkap dengan uang mukanya.', [['m', 'Pesanan Kue'], ['k', 'Bu Aulia'], ['t', 500]]),
   ('Yang harus jadi hari ini', 'Jumlah loyang tiap kue dan bahan yang diperlukan dihitung dari semua pesanan.', [['m', 'Produksi'], ['t', 600]]),
   ('Kue di etalase dan sisanya', 'Dibuat berapa, terjual berapa, dan dibuang berapa. Besok tidak perlu menebak lagi.', [['m', 'Kue Hari Ini'], ['t', 600]]),
   ('Kue yang paling laku', 'Lihat mana yang paling banyak menghasilkan tiap bulan.', [['m', 'Laporan'], ['k', 'Kue Terlaris'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Resep dan modal tiap kue', 'Kasir untuk roti dan kue satuan', 'Foto contoh kue dari pelanggan', 'Daftar belanja bahan yang menipis', PIN, CADANG],
  batas=SATU + '.', gratis=('/alatku/hpp-makanan.html', 'Hitung HPP gratis di browser', 'Untuk menghitung modal satu kue.')),

 dict(id='modalira', nama='Modalira', harga=79000, jenis='Modal dan harga jual', untuk='penjual makanan dan usaha rumahan', utama='Produk', ikon='calculator', cari=('hitung modal dan harga jual Android', 'hpp harga pokok produksi resep bahan laba potongan gofood grabfood shopeefood umkm kuliner apk'),
  judul='Aplikasi Hitung HPP dan Harga Jual Android | Modalira',
  desk='Modalira menghitung modal per porsi dari resep, harga jual setelah potongan aplikasi pesan antar, dan target laba. Jalan di HP Android tanpa internet.',
  h1='Harga bahan naik, kamu langsung tahu produk mana yang untungnya menipis', p='Masukkan resep dan harga belanjamu sekali. Modal, laba, dan harga yang disarankan dihitung sendiri.',
  adegan=[
   ('Modal per porsi sampai ke kemasannya', 'Bahan, gas, kemasan, dan tenaga dihitung. Terlihat bahan mana yang paling banyak memakan modal.', [['m', 'Produk'], ['k', 'Brownies panggang'], ['t', 500]]),
   ('Harga jual setelah dipotong aplikasi', 'Untuk tiap tempat jual, lihat berapa harganya supaya labanya tetap sama.', [['m', 'Tempat Jual'], ['t', 600]]),
   ('Ubah harga bahan di satu tempat', 'Harga telur naik? Semua produk yang memakai telur ikut dihitung ulang, dan riwayat harganya tersimpan.', [['m', 'Harga Bahan'], ['k', 'Telur'], ['t', 500]]),
   ('Harus terjual berapa supaya untung', 'Sewa, listrik, dan upah dimasukkan, lalu keluar jumlah yang perlu terjual tiap hari.', [['m', 'Target Laba'], ['t', 600]])],
  juga=['Saran harga menurut laba yang kamu mau', 'Pembulatan harga jual otomatis', 'Hitung untuk beberapa resep sekaligus', 'Salin resep untuk membuat varian', 'Rincian modal bisa dicetak atau disalin', CADANG],
  batas='Khusus menghitung modal, bukan kasir. Besar potongan aplikasi diisi sendiri, karena bisa berbeda tiap akun.', gratis=('/alatku/hpp-makanan.html', 'Hitung HPP gratis di browser', 'Untuk satu produk, tanpa menyimpan resep.')),
]
