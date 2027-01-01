/* Etalase: cari, saring menurut kelompok, dan urutkan dari yang termurah. Semuanya di halaman ini, tanpa server. */
(function () {
  'use strict';
  var d = document, w = window, K = [].slice.call(d.querySelectorAll('.ks')), J = [].slice.call(d.querySelectorAll('.jalan')), cari = d.getElementById('cari'), urut = d.getElementById('urut'), B = [].slice.call(d.querySelectorAll('[data-saring]')), nihil = d.getElementById('nihil'), hitung = d.getElementById('hitung');
  if (!K.length || !cari) return;
  // kata yang tidak membantu memilih
  var BUANG = { aplikasi: 1, untuk: 1, usaha: 1, android: 1, yang: 1, dan: 1, di: 1, apk: 1, saya: 1, punya: 1, jualan: 1, jual: 1, usahaku: 1, mau: 1, app: 1, software: 1, program: 1 }, kel = '', murah = false;
  var data = K.map(function (x) { return { x: x, rumah: x.parentNode, k: x.getAttribute('data-k'), h: +x.getAttribute('data-h'), inti: x.getAttribute('data-u').split(/[^a-z0-9]+/).filter(Boolean), kata: x.getAttribute('data-c').split(/[^a-z0-9]+/).filter(Boolean) }; });
  // satu jalan tambahan untuk urutan harga; kiosnya dipindah ke sana, bukan disalin
  var satu = d.createElement('section'); satu.className = 'jalan satu'; satu.innerHTML = '<header><h2></h2></header><ul class="ks-deret"></ul><div class="trotoar" aria-hidden="true"></div>'; d.getElementById('jalan').appendChild(satu); var deret = satu.querySelector('ul'), papan = satu.querySelector('h2');
  function token(t) { return t.toLowerCase().split(/[^a-z0-9]+/).filter(function (k) { return k.length > 1 && !BUANG[k]; }); }
  // satu salah ketik masih dikenali untuk kata yang cukup panjang
  function mirip(a, b) { if (Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false; var i = 0; while (i < a.length && a[i] === b[i]) i++; var s = a.slice(i), t = b.slice(i); return s.slice(1) === t.slice(1) || s.slice(1) === t || s === t.slice(1) || (s[0] === t[1] && s[1] === t[0] && s.slice(2) === t.slice(2)); }
  // 4 = kata utamanya (nama atau jenis usaha), 3 = kata kunci persis, 2 = awal kata, 1 = salah ketik
  function cocok(p, k) { if (p.inti.indexOf(k) >= 0) return 4; var i = p.kata.indexOf(k); if (i >= 0) return 3 + .5 / (1 + i); var n = 0; p.inti.concat(p.kata).forEach(function (q) { if (q.indexOf(k) === 0) n = 2; else if (!n && k.length > 4 && mirip(k, q)) n = 1; }); return n; }
  function saring() {
    var T = token(cari.value), H = data.filter(function (p) { return !kel || p.k === kel; }), sendiri = murah || !!T.length, kecil = function (p) { return Math.min.apply(null, p.n); };
    if (T.length) {
      H.forEach(function (p) { p.n = T.map(function (k) { return cocok(p, k); }); p.s = p.n.reduce(function (a, b) { return a + b; }, 0); });
      var semua = H.filter(function (p) { return kecil(p) > 0; }), tepat = semua.filter(function (p) { return kecil(p) > 2; }), lurus = semua.filter(function (p) { return kecil(p) > 1; });
      H = tepat.length ? tepat : lurus.length ? lurus : semua.length ? semua : H.filter(function (p) { return Math.max.apply(null, p.n) > 2; });
    }
    var tampil = new Set(H); data.forEach(function (p) { p.x.hidden = !tampil.has(p); });
    satu.classList.toggle('satu', !sendiri); papan.textContent = T.length ? 'Untuk ' + cari.value.trim().slice(0, 40).toLowerCase() : 'Dari yang termurah';
    data.slice().sort(function (a, b) { return !sendiri ? 0 : murah ? a.h - b.h : tampil.has(b) - tampil.has(a) || (b.s || 0) - (a.s || 0); }).forEach(function (p) { (sendiri ? deret : p.rumah).appendChild(p.x); });
    J.forEach(function (j) { j.hidden = sendiri || !H.some(function (p) { return p.k === j.getAttribute('data-k'); }); }); satu.hidden = !sendiri || !H.length;
    B.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-saring') === kel); }); urut.setAttribute('aria-pressed', murah);
    d.getElementById('jalan').classList.toggle('lengkap', !!(sendiri || kel)); nihil.hidden = !!H.length; hitung.textContent = T.length || kel ? H.length + ' aplikasi cocok' : '';
    if (!H.length) { d.getElementById('nihil-tele').href = 'https://t.me/Radit007x?text=' + encodeURIComponent('Halo, saya mencari aplikasi untuk ' + cari.value.trim() + '.'); }
    return H.length;
  }
  function pilih(k, gulir) { kel = k; saring(); if (gulir) { var r = d.getElementById('rak'), y = r.getBoundingClientRect().top + w.scrollY; if (w.scrollY > y || gulir > 1) w.scrollTo({ top: y, behavior: gulir > 1 ? 'auto' : 'smooth' }); } var b = B.filter(function (x) { return x.getAttribute('data-saring') === k; })[0]; if (b && b.parentNode.scrollWidth > b.parentNode.clientWidth) b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); }
  J.forEach(function (j) { var t = j.querySelector('.ks-lagi'); if (t) t.addEventListener('click', function () { j.classList.add('lengkap'); var x = j.querySelectorAll('.ks')[4]; if (x) x.querySelector('a').focus({ preventScroll: true }); }); });
  var tunda, lapor; cari.addEventListener('input', function () { clearTimeout(tunda); tunda = setTimeout(function () { var n = saring(); clearTimeout(lapor); if (!n) lapor = setTimeout(function () { try { w.goatcounter.count({ path: 'pakai: etalase-belum-ada', title: 'etalase-belum-ada', event: true }); } catch (e) { /* abaikan */ } }, 1500); }, 90); });
  cari.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); cari.blur(); } });
  B.forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-saring'); pilih(k, 1); history.replaceState(null, '', k ? '#' + k : location.pathname); }); });
  urut.addEventListener('click', function () { murah = !murah; saring(); });
  function alamat(awal) { var h = location.hash.slice(1), ada = J.some(function (j) { return j.id === h; }); if (ada) pilih(h, 2); else if (!awal && !h) pilih('', 0); }
  w.addEventListener('hashchange', function () { alamat(); }); var q = new URLSearchParams(location.search).get('cari'); if (q) { cari.value = q.slice(0, 60); saring(); } alamat(true);
})();
