/* Pencarian buku: toko ini, Wikisumber bahasa Indonesia, dan Open Library. */
(function () {
  'use strict';
  var d = document, U = window.Cabang, P = window.Toko, $ = U.q, $$ = U.qa, q = new URLSearchParams(location.search), kata = (q.get('q') || '').trim(), w = $('#hasil'), jml = $('#jml'), lagi = $('#lagi'), hal = 0, no = 0, tunda = null;
  var tempat = q.get('dunia') ? 'dunia' : q.get('indonesia') ? 'indonesia' : 'sini', sisa = [];
  $('#cr').value = kata; ($('input[name=tp][value=' + tempat + ']') || {}).checked = true;
  function judul(t) { $('#jd-cari').textContent = t; d.title = t + ' - Toko Buku Gratis'; }
  function kosong(h) { w.innerHTML = '<div class="kosong">' + h + '</div>'; jml.textContent = ''; lagi.hidden = true; }
  function kisi() { var u = $('ul.kisi', w); if (!u) { w.textContent = ''; u = d.createElement('ul'); u.className = 'bk kisi'; w.appendChild(u); } return u; }
  function sini() {
    P.katalog().then(function (j) {
      var l = kata ? P.cari(j, kata) : j.b.slice(), a = [];
      if (q.get('lama')) { l = l.filter(function (x) { return x[4] <= 95 && !/^(pui|dra)/.test(x[5]); }); a.push('selesai sekali duduk'); }
      if (q.get('mudah')) { l = l.filter(function (x) { return x[6] === 1 || x[6] === 2 && x[4] < 420; }).sort(function (x, y) { return x[6] - y[6]; }); a.push('bahasa Inggrisnya mudah'); }
      judul(kata ? 'Hasil untuk "' + kata + '"' : a.length ? 'Buku yang ' + a.join(' dan ') : 'Semua buku');
      if (!l.length) { kosong('<p><b>Belum ada buku itu di toko ini.</b></p><p>Coba judul bahasa Inggrisnya atau nama penulisnya. Bisa juga dicari di tempat lain:</p><div class="baris"><button type="button" class="tb" data-ke="dunia">Perpustakaan sedunia</button><button type="button" class="tb" data-ke="indonesia">Wikisumber Indonesia</button></div><p style="margin-top:1em">Untuk novel terbaru, pinjam resmi lewat <a href="/baca/gratis/">iPusnas dan perpustakaan digital</a>.</p>'); return; }
      jml.textContent = l.length + ' buku'; w.textContent = ''; sisa = l; hal = 0; tambah();
    }).catch(function () { kosong('<p><b>Daftar buku belum bisa dibuka.</b></p><p>Periksa sambungan internet, lalu muat ulang halaman ini.</p>'); });
  }
  function tambah() { var u = kisi(); sisa.slice(hal, hal + 60).forEach(function (x) { u.appendChild(P.li(x)); }); hal += 60; lagi.hidden = hal >= sisa.length; }
  function indonesia() {
    judul(kata ? 'Hasil untuk "' + kata + '"' : 'Cari di Wikisumber Indonesia');
    if (!kata) { kosong('<p>Ketik judul, penulis, atau topik di kotak pencarian. Wikisumber menyimpan buku lama, naskah pidato, puisi, dan undang-undang berbahasa Indonesia.</p>'); return; }
    var n = ++no; w.innerHTML = '<p class="tunggu">Mencari di Wikisumber</p>'; jml.textContent = ''; lagi.hidden = true;
    fetch('https://id.wikisource.org/w/api.php?' + new URLSearchParams({ origin: '*', action: 'query', format: 'json', list: 'search', srsearch: kata, srnamespace: '0', srlimit: '50', srprop: 'snippet|wordcount' })).then(function (r) { return r.json(); }).then(function (j) {
      if (n !== no) return; var ada = {}, l = []; j.query.search.forEach(function (x) { var t = x.title.split('/')[0]; if (!ada[t]) { ada[t] = 1; l.push([t, x]); } });
      if (!l.length) { kosong('<p><b>Tidak ada naskah yang cocok di Wikisumber.</b></p><p>Coba kata yang lebih umum, atau ejaan lamanya, misalnya <i>tjerita</i> untuk cerita.</p>'); return; }
      jml.textContent = l.length + ' naskah'; w.innerHTML = '<ul class="sumber">' + l.map(function (x) { return '<li><a href="/buku/baca/?w=' + encodeURIComponent(x[0]) + '"><b>' + U.aman(x[0]) + '</b></a><div class="bantu">' + U.aman(x[1].snippet.replace(/<[^>]+>/g, '').replace(/&quot;/g, '"').replace(/&[a-z]+;|&#\d+;/g, ' ')).slice(0, 190) + '</div></li>'; }).join('') + '</ul>';
    }).catch(function () { if (n === no) kosong('<p><b>Wikisumber belum bisa dihubungi.</b></p><p>Coba lagi sebentar lagi.</p>'); });
  }
  function dunia(tambahan) {
    judul(kata ? 'Hasil untuk "' + kata + '"' : 'Perpustakaan sedunia');
    if (!kata) { kosong('<p>Ketik judul atau penulis di kotak pencarian, lebih baik dalam bahasa Inggris. Yang ditampilkan hanya buku yang boleh dibaca lengkap di Internet Archive.</p>'); return; }
    var n = ++no; if (!tambahan) { hal = 1; w.innerHTML = '<p class="tunggu">Mencari di Open Library. Kadang perlu beberapa detik</p>'; jml.textContent = ''; } else hal++; lagi.hidden = true;
    var batas = new AbortController(), jam = setTimeout(function () { batas.abort(); }, 25000);
    fetch('https://openlibrary.org/search.json?' + new URLSearchParams({ q: kata + ' ebook_access:public', fields: 'key,title,author_name,first_publish_year,ia,cover_i,language', limit: '36', page: String(hal) }), { signal: batas.signal }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      clearTimeout(jam); if (n !== no) return; var l = j.docs.filter(function (x) { return x.ia && x.ia.length; });
      if (!l.length && !tambahan) { kosong('<p><b>Tidak ada buku yang boleh dibaca lengkap dengan kata itu.</b></p><p>Coba judul aslinya, misalnya <i>treasure island</i> untuk Pulau Harta Karun.</p>'); return; }
      jml.textContent = j.numFound.toLocaleString('id-ID') + ' buku yang boleh dibaca lengkap'; if (!tambahan) w.textContent = ''; var u = kisi();
      l.forEach(function (x) {
        var a = (x.author_name || [''])[0], li = d.createElement('li'), b = { ind: 'Indonesia', eng: 'Inggris', dut: 'Belanda', may: 'Melayu', fre: 'Prancis', ger: 'Jerman', ara: 'Arab', spa: 'Spanyol', jav: 'Jawa' }[(x.language || [])[0]] || '';
        li.innerHTML = '<a class="bu" href="/buku/dunia/?id=' + encodeURIComponent(x.ia.slice(0, 8).join(',')) + '&j=' + encodeURIComponent(x.title) + '&p=' + encodeURIComponent(a) + '"><span class="sp"><span>' + (x.cover_i ? '<img src="https://covers.openlibrary.org/b/id/' + x.cover_i + '-M.jpg" width="180" height="270" alt="" loading="lazy">' : '<img src="data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 270"><rect width="180" height="270" fill="#0a4d3a"/><path d="M24 60h132M24 78h96" stroke="#ffd43b" stroke-width="8"/></svg>') + '" width="180" height="270" alt="">') + '</span></span><span class="rl"><span class="hg">Rp0' + (x.first_publish_year ? '<i>' + x.first_publish_year + '</i>' : '') + '</span></span><span class="jj"><b>' + U.aman(x.title) + '</b><small>' + U.aman([a, b && 'bahasa ' + b].filter(Boolean).join(', ')) + '</small></span></a>';
        u.appendChild(li);
      });
      lagi.hidden = hal * 36 >= j.numFound || !l.length;
    }).catch(function () { clearTimeout(jam); if (n === no) { if (tambahan) { hal--; lagi.hidden = false; U.roti('Belum bisa memuat lagi. Coba sekali lagi.'); } else kosong('<p><b>Open Library sedang lambat atau tidak bisa dihubungi.</b></p><p>Tunggu sebentar, lalu tekan Cari lagi. Sementara itu, coba cari <button type="button" class="tx-tb" data-ke="sini">di toko ini</button>.</p>'); } });
  }
  function jalan() { ({ sini: sini, indonesia: indonesia, dunia: dunia })[tempat](); }
  function pindah(t) { tempat = t; var i = $('input[name=tp][value=' + t + ']'); if (i) i.checked = true; q = new URLSearchParams(); if (kata) q.set('q', kata); if (t !== 'sini') q.set(t, '1'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '')); jalan(); }
  $$('input[name=tp]').forEach(function (i) { i.addEventListener('change', function () { pindah(i.value); }); });
  w.addEventListener('click', function (e) { var b = e.target.closest('[data-ke]'); if (b) pindah(b.dataset.ke); });
  $('.cr').addEventListener('submit', function (e) { e.preventDefault(); kata = $('#cr').value.trim(); $('#usul').hidden = true; $('#cr').blur(); pindah(tempat); });
  if (tempat === 'sini') $('#cr').addEventListener('input', function () { if (tempat !== 'sini') return; clearTimeout(tunda); tunda = setTimeout(function () { kata = $('#cr').value.trim(); $('#usul').hidden = true; sini(); }, 160); });
  lagi.addEventListener('click', function () { if (tempat === 'dunia') dunia(true); else tambah(); });
  jalan();
})();
