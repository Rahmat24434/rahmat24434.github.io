/* Pencarian kode pos: desa, kelurahan, kecamatan, kabupaten, atau lima angka kodenya. Data dimuat sebagian saat diperlukan. */
(function () {
  'use strict';
  var U = window.Cabang, I = U.q('#cari-kp'), L = U.q('#hasil-kp'), S = U.q('#ket-cari'); if (!I) return;
  var J = I.getAttribute('data-aset'), V = I.getAttribute('data-v'), D = null, H = {}, KD = null, janji = {}, urut = 0, hasil = [];
  var rapi = function (t) { return t.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]+/g, '').replace(/\s+/g, ' ').trim(); };
  function ambil(n) { return janji[n] || (janji[n] = fetch(J + n + '?v=' + V).then(function (r) { if (!r.ok) throw 0; return n.slice(-4) === '.txt' ? r.text() : r.json(); }).catch(function (e) { delete janji[n]; throw e; })); }
  function dasar() { return D ? Promise.resolve(D) : ambil('wilayah.json').then(function (d) { D = d; D.c.forEach(function (c) { c[4] = c[3] || 1; c[3] = rapi(c[0]); }); D.b.forEach(function (b) { b[6] = rapi(b[0].replace(/^(Kabupaten Administrasi|Kabupaten|Kota Administrasi|Kota) /, '')); b[7] = rapi(D.p[b[2]][0]); }); return d; }); }
  function huruf(h) { return H[h] ? Promise.resolve(H[h]) : ambil('desa/' + h + '.txt').then(function (t) { var o = []; t.split('\n').forEach(function (b) { if (!b) return; var a = b.split('\t'), c = parseInt(a[1], 36); o.push([a[0], c, a[2] || D.c[c][2], rapi(a[0])]); }); H[h] = o; return o; }); }
  function pendek(n) { return n.replace('Kabupaten Administrasi', 'Kab.').replace('Kabupaten', 'Kab.').replace('Kota Administrasi', 'Kota'); }
  function induk(c) { var k = D.c[c], b = D.b[k[1]]; return { k: k, b: b, p: D.p[b[2]] }; }
  function nilai(nama, lain, kata) {
    // semua kata harus ada di nama atau daerah induknya; nama yang cocok penuh didahulukan
    var n = 0, i, w, satu = kata.join(' '); if (nama === satu) n = 100; else if (nama.indexOf(satu) === 0) n = 70; else if ((' ' + nama).indexOf(' ' + satu) >= 0) n = 55;
    if (n) return n;
    var di = 0; for (i = 0; i < kata.length; i++) { w = kata[i]; if ((' ' + nama).indexOf(' ' + w) >= 0) { di++; n += nama === w ? 45 : nama.indexOf(w) === 0 ? 30 : 18; } else if ((' ' + lain).indexOf(' ' + w) >= 0) n += 8; else return 0; }
    return di ? n : 0;
  }
  function cariTeks(kata, semua) {
    var o = [], h = {}; kata.forEach(function (w) { h[w.charAt(0)] = 1; });
    var daftar = semua ? 'abcdefghijklmnopqrstuvwxyz'.split('').filter(function (x) { return D.h.indexOf(x) >= 0; }) : Object.keys(h).filter(function (x) { return D.h.indexOf(x) >= 0; });
    D.b.forEach(function (b, i) { var n = nilai(b[6], b[7], kata); if (n) o.push({ n: n + 6, j: 'kab', b: i }); });
    D.c.forEach(function (c, i) { var b = D.b[c[1]], n = nilai(c[3], b[6] + ' ' + b[7], kata); if (n) o.push({ n: n + (c[4] > 1 ? -4 : 3), j: 'kec', c: i }); });
    return Promise.all(daftar.map(huruf)).then(function (r) { r.forEach(function (a) { a.forEach(function (d) { var k = D.c[d[1]], b = D.b[k[1]], n = nilai(d[3], k[3] + ' ' + b[6] + ' ' + b[7], kata); if (n) o.push({ n: n, j: 'desa', c: d[1], nama: d[0], kode: d[2] }); }); }); return o; });
  }
  function cariKode(q) {
    return (KD ? Promise.resolve(KD) : ambil('kode.json').then(function (k) { KD = k; return k; })).then(function (k) {
      var o = []; Object.keys(k).forEach(function (kd) { if (kd.indexOf(q) !== 0) return; k[kd].forEach(function (x) { o.push({ n: kd === q ? 100 : 50, j: x[1] ? 'desa' : 'kec', c: x[0], nama: x[1] || '', kode: kd }); }); }); return o;
    });
  }
  function gambar(o, q) {
    o.sort(function (a, b) { return b.n - a.n || (a.nama || '').length - (b.nama || '').length; }); hasil = o.slice(0, 40);
    L.innerHTML = hasil.map(function (x, i) {
      if (x.j === 'kab') { var b = D.b[x.b]; return '<li><button type="button" data-i="' + i + '"><span class="nk">' + b[4].slice(0, 5) + '</span><span><b>' + U.aman(b[0]) + '</b><small>' + U.aman(D.p[b[2]][0]) + ', kode ' + b[4].replace('-', ' sampai ') + '. Buka daftarnya</small></span></button></li>'; }
      var d = induk(x.c), kd = x.kode || (d.k[4] > 1 ? d.k[4] + ' kode' : d.k[2]); return '<li><button type="button" data-i="' + i + '"><span class="nk">' + kd + '</span><span><b>' + U.aman(x.nama || 'Kecamatan ' + d.k[0]) + '</b><small>' + (x.nama ? 'Kec. ' + U.aman(d.k[0]) + ', ' : '') + U.aman(pendek(d.b[0])) + ', ' + U.aman(d.p[0]) + (!x.nama && !x.kode && d.k[4] > 1 ? '. Buka daftarnya' : '') + '</small></span></button></li>';
    }).join('');
    S.textContent = o.length ? (o.length > 40 ? '40 dari ' + o.length + ' tempat. Tambahkan nama kabupatennya supaya lebih pas.' : o.length + ' tempat') : 'Tidak ada tempat bernama "' + q + '". Coba ejaan lain atau nama kecamatannya.';
    if (hasil.length && hasil[0].j !== 'kab') pilih(0, true);
  }
  function pilih(i, diam) {
    var x = hasil[i]; if (!x) return;
    if (x.j === 'kab') { var b = D.b[x.b]; location.href = '/kodepos/' + D.p[b[2]][1] + '/' + b[1] + '/'; return; }
    var d = induk(x.c), tuju = '/kodepos/' + d.p[1] + '/' + d.b[1] + '/#' + d.k[0].toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!x.nama && !x.kode && d.k[4] > 1) { if (diam) return; location.href = tuju; return; }
    U.qa('button', L).forEach(function (t, n) { t.setAttribute('aria-pressed', n === i); });
    U.amplop({ kode: x.kode || d.k[2], baris: (x.nama && x.nama.indexOf(',') < 0 ? [x.nama] : []).concat(['Kec. ' + d.k[0], d.b[0].replace(' Administrasi', ''), d.p[0]]), nama: d.b[0].replace(/^(Kabupaten Administrasi|Kabupaten|Kota Administrasi|Kota) /, ''), ibu: d.b[3], warna: d.p[2], gambar: d.b[5] || U.q('.prangko .peta').getAttribute('d') });
    U.q('#buka-kab').href = tuju; U.q('#buka-kab').textContent = 'Semua kode pos ' + pendek(d.b[0]);
    ambil('peta/' + d.b[8] + '.txt').then(function (g) { d.b[5] = g; var k = U.kini(); if (k && k.ibu === d.b[3]) { k.gambar = g; U.q('.prangko .peta').setAttribute('d', g); } }).catch(function () { /* prangko tetap memakai gambar lama */ });
    if (!diam) { U.salin(x.kode || d.k[2], 'Kode pos ' + (x.kode || d.k[2]) + ' tersalin'); if (innerWidth < 940) U.q('#amplop').scrollIntoView({ block: 'nearest' }); }
  }
  function jalan() {
    var q = rapi(I.value), no = ++urut; if (q.length < (/^\d/.test(q) ? 3 : 2)) { L.innerHTML = ''; hasil = []; S.textContent = q ? 'Ketik minimal ' + (/^\d/.test(q) ? 'tiga angka' : 'tiga huruf') + '.' : S.getAttribute('data-awal'); return; }
    S.textContent = 'Mencari...'; var angka = /^\d+$/.test(q), kata = q.replace(/\b(desa|kelurahan|kel|kecamatan|kec|kabupaten|kab|kota|provinsi|kode|pos|kodepos)\b/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
    dasar().then(function () { return angka ? cariKode(q) : kata.length ? cariTeks(kata) : []; }).then(function (o) {
      if (no !== urut) return; if (o.length || angka) { gambar(o, I.value.trim()); return; }
      S.textContent = 'Mencari di semua desa...'; return cariTeks(kata, true).then(function (o2) { if (no === urut) gambar(o2, I.value.trim()); });
    }).catch(function () { if (no === urut) S.textContent = 'Data belum bisa dimuat. Periksa koneksi internetmu, lalu coba lagi.'; });
  }
  var t; I.addEventListener('input', function () { clearTimeout(t); t = setTimeout(jalan, 170); }); I.addEventListener('focus', function () { dasar().catch(function () { /* dicoba lagi saat mengetik */ }); }, { once: true });
  I.form.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(t); jalan(); U.hitung('kode pos'); });
  L.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) pilih(+b.getAttribute('data-i')); });
  var q0 = new URLSearchParams(location.search).get('q'); if (q0) { I.value = q0; jalan(); }
  U.amplop(JSON.parse(U.q('#awal').textContent)); U.q('#buka-kab').href = '/kodepos/dki-jakarta/kota-jakarta-pusat/';
  window.__kp = { siap: function () { return S.textContent; } };
})();
