/* Naskah komik asli Ruang Baca. t = tokoh [nama, x, y, skala, ekspresi, pose, tambahan]; b = balon [nomor tokoh | null, teks, jenis]; d = benda [nama, x, y, skala, tambahan]; f = efek suara [teks, x, y, ukuran, warna, putar] */
const T = l => (l || []).map(a => Object.assign({ n: a[0], x: a[1], y: a[2], s: a[3], eks: a[4], pose: a[5] }, a[6]));
const B_ = l => (l || []).map(a => Object.assign({ o: a[0] == null ? undefined : a[0], t: a[1], j: a[2] || (a[0] == null ? 'narasi' : 'bicara') }, a[3]));
const D = l => (l || []).map(a => Object.assign({ n: a[0], x: a[1], y: a[2], s: a[3] }, a[4]));
const F = l => (l || []).map(a => ({ t: a[0], x: a[1], y: a[2], uk: a[3], w: a[4], putar: a[5] }));
const P = (latar, o) => Object.assign({ latar }, o, { t: T(o.t), b: B_(o.b), d: D(o.d), f: F(o.f) });
const KI = { hadap: 'kiri' };

const OYEN = [
  ['Ikan Goreng', [
    P('dapur', { t: [['ibu', .7, .97, .7, 'senang', 'tunjuk', KI], ['kucing', .24, .95, .62, 'biasa', 'duduk']], d: [['ikangoreng', .45, .6, .8]], b: [[0, 'Ikannya jangan disentuh ya, Oyen.']] }),
    P('titik', { warna: '#ffd98a', t: [['kucing', .5, 1.12, 1.35, 'licik', 'duduk']], b: [[0, 'Disentuh? Tentu tidak.', 'pikir']] }),
    P('laju', { t: [['kucing', .4, .8, .95, 'semangat', 'lompat']], d: [['ikangoreng', .84, .62, .95]], f: [['HAP!', .7, .3, 84, '#ff5a3c', -10]] }),
    P('dapur', { t: [['ibu', .3, .97, .7, 'marah', 'pinggang'], ['kucing', .74, .94, .72, 'bangga', 'rebah', KI]], d: [['piring', .5, .6, .01]], b: [[0, 'OYEEEN!', 'teriak'], [1, 'Kan tidak kusentuh. Langsung kugigit.']] })]],
  ['Kasur Baru', [
    P('ruangtamu', { t: [['naya', .3, .96, .72, 'tawa', 'tunjuk'], ['kucing', .78, .94, .58, 'biasa', 'duduk', KI]], d: [['kasur', .53, .9, 1]], b: [[0, 'Oyen, ini kasur barumu. Empuk, lho!']] }),
    P('titik', { warna: '#cfe3ff', t: [['kucing', .5, 1.12, 1.35, 'pikir', 'duduk']], b: [[0, 'Hmm...', 'pikir']] }),
    P('ruangtamu', { t: [['naya', .24, .96, .72, 'semangat', 'angkat'], ['kucing', .74, .92, .66, 'biasa', 'jalan', KI]], d: [['kasur', .47, .92, .9]], b: [[0, 'Ayo, dicoba! Ayo!']] }),
    P('ruangtamu', { t: [['kucing', .66, .84, .74, 'bangga', 'duduk'], ['naya', .22, .97, .72, 'kesal', 'pinggang']], d: [['kardus', .66, .84, 1.5, { depan: 1 }]], b: [[1, 'Itu kan bungkusnya...'], [0, 'Kardus ini nyaman sekali.']] })]],
  ['Jam Tiga Pagi', [
    P('kamarmalam', { t: [['naya', .62, 1.18, .95, 'tidur']], b: [[null, 'Pukul 03.00']], f: [['zzz', .82, .4, 50, '#dfe6ff', -12]] }),
    P('laju', { warna: '#8f9be0', t: [['kucing', .5, .84, 1.05, 'semangat', 'lompat']], f: [['GUBRAK!', .5, .24, 80, '#ff5a3c', -6], ['BRUK!', .78, .95, 52, '#ffcb45', 8]] }),
    P('ledak', { warna: '#9aa6ee', t: [['naya', .5, 1.2, 1.12, 'kaget', 'pipi']], b: [[0, 'Ada maling?!', 'teriak']] }),
    P('kamarmalam', { t: [['naya', .26, 1.02, .76, 'kesal', 'lipat'], ['kucing', .74, .93, .68, 'biasa', 'duduk', KI]], b: [[1, 'Bukan. Cuma olahraga malam.']] })]],
  ['Waktunya Mandi', [
    P('halaman', { t: [['bimo', .3, .97, .74, 'senang', 'sapa'], ['kucing', .78, .94, .6, 'kaget', 'duduk', KI]], d: [['ember', .52, .9, 1]], b: [[0, 'Oyen, saatnya mandi!']] }),
    P('laju', { warna: '#c9ecc0', t: [['kucing', .55, .82, 1, 'takut', 'lompat']], f: [['WUSSS', .32, .34, 78, '#5fb7ee', -8]] }),
    P('ruangtamu', { t: [['kucing', .76, .95, .66, 'takut', 'duduk', KI], ['bimo', .3, .97, .74, 'bingung', 'pikir']], d: [['pot', .75, .89, 1.25, { depan: 1 }]], b: [[1, 'Oyen? Kamu di mana?'], [0, 'Tidak ada Oyen di sini.', 'bisik']] }),
    P('halaman', { t: [['bimo', .3, .97, .74, 'pusing', 'jatuh'], ['kucing', .76, .94, .72, 'bangga', 'duduk', KI]], d: [['ember', .3, .47, 1.15, { putar: 180, depan: 1 }]], f: [['BYUR!', .24, .26, 58, '#5fb7ee', -8]], b: [[1, 'Yang mandi akhirnya siapa?']] })]],
  ['Penjaga Rumah', [
    P('kampung', { t: [['ayah', .3, .97, .7, 'senang', 'tunjuk'], ['kucing', .74, .94, .64, 'bangga', 'duduk', KI]], b: [[0, 'Oyen, tolong jaga rumah, ya!'], [1, 'Serahkan padaku.']] }),
    P('halaman', { t: [['burung', .28, .62, .8, 'senang'], ['kucing', .7, .95, .74, 'licik', 'rebah', KI]], b: [[0, 'Permisi, numpang lewat.'], [1, 'Lewat boleh. Lama, jangan.']] }),
    P('ledak', { warna: '#ffb08a', t: [['ayam', .5, .98, 1.7, 'marah']], b: [[0, 'SIAPA DI SITU?', 'teriak']] }),
    P('kampung', { t: [['kucing', .2, .96, .62, 'takut', 'duduk'], ['ayah', .56, .97, .7, 'bingung', '', KI], ['ayam', .86, .95, .74, 'marah', '', KI]], b: [[1, 'Rumahnya aman, Oyen?', 'bicara', { x: .7, y: .1 }], [0, 'Rumahnya aman. Aku yang tidak.', 'bicara', { x: .24, y: .32, maks: 150 }]] })]],
  ['Teman Mengetik', [
    P('kamar', { t: [['naya', .36, .98, .78, 'semangat', 'angkat']], d: [['laptop', .74, .82, 1.1]], b: [[0, 'Tugasku harus selesai malam ini!']] }),
    P('titik', { warna: '#cfe3ff', t: [['kucing', .5, .74, 1.05, 'bangga', 'rebah']], d: [['laptop', .5, .86, 2]], b: [[0, 'Hangat...', 'pikir']] }),
    P('kamar', { t: [['naya', .24, .98, .76, 'marah', 'tunjuk'], ['kucing', .74, .8, .66, 'kesal', 'rebah', KI]], d: [['laptop', .72, .88, 1.15]], b: [[0, 'Geser sedikit, dong!'], [1, 'Tidak.']] }),
    P('kelas', { t: [['guru', .3, .98, .7, 'bingung', 'sodor'], ['naya', .76, .97, .7, 'malu', 'salam', KI]], b: [[0, 'Kenapa tugasmu isinya "kkkkkkk"?'], [1, 'Itu tulisan kucing saya, Bu.']] })]],
  ['Diet', [
    P('dapur', { t: [['ibu', .3, .97, .7, 'biasa', 'hp'], ['kucing', .76, .94, .66, 'kaget', 'duduk', KI]], b: [[0, 'Kata dokter, Oyen harus diet.']] }),
    P('dapur', { t: [['ibu', .26, .97, .7, 'senang', 'tunjuk'], ['kucing', .78, .94, .66, 'sedih', 'duduk', KI]], d: [['mangkuk', .54, .92, .75]], b: [[0, 'Mulai sekarang porsinya segini.'], [1, 'Itu contohnya, kan?']] }),
    P('warung', { t: [['pedagang', .28, .97, .7, 'senang', 'sodor', { pegang: 'ikan' }], ['kucing', .76, .94, .64, 'nangis', 'duduk', KI]], b: [[1, 'Meong...'], [0, 'Aduh, kasihan. Ini buatmu.']] }),
    P('ruangtamu', { t: [['ibu', .28, .97, .7, 'pikir', 'pikir'], ['kucing', .72, .97, 1.02, 'licik', 'duduk', KI]], b: [[0, 'Aneh. Diet kok makin bulat?']] })]],
  ['Teman Baru', [
    P('jalan', { t: [['kucing', .5, .92, .5, 'nangis', 'duduk', { warna: '#a7aebd' }]], d: [['hujan', .5, .5, 1, { depan: 1 }]], b: [[null, 'Sore itu hujan deras.']] }),
    P('jalan', { t: [['kucing', .26, .93, .72, 'sedih', 'duduk'], ['kucing', .76, .92, .48, 'sedih', 'duduk', { hadap: 'kiri', warna: '#a7aebd' }]], d: [['hujan', .5, .5, 1, { depan: 1 }]], b: [[0, 'Kamu sendirian?']] }),
    P('jalan', { t: [['kucing', .36, .93, .74, 'senang', 'sodor', { pegang: 'payung' }], ['kucing', .7, .93, .48, 'senang', 'duduk', { hadap: 'kiri', warna: '#a7aebd' }]], d: [['hujan', .5, .5, 1]], b: [[0, 'Ayo, ikut aku.']] }),
    P('ruangtamu', { t: [['naya', .2, .97, .72, 'kaget', 'tunjuk'], ['kucing', .58, .8, .62, 'bangga', 'duduk'], ['kucing', .78, .76, .5, 'senang', 'duduk', { hadap: 'kiri', warna: '#a7aebd' }]], d: [['kardus', .68, .86, 1.75, { depan: 1 }]], b: [[0, 'Oyen, ini siapa?'], [1, 'Teman. Kardusnya cukup untuk dua.']] })]],
  ['Foto Keluarga', [
    P('halaman', { lebar: 0, t: [['ayah', .22, .97, .64, 'senang'], ['ibu', .5, .97, .64, 'senang'], ['bimo', .76, .97, .62, 'tawa', 'sapa']], b: [[1, 'Semua lihat kamera! Satu, dua...']] }),
    P('ledak', { warna: '#fff1b0', f: [['CEKREK!', .5, .56, 96, '#ff5a3c', -8]], ket: 'Bunyi kamera: cekrek!' }),
    P('polos', { warna: '#2a2740', t: [['kucing', .5, 1.42, 2, 'kaget', 'duduk', { bayang: false }]], b: [[null, 'Hasil fotonya']] }),
    P('ruangtamu', { t: [['naya', .26, .97, .74, 'kesal', 'hp'], ['kucing', .74, .94, .72, 'bangga', 'duduk', KI]], b: [[0, 'Sepuluh foto, semuanya muka Oyen!'], [1, 'Kameranya tahu siapa yang tampan.']] })]],
  ['Paket Datang', [
    P('halaman', { t: [['abang', .3, .97, .72, 'senang', 'pegang', { pegang: 'kardus' }], ['naya', .76, .97, .7, 'semangat', 'angkat', KI]], b: [[0, 'Paket!'], [1, 'Buku baruku!']] }),
    P('kamar', { t: [['kucing', .62, .84, .74, 'biasa', 'duduk'], ['naya', .2, .97, .72, 'kaget', 'pipi']], d: [['kardus', .62, .85, 1.55, { depan: 1 }]], b: [[1, 'Lho, kok isinya kucing?']] }),
    P('titik', { warna: '#ffd98a', t: [['kucing', .5, .74, 1.05, 'licik', 'rebah']], d: [['buku', .5, .84, 2.3]], b: [[0, 'Buku? Oh, bantal ini, ya?']] }),
    P('kamar', { t: [['naya', .4, .93, .82, 'senang', 'duduk', { pegang: 'buku' }], ['kucing', .8, .93, .66, 'tidur', 'tidur']], b: [[null, 'Akhirnya bukunya dibaca berdua.']] })]],
  ['Pelajaran Berhitung', [
    P('halaman', { t: [['bimo', .26, .97, .72, 'senang', 'tunjuk'], ['kucing', .8, .94, .62, 'biasa', 'duduk', KI]], d: [['ikan', .47, .8, .5], ['ikan', .47, .9, .5], ['ikan', .6, .8, .5], ['ikan', .6, .9, .5]], b: [[0, 'Dua ikan ditambah dua ikan jadi berapa, Oyen?']] }),
    P('titik', { warna: '#cfe3ff', t: [['kucing', .5, 1.12, 1.35, 'pikir', 'duduk']], b: [[0, 'Pertanyaan yang lezat.', 'pikir']] }),
    P('ledak', { t: [['kucing', .5, 1.02, 1.2, 'bangga', 'duduk']], f: [['NYAM!', .28, .3, 74, '#ff5a3c', -12], ['NYAM!', .74, .22, 60, '#ff8a3c', 9]] }),
    P('halaman', { t: [['bimo', .26, .97, .72, 'kaget', 'angkat'], ['kucing', .76, .94, .7, 'licik', 'duduk', KI]], b: [[1, 'Nol.'], [0, 'IKANNYA!', 'teriak', { x: .3, y: .3 }]] })]],
  ['Ikan Terbaik', [
    P('halaman', { t: [['bimo', .5, .92, .86, 'sedih', 'duduk']], b: [[0, 'Aku kalah lomba...']] }),
    P('halaman', { t: [['bimo', .34, .92, .8, 'sedih', 'duduk'], ['kucing', .8, .93, .64, 'biasa', 'jalan', KI]], b: [[1, '...']] }),
    P('titik', { warna: '#ffd98a', t: [['kucing', .4, 1.1, 1.2, 'malu', 'sodor', { pegang: 'ikan' }]], b: [[0, 'Ini. Ikan terbaikku.']] }),
    P('halaman', { t: [['bimo', .32, .92, .82, 'tawa', 'duduk'], ['kucing', .74, .93, .7, 'malu', 'duduk', KI]], b: [[0, 'Hehe. Terima kasih, Oyen.'], [1, 'Jangan bilang siapa-siapa.', 'bisik']] })]]
];

