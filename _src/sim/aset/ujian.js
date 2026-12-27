/* Lembar ujian teori SIM: simulasi penuh, ujian cepat, latihan per bagian, dan ulangi yang salah. */
(function () {
  'use strict';
  var U = window.Cabang, S = window.Sim, A = window.Adegan, akar = U.q('#ujian'); if (!akar) return;
  var v = akar.dataset.v, NM = v === 'a' ? 'SIM A' : 'SIM C', BG = { bahaya: 'Persepsi bahaya', wawasan: 'Wawasan', pengetahuan: 'Pengetahuan' };
  var diam = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var awal = U.q('#pilihan'), lembar = U.q('#lembar'), hasil = U.q('#hasil'), T = null, jam = null, main = null;
  var KEND = v === 'a' ? '<svg viewBox="-30 -20 60 40" aria-hidden="true"><g transform="rotate(90) scale(.66)">' : '<svg viewBox="-30 -20 60 40" aria-hidden="true"><g transform="rotate(90) scale(.9)">';

  function kend() { var t = A.gambar({ j: 'lurus', o: [{ j: v === 'a' ? 'mobil' : 'motor', x: 0, y: 0, w: '#ffc20e', helm: '#ffc20e', baju: '#1b1f22' }] }), i = t.indexOf('<g class="bd"'); return KEND + t.slice(i, t.lastIndexOf('</svg>')).replace(/transform="translate\(0 0\) rotate\(0\)"/, '') + '</g></svg>'; }
  function salahLama() { return U.muat('sim-salah-' + v, []); }

  function mulai(mode) {
    var so, waktu = 0, lat = mode.indexOf('latihan') === 0;
    if (mode === 'penuh') { so = S.susun('bahaya', 25, v).concat(S.susun('wawasan', 25, v), S.susun('pengetahuan', 25, v)); waktu = 45 * 60; }
    else if (mode === 'cepat') { so = S.susun('bahaya', 10, v).concat(S.susun('wawasan', 10, v), S.susun('pengetahuan', 10, v)); waktu = 15 * 60; }
    else if (mode === 'salah') { so = kembalikan(salahLama()); lat = true; if (!so.length) return U.roti('Belum ada soal yang salah.'); }
    else so = S.susun(mode.split('-')[1], 20, v);
    so.forEach(function (x) { S.catat(x.id); }); S.simpanCatat();
    T = { mode: mode, lat: lat, so: so, jw: so.map(function () { return null; }), i: 0, waktu: waktu, sisa: waktu, akhir: waktu ? Date.now() + waktu * 1000 : 0, mulai: Date.now() };
    awal.hidden = true; hasil.hidden = true; lembar.hidden = false; U.hitung('SIM ' + mode + ' ' + v);
    clearInterval(jam); if (waktu) jam = setInterval(detik, 500);
    tampil(); lembar.scrollIntoView({ block: 'start' });
  }
  function kembalikan(ids) {
    var o = []; ids.slice(0, 30).forEach(function (id) {
      var k = id.slice(2), x;
      if (id[0] === 'b') { x = SIM_BAHAYA.filter(function (z) { return z[0] === k; })[0]; if (x) o.push(S.soalBahaya(x, v)); }
      if (id[0] === 's') { x = SIM_SOAL.filter(function (z) { return z[2] === k; })[0]; if (x) o.push(S.soalTeks(x)); }
      if (id[0] === 'r') { x = SIM_RAMBU.filter(function (z) { return z[0] === k; })[0]; if (x) o.push(S.soalRambu(x)); }
      if (id[0] === 'm') { x = SIM_MARKA.filter(function (z) { return z[0] === k; })[0]; if (x) o.push(S.soalMarka(x)); }
    }); return S.acak(o);
  }
  function mmss(d) { d = Math.max(0, Math.round(d)); return Math.floor(d / 60) + ':' + ('0' + d % 60).slice(-2); }
  function detik() { if (!T || !T.waktu) return; T.sisa = (T.akhir - Date.now()) / 1000; var e = U.q('#sisa'); if (e) { e.textContent = mmss(T.sisa); e.classList.toggle('dikit', T.sisa < 60); } if (T.sisa <= 0) { U.roti('Waktu habis'); selesai(); } }

  function tampil() {
    var s = T.so[T.i], j = T.jw[T.i], n = T.so.length, kunci = T.lat && j != null, isi = T.jw.filter(function (x) { return x != null; }).length;
    U.q('#maju-isi').style.width = isi / n * 100 + '%'; U.q('#maju-kend').firstChild.style.left = 'calc(' + (isi / n * 100) + '% - ' + (isi / n * 58) + 'px)';
    U.q('#no-soal').textContent = 'Soal ' + (T.i + 1) + ' dari ' + n + ', ' + BG[s.bag].toLowerCase();
    U.q('#sisa').hidden = !T.waktu; if (T.waktu) U.q('#sisa').textContent = mmss(T.sisa);
    var w = U.q('#soal'), g = s.adegan || s.h; w.className = 'soal' + (g ? '' : ' polos'); w.innerHTML = (g ? '<div class="gbr"><div class="bd-adegan"></div></div>' : '') + '<div><h2 tabindex="-1">' + U.aman(s.q) + '</h2><div class="tempat"></div><div class="tempat-bahas" aria-live="polite"></div></div>';
    main = null;
    if (s.adegan) {
      main = A.putar(U.q('.bd-adegan', w), s.adegan, diam);
      var b = document.createElement('div'); b.className = 'baris'; b.innerHTML = '<span class="skor-kecil">Kendaraan kuning adalah kamu</span>' + (diam ? '' : '<button type="button" class="tx-tb">Putar lagi</button>'); if (!diam) U.q('button', b).onclick = function () { main.ulang(); }; U.q('.gbr', w).appendChild(b);
      if (kunci) main.tandai();
    } else if (s.h) U.q('.bd-adegan', w).innerHTML = s.h;
    U.q('.tempat', w).appendChild(S.opsi(s, j, kunci, jawab));
    if (kunci) bahas(U.q('.tempat-bahas', w), s, j);
    U.q('#mundur').disabled = !T.i; U.q('#maju').textContent = T.i === n - 1 ? (T.lat ? 'Lihat hasil' : 'Selesai') : 'Berikutnya';
    var o = U.q('#nomor'); o.innerHTML = T.so.map(function (x, i) { return '<li><button type="button" data-i="' + i + '"' + (T.jw[i] != null ? ' class="isi"' : '') + (i === T.i ? ' aria-current="true"' : '') + '>' + (i + 1) + '</button></li>'; }).join('');
    U.q('#ringkas-nomor').textContent = 'Daftar nomor, ' + isi + ' terjawab';
  }
  function bahas(w, s, j) { var b = S.betul(s, j); w.innerHTML = '<div class="bahas' + (b ? '' : ' x') + '"><p><b>' + (b ? 'Benar.' : 'Belum tepat. Jawabannya: ' + U.aman(S.jawaban(s).t) + '.') + '</b></p><p>' + U.aman(s.p) + '</p>' + (s.d ? '<small>' + U.aman(s.d) + '</small>' : '') + '</div>'; }
  function jawab(i) { if (T.lat && T.jw[T.i] != null) return; T.jw[T.i] = i; tampil(); var b = U.qa('.opsi button', lembar)[i]; if (b && !b.disabled) b.focus(); else if (T.lat) U.q('#maju').focus({ preventScroll: true }); }
  function pindah(i) { if (i < 0 || i >= T.so.length) return; T.i = i; tampil(); var r = lembar.getBoundingClientRect(); if (r.top < -80) lembar.scrollIntoView({ block: 'start' }); }

  function selesai() {
    clearInterval(jam); if (window.speechSynthesis) speechSynthesis.cancel();
    var n = T.so.length, b = 0, per = {}, salah = [];
    T.so.forEach(function (s, i) { var ok = S.betul(s, T.jw[i]); per[s.bag] = per[s.bag] || [0, 0]; per[s.bag][1]++; if (ok) { b++; per[s.bag][0]++; } else salah.push(s.id); });
    var nilai = Math.round(b / n * 100), lulus = nilai >= 70, lama = Math.round((Date.now() - T.mulai) / 1000);
    var ls = salahLama().filter(function (id) { return !T.so.some(function (s) { return s.id === id; }); }); U.simpan('sim-salah-' + v, salah.concat(ls).slice(0, 80));
    if (!T.lat) { var rw = U.muat('sim-riwayat', []); rw.unshift({ v: v, m: T.mode, n: nilai, t: Date.now() }); U.simpan('sim-riwayat', rw.slice(0, 30)); U.hitung('SIM selesai ' + v); }
    lembar.hidden = true; hasil.hidden = false;
    var pap = lulus ? '<svg class="rb" viewBox="0 0 160 110" role="img" aria-label="Lulus, nilai ' + nilai + '"><rect width="160" height="110" rx="12" fill="#00663f"/><rect x="5" y="5" width="150" height="100" rx="8" fill="none" stroke="#fff" stroke-width="2.500"/><text x="80" y="66" text-anchor="middle" font-size="58" font-weight="800" fill="#fff">' + nilai + '</text><text x="80" y="92" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">Lulus</text></svg>'
      : '<svg class="rb" viewBox="0 0 100 100" role="img" aria-label="Belum lulus, nilai ' + nilai + '"><rect x="17.500" y="17.500" width="65" height="65" rx="6" transform="rotate(45 50 50)" fill="#ffc20e"/><rect x="20.600" y="20.600" width="58.800" height="58.800" rx="3.600" transform="rotate(45 50 50)" fill="none" stroke="#111417" stroke-width="2.200"/><text x="50" y="54" text-anchor="middle" font-size="28" font-weight="800" fill="#111417">' + nilai + '</text><text x="50" y="65.500" text-anchor="middle" font-size="7.600" font-weight="700" fill="#111417">Belum lulus</text></svg>';
    hasil.innerHTML = '<div class="nilai">' + pap + '<div><h2 tabindex="-1">' + (lulus ? 'Nilaimu ' + nilai + ', sudah di atas batas 70' : 'Nilaimu ' + nilai + ', batas lulusnya 70') + '</h2><p>Benar ' + b + ' dari ' + n + ' soal dalam ' + mmss(lama) + '.</p><table class="tb1"><tbody>' + Object.keys(per).map(function (k) { return '<tr><th scope="row">' + BG[k] + '</th><td class="kn">' + per[k][0] + ' dari ' + per[k][1] + '</td></tr>'; }).join('') + '</tbody></table><div class="baris"><button type="button" class="tb isi" data-mode="' + T.mode + '">Coba lagi</button>' + (salah.length ? '<button type="button" class="tb" data-mode="salah">Ulangi yang salah</button>' : '') + '<button type="button" class="tb" id="bagikan">Salin hasil</button><button type="button" class="tb" id="ke-awal">Pilih latihan lain</button></div><p class="bantu" style="margin-top:14px">Latihan ini gratis. Kalau membantu, kamu bisa <a href="https://saweria.co/raditsalju" rel="noopener" data-stat="saweria">mentraktir kopi lewat Saweria</a>.</p></div></div>' +
      '<section class="bagian"><header><h2>' + (salah.length ? 'Pembahasan soal yang salah' : 'Semua jawabanmu benar') + '</h2></header><ol class="ulasan"></ol>' + (salah.length < n ? '<p><button type="button" class="tb" id="semua">Tampilkan semua soal</button></p>' : '') + '</section>';
    ulas(false); var h = U.q('h2', hasil); hasil.scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true });
    U.q('#bagikan').onclick = function () { U.salin('Nilai latihan ujian teori ' + NM + ' saya ' + nilai + ' dari 100. Coba juga di https://urusanku.id/sim/ujian-sim-' + v + '/', 'Hasil tersalin'); };
    U.q('#ke-awal').onclick = function () { hasil.hidden = true; awal.hidden = false; tombolSalah(); awal.scrollIntoView({ block: 'start' }); };
    var sm = U.q('#semua'); if (sm) sm.onclick = function () { ulas(true); sm.remove(); };
  }
  function ulas(semua) {
    U.q('.ulasan', hasil).innerHTML = T.so.map(function (s, i) {
      var j = T.jw[i], ok = S.betul(s, j); if (ok && !semua) return '';
      var g = s.adegan ? A.gambar(s.adegan, { tanda: true }) : s.h || (s.gambarOp ? S.jawaban(s).h : '');
      return '<li' + (g ? '' : ' class="tanpa"') + '>' + (g ? '<div>' + g + '</div>' : '') + '<div><h3>' + (i + 1) + '. ' + U.aman(s.q) + '</h3><p class="jb ' + (ok ? 'b' : 's') + '">Jawabanmu: ' + (j == null ? 'tidak dijawab' : s.gambarOp ? 'rambu ' + U.aman(s.op[j].t.toLowerCase()) : U.aman(s.op[j].t)) + '</p>' + (ok ? '' : '<p class="jb b">Yang benar: ' + U.aman(S.jawaban(s).t) + '</p>') + '<p>' + U.aman(s.p) + '</p></div></li>';
    }).join('');
  }
  function tombolSalah() { var n = salahLama().length, b = U.q('#baris-salah'); if (b) { b.hidden = !n; U.q('#jml-salah').textContent = n; } }

  U.q('#maju-kend').innerHTML = kend(); tombolSalah();
  akar.addEventListener('click', function (e) { var b = e.target.closest('[data-mode]'); if (b) mulai(b.dataset.mode); var k = e.target.closest('#nomor button'); if (k) pindah(+k.dataset.i); });
  U.q('#mundur').onclick = function () { pindah(T.i - 1); };
  var yakin = U.q('#yakin');
  function usai() { var k = T.jw.filter(function (x) { return x == null; }).length; if (k && !T.lat) { U.q('#yakin-isi').textContent = 'Masih ada ' + k + ' soal yang belum dijawab. Soal kosong dihitung salah.'; yakin.showModal ? yakin.showModal() : selesai(); } else selesai(); }
  U.q('#maju').onclick = function () { if (T.i === T.so.length - 1) usai(); else pindah(T.i + 1); };
  U.q('#sudahi').onclick = usai;
  U.q('#yakin-ya').onclick = function () { yakin.close(); selesai(); }; U.q('#yakin-tidak').onclick = function () { yakin.close(); var i = T.jw.indexOf(null); if (i >= 0) pindah(i); };
  U.q('#bacakan').onclick = function () { var s = T.so[T.i]; S.suara(s.q + '. ' + (s.adegan ? s.adegan.alt + ' ' : '') + s.op.map(function (o, i) { return 'ABCD'[i] + '. ' + (o.h ? '' : o.t); }).join('. ')); };
  document.addEventListener('keydown', function (e) {
    if (!T || lembar.hidden || e.ctrlKey || e.metaKey || e.altKey || yakin.open) return; var k = e.key.toLowerCase(), i = 'abcd'.indexOf(k) >= 0 ? 'abcd'.indexOf(k) : '1234'.indexOf(k);
    if (k.length === 1 && i >= 0 && i < T.so[T.i].op.length) { e.preventDefault(); jawab(i); } else if (k === 'arrowright') pindah(T.i + 1); else if (k === 'arrowleft') pindah(T.i - 1);
  });
  var m = /[?&]mode=([\w-]+)/.exec(location.search); if (m && /^(penuh|cepat|latihan-(bahaya|wawasan|pengetahuan))$/.test(m[1])) mulai(m[1]);
})();
