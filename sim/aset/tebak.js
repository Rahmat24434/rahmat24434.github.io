/* Tebak rambu: kuis tanpa batas dan kartu hafalan. */
(function () {
  'use strict';
  var U = window.Cabang, S = window.Sim, w = U.q('#tebak');
  if (w) {
    var skor = { b: 0, n: 0 }, s, jw, kel = 'semua', balikan = w.hasAttribute('data-balik'), terbaik = U.muat('sim-tebak', 0), urut = 0;
    var baru = function () {
      var d = window.SIM_RAMBU.filter(function (r) { return kel === 'semua' || r[1] === kel; }), aw = (w.dataset.awal || '').split(' '); if (!skor.n && aw[0]) d = d.filter(function (r) { return aw.indexOf(r[0]) >= 0; });
      var r = S.pilih(d, 1, function (x) { return 'r:' + x[0]; })[0];
      S.catat('r:' + r[0]); S.simpanCatat(); jw = null; s = S.soalRambu(r, balikan && Math.random() < .3); lukis();
    };
    var lukis = function () {
      var kunci = jw != null; U.q('.rambu-tiang', w).innerHTML = s.h || S.jawaban(s).h.replace(/<svg.*<\/svg>/, function () { return kunci ? S.jawaban(s).h : '<svg class="rb" viewBox="0 0 100 100" role="img" aria-label="Rambu disembunyikan"><rect x="14" y="14" width="72" height="72" rx="8" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="7 6"/></svg>'; });
      U.q('.tanya-rambu', w).textContent = s.q; var t = U.q('.tempat', w); t.replaceChildren(S.opsi(s, jw, kunci, pilih));
      var b = U.q('.tempat-bahas', w); b.innerHTML = kunci ? '<div class="bahas' + (S.betul(s, jw) ? '' : ' x') + '"><p><b>' + (S.betul(s, jw) ? 'Benar.' : 'Belum tepat. Jawabannya: ' + U.aman(S.jawaban(s).t) + '.') + '</b> ' + U.aman(s.p) + '</p></div>' : '';
      U.q('.lanjut', w).hidden = !kunci; U.q('.skor-kecil', w).textContent = skor.n ? 'Benar ' + skor.b + ' dari ' + skor.n + (urut > 2 ? ', ' + urut + ' berturut-turut' : '') + (terbaik > 4 ? '. Terbaik ' + terbaik + ' berturut-turut' : '') : '';
    };
    var pilih = function (i) { jw = i; skor.n++; if (S.betul(s, i)) { skor.b++; urut++; if (urut > terbaik) { terbaik = urut; U.simpan('sim-tebak', terbaik); } } else urut = 0; if (skor.n === 1) U.hitung('SIM tebak rambu'); lukis(); U.q('.lanjut', w).focus({ preventScroll: true }); };
    U.q('.lanjut', w).onclick = function () { baru(); var o = U.q('.opsi button', w); if (o) o.focus({ preventScroll: true }); };
    U.qa('input[name=kel]').forEach(function (r) { r.addEventListener('change', function () { kel = r.value; skor = { b: 0, n: 0 }; urut = 0; baru(); if (window.SimKartu) window.SimKartu(kel); }); });
    baru();
  }

  var k = U.q('#kartu');
  if (k) {
    var D = [], i = 0, buka = false, hafal = U.muat('sim-hafal', {});
    var gambar = function () {
      if (!D.length) { U.q('.kartu-hafal', k).innerHTML = '<h2>Semua kartu di kelompok ini sudah hafal</h2><p>Tekan “Mulai dari awal” untuk mengulang.</p>'; U.q('#sisa-kartu').textContent = '0 kartu tersisa'; return; }
      var r = D[i % D.length]; U.q('.kartu-hafal', k).innerHTML = S.rb(r, buka ? r[2] : '') + (buka ? '<h2>' + U.aman(r[2]) + '</h2><p>' + U.aman(r[3]) + '</p>' : '<p>Ketuk untuk melihat artinya</p>'); U.q('.kartu-hafal', k).setAttribute('aria-label', buka ? r[2] + '. ' + r[3] : 'Kartu rambu. Tekan untuk melihat artinya'); U.q('#sisa-kartu').textContent = D.length + ' kartu tersisa';
    };
    var isi = function (kel) { D = S.acak(window.SIM_RAMBU.filter(function (r) { return (kel === 'semua' || r[1] === kel) && !hafal[r[0]]; })); i = 0; buka = false; gambar(); };
    window.SimKartu = isi;
    U.q('.kartu-hafal', k).addEventListener('click', function () { buka = !buka; gambar(); });
    U.q('#sudah').onclick = function () { if (!D.length) return; hafal[D[i % D.length][0]] = 1; U.simpan('sim-hafal', hafal); D.splice(i % D.length, 1); buka = false; gambar(); };
    U.q('#belum').onclick = function () { i++; buka = false; gambar(); };
    U.q('#ulang-kartu').onclick = function () { hafal = {}; U.simpan('sim-hafal', null); var r = U.q('input[name=kel]:checked'); isi(r ? r.value : 'semua'); };
    isi('semua');
  }
  var rw = U.q('#riwayat'); if (rw) { var h = U.muat('sim-riwayat', [])[0]; if (h) { rw.hidden = false; rw.innerHTML = 'Nilai terakhirmu di latihan ' + (h.v === 'a' ? 'SIM A' : 'SIM C') + ': ' + (+h.n) + '. <a href="/sim/ujian-sim-' + (h.v === 'a' ? 'a' : 'c') + '/">Latihan lagi</a>'; } }
})();