const BIMO = [
  ['Botol yang Pulang', 'Lingkungan', [
    P('tepisungai', { t: [['bimo', .28, .93, .74, 'senang', 'sodor']], d: [['botol', .72, .5, .8, { putar: 40 }]], b: [[0, 'Hop! Hilang, deh.']], f: [['PLUNG', .74, .7, 52, '#5fb7ee', 8]] }),
    P('tepisungai', { t: [['naya', .3, .93, .74, 'kesal', 'pinggang'], ['bimo', .74, .93, .74, 'bingung', 'berdiri', KI]], b: [[0, 'Botolnya tidak hilang, Bim. Cuma pindah.']] }),
    P('sungai', { t: [['bimo', .3, .99, .74, 'kaget', 'pipi']], d: [['botol', .56, .74, .8, { putar: 70 }], ['sampah', .76, .68, 1], ['botol', .88, .84, .8, { putar: 100 }], ['sampah', .6, .9, .9]], b: [[null, 'Seminggu kemudian, saat sungai meluap'], [0, 'Lho, itu botolku!']] }),
    P('halaman', { t: [['bimo', .24, .96, .74, 'senang', 'sodor', { pegang: 'botol' }], ['naya', .82, .96, .72, 'tawa', 'berdiri', KI]], d: [['tongsampah', .54, .84, 1.05]], b: [[0, 'Mulai sekarang rumahmu di sini.']] })]],
  ['Kacamata Baru', 'Persahabatan dan anti perundungan', [
    P('sekolah', { t: [['raka', .26, .96, .74, 'sedih', 'berdiri'], ['anaksd', .76, .96, .74, 'tawa', 'tunjuk', KI]], b: [[1, 'Haha, si mata empat!']] }),
    P('sekolah', { t: [['bimo', .3, .96, .76, 'marah', 'pinggang'], ['anaksd', .76, .96, .74, 'kaget', 'berdiri', KI]], b: [[0, 'Hei, itu tidak lucu.']] }),
    P('sekolah', { t: [['bimo', .28, .96, .74, 'senang', 'tunjuk'], ['raka', .76, .96, .74, 'malu', 'berdiri', KI]], b: [[0, 'Kacamatamu keren, Raka. Kamu mirip ilmuwan!']] }),
    P('lapangan', { t: [['anaksd', .24, .96, .72, 'malu', 'salam'], ['raka', .54, .96, .72, 'senang', 'berdiri', KI], ['bimo', .82, .96, .72, 'tawa', 'angkat', KI]], b: [[0, 'Maaf ya, Raka. Main bareng, yuk?'], [1, 'Yuk!']] })]],
  ['Lampu Siang Hari', 'Hemat energi', [
    P('kamar', { t: [['bimo', .7, .96, .74, 'senang', 'hp', KI], ['ibu', .28, .97, .7, 'kaget', 'pipi']], d: [['lampu', .84, .16, 1]], b: [[1, 'Siang-siang kok lampunya menyala?']] }),
    P('kamar', { t: [['bimo', .7, .96, .74, 'biasa', 'pikir', KI], ['ibu', .28, .97, .7, 'pikir', 'pikir']], d: [['lampu', .42, .16, 1]], b: [[0, 'Supaya terang, Bu.']] }),
    P('ledak', { warna: '#ffe27a', t: [['ibu', .5, 1.02, .8, 'semangat', 'angkat']], f: [['SRET!', .24, .4, 64, '#ff8a3c', -10]], b: [[0, 'Matahari itu gratis, Nak!']] }),
    P('halaman', { t: [['bimo', .3, .96, .74, 'tawa', 'angkat'], ['naya', .74, .96, .74, 'senang', 'tunjukatas', KI]], b: [[0, 'Lebih terang!'], [1, 'Token listriknya juga awet.']] })]],
  ['Penjelajah', 'Gemar membaca', [
    P('kelas', { t: [['naya', .28, .97, .74, 'bangga', 'tunjukatas'], ['bimo', .76, .97, .74, 'kaget', 'pipi', KI]], b: [[0, 'Liburan kemarin aku ke laut dan ke bulan.'], [1, 'Kapan?']] }),
    P('pantai', { t: [['naya', .5, .93, .86, 'semangat', 'lompat']], b: [[null, 'Hari Senin']] }),
    P('malam', { t: [['naya', .46, .8, .8, 'tawa', 'angkat', { bayang: false, putar: -12 }]], b: [[null, 'Hari Selasa']] }),
    P('perpustakaan', { t: [['naya', .28, .97, .74, 'senang', 'pegang', { pegang: 'buku' }], ['bimo', .76, .97, .74, 'semangat', 'angkat', KI]], b: [[0, 'Kendaraannya ini.'], [1, 'Aku ikut!']] })]],
  ['Celengan Bimo', 'Menabung', [
    P('warung', { t: [['bimo', .26, .97, .74, 'semangat', 'tunjuk'], ['ayah', .72, .97, .72, 'senang', 'pinggang', KI]], b: [[0, 'Aku mau mainan itu!'], [1, 'Tabung dulu uang jajanmu, ya.']] }),
    P('kamar', { t: [['bimo', .28, .97, .74, 'biasa', 'sodor', { pegang: 'koin' }]], d: [['celengan', .66, .86, 1]], b: [[null, 'Hari ke-1']], f: [['TEK', .76, .56, 46, '#ffcb45', 8]] }),
    P('kamar', { t: [['bimo', .26, .97, .74, 'semangat', 'angkat']], d: [['celengan', .68, .84, 1.7], ['koin', .56, .5, .8], ['koin', .74, .44, .8], ['koin', .86, .56, .8]], b: [[null, 'Hari ke-60']] }),
    P('warung', { t: [['bimo', .26, .97, .74, 'pikir', 'pikir'], ['ayah', .72, .97, .72, 'bangga', 'lipat', KI]], b: [[0, 'Kok mainannya jadi biasa saja? Kutabung lagi untuk sepeda.']] })]],
  ['Kerja Bakti', 'Gotong royong', [
    P('kampung', { t: [['kakek', .3, .97, .7, 'senang', 'tunjukatas'], ['bimo', .74, .97, .7, 'biasa', 'berdiri', KI]], b: [[0, 'Selokan kita mampet. Ayo kerja bakti!']] }),
    P('kampung', { t: [['bimo', .4, .97, .82, 'sedih', 'sodor', { pegang: 'sapu' }]], b: [[0, 'Kalau sendirian, seminggu baru selesai.', 'pikir']] }),
    P('kampung', { t: [['naya', .17, .97, .62, 'semangat', 'jalan', { pegang: 'sapu' }], ['ayah', .4, .97, .6, 'senang', 'jalan', { pegang: 'sapu' }], ['bimo', .63, .97, .62, 'tawa', 'jalan', { pegang: 'sampah' }], ['abang', .85, .97, .6, 'semangat', 'pegang', { pegang: 'kardus' }]], f: [['SRET! SRET!', .5, .2, 62, '#ffcb45', -4]] }),
    P('kampung', { t: [['kakek', .28, .98, .62, 'bangga', 'pegang', { pegang: 'nasibungkus' }], ['bimo', .74, .98, .64, 'semangat', 'angkat', KI]], b: [[null, 'Satu jam kemudian'], [0, 'Selesai! Mari makan bersama.'], [1, 'Ini bagian kesukaanku!']] })]],
  ['Pot yang Pecah', 'Kejujuran', [
    P('ruangtengah', { t: [['bimo', .28, .96, .74, 'kaget', 'pipi']], d: [['bola', .6, .86, 1], ['pecahan', .82, .84, 1.1]], f: [['PRANG!', .62, .3, 80, '#ff5a3c', -8]] }),
    P('ruangtengah', { t: [['ibu', .28, .97, .7, 'kesal', 'pinggang'], ['bimo', .74, .96, .72, 'takut', 'salam', KI]], d: [['pecahan', .52, .9, .8]], b: [[0, 'Siapa yang memecahkan pot Ibu?']] }),
    P('titik', { warna: '#cfe3ff', t: [['bimo', .3, 1.08, .95, 'licik', 'pikir'], ['kucing', .8, .98, .7, 'kesal', 'duduk', KI]], b: [[0, 'Bilang saja Oyen...', 'pikir']] }),
    P('ruangtengah', { t: [['bimo', .24, .96, .72, 'sedih', 'salam'], ['ibu', .74, .97, .7, 'senang', 'sodor', KI]], d: [['pot', .5, .88, .9]], b: [[0, 'Aku, Bu. Maaf.'], [1, 'Terima kasih sudah jujur. Ayo kita tanam lagi.']] })]],
  ['Tamu Tak Terlihat', 'Kesehatan', [
    P('dapur', { t: [['bimo', .28, .97, .74, 'semangat', 'angkat'], ['ibu', .74, .97, .7, 'biasa', 'tunjuk', KI]], b: [[0, 'Makan! Makan!'], [1, 'Sudah cuci tangan?']] }),
    P('titik', { t: [['bimo', .5, 1.14, 1.12, 'licik', 'sapa']], b: [[0, 'Tanganku bersih, kok.']] }),
    P('polos', { warna: '#f7c9a4', d: [['kuman', .28, .66, 1.6], ['kuman', .68, .58, 2], ['kuman', .46, .86, 1.2], ['kuman', .87, .88, 1.1]], b: [[null, 'Di telapak tangan Bimo'], [null, 'Hore, kita ikut makan!', 'bicara', { x: .42, y: .32 }]] }),
    P('dapur', { t: [['bimo', .28, .97, .76, 'tawa', 'sodor']], d: [['keran', .62, .6, 1.2], ['kuman', .8, .84, .7, { putar: 40 }], ['kuman', .9, .7, .5, { putar: -30 }]], f: [['SROOOT', .74, .34, 52, '#5fb7ee', 6]], b: [[0, 'Selamat tinggal, kuman!']] })]],
  ['Lima Menit Lagi', 'Bijak memakai HP', [
    P('kamar', { t: [['bimo', .4, .97, .8, 'senang', 'hp']], b: [[null, 'Pukul 19.00'], [0, 'Main sebentar. Lima menit saja.']] }),
    P('kamarmalam', { t: [['bimo', .4, .97, .8, 'ngantuk', 'hp']], b: [[null, 'Pukul 23.00'], [0, 'Lima menit lagi...']] }),
    P('kelas', { t: [['guru', .28, .98, .7, 'senang', 'tunjuk'], ['bimo', .76, .97, .72, 'tidur', 'pipi', KI]], b: [[0, 'Bimo, lima kali lima berapa?'], [1, 'Lima menit lagi, Bu...']] }),
    P('kamar', { t: [['bimo', .34, .97, .78, 'bangga', 'pinggang']], d: [['jam', .7, .66, 1.3], ['hp', .86, .84, 1]], b: [[0, 'Mulai malam ini, HP tidur pukul delapan. Aku juga.']] })]],
  ['Tiga Kata Ajaib', 'Sopan santun', [
    P('kelas', { t: [['guru', .28, .98, .7, 'senang', 'tunjukatas'], ['bimo', .76, .97, .72, 'semangat', 'angkat', KI]], b: [[0, 'Siapa tahu tiga kata ajaib?'], [1, 'Abrakadabra!', 'teriak']] }),
    P('titik', { warna: '#cdebd8', t: [['guru', .5, 1.2, .98, 'bangga', 'tunjukatas']], b: [[0, 'Tolong, maaf, dan terima kasih.']] }),
    P('lapangan', { t: [['bimo', .26, .96, .74, 'senang', 'sapa'], ['raka', .74, .96, .74, 'senang', 'sodor', { hadap: 'kiri', pegang: 'bola' }]], b: [[0, 'Raka, tolong bolanya! Terima kasih!']] }),
    P('lapangan', { t: [['raka', .3, .96, .76, 'kaget', 'pikir'], ['bimo', .76, .96, .74, 'bangga', 'pinggang', KI]], b: [[0, 'Ajaib. Aku jadi ingin membantu lagi.']] })]]
];

