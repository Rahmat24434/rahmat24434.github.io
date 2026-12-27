/* Toko Buku: saran pencarian, geser rak, rak "lanjutkan membaca", tombol simpan, dan saringan kategori. */
(function () {
  'use strict';
  var d = document, U = window.Cabang, $ = U.q, $$ = U.qa, P = window.Toko = {};
  P.simpanan = function () { return U.muat('buku-rak', { b: {}, s: {} }); }; // b: buku yang dibuka, s: buku yang disimpan
  P.tulis = function (r) { U.simpan('buku-rak', r); };
  P.gambar = function (k, v) { return '/buku/sampul/' + k + '.webp' + (v ? '?v=' + v : ''); };
  P.lama = function (m) { if (m < 60) return m + ' mnt'; var j = m / 60, x = 5 * Math.round(m / 5), a = Math.floor(x / 60), b = x % 60; return j < 4 && b ? a + ' jam ' + b : Math.round(j) + ' jam'; };
  var kat;
  P.katalog = function () { return kat = kat || fetch('/buku/aset/katalog.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { j.peta = {}; j.b.forEach(function (x) { j.peta[x[0]] = x; x.t = rapi(x[1] + ' ' + x[2] + ' ' + x[3]); x.r = rapi(x[8] || ''); }); return j; }).catch(function (e) { kat = null; throw e; }); };
  function rapi(t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  P.rapi = rapi;
  /* istilah yang biasa diketik orang -> kode rak */
  var TOPIK = { detektif: 'det', misteri: 'det', kriminal: 'det', pembunuhan: 'det', petualangan: 'pet', bajak: 'pet', romantis: 'cin', romansa: 'cin', cinta: 'cin', novel: 'nov', klasik: 'nov', anak: 'ank', dongeng: 'ank', remaja: 'ank', horor: 'hor', hantu: 'hor', seram: 'hor', vampir: 'hor', fiksi: 'sfi', ilmiah: 'sfi', robot: 'sfi', luar: 'sfi', angkasa: 'sfi', fantasi: 'fan', mitologi: 'fan', dewa: 'fan', sihir: 'fan', cerpen: 'cpn', pendek: 'cpn', humor: 'hum', lucu: 'hum', drama: 'dra', naskah: 'dra', teater: 'dra', puisi: 'pui', sajak: 'pui', filsafat: 'fil', stoik: 'fil', stoikisme: 'fil', filosofi: 'fil', sejarah: 'sej', perang: 'sej', biografi: 'bio', autobiografi: 'bio', perjalanan: 'jal', alam: 'jal', ekonomi: 'ilm', bisnis: 'ilm', psikologi: 'ilm', sains: 'ilm', pendidikan: 'ilm', agama: 'roh', rohani: 'roh', asia: 'asi', indonesia: 'nus', kalimantan: 'nus', nusantara: 'nus' };
  P.cari = function (j, q, n) {
    var k = rapi(q).split(' ').filter(Boolean); if (!k.length) return [];
    var h = [];
    j.b.forEach(function (x, i) {
      var s = 0, id = rapi(x[1]), as = rapi(x[2]), pn = rapi(x[3]);
      for (var a = 0; a < k.length; a++) {
        var w = k[a], z = 0, re = ' ' + x.t + ' ';
        if (re.indexOf(' ' + w + ' ') >= 0) z = 6; else if (re.indexOf(' ' + w) >= 0) z = 4; else if (w.length > 3 && x.t.indexOf(w) >= 0) z = 2;
        if (TOPIK[w] && x[5].split(' ').indexOf(TOPIK[w]) >= 0) z = Math.max(z, x[5].indexOf(TOPIK[w]) === 0 ? 3 : 1.5);
        if (!z && w.length > 2 && (' ' + x.r).indexOf(' ' + w) >= 0) z = 2.2;
        if (!z) { if (w.length > 4 && dekat(w, x.t)) z = 1.5; else return; }
        s += z;
      }
      var t = k.join(' ');
      if (id === t || as === t) s += 12; else if (id.indexOf(t) === 0 || as.indexOf(t) === 0) s += 6; if (pn.indexOf(t) >= 0) s += 3;
      h.push([s - i / 900, x]);
    });
    h.sort(function (a, b) { return b[0] - a[0]; });
    return h.slice(0, n || 999).map(function (x) { return x[1]; });
  };
  function dekat(w, t) { // salah satu huruf masih dianggap cocok
    return t.split(' ').some(function (v) {
      if (Math.abs(v.length - w.length) > 1 || v[0] !== w[0]) return false;
      var i = 0; while (i < v.length && v[i] === w[i]) i++;
      return v.slice(i + 1) === w.slice(i + 1) || v.slice(i) === w.slice(i + 1) || v.slice(i + 1) === w.slice(i) || (v[i] === w[i + 1] && v[i + 1] === w[i] && v.slice(i + 2) === w.slice(i + 2));
    });
  }
  P.li = function (x, maju, taut) {
    var l = d.createElement('li');
    l.innerHTML = '<a class="bu" href="' + (taut || '/buku/' + x[0] + '/') + '"><span class="sp"><span><img src="' + P.gambar(x[0], x[7]) + '" width="360" height="540" alt="" loading="lazy"></span></span><span class="rl"><span class="hg">Rp0<i>' + P.lama(x[4]) + '</i></span></span><span class="jj"><b>' + U.aman(x[1]) + '</b><small>' + U.aman(x[3]) + '</small>' +
      (maju != null ? '<span class="pj" title="' + Math.round(maju * 100) + '%"><i style="width:' + Math.max(3, Math.round(maju * 100)) + '%"></i></span>' : '') + '</span></a>';
    return l;
  };

  /* saran di kotak cari */
  var i = $('#cr'), u = $('#usul'), pilih = -1;
  if (i && u) {
    var tutup = function () { u.hidden = true; pilih = -1; i.setAttribute('aria-expanded', 'false'); };
    i.setAttribute('role', 'combobox'); i.setAttribute('aria-controls', 'usul'); i.setAttribute('aria-expanded', 'false'); u.setAttribute('role', 'listbox');
    i.addEventListener('focus', function () { P.katalog().catch(function () { /* luring */ }); }, { once: true });
    i.addEventListener('input', function () {
      var q = i.value; if (rapi(q).length < 2) { tutup(); return; }
      P.katalog().then(function (j) {
        if (i.value !== q) return;
        var h = P.cari(j, q, 7);
        u.innerHTML = h.map(function (x) { return '<li role="option"><a href="/buku/' + x[0] + '/"><img src="' + P.gambar(x[0], x[7]) + '" alt="" width="36" height="54"><b>' + U.aman(x[1]) + '</b><span>' + U.aman(x[3]) + ', ' + P.lama(x[4]) + '</span></a></li>'; }).join('') +
          '<li class="lain" role="option"><a href="/buku/cari/?q=' + encodeURIComponent(q) + (h.length ? '' : '&dunia=1') + '">' + (h.length ? 'Lihat semua hasil' : 'Cari di perpustakaan sedunia') + '</a></li>';
        u.hidden = false; pilih = -1; i.setAttribute('aria-expanded', 'true');
      }).catch(tutup);
    });
    i.addEventListener('keydown', function (e) {
      var l = $$('a', u); if (u.hidden || !l.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); pilih = (pilih + (e.key === 'ArrowDown' ? 1 : -1) + l.length + (pilih < 0 && e.key === 'ArrowUp' ? 1 : 0)) % l.length; l.forEach(function (a, n) { a.setAttribute('aria-selected', String(n === pilih)); }); l[pilih].scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter' && pilih >= 0) { e.preventDefault(); location.href = l[pilih].href; } else if (e.key === 'Escape') tutup();
    });
    d.addEventListener('click', function (e) { if (!e.target.closest('.cr')) tutup(); });
  }

  /* panah penggeser rak */
  $$('.rak').forEach(function (r) {
    var b = $('.bk', r), p = $$('.panah button', r); if (!b || !p.length) return;
    function cek() { p[0].disabled = b.scrollLeft < 8; p[1].disabled = b.scrollLeft + b.clientWidth > b.scrollWidth - 8; p[0].parentNode.hidden = p[0].disabled && p[1].disabled; }
    p.forEach(function (t) { t.addEventListener('click', function () { b.scrollBy({ left: t.dataset.g * b.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }); });
    b.addEventListener('scroll', cek, { passive: true }); addEventListener('resize', cek); cek();
  });

  /* lanjutkan membaca */
  var lj = $('#lanjut-isi');
  if (lj) {
    var r0 = P.simpanan(), jalan = Object.keys(r0.b).filter(function (k) { return !r0.b[k].tamat; }).sort(function (a, b) { return r0.b[b].t - r0.b[a].t; }).slice(0, 12);
    if (jalan.length) P.katalog().then(function (j) { jalan.forEach(function (k) { if (j.peta[k]) lj.appendChild(P.li(j.peta[k], r0.b[k].m || 0, '/buku/baca/?b=' + k)); }); $('#lanjut').hidden = !lj.children.length; }).catch(function () { /* luring */ });
  }
  var ac = $('#acak');
  if (ac) ac.addEventListener('click', function () { P.katalog().then(function (j) { var l = j.b.slice(0, 260); location.href = '/buku/' + l[Math.floor(Math.random() * l.length)][0] + '/'; }).catch(function () { U.roti('Daftar buku belum terbuka. Periksa sambungan internet.'); }); });

  /* halaman buku */
  var s = $('#simpan');
  if (s) {
    var k = s.dataset.b, segar = function () { var r = P.simpanan(), ada = !!r.s[k]; s.setAttribute('aria-pressed', String(ada)); $('span', s).textContent = ada ? 'Ada di rakmu' : 'Simpan ke rak'; var x = r.b[k]; if (x) { $('#mulai span').textContent = x.tamat ? 'Baca lagi' : 'Lanjutkan, ' + Math.round((x.m || 0) * 100) + '%'; } };
    s.addEventListener('click', function () { var r = P.simpanan(); if (r.s[k]) delete r.s[k]; else r.s[k] = Date.now(); P.tulis(r); segar(); U.roti(r.s[k] ? 'Disimpan di rakmu.' : 'Dikeluarkan dari rak.'); });
    segar();
    $('#bagi').addEventListener('click', function () { var j = $('h1').textContent, u = location.origin + location.pathname, t = 'Baca gratis: ' + j; if (navigator.share) navigator.share({ title: j, text: t, url: u }).catch(function () { /* dibatalkan */ }); else U.salin(t + '\n' + u, 'Tautan bukunya tersalin.'); });
  }

  /* saringan kategori */
  var kisi = $('#kisi'), ur = $('#urut');
  if (kisi && ur) {
    var semua = $$('li', kisi), asal = semua.slice();
    var terap = function () {
      var c = (($('input[name=tb]:checked') || {}).value || '0-99999').split('-').map(Number), v = ur.value, k = v.replace('-', ''), a = v[0] === '-' ? -1 : 1, l = asal.slice(), n = 0;
      if (v) l.sort(function (x, y) { var p = x.dataset[k], q = y.dataset[k]; return a * (k === 'n' || k === 'p' ? p.localeCompare(q, 'id') : p - q); });
      l.forEach(function (x) { var ya = +x.dataset.m >= c[0] && +x.dataset.m <= c[1]; x.hidden = !ya; if (ya) n++; kisi.appendChild(x); });
      $('#jml').textContent = n ? n + ' buku' : 'Tidak ada buku dengan lama baca itu di rak ini.';
    };
    ur.addEventListener('change', terap); $$('input[name=tb]').forEach(function (x) { x.addEventListener('change', terap); });
  }
})();
