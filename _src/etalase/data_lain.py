"""Etalase, kelompok pendidikan dan lainnya. Aturan penulisan adegan: lihat data_toko.py."""
PIN = 'Akun pegawai dengan PIN, tanpa akses ke laporan'
CADANG = 'Backup dengan kata sandi, bisa disimpan ke Google Drive'
SATU = 'Satu HP untuk satu tempat. Datanya tidak tersambung antar-HP'

APP = [
 dict(id='belajira', nama='Belajira', harga=149000, jenis='Kelas, absensi, dan SPP les', untuk='bimbel dan les privat', utama='Jadwal', ikon='graduation-cap', cari=('bimbel dan les privat Android', 'bimbingan belajar kursus tempat les spp siswa absensi jadwal kelas guru tagihan orang tua apk'),
  judul='Aplikasi Bimbel dan Les Privat Android: SPP, Absen | Belajira',
  desk='Belajira untuk bimbel dan les privat: jadwal kelas, absensi, SPP bulanan atau per datang, dan tagihan ke orang tua lewat WhatsApp. Tanpa internet.',
  h1='SPP siapa yang belum, kelas apa hari ini, siapa yang tidak masuk', p='Jadwal, absensi, dan tagihan tersambung, jadi les yang dihitung per kedatangan pun tagihannya tepat.',
  adegan=[
   ('Jadwal kelas hari ini', 'Jam, ruang, guru, dan jumlah siswanya. Absennya dibuka dari sini.', [['m', 'Jadwal'], ['t', 600]]),
   ('Absen satu kelas sekali ketuk', 'Tandai semua hadir, lalu ubah yang izin, sakit, atau alpa.', [['m', 'Absensi'], ['k', 'Matematika SMA'], ['t', 300], ['k', 'Semua hadir'], ['t', 500]]),
   ('SPP yang belum dibayar', 'Yang sudah lewat tanggalnya ada di atas. Pesan untuk orang tuanya sudah tertulis.', [['m', 'SPP'], ['t', 600]]),
   ('Kartu tiap siswa', 'Kelas, kehadiran 30 hari, tagihan, dan kuitansinya dalam satu halaman.', [['m', 'Siswa'], ['t', 300], ['k', '=main .lrow'], ['t', 500]])],
  juga=['SPP bulanan atau per kedatangan', 'Satu siswa bisa ikut beberapa kelas', 'Uang pendaftaran dan kuitansinya', 'Laporan kehadiran per kelas', PIN, CADANG],
  batas=SATU + ', dan orang tua tidak punya akun sendiri.', gratis=('/alatku/kartu-spp.html', 'Kartu SPP gratis', 'Untuk mencetak kartu pembayaran SPP.')),

 dict(id='tunasira', nama='Tunasira', harga=149000, jenis='SPP, tabungan, perkembangan', untuk='PAUD, TK, dan TPA', utama='Anak', ikon='baby', cari=('PAUD dan TK Android', 'tk tpa tpq kober daycare spp tabungan siswa perkembangan anak absensi kuitansi uang pangkal apk'),
  judul='Aplikasi PAUD, TK, dan TPA Android: SPP, Tabungan | Tunasira',
  desk='Tunasira untuk PAUD, TK, dan TPA: SPP dan uang pangkal, tabungan siswa, absensi, dan catatan perkembangan anak di HP Android tanpa internet.',
  h1='Tabungan, SPP, dan perkembangan tiap anak tercatat rapi', p='Bu guru cukup mengetuk nama anaknya. Semua yang perlu disampaikan ke orang tua ada di satu halaman.',
  adegan=[
   ('Kartu tiap anak', 'Kehadiran, perkembangan, tabungan, dan tagihannya. Orang tua bisa dihubungi dari sini.', [['m', 'Anak'], ['k', 'Alesha Putri'], ['t', 500]]),
   ('Tabungan anak', 'Setoran dan pengambilan dicatat sebagai uang titipan, tidak tercampur dengan kas sekolah.', [['m', 'Tabungan'], ['t', 600]]),
   ('SPP dan tagihan kegiatan', 'SPP, uang pangkal, seragam, atau iuran tamasya. Boleh dicicil.', [['m', 'SPP & Tagihan'], ['t', 600]]),
   ('Absensi tiap kelompok', 'Hadir, izin, sakit, atau alpa. Rekapnya siap untuk laporan bulanan.', [['m', 'Absensi'], ['k', 'Semua hadir'], ['t', 600]])],
  juga=['Aspek perkembangan bisa diganti sendiri', 'Umur anak dihitung sampai bulannya', 'Kuitansi SPP dicetak atau dikirim', 'Pengeluaran dan laba rugi sekolah', PIN, CADANG],
  batas=SATU + '. Rekapnya perlu disalin sendiri ke Dapodik atau laporan dinas.', gratis=('/alatku/kartu-spp.html', 'Kartu SPP gratis', 'Untuk mencetak kartu pembayaran SPP.')),

 dict(id='bugarira', nama='Bugarira', harga=149000, jenis='Member dan check-in', untuk='gym dan sanggar senam', utama='Check-in', ikon='dumbbell', cari=('gym dan fitness Android', 'sanggar senam zumba yoga member masa aktif check in kartu barcode pelatih sesi kunjungan harian apk'),
  judul='Aplikasi Gym Android: Member, Check-in, Masa Aktif | Bugarira',
  desk='Bugarira untuk gym dan sanggar senam: masa aktif member, check-in dengan kartu, paket pelatih, dan kunjungan harian di HP Android tanpa internet.',
  h1='Masa aktif member ketahuan di pintu masuk', p='Ketik nama atau pindai kartunya. Yang masih aktif langsung masuk, yang habis bisa diperpanjang saat itu juga.',
  adegan=[
   ('Member datang, tinggal check-in', 'Terlihat siapa saja yang sudah datang hari ini dan jam berapa.', [['m', 'Check-in'], ['t', 600]]),
   ('Masa aktif yang hampir habis', 'Dikumpulkan dan diberi tanda sisa harinya, supaya bisa diingatkan sebelum putus.', [['m', 'Member'], ['k', 'Segera habis'], ['t', 600]]),
   ('Perpanjang dalam beberapa ketukan', 'Bulanan, tiga bulan, tahunan, atau sesi pelatih. Tanggal habisnya dihitung dari sisa yang ada.', [['m', 'Member'], ['k', 'Semua'], ['t', 200], ['k', 'Dewi'], ['t', 400], ['k', 'Perpanjang'], ['t', 500]]),
   ('Hari dan jam yang ramai', 'Lihat kunjungan tiap hari untuk mengatur jadwal kelas dan pelatih.', [['m', 'Laporan'], ['k', 'Kunjungan'], ['k', 'Bulan lalu'], ['t', 400]])],
  juga=['Check-in dengan memindai kartu member', 'Kunjungan harian untuk yang bukan member', 'Jual minuman dan suplemen di kasir', 'Pengingat perpanjangan lewat WhatsApp', PIN, CADANG],
  batas=SATU + ', dan tidak membuka pintu atau gerbang secara otomatis.', gratis=('/alatku/absensi-qr.html', 'Absensi QR gratis', 'Untuk mencatat kehadiran dengan kode QR.')),

 dict(id='ternakira', nama='Ternakira', harga=99000, jenis='Pakan, kematian, dan untung', untuk='peternak ayam, kambing, dan ikan', utama='Kandang', ikon='egg', cari=('peternakan Android', 'ternak ayam broiler petelur kambing sapi lele ikan pakan fcr bobot mortalitas vaksin panen kandang apk'),
  judul='Aplikasi Peternakan Android: Pakan, FCR, Untung Rugi | Ternakira',
  desk='Ternakira untuk peternak ayam, kambing, sapi, dan ikan: pakan, kematian, bobot, FCR, jadwal vaksin, dan untung rugi tiap periode. Tanpa internet.',
  h1='Periode ini untung atau rugi, ketahuan sebelum panen', p='Pakan, kematian, dan bobot dicatat harian. Biaya per kilogramnya dihitung terus sampai ternaknya dijual.',
  adegan=[
   ('Satu kandang, semua angkanya', 'Jumlah hidup, umur, bobot, FCR, dan biaya per kilogram. Tugas yang dekat juga ada di sini.', [['m', 'Kandang'], ['k', 'Kandang 1'], ['t', 500]]),
   ('Jadwal vaksin menurut umur', 'Vaksin dan tugas kandang dihitung dari tanggal masuk. Jadwalnya bisa kamu sesuaikan.', [['m', 'Vaksin & Tugas'], ['t', 600]]),
   ('Semua ternak dalam satu layar', 'Ayam, kambing, dan lele punya catatannya masing-masing.', [['m', 'Kandang'], ['t', 600]]),
   ('Untung rugi tiap periode', 'Bibit, pakan, obat, dan upah dibanding hasil panennya.', [['m', 'Kandang'], ['k', 'Selesai'], ['t', 300], ['k', 'angkatan 6'], ['t', 500]])],
  juga=['Panen bertahap dan penjualan per kilogram', 'Biaya dipisah menurut jenisnya', 'Catatan bobot, pakan, dan kematian tiap hari', 'Laporan jadi PDF atau Excel', 'Akun pekerja kandang dengan PIN', CADANG],
  batas='Jadwal vaksin bawaannya hanya contoh. Ikuti anjuran dokter hewan atau petugas peternakan. Datanya ada di satu HP.', gratis=('/alatku/catatan-ternak-ayam.html', 'Catatan ternak ayam gratis', 'Lebih sederhana, dan gratis selamanya.')),
]