const KANCIL = [
  P('hutan', { lebar: 1, t: [['kancil', .3, .94, .86, 'sedih', 'jalan']], b: [[null, 'Siang itu perut Kancil berbunyi keras sekali.'], [0, 'Rambutan di seberang sungai pasti sudah matang.', 'pikir', { x: .62, y: .34 }]], f: [['KRUYUK', .16, .5, 44, '#ffcb45', -8]],
    hp: P('hutan', { t: [['kancil', .34, .97, .6, 'sedih', 'jalan']], b: [[null, 'Siang itu perut Kancil berbunyi keras sekali.'], [0, 'Rambutan di seberang sungai pasti sudah matang.', 'pikir']], f: [['KRUYUK', .74, .8, 44, '#ffcb45', -8]] }) }),
  P('tepisungai', { t: [['kancil', .34, .95, .86, 'bingung', 'pikir']], b: [[0, 'Tapi sungainya lebar sekali.']] }),
  P('sungai', { t: [['buayaair', .42, .84, .92, 'licik']], b: [[0, 'Selamat siang, makan siang!']] }),
  P('ledak', { warna: '#ffcf45', t: [['kancil', .5, 1.16, 1.25, 'kaget', 'pipi']], f: [['!!', .82, .34, 110, '#ff5a3c', 10]] }),
  P('titik', { warna: '#cdebd8', t: [['kancil', .5, 1.22, 1.25, 'licik', 'pikir']], b: [[0, 'Tenang. Kakiku pendek, tapi akalku panjang.', 'pikir']] }),
  P('tepisungai', { t: [['kancil', .22, .94, .74, 'semangat', 'tunjukatas'], ['buayaair', .78, .68, .58, 'kaget', '', KI]], b: [[0, 'Kabar gembira! Raja mau membagi daging untuk semua buaya.']] }),
  P('tepisungai', { t: [['kancil', .22, .94, .74, 'senang', 'sodor'], ['buayaair', .78, .68, .58, 'tawa', '', KI]], b: [[0, 'Tapi kalian harus kuhitung dulu.'], [1, 'Kawan-kawan, keluar!']] }),
  P('sungai', { lebar: 1, t: [['buayaair', .17, .82, .72, 'senang'], ['buayaair', .48, .82, .72, 'tawa'], ['buayaair', .79, .82, .72, 'senang']], b: [[null, 'Buaya-buaya berbaris dari tepi sampai ke seberang.'], [1, 'Sudah rapi, Cil!']],
    hp: P('sungai', { t: [['buayaair', .44, .66, .5, 'senang'], ['buayaair', .62, .8, .58, 'tawa'], ['buayaair', .42, .95, .66, 'senang']], b: [[null, 'Buaya-buaya berbaris dari tepi sampai ke seberang.'], [1, 'Sudah rapi, Cil!', 'bicara', { x: .72, y: .36 }]] }) }),
  P('sungai', { t: [['buayaair', .56, .92, .9, 'senang'], ['kancil', .4, .82, .7, 'tawa', 'lompat', { bayang: false }]], b: [[1, 'Satu!']], f: [['TUK!', .8, .5, 60, '#ffcb45', 10]] }),
  P('sungai', { t: [['buayaair', .54, .92, .9, 'biasa'], ['kancil', .46, .82, .7, 'semangat', 'lari', { bayang: false }]], b: [[1, 'Dua!']], f: [['TUK!', .82, .46, 66, '#ffcb45', -8]] }),
  P('laju', { t: [['kancil', .5, .92, 1.02, 'tawa', 'lompat', { bayang: false }]], b: [[0, 'Tiga!', 'teriak']], f: [['HUP!', .8, .86, 72, '#ff8a3c', 8]] }),
  P('tepisungai', { t: [['kancil', .26, .92, .74, 'bangga', 'pinggang'], ['buayaair', .79, .68, .56, 'bingung', '', KI]], b: [[1, 'Jadi, mana dagingnya?']] }),
  P('tepisungai', { t: [['kancil', .4, .94, .92, 'malu', 'salam']], b: [[0, 'Maaf, aku cuma ingin menyeberang. Terima kasih jembatannya!']] }),
  P('ledak', { warna: '#ff9d7a', t: [['buaya', .42, 1.12, 1.2, 'marah', 'angkat']], b: [[0, 'KANCIIIL!', 'teriak']] }),
  P('hutan', { lebar: 1, t: [['kancil', .32, .95, .86, 'pikir', 'pikir']], d: [['rambutan', .56, .86, 1.5], ['rambutan', .68, .9, 1.2]], b: [[null, 'Kancil makan sampai kenyang. Lalu ia teringat wajah para buaya.'], [0, 'Cerdik itu bagus, tapi menipu tidak. Besok kubawakan mereka rambutan.', 'pikir', { x: .68, y: .42 }]],
    hp: P('hutan', { t: [['kancil', .3, .98, .5, 'pikir', 'pikir']], d: [['rambutan', .64, .86, 1.1], ['rambutan', .84, .9, .9]], b: [[null, 'Kancil makan sampai kenyang. Lalu ia teringat wajah para buaya.'], [0, 'Cerdik itu bagus, tapi menipu tidak. Besok kubawakan mereka rambutan.', 'pikir']] }) })
];

