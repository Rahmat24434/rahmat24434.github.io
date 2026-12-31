(function jalan(n) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/loker/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
/* Latihan interview: pewawancara bertanya, kamu menjawab dengan suara, lalu menilai diri. Rekaman dan catatan tidak meninggalkan perangkat. */
(function () {
  'use strict';
  var U = window.Cabang, S = U.q('#sesi'), F = U.q('#atur'); if (!S || !F) return;
  var KUNCI = 'loker-wawancara', SR = window.SpeechRecognition || window.webkitSpeechRecognition, ANDROID = /android/i.test(navigator.userAgent);
  var D = null, antre = [], ke = 0, hasil = [], atur = {}, jam = null, mulai = 0, lama = 0, rekam = null, aliran = null, url = null, kenali = null, ucapan = '', tahap = '', meter = null, khusus = '';
  var B = U.muat(KUNCI, null) || {}; B.catatan = B.catatan || {}; B.riwayat = B.riwayat || [];
  var K = [['Langsung menjawab yang ditanya', 'Mulai dengan jawabannya di kalimat pertama, baru ceritakan alasannya.'],
    ['Ada contoh kejadian atau angka', 'Siapkan satu kejadian untuk tiap sifat yang kamu sebut. Angka perkiraan boleh, asalkan jujur.'],
    ['Urut dan mudah diikuti', 'Pakai urutan situasi, tugas, tindakan, hasil. Satu kalimat untuk tiap bagian sudah cukup.'],
    ['Nyambung dengan posisi yang dilamar', 'Akhiri jawaban dengan satu kalimat yang menghubungkannya ke pekerjaan ini.'],
    ['Suara jelas dan tidak terburu-buru', 'Tarik napas sebelum mulai, lalu berhenti sebentar di tiap titik.']];
  var PENGISI = { id: ['apa namanya', 'gimana ya', 'seperti itu', 'pokoknya', 'sebenarnya', 'istilahnya', 'apa ya', 'mungkin', 'terus', 'kayak', 'gitu', 'jadi', 'anu', 'ehm', 'em', 'eh'], en: ['you know', 'kind of', 'actually', 'basically', 'i mean', 'maybe', 'like', 'um', 'uh', 'so'] };

  /* ---------- gambar pewawancara, garis tinta di atas lingkaran kuning ---------- */
  var G = 'stroke="#17191c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"', HITAM = 'fill="#17191c"', PUTIH = 'fill="#fff"';
  function muka(y, kiri, kanan) {
    return '<g class="mata" ' + HITAM + '><ellipse cx="' + kiri + '" cy="' + y + '" rx="3.1" ry="3.9"/><ellipse cx="' + kanan + '" cy="' + y + '" rx="3.1" ry="3.9"/></g>' +
      '<path d="M120 ' + (y + 3) + 'l-4 11h6" fill="none" ' + G.replace('"3"', '"2.2"') + '/><path class="mulut-t" d="M110 ' + (y + 23) + 'q10 7 20 0" fill="none" ' + G.replace('"3"', '"2.6"') + '/><ellipse class="mulut-b" cx="120" cy="' + (y + 25) + '" rx="7.5" ry="4.6" ' + HITAM + '/>';
  }
  var ORANG = {
    hrd: ['Bu Ratna', 'HRD', '<path d="M46 214c2-36 34-52 74-52s72 16 74 52z" ' + HITAM + '/><path d="M120 32c-36 0-48 30-46 62 2 30-6 52 8 72 12 16 64 16 76 0 14-20 6-42 8-72 2-32-10-62-46-62z" fill="url(#rw-titik)" ' + G + '/><ellipse cx="120" cy="95" rx="29" ry="36" ' + PUTIH + ' ' + G + '/><path d="M103 82q7-5 13-1M124 81q7-4 13 1" fill="none" ' + G.replace('"3"', '"2.4"') + '/>' + muka(92, 109, 131) + '<path d="M92 158c14 12 42 12 56 0" fill="none" ' + G.replace('"3"', '"2.2"') + '/><circle cx="120" cy="178" r="5" fill="#d3202f"/>'],
    user: ['Pak Dimas', 'calon atasanmu', '<path d="M46 214c2-36 30-50 58-54l16 16 16-16c28 4 56 18 58 54z" ' + HITAM + '/><path d="M107 126v34l13 40 13-40v-34z" ' + PUTIH + ' ' + G + '/><path d="M114 166h12l5 34-11 14-11-14z" fill="#d3202f" ' + G.replace('"3"', '"2.2"') + '/><path d="M86 88c-7-3-9 14 2 16M154 88c7-3 9 14-2 16" ' + PUTIH + ' ' + G.replace('"3"', '"2.4"') + '/><path d="M88 84c0-28 12-40 32-40s32 12 32 40c0 32-13 52-32 52s-32-20-32-52z" ' + PUTIH + ' ' + G + '/><path d="M85 86c-8-36 12-56 40-54 27 1 37 24 30 54-3-13-7-21-15-26-15 6-32 5-43 1-7 6-10 14-12 25z" ' + HITAM + '/><path d="M101 79q7-4 13-1M126 78q7-3 13 1" fill="none" ' + G.replace('"3"', '"2.4"') + '/><g fill="none" ' + G.replace('"3"', '"2.4"') + '><rect x="97" y="85" width="19" height="15" rx="5"/><rect x="124" y="85" width="19" height="15" rx="5"/><path d="M116 91h8"/></g>' + muka(92, 107, 133)],
    en: ['Ms. Clara', 'hiring manager', '<path d="M46 214c2-36 32-52 74-52s72 16 74 52z" ' + PUTIH + ' ' + G + '/><path d="M120 30c-30 0-46 24-46 66 0 18 2 32 6 42h80c4-10 6-24 6-42 0-42-16-66-46-66z" ' + HITAM + '/><path d="M108 126v32l12 14 12-14v-32z" ' + PUTIH + ' ' + G + '/><path d="M104 160l16 40 16-40M104 160l-14 8 12 20M136 160l14 8-12 20" fill="none" ' + G.replace('"3"', '"2.4"') + '/><ellipse cx="120" cy="95" rx="29" ry="37" ' + PUTIH + ' ' + G + '/><path d="M90 88c0-24 14-36 32-34-6 16-17 28-32 34zM121 54c16 0 28 12 29 34-13-6-23-17-29-34z" ' + HITAM + '/><path d="M103 86q6-4 12-1M125 85q6-3 12 1" fill="none" ' + G.replace('"3"', '"2.2"') + '/>' + muka(95, 109, 131) + '<circle cx="90" cy="118" r="3.4" fill="#d3202f"/><circle cx="150" cy="118" r="3.4" fill="#d3202f"/>']
  };
  var nomor = 0;
  function gambar(w, id) {
    var o = ORANG[w], n = ++nomor; // id pola dan potongan harus unik, karena gambar di bagian yang tersembunyi ikut dirujuk
    return '<figure class="rw-orang"' + (id === false ? '' : ' id="orang"') + '><svg viewBox="0 0 240 220" aria-hidden="true"><defs><pattern id="rw-t' + n + '" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#fff"/><circle cx="3.5" cy="3.5" r="1.7" fill="#17191c"/></pattern><clipPath id="rw-m' + n + '"><rect width="240" height="206"/></clipPath></defs><path d="M20 206V108a100 100 0 0 1 200 0v98z" fill="#ffe14a"/><g clip-path="url(#rw-m' + n + ')">' + o[2].replace('url(#rw-titik)', 'url(#rw-t' + n + ')') + '</g><path d="M4 207h232" stroke="var(--tinta)" stroke-width="5"/></svg><figcaption><b>' + o[0] + '</b>, ' + o[1] + '</figcaption></figure>';
  }

  /* ---------- memilih pertanyaan ---------- */
  function acak(a) { a = a.slice(); for (var n = a.length - 1; n > 0; n--) { var r = Math.floor(Math.random() * (n + 1)), t = a[n]; a[n] = a[r]; a[r] = t; } return a; }
  function susun() {
    var n = +atur.jumlah, p = atur.posisi, q = [];
    if (khusus === 'perkenalan') return [{ g: 'buka', i: 0 }];
    function tambah(g, j, tanpaAkhir) {
      var ix = D[g][1].map(function (_, i) { return i; }); if (tanpaAkhir) ix.pop();
      acak(ix.filter(function (i) { return !q.some(function (x) { return x.g === g && x.i === i; }) && !(g === 'buka' && i === 0); })).slice(0, j).forEach(function (i) { q.push({ g: g, i: i }); });
    }
    if (p === 'inggris') { q.push({ g: p, i: 0 }); var ix = []; for (var k = 1; k < D[p][1].length - 1; k++) ix.push(k); acak(ix).slice(0, n - 2).forEach(function (i) { q.push({ g: p, i: i }); }); q.push({ g: p, i: D[p][1].length - 1 }); return q; }
    q.push({ g: 'buka', i: 0 });
    if (n > 8) tambah('buka', 1);
    if (n > 5) tambah('diri', n > 8 && !p ? 2 : 1);
    tambah(atur.keadaan, 1);
    tambah('cerita', n > 8 ? (p ? 2 : 3) : 1);
    if (p) { if (n > 8) tambah('situasi', 1); tambah(p, n > 8 ? 3 : n > 5 ? 2 : 1); } else tambah('situasi', n > 5 ? 2 : 1);
    if (n > 5) tambah('gaji', 1, true);
    q.push({ g: 'gaji', i: D.gaji[1].length - 1 });
    return q;
  }
  function isi(x) { return D[x.g][1][x.i]; }
  function en() { return antre[ke].g === 'inggris'; }
  function siapa(x) { return x.g === 'inggris' ? 'en' : x.g === 'cerita' || x.g === 'situasi' || x.g === atur.posisi ? 'user' : 'hrd'; }

  /* ---------- suara ---------- */
  var pernahKabar = false;
  function ucap(t, lg, selesai) {
    var o = U.q('#orang'), sudah = false, sy = window.speechSynthesis;
    function beres() { if (sudah) return; sudah = true; if (o) o.classList.remove('bicara'); if (selesai) selesai(); }
    if (!sy) return beres();
    sy.cancel();
    function jalan() {
      var v = sy.getVoices().filter(function (x) { return x.lang.replace('_', '-').toLowerCase().indexOf(lg) === 0; })[0];
      if (!v) { if (!pernahKabar) { pernahKabar = true; U.roti('Perangkat ini belum punya suara bahasa ' + (lg === 'id' ? 'Indonesia' : 'Inggris') + '. Pertanyaannya hanya ditampilkan.'); } return beres(); }
      var u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = .97; u.onstart = function () { if (o) o.classList.add('bicara'); }; u.onend = u.onerror = beres; sy.speak(u);
      setTimeout(beres, 2500 + t.length * 110);
    }
    if (sy.getVoices().length) jalan(); else { var t0 = setTimeout(jalan, 900); sy.onvoiceschanged = function () { clearTimeout(t0); sy.onvoiceschanged = null; jalan(); }; }
  }
  function diam() { if (window.speechSynthesis) speechSynthesis.cancel(); var o = U.q('#orang'); if (o) o.classList.remove('bicara'); }
  function mulaiKenali() {
    if (!SR || !atur.teks) return;
    ucapan = ''; var bagian = '';
    try {
      kenali = new SR(); kenali.lang = en() ? 'en-US' : 'id-ID'; kenali.interimResults = true; kenali.continuous = !ANDROID;
      kenali.onresult = function (e) { bagian = ''; var sem = ''; for (var i = 0; i < e.results.length; i++) { if (e.results[i].isFinal) bagian += e.results[i][0].transcript + ' '; else sem += e.results[i][0].transcript; } var l = U.q('#langsung'); if (l) { l.textContent = (ucapan + ' ' + bagian + sem).trim(); l.scrollTop = l.scrollHeight; } };
      kenali.onend = function () { ucapan = (ucapan + ' ' + bagian).trim(); bagian = ''; if (tahap === 'jawab' && kenali) { try { kenali.start(); } catch (er) { /* abaikan */ } } else if (tahap === 'nilai') tulisUcapan(); };
      kenali.onerror = function (e) { if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'network' || e.error === 'language-not-supported') { atur.teks = false; kenali = null; U.roti('Ucapan belum bisa diubah menjadi teks di peramban ini. Latihan tetap jalan.'); var l = U.q('#langsung'); if (l) l.hidden = true; } };
      kenali.start();
    } catch (er) { kenali = null; }
  }
  function mulaiRekam() {
    if (!aliran || !window.MediaRecorder) return;
    var pot = []; try { rekam = new MediaRecorder(aliran); } catch (er) { rekam = null; return; }
    rekam.ondataavailable = function (e) { if (e.data.size) pot.push(e.data); };
    rekam.onstop = function () {
      var p = U.q('#putar'); if (!p || !pot.length) return; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(pot, { type: rekam.mimeType || (atur.rekam === 'video' ? 'video/webm' : 'audio/webm') }));
      var m = document.createElement(atur.rekam === 'video' ? 'video' : 'audio'); m.controls = true; m.playsInline = true; m.src = url; p.innerHTML = ''; p.appendChild(m); p.hidden = false;
    };
    rekam.start(1000);
  }
  function pasangMeter() {
    var m = U.q('#meter'); if (!m || !aliran || !(window.AudioContext || window.webkitAudioContext)) return;
    try {
      var ac = new (window.AudioContext || window.webkitAudioContext)(), an = ac.createAnalyser(), d; an.fftSize = 256; ac.createMediaStreamSource(aliran).connect(an); d = new Uint8Array(an.frequencyBinCount); m.hidden = false;
      meter = { ac: ac, hidup: true }; var bt = U.qa('i', m), me = meter;
      (function gerak() { if (!me.hidup) return; an.getByteTimeDomainData(d); var p = 0; for (var i = 0; i < d.length; i++) p = Math.max(p, Math.abs(d[i] - 128)); p = Math.min(1, p / 60); bt.forEach(function (b, i) { b.style.opacity = i / bt.length < p ? 1 : .22; }); requestAnimationFrame(gerak); })();
    } catch (er) { /* abaikan */ }
  }
  function henti() {
    clearInterval(jam); jam = null; diam(); if (meter) { meter.hidup = false; try { meter.ac.close(); } catch (er) { /* abaikan */ } meter = null; }
    if (kenali) { try { kenali.stop(); } catch (er) { /* abaikan */ } } if (rekam && rekam.state !== 'inactive') rekam.stop();
  }
  function lepas() { henti(); kenali = null; if (aliran) { aliran.getTracks().forEach(function (t) { t.stop(); }); aliran = null; } }

  /* ---------- layar ---------- */
  function wkt(d) { d = Math.round(d); return Math.floor(d / 60) + ':' + ('0' + d % 60).slice(-2); }
  function jamku(t) { return t.replace(':', '<i>:</i>'); }
  function fokus(a) { U.q('#isi').classList.toggle('rw-fokus', a); }
  function ceritaku(x) { if (x.g !== 'cerita') return null; return (U.muat('loker-cerita', []) || []).filter(function (c) { return (c.q || []).indexOf(x.i) >= 0; })[0] || null; }
  function tanya() {
    henti(); tahap = 'tanya'; var x = antre[ke], q = isi(x), c = ceritaku(x);
    S.innerHTML = '<div class="rw"><div class="rw-atas"><p>Pertanyaan ' + (ke + 1) + ' dari ' + antre.length + '</p><ol class="rw-langkah" aria-hidden="true">' + antre.map(function (_, i) { return '<li' + (i < ke ? ' class="lewat"' : i === ke ? ' class="kini"' : '') + '></li>'; }).join('') + '</ol><button type="button" class="tx-tb" id="akhiri">Akhiri</button></div>' +
      '<div class="rw-panggung">' + gambar(siapa(x)) + '<div class="rw-tanya"><h2 id="tanya" tabindex="-1"' + (en() ? ' lang="en"' : '') + '>' + U.aman(q[0]) + '</h2><button type="button" class="tx-tb" id="dengar">Dengarkan pertanyaannya</button></div></div>' +
      (c ? '<p class="catat">Kamu sudah menyiapkan cerita untuk ini: <b>' + U.aman(c.j || 'tanpa judul') + '</b></p>' : '') +
      '<div class="rw-jawab" id="kotak-jawab"><p class="jam" id="jam" role="timer" aria-live="off">' + jamku(wkt(+atur.waktu)) + '</p><div class="baris"><button type="button" class="tb isi" id="jawab">Mulai menjawab</button><button type="button" class="tb" id="lewati">Lihat caranya dulu</button></div><p class="rw-meter" id="meter" hidden aria-hidden="true">' + new Array(19).join('<i></i>') + '</p><p class="rw-langsung" id="langsung" hidden></p>' + (atur.rekam === 'video' ? '<video id="cermin" class="rw-cermin" autoplay muted playsinline hidden></video>' : '') + '</div><div id="nilai" class="rw-nilai" hidden></div></div>';
    U.q('#tanya').focus({ preventScroll: true });
    if (aliran && atur.rekam === 'video') { var v = U.q('#cermin'); v.srcObject = aliran; v.hidden = false; }
    U.q('#dengar').onclick = function () { ucap(q[0], en() ? 'en' : 'id'); };
    U.q('#akhiri').onclick = akhir;
    U.q('#jawab').onclick = function () { if (tahap === 'tanya') jawab(); else nilai(true); };
    U.q('#lewati').onclick = function () { nilai(false); };
    if (atur.bacakan) ucap(q[0], en() ? 'en' : 'id');
  }
  function jawab() {
    diam(); tahap = 'jawab'; mulai = Date.now(); var b = U.q('#jawab'), mx = +atur.waktu; b.textContent = 'Selesai menjawab'; U.q('#lewati').hidden = true; U.q('#kotak-jawab').classList.add('aktif');
    jam = setInterval(function () { var l = (Date.now() - mulai) / 1000, s = mx - l, j = U.q('#jam'); if (!j) return; j.innerHTML = jamku(s >= 0 ? wkt(Math.ceil(s)) : '+' + wkt(-s)); j.classList.toggle('habis', s < 0); }, 250);
    mulaiRekam(); if (aliran) pasangMeter(); if (atur.teks && SR) { U.q('#langsung').hidden = false; U.q('#langsung').textContent = 'Mendengarkan...'; } mulaiKenali();
  }
  function kataUlang(t, lg) {
    var r = [], s = '  ' + t.toLowerCase().replace(/[^a-z0-9'-]+/g, '  ') + '  ';
    PENGISI[lg].forEach(function (p) { var b = s.split(' ' + p.replace(/ /g, '  ') + ' '); if (b.length > 2) r.push([p, b.length - 1]); s = b.join(' _ '); });
    return r.sort(function (x, y) { return y[1] - x[1]; });
  }
  function tulisUcapan() {
    var o = U.q('#ucapan'); if (!o || !atur.teks) return; var t = ucapan.trim(), lg = en() ? 'en' : 'id'; o.hidden = false;
    if (!t) { o.innerHTML = '<h3>Ucapanmu</h3><p>Tidak ada ucapan yang tertangkap. Coba dekatkan mikrofon atau bicara sedikit lebih keras.</p>'; return; }
    var n = t.split(/\s+/).length, kpm = lama > 5 ? Math.round(n / lama * 60) : 0, ul = kataUlang(t, lg), a = U.aman(t);
    ul.forEach(function (x) { a = a.replace(new RegExp('(^|[ ,.])(' + x[0] + ')(?=[ ,.]|$)', 'gi'), '$1<mark>$2</mark>'); });
    o.innerHTML = '<h3>Ucapanmu</h3><p class="kutip"' + (lg === 'en' ? ' lang="en"' : '') + '>' + a + '</p><p>' + (kpm ? '<b>' + kpm + ' kata per menit.</b> ' + (kpm > 170 ? 'Terlalu cepat. Berhentilah sebentar di tiap titik.' : kpm < 85 ? 'Agak pelan. Susun dulu urutannya sebelum mulai bicara.' : 'Kecepatannya enak didengar.') : '') + (ul.length ? ' Kata yang berulang: ' + ul.slice(0, 4).map(function (x) { return x[0] + ' (' + x[1] + ' kali)'; }).join(', ') + '.' : '') + '</p>';
  }
  function nilai(jawabSudah) {
    var x = antre[ke], q = isi(x), kn = x.g + '-' + x.i, c = ceritaku(x); lama = jawabSudah ? (Date.now() - mulai) / 1000 : 0; tahap = 'nilai';
    var kj = U.q('#kotak-jawab'), N = U.q('#nilai');
    var pj = !jawabSudah ? '' : '<p class="rw-lama"><b>' + wkt(lama) + '</b> ' + (lama < 20 ? 'Masih terlalu singkat. Tambahkan satu contoh.' : lama > +atur.waktu + 20 ? 'Mulai kepanjangan. Buang bagian yang tidak menjawab pertanyaannya.' : 'Panjangnya pas.') + '</p>';
    N.innerHTML = pj + '<div id="putar" class="rw-putar" hidden></div><div id="ucapan" hidden></div>' + (c ? '<div class="catat"><b>Ceritamu: ' + U.aman(c.j) + '</b><br>' + U.aman([c.s, c.t, c.a, c.h].filter(Boolean).join(' ')) + '</div>' : '') +
      '<dl class="rw-kunci"><div><dt>Yang dinilai</dt><dd>' + U.aman(q[1]) + '</dd></div><div><dt>Cara menjawab</dt><dd>' + U.aman(q[2]) + '</dd></div><div class="wcr-h"><dt>Hindari</dt><dd>' + U.aman(q[4]) + '</dd></div></dl>' +
      '<p><button type="button" class="tb kecil" id="buka-contoh" aria-expanded="false">Lihat contoh jawaban</button></p><blockquote class="rw-contoh" id="contoh" hidden' + (en() ? ' lang="en"' : '') + '>' + U.aman(q[3]) + '</blockquote>' +
      (jawabSudah ? '<fieldset class="rw-cek"><legend>Centang yang sudah kamu lakukan</legend>' + K.map(function (k, i) { return '<label class="centang"><input type="checkbox" data-k="' + i + '"><span>' + k[0] + '</span></label>'; }).join('') + '</fieldset>' : '') +
      '<label class="isian">Catatan untuk jawaban berikutnya<textarea id="catatan" style="min-height:84px" placeholder="Misalnya: sebut angka 40 nota per hari">' + U.aman(B.catatan[kn] || '') + '</textarea></label>' +
      '<div class="baris"><button type="button" class="tb isi" id="lanjut">' + (ke < antre.length - 1 ? 'Pertanyaan berikutnya' : 'Lihat hasilnya') + '</button><button type="button" class="tb" id="ulangi">' + (jawabSudah ? 'Ulangi jawaban ini' : 'Sekarang coba jawab') + '</button></div>';
    henti(); kj.hidden = true; N.hidden = false; if (jawabSudah && atur.teks && !kenali) tulisUcapan();
    U.q('#buka-contoh').onclick = function () { var o = U.q('#contoh'); o.hidden = !o.hidden; this.setAttribute('aria-expanded', String(!o.hidden)); this.textContent = o.hidden ? 'Lihat contoh jawaban' : 'Sembunyikan contoh jawaban'; };
    U.q('#catatan').oninput = function () { var v = this.value.trim(); if (v) B.catatan[kn] = v; else delete B.catatan[kn]; U.simpan(KUNCI, B); };
    U.q('#ulangi').onclick = function () { tanya(); S.scrollIntoView({ block: 'start' }); };
    U.q('#lanjut').onclick = function () { hasil[ke] = { x: x, lama: lama, k: jawabSudah ? U.qa('[data-k]', N).map(function (a) { return a.checked; }) : null }; ke++; if (ke < antre.length) { tanya(); S.scrollIntoView({ block: 'start' }); } else akhir(); };
    N.scrollIntoView({ block: 'nearest' });
  }
  function akhir() {
    lepas(); fokus(false); tahap = 'akhir'; var ada = hasil.filter(function (h) { return h && h.k; }), jumlah = function (h) { return h.k.filter(Boolean).length; };
    if (!hasil.filter(Boolean).length) { S.hidden = true; F.hidden = false; S.innerHTML = ''; return; }
    var per = K.map(function (_, i) { return ada.filter(function (h) { return h.k[i]; }).length; }), tot = ada.reduce(function (a, h) { return a + jumlah(h); }, 0), rt = ada.length ? tot / ada.length : 0;
    var lemah = per.map(function (n, i) { return [n, i]; }).sort(function (a, b) { return a[0] - b[0]; })[0], ulang = hasil.filter(function (h) { return h && (!h.k || jumlah(h) < 4); });
    if (ada.length) { B.riwayat.push([new Date().toLocaleDateString('sv'), khusus ? 'Perkenalan diri' : atur.posisi ? D[atur.posisi][0] : 'Umum', ada.length, Math.round(rt * 10) / 10]); B.riwayat = B.riwayat.slice(-30); U.simpan(KUNCI, B); }
    var lalu = B.riwayat.slice(0, ada.length ? -1 : undefined).slice(-4).reverse();
    S.innerHTML = '<div class="rw rw-akhir"><h2 id="tanya" tabindex="-1">' + (ada.length ? ada.length + ' pertanyaan terjawab. Rata\u2011rata ' + String(Math.round(rt * 10) / 10).replace('.', ',') + ' dari 5 hal terpenuhi.' : 'Belum ada yang dijawab dengan suara') + '</h2>' +
      (ada.length ? '<div class="dua"><section><h3>Yang sudah kamu lakukan</h3><ul class="rw-batang">' + K.map(function (k, i) { return '<li><span>' + k[0] + '</span><b>' + per[i] + ' dari ' + ada.length + '</b><i style="--p:' + Math.round(per[i] / ada.length * 100) + '%"></i></li>'; }).join('') + '</ul></section><section><h3>' + (lemah[0] < ada.length ? 'Latih ini dulu' : 'Pertahankan') + '</h3><p>' + (lemah[0] < ada.length ? '<b>' + K[lemah[1]][0] + '.</b> ' + K[lemah[1]][1] : 'Semua terpenuhi. Coba tambah jumlah pertanyaan atau ganti posisi supaya tidak hafal urutannya.') + '</p>' + (lalu.length ? '<h3>Latihan sebelumnya</h3><ul class="rw-lalu">' + lalu.map(function (r) { return '<li>' + U.aman(tgl(r[0])) + ', ' + U.aman(r[1]) + ': ' + String(r[3]).replace('.', ',') + ' dari 5</li>'; }).join('') + '</ul>' : '') + '</section></div>' : '<p>Pilih "Mulai menjawab" pada latihan berikutnya supaya terbiasa berbicara, bukan hanya membaca.</p>') +
      '<h3>Pertanyaannya</h3><ol class="rw-daftar">' + hasil.filter(Boolean).map(function (h) { var q = isi(h.x), ct = B.catatan[h.x.g + '-' + h.x.i]; return '<li><b>' + U.aman(q[0]) + '</b><span>' + (h.k ? jumlah(h) + ' dari 5, ' + wkt(h.lama) : 'hanya dibaca') + '</span>' + (ct ? '<p>Catatan: ' + U.aman(ct) + '</p>' : '') + '<p class="cetak-saja">Contoh jawaban: ' + U.aman(q[3]) + '</p></li>'; }).join('') + '</ol>' +
      '<div class="baris jangan-cetak">' + (ulang.length ? '<button type="button" class="tb isi" id="ulang-rendah">Ulangi ' + ulang.length + ' pertanyaan yang belum lancar</button>' : '') + '<button type="button" class="tb' + (ulang.length ? '' : ' isi') + '" id="ulang">Latihan baru</button><button type="button" class="tb" id="cetak">Cetak catatan</button></div></div>';
    U.q('#tanya').focus({ preventScroll: true }); S.scrollIntoView({ block: 'start' });
    U.q('#ulang').onclick = function () { S.hidden = true; S.innerHTML = ''; F.hidden = false; U.q('#rw-siap').scrollIntoView({ block: 'start' }); };
    U.q('#cetak').onclick = function () { document.documentElement.classList.add('cetak-latihan'); window.print(); setTimeout(function () { document.documentElement.classList.remove('cetak-latihan'); }, 500); };
    if (ulang.length) U.q('#ulang-rendah').onclick = function () { antre = ulang.map(function (h) { return h.x; }); masuk(); };
  }
  function tgl(s) { var p = s.split('-'); return +p[2] + ' ' + ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'][p[1] - 1]; }
  function masuk() {
    function jalan() { ke = 0; hasil = []; F.hidden = true; S.hidden = false; fokus(true); tanya(); S.scrollIntoView({ block: 'start' }); U.hitung('latihan interview'); }
    if (atur.rekam === 'tidak' || aliran) return jalan();
    if (!navigator.mediaDevices || !window.MediaRecorder) { U.roti('Peramban ini belum bisa merekam. Latihan tetap jalan.'); atur.rekam = 'tidak'; return jalan(); }
    navigator.mediaDevices.getUserMedia({ audio: true, video: atur.rekam === 'video' ? { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } : false }).then(function (s) { aliran = s; jalan(); }, function () { U.roti('Izin ' + (atur.rekam === 'video' ? 'kamera' : 'mikrofon') + ' tidak diberikan. Latihan tetap jalan tanpa rekaman.'); atur.rekam = 'tidak'; jalan(); });
  }

  /* ---------- pengaturan ---------- */
  function radio(n) { return U.q('input[name=' + n + ']:checked').value; }
  function pilih(n, v) { var r = U.q('input[name=' + n + '][value="' + v + '"]'); if (r) r.checked = true; }
  function catatRekam() {
    var r = radio('rekam'), t = U.q('#teks'), bentrok = ANDROID && r !== 'tidak'; t.disabled = bentrok; if (bentrok) t.checked = false;
    U.q('#ket-rekam').textContent = (r === 'tidak' ? 'Tidak ada yang direkam.' : 'Rekaman hanya ada di halaman ini dan hilang saat ditutup. Tidak ada yang dikirim.') + (bentrok ? ' Di HP Android, mikrofon hanya bisa dipakai untuk salah satu: rekaman atau teks.' : '') + (t.checked ? ' Untuk menulis ucapan, suaramu diproses layanan suara milik pembuat peramban.' : '');
  }
  function tamu() { var t = U.q('#rw-tamu'), p = U.q('#posisi-latih').value; t.innerHTML = p === 'inggris' ? gambar('en', false) + '<p>Ms. Clara bertanya dalam bahasa Inggris.</p>' : gambar('hrd', false) + gambar('user', false) + '<p>Bu Ratna menanyakan tentang dirimu. Pak Dimas menanyakan pengalaman dan pekerjaannya.</p>'; }
  if (SR) U.q('#k-teks').hidden = false;
  var a0 = B.atur || {}; ['keadaan', 'jumlah', 'waktu', 'rekam'].forEach(function (n) { if (a0[n]) pilih(n, a0[n]); }); if (a0.posisi) U.q('#posisi-latih').value = a0.posisi; if (a0.bacakan === false) U.q('#bacakan').checked = false; if (a0.teks && SR) U.q('#teks').checked = true;
  function dariAlamat() {
    var h = (location.hash || '').slice(1).replace(/[^a-z-]/g, ''), s = U.q('#posisi-latih'), k = U.q('#rw-khusus'); khusus = ''; if (k) k.remove();
    if (h === 'lulusan' || h === 'pindah') pilih('keadaan', h); else if (h === 'perkenalan') {
      khusus = h; k = document.createElement('p'); k.id = 'rw-khusus'; k.className = 'catat'; k.innerHTML = 'Latihan ini hanya untuk perkenalan diri. <button type="button" class="tx-tb">Latihan lengkap saja</button>'; F.insertBefore(k, F.firstChild); U.q('button', k).onclick = function () { khusus = ''; k.remove(); };
    } else if (h && s.querySelector('option[value="' + h + '"]')) s.value = h;
  }
  dariAlamat(); window.addEventListener('hashchange', function () { dariAlamat(); tamu(); }); F.addEventListener('change', catatRekam); catatRekam(); U.q('#posisi-latih').addEventListener('change', tamu); tamu();
  F.addEventListener('submit', function (e) {
    e.preventDefault(); atur = { posisi: U.q('#posisi-latih').value, keadaan: radio('keadaan'), jumlah: radio('jumlah'), waktu: radio('waktu'), rekam: radio('rekam'), bacakan: U.q('#bacakan').checked, teks: !!SR && U.q('#teks').checked };
    B.atur = JSON.parse(JSON.stringify(atur)); U.simpan(KUNCI, B);
    (D ? Promise.resolve(D) : fetch(S.getAttribute('data-soal')).then(function (r) { if (!r.ok) throw 0; return r.json(); })).then(function (d) { D = d; antre = susun(); masuk(); }, function () { U.roti('Pertanyaannya belum bisa dimuat. Periksa koneksi internetmu.'); });
  });
  window.addEventListener('pagehide', lepas);
})();
})(0);
