/* Rak saya: sedang dibaca, disimpan, tamat, dan cadangan catatan rak. */
(function () {
  'use strict';
  var d = document, U = window.Cabang, P = window.Toko, $ = U.q, w = $('#rakku');
  function bagian(j, judul, ks, r, maju) {
    if (!ks.length) return;
    var s = d.createElement('section'); s.className = 'rak'; s.innerHTML = '<header><h2>' + judul + '</h2></header><ul class="bk kisi"></ul>'; var u = $('ul', s);
    ks.forEach(function (k) {
      var x = j.peta[k]; if (!x) return; var l = P.li(x, maju ? r.b[k].m || 0 : null, maju ? '/buku/baca/?b=' + k : null), b = d.createElement('button');
      b.type = 'button'; b.className = 'tx-tb'; b.style.cssText = 'margin:2px 0 0 11px;justify-self:start'; b.textContent = 'Keluarkan'; b.setAttribute('aria-label', 'Keluarkan ' + x[1] + ' dari rak');
      b.addEventListener('click', function () { var z = P.simpanan(); delete z.b[k]; delete z.s[k]; P.tulis(z); gambar(); U.roti('Dikeluarkan dari rak.'); }); l.style.gridTemplateRows = 'auto 31px auto 1fr'; l.appendChild(b); u.appendChild(l);
    });
    w.appendChild(s);
  }
  function gambar() {
    P.katalog().then(function (j) {
      var r = P.simpanan(), b = Object.keys(r.b).sort(function (a, c) { return r.b[c].t - r.b[a].t; }); w.textContent = '';
      bagian(j, 'Sedang dibaca', b.filter(function (k) { return !r.b[k].tamat; }), r, true);
      bagian(j, 'Disimpan untuk nanti', Object.keys(r.s).filter(function (k) { return !r.b[k]; }).sort(function (a, c) { return r.s[c] - r.s[a]; }), r);
      bagian(j, 'Sudah tamat', b.filter(function (k) { return r.b[k].tamat; }), r);
      if (!w.children.length) w.innerHTML = '<div class="kosong"><p><b>Rakmu masih kosong.</b></p><p>Buka satu buku, lalu buku itu muncul di sini lengkap dengan halaman terakhirmu. <a href="/buku/#kategori">Pilih dari kategori</a></p></div>';
      $('#pindah').hidden = false;
    }).catch(function () { w.innerHTML = '<div class="kosong"><p>Daftar buku belum bisa dibuka. Periksa sambungan internet lalu muat ulang halaman ini.</p></div>'; });
  }
  $('#cadang').addEventListener('click', function () { U.unduh('rak-buku-urusanku.json', JSON.stringify({ app: 'toko-buku', rak: P.simpanan() }), 'application/json'); });
  $('#pulih').addEventListener('change', function () {
    var f = this.files[0]; this.value = ''; if (!f) return;
    f.text().then(function (t) { var j = JSON.parse(t); if (j.app !== 'toko-buku' || !j.rak || !j.rak.b) throw 0; var r = P.simpanan(); Object.keys(j.rak.b).forEach(function (k) { if (!r.b[k] || r.b[k].t < j.rak.b[k].t) r.b[k] = j.rak.b[k]; }); Object.assign(r.s, j.rak.s || {}); P.tulis(r); gambar(); U.roti('Catatan rak dibuka.'); })
      .catch(function () { U.roti('Berkas ini bukan catatan rak dari Toko Buku.'); });
  });
  gambar();
})();
