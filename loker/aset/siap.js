(function jalan(n) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/loker/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
/* Siap kerja: membaca kemajuan dari CVku, catatan lamaran, Psikotesku, dan latihan interview di perangkat ini, lalu menyebut langkah berikutnya. */
(function () {
  'use strict';
  var U = window.Cabang, q = U.q, J = q('.sk-jalur'); if (!J) return;
  var HR = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], BL = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'], K = 'siap-kerja';
  function hari(t) { var a = String(t).split('-'); return new Date(+a[0], a[1] - 1, +a[2]); }
  function selisih(t) { var n = new Date(); return Math.round((hari(t) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5); }
  function nama(t) { var d = hari(t); return HR[d.getDay()] + ', ' + d.getDate() + ' ' + BL[d.getMonth()]; }
  function lagi(n) { return n === 0 ? 'hari ini' : n === 1 ? 'besok' : n + ' hari lagi'; }
  function sah(t) { return /^\d{4}-\d\d-\d\d$/.test(t || ''); }
  function riwayat() { var o = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('psikotesku:riwayat:') === 0) (U.muat(k, []) || []).forEach(function (x) { o.push([k.slice(19), x]); }); } } catch (e) { /* abaikan */ } return o; }

  function baca() {
    var H = {}, cv = U.muat('cvku.cv', null), L = U.muat('loker-catatan', []) || [], P = U.muat('psikotesku:program', null), R = riwayat(), I = U.muat('loker-wawancara', null) || {}, D = U.muat('loker-perkenalan', null) || {}, C = U.muat('loker-cerita', []) || [], S = U.muat(K, {}) || {};
    // CV
    var nm = cv && cv.profil && String(cv.profil.nama || '').trim(), isi = cv && ((cv.pengalaman || []).concat(cv.pendidikan || [])).some(function (x) { return x && Object.keys(x).some(function (k) { return typeof x[k] === 'string' && x[k].trim().length > 2; }); });
    H.cv = nm && isi ? [2, 'CV atas nama ' + nm + ' tersimpan di perangkat ini.' + (U.muat('cvku.surat', null) ? ' Surat lamarannya juga sudah ada.' : '')] : nm ? [1, 'CV-mu baru berisi nama. Lengkapi pendidikan atau pengalaman.'] : [0, ''];
    // lamaran
    var aktif = L.filter(function (x) { return x.status !== 'diterima' && x.status !== 'ditolak'; }).length, kirim = L.filter(function (x) { return x.status && x.status !== 'rencana'; }).length;
    H.lamar = kirim ? [2, kirim + ' lamaran terkirim' + (aktif ? ', ' + aktif + ' masih berjalan.' : '.')] : L.length ? [1, L.length + ' lowongan tercatat, belum ada yang dikirim.'] : [0, ''];
    // psikotes
    var n = R.length, sim = R.filter(function (x) { return x[1].paket || /^(simulasi|pabrik|bank|ritel|admin|akhlak|polri|tpa|ist)$/.test(x[0]); }).length;
    if (P && sah(P.tgl) && sah(P.mulai)) {
      var ke = -selisih(P.mulai) + 1, tot = Math.round((hari(P.tgl) - hari(P.mulai)) / 864e5), s = selisih(P.tgl), hb = P.log ? Object.keys(P.log).length : 0;
      H.psikotes = s > 0 ? [hb ? 1 : 1, 'Program latihan hari ke-' + ke + ' dari ' + tot + ', sudah ' + hb + ' hari latihan. Tesnya ' + lagi(s) + '.'] : [2, 'Program latihanmu selesai, ' + hb + ' hari latihan.'];
      H.program = s > 0 && !(P.kini && sah(P.kini.tgl) && selisih(P.kini.tgl) === 0 && P.kini.daftar.every(function (b) { return b.beres; }));
    } else H.psikotes = sim >= 2 || n >= 8 ? [2, n + ' latihan selesai' + (sim ? ', ' + sim + ' di antaranya simulasi.' : '. Coba juga satu simulasi lengkap.')] : n ? [1, n + ' latihan selesai. Coba satu simulasi lengkap.'] : [0, ''];
    // interview
    var lt = (I.riwayat || []).length, kn = D.isi && Object.keys(D.isi.id || {}).filter(function (k) { return String(D.isi.id[k] || '').trim(); }).length >= 3, pt = [];
    if (lt) pt.push(lt + ' kali latihan'); if (kn) pt.push('perkenalan diri sudah disusun'); if (C.length) pt.push(C.length + ' cerita siap dipakai');
    H.interview = lt && kn ? [2, pt.join(', ').replace(/^./, function (c) { return c.toUpperCase(); }) + '.'] : pt.length ? [1, pt.join(', ').replace(/^./, function (c) { return c.toUpperCase(); }) + '.' + (kn ? ' Lanjutkan dengan latihan menjawab.' : ' Susun perkenalan dirimu juga.')] : [0, ''];
    var c = Object.keys(S.cek || {}).filter(function (k) { return S.cek[k]; }).length, m = J.querySelectorAll('[data-cek]').length;
    H.hari = c >= m ? [2, 'Semua sudah siap.'] : c ? [1, c + ' dari ' + m + ' sudah dicentang.'] : [0, ''];
    // jadwal: dari catatan lamaran dan tanggal psikotes
    H.jadwal = L.filter(function (x) { return x.status !== 'diterima' && x.status !== 'ditolak' && sah(x.tglLanjut) && selisih(x.tglLanjut) >= 0; }).map(function (x) { return { n: selisih(x.tglLanjut), t: x.tglLanjut, a: x.lanjut || (x.status === 'interview' ? 'Interview' : x.status === 'tes' ? 'Tes' : 'Langkah berikutnya'), b: x.usaha || '', st: x.status }; });
    if (P && sah(P.tgl) && selisih(P.tgl) >= 0) H.jadwal.push({ n: selisih(P.tgl), t: P.tgl, a: 'Psikotes', b: P.perkiraan ? 'perkiraan' : '', st: 'tes' });
    H.jadwal.sort(function (a, z) { return a.n - z.n; });
    return H;
  }

  function gambar() {
    var H = baca(), urut = ['cv', 'lamar', 'psikotes', 'interview', 'hari'], ada = urut.some(function (k) { return H[k][0]; });
    urut.forEach(function (k) {
      var b = q('#sk-' + k), t = q('.sk-tanda', b); b.classList.toggle('beres', H[k][0] === 2); b.classList.toggle('jalan', H[k][0] === 1);
      q('span', t).textContent = ['Belum', 'Berjalan', 'Selesai'][H[k][0]];
      var x = q('.sk-data', b); if (H[k][1]) { if (!x) { x = document.createElement('p'); x.className = 'sk-data'; q('.sk-ket', b).after(x); } x.textContent = H[k][1]; } else if (x) x.remove();
    });
    // langkah berikutnya: jadwal yang dekat didahulukan, lalu langkah pertama yang belum beres
    var d = H.jadwal[0], L = { cv: ['buat CV', '/cvku/buat-cv/', 'Buka pembuat CV', ''], lamar: ['cari lowongan', '/loker/#cari', 'Cari di kotamu', 'CV-mu sudah siap dikirim.'], psikotes: ['latihan psikotes', '/psikotesku/program-latihan/', 'Buat program latihan', 'Sambil menunggu panggilan, siapkan tesnya.'], interview: ['latihan interview', H.interview[0] ? '/loker/latihan-interview/' : '/loker/perkenalan-diri/', H.interview[0] ? 'Mulai latihan' : 'Susun perkenalan diri', 'Perkenalan diri hampir selalu menjadi pertanyaan pertama.'], hari: ['siapkan hari-H', '#sk-hari', 'Buka daftar periksa', 'Centang malam sebelumnya.'] }, N = null, al = '';
    if (H.cv[0] === 1) L.cv = ['lengkapi CV', '/cvku/buat-cv/', 'Lanjutkan CV', 'Pendidikan atau pengalamannya belum terisi.'];
    if (H.program) L.psikotes = ['latihan psikotes hari ini', '/psikotesku/program-latihan/', 'Buka latihan hari ini', H.psikotes[1]];
    if (d && d.n <= 1) { N = L.hari; al = d.a + (d.b ? ' di ' + d.b : '') + ' ' + lagi(d.n) + '.'; } else if (d && d.n <= 7 && d.st === 'interview') { N = L.interview; al = d.a + (d.b ? ' di ' + d.b : '') + ' ' + lagi(d.n) + '.'; } else if (H.program) N = L.psikotes;
    else { var k = urut.filter(function (x) { return H[x][0] < 2 && !(x === 'hari'); })[0]; N = k ? L[k] : L.hari; }
    q('#sk-kini').innerHTML = 'Langkahmu berikutnya: <mark></mark>'; q('#sk-kini mark').textContent = N[0]; var a = q('#sk-buka'); a.href = N[1]; a.textContent = N[2]; q('#sk-alasan').textContent = al || (ada ? N[3] : 'Lima langkah dari CV sampai hari interview. Kemajuanmu terisi sendiri.');
    var j = q('#sk-jadwal'); j.hidden = !H.jadwal.length; q('ul', j).innerHTML = H.jadwal.slice(0, 4).map(function (x) { return '<li><b>' + U.aman(x.a) + '</b>' + (x.b ? ', ' + U.aman(x.b) : '') + '<span>' + nama(x.t) + ', ' + lagi(x.n) + '</span></li>'; }).join('');
  }

  var S0 = U.muat(K, {}) || {}; S0.cek = S0.cek || {};
  J.querySelectorAll('[data-cek]').forEach(function (x) { x.checked = !!S0.cek[x.getAttribute('data-cek')]; });
  J.addEventListener('change', function (e) { var k = e.target.getAttribute('data-cek'); if (k == null) return; S0.cek[k] = e.target.checked; U.simpan(K, S0); gambar(); });
  gambar();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') gambar(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) gambar(); });
})();
})(0);