const LOMBA = [
  P('hutan', { lebar: 1, t: [['kelinci', .26, .95, .76, 'tawa', 'tunjuk'], ['kura', .7, .95, .82, 'biasa', 'jalan', KI]], b: [[0, 'Pelan sekali jalanmu, Kura!'], [1, 'Kalau begitu, ayo kita berlomba.']],
    hp: P('hutan', { t: [['kelinci', .26, .96, .62, 'tawa', 'tunjuk'], ['kura', .74, .96, .72, 'biasa', 'jalan', KI]], b: [[0, 'Pelan sekali jalanmu, Kura!'], [1, 'Kalau begitu, ayo kita berlomba.']] }) }),
  P('ledak', { warna: '#ffd36b', t: [['kelinci', .5, 1.2, 1.08, 'tawa', 'pipi']], b: [[0, 'Kamu? Balapan? HAHAHA!', 'teriak']] }),
  P('hutan', { t: [['burung', .22, .6, .8, 'semangat'], ['kelinci', .74, .95, .72, 'semangat', 'lari']], b: [[0, 'Siap... mulai!']], f: [['WUSSS', .42, .84, 58, '#5fb7ee', -6]] }),
  P('hutan', { t: [['kura', .42, .95, .92, 'semangat', 'jalan']], b: [[0, 'Satu langkah. Lalu satu langkah lagi.']] }),
  P('hutan', { t: [['kelinci', .44, .95, .8, 'ngantuk', 'duduk']], b: [[0, 'Kura masih jauh. Tidur sebentar, ah.']] }),
  P('hutan', { t: [['kelinci', .26, .95, .74, 'tidur', 'duduk'], ['kura', .72, .95, .76, 'senang', 'jalan']], b: [[1, 'Permisi...', 'bisik']], f: [['zzz', .3, .3, 50, '#dfe6ff', -12]] }),
  P('hutan', { t: [['siput', .24, .95, .8, 'kaget'], ['kura', .7, .95, .8, 'malu', 'jalan']], b: [[0, 'Wah, larimu kencang sekali!'], [1, 'Baru kali ini ada yang bilang begitu.']] }),
  P('ledak', { warna: '#ff9d7a', t: [['kelinci', .5, 1.24, 1.08, 'kaget', 'pipi']], b: [[0, 'HAH? SUDAH SORE?!', 'teriak']] }),
  P('lapangan', { lebar: 1, t: [['monyet', .1, .95, .68, 'tawa', 'angkat'], ['gajah', .28, .95, .76, 'senang', 'angkat'], ['kura', .53, .95, .86, 'semangat', 'angkat'], ['harimau', .75, .95, .68, 'tawa', 'angkat', KI], ['ayam', .92, .95, .74, 'senang', '', KI]], f: [['HOREEE!', .5, .24, 100, '#ffcb45', -4]], b: [[2, 'Sampai!', 'bicara', { x: .7, y: .29 }]],
    hp: P('lapangan', { t: [['monyet', .14, .82, .46, 'tawa', 'angkat'], ['gajah', .84, .82, .5, 'senang', 'angkat', KI], ['harimau', .16, .98, .5, 'tawa', 'angkat'], ['ayam', .86, .97, .6, 'senang', '', KI], ['kura', .5, .97, .84, 'semangat', 'angkat']], f: [['HOREEE!', .5, .2, 76, '#ffcb45', -4]], b: [[4, 'Sampai!', 'bicara', { x: .76, y: .34 }]] }) }),
  P('lapangan', { t: [['kelinci', .28, .95, .72, 'malu', 'salam'], ['kura', .74, .95, .8, 'ngantuk', 'berdiri', KI]], b: [[0, 'Kamu hebat, Kura. Besok tanding lagi?'], [1, 'Boleh. Sekarang giliranku tidur.']] })
];

