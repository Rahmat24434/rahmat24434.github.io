/* Urus Dokumen: ceklis mengikuti keadaan, urutan peristiwa dengan tenggat, dan rencana dompet hilang. */
(function () {
  'use strict';
  var U = window.Cabang, d = document, HR = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'], BL = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  function rp(n) { return n ? 'Rp' + String(n).replace(/\B(?=(\d{3})+$)/g, '.') : 'Gratis'; }
  function tulis(t) { return HR[t.getDay()] + ', ' + t.getDate() + ' ' + BL[t.getMonth()] + ' ' + t.getFullYear(); }
  function dua(n) { return ('0' + n).slice(-2); }
  function cocok(c, j) { return !c || c.split(',').every(function (b) { var p = b.split('='); return p[1].split('/').indexOf(j[p[0]]) >= 0; }); }
  U.qa('[data-cetak]').forEach(function (b) { b.addEventListener('click', function () { U.hitung('dokumen cetak'); window.print(); }); });

  // ---------- cari di beranda ----------
  var cari = U.q('#cari');
  if (cari) {
    var li = U.qa('.isi-map li[data-cari]'); li.forEach(function (x) { x._t = x.dataset.cari + ' ' + x.closest('.map').querySelector('h2').textContent.toLowerCase(); });
    cari.addEventListener('input', function () {
      var k = cari.value.toLowerCase().replace(/akte/g, 'akta').replace(/passport/g, 'paspor').trim().split(/\s+/).filter(function (x) { return x && ['cara', 'syarat', 'mengurus', 'membuat', 'bikin', 'buat', 'urus', 'biaya'].indexOf(x) < 0; }), ada = 0;
      li.forEach(function (x) { var c = k.every(function (z) { return x._t.indexOf(z) >= 0; }); x.hidden = !c; if (c) ada++; });
      U.qa('.rak .map').forEach(function (m) { m.hidden = !m.querySelector('li:not([hidden])'); }); U.q('.kejadian').hidden = !!k.length; U.q('#kosong').hidden = !!ada;
    });
    cari.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = U.q('.isi-map li:not([hidden]) a'); if (a && cari.value.trim()) location.href = a.href; } });
    cari.addEventListener('change', function () { if (!U.q('#kosong').hidden) U.hitung('dokumen cari kosong'); });
  }

  // ---------- ceklis satu dokumen ----------
  U.qa('[data-periksa]').forEach(function (m) {
    var KY = 'dokumen:' + m.dataset.periksa, S = U.muat(KY, { j: {}, c: [] }), f = m.querySelector('form'), baris = U.qa('.syarat li', m), tr = U.qa('.ongkos tbody tr', m), cetak = d.createElement('p'); cetak.className = 'hanya-cetak'; m.querySelector('.kertas').insertBefore(cetak, m.querySelector('.syarat'));
    function jawab() { var j = {}; U.qa('input[type=radio]:checked', f || d.createElement('i')).forEach(function (r) { j[r.name] = r.value; }); return j; }
    if (f) { U.qa('input[type=radio]', f).forEach(function (r) { if (S.j[r.name] === r.value) r.checked = true; }); f.addEventListener('change', segar); f.addEventListener('submit', function (e) { e.preventDefault(); }); }
    U.qa('.syarat input', m).forEach(function (x) { x.checked = S.c.indexOf(+x.dataset.n) >= 0; x.addEventListener('change', segar); });
    function tampak() { return baris.filter(function (x) { return !x.hidden; }); }
    function segar() {
      var j = jawab(), t = 0; baris.forEach(function (x) { x.hidden = !cocok(x.dataset.jika, j); }); tr.forEach(function (x) { x.hidden = !cocok(x.dataset.jika, j); if (!x.hidden) t += +x.dataset.rp; });
      var ft = m.querySelector('.ongkos tfoot'); if (ft) { ft.hidden = tr.filter(function (x) { return !x.hidden; }).length < 2; ft.querySelector('[data-total]').textContent = rp(t); }
      var l = tampak(), n = l.filter(function (x) { return x.querySelector('input').checked; }).length; U.q('[data-maju]', m).textContent = n + ' dari ' + l.length + ' siap'; m.classList.toggle('penuh', n === l.length);
      S = { j: j, c: U.qa('.syarat input:checked', m).map(function (x) { return +x.dataset.n; }) }; U.simpan(KY, S); cetak.textContent = f ? U.qa('fieldset', f).map(function (x) { var c = x.querySelector('input:checked'); var l = x.querySelector('legend').textContent; return l + (/\?$/.test(l) ? ' ' : ': ') + c.nextElementSibling.textContent; }).join('. ') + '.' : '';
    }
    U.q('[data-kirim]', m).addEventListener('click', function () {
      U.hitung('dokumen salin'); U.salin('*' + d.querySelector('h1').textContent + '*\n' + (cetak.textContent ? cetak.textContent + '\n' : '') + '\n' + tampak().map(function (x) { var s = x.querySelector('small'); return (x.querySelector('input').checked ? '✅ ' : '⬜ ') + x.querySelector('b').textContent + (s ? ' (' + s.textContent.replace(/\.$/, '') + ')' : ''); }).join('\n') + (tr.length ? '\n\n' + tr.filter(function (x) { return !x.hidden; }).map(function (x) { return x.cells[0].firstChild.textContent + ': ' + x.cells[1].textContent; }).join('\n') : '') + '\n\n' + location.href.split('#')[0]);
    });
    U.q('[data-ulang]', m).addEventListener('click', function () { U.qa('.syarat input', m).forEach(function (x) { x.checked = false; }); segar(); }); segar();
  });

  d.documentElement.classList.add('jadi');

  // ---------- urutan peristiwa ----------
  U.qa('[data-peristiwa]').forEach(function (m) {
    var KY = 'dokumen:' + m.dataset.peristiwa, S = U.muat(KY, { t: '', c: [] }), tg = U.q('[data-tgl]', m), li = U.qa('.runtut li', m); tg.value = S.t;
    function segar() {
      var a = tg.value ? new Date(tg.value + 'T00:00') : null, kini = new Date(); kini.setHours(0, 0, 0, 0); var n = 0; li.forEach(function (x) { var c = x.querySelector('input').checked, p = x.querySelector('.tenggat'); if (c) n++; x.classList.toggle('usai', c); if (!p) return; if (!p._a) p._a = p.textContent; if (!a) { p.textContent = p._a; return; } var h = +p.dataset.hari, z = new Date(a.getFullYear(), a.getMonth(), a.getDate() + h), s = Math.round((z - kini) / 864e5); x._z = z; p.textContent = (p.dataset.wajib === '1' ? 'Paling lambat ' : 'Sebaiknya sebelum ') + tulis(z) + (c ? '' : s < 0 ? ', sudah lewat ' + -s + ' hari' : s === 0 ? ', hari ini' : s <= 60 ? ', ' + s + ' hari lagi' : ''); });
      U.q('[data-maju]', m).textContent = n + ' dari ' + li.length + ' selesai'; S = { t: tg.value, c: U.qa('.runtut input', m).map(function (x, i) { return x.checked ? i : -1; }).filter(function (i) { return i >= 0; }) }; U.simpan(KY, S);
    }
    U.qa('.runtut input', m).forEach(function (x, i) { x.checked = S.c.indexOf(i) >= 0; x.addEventListener('change', segar); }); tg.addEventListener('change', segar); m.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); });
    U.q('[data-ics]', m).addEventListener('click', function () {
      if (!tg.value) { U.roti('Isi tanggalnya dulu.'); tg.focus(); return; } var o = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Urusanku//Urus Dokumen//ID']; li.forEach(function (x, i) { var p = x.querySelector('.tenggat'); if (!p || x.querySelector('input').checked) return; var z = x._z, t = z.getFullYear() + dua(z.getMonth() + 1) + dua(z.getDate()); o.push('BEGIN:VEVENT', 'UID:' + m.dataset.peristiwa + i + '-' + t + '@urusanku.id', 'DTSTAMP:' + t + 'T000000Z', 'DTSTART;VALUE=DATE:' + t, 'SUMMARY:' + x.querySelector('h3').textContent.replace(/([,;])/g, '\\$1'), 'DESCRIPTION:' + location.href.split('#')[0], 'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', 'DESCRIPTION:Tenggat dokumen', 'END:VALARM', 'END:VEVENT'); }); o.push('END:VCALENDAR'); U.hitung('dokumen kalender'); U.unduh('tenggat-' + m.dataset.peristiwa + '.ics', o.join('\r\n') + '\r\n', 'text/calendar;charset=utf-8');
    });
    U.q('[data-kirim]', m).addEventListener('click', function () { U.salin('*' + d.querySelector('h1').textContent + '*\n\n' + li.map(function (x) { var p = x.querySelector('.tenggat'); return (x.querySelector('input').checked ? '✅ ' : '⬜ ') + x.querySelector('h3').textContent + (p ? ' (' + p.textContent.toLowerCase() + ')' : ''); }).join('\n') + '\n\n' + location.href.split('#')[0]); }); segar();
  });

  // ---------- dompet hilang ----------
  var dp = U.q('[data-dompet]');
  if (dp) {
    var D = JSON.parse(U.q('#data-dompet').textContent), z = U.q('[data-rencana]', dp), KD = 'dokumen:dompet', SD = U.muat(KD, null), cb = U.qa('.pil input', dp), teks = ''; if (!SD) SD = { p: null, c: [] }; if (SD.p) cb.forEach(function (x) { x.checked = SD.p.indexOf(x.value) >= 0; });
    var A = U.aman;
    var rencana = function () {
      var p = cb.filter(function (x) { return x.checked; }).map(function (x) { return x.value; }), l = D.filter(function (x) { return p.indexOf(x.k) >= 0; }), s = l.filter(function (x) { return x.segera; }), u = l.filter(function (x) { return x.bawa && x.bawa.length; }), t = l.filter(function (x) { return x.tak; }), surat = l.filter(function (x) { return x.k !== 'kunci'; }).map(function (x) { return x.n; });
      function butir(k, isi) { return '<label class="kecil-c"><input type="checkbox" data-c="' + k + '"' + (SD.c.indexOf(k) >= 0 ? ' checked' : '') + '><span>' + isi + '</span></label>'; }
      if (!l.length) { z.innerHTML = '<p>Pilih dulu apa saja yang ikut hilang.</p>'; teks = ''; return; }
      var h = '', T = '*Dompet hilang, urutannya:*\n';
      if (s.length) { h += '<h2>Sekarang juga</h2>' + s.map(function (x) { return butir('s-' + x.k, A(x.segera)); }).join(''); T += '\n*Sekarang juga*\n' + s.map(function (x) { return '⬜ ' + x.segera; }).join('\n') + '\n'; }
      if (surat.length) { h += '<h2>Satu kali ke polsek</h2>' + butir('surat', 'Minta satu surat kehilangan yang memuat semuanya: <b>' + A(surat.join(', ')) + '</b>.') + butir('fotokopi', 'Fotokopi suratnya ' + Math.max(2, u.length + 1) + ' lembar.') + '<p class="taut"><a href="/dokumen/surat-kehilangan/">Yang dibawa ke polsek</a></p>'; T += '\n*Satu kali ke polsek*\n⬜ Satu surat kehilangan untuk: ' + surat.join(', ') + '\n⬜ Fotokopi ' + Math.max(2, u.length + 1) + ' lembar\n'; }
      if (u.length) { h += '<h2>Lalu urus berurutan</h2><ol class="runtut">' + u.map(function (x) { return '<li><label><input type="checkbox" data-c="u-' + x.k + '"' + (SD.c.indexOf('u-' + x.k) >= 0 ? ' checked' : '') + '><span class="sr">Selesai: ' + A(x.n) + '</span></label><div><h3>' + A(x.n) + '</h3><p>' + A(x.ket || '') + '</p><p>Bawa: ' + A(x.bawa.join(', ')) + '.</p>' + (x.url ? '<p class="taut"><a href="' + x.url + '">Syarat lengkapnya</a></p>' : '') + '</div></li>'; }).join('') + '</ol>'; T += '\n*Lalu urus berurutan*\n' + u.map(function (x, i) { return (i + 1) + '. ' + x.n + ', bawa: ' + x.bawa.join(', '); }).join('\n') + '\n'; }
      if (t.length) { h += '<h2>Tidak perlu diurus</h2><ul>' + t.map(function (x) { return '<li>' + A(x.tak) + '</li>'; }).join('') + '</ul>'; T += '\n*Tidak perlu diurus*\n' + t.map(function (x) { return '• ' + x.tak; }).join('\n') + '\n'; }
      z.innerHTML = h; teks = T; U.qa('.runtut li', z).forEach(function (x) { x.classList.toggle('usai', x.querySelector('input').checked); }); SD.p = p; U.simpan(KD, SD);
    };
    cb.forEach(function (x) { x.addEventListener('change', rencana); }); dp.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); });
    z.addEventListener('change', function (e) { var k = e.target.dataset.c; if (!k) return; SD.c = SD.c.filter(function (x) { return x !== k; }); if (e.target.checked) SD.c.push(k); U.simpan(KD, SD); var li = e.target.closest('.runtut li'); if (li) li.classList.toggle('usai', e.target.checked); });
    U.q('[data-kirim]', dp).addEventListener('click', function () { if (!teks) return U.roti('Pilih dulu apa saja yang hilang.'); U.hitung('dokumen dompet'); U.salin(teks + '\n' + location.href.split('#')[0]); }); rencana();
  }
})();
