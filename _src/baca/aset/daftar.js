/* Daftar cerita: saringan jenis, asal, usia, bahasa, dan kata kunci. Pilihan tersimpan di alamat supaya bisa dibagikan. */
(function () {
  'use strict';
  var d = document, B = window.Baca, f = d.getElementById('saring');
  /* tanda "Tamat" untuk cerita yang sudah selesai dibaca di perangkat ini */
  var tamat = {}; B.riwayat().forEach(function (r) { if (r.s) tamat[r.u] = 1; });
  d.querySelectorAll('a.sampul').forEach(function (a) { if (tamat[a.getAttribute('href').split('#')[0]]) a.appendChild(B.el('span', { class: 'tamat', teks: 'Tamat' })); });
  if (!f) return;
  var ul = d.getElementById('daftar'), li = Array.prototype.slice.call(ul.children), asli = li.slice(), jml = d.getElementById('jumlah'), nihil = d.getElementById('nihil'), cari = d.getElementById('cari');
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  li.forEach(function (x) { x._c = ' ' + norm(x.dataset.c); });
  function saring(tulis) {
    var j = f.elements.j.value, p = f.elements.p.value, u = +f.elements.u.value, b = f.elements.b.value, o = f.elements.o.value, q = norm(cari.value).split(' ').filter(Boolean), n = 0;
    var urut = o === 'az' ? asli.slice().sort(function (a, c) { return a.querySelector('b').textContent.localeCompare(c.querySelector('b').textContent, 'id'); }) : o ? asli.slice().sort(function (a, c) { return (a.dataset.n - c.dataset.n) * (o === 'pendek' ? 1 : -1); }) : asli;
    urut.forEach(function (x) {
      var ok = (!j || x.dataset.j.split(' ').indexOf(j) >= 0) && (!p || x.dataset.p === p) && (!u || +x.dataset.u <= u) && (!b || x.dataset.b.split(' ').indexOf(b) >= 0) && q.every(function (k) { return x._c.indexOf(' ' + k) >= 0; });
      x.hidden = !ok; if (ok) n++; ul.appendChild(x);
    });
    jml.textContent = n === asli.length ? n + ' cerita' : n + ' dari ' + asli.length + ' cerita';
    nihil.hidden = n > 0;
    if (tulis) { var s = new URLSearchParams(); if (j) s.set('jenis', j); if (p) s.set('asal', p); if (u) s.set('usia', u); if (b) s.set('bahasa', b); if (cari.value.trim()) s.set('cari', cari.value.trim()); history.replaceState(null, '', location.pathname + (String(s) ? '?' + s : '')); }
  }
  var s = new URLSearchParams(location.search);
  if (s.get('jenis')) { var r = f.querySelector('input[name=j][value="' + s.get('jenis').replace(/[^a-z]/g, '') + '"]'); if (r) r.checked = true; }
  if (s.get('asal')) f.elements.p.value = s.get('asal'); if (s.get('usia')) f.elements.u.value = s.get('usia'); if (s.get('bahasa')) f.elements.b.value = s.get('bahasa');
  if (s.get('cari')) cari.value = s.get('cari');
  if (f.elements.p.selectedIndex < 0) f.elements.p.value = ''; if (f.elements.u.selectedIndex < 0) f.elements.u.value = ''; if (f.elements.b.selectedIndex < 0) f.elements.b.value = '';
  f.addEventListener('input', function () { saring(true); });
  f.addEventListener('submit', function (e) { e.preventDefault(); });
  d.getElementById('reset').addEventListener('click', function () { f.reset(); saring(true); cari.focus(); });
  saring(false);
})();