const APK = [
  P('ruangtamu', { t: [['ayah', .4, .97, .74, 'senang', 'hp']], b: [[0, 'Wah, ada undangan nikah masuk lewat chat.']] }),
  P('polos', { warna: '#cfe3ff', d: [['amplop', .5, .5, 2.6]], b: [[null, 'Nama berkasnya: "Undangan Digital.apk"']], f: [['.APK?', .74, .86, 60, '#ff5a3c', -8]] }),
  P('peta', { t: [['penipu', .56, 1.12, .82, 'licik', 'pegang', { pegang: 'laptop' }]], b: [[null, 'Di tempat lain'], [0, 'Ayo, buka... lalu pasang...', 'bisik']] }),
  P('ruangtamu', { t: [['ayah', .26, .97, .72, 'pikir', 'hp'], ['naya', .76, .97, .72, 'teriak', 'lari', KI]], b: [[0, 'Dari siapa, ya? Buka saja, deh.'], [1, 'TUNGGU, YAH!', 'teriak']] }),
  P('titik', { warna: '#ffd98a', t: [['naya', .5, 1.12, 1.05, 'semangat', 'tunjukatas']], b: [[0, 'Undangan itu gambar atau tautan. Kalau berakhiran .apk, itu aplikasi!']] }),
  P('ruangtamu', { t: [['ayah', .3, .97, .72, 'bingung', 'pikir'], ['naya', .76, .97, .72, 'biasa', 'pinggang', KI]], b: [[0, 'Memangnya kenapa kalau aplikasi?']] }),
  P('peta', { t: [['penipu', .5, 1.14, .86, 'licik', 'hp']], d: [['amplop', .16, .6, 1], ['kunci', .86, .62, 1]], b: [[null, 'Aplikasi itu bisa membaca SMS di HP, termasuk kode OTP dari bank.']] }),
  P('laju', { warna: '#f2c9c0', d: [['koin', .2, .5, 1.6], ['koin', .4, .66, 1.8], ['koin', .62, .48, 1.5], ['koin', .8, .7, 1.9], ['koin', .3, .84, 1.4]], b: [[null, 'Setelah itu uang di rekening dikuras.']], f: [['WUSSS', .6, .92, 60, '#ff5a3c', -5]] }),
  P('ledak', { warna: '#ff9d7a', t: [['ayah', .5, 1.26, 1.05, 'kaget', 'pipi']], b: [[0, 'ASTAGA! HAMPIR SAJA!', 'teriak']] }),
  P('ruangtamu', { t: [['naya', .28, .97, .74, 'senang', 'tunjukatas'], ['ayah', .74, .97, .72, 'senang', 'hp', KI]], b: [[0, 'Hapus pesannya, blokir nomornya, lalu beri tahu keluarga.']] }),
  P('dapur', { t: [['ibu', .34, .97, .74, 'takut', 'hp']], b: [[0, 'Kalau sudah telanjur dipasang, bagaimana?']] }),
  P('titik', { warna: '#cdebd8', t: [['naya', .5, 1.2, 1.05, 'biasa', 'tunjukatas']], b: [[0, 'Matikan internet, hapus aplikasinya, telepon bank lewat nomor resmi, dan ganti kata sandi.']] }),
  P('peta', { t: [['penipu', .5, 1, .82, 'kesal', 'lipat']], b: [[0, 'Huh. Keluarga ini sudah pintar.']] }),
  P('halaman', { lebar: 1, t: [['ayah', .14, .97, .62, 'senang', 'sapa'], ['ibu', .3, .97, .62, 'senang'], ['naya', .45, .97, .64, 'bangga', 'pinggang'], ['kucing', .57, .95, .5, 'bangga', 'duduk', KI]], b: [[null, 'Ingat tiga hal ini:'], [null, '1. Jangan pasang .apk dari chat.\n2. Jangan bagikan kode OTP.\n3. Ragu? Tanya dulu.', 'bicara', { x: .79, y: .46, uk: 22 }]],
    hp: P('halaman', { t: [['ayah', .18, .97, .5, 'senang', 'sapa'], ['ibu', .42, .97, .5, 'senang'], ['naya', .64, .97, .52, 'bangga', 'pinggang'], ['kucing', .85, .95, .44, 'bangga', 'duduk', KI]], b: [[null, 'Ingat tiga hal ini:'], [null, '1. Jangan pasang .apk dari chat.\n2. Jangan bagikan kode OTP.\n3. Ragu? Tanya dulu.', 'bicara', { x: .5, y: .3, uk: 21, maks: 340 }]] }) })
];

