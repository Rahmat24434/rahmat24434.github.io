/* Menampilkan buku bebas hak cipta dari Internet Archive. */
(function () {
  'use strict';
  var U = window.Cabang, $ = U.q, q = new URLSearchParams(location.search), ids = (q.get('id') || '').split(',').filter(function (x) { return /^[\w.-]{3,120}$/.test(x); }).slice(0, 8), w = $('#dunia'), jd = q.get('j') || '', pn = q.get('p') || '';
  if (jd) { $('#jd').textContent = jd; document.title = jd; } if (pn) $('#ket').textContent = pn;
  if (!ids.length) { w.innerHTML = '<div class="kosong"><p>Belum ada buku yang dipilih. <a href="/buku/cari/?dunia=1">Cari di perpustakaan sedunia</a></p></div>'; return; }
  w.innerHTML = '<p class="tunggu">Mencari salinan yang boleh dibaca</p>';
  (function coba(i) {
    if (i >= ids.length) { w.innerHTML = '<div class="kosong"><p><b>Salinan buku ini hanya bisa dipinjam, belum bisa dibaca bebas.</b></p><p><a href="https://archive.org/details/' + ids[0] + '" rel="noopener" target="_blank">Lihat di Internet Archive</a> atau <a href="/buku/cari/?dunia=1&q=' + encodeURIComponent(jd) + '">cari edisi lain</a>.</p></div>'; return; }
    fetch('https://archive.org/metadata/' + ids[i]).then(function (r) { return r.json(); }).then(function (m) {
      if (!m || !m.metadata || m.metadata['access-restricted-item'] === 'true' || m.is_dark) return coba(i + 1);
      var id = ids[i], f = m.files || [], cari = function (re) { return f.filter(function (x) { return re.test(x.format || ''); })[0]; }, pdf = cari(/^(Text PDF|Additional Text PDF|Image Container PDF)$/), ep = cari(/^EPUB$/), t = '';
      if (!jd && m.metadata.title) $('#jd').textContent = [].concat(m.metadata.title)[0];
      [[pdf, 'Unduh PDF'], [ep, 'Unduh EPUB']].forEach(function (x) { if (x[0]) t += '<a class="tb kecil" rel="noopener" href="https://archive.org/download/' + id + '/' + encodeURIComponent(x[0].name) + '">' + x[1] + '</a>'; });
      w.innerHTML = '<iframe src="https://archive.org/embed/' + id + '" title="Halaman buku" allowfullscreen loading="eager"></iframe><div class="baris">' + t + '<a class="tb kecil" target="_blank" rel="noopener" href="https://archive.org/details/' + id + '">Buka di Internet Archive</a></div><p class="bantu">Tekan panah atau geser untuk membalik halaman. Tombol layar penuh ada di pojok kanan bawah pembacanya.</p>';
      U.hitung('buku dunia');
    }).catch(function () { w.innerHTML = '<div class="kosong"><p><b>Internet Archive belum bisa dihubungi.</b></p><p>Muat ulang halaman ini, atau <a rel="noopener" href="https://archive.org/details/' + ids[i] + '">buka langsung di situsnya</a>.</p></div>'; });
  })(0);
})();
