/* Pencarian makalah terbuka. Jurnal Indonesia: DOAJ. Seluruh dunia: OpenAlex, cadangannya DOAJ. Kedokteran: Europe PMC. */
(function () {
  'use strict';
  var d = document, U = window.Cabang, $ = U.q, $$ = U.qa, ul = $('#hs'), form = $('#fc'), K = 'makalah-simpanan', ISTILAH = /*ISTILAH*/{};
  function simpanan() { return U.muat(K, []); }
  function el(t, a, isi) { var n = d.createElement(t); Object.keys(a || {}).forEach(function (k) { if (k === 'teks') n.textContent = a[k]; else if (k === 'html') n.innerHTML = a[k]; else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), a[k]); else if (a[k] != null && a[k] !== false) n.setAttribute(k, a[k] === true ? '' : a[k]); }); (isi || []).forEach(function (x) { if (x) n.appendChild(x); }); return n; }
  function bersih(t) { var x = new DOMParser().parseFromString(String(t || ''), 'text/html').body.textContent.replace(/\s+/g, ' ').trim(); return x; }
  function rapiJudul(t) { t = bersih(t); if (t.length > 14 && t === t.toUpperCase()) { t = t.toLowerCase().replace(/(^|[.:?!]\s+)([a-zà-ÿ])/g, function (m, a, b) { return a + b.toUpperCase(); }); } return t; }
  function aman(u) { return /^https?:\/\//i.test(u || '') ? u : ''; }

  /* ---------- kutipan APA dan RIS ---------- */
  function namaApa(n) { n = n.replace(/\s+/g, ' ').trim(); if (n.indexOf(',') > 0) { var p = n.split(','); return p[0].trim() + ', ' + inisial(p[1]); } var k = n.split(' '); if (k.length === 1) return n; return k.pop() + ', ' + inisial(k.join(' ')); }
  function inisial(t) { return t.trim().split(/[\s.-]+/).filter(Boolean).map(function (x) { return x[0].toUpperCase() + '.'; }).join(' '); }
  function apa(m) {
    var p = m.pen.map(namaApa), a = p.length > 20 ? p.slice(0, 19).join(', ') + ', … ' + p[p.length - 1] : p.length > 1 ? p.slice(0, -1).join(', ') + ', & ' + p[p.length - 1] : p[0] || '';
    var v = m.vol ? ', <i>' + U.aman(m.vol) + '</i>' + (m.no ? '(' + U.aman(m.no) + ')' : '') : '', h = m.hal ? ', ' + U.aman(m.hal) : '', t = m.doi ? 'https://doi.org/' + m.doi : m.url;
    return (a ? U.aman(a) + (/\.$/.test(a) ? '' : '.') + ' ' : '') + '(' + (m.th || 't.t.') + '). ' + U.aman(m.j.replace(/\.$/, '')) + '. <i>' + U.aman(m.jr) + '</i>' + v + h + '. ' + U.aman(t);
  }
  function ris(l) { return l.map(function (m) { var h = (m.hal || '').split('-'); return ['TY  - JOUR', 'TI  - ' + m.j].concat(m.pen.map(function (p) { return 'AU  - ' + (p.indexOf(',') > 0 ? p : p.split(' ').length > 1 ? p.split(' ').pop() + ', ' + p.split(' ').slice(0, -1).join(' ') : p); }), ['PY  - ' + (m.th || ''), 'JO  - ' + m.jr, m.vol ? 'VL  - ' + m.vol : '', m.no ? 'IS  - ' + m.no : '', h[0] ? 'SP  - ' + h[0] : '', h[1] ? 'EP  - ' + h[1] : '', m.doi ? 'DO  - ' + m.doi : '', m.url ? 'UR  - ' + m.url : '', m.ab ? 'AB  - ' + m.ab : '', 'ER  - ', '']).filter(function (x, i, a) { return x || i === a.length - 1; }).join('\r\n'); }).join('\r\n'); }

  /* ---------- kartu ---------- */
  function kartu(m, diSimpanan) {
    var ada = function () { return simpanan().some(function (x) { return x.id === m.id; }); }, ab = m.ab ? el('p', { class: 'ab', teks: m.ab, lang: m.bhs === 'id' ? null : m.bhs || null }) : null, bar, kt = [m.jr && el('b', { teks: m.jr }), d.createTextNode([m.th, m.sit ? 'dikutip ' + m.sit + ' kali' : ''].filter(Boolean).map(function (x) { return ', ' + x; }).join(''))];
    var li = el('li', {}, [el('h3', {}, [el('a', { href: m.url, target: '_blank', rel: 'noopener', teks: m.j })]), el('p', { class: 'kt' }, kt), m.pen.length ? el('p', { class: 'kt', teks: m.pen.slice(0, 5).join(', ') + (m.pen.length > 5 ? ', dan ' + (m.pen.length - 5) + ' lainnya' : '') }) : null, ab,
      bar = el('div', { class: 'baris' }, [el('a', { class: 'tb isi', href: m.pdf || m.url, target: '_blank', rel: 'noopener', teks: m.pdf ? 'Buka PDF' : 'Baca lengkap', onclick: function () { U.hitung('makalah buka'); } })])]);
    if (ab && m.ab.length > 260) bar.appendChild(el('button', { type: 'button', class: 'tx-tb', teks: 'Abstrak lengkap', onclick: function () { this.textContent = ab.classList.toggle('buka') ? 'Ringkas abstrak' : 'Abstrak lengkap'; } }));
    if (ab && m.bhs !== 'id' && 'Translator' in window && !/\b(yang|dengan|penelitian|untuk)\b/i.test(m.ab)) bar.appendChild(el('button', { type: 'button', class: 'tx-tb', teks: 'Terjemahkan', onclick: function () { var b = this; b.disabled = true; b.textContent = 'Menerjemahkan'; terjemah(m.ab).then(function (t) { ab.insertAdjacentElement('afterend', el('p', { class: 'id', teks: t })); b.remove(); }).catch(function () { b.disabled = false; b.textContent = 'Terjemahkan'; U.roti('Penerjemah belum siap di peramban ini. Pakai menu Terjemahkan di Chrome.'); }); } }));
    bar.appendChild(el('button', { type: 'button', class: 'tx-tb', teks: 'Kutip', onclick: function () { var k = $('.kutip', li); if (k) { k.remove(); return; } li.appendChild(el('div', { class: 'kutip' }, [el('p', { html: apa(m) }), el('button', { type: 'button', class: 'tb kecil', teks: 'Salin kutipan APA', onclick: function () { U.salin(bersih(apa(m)), 'Kutipan APA tersalin.'); } })])); } }));
    var s = el('button', { type: 'button', class: 'tx-tb', teks: ada() ? 'Tersimpan' : 'Simpan', 'aria-pressed': String(ada()), onclick: function () { var l = simpanan(); if (ada()) { l = l.filter(function (x) { return x.id !== m.id; }); if (diSimpanan) li.remove(); } else { l.unshift(m); U.roti('Disimpan. Lihat di Simpanan saya.'); } if (!U.simpan(K, l)) U.roti('Penyimpanan perangkat penuh.'); s.textContent = ada() ? 'Tersimpan' : 'Simpan'; s.setAttribute('aria-pressed', String(ada())); if (diSimpanan) gambarSimpanan(); } });
    if (diSimpanan) s.textContent = 'Hapus'; bar.appendChild(s); return li;
  }
  var mesin = null;
  function terjemah(t) { return (mesin ? Promise.resolve(mesin) : window.Translator.create({ sourceLanguage: 'en', targetLanguage: 'id' }).then(function (m) { return (mesin = m); })).then(function (m) { return m.translate(t); }); }

  /* ---------- halaman simpanan ---------- */
  function gambarSimpanan() {
    var l = simpanan(); ul.textContent = ''; $('#alat-s').hidden = !l.length;
    if (!l.length) { ul.appendChild(el('li', { style: 'border:0;background:none;padding:0' }, [el('div', { class: 'kosong', html: '<p><b>Belum ada makalah yang disimpan.</b></p><p>Tekan Simpan di hasil pencarian, dan makalahnya terkumpul di sini. <a href="/makalah/">Mulai mencari</a></p>' })])); return; }
    l.forEach(function (m) { ul.appendChild(kartu(m, true)); });
  }
  if (!form) {
    gambarSimpanan();
    $('#s-salin').addEventListener('click', function () { U.salin(simpanan().map(function (m) { return bersih(apa(m)); }).sort(function (a, b) { return a.localeCompare(b, 'id'); }).join('\n\n'), 'Daftar pustaka tersalin, sudah urut abjad.'); });
    $('#s-ris').addEventListener('click', function () { U.unduh('makalah-simpanan.ris', ris(simpanan()), 'application/x-research-info-systems'); });
    $('#s-kosong').addEventListener('click', function () { var b = this; if (b.dataset.ya) { U.simpan(K, []); delete b.dataset.ya; b.textContent = 'Kosongkan'; gambarSimpanan(); } else { b.dataset.ya = 1; b.textContent = 'Tekan sekali lagi untuk mengosongkan'; setTimeout(function () { delete b.dataset.ya; b.textContent = 'Kosongkan'; }, 4000); } });
    return;
  }

  /* ---------- pencarian ---------- */
  var jml = $('#jml'), lagi = $('#lagi'), saran = $('#saran'), lain = $('#lain'), no = 0, hal = 1, S = {}, HENTI = ' di ke dari dan yang untuk pada dengan terhadap dalam oleh atau sebagai antara the of in on and for to a an ';
  function kata(q) { return q.replace(/[^\p{L}\p{N}\s'-]/gu, ' ').split(/\s+/).filter(function (x) { return x && HENTI.indexOf(' ' + x.toLowerCase() + ' ') < 0; }); }
  function ambil(u, o) { var b = new AbortController(), t = setTimeout(function () { b.abort(); }, 20000); return fetch(u, Object.assign({ signal: b.signal }, o)).then(function (r) { clearTimeout(t); if (!r.ok) { var e = new Error(r.status); throw e; } return r.json(); }); }
  function doaj(s, longgar) {
    var k = kata(s.q); if (!k.length) return Promise.resolve({ n: 0, l: [] });
    var f = '(' + k.map(function (x) { return x.replace(/-/g, ' ').trim(); }).join(longgar ? ' OR ' : ' AND ') + ')' + (s.s === 'indonesia' ? ' AND bibjson.journal.country:ID' : '') + (s.th ? ' AND bibjson.year:[' + s.th + ' TO 2099]' : '');
    return ambil('https://doaj.org/api/search/articles/' + encodeURIComponent(f) + '?page=' + hal + '&pageSize=15' + (s.ur ? '&sort=created_date%3Adesc' : '')).then(function (j) {
      return { n: j.total, l: (j.results || []).map(function (r) {
        var b = r.bibjson, id = {}; (b.identifier || []).forEach(function (x) { id[x.type] = x.id; }); var L = (b.link || []).filter(function (x) { return x.type === 'fulltext' && aman(x.url); }), p = L.filter(function (x) { return /pdf/i.test(x.content_type || '') && /pdf|download|view\/\d+\/\d+/i.test(x.url); })[0], u = (L[0] || {}).url || (id.doi ? 'https://doi.org/' + id.doi : 'https://doaj.org/article/' + r.id), jr = b.journal || {};
        return { id: 'd' + r.id, j: rapiJudul(b.title), pen: (b.author || []).map(function (a) { return bersih(a.name); }).filter(Boolean), jr: bersih(jr.title), th: b.year || '', vol: jr.volume || '', no: jr.number || '', hal: [b.start_page, b.end_page].filter(Boolean).join('-'), doi: id.doi || '', url: u, pdf: p ? p.url : '', ab: bersih(b.abstract), bhs: (jr.language || []).indexOf('ID') >= 0 && /\b(yang|dengan|penelitian|untuk)\b/i.test(b.abstract || '') ? 'id' : 'en' };
      }) };
    });
  }
  function openalex(s) {
    return ambil('https://api.openalex.org/works?' + new URLSearchParams({ search: kata(s.q).join(' '), filter: 'is_oa:true,has_abstract:true' + (s.th ? ',from_publication_date:' + s.th + '-01-01' : ''), sort: s.ur ? 'publication_date:desc' : 'relevance_score:desc', 'per-page': '15', page: String(hal), select: 'id,display_name,publication_year,authorships,primary_location,best_oa_location,cited_by_count,abstract_inverted_index,doi,language,biblio' })).then(function (j) {
      return { n: j.meta.count, l: j.results.map(function (r) {
        var o = r.best_oa_location || r.primary_location || {}, a = [], ix = r.abstract_inverted_index || {}; Object.keys(ix).forEach(function (w) { ix[w].forEach(function (p) { a[p] = w; }); }); var b = r.biblio || {}, doi = (r.doi || '').replace('https://doi.org/', '');
        return { id: 'o' + r.id.split('/').pop(), j: rapiJudul(r.display_name), pen: (r.authorships || []).map(function (x) { return x.author.display_name; }), jr: ((r.primary_location || {}).source || {}).display_name || '', th: r.publication_year || '', vol: b.volume || '', no: b.issue || '', hal: [b.first_page, b.last_page].filter(Boolean).join('-'), doi: doi, url: aman(o.landing_page_url) || r.doi || aman(o.pdf_url) || r.id, pdf: aman(o.pdf_url), ab: bersih(a.join(' ').replace(/^abstract:?\s*/i, '')), bhs: r.language || 'en', sit: r.cited_by_count };
      }) };
    });
  }
  function epmc(s) {
    return ambil('https://www.ebi.ac.uk/europepmc/webservices/rest/search?' + new URLSearchParams({ query: '(' + kata(s.q).join(' ') + ') AND OPEN_ACCESS:y' + (s.th ? ' AND PUB_YEAR:[' + s.th + ' TO 2099]' : '') + (s.ur ? ' sort_date:y' : ''), format: 'json', resultType: 'core', pageSize: '15', cursorMark: hal > 1 && S.kursor ? S.kursor : '*' })).then(function (j) {
      S.kursor = j.nextCursorMark; return { n: j.hitCount, l: ((j.resultList || {}).result || []).map(function (r) {
        var i = r.journalInfo || {}, T = ((r.fullTextUrlList || {}).fullTextUrl || []).filter(function (x) { return /Open|Free/i.test(x.availability || ''); }), p = T.filter(function (x) { return x.documentStyle === 'pdf'; })[0], h = T.filter(function (x) { return x.documentStyle === 'html'; })[0];
        return { id: 'e' + r.id, j: bersih(r.title).replace(/\.$/, ''), pen: (r.authorString || '').replace(/\.$/, '').split(', ').filter(Boolean).map(function (x) { return /^(.+) ([A-Z]{1,3})$/.test(x) ? x.replace(/^(.+) ([A-Z]{1,3})$/, function (m, a, b) { return a + ', ' + b.split('').join('. ') + '.'; }) : x; }), jr: (i.journal || {}).title || '', th: r.pubYear || '', vol: i.volume || '', no: i.issue || '', hal: r.pageInfo || '', doi: r.doi || '', url: h ? h.url : r.doi ? 'https://doi.org/' + r.doi : 'https://europepmc.org/article/' + r.source + '/' + r.id, pdf: p ? p.url : '', ab: bersih(r.abstractText), bhs: r.language === 'ind' ? 'id' : 'en', sit: r.citedByCount };
      }) };
    });
  }
  function inggris(q) { // terjemahan istilah sederhana untuk saran pencarian dunia
    var t = ' ' + q.toLowerCase() + ' ', kena = 0; Object.keys(ISTILAH).sort(function (a, b) { return b.length - a.length; }).forEach(function (k) { if (t.indexOf(' ' + k.toLowerCase() + ' ') >= 0) { t = t.replace(' ' + k.toLowerCase() + ' ', ' <' + ISTILAH[k] + '> '); kena++; } });
    if (!kena) return ''; var sisa = t.replace(/<[^>]+>/g, '').trim().split(/\s+/).filter(function (x) { return x && HENTI.indexOf(' ' + x + ' ') < 0; }); if (sisa.length > 1) return ''; return t.replace(/[<>]/g, '').trim();
  }
  function luar(q) { var k = encodeURIComponent(q); return '<p class="bantu" style="margin-top:22px">Cari kata yang sama di tempat lain: <a target="_blank" rel="noopener" href="https://scholar.google.com/scholar?hl=id&q=' + k + '">Google Scholar</a>, <a target="_blank" rel="noopener" href="https://garuda.kemdiktisaintek.go.id/documents?search=' + k + '">Garuda</a>, <a target="_blank" rel="noopener" href="https://www.neliti.com/id/search?q=' + k + '">Neliti</a>.</p>'; }
  function cari(tambah) {
    S = { q: $('#q').value.trim(), s: ($('input[name=s]:checked') || {}).value || 'indonesia', th: $('#th').value, ur: $('#ur').value, kursor: tambah ? S.kursor : null }; if (!S.q) { ul.textContent = ''; jml.hidden = lagi.hidden = saran.hidden = lain.hidden = true; return; }
    var n = ++no, p = new URLSearchParams(); p.set('q', S.q); if (S.s !== 'indonesia') p.set('s', S.s); if (S.th) p.set('th', S.th); if (S.ur) p.set('ur', S.ur);
    if (!tambah) { hal = 1; history.replaceState(null, '', location.pathname + '?' + p); ul.textContent = ''; ul.appendChild(el('li', { style: 'border:0;background:none;padding:0' }, [el('p', { class: 'tunggu', teks: 'Mencari makalah tentang ' + S.q })])); jml.hidden = lain.hidden = saran.hidden = true; } else hal++; lagi.hidden = true;
    var kerja = S.s === 'medis' ? epmc(S) : S.s === 'dunia' ? openalex(S).catch(function (e) { S.cadangan = true; return doaj(S); }) : doaj(S).then(function (h) { if (h.n > 2 || tambah || kata(S.q).length < 2) return h; return doaj(S, true).then(function (x) { x.longgar = true; return x; }); });
    kerja.then(function (h) {
      if (n !== no) return; if (!tambah) ul.textContent = '';
      if (!h.l.length && !tambah) { ul.appendChild(el('li', { style: 'border:0;background:none;padding:0' }, [el('div', { class: 'kosong', html: '<p><b>Belum ada makalah terbuka dengan kata itu.</b></p><p>' + (S.s === 'indonesia' ? 'Kurangi kata kuncinya, atau pilih Seluruh dunia dan pakai istilah Inggrisnya.' : 'Pakai kata kunci bahasa Inggris yang lebih umum, misalnya <i>mental health adolescents</i>.') + '</p>' })])); }
      h.l.forEach(function (m) { if (m.j) ul.appendChild(kartu(m)); });
      jml.hidden = !h.n; jml.textContent = h.longgar ? 'Tidak ada yang memuat semua kata. Ini makalah yang paling mendekati.' : h.n.toLocaleString('id-ID') + ' makalah yang boleh dibaca lengkap'; lagi.hidden = !h.l.length || hal * 15 >= h.n || hal > 60;
      var en = S.s === 'indonesia' ? '' : inggris(S.q); saran.hidden = true; if (en && en !== S.q.toLowerCase()) { saran.className = 'saran'; saran.textContent = 'Jurnal internasional memakai istilah Inggris. Coba cari '; saran.appendChild(el('button', { type: 'button', class: 'tx-tb', teks: en, lang: 'en', onclick: function () { $('#q').value = en; cari(); } })); saran.hidden = false; }
      lain.innerHTML = luar(S.q); lain.hidden = false; if (!tambah) U.hitung('makalah cari ' + S.s);
    }).catch(function (e) {
      if (n !== no) return; if (tambah) { hal--; lagi.hidden = false; U.roti('Belum bisa memuat lagi. Coba sekali lagi.'); return; }
      ul.textContent = ''; ul.appendChild(el('li', { style: 'border:0;background:none;padding:0' }, [el('div', { class: 'kosong', html: '<p><b>' + (navigator.onLine === false ? 'Kamu sedang tanpa internet.' : 'Katalognya sedang sibuk.') + '</b></p><p>' + (navigator.onLine === false ? 'Sambungkan internet, lalu tekan Cari lagi.' : 'Tunggu beberapa detik lalu tekan Cari lagi, atau pilih tempat pencarian yang lain.') + '</p>' })])); lain.innerHTML = luar(S.q); lain.hidden = false;
    });
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); $('#q').blur(); cari(); });
  $$('input[name=s],#th,#ur').forEach(function (x) { x.addEventListener('change', function () { if ($('#q').value.trim()) cari(); }); });
  lagi.addEventListener('click', function () { cari(true); });
  var p0 = new URLSearchParams(location.search); if (p0.get('s')) { var r = $('input[name=s][value="' + p0.get('s').replace(/\W/g, '') + '"]'); if (r) r.checked = true; } if (p0.get('th')) $('#th').value = p0.get('th'); if (p0.get('ur')) $('#ur').value = p0.get('ur'); if (p0.get('q')) $('#q').value = p0.get('q');
  if ($('#q').value.trim()) cari();
})();
