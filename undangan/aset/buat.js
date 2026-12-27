/* Pembuat undangan digital. Isian tersimpan di perangkat; tautan jadinya memuat seluruh isi undangan. */
(function () {
  'use strict';
  var C = window.Cabang, U = window.Und, q = C.q, qa = C.qa, aman = C.aman, KUNCI = 'undangan', TEMA = JSON.parse(q('#dt').textContent), PT = {}; TEMA.forEach(function (t) { PT[t.k] = t; });
  var S = C.muat(KUNCI, null) || { v: 1, aktif: '', d: {} }, X = null, tab = 'tema', bingkai = q('#layar'), siapB = false, tundaP = 0, tundaS = 0, lingkup = q('#isian');
  var IK = JSON.parse(q('#di').textContent); function ik(n) { return '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">' + IK[n] + '</svg>'; }
  var ANAK = ['Putri pertama', 'Putri kedua', 'Putri ketiga', 'Putri bungsu', 'Putri tunggal', 'Putri', 'Putra pertama', 'Putra kedua', 'Putra ketiga', 'Putra bungsu', 'Putra tunggal', 'Putra'];

  // ---------- simpanan ----------
  function simpan() { clearTimeout(tundaS); tundaS = setTimeout(function () { X.ubah = Date.now(); if (!C.simpan(KUNCI, S)) C.roti('Penyimpanan browser penuh atau ditutup, isian belum tersimpan.'); namaDaftar(); }, 300); }
  function baru(j, t) { var id = 'u' + Date.now().toString(36), g = -new Date().getTimezoneOffset() / 60; X = S.d[id] = { j: j, t: t || TEMA.filter(function (x) { return x.u.indexOf(j) >= 0; })[0].k, D: { z: g === 8 ? 1 : g === 9 ? 2 : 0, e: U.JENIS[j].e.map(function (n) { return [n]; }) }, tamu: [], pesan: '', ubah: Date.now() }; S.aktif = id; return X; }
  function berisi(x) { var D = x.D; return !!(D.g || D.a && (D.a[0] || D.a[1]) || D.b && (D.b[0] || D.b[1]) || (D.e || []).some(function (e) { return e[1] || e[4]; })); }
  function judul(x) { var J = U.JENIS[x.j]; return J.dua ? [U.siapa(x.D), U.siapaB(x.D)].filter(Boolean).join(' & ') || J.n + ' (kosong)' : J.satu ? J.n + ' ' + (U.siapa(x.D) || '(kosong)') : x.D.g || J.n + ' (kosong)'; }
  function namaDaftar() {
    var s = q('#pilih'), k = Object.keys(S.d).sort(function (a, b) { return S.d[b].ubah - S.d[a].ubah; });
    s.innerHTML = k.map(function (i) { return '<option value="' + i + '"' + (i === S.aktif ? ' selected' : '') + '>' + aman(judul(S.d[i])) + '</option>'; }).join('');
    q('#kelola').hidden = k.length < 2 && !berisi(X);
  }

  // ---------- membaca dan menulis lewat alamat "e.0.4" ----------
  function ambil(p) { var o = X.D; p.split('.').forEach(function (k) { o = o == null ? undefined : o[k]; }); return o == null ? '' : o; }
  function taruh(p, v) { var a = p.split('.'), o = X.D; for (var i = 0; i < a.length - 1; i++) { if (o[a[i]] == null || typeof o[a[i]] !== 'object') o[a[i]] = /^\d+$/.test(a[i + 1]) ? [] : {}; o = o[a[i]]; } o[a[a.length - 1]] = v; }
  var KE = { a: 'dua', b: 'dua', e: 'acara', c: 'cerita', f: 'galeri', h: 'kado', k: 'kado', l: 'siaran', w: 'hadir', r: 'hadir', i: 'tutup', y: 'tutup', p: 'salam', s: 'salam', q: 'kutip', d: 'acara', o: 'salam' };

  // ---------- isian ----------
  function isi(l, p, o) {
    o = o || {}; var v = ambil(p), id = 'f-' + p.replace(/\./g, '-'), a = ' id="' + id + '" data-p="' + p + '"' + (o.m ? ' maxlength="' + o.m + '"' : '') + (o.c ? ' placeholder="' + aman(o.c) + '"' : ''), x;
    if (o.t === 'tgl') x = '<input type="date"' + a + ' value="' + String(v).slice(0, 8).replace(/^(\d{4})(\d\d)(\d\d)$/, '$1-$2-$3') + '">';
    else if (o.t === 'jam') x = '<input type="time"' + a + ' value="' + String(v).replace(/^(\d\d)(\d\d)$/, '$1:$2') + '">';
    else if (o.t === 'baris') x = '<textarea' + a + ' data-baris rows="' + (o.r || 3) + '">' + aman(Array.isArray(v) ? v.join('\n') : v) + '</textarea>';
    else if (o.t === 'teks') x = '<textarea' + a + ' rows="' + (o.r || 3) + '">' + aman(v) + '</textarea>';
    else if (o.t === 'pilih') x = '<select' + a + '>' + o.d.map(function (d) { return '<option value="' + aman(d[0]) + '"' + (String(v) === String(d[0]) ? ' selected' : '') + '>' + aman(d[1]) + '</option>'; }).join('') + '</select>';
    else x = '<input type="' + (o.t || 'text') + '"' + a + (o.im ? ' inputmode="' + o.im + '"' : '') + (o.ac ? ' autocomplete="' + o.ac + '"' : ' autocomplete="off"') + ' value="' + aman(v) + '"' + (o.l ? ' list="' + o.l + '"' : '') + '>';
    return '<label class="isian' + (o.k ? ' ' + o.k : '') + '" for="' + id + '">' + l + x + (o.s ? '<small>' + o.s + '</small>' : '') + '</label>';
  }
  var FOTO = 'Tautan langsung ke gambar. Unggah dulu ke imgbb.com atau postimages.org, lalu salin "Direct link".';
  function orang(k, n, i) {
    return '<fieldset class="orang-f"><legend>' + n + '</legend><div class="bidang">' + isi('Nama lengkap', k + '.0', { m: 90, c: i ? 'Fikri Ramadhan, S.T.' : 'Nurul Hidayah, S.Pd.' }) + isi('Nama panggilan', k + '.1', { m: 24, c: i ? 'Fikri' : 'Nurul', s: 'Tampil besar di sampul' }) + isi('Nama ayah', k + '.2', { m: 80, c: i ? 'Bapak Suryadi' : 'Bapak H. Ahmad Yusuf' }) + isi('Nama ibu', k + '.3', { m: 80, c: i ? 'Ibu Rina Marlina' : 'Ibu Hj. Siti Aminah' }) + isi('Anak ke', k + '.4', { m: 40, l: 'anak', c: i ? 'Putra kedua' : 'Putri pertama' }) + isi('Instagram', k + '.5', { m: 40, c: 'tanpa @' }) + '</div></fieldset>';
  }
  function acaraF(i, n) {
    return '<fieldset class="acara-f" data-ke="' + i + '"><legend>Acara' + (n > 1 ? ' ' + (i + 1) : '') + '</legend><div class="bidang tiga">' + isi('Nama acara', 'e.' + i + '.0', { m: 60, c: U.JENIS[X.j].e[0], k: 'penuh' }) + isi('Tanggal', 'e.' + i + '.1', { t: 'tgl' }) + isi('Mulai', 'e.' + i + '.2', { t: 'jam' }) + isi('Selesai', 'e.' + i + '.3', { t: 'jam', s: 'Kosongkan kalau sampai selesai' }) + '</div><div class="bidang satu">' + isi('Nama tempat', 'e.' + i + '.4', { m: 90, c: 'Gedung Serbaguna Melati' }) + isi('Alamat', 'e.' + i + '.5', { t: 'teks', r: 2, c: 'Jl. Melati No. 20, Kelurahan, Kecamatan' }) + isi('Tautan Google Maps', 'e.' + i + '.6', { t: 'url', c: 'https://maps.app.goo.gl/...', s: 'Boleh kosong. Tombol peta tetap ada dan mencari dari nama tempatnya.' }) + '</div>' + (n > 1 ? '<button type="button" class="tx-tb" data-hapus="e.' + i + '">Hapus acara ini</button>' : '') + '</fieldset>';
  }
  function lipat(id, nama, ket, isiX, buka) { return '<details class="lipat" data-l="' + id + '"' + (buka ? ' open' : '') + '><summary><span>' + nama + '</span><small>' + ket + '</small></summary><div class="lipat-isi">' + isiX + '</div></details>'; }
  function ringkas(v, satuan) { var n = (v || []).filter(function (x) { return Array.isArray(x) ? x.some(Boolean) : x; }).length; return n ? n + ' ' + satuan : 'Belum diisi'; }

  function gambarIsi() {
    var j = X.j, J = U.JENIS[j], D = X.D, buka = {}; qa('details[open]', lingkup).forEach(function (d) { buka[d.getAttribute('data-l')] = 1; }); D.e = D.e && D.e.length ? D.e : [[J.e[0]]];
    var h = '';
    if (J.dua) h += orang('a', 'Mempelai pertama', 0) + '<p class="tukar"><button type="button" class="tb kecil" data-tukar>' + ik('arrow-up-down') + 'Tukar urutan</button></p>' + orang('b', 'Mempelai kedua', 1);
    else if (J.satu) h += '<fieldset class="orang-f"><legend>' + (j === 'ultah' ? 'Yang berulang tahun' : j === 'aqiqah' ? 'Si kecil' : 'Yang dikhitan') + '</legend><div class="bidang">' + isi('Nama lengkap', 'a.0', { m: 90, c: U.CONTOH[j].a[0] }) + isi('Nama panggilan', 'a.1', { m: 24, c: U.CONTOH[j].a[1], s: 'Tampil besar di sampul' }) + (j === 'ultah' ? isi('Umur', 'u', { t: 'number', im: 'numeric', c: '5' }) : isi('Anak ke', 'a.4', { m: 40, l: 'anak', c: 'Putra pertama' })) + (j === 'aqiqah' ? isi('Tanggal lahir', 'a.5', { t: 'tgl' }) + '<label class="isian" for="lj">Jam lahir<input type="time" id="lj" data-lahir value="' + String(ambil('a.5')).slice(8).replace(/^(\d\d)(\d\d)$/, '$1:$2') + '"></label>' : '') + isi('Nama ayah', 'a.2', { m: 80, c: U.CONTOH[j].a[2] }) + isi('Nama ibu', 'a.3', { m: 80, c: U.CONTOH[j].a[3] }) + '</div></fieldset>';
    else h += '<fieldset class="orang-f"><legend>Acaranya</legend><div class="bidang satu">' + isi('Judul acara', 'g', { m: 70, c: J.g }) + isi('Yang mengundang', 'o', { t: 'baris', r: 2, c: U.CONTOH[j].o.join('\n'), s: 'Satu nama per baris' }) + '</div></fieldset>';
    h += D.e.map(function (e, i) { return acaraF(i, D.e.length); }).join('') + '<p class="baris">' + (D.e.length < 5 ? '<button type="button" class="tb kecil" data-tambah="e">' + ik('plus') + 'Tambah acara</button>' : '') + '</p><fieldset class="pil zona"><legend>Zona waktu</legend>' + U.ZONA.map(function (z, i) { return '<label><input type="radio" name="zona" value="' + i + '"' + ((D.z || 0) === i ? ' checked' : '') + '><span>' + z + '</span></label>'; }).join('') + '</fieldset>';
    h += '<h2 class="sub-f">Pelengkap</h2>';
    var sl = Object.keys(U.SALAM).map(function (k) { return [k, U.SALAM[k].n]; });
    h += lipat('kalimat', 'Salam dan kalimat', D.p || D.y ? 'Ditulis sendiri' : U.salam(j, D).a.slice(0, 26) + (U.salam(j, D).a.length > 26 ? '...' : ''), '<div class="bidang satu">' + isi('Gaya salam', 's', { t: 'pilih', d: sl.map(function (x) { return [x[0] === J.salam ? '' : x[0], x[1]]; }) }) + isi('Kalimat pembuka', 'p', { t: 'teks', r: 4, c: U.pembuka(j, Object.assign({}, D, { p: '' })), s: 'Kosongkan untuk memakai kalimat di atas' }) + isi('Kalimat penutup', 'y', { t: 'teks', r: 3, c: U.penutup(j, Object.assign({}, D, { y: '' })) }) + '</div>', buka.kalimat);
    h += lipat('kutip', 'Kutipan atau ayat', D.q && (D.q[0] || D.q[1]) ? D.q[1] || 'Terisi' : 'Belum diisi', '<div class="bidang satu">' + isi('Kutipan', 'q.0', { t: 'teks', r: 3, c: 'Tulis kutipan, ayat, atau pantun pilihanmu' }) + isi('Sumber', 'q.1', { m: 60, c: 'Q.S. Ar-Rum: 21' }) + '</div>' + (J.dua ? '<button type="button" class="tb kecil" data-rujuk>Pakai rujukan Q.S. Ar-Rum: 21</button>' : ''), buka.kutip);
    h += lipat('hadir', 'Konfirmasi kehadiran', D.w ? 'Ke ' + aman(D.w) : 'Belum diisi', '<div class="bidang">' + isi('Nomor WhatsApp penerima', 'w', { t: 'tel', im: 'tel', c: '0812...', s: 'Tamu mengisi formulir pendek, lalu pesannya masuk ke nomor ini' }) + isi('Batas konfirmasi', 'r', { t: 'tgl' }) + '</div>', buka.hadir);
    var c = D.c && D.c.length ? D.c : []; h += J.dua ? lipat('cerita', 'Cerita kami', ringkas(c, 'cerita'), c.map(function (x, i) { return '<div class="ulang"><div class="bidang">' + isi('Waktu', 'c.' + i + '.0', { m: 20, c: '2022' }) + isi('Judul', 'c.' + i + '.1', { m: 50, c: 'Pertama bertemu' }) + '</div>' + isi('Cerita', 'c.' + i + '.2', { t: 'teks', r: 2, c: 'Ceritakan dengan satu atau dua kalimat' }) + '<button type="button" class="tx-tb" data-hapus="c.' + i + '">Hapus</button></div>'; }).join('') + (c.length < 6 ? '<button type="button" class="tb kecil" data-tambah="c">' + ik('plus') + 'Tambah cerita</button>' : ''), buka.cerita) : '';
    h += lipat('foto', 'Foto', ringkas((D.f || []).concat(D.a && D.a[6] || '', D.b && D.b[6] || ''), 'foto'), '<p class="bantu">' + FOTO + '</p><div class="bidang satu">' + (J.dua ? isi('Foto mempelai pertama', 'a.6', { t: 'url', c: 'https://i.ibb.co/.../foto.jpg' }) + isi('Foto mempelai kedua', 'b.6', { t: 'url', c: 'https://i.ibb.co/.../foto.jpg' }) : J.satu ? isi('Foto', 'a.6', { t: 'url', c: 'https://i.ibb.co/.../foto.jpg' }) : '') + isi('Foto lainnya', 'f', { t: 'baris', r: 4, c: 'https://i.ibb.co/.../satu.jpg\nhttps://i.ibb.co/.../dua.jpg', s: 'Satu tautan per baris, paling banyak enam' }) + '</div>', buka.foto);
    var kd = D.h && D.h.length ? D.h : []; h += lipat('kado', 'Tanda kasih', kd.length || D.k ? ringkas(kd, 'rekening') : 'Belum diisi', '<p class="bantu">Siapa pun yang memegang tautannya bisa melihat nomor ini. Isi hanya kalau memang perlu.</p>' + kd.map(function (x, i) { return '<div class="ulang"><div class="bidang tiga">' + isi('Bank atau dompet digital', 'h.' + i + '.0', { m: 30, l: 'bank', c: 'BRI' }) + isi('Nomor', 'h.' + i + '.1', { m: 34, im: 'numeric' }) + isi('Atas nama', 'h.' + i + '.2', { m: 60 }) + '</div><button type="button" class="tx-tb" data-hapus="h.' + i + '">Hapus</button></div>'; }).join('') + (kd.length < 4 ? '<button type="button" class="tb kecil" data-tambah="h">' + ik('plus') + 'Tambah rekening</button>' : '') + '<div class="bidang satu" style="margin-top:14px">' + isi('Alamat kirim kado', 'k', { t: 'teks', r: 2 }) + '</div>', buka.kado);
    h += lipat('siaran', 'Siaran langsung', D.l && D.l[1] ? D.l[0] || 'Terisi' : 'Belum diisi', '<div class="bidang">' + isi('Ditayangkan di', 'l.0', { m: 24, c: 'YouTube' }) + isi('Tautan', 'l.1', { t: 'url', c: 'https://youtube.com/live/...', s: 'YouTube, Instagram, Facebook, TikTok, Zoom, atau Google Meet' }) + '</div>', buka.siaran);
    h += lipat('turut', 'Turut mengundang', ringkas(D.i, 'nama'), isi('Nama', 'i', { t: 'baris', r: 5, c: 'Keluarga besar H. Ahmad Yusuf\nKeluarga besar Suryadi', s: 'Satu nama per baris' }), buka.turut);
    h += lipat('catat', 'Catatan untuk tamu', ringkas(Array.isArray(D.d) ? D.d : D.d ? [D.d] : [], 'baris'), isi('Catatan', 'd', { t: 'baris', r: 3, c: 'Busana bernuansa hijau atau putih\nParkir ada di lapangan sebelah gedung' }), buka.catat);
    var ms = [['', 'Bawaan tema: ' + (MUSIK.filter(function (m) { return m[0] === PT[X.t].m; })[0] || ['', ''])[1]]].concat(MUSIK); h += lipat('musik', 'Musik', D.m === '0' ? 'Tanpa musik' : (MUSIK.filter(function (m) { return m[0] === (D.m || PT[X.t].m); })[0] || ['', ''])[1], '<div class="baris musik-f">' + isi('Lagu', 'm', { t: 'pilih', d: ms }) + '<button type="button" class="tb kecil" data-dengar>' + ik('play') + 'Dengarkan</button></div><p class="bantu">Musik berbunyi setelah tamu menekan Buka undangan, dan bisa dimatikan.</p>', buka.musik);
    h += lipat('huruf', 'Huruf nama', ['Bawaan tema', 'Sambung', 'Berkait', 'Tegak'][D.v || 0], '<fieldset class="pil huruf"><legend class="sr">Huruf nama</legend>' + ['Bawaan tema', 'Sambung', 'Berkait', 'Tegak'].map(function (n, i) { return '<label class="hf' + i + '"><input type="radio" name="huruf" value="' + i + '"' + ((D.v || 0) === i ? ' checked' : '') + '><span>' + (i ? aman(U.siapa(D) || 'Nurul') : n) + '</span></label>'; }).join('') + '</fieldset>', buka.huruf);
    q('#panel-isi').innerHTML = h + '<datalist id="anak">' + ANAK.map(function (x) { return '<option value="' + x + '">'; }).join('') + '</datalist><datalist id="bank">' + ['BRI', 'BCA', 'BNI', 'Mandiri', 'BSI', 'BTN', 'Bank Kalsel', 'DANA', 'GoPay', 'OVO', 'ShopeePay'].map(function (x) { return '<option value="' + x + '">'; }).join('') + '</datalist>';
  }
  var MUSIK = JSON.parse(q('#dm').textContent);

  // ---------- tema ----------
  function gambarTema() {
    qa('[name=jenis]').forEach(function (x) { x.checked = x.value === X.j; });
    var a = TEMA.filter(function (t) { return t.u.indexOf(X.j) >= 0; }), b = TEMA.filter(function (t) { return t.u.indexOf(X.j) < 0; });
    function kotak(t) { return '<li><button type="button" data-tema="' + t.k + '" aria-pressed="' + (t.k === X.t) + '"><img src="/undangan/tema/' + t.k + '.webp" alt="" width="240" height="426" loading="lazy" decoding="async"><b>' + t.n + '</b><small>' + t.a + '</small></button></li>'; }
    q('#tema-cocok').innerHTML = a.map(kotak).join(''); q('#tema-lain').innerHTML = b.map(kotak).join('');
  }

  // ---------- pratinjau ----------
  function bersih() { var D = JSON.parse(JSON.stringify(X.D)); D.e = (D.e || []).filter(function (e) { return e && (e[1] || e[4]); }); if (D.f) D.f = D.f.filter(function (f) { return U.aman(f); }).slice(0, 6); return U.rampingkan(D); }
  function alamatB() { return '/u/' + X.j + '-' + X.t + '/?pratinjau=1'; }
  function tampil(op) {
    clearTimeout(tundaP); tundaP = setTimeout(function () {
      if (bingkai.getAttribute('data-u') !== alamatB()) { bingkai.setAttribute('data-u', alamatB()); siapB = false; bingkai.contentWindow.location.replace(alamatB()); tampil.nanti = op; return; }
      if (!siapB) { tampil.nanti = op; return; } var k = !berisi(X), D = k ? U.CONTOH[X.j] : bersih(); if (k) { D = JSON.parse(JSON.stringify(D)); D.v = X.D.v; D.m = X.D.m; }
      bingkai.contentWindow.postMessage(Object.assign({ D: D, tamu: (X.tamu[0] || {}).n || (X.j === 'ultah' ? 'Naufal' : 'Bapak Budi dan keluarga'), contoh: k }, op || {}), location.origin);
    }, op && op.cepat ? 0 : 260);
  }
  window.addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || !e.data.und) return; if (e.data.und === 'siap') { siapB = true; var n = tampil.nanti; tampil.nanti = null; tampil(Object.assign({ cepat: 1, sampul: 1 }, n && n.ke ? { sampul: 0, buka: 1, ke: n.ke } : {})); } });

  // ---------- tautan dan pesan ----------
  function dasar() { return (location.hostname === 'urusanku.id' ? 'https://urusanku.id' : location.origin) + '/u/' + X.j + '-' + X.t + '/#'; }
  function tautan(n) { return dasar() + (n ? U.tamuKe(n) + '/' : '') + U.kemas(bersih()); }
  function pesanBawaan() {
    var j = X.j, J = U.JENIS[j], D = X.D, s = U.salam(j, D), anak = j === 'ultah' && (+D.u || 0) > 0 && +D.u <= 12, is = (D.s || J.salam) === 'is';
    if (anak) return 'Halo *{nama}*!\n\n' + (U.siapa(D) || 'Si kecil') + ' sebentar lagi berumur ' + D.u + ' tahun. Datang ya, kita rayakan bersama!\n\n{tanggal}\n{jam}\n{tempat}\n\nBuka undangannya di sini:\n{tautan}';
    if (j === 'reuni') return 'Halo *{nama}*,\n\nSudah lama tidak berjumpa. Ayo kumpul di *{judul}*!\n\n{tanggal}\n{jam}\n{tempat}\n\nInfo lengkapnya:\n{tautan}\n\nSampai jumpa!';
    return 'Kepada Yth.\n*{nama}*\n\n' + (is ? s.a + '\n\n' : s === U.SALAM.um ? '' : s.a + '\n\n') + 'Tanpa mengurangi rasa hormat, kami mengundang ' + U.ANDA + ' untuk hadir di acara ' + (J.dua || J.satu ? J.n.toLowerCase() + (j === 'ultah' ? ' ' : j === 'khitan' ? ' putra kami' : j === 'aqiqah' ? ' putra/putri kami' : ' kami') : 'kami') + ':\n\n*{judul}*\n{tanggal}\n{jam}\n{tempat}\n\nUndangan lengkapnya bisa dibuka di sini:\n{tautan}\n\nKehadiran dan doa ' + U.ANDA + ' sangat berarti bagi kami. Terima kasih.' + (is ? '\n\n' + s.z : '');
  }
  function pesan(n) {
    var D = X.D, e = (D.e || []).filter(function (x) { return x[1] || x[4]; }), J = U.JENIS[X.j], satu = {}; e.forEach(function (x) { satu[x[1]] = 1; });
    var tg = Object.keys(satu).length > 1 ? e.map(function (x) { return x[0] + ': ' + U.tglTeks(x[1]); }).join('\n') : e[0] ? U.tglTeks(e[0][1]) : '', jm = e.length > 1 ? e.map(function (x) { return x[0] + ': ' + U.jamTeks(x, D.z).replace(/^Pukul /, 'pukul '); }).join('\n') : e[0] ? U.jamTeks(e[0], D.z) : '', tp = e.map(function (x) { return x[4]; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join('\n');
    var P = { nama: n || U.ANDA, tautan: tautan(n), tanggal: tg, jam: jm, tempat: tp, judul: U.namaBesar(X.j, D).join(' & ') };
    return (X.pesan || pesanBawaan()).replace(/\{(nama|tautan|tanggal|jam|tempat|judul)\}/g, function (a, k) { return P[k]; }).replace(/\n{3,}/g, '\n\n').trim();
  }
  function kurang() { var D = X.D, J = U.JENIS[X.j], o = []; if (J.dua) { if (!U.siapa(D) || !U.siapaB(D)) o.push('nama kedua mempelai'); } else if (J.satu) { if (!U.siapa(D)) o.push('namanya'); } else if (!D.g) o.push('judul acara'); var e = (D.e || [])[0] || []; if (!e[1]) o.push('tanggal'); if (!e[4]) o.push('tempat'); return o; }

  // ---------- tamu ----------
  function urai(t) { return t.split(/\r?\n/).map(function (b) { var m = /(?:\+?62|0)[\s-]?8[\d\s-]{7,14}\d|(?:^|[\s,;\t])8\d{8,11}(?=\D|$)/.exec(b), w = m ? U.wa(m[0]) : ''; var n = (m ? b.replace(m[0], ' ') : b).replace(/[\t;|]+/g, ' ').replace(/\s+/g, ' ').replace(/^[\s,.\-\d)]+(?=\D)/, '').replace(/[\s,\-:]+$/, '').trim(); return n ? { n: n.slice(0, 110), w: w } : null; }).filter(Boolean); }
  function tambahTamu(a) { var ada = {}, m = 0; X.tamu.forEach(function (x) { ada[x.n.toLowerCase() + x.w] = 1; }); a.forEach(function (x) { var k = x.n.toLowerCase() + x.w; if (!ada[k]) { ada[k] = 1; X.tamu.push({ n: x.n, w: x.w }); m++; } }); simpan(); gambarTamu(); C.roti(m ? m + ' tamu ditambahkan' : 'Semua nama itu sudah ada'); if (m) C.hitung('undangan-tamu'); }
  var saring = '', hanya = '';
  function gambarTamu() {
    var k = kurang(), T = X.tamu, kir = T.filter(function (x) { return x.k; }).length; q('#kurang').hidden = !k.length; q('#kurang').innerHTML = 'Belum diisi: ' + k.join(', ') + '. <button type="button" class="tx-tb" data-tab="isi">Lengkapi dulu</button>';
    var u = tautan(''); q('#umum').value = u; q('#panjang').textContent = u.length > 1800 ? 'Tautannya ' + C_ribu(u.length) + ' huruf. Sebagian aplikasi memotong tautan sepanjang ini; ringkas cerita atau kalimatnya.' : '';
    q('#hitung-tamu').textContent = T.length ? kir + ' dari ' + T.length + ' undangan sudah dikirim' : ''; q('#alat-tamu').hidden = !T.length; q('#progres').hidden = !T.length; q('#progres').value = T.length ? kir / T.length : 0;
    var s = saring.toLowerCase(), l = T.map(function (x, i) { return [x, i]; }).filter(function (x) { return (!s || x[0].n.toLowerCase().indexOf(s) >= 0) && (!hanya || !x[0].k); });
    q('#daftar').innerHTML = l.slice(0, 400).map(function (x) { var t = x[0], i = x[1]; return '<li' + (t.k ? ' class="sudah"' : '') + '><div><b>' + aman(t.n) + '</b><small>' + (t.w ? '+' + t.w : 'Tanpa nomor, pilih kontaknya di WhatsApp') + (t.k ? ', dikirim ' + new Date(t.k).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) : '') + '</small></div><button type="button" class="tb kecil' + (t.k ? '' : ' isi') + '" data-kirim="' + i + '">' + ik('send') + (t.k ? 'Kirim lagi' : 'Kirim') + '</button><button type="button" class="tb kecil polos" data-salin1="' + i + '" aria-label="Salin pesan untuk ' + aman(t.n) + '" title="Salin pesan">' + ik('copy') + '</button><button type="button" class="tb kecil polos" data-buang="' + i + '" aria-label="Hapus ' + aman(t.n) + '" title="Hapus">' + ik('x') + '</button></li>'; }).join('') + (l.length > 400 ? '<li class="bantu">Ditampilkan 400 dari ' + l.length + ' nama. Pakai pencarian untuk menemukan yang lain.</li>' : '');
    var p = q('#pesan'); if (document.activeElement !== p) p.value = X.pesan || pesanBawaan(); q('#contoh-pesan').textContent = pesan((T[0] || {}).n || 'Bapak Budi dan keluarga'); q('#pesan-bawaan').hidden = !X.pesan;
  }
  function C_ribu(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.'); }
  function kirim(i) { var t = X.tamu[i]; window.open('https://wa.me/' + (t.w || '') + '?text=' + encodeURIComponent(pesan(t.n)), '_blank', 'noopener'); t.k = Date.now(); simpan(); gambarTamu(); C.hitung('undangan-kirim'); }

  // ---------- QR untuk undangan cetak ----------
  function qr() {
    function jadi() { var u = tautan(''), Q = window.qrcode(0, 'L'); Q.addData(u); Q.make(); var n = Q.getModuleCount(), s = Math.max(6, Math.floor(1000 / (n + 8))), c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = (n + 8) * s; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = '#000'; for (var a = 0; a < n; a++) for (var b = 0; b < n; b++) if (Q.isDark(a, b)) x.fillRect((b + 4) * s, (a + 4) * s, s, s); q('#qr').innerHTML = ''; c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Kode QR undangan'); q('#qr').appendChild(c); var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'tb kecil'; bt.innerHTML = ik('download') + 'Unduh PNG'; bt.onclick = function () { c.toBlob(function (bl) { C.unduh('qr-undangan.png', bl); }); }; q('#qr').appendChild(bt); var p = document.createElement('p'); p.className = 'bantu'; p.textContent = 'Cetak paling kecil 3 cm supaya mudah dipindai. Kalau isi undangan diubah, buat QR yang baru.'; q('#qr').appendChild(p); }
    if (window.qrcode) jadi(); else { var s = document.createElement('script'); s.src = '/alatku/assets/qrcode.js'; s.onload = jadi; document.head.appendChild(s); }
  }

  // ---------- pindah bagian ----------
  function buka(t) { tab = t; qa('[data-panel]').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== t; }); qa('.langkah [data-tab]').forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === t); }); if (t === 'tamu') gambarTamu(); if (t === 'isi') gambarIsi(); if (t === 'tema') gambarTema(); }
  function pindah(t) { buka(t); var a = q('#bengkel').getBoundingClientRect().top; if (a < 0) window.scrollTo(0, window.scrollY + a - 6); }
  function semua() { namaDaftar(); buka(tab); tampil({ sampul: 1 }); }

  // ---------- kejadian ----------
  lingkup.addEventListener('input', function (ev) {
    var t = ev.target, p = t.getAttribute('data-p');
    if (t.id === 'pesan') { X.pesan = t.value === pesanBawaan() ? '' : t.value; simpan(); q('#contoh-pesan').textContent = pesan((X.tamu[0] || {}).n || 'Bapak Budi dan keluarga'); q('#pesan-bawaan').hidden = !X.pesan; return; }
    if (t.id === 'cari-tamu') { saring = t.value.trim(); gambarTamu(); return; }
    if (t.hasAttribute('data-lahir')) { taruh('a.5', String(ambil('a.5')).slice(0, 8) + t.value.replace(':', '')); simpan(); tampil({ ke: 'satu', buka: 1 }); return; }
    if (!p) return; var v = t.value; if (t.type === 'date') { v = v.replace(/-/g, ''); if (p === 'a.5') v += String(ambil('a.5')).slice(8); } else if (t.type === 'time') v = v.replace(':', ''); else if (t.hasAttribute('data-baris')) v = v.split('\n').map(function (x) { return x.trim(); }).filter(Boolean); else if (t.type === 'number') v = Math.max(0, Math.min(150, Math.floor(+v || 0)));
    taruh(p, v); simpan(); var k = p.split('.')[0], ke = KE[k]; if ((k === 'a') && !U.JENIS[X.j].dua) ke = 'satu'; tampil(k === 'g' || k === 'u' || /^[ab]\.1$/.test(p) || k === 'm' ? {} : { ke: ke, buka: 1 });
  });
  lingkup.addEventListener('change', function (ev) {
    var t = ev.target; if (t.name === 'jenis') { ganti(t.value); return; } if (t.name === 'zona') { X.D.z = +t.value; simpan(); tampil({ ke: 'acara', buka: 1 }); } if (t.name === 'huruf') { X.D.v = +t.value; simpan(); tampil(); }
    if (t.id === 'hanya') { hanya = t.checked; gambarTamu(); }
    if (t.getAttribute('data-p') === 's' ) gambarIsi();
    if (/^e\.\d\.6$/.test(t.getAttribute('data-p') || '') && t.value && !U.aman(t.value, 'peta')) C.roti('Tautan peta harus dari Google Maps, Waze, atau Apple Maps.');
    if (t.getAttribute('data-p') === 'l.1' && t.value && !U.aman(t.value, 'siaran')) C.roti('Tautan siaran harus dari YouTube, Instagram, Facebook, TikTok, Zoom, atau Google Meet.');
  });
  function ganti(j) { if (j === X.j) return; if (berisi(X)) { baru(j); C.roti('Undangan ' + U.JENIS[j].n.toLowerCase() + ' baru dibuat. Yang lama tetap tersimpan.'); } else { var D = X.D; X.j = j; X.D = { z: D.z, e: U.JENIS[j].e.map(function (n) { return [n]; }) }; if (PT[X.t].u.indexOf(j) < 0) X.t = TEMA.filter(function (x) { return x.u.indexOf(j) >= 0; })[0].k; X.pesan = ''; } simpan(); semua(); }
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('button,[data-tab]'); if (!t) return; var g = function (a) { return t.getAttribute(a); }, i;
    if (g('data-tab')) { ev.preventDefault(); pindah(g('data-tab')); }
    else if (g('data-tema')) { X.t = g('data-tema'); simpan(); qa('[data-tema]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tema') === X.t); }); tampil({ sampul: 1 }); C.hitung('undangan-tema'); }
    else if (t.hasAttribute('data-tukar')) { var a = X.D.a; X.D.a = X.D.b || []; X.D.b = a || []; simpan(); gambarIsi(); tampil(); }
    else if (g('data-tambah')) { var k = g('data-tambah'); X.D[k] = X.D[k] || []; X.D[k].push(k === 'e' ? ['', (X.D.e[0] || [])[1] || ''] : []); simpan(); gambarIsi(); var f = q('#f-' + k + '-' + (X.D[k].length - 1) + '-0'); if (f) f.focus(); }
    else if (g('data-hapus')) { var h = g('data-hapus').split('.'); X.D[h[0]].splice(+h[1], 1); simpan(); gambarIsi(); tampil(); }
    else if (t.hasAttribute('data-rujuk')) { X.D.q = [X.D.q && X.D.q[0] || '', 'Q.S. Ar-Rum: 21']; simpan(); gambarIsi(); tampil({ ke: 'kutip', buka: 1 }); }
    else if (t.hasAttribute('data-dengar')) dengar(t);
    else if (t.id === 'tambah-tamu') { var x = urai(q('#nama-tamu').value); if (!x.length) { C.roti('Tulis namanya dulu, satu per baris.'); q('#nama-tamu').focus(); } else { q('#nama-tamu').value = ''; tambahTamu(x); } }
    else if (t.id === 'kontak') navigator.contacts.select(['name', 'tel'], { multiple: true }).then(function (r) { tambahTamu(r.map(function (c) { return { n: (c.name || [''])[0] || '', w: U.wa((c.tel || []).filter(function (n) { return U.wa(n); })[0]) }; }).filter(function (c) { return c.n; })); }).catch(function () { /* dibatalkan */ });
    else if ((i = g('data-kirim')) != null) kirim(+i); else if ((i = g('data-salin1')) != null) C.salin(pesan(X.tamu[+i].n), 'Pesan untuk ' + X.tamu[+i].n + ' tersalin');
    else if ((i = g('data-buang')) != null) { var b2 = X.tamu.splice(+i, 1)[0]; simpan(); gambarTamu(); C.roti(b2.n + ' dihapus'); }
    else if (t.id === 'salin-umum') { C.salin(tautan(''), 'Tautan undangan tersalin'); C.hitung('undangan-jadi'); }
    else if (t.id === 'buka-umum') { window.open(tautan(''), '_blank', 'noopener'); C.hitung('undangan-jadi'); }
    else if (t.id === 'pesan-bawaan') { X.pesan = ''; simpan(); q('#pesan').value = pesanBawaan(); gambarTamu(); }
    else if (t.id === 'unduh-csv') C.unduh('daftar-tamu.csv', '\ufeff' + [['Nama', 'WhatsApp', 'Dikirim', 'Tautan']].concat(X.tamu.map(function (x) { return [x.n, x.w ? '+' + x.w : '', x.k ? new Date(x.k).toLocaleString('id-ID') : '', tautan(x.n)]; })).map(function (r) { return r.map(function (v) { v = String(v); if (/^[=+@-]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n'), 'text/csv;charset=utf-8');
    else if (t.id === 'buat-qr') qr();
    else if (t.id === 'lihat-sampul') tampil({ sampul: 1, cepat: 1 });
    else if (t.id === 'lihat' ) { document.body.classList.add('melihat'); q('#tutup-lihat').focus(); } else if (t.id === 'tutup-lihat') { document.body.classList.remove('melihat'); q('#lihat').focus(); }
    else if (t.id === 'baru') { baru(X.j, X.t); simpan(); pindah('isi'); semua(); }
    else if (t.id === 'hapus-u') { if (!t.hasAttribute('data-yakin')) { t.setAttribute('data-yakin', ''); t.lastChild.textContent = 'Tekan lagi untuk menghapus'; setTimeout(function () { t.removeAttribute('data-yakin'); t.lastChild.textContent = 'Hapus'; }, 3500); return; } delete S.d[S.aktif]; var s = Object.keys(S.d); if (s.length) { S.aktif = s[0]; X = S.d[s[0]]; } else baru(X.j, X.t); t.removeAttribute('data-yakin'); t.lastChild.textContent = 'Hapus'; simpan(); semua(); }
    else if (t.id === 'muat-lama') { var m = /\/u\/([a-z]+)-([a-z-]+)\/#(.+)$/.exec(q('#tautan-lama').value.trim()), r = m && U.urai(m[3]); if (!r || !r.D || !U.JENIS[m[1]] || !PT[m[2]]) { C.roti('Tautannya tidak lengkap atau bukan dari urusanku.id/undangan.'); return; } baru(m[1], m[2]); X.D = r.D; X.D.e = X.D.e || []; simpan(); q('#tautan-lama').value = ''; pindah('isi'); semua(); C.roti('Undangan dimuat dan siap diubah'); }
  });
  q('#pilih').addEventListener('change', function () { S.aktif = this.value; X = S.d[S.aktif]; simpan(); semua(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('melihat')) document.body.classList.remove('melihat'); });
  var lagu = null; function dengar(b) { function siap() { if (lagu) { lagu.tutup(); lagu = null; b.innerHTML = ik('play') + 'Dengarkan'; return; } var id = X.D.m || PT[X.t].m; if (id === '0') { C.roti('Pilih lagunya dulu'); return; } lagu = window.UndMusik(id); lagu.mulai(); b.innerHTML = ik('square') + 'Berhenti'; } if (window.UndMusik) siap(); else { var s = document.createElement('script'); s.src = q('#dm').getAttribute('data-src'); s.onload = siap; document.head.appendChild(s); } }
  if (navigator.contacts && navigator.contacts.select) q('#kontak').hidden = false;
  function skala() { var w = q('.hp').clientWidth; if (w) q('.hp').style.setProperty('--sk', w / 390); } window.addEventListener('resize', skala); skala();

  // ---------- mulai ----------
  function dariHash() { var h = location.hash.slice(1), m = /^([a-z]+)(?:-([a-z-]+))?$/.exec(h); if (!m || !U.JENIS[m[1]]) return false; history.replaceState(null, '', location.pathname); var j = m[1], t = PT[m[2]] ? m[2] : ''; if (X && X.j === j) { if (t) X.t = t; } else if (X && !berisi(X)) { X.j = j; X.D = { z: X.D.z, e: U.JENIS[j].e.map(function (n) { return [n]; }) }; X.t = t || TEMA.filter(function (x) { return x.u.indexOf(j) >= 0; })[0].k; X.pesan = ''; } else baru(j, t); if (t) tab = 'isi'; return true; }
  X = S.d[S.aktif] || S.d[Object.keys(S.d)[0]]; if (X && (!U.JENIS[X.j] || !PT[X.t])) { X.t = 'melati'; if (!U.JENIS[X.j]) X.j = 'nikah'; } if (X) S.aktif = Object.keys(S.d).filter(function (k) { return S.d[k] === X; })[0]; if (!dariHash() && !X) baru('nikah'); else if (!X) baru('nikah'); if (tab === 'tema' && berisi(X)) tab = 'isi';
  window.addEventListener('hashchange', function () { if (dariHash()) { simpan(); semua(); } }); semua();
})();
