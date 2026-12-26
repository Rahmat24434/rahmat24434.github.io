/* Ruang Baca: bagian yang dipakai semua halaman. Tampilan bacaan, pemenggalan kalimat, dan pembaca suara dari peramban. */
(function () {
  'use strict';
  var d = document, w = window, B = w.Baca = w.Baca || {};

  B.ambil = function (k, bawaan) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? bawaan : v; } catch (e) { return bawaan; } };
  B.simpan = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  B.el = function (t, a, isi) {
    var n = d.createElement(t);
    if (a) Object.keys(a).forEach(function (k) {
      if (k === 'teks') n.textContent = a[k]; else if (k === 'html') n.innerHTML = a[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), a[k]);
      else if (a[k] != null && a[k] !== false) n.setAttribute(k, a[k] === true ? '' : a[k]);
    });
    (Array.isArray(isi) ? isi : isi ? [isi] : []).forEach(function (x) { if (x) n.appendChild(typeof x === 'string' ? d.createTextNode(x) : x); });
    return n;
  };
  B.aman = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  B.ikon = function (n) { var s = d.getElementById('ikon-' + n); return '<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">' + (s ? s.innerHTML : '') + '</svg>'; };
  var jam;
  B.pesan = function (t, lama) {
    var r = d.querySelector('.roti') || d.body.appendChild(B.el('div', { class: 'roti', role: 'status' }));
    r.textContent = t; r.hidden = false; clearTimeout(jam);
    jam = setTimeout(function () { r.hidden = true; }, lama || 4200);
  };
  B.angka = function (n, k) { return Number(n || 0).toLocaleString('id-ID', { maximumFractionDigits: k || 0 }); };
  B.tanggal = function (t, gaya) { return new Date(t).toLocaleDateString('id-ID', gaya || { day: 'numeric', month: 'long', year: 'numeric' }); };
  B.isoLokal = function (t) { var x = t ? new Date(t) : new Date(); return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); };
  B.unduh = function (nama, isi, tipe) {
    var b = isi instanceof Blob ? isi : new Blob([isi], { type: tipe || 'text/plain;charset=utf-8' }), a = B.el('a', { href: URL.createObjectURL(b), download: nama });
    d.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 20000);
  };
  B.bagikan = function (judul, teks, url) {
    if (navigator.share) return navigator.share({ title: judul, text: teks, url: url }).catch(function () { /* dibatalkan */ });
    return B.salin(teks + (url ? '\n' + url : ''));
  };
  B.salin = function (t) {
    var ok = function () { B.pesan('Tersalin. Tinggal tempel di chat atau dokumenmu.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(ok, cara2);
    return cara2();
    function cara2() { var a = B.el('textarea', { style: 'position:fixed;left:-999px' }); a.value = t; d.body.appendChild(a); a.select(); try { d.execCommand('copy'); ok(); } catch (e) { B.pesan('Peramban menolak menyalin. Blok teksnya lalu salin sendiri.'); } a.remove(); return Promise.resolve(); }
  };

  /* ---------- tampilan bacaan ---------- */
  var KT = 'baca-tampilan';
  B.tampilan = Object.assign({ uk: 19, jb: 1.75, huruf: 'literata', tema: 'auto' }, B.ambil(KT, {}));
  B.terapkan = function () {
    var t = B.tampilan, r = d.documentElement;
    r.style.setProperty('--uk', t.uk / 16 + 'rem'); r.style.setProperty('--jb', t.jb);
    if (t.huruf === 'literata') r.removeAttribute('data-huruf'); else r.setAttribute('data-huruf', t.huruf);
    if (t.tema === 'auto') r.removeAttribute('data-tema'); else r.setAttribute('data-tema', t.tema);
    B.simpan(KT, t);
  };
  /* panel "Tampilan" yang sama untuk cerita dan pembaca buku */
  B.panelTampilan = function (wadah, berubah) {
    function pilihan(nama, judul, opsi) {
      return '<fieldset><legend>' + judul + '</legend><div class="pil">' + opsi.map(function (o) {
        return '<label><input type="radio" name="tp-' + nama + '" value="' + o[0] + '"' + (String(B.tampilan[nama]) === String(o[0]) ? ' checked' : '') + '><span' + (o[2] ? ' style="' + o[2] + '"' : '') + '>' + o[1] + '</span></label>';
      }).join('') + '</div></fieldset>';
    }
    wadah.innerHTML = '<fieldset><legend>Ukuran huruf</legend><div class="baris" style="flex-wrap:nowrap"><button type="button" class="tb kecil" data-uk="-1" aria-label="Perkecil huruf">A</button><input type="range" min="15" max="34" step="1" value="' + B.tampilan.uk + '" aria-label="Ukuran huruf"><button type="button" class="tb kecil" data-uk="1" aria-label="Perbesar huruf" style="font-size:1.25rem">A</button></div></fieldset>' +
      pilihan('tema', 'Warna halaman', [['auto', 'Ikut perangkat'], ['terang', 'Terang'], ['krem', 'Krem'], ['gelap', 'Gelap']]) +
      pilihan('huruf', 'Bentuk huruf', [['literata', 'Literata', 'font-family:Literata'], ['figtree', 'Figtree', 'font-family:Figtree'], ['atkinson', 'Atkinson', 'font-family:Atkinson'], ['disleksia', 'Ramah disleksia', 'font-family:OpenDyslexic;font-size:.9rem']]) +
      pilihan('jb', 'Jarak baris', [['1.5', 'Rapat'], ['1.75', 'Sedang'], ['2.1', 'Longgar']]);
    var geser = wadah.querySelector('input[type=range]');
    function pakai() { B.terapkan(); if (berubah) berubah(); }
    wadah.addEventListener('input', function (e) {
      var t = e.target;
      if (t === geser) B.tampilan.uk = +t.value;
      else if (t.name === 'tp-jb') B.tampilan.jb = +t.value;
      else if (/^tp-/.test(t.name)) B.tampilan[t.name.slice(3)] = t.value;
      pakai();
    });
    wadah.addEventListener('click', function (e) {
      var b = e.target.closest('[data-uk]'); if (!b) return;
      B.tampilan.uk = Math.max(15, Math.min(34, B.tampilan.uk + +b.getAttribute('data-uk'))); geser.value = B.tampilan.uk; pakai();
    });
  };

  /* ---------- kalimat ---------- */
  var SINGKAT = /(?:\b(?:a\.s|s\.a\.w|r\.a|s\.w\.t|dll|dsb|dst|hlm|hal|no|jl|dr|drs|ir|prof|mr|mrs|ms|st|vs|bpk|yth|a\.n|u\.p|tgl|cf|pt|cv)|\b[A-Z])\.$/i;
  B.kalimat = function (t) {
    var o = [], re = /[.!?…]+["”’)\]»]*\s+|\n+/g, a = 0, m;
    while ((m = re.exec(t))) {
      var potong = t.slice(a, m.index + m[0].replace(/\s+$/, '').length), lanjut = t.slice(re.lastIndex, re.lastIndex + 1);
      if (/\.$/.test(potong) && SINGKAT.test(potong)) continue;
      if (/["”’)]$/.test(potong) && lanjut && lanjut === lanjut.toLowerCase() && /[a-z]/.test(lanjut)) continue;
      if (t.slice(a, re.lastIndex).trim()) o.push([a, re.lastIndex]);
      a = re.lastIndex;
    }
    if (t.slice(a).trim()) o.push([a, t.length]);
    return o;
  };
  /* membungkus tiap kalimat dalam elemen dengan <span class="kl"> tanpa mengubah isinya */
  B.bungkusKalimat = function (p) {
    if (p._kl) return p._kl;
    var simpul = [], jalan = d.createTreeWalker(p, NodeFilter.SHOW_TEXT), n, posisi = 0;
    while ((n = jalan.nextNode())) { simpul.push({ n: n, a: posisi, b: posisi + n.data.length }); posisi += n.data.length; }
    var daftar = B.kalimat(p.textContent), hasil = daftar.map(function (r) { return { teks: p.textContent.slice(r[0], r[1]).trim(), el: [], a: r[0], b: r[1] }; });
    simpul.forEach(function (s) {
      var bagian = hasil.filter(function (h) { return h.a < s.b && h.b > s.a; });
      if (!bagian.length) return;
      var f = d.createDocumentFragment(), t = s.n.data;
      bagian.forEach(function (h) {
        var sp = B.el('span', { class: 'kl', teks: t.slice(Math.max(h.a, s.a) - s.a, Math.min(h.b, s.b) - s.a) });
        h.el.push(sp); f.appendChild(sp);
      });
      var habis = Math.min(bagian[bagian.length - 1].b, s.b) - s.a;
      if (habis < t.length) f.appendChild(d.createTextNode(t.slice(habis)));
      s.n.parentNode.replaceChild(f, s.n);
    });
    p._kl = hasil;
    return hasil;
  };

  /* ---------- suara ---------- */
  var syn = w.speechSynthesis;
  B.suaraAda = !!(syn && w.SpeechSynthesisUtterance);
  B.daftarSuara = function (bhs) {
    if (!B.suaraAda) return [];
    var v = syn.getVoices().filter(function (x) { var k = x.lang.replace('_', '-').toLowerCase().split('-')[0]; return (k === 'in' ? 'id' : k === 'jw' ? 'jv' : k) === bhs; }); // Android lama memakai kode "in" untuk Indonesia
    function nilai(x) { return (/natural|neural|online/i.test(x.name) ? 4 : 0) + (/google/i.test(x.name) ? 2 : 0) + (x.localService ? 0 : 1); }
    return v.sort(function (a, b) { return nilai(b) - nilai(a); });
  };
  if (B.suaraAda) syn.getVoices();
  B.tungguSuara = function () {
    return new Promise(function (ya) {
      if (!B.suaraAda || syn.getVoices().length) return ya();
      var beres = false; function selesai() { if (!beres) { beres = true; ya(); } }
      syn.addEventListener ? syn.addEventListener('voiceschanged', selesai, { once: true }) : (syn.onvoiceschanged = selesai);
      setTimeout(selesai, 700);
    });
  };
  /* o: {ambil(i) -> {teks, bhs} | null, saat(i), henti(), habis()} */
  B.Pelantun = function (o) {
    var i = 0, jalan = false, kini = null, tanda = 0;
    var S = {
      laju: +B.ambil('baca-laju', 1), suara: B.ambil('baca-suara', {}),
      get jalan() { return jalan; }, get i() { return i; },
      mulai: function (n) { if (n != null) i = n; jalan = true; ucap(); },
      jeda: function () { jalan = false; tanda++; syn.cancel(); if (o.henti) o.henti(); },
      loncat: function (n) { i = Math.max(0, i + n); if (jalan) ucap(); else if (o.saat) o.saat(i); },
      aturLaju: function (v) { S.laju = +v; B.simpan('baca-laju', S.laju); if (jalan) ucap(); },
      aturSuara: function (bhs, nama) { S.suara[bhs] = nama; B.simpan('baca-suara', S.suara); if (jalan) ucap(); }
    };
    function ucap() {
      var ini = ++tanda; syn.cancel();
      var p = o.ambil(i);
      if (p === undefined) return; // menunggu halaman berikutnya
      if (!p) { jalan = false; if (o.habis) o.habis(); return; }
      if (!p.teks || !/[\p{L}\p{N}]/u.test(p.teks)) { i++; return ucap(); }
      if (o.saat) o.saat(i);
      var u = new SpeechSynthesisUtterance(p.teks), bhs = p.bhs || 'id', v = B.daftarSuara(bhs);
      if (!v.length && (bhs === 'jv' || bhs === 'su')) v = B.daftarSuara('id');
      var pilih = v.filter(function (x) { return x.name === S.suara[bhs]; })[0] || v[0];
      if (pilih) { u.voice = pilih; u.lang = pilih.lang; } else u.lang = { id: 'id-ID', en: 'en-US', jv: 'jv-ID', su: 'su-ID' }[bhs] || bhs;
      u.rate = S.laju;
      u.onend = function () { if (ini !== tanda || !jalan) return; i++; ucap(); };
      u.onerror = function (e) {
        if (ini !== tanda || e.error === 'canceled' || e.error === 'interrupted') return;
        jalan = false; if (o.henti) o.henti();
        B.pesan(e.error === 'not-allowed' ? 'Peramban menahan suara. Ketuk tombol putar sekali lagi.' : 'Suara berhenti: peramban ini tidak bisa membacakan bahasa tersebut.');
      };
      kini = u; // disimpan supaya tidak dibuang peramban sebelum selesai
      setTimeout(function () { if (ini === tanda) syn.speak(kini); }, 60);
    }
    w.addEventListener('pagehide', function () { if (jalan) syn.cancel(); });
    return S;
  };
  B.CARA_SUARA = 'Suara Bahasa Indonesia belum terpasang di perangkat ini. Di Android buka Setelan, cari "Teks ke ucapan", lalu unduh Bahasa Indonesia. Di Windows, peramban Edge sudah membawanya.';

  /* ---------- riwayat baca (hanya di perangkat ini) ---------- */
  B.riwayat = function () { return B.ambil('baca-riwayat', []); };
  B.catat = function (r) {
    var l = B.riwayat().filter(function (x) { return x.u !== r.u; }), lama = B.riwayat().filter(function (x) { return x.u === r.u; })[0] || {};
    l.unshift(Object.assign({}, lama, r, { t: Date.now() })); B.simpan('baca-riwayat', l.slice(0, 200));
  };
})();
