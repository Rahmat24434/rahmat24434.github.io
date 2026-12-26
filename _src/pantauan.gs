/**
 * Pantauan Urusanku
 * Menerima masukan, suka, laporan error, dan kabar sumbangan dari https://urusanku.id,
 * lalu menyajikannya ke halaman https://urusanku.id/admin/ setelah kata sandi admin benar.
 * Pengaturan: buka lembar ini, menu "Pantauan" > "Pengaturan".
 * Created by Rahmat Ridhatullah
 */
var SITUS = 'https://urusanku.id';
var GC = 'https://rahmat24434.goatcounter.com/api/v0/';
var ZONA = 'Asia/Makassar';
var ALAMAT = 'https://script.google.com/macros/s/AKfycbyxatUoM5xxk0IE5680m5nX-nSIeG5L8fJA-3bL7lEzKsxYkc8nQaVaeKMOF3EetdLf/exec'; // alamat aplikasi web (.../exec), diisi setelah diterbitkan; dipakai untuk menampilkan alamat webhook
var KEPALA = {
  Masukan: ['ID', 'Waktu', 'Jenis', 'Isi', 'Kontak', 'Halaman', 'Judul', 'Perangkat', 'Status', 'Catatan'],
  Reaksi: ['Tanggal', 'Halaman', 'Suka', 'Belum'],
  Galat: ['Sidik', 'Pertama', 'Terakhir', 'Jumlah', 'Halaman', 'Pesan', 'Lokasi', 'Peramban', 'Status'],
  Nihil: ['Kata', 'Jumlah', 'Terakhir', 'Status'],
  Sumbangan: ['ID', 'Waktu', 'Nama', 'Jumlah', 'Potongan', 'Bersih', 'Pesan', 'Sumber'],
  Kas: ['ID', 'Waktu', 'Jenis', 'Jumlah', 'Catatan'],
  Alamat: ['Nama', 'URL'],
  Server: ['Waktu', 'Normal', 'Total', 'Rincian']
};
/** Alamat bawaan yang dipantau kesehatannya. Bisa ditambah dari halaman admin. */
var DIPANTAU = [['Halaman depan', '/'], ['Alatku', '/alatku/'], ['Hitungku', '/hitungku/'], ['SiapCPNS', '/siapcpns/'], ['CVku', '/cvku/'], ['PasFotoku', '/pasfotoku/'],
  ['Suratku', '/suratku/'], ['Psikotesku', '/psikotesku/'], ['Tanahku', '/tanahku/'], ['Pangkatku', '/pangkatku/'], ['Bendaharaku', '/bendaharaku/']];

/* ---------- menu dan pengaturan (hanya terlihat oleh pemilik lembar) ---------- */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('Pantauan').addItem('Pengaturan', 'bukaPengaturan').addToUi();
}

function bukaPengaturan() {
  siapkan_();
  var t = HtmlService.createTemplateFromFile('Pengaturan');
  t.info = infoSetelan_();
  SpreadsheetApp.getUi().showModalDialog(t.evaluate().setWidth(560).setHeight(600), 'Pengaturan Pantauan Urusanku');
}

function infoSetelan_() {
  var p = PropertiesService.getScriptProperties();
  return {
    sandi: !!p.getProperty('sandi'),
    token: !!p.getProperty('gc_token'),
    webhook: ALAMAT ? ALAMAT + '?k=' + p.getProperty('rahasia') : ''
  };
}

