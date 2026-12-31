(function jalan(n) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/loker/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
/* Pemeriksa loker palsu. Semua pemeriksaan berjalan di perangkat; teks tidak dikirim ke mana pun. */
(function () {
  'use strict';
  var U = window.Cabang, T = U.q('#teks'), H = U.q('#hasil'); if (!T) return;
  var RESMI = JSON.parse(U.q('#data-resmi').textContent), IK = { b: U.q('#ik-b').innerHTML, a: U.q('#ik-a').innerHTML };
  var TOLAK = /(tidak|tanpa|bebas|gratis|tdk|tak|no|bukan|jangan)(\s+\w+){0,4}\s*$/i;
  var A = [
    ['b', /\b(biaya|uang|bayar|membayar|transfer|setor|setoran|deposit|jaminan)\b[^.\n]{0,45}\b(administrasi|admin|pendaftaran|registrasi|seragam|pelatihan|training|interview|wawancara|psikotes|tes|medical|mcu|id card|kartu|jaminan|materai|meterai|akomodasi|sertifikat|kontrak)\b/gi, 'Ada permintaan uang', 'Perusahaan yang benar tidak memungut biaya dalam proses rekrutmen, termasuk untuk seragam, pelatihan, atau tes kesehatan.'],
    ['b', /\b(pendaftaran|registrasi|seragam|administrasi|pelatihan|training)\b[^.\n]{0,25}(rp\.?\s?\d|sebesar\s+\d|\d{2,3}\s?(rb|ribu))/gi, 'Ada permintaan uang', 'Perusahaan yang benar tidak memungut biaya dalam proses rekrutmen, termasuk untuk seragam, pelatihan, atau tes kesehatan.'],
    ['b', /\b(tiket|akomodasi|travel|hotel|penginapan)\b[^.\n]{0,80}\b(ditanggung|reimburse|diganti|dikembalikan|agen|agent|pihak travel|biro|rekanan|dibayar dulu|bayar dulu)\b/gi, 'Modus tiket dan penginapan', 'Pelamar disuruh memesan lewat travel tertentu dengan janji uangnya diganti. Travel itu milik pelaku.'],
    ['b', /\b(like|subscribe|follow|rating|ulasan|review|misi|mission)\b[^.\n]{0,70}\b(komisi|dibayar|bayaran|poin|cair|withdraw|wd|rp|penghasilan)\b/gi, 'Tugas like dan subscribe', 'Awalnya dibayar kecil supaya percaya, lalu korban diminta menyetor deposit yang makin besar.'],
    ['b', /\b(komisi|penghasilan|bonus)\b[^.\n]{0,60}\b(deposit|top ?up|talangan|menalangi|saldo awal)\b/gi, 'Diminta deposit atau talangan', 'Pekerjaan sungguhan membayar kamu. Uang yang disetor supaya "komisi cair" tidak akan kembali.'],
    ['b', /\b(kode otp|otp|kode verifikasi|pin atm|password|kata sandi|cvv|akses m-?banking)\b/gi, 'Meminta kode rahasia', 'OTP, PIN, dan kata sandi membuka akun serta rekeningmu. Tidak ada perekrut yang membutuhkannya.'],
    ['b', /\b(sewa rekening|jual rekening|beli rekening|pinjam rekening|buka(kan)? rekening baru|pinjaman online|pinjol|paylater)\b/gi, 'Meminjam nama atau rekening', 'Rekening atau akun pinjaman atas namamu bisa dipakai untuk kejahatan, dan kamu yang ditagih atau diperiksa.'],
    ['b', /\b(kamboja|cambodia|myanmar|laos|poipet|sihanoukville|bavet|mae ?sot)\b/gi, 'Tujuan yang rawan perdagangan orang', 'Banyak korban ditawari gaji besar ke negara ini lalu dipaksa bekerja di sindikat penipuan. Periksa lowongannya di SISKOP2MI.'],
    ['b', /\b(visa (turis|kunjungan|wisata)|berangkat (pakai|dengan) visa (turis|wisata))\b/gi, 'Bekerja dengan visa kunjungan', 'Bekerja di luar negeri memakai visa turis melanggar hukum dan membuatmu tidak dilindungi.'],
    ['b', /(\.apk\b|\b(pasang|install|instal|unduh|download)\b[^.\n]{0,40}\b(file apk|aplikasi (ini|berikut|kami)|lewat link)\b)/gi, 'Memasang aplikasi dari luar toko resmi', 'Berkas APK bisa membaca SMS dan mengambil alih m-banking. Jangan dipasang.'],
    ['b', /\bijazah\b[^.\n]{0,25}\b(ditahan|sebagai jaminan|dijaminkan)\b/gi, 'Ijazah ditahan', 'Menteri Ketenagakerjaan melarang pemberi kerja menahan ijazah pekerja (Surat Edaran 2025).'],
    ['a', /\b(tanpa (interview|wawancara|tes)|pasti (diterima|lolos)|dijamin (diterima|lolos|masuk)|langsung (diterima|kerja) tanpa)\b/gi, 'Diterima tanpa proses', 'Perusahaan perlu mengenal calon karyawannya. Janji pasti diterima biasanya umpan.'],
    ['a', /\b(jalur (dalam|khusus|orang dalam|titipan)|orang dalam|kuota titipan)\b/gi, 'Menawarkan jalur dalam', 'Calo menjual janji. Seleksi CPNS, BUMN, TNI, dan Polri tidak mengenal jalur titipan.'],
    ['a', /\b(foto|scan|kirim|upload|unggah|siapkan)\b[^.\n]{0,35}\b(ktp|kk|npwp|selfie|buku tabungan|no\.? rekening|nomor rekening)\b/gi, 'Data pribadi diminta di awal', 'Untuk melamar cukup CV. Foto KTP dan nomor rekening baru diperlukan setelah kontrak, langsung ke bagian personalia.'],
    ['a', /\b(telegram|t\.me\/\S+)/gi, 'Diarahkan ke Telegram', 'Pelaku memakai akun Telegram karena mudah berganti nama. Minta dihubungi lewat email atau telepon kantor.']
  ];
  var GRATIS = /@(gmail|yahoo|ymail|outlook|hotmail|rocketmail|mail|email|proton(mail)?|icloud)\.[a-z.]+$/i, MURAH = /\.(xyz|top|site|online|icu|club|shop|live|buzz|vip|cyou|click|link|space|fun|store|website|pw|my\.id|biz\.id)$/i, TUMPANG = /(blogspot\.com|wixsite\.com|weebly\.com|wordpress\.com|webnode|netlify\.app|vercel\.app|github\.io|pages\.dev|web\.app)$/i, PENDEK = /^(bit\.ly|s\.id|tinyurl\.com|cutt\.ly|linktr\.ee|lynk\.id|t\.ly|rb\.gy|shorturl\.at|is\.gd|forms\.gle)$/i;
  function alamat(t) {
    var e = (t.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) || []).map(function (x) { return x.replace(/\.$/, ''); }), s = t.replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, ' ');
    var d = (s.match(/\b(?:https?:\/\/)?(?:[a-z0-9-]+\.)+(?:com|co\.id|id|net|org|go\.id|ac\.id|or\.id|my\.id|biz\.id|web\.id|xyz|top|site|online|icu|club|shop|live|info|buzz|vip|cyou|click|link|space|fun|store|website|pw|app|dev|ly|gl|gle|ee|gd|at|me|cc|io|co)(?:\/\S*)?/gi) || []);
    return { surel: e, situs: d.map(function (x) { return x.replace(/^https?:\/\//i, '').split('/')[0].toLowerCase(); }).filter(function (x, i, a) { return a.indexOf(x) === i; }), mentah: d };
  }
  function juta(t) {
    var m, x = 0, r = /(?:rp\.?\s*)?(\d{1,3}(?:[.,]\d{3}){1,3}|\d+(?:[.,]\d+)?)\s*(juta|jt)?(?:\s*(?:\/|per)\s*(hari|minggu|bulan|jam))?/gi;
    while ((m = r.exec(t))) { var n = m[2] ? parseFloat(m[1].replace(',', '.')) * 1e6 : parseFloat(m[1].replace(/[.,]/g, '')); if (!m[2] && n < 1e5) continue; if (/hari/i.test(m[3] || '')) n *= 26; if (n > x && n < 1e9) x = n; }
    return x;
  }
  function periksa() {
    var t = T.value, hasil = [], tanda = [], ada = {};
    function catat(j, judul, ket, pot) { if (!ada[judul]) { ada[judul] = { j: j, judul: judul, ket: ket }; hasil.push(ada[judul]); } if (pot) tanda.push([pot[0], pot[1], j]); }
    A.forEach(function (r) { var m; r[1].lastIndex = 0; while ((m = r[1].exec(t))) { if (TOLAK.test(t.slice(Math.max(0, m.index - 40), m.index)) || /^(biaya|uang|bayar)/i.test(m[0]) && /\b(tidak ada|gratis|tanpa)\b/i.test(m[0])) continue; catat(r[0], r[2], r[3], [m.index, m.index + m[0].length]); } });
    var al = alamat(t), cari = function (x, j) { var i = t.toLowerCase().indexOf(x.toLowerCase()); if (i >= 0) tanda.push([i, i + x.length, j]); };
    var sebut = RESMI.filter(function (r) { return new RegExp('(^|[^a-z])(' + r[1] + ')(?![a-z])', 'i').test(t.replace(/\S+@\S+|\b[\w-]+(\.[\w-]+)+\S*/g, ' ')); }), cocokResmi = function (h, r) { return r[2].some(function (d) { return h === d || h.slice(-d.length - 1) === '.' + d; }); };
    sebut.forEach(function (r) { al.situs.concat(al.surel.map(function (s) { return s.split('@')[1].toLowerCase(); })).forEach(function (h) { if (/^(wa\.me|api\.whatsapp\.com|maps\.|goo\.gl|(www\.)?(instagram|facebook|tiktok|linkedin|jobstreet|glints|kitalulus|kalibrr|dealls|toploker|loker|indeed|talentics)\.)|(jobstreet|talentics|kemnaker\.go)\./.test(h) || PENDEK.test(h) || GRATIS.test('x@' + h) || cocokResmi(h, r)) return; catat('b', 'Alamatnya bukan alamat resmi ' + r[0], 'Iklan ini menyebut ' + r[0] + ', tetapi alamatnya ' + h + '. Alamat resminya ' + r[2][0] + '.'); cari(h, 'b'); }); });
    al.surel.forEach(function (s) { if (GRATIS.test(s)) { catat('a', 'Alamat email gratisan', 'Usaha kecil memang sering memakai Gmail. Perusahaan besar memakai email dengan nama perusahaannya.'); cari(s, 'a'); } });
    al.situs.forEach(function (h) {
      if (PENDEK.test(h)) { catat('a', 'Tautan pendek atau formulir umum', 'Tujuan aslinya tidak kelihatan. Tanyakan alamat situs resminya, lalu buka sendiri.'); cari(h, 'a'); }
      else if (MURAH.test(h) || TUMPANG.test(h)) { catat('a', 'Alamat situs yang mudah dibuat siapa saja', 'Situs ' + h + ' memakai alamat murah atau tumpangan. Bandingkan dengan situs resmi perusahaannya.'); cari(h, 'a'); }
      else if (/(rekrut|recruit|karir|career|loker|lowongan|pendaftaran)/.test(h) && !sebut.some(function (r) { return cocokResmi(h, r); }) && h.split('.').length <= 3 && /-/.test(h)) { catat('a', 'Nama situs meniru perusahaan', 'Situs karier resmi biasanya menumpang di alamat utama perusahaan, misalnya karir.namaperusahaan.co.id.'); cari(h, 'a'); }
    });
    var g = juta(t); if (g >= 1e7 && /\b(tanpa pengalaman|semua jurusan|sma|smk|smp|lulusan apa ?pun|min(imal)? umur)\b/i.test(t) && !/\b(manager|manajer|direktur|dokter|senior|kepala)\b/i.test(t)) catat('a', 'Gaji terlalu tinggi untuk syaratnya', 'Angka tertinggi di teks sekitar Rp' + Math.round(g / 1e5) / 10 + ' juta. Bandingkan dengan upah minimum daerahnya.');
    var nama = /\b(PT|CV|UD|TB|Toko|Yayasan|Koperasi|RS|Klinik|Hotel|Restoran|Kafe|Cafe|Sekolah|Perum|Bank)\.?\s+[A-Z][\w&.]*(\s+[A-Z][\w&.]*){0,4}/.exec(t);
    if (t.trim().length > 60) {
      if (!nama && !sebut.length) catat('a', 'Nama perusahaan tidak disebut', 'Tanyakan nama lengkap dan alamat kantornya. Kalau dijawab berputar-putar, tinggalkan.');
      if (/\b(wa|whatsapp|wa\.me)\b/i.test(t) && !al.surel.length && !al.situs.some(function (h) { return h !== 'wa.me'; }) && !/\b(jl|jalan|ruko|komplek|kantor)\b/i.test(t)) catat('a', 'Hanya bisa lewat WhatsApp', 'Tidak ada alamat, email, atau situs. Minta diajak bertemu di kantornya.');
    }
    U.qa('#tanya-cek input:checked').forEach(function (c) { catat(c.value, c.getAttribute('data-judul'), c.getAttribute('data-ket')); });
    return { hasil: hasil.sort(function (a, b) { return a.j === b.j ? 0 : a.j === 'b' ? -1 : 1; }), tanda: tanda, nama: nama ? nama[0].replace(/\s+/g, ' ').replace(/[.,]$/, '') : '', sebut: sebut, teks: t };
  }
  function sorot(t, tanda) {
    var a = new Array(t.length); tanda.forEach(function (x) { for (var i = x[0]; i < x[1]; i++) if (a[i] !== 'b') a[i] = x[2]; });
    var o = '', i = 0; while (i < t.length) { var j = i; while (j < t.length && a[j] === a[i]) j++; var s = U.aman(t.slice(i, j)); o += a[i] ? '<mark' + (a[i] === 'b' ? ' class="b"' : '') + '>' + s + '</mark>' : s; i = j; } return o;
  }
  function tampil(gulir) {
    var r = periksa(); if (!r.teks.trim() && !r.hasil.length) { U.roti('Tempel dulu teks lowongannya.'); T.focus(); return; }
    var b = r.hasil.filter(function (x) { return x.j === 'b'; }).length, a = r.hasil.length - b, lv = b ? 'bahaya' : a > 1 ? 'awas' : a ? 'awas' : 'baik';
    var jd = b ? 'Jangan dilanjutkan.' : a > 1 ? 'Periksa dulu sebelum melamar.' : a ? 'Ada satu hal yang perlu dipastikan.' : 'Tidak ada tanda umum penipuan.';
    var ket = b ? 'Ada ' + b + ' tanda yang sering dipakai penipu' + (a ? ' dan ' + a + ' hal lain yang perlu dipastikan' : '') + '. Jangan mengirim uang atau data.' : a ? 'Belum tentu palsu. Pastikan hal di bawah ini lewat kontak resmi perusahaannya.' : 'Teksnya tidak memuat pola yang umum. Ini bukan jaminan, jadi tetap pastikan perusahaannya ada.';
    var k = r.nama || (r.sebut[0] && r.sebut[0][0]) || '';
    H.className = 'hasil ' + lv; H.hidden = false;
    H.innerHTML = '<h2>' + jd + '</h2><p style="margin-top:12px">' + ket + '</p>' + (r.hasil.length ? '<ul class="temuan">' + r.hasil.map(function (x) { return '<li class="' + x.j + '"><svg class="ik" viewBox="0 0 24 24" aria-hidden="true">' + IK[x.j] + '</svg><b>' + U.aman(x.judul) + '</b><p>' + U.aman(x.ket) + '</p></li>'; }).join('') + '</ul>' : '') +
      (r.tanda.length ? '<h3>Bagian yang ditandai</h3><div class="kutip">' + sorot(r.teks, r.tanda) + '</div>' : '') +
      '<h3>Langkah memastikan</h3><ol>' + (k ? '<li>Cari <a href="https://karirhub.kemnaker.go.id/lowongan-dalam-negeri/lowongan?keyword=' + encodeURIComponent(k.replace(/^(PT|CV)\.?\s+/i, '')) + '" target="_blank" rel="noopener">' + U.aman(k) + ' di Karirhub</a>. Lowongan di sana diperiksa Kemnaker.</li>' : '<li>Tanyakan nama lengkap perusahaan, lalu cari di <a href="https://karirhub.kemnaker.go.id/" target="_blank" rel="noopener">Karirhub</a>.</li>') +
      (r.sebut.length ? r.sebut.map(function (x) { return '<li>Buka situs resmi ' + U.aman(x[0]) + ': <a href="https://' + x[3] + '" target="_blank" rel="noopener">' + U.aman(x[3]) + '</a>.</li>'; }).join('') : '') +
      '<li>Telepon kantornya memakai nomor dari situs resmi atau Google Maps, bukan nomor di iklan.</li><li>Kalau diminta mentransfer, cek dulu nomor rekeningnya di <a href="https://cekrekening.id/" target="_blank" rel="noopener">cekrekening.id</a>.</li></ol>' +
      '<div class="baris"><button type="button" class="tb" id="bagi-hasil">Salin peringatan untuk grup</button></div>';
    U.q('#bagi-hasil').onclick = function () { U.salin((b ? 'Hati-hati, lowongan ini punya tanda penipuan:\n' : 'Lowongan ini perlu dipastikan dulu:\n') + (r.hasil.length ? r.hasil.map(function (x) { return '- ' + x.judul; }).join('\n') : '- tidak ada tanda umum') + '\n\nPeriksa sendiri di https://urusanku.id/loker/cek-loker-palsu/'); };
    if (gulir) { H.scrollIntoView({ block: 'start' }); H.focus({ preventScroll: true }); U.hitung('cek loker palsu'); }
  }
  U.q('#periksa').onclick = function () { tampil(true); };
  U.qa('[data-contoh]').forEach(function (x) { x.onclick = function () { T.value = U.q('#' + x.getAttribute('data-contoh')).textContent.trim(); tampil(true); }; });
  U.q('#bersih').onclick = function () { T.value = ''; H.hidden = true; U.qa('#tanya-cek input').forEach(function (c) { c.checked = false; }); T.focus(); };
  window.__periksa = periksa;
})();
})(0);
