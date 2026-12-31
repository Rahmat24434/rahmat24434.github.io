(function jalan(n) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/loker/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
/* Catatan lamaran kerja: disimpan di perangkat, bisa diunduh ke Excel dan dicadangkan. */
(function () {
  'use strict';
  var U = window.Cabang, K = 'loker-catatan', D = U.muat(K, []), L = U.q('#daftar-lamaran'); if (!L) return;
  var ST = [['rencana', 'Akan dilamar'], ['terkirim', 'Terkirim'], ['tes', 'Tes atau psikotes'], ['interview', 'Interview'], ['tawaran', 'Dapat tawaran'], ['diterima', 'Diterima'], ['ditolak', 'Tidak lanjut']], NM = {}; ST.forEach(function (s) { NM[s[0]] = s[1]; });
  var saring = 'semua', dlg = U.q('#ubah'), F = U.q('#form-lamaran'), kini = null;
  var BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function tgl(s) { if (!s) return ''; var a = s.split('-'); return +a[2] + ' ' + BLN[a[1] - 1] + ' ' + a[0]; }
  function selisih(s) { var a = s.split('-'), t = new Date(); return Math.round((new Date(+a[0], a[1] - 1, +a[2]) - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5); }
  function simpan() { if (!U.simpan(K, D)) U.roti('Penyimpanan peramban penuh atau dimatikan.'); gambar(); }
  function ingat(x) {
    if (x.status === 'diterima' || x.status === 'ditolak') return '';
    if (x.tglLanjut) { var n = selisih(x.tglLanjut); if (n < 0) return 'Lewat ' + -n + ' hari: ' + (x.lanjut || 'langkah berikutnya'); if (n === 0) return 'Hari ini: ' + (x.lanjut || 'langkah berikutnya'); if (n <= 3) return n + ' hari lagi: ' + (x.lanjut || 'langkah berikutnya'); return ''; }
    if (x.status === 'terkirim' && x.tgl && selisih(x.tgl) <= -14) return 'Sudah ' + -selisih(x.tgl) + ' hari tanpa kabar. Tanyakan lewat email dengan sopan.';
    return '';
  }
  function gambar() {
    var aktif = D.filter(function (x) { return x.status !== 'diterima' && x.status !== 'ditolak'; }).length, kirim = D.filter(function (x) { return x.status !== 'rencana'; }).length, lanjut = D.filter(function (x) { return /tes|interview|tawaran|diterima/.test(x.status) || x.pernah; }).length;
    U.q('#ringkas').innerHTML = [[D.length, 'lamaran tercatat'], [aktif, 'masih berjalan'], [lanjut, 'dipanggil tes atau interview'], [kirim ? Math.round(lanjut / kirim * 100) + '%' : '0%', 'dipanggil dari yang terkirim']].map(function (x) { return '<div><dt>' + x[1] + '</dt><dd>' + x[0] + '</dd></div>'; }).join('');
    U.q('#ringkas').hidden = !D.length; U.q('#alat-daftar').hidden = !D.length;
    var s = D.filter(function (x) { return saring === 'semua' || (saring === 'aktif' ? x.status !== 'diterima' && x.status !== 'ditolak' : x.status === saring); }).sort(function (a, b) { var p = ingat(a) ? 0 : 1, q = ingat(b) ? 0 : 1; return p - q || (b.tgl || '9').localeCompare(a.tgl || '9') || b.id - a.id; });
    L.innerHTML = s.length ? s.map(function (x) {
      var i = ingat(x);
      return '<li><div><b>' + U.aman(x.posisi || 'Tanpa posisi') + '</b>, ' + U.aman(x.usaha || 'tanpa nama perusahaan') + '<p>' + [x.tgl ? 'Dikirim ' + tgl(x.tgl) : '', x.lewat ? 'lewat ' + U.aman(x.lewat) : '', x.tautan && /^https?:/i.test(x.tautan) ? '<a href="' + U.aman(x.tautan) + '" target="_blank" rel="noopener noreferrer">buka lowongannya</a>' : ''].filter(Boolean).join(', ') + '</p>' + (i ? '<p class="ingat">' + U.aman(i) + '</p>' : x.lanjut ? '<p>' + U.aman(x.lanjut) + (x.tglLanjut ? ', ' + tgl(x.tglLanjut) : '') + '</p>' : '') + (x.catatan ? '<p>' + U.aman(x.catatan) + '</p>' : '') + '</div><div class="baris"><span class="st ' + x.status + '">' + NM[x.status] + '</span><button type="button" class="tx-tb" data-ubah="' + x.id + '">Ubah</button></div></li>';
    }).join('') : '<li class="kosong">' + (D.length ? 'Tidak ada lamaran dengan status ini.' : 'Belum ada catatan. Tambahkan lamaran pertama, lalu perbarui statusnya setiap ada kabar.') + '</li>';
  }
  function buka(x) {
    kini = x || null; F.reset(); U.q('#judul-ubah').textContent = x ? 'Ubah lamaran' : 'Tambah lamaran'; U.q('#hapus').hidden = !x;
    var v = x || { status: 'terkirim', tgl: iso(new Date()) }; ['usaha', 'posisi', 'status', 'tgl', 'lewat', 'tautan', 'lanjut', 'tglLanjut', 'catatan'].forEach(function (k) { F.elements[k].value = v[k] || ''; });
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }
  U.q('#tambah').onclick = function () { buka(); };
  L.addEventListener('click', function (e) { var b = e.target.closest('[data-ubah]'); if (b) buka(D.filter(function (x) { return x.id === +b.getAttribute('data-ubah'); })[0]); });
  F.addEventListener('submit', function (e) {
    e.preventDefault(); var x = kini || { id: Date.now() }; ['usaha', 'posisi', 'status', 'tgl', 'lewat', 'tautan', 'lanjut', 'tglLanjut', 'catatan'].forEach(function (k) { x[k] = F.elements[k].value.trim(); });
    if (!x.usaha && !x.posisi) { U.roti('Isi nama perusahaan atau posisinya.'); return; }
    if (/tes|interview|tawaran|diterima/.test(x.status)) x.pernah = 1; if (!kini) D.push(x); dlg.close(); simpan(); U.roti('Tersimpan di perangkat ini'); U.hitung('catatan lamaran');
  });
  U.q('#batal').onclick = function () { dlg.close(); };
  U.q('#hapus').onclick = function () { var x = kini; D = D.filter(function (y) { return y !== x; }); dlg.close(); simpan(); U.roti('Lamaran dihapus'); };
  U.qa('input[name=saring]').forEach(function (r) { r.addEventListener('change', function () { saring = r.value; gambar(); }); });
  U.q('#unduh-csv').onclick = function () {
    var k = ['Perusahaan', 'Posisi', 'Status', 'Tanggal kirim', 'Lewat', 'Tautan', 'Langkah berikutnya', 'Tanggal langkah', 'Catatan'], a = function (s) { s = String(s || ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
    U.unduh('catatan-lamaran.csv', '\ufeff' + [k.map(a).join(';')].concat(D.map(function (x) { return [x.usaha, x.posisi, NM[x.status], x.tgl, x.lewat, x.tautan, x.lanjut, x.tglLanjut, x.catatan].map(a).join(';'); })).join('\r\n'), 'text/csv;charset=utf-8');
  };
  U.q('#cadang').onclick = function () { U.unduh('cadangan-lamaran.json', JSON.stringify({ jenis: 'loker-catatan', data: D }, null, 1), 'application/json'); };
  U.q('#pulih').onchange = function () {
    var f = this.files[0], s = this; if (!f) return; f.text().then(function (t) {
      var j = JSON.parse(t); if (j.jenis !== 'loker-catatan' || !Array.isArray(j.data)) throw 0; var ada = {}; D.forEach(function (x) { ada[x.id] = 1; }); var n = 0;
      j.data.forEach(function (x) { if (x && x.id && !ada[x.id] && NM[x.status]) { var y = { id: +x.id }; ['usaha', 'posisi', 'status', 'tgl', 'lewat', 'tautan', 'lanjut', 'tglLanjut', 'catatan'].forEach(function (k) { y[k] = String(x[k] || '').slice(0, 2000); }); if (x.pernah) y.pernah = 1; D.push(y); n++; } }); simpan(); U.roti(n + ' lamaran dipulihkan');
    }).catch(function () { U.roti('Berkas itu bukan cadangan catatan lamaran.'); }); s.value = '';
  };
  gambar();
})();
})(0);
