/* Pembuat soal bersama: rambu acak, marka, bank soal, dan persepsi bahaya. Butuh SIM_RAMBU, SIM_MARKA, SIM_SOAL, SIM_BAHAYA bila dipakai. */
(function () {
  'use strict';
  var U = window.Cabang, A = window.Adegan, S = window.Sim = {};
  var REAKSI = ['Rem sampai berhenti', 'Kurangi kecepatan', 'Pertahankan kecepatan'];
  S.REAKSI = REAKSI;
  S.acak = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  S.rb = function (r, judul) { return '<svg class="rb" viewBox="0 0 100 100"' + (judul ? ' role="img" aria-label="' + U.aman(judul) + '"' : ' role="img" aria-label="Gambar rambu"') + '>' + r[4] + '</svg>'; };
  /* yang jarang muncul didahulukan supaya latihan tidak berulang */
  var seri = U.muat('sim-lihat', {});
  S.pilih = function (daftar, n, id) { return daftar.map(function (x) { return [(seri[id(x)] || 0) + Math.random() * .95, x]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, n).map(function (x) { return x[1]; }); };
  S.catat = function (id) { seri[id] = (seri[id] || 0) + 1; };
  S.simpanCatat = function () { U.simpan('sim-lihat', seri); };
  S.isiAdegan = function (s, v) {
    var R = window.SIM_RAMBU || [], B = window.SIM_ISYARAT || {}, o = {}, k;
    for (k in s) o[k] = s[k];
    o.o = (s.o || []).map(function (b) {
      var n = {}, q; for (q in b) n[q] = b[q];
      if (b.j === 'kamu') { n.j = v === 'a' ? 'mobil' : 'motor'; n.w = '#ffc20e'; n.helm = '#ffc20e'; n.baju = '#2b2f33'; }
      if (b.j === 'rambu') { var r = R.filter(function (x) { return x[0] === b.r; })[0]; n.isi = r ? r[4] : B[b.r] || ''; }
      return n;
    });
    return o;
  };
  S.soalBahaya = function (x, v) {
    var s = S.isiAdegan(x[4], v); s.alt = x[3];
    return { id: 'b:' + x[0], bag: 'bahaya', q: 'Perhatikan gambarnya. Apa yang harus kamu lakukan?', adegan: s, op: REAKSI.map(function (t, i) { return { t: t, b: i === x[2] }; }), p: x[3] + ' ' + x[5], d: '' };
  };
  S.soalTeks = function (x) { return { id: 's:' + x[2], bag: x[1] === 'w' ? 'wawasan' : 'pengetahuan', q: x[2], op: S.acak(x[3].map(function (t, i) { return { t: t, b: !i }; })), p: x[4], d: x[5] }; };
  S.soalRambu = function (r, balik) {
    var sama = window.SIM_RAMBU.filter(function (x) { return x[0] !== r[0] && x[1] === r[1] && x[2] !== r[2]; }), inti = r[0].split('-')[0];
    var mirip = S.acak(sama.filter(function (x) { return x[0].split('-')[0] === inti; })).slice(0, 2), lain = mirip.concat(S.acak(sama.filter(function (x) { return mirip.indexOf(x) < 0; }))).slice(0, 3);
    var op = S.acak([{ r: r, b: true }].concat(lain.map(function (x) { return { r: x, b: false }; })));
    return balik ? { id: 'r:' + r[0], bag: 'pengetahuan', q: 'Mana rambu yang berarti “' + r[2] + '”?', gambarOp: true, op: op.map(function (o) { return { h: S.rb(o.r, 'Pilihan gambar rambu'), t: o.r[2], b: o.b }; }), p: r[3], d: 'PM 13/2014' }
      : { id: 'r:' + r[0], bag: 'pengetahuan', q: 'Apa arti rambu ini?', h: S.rb(r), op: op.map(function (o) { return { t: o.r[2], b: o.b }; }), p: r[3], d: 'PM 13/2014' };
  };
  S.soalMarka = function (m) {
    var lain = S.acak(window.SIM_MARKA.filter(function (x) { return x[0] !== m[0]; })).slice(0, 3), s = S.isiAdegan(m[3]); s.alt = 'Gambar marka jalan';
    return { id: 'm:' + m[0], bag: 'pengetahuan', q: 'Marka apa yang terlihat di gambar ini?', h: A.gambar(s), op: S.acak([{ t: m[1], b: true }].concat(lain.map(function (x) { return { t: x[1], b: false }; }))), p: m[2], d: 'PM 34/2014' };
  };
  /* susun soal satu bagian */
  S.susun = function (bag, n, v) {
    var untuk = function (x, i) { return x[i].indexOf(v) >= 0; };
    if (bag === 'bahaya') return S.pilih(window.SIM_BAHAYA.filter(function (x) { return untuk(x, 1); }), n, function (x) { return 'b:' + x[0]; }).map(function (x) { return S.soalBahaya(x, v); });
    var teks = window.SIM_SOAL.filter(function (x) { return untuk(x, 0) && x[1] === (bag === 'wawasan' ? 'w' : 'p'); }), idt = function (x) { return 's:' + x[2]; };
    if (bag === 'wawasan') return S.pilih(teks, n, idt).map(S.soalTeks);
    var nr = Math.round(n * .4), nm = Math.max(1, Math.round(n * .08));
    var utama = window.SIM_RAMBU.filter(function (x) { return x[1] !== 'petunjuk'; }), ptj = window.SIM_RAMBU.filter(function (x) { return x[1] === 'petunjuk'; }), idr = function (x) { return 'r:' + x[0]; }, np = Math.round(nr * .15);
    return S.acak(S.pilih(utama, nr - np, idr).concat(S.pilih(ptj, np, idr)).map(function (r, i) { return S.soalRambu(r, i % 4 === 3); }).concat(S.pilih(window.SIM_MARKA, nm, function (x) { return 'm:' + x[0]; }).map(S.soalMarka), S.pilih(teks, n - nr - nm, idt).map(S.soalTeks)));
  };
  var HF = 'ABCD';
  /* daftar pilihan jawaban */
  S.opsi = function (s, j, kunci, tekan) {
    var ol = document.createElement('ol'); ol.className = 'opsi' + (s.gambarOp ? ' gambar' : '');
    s.op.forEach(function (o, i) {
      var li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', j === i ? 'true' : 'false');
      b.innerHTML = '<span class="hf">' + HF[i] + '</span>' + (o.h || '<span>' + U.aman(o.t) + '</span>'); if (o.h) b.setAttribute('aria-label', 'Pilihan ' + HF[i]);
      if (kunci) { b.disabled = true; if (o.b) b.className = 'betul'; else if (j === i) b.className = 'keliru'; }
      b.addEventListener('click', function () { tekan(i); }); li.appendChild(b); ol.appendChild(li);
    });
    return ol;
  };
  S.betul = function (s, j) { return j != null && !!s.op[j] && s.op[j].b; };
  S.jawaban = function (s) { return s.op.filter(function (o) { return o.b; })[0]; };
  S.suara = function (t) {
    if (!window.speechSynthesis) return U.roti('Perangkat ini belum bisa membacakan teks.');
    speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t), sv = speechSynthesis.getVoices().filter(function (x) { return /^id/i.test(x.lang); })[0]; u.lang = 'id-ID'; if (sv) u.voice = sv; u.rate = .95; speechSynthesis.speak(u);
  };
})();
