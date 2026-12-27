/* Latihan interview: pertanyaan acak per posisi, penghitung waktu, rekaman suara di perangkat, dan kunci jawaban. */
(function () {
  'use strict';
  var U = window.Cabang, S = U.q('#sesi'); if (!S) return;
  var B = null, antre = [], i = 0, hasil = [], jam = null, sisa = 0, rekam = null, aliran = null, url = null;
  function acak(a) { a = a.slice(); for (var n = a.length - 1; n > 0; n--) { var r = Math.floor(Math.random() * (n + 1)), t = a[n]; a[n] = a[r]; a[r] = t; } return a; }
  function mulai() {
    var p = U.q('#posisi-latih').value, jml = +U.q('input[name=jumlah]:checked').value;
    (B ? Promise.resolve(B) : fetch(S.getAttribute('data-soal')).then(function (r) { return r.json(); })).then(function (d) {
      B = d; var kh = acak((d.posisi[p] || []).map(function (x) { return [x[0], x[1], 'Khusus posisi']; })), um = function (k) { return acak(d.umum[k].map(function (x) { return [x[0], x[1], k]; })); };
      var buka = um('Perkenalan').slice(0, 1), tutup = um('Gaji dan penutup').slice(0, jml > 5 ? 2 : 1), n = jml - buka.length - tutup.length, khusus = kh.slice(0, Math.min(kh.length, Math.ceil(n / 2)));
      antre = buka.concat(khusus, acak(um('Pengalaman').concat(um('Situasi'), um('Motivasi'))).slice(0, n - khusus.length), tutup); i = 0; hasil = []; U.q('#atur').hidden = true; S.hidden = false; tampil(); U.hitung('latihan interview');
    }).catch(function () { U.roti('Soal belum bisa dimuat. Periksa koneksi internetmu.'); });
  }
  function henti() { clearInterval(jam); jam = null; if (rekam && rekam.state !== 'inactive') rekam.stop(); if (window.speechSynthesis) speechSynthesis.cancel(); }
  function tampil() {
    henti(); if (url) { URL.revokeObjectURL(url); url = null; }
    var x = antre[i]; sisa = 90;
    S.innerHTML = '<div class="soal"><p class="no">Pertanyaan ' + (i + 1) + ' dari ' + antre.length + ', ' + x[2].toLowerCase() + '</p><h2 tabindex="-1" id="tanya">' + U.aman(x[0]) + '</h2><p class="jam" id="jam" role="timer">1:30</p><div class="baris"><button type="button" class="tb isi" id="jawab">Mulai menjawab</button><button type="button" class="tb" id="dengar">Dengarkan pertanyaannya</button><button type="button" class="tb" id="lihat">Lihat cara menjawab</button></div><p id="putar" class="bantu" style="margin:16px 0 0"></p><div class="kunci" id="kunci" hidden><h3>Cara menjawab</h3><p>' + U.aman(x[1]) + '</p><p style="font-weight:600">Bagaimana jawabanmu tadi?</p><div class="baris"><button type="button" class="tb" data-nilai="2">Lancar</button><button type="button" class="tb" data-nilai="1">Masih ragu</button><button type="button" class="tb" data-nilai="0">Belum bisa</button></div></div></div>';
    U.q('#tanya').focus({ preventScroll: true });
    U.q('#jawab').onclick = jawab; U.q('#lihat').onclick = buka;
    U.q('#dengar').onclick = function () { if (!window.speechSynthesis) { U.roti('Peramban ini belum bisa membacakan teks.'); return; } speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(x[0]); u.lang = 'id-ID'; u.rate = .95; speechSynthesis.speak(u); };
    U.qa('[data-nilai]', S).forEach(function (b) { b.onclick = function () { hasil.push([x, +b.getAttribute('data-nilai')]); i++; if (i < antre.length) { tampil(); S.scrollIntoView({ block: 'start' }); } else akhir(); }; });
  }
  function detak() { sisa--; var j = U.q('#jam'); if (!j) return; var n = Math.abs(sisa); j.textContent = (sisa < 0 ? '+' : '') + Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); j.classList.toggle('habis', sisa < 0); }
  function jawab() {
    var b = U.q('#jawab'); if (jam) { buka(); return; }
    b.textContent = 'Selesai menjawab'; jam = setInterval(detak, 1000);
    if (U.q('#rekam').checked && navigator.mediaDevices && window.MediaRecorder) (aliran ? Promise.resolve(aliran) : navigator.mediaDevices.getUserMedia({ audio: true })).then(function (s) {
      aliran = s; if (!jam) return; var pot = []; rekam = new MediaRecorder(s); rekam.ondataavailable = function (e) { if (e.data.size) pot.push(e.data); };
      rekam.onstop = function () { var p = U.q('#putar'); if (!p || !pot.length) return; url = URL.createObjectURL(new Blob(pot, { type: rekam.mimeType })); p.innerHTML = 'Dengarkan jawabanmu: apakah jelas, runtut, dan tidak terlalu cepat?<br>'; var a = document.createElement('audio'); a.controls = true; a.src = url; a.style.marginTop = '8px'; p.appendChild(a); }; rekam.start();
    }, function () { U.roti('Mikrofon tidak diizinkan. Latihan tetap jalan tanpa rekaman.'); });
  }
  function buka() { henti(); U.q('#kunci').hidden = false; U.q('#jawab').hidden = true; U.q('#lihat').hidden = true; U.q('#kunci').scrollIntoView({ block: 'nearest' }); }
  function akhir() {
    henti(); if (aliran) { aliran.getTracks().forEach(function (t) { t.stop(); }); aliran = null; }
    var l = hasil.filter(function (h) { return h[1] === 2; }).length, u = hasil.filter(function (h) { return h[1] < 2; });
    S.innerHTML = '<div class="soal"><p class="no">Latihan selesai</p><h2 tabindex="-1" id="tanya">' + l + ' dari ' + hasil.length + ' jawaban sudah lancar</h2>' + (u.length ? '<div class="kunci"><h3>Ulangi yang ini</h3><ul>' + u.map(function (h) { return '<li><b style="font-weight:600">' + U.aman(h[0][0]) + '</b><br>' + U.aman(h[0][1]) + '</li>'; }).join('') + '</ul></div>' : '<p class="kunci">Semua lancar. Coba lagi dengan posisi lain atau minta teman menjadi pewawancara.</p>') + '<div class="baris" style="margin-top:20px"><button type="button" class="tb isi" id="ulang">Latihan lagi</button><a class="tb" href="/cvku/">Rapikan CV</a></div></div>';
    U.q('#tanya').focus({ preventScroll: true }); S.scrollIntoView({ block: 'start' }); U.q('#ulang').onclick = function () { S.hidden = true; U.q('#atur').hidden = false; U.q('#atur').scrollIntoView({ block: 'start' }); };
    var r = U.muat('loker-latihan', []); r.push([new Date().toISOString().slice(0, 10), l, hasil.length]); U.simpan('loker-latihan', r.slice(-50));
  }
  var H = (location.hash || '').slice(1), sel = U.q('#posisi-latih'); if (H && sel.querySelector('option[value="' + H.replace(/[^a-z-]/g, '') + '"]')) sel.value = H;
  U.q('#mulai').onclick = mulai;
})();