/** Dipanggil dari kotak Pengaturan. */
function simpanPengaturan(d) {
  var p = PropertiesService.getScriptProperties(), hasil = [];
  if (d.sandi) {
    if (String(d.sandi).length < 8) throw new Error('Kata sandi minimal 8 karakter.');
    var garam = Utilities.getUuid();
    p.setProperty('sandi', garam + ':' + sidikSandi_(String(d.sandi), garam));
    p.deleteProperty('sesi');
    p.deleteProperty('gagal');
    hasil.push('Kata sandi tersimpan.');
  }
  if (d.token) {
    var tok = String(d.token).trim();
    var r = UrlFetchApp.fetch(GC + 'stats/total', { headers: { Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' }, muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) throw new Error('Token GoatCounter ditolak (kode ' + r.getResponseCode() + '). Salin ulang tokennya dan pastikan "Read statistics" dicentang.');
    p.setProperty('gc_token', tok);
    hasil.push('Token GoatCounter tersimpan.');
  }
  return hasil.join(' ') || 'Tidak ada yang diubah.';
}

function siapkan_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(KEPALA).forEach(function (n) {
    var s = ss.getSheetByName(n);
    if (s) return;
    s = ss.insertSheet(n);
    var k = KEPALA[n];
    s.getRange(1, 1, 1, k.length).setValues([k]).setFontWeight('bold').setBackground('#e8eaf6');
    s.setFrozenRows(1);
    if (s.getMaxColumns() > k.length) s.deleteColumns(k.length + 1, s.getMaxColumns() - k.length);
    if (n === 'Alamat') s.getRange(2, 1, DIPANTAU.length, 2).setValues(DIPANTAU.map(function (x) { return [x[0], SITUS + x[1]]; }));
  });
  ['Sheet1', 'Lembar1', 'Sheet 1'].forEach(function (n) {
    var kosong = ss.getSheetByName(n);
    if (kosong && kosong.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(kosong);
  });
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('rahasia')) p.setProperty('rahasia', (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').slice(0, 40));
}

/* ---------- pintu masuk ---------- */

function doGet() {
  return kirim_({ ok: true, layanan: 'Pantauan Urusanku' });
}

function doPost(e) {
  try {
    var badan = (e && e.postData && e.postData.contents) || '';
    if (badan.length > 16000) return kirim_({ ok: false, pesan: 'Kiriman terlalu besar.' });
    var j = JSON.parse(badan || '{}') || {};
    var k = e.parameter && e.parameter.k;
    if (k) return kirim_(saweria_(String(k), j));
    var aksi = {
      suka: suka_, tulis: tulis_, galat: galat_, nihil: nihil_,
      masuk: masuk_, keluar: keluar_, data: data_, ubah: ubah_, kas: kas_, sumbang: sumbang_, hapus: hapus_, periksa: periksa_, alamat: alamat_
    }[String(j.a || '')];
    return kirim_(aksi ? aksi(j) : { ok: false, pesan: 'Permintaan tidak dikenal.' });
  } catch (err) {
    console.error(err && err.stack || err);
    return kirim_({ ok: false, pesan: 'Permintaan tidak bisa diproses.' });
  }
}

function kirim_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- pembantu ---------- */

function lembar_(n) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var s = ss.getSheetByName(n);
  if (!s) { siapkan_(); s = ss.getSheetByName(n); }
  return s;
}

/** Teks dari luar: buang karakter kendali lalu potong. */
function aman_(v, maks) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, ' ').trim().slice(0, maks);
}

/** Tanda petik di depan membuat isi sel selalu teks: tidak pernah dibaca sebagai rumus, angka, atau tanggal. */
function sel_(v) { return typeof v === 'string' && v !== '' ? "'" + v : v; }
function tambah_(n, nilai) { lembar_(n).appendRow(nilai.map(sel_)); }

function halaman_(v) {
  var t = String(v || '/').split(/[?#]/)[0].slice(0, 160);
  return /^\/[A-Za-z0-9\-_.\/]*$/.test(t) ? t : '/';
}

function sekarang_() { return Utilities.formatDate(new Date(), ZONA, "yyyy-MM-dd'T'HH:mm:ss"); }
function hariIni_() { return Utilities.formatDate(new Date(), ZONA, 'yyyy-MM-dd'); }

function waktuTeks_(v) {
  if (v instanceof Date) return Utilities.formatDate(v, ZONA, "yyyy-MM-dd'T'HH:mm:ss");
  return String(v == null ? '' : v);
}

/** Pembatas laju sederhana: benar bila masih boleh. */
function boleh_(nama, maks, detik) {
  var c = CacheService.getScriptCache(), kunci = 'l:' + nama + ':' + Math.floor(Date.now() / 1000 / detik);
  var n = +(c.get(kunci) || 0) + 1;
  c.put(kunci, String(n), detik + 5);
  return n <= maks;
}

function kunci_(fn) {
  var l = LockService.getScriptLock();
  if (!l.tryLock(9000)) return { ok: false, pesan: 'Sedang ramai, coba lagi sebentar.' };
  try { return fn(); } finally { l.releaseLock(); }
}

function baris_(n) {
  var s = lembar_(n), akhir = s.getLastRow();
  return akhir < 2 ? [] : s.getRange(2, 1, akhir - 1, KEPALA[n].length).getValues();
}

function heks_(byte) {
  return byte.map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}

function sidik_(t) {
  return heks_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t, Utilities.Charset.UTF_8));
}

function sidikSandi_(sandi, garam) {
  var h = Utilities.computeHmacSha256Signature(sandi, garam, Utilities.Charset.UTF_8);
  for (var i = 0; i < 400; i++) h = Utilities.computeHmacSha256Signature(h, Utilities.newBlob(garam + i).getBytes());
  return heks_(h);
}

function sama_(a, b) {
  a = String(a); b = String(b);
  if (a.length !== b.length) return false;
  var x = 0;
  for (var i = 0; i < a.length; i++) x |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return x === 0;
}

/* ---------- dari pengunjung ---------- */

/** Suka atau belum. j.h halaman, j.v 1 atau -1, j.s pilihan sebelumnya (1, -1, 0). */
function suka_(j) {
  var v = j.v === 1 ? 1 : j.v === -1 ? -1 : 0, s = j.s === 1 ? 1 : j.s === -1 ? -1 : 0, h = halaman_(j.h);
  if (!v || !boleh_('suka', 90, 60)) return { ok: !v ? false : true };
  return kunci_(function () {
    var sh = lembar_('Reaksi'), semua = baris_('Reaksi'), hari = hariIni_(), ada = -1, suka = 0, belum = 0;
    semua.forEach(function (r, i) {
      if (r[1] !== h) return;
      suka += +r[2] || 0; belum += +r[3] || 0;
      if (waktuTeks_(r[0]).slice(0, 10) === hari) ada = i;
    });
    var ds = (v === 1 ? 1 : 0) - (s === 1 ? 1 : 0), db = (v === -1 ? 1 : 0) - (s === -1 ? 1 : 0);
    if (suka + ds < 0) ds = 0;
    if (belum + db < 0) db = 0;
    if (ada >= 0) sh.getRange(ada + 2, 3, 1, 2).setValues([[(+semua[ada][2] || 0) + ds, (+semua[ada][3] || 0) + db]]);
    else tambah_('Reaksi', [hari, h, ds, db]);
    return { ok: true, suka: suka + ds, belum: belum + db };
  });
}

/** Komentar, laporan error, atau usul tool. */
function tulis_(j) {
  if (j.w) return { ok: true }; // kolom jebakan terisi: robot
  var jenis = { komentar: 'komentar', error: 'error', usul: 'usul' }[j.j] || 'komentar';
  var isi = aman_(j.i, 1500);
  if (isi.length < 3) return { ok: false, pesan: 'Tulis dulu masukannya.' };
  if ((isi.match(/https?:\/\//gi) || []).length > 3) return { ok: false, pesan: 'Terlalu banyak tautan di dalam pesan.' };
  if (!boleh_('tulis', 12, 60) || !boleh_('tulishari', 400, 21000)) return { ok: false, pesan: 'Sedang banyak yang mengirim. Coba lagi beberapa menit lagi.' };
  var sid = 'd:' + sidik_(isi + halaman_(j.h)).slice(0, 24), c = CacheService.getScriptCache();
  if (c.get(sid)) return { ok: true, sama: true };
  return kunci_(function () {
    tambah_('Masukan', [Utilities.getUuid().slice(0, 8), sekarang_(), jenis, isi, aman_(j.k, 120), halaman_(j.h), aman_(j.t, 120), aman_(j.p, 60), 'baru', '']);
    c.put(sid, '1', 21600);
    return { ok: true };
  });
}

/** Error teknis, digabung per pesan dan tempat. */
function galat_(j) {
  if (!boleh_('galat', 60, 60)) return { ok: true };
  var h = halaman_(j.h), pesan = aman_(j.m, 220), lok = aman_(j.l, 120);
  if (!pesan) return { ok: false };
  var sid = sidik_(h.split('/')[1] + '|' + pesan + '|' + lok).slice(0, 12);
  return kunci_(function () {
    var sh = lembar_('Galat'), semua = baris_('Galat');
    for (var i = 0; i < semua.length; i++) {
      if (semua[i][0] !== sid) continue;
      sh.getRange(i + 2, 3, 1, 2).setValues([[sel_(sekarang_()), (+semua[i][3] || 0) + 1]]);
      if (semua[i][8] === 'selesai') sh.getRange(i + 2, 9).setValue('muncul lagi');
      return { ok: true };
    }
    if (semua.length < 600) tambah_('Galat', [sid, sekarang_(), sekarang_(), 1, h, pesan, lok, aman_(j.b, 60), 'baru']);
    return { ok: true };
  });
}

/** Kata pencarian di halaman depan yang tidak menemukan alat. */
function nihil_(j) {
  if (!boleh_('nihil', 40, 60)) return { ok: true };
  var kata = aman_(String(j.q || '').toLowerCase().replace(/[0-9]{5,}/g, '').replace(/\S+@\S+/g, '').replace(/\s+/g, ' '), 60);
  if (kata.length < 3 || !/[a-z]/.test(kata)) return { ok: false };
  return kunci_(function () {
    var sh = lembar_('Nihil'), semua = baris_('Nihil');
    for (var i = 0; i < semua.length; i++) {
      if (String(semua[i][0]) !== kata) continue;
      sh.getRange(i + 2, 2, 1, 2).setValues([[(+semua[i][1] || 0) + 1, sel_(sekarang_())]]);
      return { ok: true };
    }
    if (semua.length < 1500) tambah_('Nihil', [kata, 1, sekarang_(), 'baru']);
    return { ok: true };
  });
}

/* ---------- Saweria ---------- */

function saweria_(k, j) {
  var rahasia = PropertiesService.getScriptProperties().getProperty('rahasia');
  if (!rahasia || !sama_(k, rahasia)) return { ok: false, pesan: 'Ditolak.' };
  if (j.type && j.type !== 'donation') return { ok: true };
  var jumlah = Math.round(+j.amount_raw || 0), potongan = Math.max(0, Math.round(+j.cut || 0));
  if (!(jumlah > 0) || jumlah > 1e9) return { ok: false, pesan: 'Jumlah tidak sah.' };
  var id = aman_(j.id || Utilities.getUuid(), 60);
  var tes = /^0{8}-/.test(id) || /someguy/i.test(String(j.donator_name || ''));
  return kunci_(function () {
    if (!tes && baris_('Sumbangan').some(function (r) { return r[0] === id; })) return { ok: true, sudah: true };
    tambah_('Sumbangan', [id, sekarang_(), aman_(j.donator_name || 'Tanpa nama', 80), jumlah, potongan, jumlah - potongan, aman_(j.message, 500), tes ? 'tes' : 'saweria']);
    return { ok: true };
  });
}

/* ---------- admin ---------- */

function masuk_(j) {
  var p = PropertiesService.getScriptProperties(), simpan = p.getProperty('sandi');
  if (!simpan) return { ok: false, kode: 'belum', pesan: 'Kata sandi admin belum dibuat. Buka lembar Pantauan Urusanku, menu Pantauan, lalu Pengaturan.' };
  return kunci_(function () {
    var g = JSON.parse(p.getProperty('gagal') || '{"n":0,"s":0}');
    if (g.s > Date.now()) return { ok: false, kode: 'kunci', pesan: 'Terlalu banyak percobaan. Coba lagi ' + Math.ceil((g.s - Date.now()) / 60000) + ' menit lagi.' };
    var b = simpan.split(':');
    if (!sama_(sidikSandi_(String(j.sandi || '').slice(0, 200), b[0]), b[1])) {
      g.n += 1; g.s = g.n >= 5 ? Date.now() + Math.min(240, 15 * Math.pow(2, g.n - 5)) * 60000 : 0;
      p.setProperty('gagal', JSON.stringify(g));
      return { ok: false, kode: 'salah', pesan: 'Kata sandi salah.' };
    }
    p.deleteProperty('gagal');
    var token = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''), sesi = JSON.parse(p.getProperty('sesi') || '{}');
    Object.keys(sesi).forEach(function (h) { if (sesi[h] < Date.now()) delete sesi[h]; });
    var habis = Date.now() + (j.ingat ? 30 * 86400000 : 12 * 3600000);
    sesi[sidik_(token).slice(0, 32)] = habis;
    var urut = Object.keys(sesi).sort(function (a, c) { return sesi[c] - sesi[a]; });
    urut.slice(8).forEach(function (h) { delete sesi[h]; });
    p.setProperty('sesi', JSON.stringify(sesi));
    return { ok: true, token: token, habis: habis };
  });
}

function sah_(j) {
  var sesi = JSON.parse(PropertiesService.getScriptProperties().getProperty('sesi') || '{}');
  var h = sesi[sidik_(String(j.token || '')).slice(0, 32)];
  return !!h && h > Date.now();
}
var TOLAK = { ok: false, kode: 'masuk', pesan: 'Silakan masuk lagi.' };

function keluar_(j) {
  var p = PropertiesService.getScriptProperties(), sesi = JSON.parse(p.getProperty('sesi') || '{}');
  if (j.semua && sah_(j)) sesi = {};
  delete sesi[sidik_(String(j.token || '')).slice(0, 32)];
  p.setProperty('sesi', JSON.stringify(sesi));
  return { ok: true };
}

function data_(j) {
  if (!sah_(j)) return TOLAK;
  var hari = Math.min(365, Math.max(1, Math.round(+j.hari) || 30)), p = PropertiesService.getScriptProperties();
  var bersih = function (n, maks) {
    return baris_(n).slice(-maks).map(function (r) { return r.map(function (v) { return v instanceof Date ? waktuTeks_(v) : v; }); }).reverse();
  };
  var kunjungan;
  try { kunjungan = kunjungan_(hari, !!j.segar); } catch (e) { kunjungan = { ada: false, pesan: String(e && e.message || e).slice(0, 200) }; }
  return {
    ok: true, waktu: sekarang_(), hari: hari,
    siap: { token: !!p.getProperty('gc_token') },
    webhook: infoSetelan_().webhook,
    kunjungan: kunjungan,
    masukan: bersih('Masukan', 500), reaksi: bersih('Reaksi', 4000), galat: bersih('Galat', 300),
    server: server_(), nihil: bersih('Nihil', 400), sumbangan: bersih('Sumbangan', 500), kas: bersih('Kas', 300),
    lembar: SpreadsheetApp.getActiveSpreadsheet().getUrl()
  };
}

/** Ubah status atau catatan satu baris. */
function ubah_(j) {
  if (!sah_(j)) return TOLAK;
  var n = { masukan: 'Masukan', galat: 'Galat', nihil: 'Nihil' }[j.lembar];
  if (!n) return { ok: false };
  return kunci_(function () {
    var semua = baris_(n), kS = KEPALA[n].indexOf('Status') + 1, kC = KEPALA[n].indexOf('Catatan') + 1;
    for (var i = 0; i < semua.length; i++) {
      if (String(semua[i][0]) !== String(j.id)) continue;
      if (j.status != null) lembar_(n).getRange(i + 2, kS).setValue(sel_(aman_(j.status, 20)));
      if (j.catatan != null && kC) lembar_(n).getRange(i + 2, kC).setValue(sel_(aman_(j.catatan, 500)));
      return { ok: true };
    }
    return { ok: false, pesan: 'Baris tidak ditemukan.' };
  });
}

/** Catat saldo awal, pencairan, atau koreksi. */
function kas_(j) {
  if (!sah_(j)) return TOLAK;
  var jenis = { awal: 'awal', cair: 'cair', koreksi: 'koreksi' }[j.jenis], jumlah = Math.round(+j.jumlah || 0);
  if (!jenis || !jumlah || Math.abs(jumlah) > 1e10 || (jenis !== 'koreksi' && jumlah < 0)) return { ok: false, pesan: 'Isi jumlahnya dulu.' };
  return kunci_(function () {
    tambah_('Kas', [Utilities.getUuid().slice(0, 8), tanggal_(j.tanggal), jenis, jumlah, aman_(j.catatan, 200)]);
    return { ok: true };
  });
}

/** Sumbangan yang dicatat manual (misalnya sebelum webhook terpasang). */
function sumbang_(j) {
  if (!sah_(j)) return TOLAK;
  var jumlah = Math.round(+j.jumlah || 0), pot = Math.max(0, Math.round(+j.potongan || 0));
  if (!(jumlah > 0) || jumlah > 1e9 || pot > jumlah) return { ok: false, pesan: 'Isi jumlahnya dulu.' };
  return kunci_(function () {
    tambah_('Sumbangan', [Utilities.getUuid().slice(0, 8), tanggal_(j.tanggal), aman_(j.nama || 'Tanpa nama', 80), jumlah, pot, jumlah - pot, aman_(j.pesan, 500), 'manual']);
    return { ok: true };
  });
}

/** Hapus catatan yang dibuat sendiri (kas atau sumbangan manual). */
function hapus_(j) {
  if (!sah_(j)) return TOLAK;
  var n = { kas: 'Kas', sumbangan: 'Sumbangan' }[j.lembar];
  if (!n) return { ok: false };
  return kunci_(function () {
    var semua = baris_(n);
    for (var i = 0; i < semua.length; i++) {
      if (String(semua[i][0]) !== String(j.id)) continue;
      if (n === 'Sumbangan' && semua[i][7] === 'saweria') return { ok: false, pesan: 'Sumbangan dari Saweria tidak bisa dihapus dari sini.' };
      lembar_(n).deleteRow(i + 2);
      return { ok: true };
    }
    return { ok: false, pesan: 'Baris tidak ditemukan.' };
  });
}

function tanggal_(v) { return /^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? v + 'T12:00:00' : sekarang_(); }

/* ---------- kesehatan server ---------- */

/** Dijalankan pemicu waktu. Membuka setiap alamat, mencatat kode jawaban dan lamanya. */
function cekServer() {
  var daftar = baris_('Alamat').filter(function (r) { return /^https?:\/\//.test(r[1]); }), mulai = Date.now(), hasil = [];
  for (var i = 0; i < daftar.length && Date.now() - mulai < 240000; i++) {
    var u = String(daftar[i][1]), t0 = Date.now(), kode = 0;
    try {
      var r = UrlFetchApp.fetch(u + (u.indexOf('?') < 0 ? '?' : '&') + 'cek=' + Math.floor(t0 / 60000), { muteHttpExceptions: true, followRedirects: true, headers: { 'Cache-Control': 'no-cache' } });
      kode = r.getResponseCode();
      if (kode === 200 && u.indexOf(SITUS) === 0 && r.getContentText().indexOf('</html>') < 0) kode = 1; // terbuka tetapi isinya tidak utuh
    } catch (e) { kode = 0; }
    hasil.push([String(daftar[i][0]), kode, Date.now() - t0]);
  }
  var normal = hasil.filter(function (h) { return h[1] >= 200 && h[1] < 400; }).length;
  return kunci_(function () {
    var s = lembar_('Server');
    tambah_('Server', [sekarang_(), normal, hasil.length, JSON.stringify(hasil)]);
    if (s.getLastRow() > 1700) s.deleteRows(2, 200);
    return { ok: true, hasil: hasil };
  });
}

function periksa_(j) {
  if (!sah_(j)) return TOLAK;
  if (!boleh_('periksa', 4, 60)) return { ok: false, pesan: 'Baru saja diperiksa. Tunggu satu menit.' };
  cekServer();
  return { ok: true, server: server_() };
}

/** Ringkasan 30 hari: per alamat [nama, url, kode terakhir, ms terakhir, {hari: [normal, total]}], dan rata-rata ms per pemeriksaan. */
function server_() {
  var semua = baris_('Server'), per = {}, laju = [];
  baris_('Alamat').forEach(function (r) { per[r[0]] = { url: String(r[1]), kode: null, ms: null, hari: {} }; });
  semua.forEach(function (r) {
    var w = waktuTeks_(r[0]), hari = w.slice(0, 10), x;
    try { x = JSON.parse(r[3]); } catch (e) { return; }
    var jml = 0, n = 0;
    x.forEach(function (h) {
      var p = per[h[0]], ok = h[1] >= 200 && h[1] < 400;
      if (!p) return;
      p.kode = h[1]; p.ms = h[2];
      var d = p.hari[hari] || (p.hari[hari] = [0, 0]);
      d[1]++; if (ok) { d[0]++; if (p.url.indexOf(SITUS) === 0) { jml += h[2]; n++; } }
    });
    if (n) laju.push([w.slice(0, 16), Math.round(jml / n)]);
  });
  return {
    alamat: Object.keys(per).map(function (n) { var p = per[n]; return [n, p.url, p.kode, p.ms, p.hari]; }),
    laju: laju.slice(-336), terakhir: semua.length ? waktuTeks_(semua[semua.length - 1][0]) : '',
    baris: Object.keys(KEPALA).reduce(function (t, n) { return t + Math.max(0, lembar_(n).getLastRow() - 1); }, 0)
  };
}

function alamat_(j) {
  if (!sah_(j)) return TOLAK;
  return kunci_(function () {
    var s = lembar_('Alamat'), semua = baris_('Alamat'), nama = aman_(j.nama, 40), url = aman_(j.url, 200);
    if (j.op === 'hapus') {
      for (var i = 0; i < semua.length; i++) if (semua[i][0] === nama) { s.deleteRow(i + 2); return { ok: true }; }
      return { ok: false, pesan: 'Alamat tidak ditemukan.' };
    }
    if (!nama || !/^https?:\/\/[^\s\/]+\.[^\s]+$/.test(url)) return { ok: false, pesan: 'Isi nama dan alamat lengkap, misalnya https://contoh.id/' };
    if (semua.length >= 25) return { ok: false, pesan: 'Paling banyak 25 alamat.' };
    if (semua.some(function (r) { return r[0] === nama; })) return { ok: false, pesan: 'Nama itu sudah dipakai.' };
    tambah_('Alamat', [nama, url]);
    return { ok: true };
  });
}

/* ---------- GoatCounter ---------- */

/** Nomor semua halaman dan kejadian di GoatCounter. Yang sudah dikenal disimpan enam jam, jadi berikutnya cukup meminta yang baru. */
function nomorHalaman_(ambil) {
  var c = CacheService.getScriptCache(), nomor = (c.get('gcnomor') || '').split(',').filter(Boolean), lagi = true, putaran = 0;
  while (lagi && putaran++ < 60) {
    var r = ambil(['paths?limit=200' + (nomor.length ? '&after=' + nomor[nomor.length - 1] : '')])[0];
    (r.paths || []).forEach(function (p) { nomor.push(String(p.id)); });
    lagi = r.more && r.paths && r.paths.length > 0;
  }
  c.put('gcnomor', nomor.join(','), 21600);
  return nomor;
}

function kunjungan_(hari, segar) {
  var token = PropertiesService.getScriptProperties().getProperty('gc_token');
  if (!token) return { ada: false };
  var c = CacheService.getScriptCache(), kunci = 'gc2:' + hari;
  var simpan = segar ? null : c.get(kunci);
  if (simpan) return JSON.parse(simpan);

  var opsi = { headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, muteHttpExceptions: true };
  var iso = function (geser, jam) {
    return encodeURIComponent(Utilities.formatDate(new Date(Date.now() + geser * 86400000), ZONA, 'yyyy-MM-dd') + 'T' + jam + '+08:00');
  };
  var rentang = 'start=' + iso(1 - hari, '00:00:00') + '&end=' + iso(0, '23:59:59');
  var lalu = 'start=' + iso(1 - 2 * hari, '00:00:00') + '&end=' + iso(-hari, '23:59:59');
  var terakhir = 0;
  // GoatCounter membatasi 4 permintaan per detik
  var ambil = function (urls) {
    var jeda = 1100 - (Date.now() - terakhir);
    if (terakhir && jeda > 0) Utilities.sleep(jeda);
    var r = UrlFetchApp.fetchAll(urls.map(function (u) { return { url: GC + u, headers: opsi.headers, muteHttpExceptions: true }; }));
    terakhir = Date.now();
    return r.map(function (x) {
      if (x.getResponseCode() !== 200) throw new Error('GoatCounter menjawab kode ' + x.getResponseCode());
      return JSON.parse(x.getContentText());
    });
  };
  var a = ambil(['stats/total?' + rentang, 'stats/total?' + lalu, 'stats/hits?limit=100&daily=true&' + rentang, 'stats/toprefs?limit=30&' + rentang]);
  // GoatCounter memberi paling banyak 100 halaman sekali minta, dan Apps Script membatasi panjang alamat 2 KB.
  // Sisanya diminta per 100 nomor halaman, jadi tetap jalan berapa pun jumlah alatnya.
  var hits = a[2].hits || [], lagi = false;
  if (a[2].more) {
    var sudah = {}, sisa, urls = [], n0;
    hits.forEach(function (h) { sudah[h.path_id] = 1; });
    sisa = nomorHalaman_(ambil).filter(function (n) { return !sudah[n]; });
    for (n0 = 0; n0 < sisa.length; n0 += 100) urls.push('stats/hits?limit=100&daily=true&' + rentang + '&include_paths=' + sisa.slice(n0, n0 + 100).join(','));
    lagi = urls.length > 80;
    for (n0 = 0; n0 < urls.length && n0 < 80; n0 += 4) ambil(urls.slice(n0, n0 + 4)).forEach(function (r) { hits = hits.concat(r.hits || []); });
    hits.sort(function (x, y) { return y.count - x.count; });
  }
  var d = ambil(['stats/locations?limit=12&' + rentang, 'stats/systems?limit=10&' + rentang, 'stats/browsers?limit=10&' + rentang, 'stats/sizes?' + rentang]);

  var tgl = [];
  for (var i = hari - 1; i >= 0; i--) tgl.push(Utilities.formatDate(new Date(Date.now() - i * 86400000), ZONA, 'yyyy-MM-dd'));
  var urut = {};
  tgl.forEach(function (t, n) { urut[t] = n; });
  var harian = {}, halaman = [], kejadian = [];
  hits.forEach(function (h) {
    var jalur = String(h.path || ''), jenis, app;
    if (h.event) {
      var m = /^([a-z0-9-]+)(\/.*)$/i.exec(jalur);
      jenis = m ? m[1] : jalur;
      jalur = m ? m[2] : '/';
      kejadian.push([jenis, jalur, h.count, bersihJudul_(h.title)]);
    } else {
      jenis = 'kunjungan';
      halaman.push([jalur, h.count, bersihJudul_(h.title)]);
    }
    app = jalur.split('/')[1] || 'depan';
    if (jenis !== 'kunjungan' && jenis !== 'pakai' && jenis !== 'unduh' && jenis !== 'saweria') return;
    var k = jenis + '|' + app, deret = harian[k] || (harian[k] = tgl.map(function () { return 0; }));
    (h.stats || []).forEach(function (s) { if (urut[s.day] != null) deret[urut[s.day]] += s.daily || 0; });
  });
  var ringkas = function (x) { return (x.stats || []).map(function (s) { return [s.name || s.id || '(tidak diketahui)', s.count]; }); };
  var hasil = {
    ada: true, tanggal: tgl,
    total: (a[0].total || 0) - (a[0].total_events || 0), kejadianTotal: a[0].total_events || 0,
    lalu: (a[1].total || 0) - (a[1].total_events || 0),
    harian: harian, halaman: halaman.slice(0, 250), kejadian: kejadian.slice(0, 400), terpotong: !!lagi,
    perujuk: ringkas(a[3]), negara: ringkas(d[0]), sistem: ringkas(d[1]), peramban: ringkas(d[2]), layar: ringkas(d[3])
  };
  var teks = JSON.stringify(hasil);
  if (teks.length < 95000) c.put(kunci, teks, 600);
  return hasil;
}

function bersihJudul_(t) { return String(t || '').slice(0, 90); }
