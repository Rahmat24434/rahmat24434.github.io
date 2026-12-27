/* Undangan digital: bentuk data, kalimat bawaan, dan pengemasan tautan. Dipakai pembuat (/undangan/buat/) dan penampil (/u/).
   Seluruh isi undangan ada di bagian tautan setelah tanda #, yang tidak pernah dikirim browser ke server.
   Bentuk: #Nama+Tamu/1<base64url>z  (angka pertama = versi kamus). KAMUS versi 1 tidak boleh diubah: tautan lama bergantung padanya. */
window.Und = (function () {
  'use strict';
  var HARI = 'Minggu Senin Selasa Rabu Kamis Jumat Sabtu'.split(' '), BULAN = 'Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember'.split(' '), ZONA = ['WIB', 'WITA', 'WIT'], GESER = [7, 8, 9];
  var KAMUS = 'https://www.instagram.com/https://youtu.be/https://www.youtube.com/live/https://meet.google.com/https://zoom.us/j/https://i.ibb.co/https://i.postimg.cc/.jpg.jpeg.png.webpProvinsiKalimantan SelatanJawa BaratJawa TengahJawa TimurSumatera UtaraYogyakartaSulawesi SelatanDKI JakartaBantenBandungSurabayaSemarangMedanMakassarBanjarmasinTanjungTabalongPerumahan Komplek Blok Gang Desa Kelurahan Kec. Kab. Kecamatan Kabupaten Kota Rumah Mempelai Wanita Rumah Mempelai Pria Rumah kediaman Gedung Serbaguna Aula Balai Hotel Ballroom Lantai Gereja Masjid Agung Masjid Musala Restoran Kafe Taman RT. RW. No. Jl. Raya Jl. Ahmad Yani Jl. Jalan Jenderal Sudirman Turut mengundang Keluarga besar Bapak Keluarga besar Ibu Seluruh keluarga Pengurus Panitia Pertama kali bertemu Lamaran Menikah Kami bertemu Mandiri BNI BRI BCA BSI Bank Kalsel DANA OVO GoPay ShopeePay a.n. Dengan memohon rahmat dan rida Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara Merupakan kehormatan dan kebahagiaan bagi kami Syukuran rumah baru Tasyakuran Reuni akbar Buka puasa bersama Halalbihalal Pengajian Ulang tahun Aqiqah Khitanan Alm. Almh. Bapak H. Ibu Hj. Bapak Ibu Drs. dr. Ir. M.Pd. S.Pd. S.E. S.H. S.Kom. S.T. A.Md. S.Sos. Siti Nur Muhammad Ahmad Putri tunggal Putra tunggal Putri bungsu Putra bungsu Putri ketiga Putra ketiga Putri kedua Putra kedua Putri pertama Putra pertama ","","Bapak ","Ibu ","Putri ke","Putra ke","https://maps.app.goo.gl/","https://goo.gl/maps/"]],"s":"um","s":"kr","z":1,"z":2,"q":["","Q.S. Ar-Rum: 21"],"p":"","o":["","f":["https://i.ibb.co/","https://i.ibb.co/"],"h":[["BRI","","],["BCA","","],["DANA","08"]],"k":"Jl. ","l":["YouTube","https://"],"r":"2027","m":"0","i":["Keluarga besar ","v":1,"w":"628{"a":["","","Bapak ","Ibu ","Putri pertama"],"b":["","","Bapak ","Ibu ","Putra pertama"],"e":[["Akad nikah","20270","0800","1000","Masjid ","Jl. "],["Resepsi","20270","1100","1400","Gedung ","Jl. "]],"w":"628';

  // ---------- bungkus dan buka ----------
  function b64(u) { var s = ''; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function dariB64(t) { var s = atob(t.replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  var enc = function (s) { return new TextEncoder().encode(s); };
  function kosong(v) { return v == null || v === '' || v === 0 || v === false || Array.isArray(v) && !v.length; }
  function rampingkan(D) {
    var o = {};
    'abgounvstzpqecflhkwrymid'.split('').forEach(function (k) {
      var v = D[k]; if (kosong(v)) return;
      if (Array.isArray(v)) { v = v.map(function (x) { return Array.isArray(x) ? potong(x) : x; }); if (/[echi]/.test(k)) v = v.filter(function (x) { return !kosong(x); }); else v = potong(v); if (!v.length) return; }
      o[k] = v;
    });
    return o;
  }
  function potong(a) { a = a.slice(); while (a.length && kosong(a[a.length - 1])) a.pop(); return a.map(function (x) { return x == null ? '' : x; }); }
  function kemas(D) { return '1' + b64(window.fflate.deflateSync(enc(JSON.stringify(rampingkan(D))), { level: 9, mem: 9, dictionary: enc(KAMUS) })) + 'z'; }
  function buka(t) {
    var m = /^1([\w-]+)z$/.exec(String(t || '').trim()); if (!m) return null;
    try { var o = JSON.parse(new TextDecoder().decode(window.fflate.inflateSync(dariB64(m[1]), { dictionary: enc(KAMUS) }))); return o && typeof o === 'object' ? o : null; } catch (e) { return null; }
  }
  function tamuKe(n) { return encodeURIComponent(String(n || '').trim().replace(/\s+/g, ' ')).replace(/%20/g, '+').replace(/[!'()*~]/g, function (c) { return '%' + c.charCodeAt(0).toString(16).toUpperCase(); }); }
  function urai(h) {
    h = String(h || '').replace(/^#/, ''); if (!h) return { kosong: true };
    var i = h.lastIndexOf('/'), n = i > 0 ? h.slice(0, i) : '', p = h.slice(i + 1).replace(/[?&].*$/, '');
    try { n = decodeURIComponent(n.replace(/\+/g, ' ')); } catch (e) { n = n.replace(/\+/g, ' '); }
    return { tamu: n.trim().slice(0, 120), D: buka(p) };
  }

  // ---------- tanggal ----------
  function tgl(t) { var m = /^(\d{4})(\d\d)(\d\d)$/.exec(t || ''); return m ? { y: +m[1], m: +m[2], d: +m[3], h: new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay() } : null; }
  function tglTeks(t, tanpaHari) { var x = tgl(t); return x ? (tanpaHari ? '' : HARI[x.h] + ', ') + x.d + ' ' + BULAN[x.m - 1] + ' ' + x.y : ''; }
  function jam(j) { return /^\d{4}$/.test(j || '') ? j.slice(0, 2) + '.' + j.slice(2) : ''; }
  function jamTeks(e, z) { var a = jam(e[2]), b = jam(e[3]); return a ? 'Pukul ' + a + (b ? ' sampai ' + b : '') + ' ' + ZONA[z || 0] + (b ? '' : ' sampai selesai') : ''; }
  function saat(e, z, akhir) { var x = tgl(e[1]); if (!x) return 0; var j = akhir ? e[3] || '' : e[2] || '', h = j ? +j.slice(0, 2) : akhir ? 23 : 0, n = j ? +j.slice(2) : akhir ? 59 : 0; return Date.UTC(x.y, x.m - 1, x.d, h - GESER[z || 0], n); }

  // ---------- jenis acara ----------
  var ANDA = 'Bapak/Ibu/Saudara/i';
  var JENIS = {
    nikah: { n: 'Pernikahan', j: 'Undangan Pernikahan', dua: 1, salam: 'is', e: ['Akad nikah', 'Resepsi'] },
    lamaran: { n: 'Lamaran', j: 'Undangan Lamaran', dua: 1, salam: 'is', e: ['Acara lamaran'] },
    ultah: { n: 'Ulang tahun', j: 'Undangan Ulang Tahun', satu: 1, salam: 'um', e: ['Pesta ulang tahun'] },
    aqiqah: { n: 'Aqiqah', j: 'Undangan Aqiqah', satu: 1, salam: 'is', e: ['Tasyakuran aqiqah'] },
    khitan: { n: 'Khitanan', j: 'Undangan Khitanan', satu: 1, salam: 'is', e: ['Tasyakuran khitanan'] },
    syukuran: { n: 'Syukuran', j: 'Undangan Syukuran', g: 'Syukuran Rumah Baru', salam: 'is', e: ['Syukuran'] },
    bukber: { n: 'Buka bersama', j: 'Undangan Buka Bersama', g: 'Buka Puasa Bersama', salam: 'is', e: ['Buka puasa bersama'] },
    halal: { n: 'Halalbihalal', j: 'Undangan Halalbihalal', g: 'Halalbihalal', salam: 'is', e: ['Halalbihalal'] },
    pengajian: { n: 'Pengajian', j: 'Undangan Pengajian', g: 'Pengajian Rutin', salam: 'is', e: ['Pengajian'] },
    reuni: { n: 'Reuni', j: 'Undangan Reuni', g: 'Reuni Akbar', salam: 'um', e: ['Reuni'] },
    acara: { n: 'Acara lain', j: 'Undangan', g: 'Peresmian Toko', salam: 'um', e: ['Acara'] },
  };
  var SALAM = {
    is: { n: 'Islam', a: "Assalamu'alaikum warahmatullahi wabarakatuh", z: "Wassalamu'alaikum warahmatullahi wabarakatuh" },
    um: { n: 'Umum', a: 'Salam hormat,', z: 'Terima kasih' },
    kr: { n: 'Kristen dan Katolik', a: 'Salam sejahtera dalam kasih Tuhan,', z: 'Tuhan memberkati' },
    hi: { n: 'Hindu', a: 'Om Swastyastu', z: 'Om Shanti Shanti Shanti Om' },
    bu: { n: 'Buddha', a: 'Namo Buddhaya', z: 'Semoga semua makhluk berbahagia' },
  };
  var PEMBUKA = {
    nikah: { is: 'Dengan memohon rahmat dan rida Allah SWT, kami mengundang ' + ANDA + ' untuk hadir di acara pernikahan kami.', um: 'Dengan penuh sukacita, kami mengundang ' + ANDA + ' untuk hadir di hari pernikahan kami.', kr: 'Atas kasih karunia Tuhan, kami mengundang ' + ANDA + ' untuk hadir di hari pernikahan kami.', hi: 'Atas asung kerta wara nugraha Ida Sang Hyang Widhi Wasa, kami mengundang ' + ANDA + ' untuk hadir di upacara pawiwahan kami.', bu: 'Dengan berkah Sang Triratna, kami mengundang ' + ANDA + ' untuk hadir di hari pernikahan kami.' },
    lamaran: { is: 'Dengan memohon rida Allah SWT, kami mengundang ' + ANDA + ' untuk menyaksikan acara lamaran kami.', um: 'Dengan penuh sukacita, kami mengundang ' + ANDA + ' untuk menyaksikan acara lamaran kami.' },
    aqiqah: { is: 'Dengan rasa syukur kepada Allah SWT atas kelahiran buah hati kami, kami mengundang ' + ANDA + ' untuk hadir di acara tasyakuran aqiqah.', um: 'Dengan rasa syukur atas kelahiran buah hati kami, kami mengundang ' + ANDA + ' untuk hadir di acara syukuran.' },
    khitan: { is: 'Dengan rasa syukur kepada Allah SWT, kami mengundang ' + ANDA + ' untuk hadir di acara tasyakuran khitanan putra kami.', um: 'Dengan rasa syukur, kami mengundang ' + ANDA + ' untuk hadir di acara syukuran khitanan putra kami.' },
    syukuran: { is: 'Dengan rasa syukur kepada Allah SWT, kami mengundang ' + ANDA + ' untuk hadir di acara kami.', um: 'Dengan rasa syukur, kami mengundang ' + ANDA + ' untuk hadir di acara kami.' },
    bukber: { is: 'Kami mengundang ' + ANDA + ' untuk berbuka puasa bersama dan mempererat silaturahmi.' },
    halal: { is: 'Masih dalam suasana Idulfitri, kami mengundang ' + ANDA + ' untuk bersilaturahmi dan saling memaafkan.' },
    pengajian: { is: 'Kami mengundang ' + ANDA + ' untuk hadir dan mengaji bersama.' },
    reuni: { um: 'Sudah lama tidak berjumpa. Ayo kumpul lagi, bertukar kabar, dan mengulang cerita lama.' },
    acara: { um: 'Kami mengundang ' + ANDA + ' untuk hadir di acara kami.' },
  };
  var PENUTUP = {
    nikah: 'Merupakan kehormatan dan kebahagiaan bagi kami apabila ' + ANDA + ' berkenan hadir dan memberikan doa restu.', lamaran: 'Kehadiran dan doa ' + ANDA + ' sangat berarti bagi kami.',
    ultah: 'Kami tunggu kedatangannya!', aqiqah: 'Mohon doanya agar buah hati kami tumbuh sehat dan menjadi anak yang saleh.', khitan: 'Mohon doanya agar putra kami lekas sembuh dan menjadi anak yang saleh.',
    reuni: 'Sampai jumpa di sana!',
  };
  function siapa(D) { return (D.a && (D.a[1] || (D.a[0] || '').split(/[\s,]+/)[0])) || ''; }
  function siapaB(D) { return (D.b && (D.b[1] || (D.b[0] || '').split(/[\s,]+/)[0])) || ''; }
  function pembuka(j, D) {
    if (D.p) return D.p;
    if (j === 'ultah') { var n = siapa(D), u = +D.u || 0; return u && u <= 12 ? 'Hore, ' + n + ' sebentar lagi berumur ' + u + ' tahun! Datang ya, kita main dan makan kue bersama.' : 'Kami mengundang kamu untuk merayakan ulang tahun ' + n + (u ? ' yang ke-' + u : '') + '.'; }
    var P = PEMBUKA[j] || PEMBUKA.acara; return P[D.s || JENIS[j].salam] || P.um || P.is;
  }
  function penutup(j, D) { return D.y || PENUTUP[j] || 'Kehadiran ' + ANDA + ' sangat kami harapkan. Terima kasih atas perhatiannya.'; }
  function salam(j, D) { return SALAM[D.s || JENIS[j].salam] || SALAM.um; }
  // tulisan besar di sampul
  function namaBesar(j, D) { if (JENIS[j].dua) return [siapa(D) || 'Nama', siapaB(D) || 'Nama']; if (JENIS[j].satu) return [siapa(D) || 'Nama']; return [D.g || JENIS[j].g]; }

  // ---------- isi contoh ----------
  var CONTOH = {
    nikah: { a: ['Nurul Hidayah, S.Pd.', 'Nurul', 'Bapak H. Ahmad Yusuf', 'Ibu Hj. Siti Aminah', 'Putri pertama'], b: ['Fikri Ramadhan, S.T.', 'Fikri', 'Bapak Suryadi', 'Ibu Rina Marlina', 'Putra kedua'], e: [['Akad nikah', '20270214', '0800', '1000', 'Masjid Al-Hidayah', 'Jl. Melati No. 12'], ['Resepsi', '20270214', '1100', '1400', 'Gedung Serbaguna Melati', 'Jl. Melati No. 20']], q: ['', 'Q.S. Ar-Rum: 21'], h: [['Bank', '0000 0000 0000', 'Nurul Hidayah']], w: '6281200000000', c: [['2022', 'Pertama bertemu', 'Satu kelompok kerja lapangan, awalnya cuma rebutan sinyal.'], ['2024', 'Mulai serius', 'Saling mengenalkan keluarga sambil makan soto.'], ['2026', 'Lamaran', 'Dua keluarga sepakat, tanggal pun dipilih.']] },
    lamaran: { a: ['Dinda Maharani', 'Dinda', 'Bapak Hendra', 'Ibu Wulan', 'Putri pertama'], b: ['Reza Pratama', 'Reza', 'Bapak Darmawan', 'Ibu Yuni', 'Putra pertama'], e: [['Acara lamaran', '20270117', '1000', '1300', 'Kediaman Bapak Hendra', 'Jl. Kenanga No. 5']], w: '6281200000000' },
    ultah: { a: ['Arkana Putra Wijaya', 'Arka', 'Bapak Wijaya', 'Ibu Laras'], u: 5, e: [['Pesta ulang tahun', '20270207', '1500', '1700', 'Rumah Arka', 'Jl. Anggrek No. 8']], w: '6281200000000' },
    aqiqah: { a: ['Aisyah Humaira', 'Aisyah', 'Bapak Farhan', 'Ibu Nabila', 'Putri pertama', '202701050615'], e: [['Tasyakuran aqiqah', '20270112', '1600', '1730', 'Rumah kami', 'Jl. Cempaka No. 3']], w: '6281200000000' },
    khitan: { a: ['Muhammad Rafa Alfarizi', 'Rafa', 'Bapak Zainal', 'Ibu Kartika', 'Putra pertama'], e: [['Tasyakuran khitanan', '20270103', '1000', '1400', 'Rumah kami', 'Jl. Flamboyan No. 17']], w: '6281200000000' },
    syukuran: { g: 'Syukuran Rumah Baru', o: ['Keluarga Bapak Hartono'], e: [['Syukuran', '20270124', '1000', '1200', 'Rumah kami', 'Perumahan Bumi Asri Blok C No. 9']] },
    bukber: { g: 'Buka Puasa Bersama', o: ['Alumni SMAN 1 angkatan 2015'], e: [['Buka puasa bersama', '20270220', '1730', '2000', 'Rumah Makan Sederhana Rasa', 'Jl. Ahmad Yani No. 45']], w: '6281200000000' },
    halal: { g: 'Halalbihalal', o: ['Keluarga besar almarhum Bapak Sastro'], e: [['Halalbihalal', '20270314', '0900', '1300', 'Balai RW 04', 'Jl. Mawar']] },
    pengajian: { g: 'Pengajian Akbar', o: ['Pengurus Masjid Al-Hidayah'], e: [['Pengajian', '20270115', '1930', '2130', 'Masjid Al-Hidayah', 'Jl. Melati No. 12']] },
    reuni: { g: 'Reuni Akbar SMAN 1', o: ['Panitia Reuni Angkatan 2007'], e: [['Reuni', '20270710', '0900', '1500', 'Aula SMAN 1', 'Jl. Pendidikan No. 1']], w: '6281200000000' },
    acara: { g: 'Peresmian Kedai Kopi Pagi', o: ['Kedai Kopi Pagi'], e: [['Peresmian', '20270123', '0900', '1200', 'Kedai Kopi Pagi', 'Jl. Pasar Baru No. 2']] },
  };

  // ---------- tautan luar yang boleh tampil ----------
  function aman(u, jenis) {
    try { var x = new URL(u); if (x.protocol !== 'https:') return ''; var h = x.hostname.replace(/^www\./, ''); if (jenis === 'peta') return /^(maps\.app\.goo\.gl|goo\.gl|g\.co|maps\.google\.[a-z.]+|google\.[a-z.]+|waze\.com|maps\.apple\.com|share\.google)$/.test(h) ? x.href : ''; if (jenis === 'siaran') return /(^|\.)(youtube\.com|youtu\.be|instagram\.com|facebook\.com|fb\.watch|tiktok\.com|zoom\.us|meet\.google\.com|teams\.live\.com|teams\.microsoft\.com)$/.test(h) ? x.href : ''; return x.href; } catch (e) { return ''; }
  }
  function wa(n) { n = String(n || '').replace(/[^\d]/g, ''); if (n[0] === '0') n = '62' + n.slice(1); else if (n[0] === '8') n = '62' + n; return n.length >= 9 && n.length <= 15 ? n : ''; }

  return { HARI: HARI, BULAN: BULAN, ZONA: ZONA, JENIS: JENIS, SALAM: SALAM, CONTOH: CONTOH, ANDA: ANDA, kemas: kemas, buka: buka, urai: urai, tamuKe: tamuKe, rampingkan: rampingkan, tgl: tgl, tglTeks: tglTeks, jam: jam, jamTeks: jamTeks, saat: saat,
    pembuka: pembuka, penutup: penutup, salam: salam, siapa: siapa, siapaB: siapaB, namaBesar: namaBesar, aman: aman, wa: wa };
})();
