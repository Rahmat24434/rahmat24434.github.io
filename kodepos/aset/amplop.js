/* Mengisi sampul surat: alamat, prangko, dan lima kotak kode pos. */
(function () {
  'use strict';
  var U = window.Cabang, A = U.q('#amplop'); if (!A) return;
  var K = U.qa('.lima i', A), T = U.q('address', A), kini = null;
  U.amplop = function (d) {
    // d: {kode, baris: [..], pulau, gambar, ibu, nama}
    kini = d; var s = String(d.kode || '').split('');
    K.forEach(function (k, i) { var v = s[i] || ''; if (k.textContent !== v) { k.textContent = v; k.classList.remove('ganti'); void k.offsetWidth; k.classList.add('ganti'); } });
    U.q('.lima', A).setAttribute('aria-label', d.kode ? 'Kode pos ' + d.kode : 'Kode pos belum dipilih');
    T.innerHTML = '<span>Kepada Yth.</span><span class="ti"></span>' + d.baris.map(function (b) { return '<span>' + U.aman(b) + '</span>'; }).join('');
    if (d.gambar) { U.q('.prangko .peta', A).setAttribute('d', d.gambar); U.q('.prangko .latar', A).setAttribute('fill', d.warna); U.q('.prangko text', A).textContent = d.nama; U.q('.capos text', A).textContent = d.ibu; }
    U.qa('[data-perlu-kode]').forEach(function (b) { b.disabled = !d.kode || d.kode.length < 5; });
  };
  var s1 = U.q('#salin-kode'), s2 = U.q('#salin-alamat');
  if (s1) s1.onclick = function () { U.salin(kini.kode, 'Kode pos ' + kini.kode + ' tersalin'); };
  if (s2) s2.onclick = function () { U.salin(kini.baris.join(', ') + ' ' + kini.kode, 'Alamat tersalin'); };
  U.kini = function () { return kini; };
})();
