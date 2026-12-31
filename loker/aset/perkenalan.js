(function jalan(n) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/loker/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
/* Penyusun perkenalan diri: lengkapi kalimat, pilih panjang, lalu salin atau dengarkan. Isian tersimpan di perangkat. */
(function () {
  'use strict';
  var U = window.Cabang, O = U.q('#kenal'); if (!O) return;
  var KUNCI = 'loker-perkenalan', D = null, S = U.muat(KUNCI, null) || {}, bhs = S.bhs || 'id', pjg = S.pjg || '60', gaya = S.gaya || 0, tangan = false; S.isi = S.isi || { id: {}, en: {} };
  function simpan() { S.bhs = bhs; S.pjg = pjg; S.gaya = gaya; U.simpan(KUNCI, S); }
  function bersih(t, kapital) { t = String(t || '').trim().replace(/[.,;\s]+$/, ''); return kapital ? t.replace(/^./, function (c) { return c.toUpperCase(); }) : t; }
  function kal(a) { return a.filter(Boolean).join(' '); }
  function sapa() { var j = new Date().getHours(); return bhs === 'id' ? 'Selamat ' + (j < 11 ? 'pagi' : j < 15 ? 'siang' : 'sore') : 'Good ' + (j < 12 ? 'morning' : 'afternoon'); }
  function rangkai() {
    var v = {}, i = S.isi[bhs]; D.baris[bhs].forEach(function (b) { v[b[0]] = bersih(i[b[0]], b[0] === 'n'); });
    var p60 = pjg !== '30', p90 = pjg === '90', g = gaya % 3, x;
    if (bhs === 'id') {
      var tuju = v.o ? 'Saya melamar sebagai ' + v.o + (v.a ? ' karena ' + v.a : '') + '.' : v.a ? 'Saya melamar karena ' + v.a + '.' : '';
      if (g === 0) x = [sapa() + ', Bapak dan Ibu.', v.n && 'Nama saya ' + v.n + '.', v.l && 'Saya ' + v.l + '.', v.p && 'Saya pernah ' + v.p + '.', p60 && v.t && 'Di sana saya ' + v.t + '.', v.h && (p60 || !v.p) && 'Hasilnya, ' + v.h + '.', p60 && v.k && 'Dari situ saya terbiasa dengan ' + v.k + '.', tuju, p90 && v.r && 'Di luar pekerjaan, saya ' + v.r + '.', p90 ? 'Itu sekilas tentang saya. Kalau ada bagian yang ingin Bapak dan Ibu ketahui lebih jauh, saya siap menjelaskan.' : 'Terima kasih atas kesempatannya.'];
      else if (g === 1) x = ['Terima kasih atas waktunya, Bapak dan Ibu.', v.n && 'Perkenalkan, saya ' + v.n + (v.l ? ', ' + v.l : '') + '.', !v.n && v.l && 'Saya ' + v.l + '.', v.p && 'Pengalaman yang paling dekat dengan posisi ini, saya pernah ' + v.p + '.', p60 && v.t && 'Tugas saya di sana ' + v.t + (v.h ? ', dan hasilnya ' + v.h : '') + '.', p60 && !v.t && v.h && 'Hasilnya, ' + v.h + '.', p60 && v.k && 'Saya terbiasa dengan ' + v.k + '.', tuju, p90 && v.r && 'Di luar pekerjaan, saya ' + v.r + '.', p90 && 'Saya senang bila bisa menceritakan bagian mana pun lebih rinci.'];
      else x = [sapa() + ', Bapak dan Ibu.', v.o && 'Saya ' + (v.n || 'datang') + (v.n ? ', dan hari ini saya melamar sebagai ' : ' untuk melamar sebagai ') + v.o + '.', !v.o && v.n && 'Saya ' + v.n + '.', v.l && 'Saya ' + v.l + '.', v.p && 'Sebelumnya saya ' + v.p + (p60 && v.t ? ', dan di sana saya ' + v.t : '') + '.', p60 && v.h && 'Yang paling saya ingat, ' + v.h + '.', p60 && v.k && 'Saya terbiasa dengan ' + v.k + '.', v.a && 'Saya tertarik dengan posisi ini karena ' + v.a + '.', p90 && v.r && 'Di luar pekerjaan, saya ' + v.r + '.', p90 ? 'Selebihnya saya siap menjawab pertanyaan Bapak dan Ibu.' : 'Terima kasih.'];
    } else {
      var to = v.o ? "I'm applying for the position of " + v.o + (v.a ? ' because ' + v.a : '') + '.' : v.a ? "I'm applying because " + v.a + '.' : '';
      if (g === 0) x = [sapa() + ', and thank you for having me today.', v.n && 'My name is ' + v.n + (v.l ? ', and I ' + v.l : '') + '.', !v.n && v.l && 'I ' + v.l + '.', v.p && 'I have ' + v.p + '.', p60 && v.t && 'There, I ' + v.t + '.', v.h && (p60 || !v.p) && 'As a result, ' + v.h + '.', p60 && v.k && "I'm comfortable with " + v.k + '.', to, p90 && v.r && 'Outside of work, I ' + v.r + '.', p90 ? "That's a short summary about me. I'm happy to explain any part in more detail." : 'Thank you.'];
      else if (g === 1) x = ["Hello, it's nice to meet you.", v.n && "I'm " + v.n + '.', v.l && 'I ' + v.l + '.', v.p && 'I have ' + v.p + '.', p60 && v.t && 'During that time, I ' + v.t + '.', p60 && v.h && 'As a result, ' + v.h + '.', p60 && v.k && "I'm good with " + v.k + '.', to, p90 && v.r && 'Outside of work, I ' + v.r + '.', p90 && "Please feel free to ask me about any of this."];
      else x = [sapa() + '. Thank you for your time.', v.n && "I'm " + v.n + (v.o ? ", and I'm here for the position of " + v.o : '') + '.', v.l && 'I ' + v.l + '.', v.p && 'I have ' + v.p + '.', p60 && v.t && 'In that role, I ' + v.t + '.', p60 && v.h && 'What I remember most is the result: ' + v.h + '.', p60 && v.k && "I'm comfortable with " + v.k + '.', v.a && "I'm interested in this job because " + v.a + '.', p90 && v.r && 'Outside of work, I ' + v.r + '.', p90 && "I'm looking forward to your questions."];
    }
    return kal(x);
  }
  function hitung() {
    var t = U.q('#kn-teks').value.trim(), n = t ? t.split(/\s+/).length : 0, d = Math.round(n / (bhs === 'id' ? 120 : 110) * 60), k = U.q('#kn-ket');
    k.textContent = n < 12 ? 'Lengkapi kalimat di sebelah, atau mulai dari salah satu contoh.' : n + ' kata, sekitar ' + d + ' detik bila diucapkan dengan tenang.' + (d > 110 ? ' Agak panjang, coba buang satu kalimat.' : '');
  }
  function tampil(paksa) { if (tangan && !paksa) return hitung(); tangan = false; var t = U.q('#kn-teks'); t.value = rangkai(); t.lang = bhs; tinggi(); hitung(); }
  function tinggi() { var t = U.q('#kn-teks'); t.style.height = 'auto'; t.style.height = Math.max(210, t.scrollHeight + 4) + 'px'; }
  function baris() {
    U.q('#kn-baris').innerHTML = D.baris[bhs].map(function (b) { return '<label class="kn2-b"><span' + (bhs === 'en' ? ' lang="en"' : '') + '>' + b[1] + '</span><textarea rows="1" data-b="' + b[0] + '" aria-description="' + U.aman(b[2]) + '" placeholder="' + U.aman(b[2]) + '">' + U.aman(S.isi[bhs][b[0]] || '') + '</textarea></label>'; }).join('');
    U.qa('#kn-baris textarea').forEach(pas);
  }
  function pas(t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
  fetch(O.getAttribute('data-isi')).then(function (r) { return r.json(); }).then(function (d) {
    D = d; U.q('input[name=bahasa][value=' + bhs + ']').checked = true; U.q('input[name=panjang][value="' + pjg + '"]').checked = true; baris(); tampil(true);
    U.qa('input[name=bahasa]').forEach(function (r) { r.onchange = function () { bhs = r.value; simpan(); baris(); tampil(true); }; });
    U.qa('input[name=panjang]').forEach(function (r) { r.onchange = function () { pjg = r.value; simpan(); tampil(true); }; });
    U.q('#kn-contoh').onchange = function () { var c = D.contoh.filter(function (x) { return x[0] === U.q('#kn-contoh').value; })[0]; if (!c) return; ['id', 'en'].forEach(function (b) { S.isi[b] = {}; D.baris[b].forEach(function (r, i) { S.isi[b][r[0]] = c[2][b][i]; }); }); simpan(); baris(); tampil(true); U.roti('Contoh dimuat. Ganti dengan keadaanmu sendiri.'); U.hitung('perkenalan diri'); };
    U.q('#kn-baris').addEventListener('input', function (e) { var k = e.target.getAttribute('data-b'); if (!k) return; pas(e.target); S.isi[bhs][k] = e.target.value.replace(/\n/g, ' '); simpan(); tampil(true); });
    U.q('#kn-teks').addEventListener('input', function () { tangan = true; tinggi(); hitung(); });
    U.q('#kn-salin').onclick = function () { U.salin(U.q('#kn-teks').value, 'Perkenalan tersalin'); };
    U.q('#kn-lain').onclick = function () { gaya = (gaya + 1) % 3; simpan(); tampil(true); };
    U.q('#kn-dengar').onclick = function () {
      var sy = window.speechSynthesis, b = this; if (!sy) return U.roti('Peramban ini belum bisa membacakan teks.'); if (sy.speaking) { sy.cancel(); return; }
      var v = sy.getVoices().filter(function (x) { return x.lang.replace('_', '-').toLowerCase().indexOf(bhs) === 0; })[0]; if (!v && sy.getVoices().length) return U.roti('Perangkat ini belum punya suara bahasa ' + (bhs === 'id' ? 'Indonesia' : 'Inggris') + '.');
      var u = new SpeechSynthesisUtterance(U.q('#kn-teks').value); if (v) u.voice = v; u.lang = v ? v.lang : bhs === 'id' ? 'id-ID' : 'en-US'; u.rate = .95; b.textContent = 'Berhenti'; u.onend = u.onerror = function () { b.textContent = 'Dengarkan'; }; sy.speak(u);
    };
    window.addEventListener('pagehide', function () { if (window.speechSynthesis) speechSynthesis.cancel(); });
  }).catch(function () { U.q('#kn-ket').textContent = 'Penyusunnya belum bisa dimuat. Contohnya tetap bisa dibaca di bawah.'; });
})();
})(0);
