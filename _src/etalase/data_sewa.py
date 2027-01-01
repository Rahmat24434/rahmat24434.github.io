"""Etalase, kelompok sewa. Aturan penulisan adegan: lihat data_toko.py."""
PIN = 'Akun karyawan dengan PIN, tanpa akses ke laporan'
CADANG = 'Backup dengan kata sandi, bisa disimpan ke Google Drive'
SATU = 'Satu HP untuk satu tempat usaha. Datanya tidak tersambung antar-HP'
RENTAL = ('/alatku/aplikasi-rental.html', 'Aplikasi rental gratis di browser', 'Lebih sederhana, dan gratis selamanya.')
BOOKING = ('/alatku/jadwal-booking.html', 'Jadwal booking gratis di browser', 'Lebih sederhana, dan gratis selamanya.')

APP = [
 dict(id='rentira', nama='Rentira', harga=179000, jenis='Jadwal unit, KM, dan denda', untuk='rental mobil dan motor', utama='Armada', ikon='car-front', cari=('rental mobil dan motor Android', 'sewa mobil motor hiace elf armada jadwal km bbm denda jaminan perjanjian pajak stnk apk'),
  judul='Aplikasi Rental Mobil dan Motor Android: Jadwal, Denda | Rentira',
  desk='Rentira untuk rental mobil dan motor: jadwal tiap unit, KM dan BBM saat kembali, denda terlambat, dan pengingat pajak di HP Android tanpa internet.',
  h1='Satu mobil tidak mungkin terjanji ke dua orang', p='Jadwal tiap unit terlihat dua minggu ke depan. Yang terlambat kembali langsung ditandai, dendanya dihitung sendiri.',
  adegan=[
   ('Semua unit dan keadaannya', 'Tersedia, disewa siapa sampai kapan, atau terlambat kembali. Semuanya di layar pertama.', [['m', 'Armada'], ['t', 600]]),
   ('Jadwal dua minggu ke depan', 'Ketuk kotak kosong untuk membuat sewa baru. Tanggal yang sudah dipesan tidak bisa dipakai lagi.', [['m', 'Jadwal'], ['t', 600]]),
   ('Kendaraan kembali, dendanya langsung keluar', 'Keterlambatan dihitung per jam. KM, BBM, kerusakan, dan jaminan dicek dalam satu halaman.', [['m', 'Sewa'], ['k', 'Mbak Laila'], ['t', 400], ['k', 'Kembali'], ['t', 500]]),
   ('Hasil tiap unit', 'Mobil mana yang paling rajin menghasilkan, dan mana yang lebih sering menganggur.', [['m', 'Laporan'], ['k', 'Hasil per Unit'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Perjanjian sewa dicetak atau dikirim', 'Foto kondisi kendaraan saat keluar', 'Pengingat pajak, STNK, dan ganti oli', 'Tambahan sopir, antar jemput, atau kursi bayi', PIN, CADANG],
  batas=SATU + ', dan tidak melacak posisi kendaraan.', gratis=RENTAL),

 dict(id='gamira', nama='Gamira', harga=129000, jenis='Timer tiap TV dan camilan', untuk='rental PlayStation', utama='TV & Timer', ikon='gamepad-2', cari=('rental PS Android', 'rental playstation ps3 ps4 ps5 timer billing warnet paket jam camilan kasir apk'),
  judul='Aplikasi Rental PS Android: Timer dan Billing TV | Gamira',
  desk='Gamira untuk rental PlayStation: timer tiap TV yang berbunyi saat habis, main bebas, durasi, atau paket, plus camilan. Jalan di HP Android tanpa internet.',
  h1='Waktu habis, HP-nya berbunyi. Tidak perlu melihat jam terus', p='Setiap TV punya hitungannya sendiri, dan camilan yang dipesan masuk ke tagihan yang sama.',
  adegan=[
   ('Mulai main dalam dua ketukan', 'Pilih main bebas, durasi, atau paket. Tarif tiap TV bisa berbeda, misalnya PS3 dan PS5.', [['m', 'TV & Timer'], ['k', 'TV 2'], ['t', 350], ['k', 'Pakai durasi'], ['t', 300], ['k', 'Mulai sekarang'], ['t', 600]]),
   ('Selesai main, tagihannya sudah jadi', 'Lama main dan camilan dijumlahkan, lalu dibayar tunai atau QRIS.', [['m', 'TV & Timer'], ['k', 'TV 1'], ['t', 500]]),
   ('TV mana yang paling laris', 'Pendapatan dan jam pakai tiap TV, jadi kamu tahu mana yang perlu ditambah.', [['m', 'Laporan'], ['k', 'Hasil per TV'], ['k', '7 hari'], ['t', 400]]),
   ('Camilan masuk ke tagihan yang sama', 'Mi, minuman, dan camilan ditambahkan ke TV-nya, lalu dibayar sekali di akhir.', [['m', 'TV & Timer'], ['k', 'TV 3'], ['t', 400], ['k', 'Camilan'], ['t', 500]])],
  juga=['Pindah TV tanpa mengulang hitungan', 'Tambah durasi saat masih main', 'Stok camilan dan minuman', 'Kasbon pelanggan langganan', PIN, CADANG],
  batas='Tidak mematikan TV atau PS secara otomatis. HP perlu tetap menyala supaya alarmnya berbunyi. Satu HP untuk satu tempat.', gratis=('/alatku/timer.html', 'Timer gratis di browser', 'Untuk menghitung waktu saja.')),

 dict(id='tendira', nama='Tendira', harga=149000, jenis='Stok per tanggal dan muat', untuk='sewa tenda dan alat pesta', utama='Sewa', ikon='tent', cari=('sewa tenda dan alat pesta Android', 'persewaan kursi tenda panggung sound system prasmanan pernikahan muat jemput stok apk'),
  judul='Aplikasi Sewa Tenda dan Alat Pesta Android | Tendira',
  desk='Tendira untuk sewa tenda dan alat pesta: sisa kursi dan tenda di tiap tanggal, daftar muat dan jemput, dan ganti rugi. Tanpa internet di HP Android.',
  h1='Sisa kursi di tanggal itu berapa, langsung ketahuan', p='Barang yang sudah dipesan orang lain diperhitungkan, jadi tidak menjanjikan tenda yang tidak ada.',
  adegan=[
   ('Ketersediaan di tanggal mana pun', 'Kursi, tenda, panggung, sampai genset: milik berapa, keluar berapa, dan sisa berapa.', [['m', 'Ketersediaan'], ['t', 600]]),
   ('Daftar muat untuk tim pasang', 'Apa yang dipasang dan dijemput hari ini, di mana, dan jam berapa. Bisa dicetak untuk sopir.', [['m', 'Muat Barang'], ['t', 600]]),
   ('Sewa lengkap dengan alamat acaranya', 'Jumlah barang, lama sewa, uang muka, dan tim yang bertugas.', [['m', 'Sewa'], ['k', 'Pak Mursidi'], ['t', 500]]),
   ('Barang yang paling sering disewa', 'Lihat mana yang layak ditambah dan mana yang jarang keluar.', [['m', 'Laporan'], ['k', 'Barang Terlaris'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Barang hilang atau rusak dihitung ganti ruginya', 'Kalender acara satu bulan', 'Bagian tim pasang dihitung sendiri', 'Ketentuan sewa tercetak di nota', PIN, CADANG],
  batas=SATU + '.', gratis=RENTAL),

 dict(id='arenira', nama='Arenira', harga=149000, jenis='Papan jam lapangan', untuk='lapangan futsal, badminton, dan mini soccer', utama='Jadwal Jam', ikon='volleyball', cari=('booking lapangan futsal Android', 'lapangan badminton mini soccer voli gor jadwal jam sewa member tarif malam apk'),
  judul='Aplikasi Booking Lapangan Futsal Android: Jadwal Jam | Arenira',
  desk='Arenira untuk lapangan futsal, badminton, dan mini soccer: papan jam, tarif malam dan akhir pekan, serta booking mingguan di HP Android tanpa internet.',
  h1='Jam kosong terlihat sekali pandang, tidak ada yang bentrok', p='Papan jam tiap lapangan menggantikan buku booking. Ketuk jam yang kosong, isi nama timnya, selesai.',
  adegan=[
   ('Papan jam semua lapangan', 'Geser tanggalnya untuk melihat hari lain. Jam yang terisi menampilkan nama timnya.', [['m', 'Jadwal Jam'], ['t', 500], ['k', '=main button + button'], ['t', 500]]),
   ('Booking mingguan untuk tim rutin', 'Sekali isi untuk 4, 8, atau 12 minggu. Tarif malam dan akhir pekan berlaku sendiri.', [['m', 'Booking'], ['k', 'Booking baru'], ['t', 400], ['i', '~Nama tim', 'FC Mabuun'], ['k', 'Lapangan A'], ['k', '8 minggu'], ['t', 400]]),
   ('Jam yang paling diminati', 'Persentase terpakai tiap lapangan, jadi tahu jam mana yang perlu diberi harga khusus.', [['m', 'Laporan'], ['k', 'Jam Terpakai'], ['k', '7 hari'], ['t', 400]]),
   ('Semua booking dan pembayarannya', 'Yang sudah bayar penuh, baru uang muka, atau belum sama sekali.', [['m', 'Booking'], ['t', 500]])],
  juga=['Potongan harga untuk member', 'Sewa rompi, raket, dan sepatu', 'Kasir minuman dan kok', 'Pengingat jadwal lewat WhatsApp', PIN, CADANG],
  batas=SATU + ', dan pelanggan memesan lewat kamu, bukan sendiri lewat internet.', gratis=BOOKING),

 dict(id='adatira', nama='Adatira', harga=149000, jenis='Jadwal pakai, fitting, dan cuci', untuk='sewa baju adat, kebaya, dan jas', utama='Koleksi', ikon='crown', cari=('sewa baju adat dan kebaya Android', 'persewaan kostum jas gaun pengantin rias mua fitting karnaval wisuda jadwal apk'),
  judul='Aplikasi Sewa Baju Adat, Kebaya, dan Jas Android | Adatira',
  desk='Adatira untuk persewaan baju adat, kebaya, dan jas: jadwal pakai dan fitting, jeda cuci, rias, dan jaminan di HP Android tanpa internet. Coba di browser.',
  h1='Busana yang masih dicuci tidak akan terjanji', p='Setelah kembali, tiap busana diberi jeda cuci. Jadwal pakai berikutnya menyesuaikan sendiri.',
  adegan=[
   ('Koleksi dan siapa yang sedang memakainya', 'Tersedia, disewa, atau sudah dipesan untuk tanggal berapa. Bisa disaring menurut jenisnya.', [['m', 'Koleksi'], ['t', 600]]),
   ('Fitting dan perubahannya tercatat', 'Kecilkan pinggang 3 cm, tambah selendang, sampai jaminan yang dititipkan.', [['m', 'Sewa'], ['k', 'Ria & Hendra'], ['t', 500]]),
   ('Jadwal tiap busana', 'Lihat dua minggu ke depan sebelum menjanjikan tanggal.', [['m', 'Jadwal'], ['t', 600]]),
   ('Busana yang paling laku', 'Lihat mana yang paling sering disewa dan mana yang jarang keluar sebelum menambah koleksi.', [['m', 'Laporan'], ['k', 'Busana Terlaris'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Rias dan aksesori dalam satu nota', 'Daftar busana yang perlu dicuci', 'Foto koleksi dan kondisinya', 'Uang muka dan sisa pembayaran', PIN, CADANG],
  batas=SATU + '.', gratis=RENTAL),

 dict(id='kemahira', nama='Kemahira', harga=129000, jenis='Alat per tanggal dan jaminan', untuk='sewa alat kemah', utama='Sewa', ikon='mountain', cari=('sewa alat kemah Android', 'rental outdoor camping tenda dome carrier sleeping bag gunung jaminan pramuka apk'),
  judul='Aplikasi Sewa Alat Kemah Android: Stok per Tanggal | Kemahira',
  desk='Kemahira untuk sewa alat kemah: stok per tanggal, jaminan, pemeriksaan saat kembali, dan potongan sewa lama di HP Android tanpa internet. Coba di browser.',
  h1='Tenda, tas, dan kompor dihitung per tanggal, bukan dikira-kira', p='Akhir pekan panjang tidak lagi bikin pusing. Sisa tiap alat di tanggal itu sudah terlihat.',
  adegan=[
   ('Sisa alat di tanggal yang diminta', 'Milik berapa, sedang keluar berapa, dan masih bisa disewa berapa.', [['m', 'Ketersediaan'], ['t', 600]]),
   ('Alat kembali, tinggal dicek satu per satu', 'Yang kurang atau rusak dihitung gantinya, lalu jaminannya dikembalikan.', [['m', 'Sewa'], ['k', 'Dibawa'], ['t', 300], ['k', 'Rizky'], ['t', 400], ['k', 'Kembali'], ['t', 500]]),
   ('Rincian sewa dan jaminannya', 'Tujuan, lama sewa, barang, dan KTP yang dititipkan tercatat di satu halaman.', [['m', 'Sewa'], ['k', 'Dibawa'], ['t', 300], ['k', 'Rizky'], ['t', 500]]),
   ('Kalender keluar dan kembali', 'Lihat siapa yang mengambil dan siapa yang mengembalikan tiap hari.', [['m', 'Kalender'], ['t', 400], ['k', '=.kal-g .on ~ button em'], ['t', 500]])],
  juga=['Potongan harga untuk sewa lama', 'Jual gas kaleng dan perlengkapan di kasir', 'Foto alat sebelum dibawa', 'Nota dan ketentuan sewa dicetak', PIN, CADANG],
  batas=SATU + '.', gratis=RENTAL),

 dict(id='inapira', nama='Inapira', harga=149000, jenis='Kamar, check-in, dan hunian', untuk='homestay dan penginapan kecil', utama='Kamar', ikon='bed-double', cari=('homestay dan penginapan Android', 'guest house hotel kecil villa kamar check in check out tarif weekend hunian apk'),
  judul='Aplikasi Homestay dan Penginapan Android: Kamar | Inapira',
  desk='Inapira untuk homestay dan penginapan: kalender kamar, check-in, tarif akhir pekan, dan tingkat hunian di HP Android tanpa internet. Coba di browser.',
  h1='Kamar kosong, terisi, dan yang perlu dibersihkan dalam satu layar', p='Tidak ada tanggal yang terjanji dua kali, dan petugas kebersihan tahu kamar mana yang harus disiapkan.',
  adegan=[
   ('Keadaan semua kamar', 'Tersedia, terisi sampai kapan, atau masih perlu dibersihkan setelah tamu pulang.', [['m', 'Kamar'], ['t', 600]]),
   ('Kalender dua minggu ke depan', 'Ketuk tanggal yang kosong untuk mencatat tamu baru.', [['m', 'Jadwal'], ['t', 600]]),
   ('Data tamu dan pembayarannya', 'Lama menginap, jumlah tamu, tambahan kasur, dan sisa pembayaran.', [['m', 'Tamu'], ['k', 'Pak Dedi'], ['t', 500]]),
   ('Tingkat hunian', 'Berapa persen kamar terisi, dan kamar mana yang paling sering kosong.', [['m', 'Laporan'], ['k', 'Hunian Kamar'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Tarif malam Sabtu dan Minggu berbeda sendiri', 'Jam check-in dan check-out bisa diatur', 'Jual air mineral dan camilan', 'Catatan asal tamu dan jalur pemesanan', PIN, CADANG],
  batas=SATU + ', dan belum tersambung ke situs pemesanan hotel, jadi pesanan dari sana dicatat sendiri.', gratis=BOOKING),
]