module.exports = [
  { slug: 'oyen-kucing-oren', judul: 'Oyen, Kucing Oren', kecil: 'Komik lucu', kain: 'daun', usia: 5, seo: 'Komik Lucu Kucing Oren: Oyen, 12 Komik Strip 4 Panel', desk: 'Komik lucu tentang Oyen, kucing oren yang selalu punya alasan. 12 komik strip 4 panel yang bisa dibaca di HP, diunduh, dan dibagikan gratis.', ringkas: 'Oyen tidak pernah salah. Ikan hilang, laptop jadi kasur, dan kardus selalu lebih nyaman daripada hadiah mahal.', sampul: { latar: 'titik', warna: '#ffcf6b', t: [{ n: 'kucing', x: .5, y: 1.04, s: 1.28, eks: 'licik', pose: 'duduk' }] }, strip: OYEN.map(s => ({ j: s[0], p: s[1] })) },
  { slug: 'bimo-dan-naya', judul: 'Bimo dan Naya', kecil: 'Komik strip 4 panel', kain: 'buku', usia: 6, seo: 'Contoh Komik Strip 4 Panel: Lingkungan, Persahabatan, dll', desk: 'Contoh komik strip 4 panel untuk tugas sekolah: lingkungan, persahabatan, hemat energi, menabung, gotong royong, kejujuran, dan kesehatan. Bisa diunduh.', ringkas: 'Sepuluh cerita pendek kakak beradik tentang sampah, celengan, lampu siang hari, dan tiga kata ajaib. Tiap komik punya satu tema.', sampul: { latar: 'halaman', t: [{ n: 'bimo', x: .3, y: .98, s: 1, eks: 'tawa', pose: 'sapa' }, { n: 'naya', x: .72, y: .98, s: 1, eks: 'senang', pose: 'berdiri', hadap: 'kiri' }] }, strip: BIMO.map(s => ({ j: s[0], tema: s[1], p: s[2] })) },
  { slug: 'kancil-menyeberang-sungai', judul: 'Kancil Menyeberang Sungai', kecil: 'Komik fabel', kain: 'daun', usia: 5, seo: 'Komik Kancil dan Buaya Bergambar untuk Anak', desk: 'Komik Kancil dan buaya bergambar dalam 15 panel: Kancil yang lapar, buaya yang berbaris, dan pelajaran tentang cerdik tanpa menipu. Gratis dibaca dan dicetak.', ringkas: 'Kancil lapar, rambutan ada di seberang, dan sungainya penuh buaya. Versi komik dari fabel yang paling terkenal di Indonesia.', cerita: 'kancil-dan-buaya', sampul: { latar: 'tepisungai', t: [{ n: 'buayaair', x: .8, y: .73, s: .56, eks: 'licik', hadap: 'kiri' }, { n: 'kancil', x: .33, y: .985, s: .86, eks: 'licik', pose: 'pinggang' }] }, strip: [{ p: KANCIL }] },
  { slug: 'lomba-lari-kura-kura', judul: 'Lomba Lari Kura-Kura', kecil: 'Komik fabel', kain: 'daun', usia: 4, seo: 'Komik Kelinci dan Kura-Kura Bergambar untuk Anak', desk: 'Komik kelinci dan kura-kura bergambar dalam 10 panel. Kelinci terlalu percaya diri, Kura terus melangkah, dan siput jadi penonton paling heboh.', ringkas: 'Kelinci tidur siang di tengah lomba. Kura tetap berjalan, dan untuk pertama kalinya ada yang bilang larinya kencang.', cerita: 'kelinci-dan-kura-kura', sampul: { latar: 'hutan', t: [{ n: 'kelinci', x: .3, y: .98, s: .82, eks: 'tawa', pose: 'pinggang' }, { n: 'kura', x: .72, y: .98, s: .92, eks: 'semangat', pose: 'jalan', hadap: 'kiri' }] }, strip: [{ p: LOMBA }] },
  { slug: 'awas-undangan-apk', judul: 'Awas, Undangan APK!', kecil: 'Komik aman berinternet', kain: 'malam', usia: 8, seo: 'Komik Keamanan Internet: Awas Penipuan Undangan APK', desk: 'Komik edukasi keamanan internet tentang penipuan undangan nikah APK: cara mengenali, apa bahayanya, dan yang harus dilakukan kalau telanjur dipasang.', ringkas: 'Ayah hampir membuka undangan digital yang ternyata aplikasi jahat. Untung Naya melihat akhiran nama berkasnya.', sampul: { latar: 'peta', t: [{ n: 'penipu', x: .5, y: 1.12, s: 1, eks: 'licik', pose: 'pegang', pegang: 'laptop' }] }, strip: [{ p: APK }] }
];
if (require.main === module) { require('fs').writeFileSync('/tmp/komik.json', JSON.stringify(module.exports.map(k => ({ slug: k.slug, p: k.strip.flatMap(s => s.p).flatMap(x => x.hp ? [x, x.hp] : [x]) })))); console.log(module.exports.map(k => k.slug + ' ' + k.strip.reduce((a, s) => a + s.p.length, 0)).join('\n')); }
