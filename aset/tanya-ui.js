/* Laci: tampilan obrolan asisten di halaman depan dan /tanya/. Mesinnya (tanya.js) dan pengetahuannya baru diambil saat kolomnya dipakai. */
(function () {
  'use strict';
  var d = document, w = window, S = d.querySelector('[data-laci]'); if (!S) return;
  function q(s) { return S.querySelector(s); } var F = q('form:not(.isian)'), I = F ? q('#laci-q') : d.getElementById('cari'), L = q('.laci-log'), C = q('.laci-cip'), U = q('.laci-ulang'), V = JSON.parse(S.getAttribute('data-laci')), T = null, IK = {}, janji = null, KY = 'urusanku:laci', R = [], nomor = 0, FAQ = {}, diam = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(t, a, k) { var e = d.createElement(t); for (var n in a || {}) if (a[n] != null && a[n] !== false) { if (n === 'klik') e.addEventListener('click', a[n]); else if (n === 'teks') e.textContent = a[n]; else e.setAttribute(n, a[n]); } (k || []).forEach(function (x) { if (x) e.appendChild(typeof x === 'string' ? d.createTextNode(x) : x); }); return e; }
  function muat() {
    if (janji) return janji; var skrip = new Promise(function (ya, gagal) { if (w.Tanya) return ya(); var s = el('script', { src: V.mesin }); s.onload = ya; s.onerror = gagal; d.head.appendChild(s); }), ambil = function (u) { return fetch(u, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); };
    janji = Promise.all([skrip, ambil(V.data), ambil(V.ikon).catch(function () { return {}; })]).then(function (h) { IK = h[2]; T = w.Tanya; T.siap(h[1]); return T; }); janji.catch(function () { janji = null; }); return janji;
  }

  // ---------- menulis jawaban ----------
  function baris(t) { return String(t).split('**').map(function (x, i) { return i % 2 ? el('strong', { teks: x }) : d.createTextNode(x); }); }
  function blok(teks) {
    var o = []; String(teks).split(/\n\n+/).forEach(function (b) { var l = b.split('\n'), awal = [], daftar = null; l.forEach(function (x) { var m = /^(?:(-)|(\d+)\.)\s+(.*)$/.exec(x); if (m) { var t = m[1] ? 'ul' : 'ol'; if (!daftar || daftar.tagName.toLowerCase() !== t) { daftar = el(t); awal.push(daftar); } daftar.appendChild(el('li', {}, baris(m[3]))); } else { daftar = null; awal.push(el('p', {}, baris(x))); } }); o = o.concat(awal); }); return o;
  }
  function ikon(u) { var k = IK[u], s = d.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = k ? k[1] : '<rect x="4" y="4" width="16" height="16" rx="4"/>'; var b = el('span', { class: 'laci-ikon' }, [s]); if (k) { b.style.setProperty('--w', k[2]); b.style.setProperty('--wg', k[3]); } return b; }
  function kartu(o, utama) { return el('a', { class: 'laci-alat' + (utama ? ' utama' : ''), href: o.u, 'data-stat': 'laci-alat' }, [ikon(o.iu || o.u), el('span', {}, [el('b', { teks: o.n }), el('small', { teks: o.k })]), utama ? el('i', { teks: 'Buka' }) : null]); }
  function cip(daftar, ket) { if (!daftar.length) return null; return el('ul', { class: 'laci-lanjut', 'aria-label': ket || 'Lanjutan' }, daftar.map(function (c) { return el('li', {}, [el('button', { type: 'button', teks: c[0], klik: function () { tanya(c[1], c[0]); } })]); })); }
  function jawaban(r) {
    var isi = blok(r.teks), pertama = r.alat[0], satu = r.id === 'alat' || r.id === 'aksi' || r.id === 'konv' || r.id === 'daerah' || r.alat.length === 1;
    if (r.langkah && r.langkah.length > 1) isi.push(el('ol', { class: 'laci-langkah', 'aria-label': 'Cara memakai' }, r.langkah.map(function (t) { return el('li', {}, baris(t)); })));
    if (pertama) { var l = r.alat.slice(0, r.id === 'nihil' ? 3 : 6); if (satu && l.length > 1 && r.id !== 'nihil') { isi.push(kartu(pertama, true), el('p', { class: 'laci-juga', teks: 'Mungkin juga cocok' })); l = l.slice(1, 4); isi.push(el('div', { class: 'laci-kisi' }, l.map(function (o) { return kartu(o); }))); } else isi.push(l.length === 1 ? kartu(l[0], true) : el('div', { class: 'laci-kisi' }, l.map(function (o) { return kartu(o); }))); }
    if (r.tautan.length || r.tombol.length) isi.push(el('p', { class: 'laci-tautan' }, r.tautan.map(function (t) { var luar = /^https?:/.test(t[1]); return el('a', { href: t[1], rel: luar ? 'noopener' : null, teks: t[0], 'data-stat': 'laci-tautan' }); }).concat(r.tombol.map(function (t) { return el('button', { type: 'button', teks: t[0], klik: function () { if (w.__rMasukan) w.__rMasukan(t[1], t[2]); } }); }))));
    var c = cip(r.cip); if (c) isi.push(c); return el('div', { class: 'laci-j' }, isi);
  }
  function simpan() { try { sessionStorage.setItem(KY, JSON.stringify(R.slice(-6))); } catch (e) { /* abaikan */ } }
  function buka() { L.hidden = false; S.classList.add('aktif'); U.hidden = false; }
  // kotak obrolan digeser supaya seluruhnya kelihatan, termasuk kolom untuk bertanya lagi
  function tampak() { var r = S.getBoundingClientRect(), m = d.querySelector('.bawah'), b = innerHeight - (m && getComputedStyle(m).display !== 'none' ? m.offsetHeight : 0); if (r.top < 0 || r.bottom > b) S.scrollIntoView({ block: 'start', behavior: diam ? 'auto' : 'smooth' }); }
  function gulir(e) { var y = e.offsetTop - 12; if (diam || !L.scrollTo) L.scrollTop = y; else L.scrollTo({ top: y, behavior: 'smooth' }); }

  // ---------- pertanyaan tentang alat tertentu dijawab dari bagian "Pertanyaan umum" di halaman alatnya ----------
  function faq(u) {
    if (FAQ[u]) return FAQ[u]; return (FAQ[u] = fetch(u, { credentials: 'omit' }).then(function (r) { return r.text(); }).then(function (h) {
      var x = new DOMParser().parseFromString(h, 'text/html'), o = []; x.querySelectorAll('dl.faq dt, dl.tanya dt').forEach(function (t) { var j = t.nextElementSibling; if (j && j.tagName === 'DD') o.push([t.textContent.trim(), j.textContent.replace(/\s+/g, ' ').trim()]); }); if (!o.length) x.querySelectorAll('.faq details').forEach(function (t) { var s = t.querySelector('summary'); if (s) o.push([s.textContent.trim(), t.textContent.replace(s.textContent, '').replace(/\s+/g, ' ').trim()]); }); return o.filter(function (z) { return z[1].length > 10 && z[1].length < 900; });
    }).catch(function () { FAQ[u] = null; return []; }));
  }
  function tambahFaq(o, wadah, ke) { faq(o.u).then(function (l) { if (!l.length || !wadah.isConnected || ke !== nomor) return; wadah.appendChild(el('p', { class: 'laci-juga', teks: 'Yang sering ditanyakan soal alat ini' })); wadah.appendChild(el('ul', { class: 'laci-lanjut' }, l.slice(0, 3).map(function (z) { return el('li', {}, [el('button', { type: 'button', teks: z[0], klik: function () { tulisFaq(z[0], z, o); } })]); }))); }); }
  function tulisFaq(teks, z, o) { var ke = ++nomor; R.push({ q: teks, f: [z[0], z[1], o.u, o.n] }); simpan(); buka(); var p = pertanyaan(teks); L.appendChild(p); L.appendChild(jawabFaq(z, o)); gulir(p); void ke; tampak(); }
  function jawabFaq(z, o) { return el('div', { class: 'laci-j' }, blok(z[1]).concat([kartu({ u: o.u, n: o.n, k: 'Buka alatnya' }, true)])); }
  function pertanyaan(t) { return el('p', { class: 'laci-q' }, [el('span', { teks: t })]); }

  // ---------- bertanya ----------
  function tanya(teks, label) {
    teks = String(teks || '').trim().slice(0, 300); if (!teks) { I.focus(); return; } var ke = ++nomor, p = pertanyaan(label || teks); buka(); L.appendChild(p); var tunggu = el('p', { class: 'laci-tunggu', role: 'status' }, [el('span', { class: 'lompat', teks: 'Laci sedang mencari' }), el('i'), el('i'), el('i')]); L.appendChild(tunggu); gulir(p); S.classList.add('mikir'); var mulai = Date.now();
    muat().then(function () {
      var lalu = T.ingat.alat, r = T.jawab(teks), soal = /\b(?:kenapa|mengapa|knp|apakah|apa bisa|bisakah|bisa ga|bisa gak|berapa lama|hasil\w*|batas\w*|setelah|aman|tersimpan|harus)\b/i.test(teks), pakaiFaq = lalu && (soal || r.id === 'nihil' || r.ragu || r.v < 7 || (r.alat[0] && r.alat[0].u === lalu.u)) ? faq(lalu.u).then(function (l) { var i = T.cocokTanya(teks, l.map(function (z) { return z[0]; })); return i < 0 ? null : l[i]; }) : Promise.resolve(null);
      return pakaiFaq.then(function (z) { return new Promise(function (s) { setTimeout(function () { s([r, z, lalu]); }, diam ? 0 : Math.max(0, 320 - (Date.now() - mulai))); }); });
    }).then(function (h) {
      if (!tunggu.isConnected) return; tunggu.remove(); S.classList.remove('mikir'); var r = h[0], j; if (h[1]) { T.ingat.alat = h[2]; R.push({ q: label || teks, f: [h[1][0], h[1][1], h[2].u, h[2].n] }); j = jawabFaq(h[1], h[2]); } else { R.push({ q: teks, l: label || null }); j = jawaban(r); } L.appendChild(j); simpan(); if (ke === nomor) { gulir(p); tampak(); } S.classList.add('buka'); setTimeout(function () { S.classList.remove('buka'); }, 900);
      if (!h[1] && r.alat[0] && (r.id === 'alat' || r.id === 'aksi' || r.id === 'konv') && !r.ragu && !(navigator.connection && navigator.connection.saveData)) tambahFaq(r.alat[0], j, ke);
      try { if (w.goatcounter && w.goatcounter.count && localStorage.getItem('skipgc') !== 't') w.goatcounter.count({ path: 'laci: ' + (r.id === 'nihil' && !h[1] ? 'belum ketemu' : 'terjawab'), title: 'Asisten', event: true }); } catch (e) { /* abaikan */ }
    }).catch(function (e) { S.classList.remove('mikir'); tunggu.remove(); if (w.console) console.warn(e); L.appendChild(el('div', { class: 'laci-j' }, [el('p', { teks: 'Pengetahuannya belum termuat. Periksa koneksi internet, lalu coba tanya lagi.' })])); });
  }
  w.LaciTanya = function (t) { tanya(t); tampak(); };
  if (F) F.addEventListener('submit', function (e) { e.preventDefault(); var t = I.value; if (!t.trim()) { I.focus(); return; } I.value = ''; if (w.matchMedia('(pointer: coarse)').matches) I.blur(); tanya(t); });
  I.addEventListener('focus', function () { muat().catch(function () { /* dicoba lagi saat bertanya */ }); }); C.addEventListener('pointerover', function () { muat().catch(function () { /* abaikan */ }); }, { once: true });
  C.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) tanya(b.getAttribute('data-q') || b.textContent); });
  U.addEventListener('click', function () { S.classList.remove('mikir'); nomor++; R = []; simpan(); L.replaceChildren(); L.hidden = true; U.hidden = true; S.classList.remove('aktif'); if (T) { T.ingat.aksi = ''; T.ingat.alat = null; } I.focus(); });
  // percakapan tadi dimunculkan lagi saat pengunjung kembali dari alatnya
  var awal = new URLSearchParams(location.search).get('q'), lama; try { lama = JSON.parse(sessionStorage.getItem(KY)) || []; } catch (e) { lama = []; }
  if (lama.length && !awal) muat().then(function () { if (nomor) return; R = lama; buka(); lama.forEach(function (x) { L.appendChild(pertanyaan(x.l || x.q)); L.appendChild(x.f ? jawabFaq([x.f[0], x.f[1]], { u: x.f[2], n: x.f[3] }) : jawaban(T.jawab(x.q))); }); var p = L.querySelectorAll('.laci-q'); L.scrollTop = p[p.length - 1].offsetTop - 12; }).catch(function () { /* abaikan */ });
  if (awal && S.hasAttribute('data-penuh')) { history.replaceState(null, '', location.pathname); tanya(awal); }
})();
