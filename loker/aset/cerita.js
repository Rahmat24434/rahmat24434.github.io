(function jalan(n) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/loker/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
/* Cerita pengalaman (situasi, tugas, tindakan, hasil) dan ceklis hari interview. Tersimpan di perangkat. */
(function () {
  'use strict';
  var U = window.Cabang, O = U.q('#kotak-cerita'); if (!O) return;
  var KUNCI = 'loker-cerita', C = U.muat(KUNCI, []) || [], Q = null, buka = -1;
  var BAG = [['s', 'Situasi', 'Kapan, di mana, dan keadaannya. Satu kalimat.', 'Waktu magang di koperasi, catatan stok selalu berbeda dengan barang di rak.'],
    ['t', 'Tugas', 'Apa yang menjadi tanggung jawabmu.', 'Saya diminta mencari penyebabnya dalam dua minggu.'],
    ['a', 'Tindakan', 'Langkah yang kamu lakukan sendiri. Bagian ini yang paling panjang.', 'Saya hitung ulang satu rak setiap sore, lalu saya bandingkan dengan nota. Ternyata barang retur tidak pernah dicatat, jadi saya buatkan satu lembar khusus retur dan saya tempel di meja penerimaan.'],
    ['h', 'Hasil', 'Akibatnya, kalau bisa dengan angka, dan apa yang kamu pelajari.', 'Selisihnya turun dari puluhan barang menjadi dua atau tiga saja. Saya belajar memeriksa barang yang kembali, bukan hanya yang keluar.']];
  function simpan() { U.simpan(KUNCI, C.length ? C : null); }
  function utuh(c) { return BAG.map(function (b) { var t = (c[b[0]] || '').trim(); return t && !/[.!?]$/.test(t) ? t + '.' : t; }).filter(Boolean).join(' '); }
  function lama(t) { var n = t ? t.split(/\s+/).length : 0, d = Math.round(n / 120 * 60); return n ? n + ' kata, sekitar ' + (d < 60 ? d + ' detik' : (Math.floor(d / 60) + ' menit' + (d % 60 > 9 ? ' ' + d % 60 + ' detik' : ''))) + ' bila diucapkan.' + (d > 130 ? ' Coba dipendekkan sampai di bawah dua menit.' : d < 30 ? ' Masih pendek, tambahkan rincian di bagian tindakan.' : '') : ''; }
  function terjawab() { var a = {}; C.forEach(function (c) { (c.q || []).forEach(function (i) { a[i] = 1; }); }); return a; }
  function ringkas() {
    var a = terjawab(), n = Object.keys(a).length, r = U.q('#cr-ringkas'), s = U.q('#cr-sisa'); if (!r || !Q) return;
    r.innerHTML = C.length ? '<b>' + C.length + ' cerita</b> sudah bisa menjawab <b>' + n + ' dari ' + Q.length + '</b> pertanyaan pengalaman.' : 'Belum ada cerita. Mulai dari kejadian yang paling kamu ingat di tempat kerja, magang, organisasi, atau usaha keluarga.';
    s.hidden = !C.length || n === Q.length; s.innerHTML = '<summary>Pertanyaan yang belum punya cerita (' + (Q.length - n) + ')</summary><ul>' + Q.map(function (q, i) { return a[i] ? '' : '<li>' + U.aman(q[0]) + '</li>'; }).join('') + '</ul>';
  }
  function gambar() {
    O.innerHTML = '<p id="cr-ringkas"></p><div class="cr-daftar">' + C.map(function (c, i) {
      return '<details class="cr" data-i="' + i + '"' + (i === buka ? ' open' : '') + '><summary>' + U.aman(c.j || 'Cerita ' + (i + 1)) + '</summary><div class="cr-isi"><div class="cr-tulis"><label class="isian">Judul singkat<input type="text" data-f="j" maxlength="70" value="' + U.aman(c.j || '') + '" placeholder="Stok gudang yang selalu selisih"></label>' +
        BAG.map(function (b) { return '<label class="isian">' + b[1] + '<small>' + b[2] + '</small><textarea data-f="' + b[0] + '" style="min-height:' + (b[0] === 'a' ? 120 : 74) + 'px">' + U.aman(c[b[0]] || '') + '</textarea></label>'; }).join('') + '</div>' +
        '<div class="cr-hasil"><h3>Jawaban utuh</h3><p class="cr-utuh" id="cr-u-' + i + '"></p><p class="bantu cr-lama"></p><fieldset><legend>Cocok untuk pertanyaan</legend>' + Q.map(function (q, k) { return '<label class="centang"><input type="checkbox" data-q="' + k + '"' + ((c.q || []).indexOf(k) >= 0 ? ' checked' : '') + '><span>' + U.aman(q[0].replace(/^Ceritakan (saat |)(Anda |)(harus |)/, '').replace(/^./, function (h) { return h.toUpperCase(); }).replace(/\.$/, '')) + '</span></label>'; }).join('') + '</fieldset><div class="baris"><button type="button" class="tb kecil" data-salin="#cr-u-' + i + '">Salin jawaban</button><button type="button" class="tx-tb" data-buang="' + i + '">Hapus cerita ini</button></div></div></div></details>';
    }).join('') + '</div><div class="baris"><button type="button" class="tb' + (C.length ? '' : ' isi') + '" id="cr-tambah">Tambah cerita</button>' + (C.length ? '' : '<button type="button" class="tb" id="cr-contoh">Lihat contoh isian</button>') + '</div><details id="cr-sisa" class="cr-sisa" hidden></details>';
    U.qa('.cr', O).forEach(tulis); ringkas();
    U.q('#cr-tambah').onclick = function () { C.push({ j: '', q: [] }); buka = C.length - 1; simpan(); gambar(); var e = U.q('.cr[open] input', O); if (e) e.focus(); };
    var ct = U.q('#cr-contoh'); if (ct) ct.onclick = function () { var c = { j: 'Stok gudang yang selalu selisih', q: [3, 12] }; BAG.forEach(function (b) { c[b[0]] = b[3]; }); C.push(c); buka = 0; simpan(); gambar(); U.roti('Ini contoh. Ganti dengan ceritamu sendiri.'); };
  }
  function tulis(d) { var c = C[+d.getAttribute('data-i')], t = utuh(c); U.q('.cr-utuh', d).textContent = t || 'Isi keempat bagiannya, jawabannya akan tersusun di sini.'; U.q('.cr-lama', d).textContent = lama(t); U.q('summary', d).textContent = c.j || 'Cerita ' + (+d.getAttribute('data-i') + 1); }
  O.addEventListener('input', function (e) { var d = e.target.closest('.cr'), f = e.target.getAttribute('data-f'); if (!d || !f) return; C[+d.getAttribute('data-i')][f] = e.target.value; simpan(); tulis(d); });
  O.addEventListener('change', function (e) { var d = e.target.closest('.cr'), k = e.target.getAttribute('data-q'); if (!d || k == null) return; var c = C[+d.getAttribute('data-i')]; c.q = (c.q || []).filter(function (x) { return x !== +k; }); if (e.target.checked) c.q.push(+k); simpan(); ringkas(); });
  O.addEventListener('toggle', function (e) { if (e.target.classList && e.target.classList.contains('cr') && e.target.open) buka = +e.target.getAttribute('data-i'); }, true);
  O.addEventListener('click', function (e) { var b = e.target.closest('[data-buang]'); if (!b) return; if (b.getAttribute('data-yakin')) { C.splice(+b.getAttribute('data-buang'), 1); buka = -1; simpan(); gambar(); U.roti('Cerita dihapus'); } else { b.setAttribute('data-yakin', '1'); b.textContent = 'Tekan sekali lagi untuk menghapus'; } });
  fetch(U.q('#sesi').getAttribute('data-soal')).then(function (r) { return r.json(); }).then(function (d) { Q = d.cerita[1]; gambar(); }).catch(function () { O.innerHTML = '<p>Bagian ini belum bisa dimuat. Muat ulang halamannya saat internetmu tersambung.</p>'; });

  var HR = U.muat('loker-hari', {}) || {};
  U.qa('[data-hari]').forEach(function (c) { var k = c.getAttribute('data-hari'); c.checked = !!HR[k]; c.onchange = function () { if (c.checked) HR[k] = 1; else delete HR[k]; U.simpan('loker-hari', Object.keys(HR).length ? HR : null); }; });
})();
})(0);
