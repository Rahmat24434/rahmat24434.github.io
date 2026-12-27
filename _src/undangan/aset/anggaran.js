/* Anggaran nikah: pembagian awal menurut persentase, lalu catatan perkiraan, yang sudah dibayar, dan jatuh tempo. */
(function () {
  'use strict';
  var C = window.Cabang, q = C.q, aman = C.aman, K = 'undangan-anggaran';
  var AWAL = [['Katering', 40], ['Gedung, tenda, dan kursi', 13], ['Dekorasi', 11], ['Busana dan rias', 10], ['Foto dan video', 7], ['Pembawa acara dan hiburan', 4], ['Undangan dan suvenir', 4], ['Cincin dan seserahan', 5], ['Transportasi dan penginapan', 2], ['Lain-lain dan cadangan', 4]];
  var W = ['#2f7a3f', '#dfb52f', '#c0246a', '#2b6cb0', '#e07b39', '#6b4fa3', '#1aa08e', '#a33b3b', '#6b8e23', '#7c8a80'];
  var S = C.muat(K, null) || { total: 0, undangan: 300, orang: 2, porsi: 0, b: AWAL.map(function (x) { return { n: x[0], p: x[1], a: 0, d: 0, t: '' }; }) };
  function rp(n) { return 'Rp' + Math.round(n || 0).toString().replace(/\B(?=(\d{3})+$)/g, '.'); }
  function angka(s) { return +String(s).replace(/[^\d]/g, '') || 0; }
  function titik(n) { return n ? String(n).replace(/\B(?=(\d{3})+$)/g, '.') : ''; }
  function tamu() { return Math.round((S.undangan || 0) * (S.orang || 0)); }
  function jumlah(k) { return S.b.reduce(function (a, x) { return a + (x[k] || 0); }, 0); }
  function ringkas() {
    var a = jumlah('a'), d = jumlah('d'), s = (S.total || 0) - a;
    q('#ring').innerHTML = '<li><span>Rencana biaya</span><b>' + rp(a) + '</b></li><li><span>Sudah dibayar</span><b>' + rp(d) + '</b></li><li><span>Belum dibayar</span><b>' + rp(Math.max(0, a - d)) + '</b></li>' + (S.total ? '<li' + (s < 0 ? ' class="lebih"' : '') + '><span>' + (s < 0 ? 'Melebihi anggaran' : 'Sisa anggaran') + '</span><b>' + rp(Math.abs(s)) + '</b></li>' : '') + (tamu() ? '<li><span>Perkiraan tamu</span><b>' + titik(tamu()) + ' orang</b></li>' + (a ? '<li><span>Biaya per tamu</span><b>' + rp(a / tamu()) + '</b></li>' : '') : '');
    q('#batang').innerHTML = a ? S.b.map(function (x, i) { return x.a ? '<i style="flex:' + x.a + ';background:' + W[i % W.length] + '" title="' + aman(x.n) + ' ' + Math.round(x.a / a * 100) + '%"></i>' : ''; }).join('') : ''; q('#batang').hidden = !a;
    C.qa('[data-ps]').forEach(function (t) { var x = S.b[+t.getAttribute('data-ps')]; t.textContent = a && x && x.a ? Math.round(x.a / a * 100) + '%' : ''; });
    q('#kaki-a').textContent = rp(a); q('#kaki-d').textContent = rp(d);
    var h = new Date(); h.setHours(0, 0, 0, 0); var dk = S.b.filter(function (x) { return x.t && x.d < x.a; }).sort(function (p, r) { return p.t < r.t ? -1 : 1; }).slice(0, 3).map(function (x) { var n = Math.round((new Date(x.t + 'T00:00') - h) / 864e5); return '<li><b>' + aman(x.n) + '</b>, sisa ' + rp(x.a - x.d) + ', ' + (n < 0 ? 'lewat ' + -n + ' hari' : n === 0 ? 'hari ini' : n + ' hari lagi') + '</li>'; }).join('');
    q('#tempo').innerHTML = dk ? '<h3>Pembayaran terdekat</h3><ul>' + dk + '</ul>' : '';
  }
  function tabel() {
    q('#agr').innerHTML = S.b.map(function (x, i) { return '<tr><td><div class="nm"><i style="background:' + W[i % W.length] + '"></i><input type="text" data-i="' + i + '" data-k="n" value="' + aman(x.n) + '" aria-label="Nama biaya" maxlength="60"></div></td><td class="angka jangan-cetak" data-ps="' + i + '"></td><td class="kn" data-j="Perkiraan"><input type="text" inputmode="numeric" data-i="' + i + '" data-k="a" value="' + titik(x.a) + '" placeholder="0" aria-label="Perkiraan ' + aman(x.n) + '"></td><td class="kn" data-j="Sudah dibayar"><input type="text" inputmode="numeric" data-i="' + i + '" data-k="d" value="' + titik(x.d) + '" placeholder="0" aria-label="Sudah dibayar ' + aman(x.n) + '"></td><td data-j="Jatuh tempo"><input type="date" data-i="' + i + '" data-k="t" value="' + aman(x.t) + '" aria-label="Jatuh tempo ' + aman(x.n) + '"></td><td class="hps jangan-cetak"><button type="button" class="tx-tb" data-hps="' + i + '" aria-label="Hapus ' + aman(x.n) + '">Hapus</button></td></tr>'; }).join('');
    ringkas();
  }
  function bagi() {
    var kat = S.porsi && tamu() ? Math.round(S.porsi * tamu()) : 0, i0 = S.b.map(function (x) { return /kater/i.test(x.n); }).indexOf(true), sisa = S.total - (kat && i0 >= 0 ? kat : 0), jp = S.b.reduce(function (a, x, i) { return a + (kat && i === i0 ? 0 : x.p || 0); }, 0);
    if (!S.total && !kat) { C.roti('Isi anggaran keseluruhan dulu.'); q('#total').focus(); return; }
    if (sisa < 0) { C.roti('Katering saja sudah melebihi anggaran. Kurangi tamu atau harga per porsi.'); sisa = 0; }
    S.b.forEach(function (x, i) { x.a = kat && i === i0 ? kat : S.total ? Math.round(sisa * (x.p || 0) / (jp || 1) / 50000) * 50000 : x.a; }); simpan(); tabel(); C.hitung('anggaran-nikah');
  }
  function simpan() { C.simpan(K, S); }
  ['total', 'undangan', 'orang', 'porsi'].forEach(function (k) { var x = q('#' + k); x.value = k === 'orang' ? S[k] : titik(S[k]); x.addEventListener('input', function () { S[k] = k === 'orang' ? Math.max(0, +x.value || 0) : angka(x.value); if (k !== 'orang') { var p = x.value.length - x.selectionStart; x.value = titik(S[k]); try { x.setSelectionRange(x.value.length - p, x.value.length - p); } catch (e) { /* abaikan */ } } simpan(); ringkas(); }); });
  q('#agr').addEventListener('input', function (e) { var t = e.target, k = t.getAttribute('data-k'), x = S.b[+t.getAttribute('data-i')]; if (!x) return; if (k === 'a' || k === 'd') { x[k] = angka(t.value); var p = t.value.length - t.selectionStart; t.value = titik(x[k]); try { t.setSelectionRange(t.value.length - p, t.value.length - p); } catch (er) { /* abaikan */ } } else x[k] = t.value; simpan(); ringkas(); });
  document.addEventListener('click', function (e) { var t = e.target.closest('button'); if (!t) return; if (t.id === 'bagi') bagi(); else if (t.hasAttribute('data-hps')) { S.b.splice(+t.getAttribute('data-hps'), 1); simpan(); tabel(); } else if (t.id === 'tambah') { S.b.push({ n: '', p: 0, a: 0, d: 0, t: '' }); simpan(); tabel(); C.qa('#agr [data-k=n]').pop().focus(); } else if (t.id === 'cetak') window.print(); else if (t.id === 'csv') C.unduh('anggaran-nikah.csv', '\ufeff' + [['Biaya', 'Perkiraan', 'Sudah dibayar', 'Sisa', 'Jatuh tempo']].concat(S.b.map(function (x) { return [x.n, x.a, x.d, Math.max(0, x.a - x.d), x.t]; }), [['Jumlah', jumlah('a'), jumlah('d'), Math.max(0, jumlah('a') - jumlah('d')), '']]).map(function (r) { return r.map(function (v) { v = String(v); if (/^[=+@-]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }).join(','); }).join('\r\n'), 'text/csv;charset=utf-8'); });
  tabel();
})();
