/* Halaman depan urusanku.id: pencarian alat dari sepuluh aplikasi, isian "Saya mau" yang
   mengetik contoh sendiri, tombol yang menampilkan ikon alat tujuan, dan bantuan di halaman 404. Indeks (cari.json) baru diambil saat dibutuhkan. */
(function () {
  'use strict';
  var d = document, w = window;
  var input = d.getElementById('cari');
  if (!input) return;
  var daftar = d.getElementById('hasil');
  var kosong = d.getElementById('hasil-kosong');
  var status = d.getElementById('hasil-status');
  var tuju = d.getElementById('tuju'), tujuIkon = tuju ? tuju.querySelector('img') : null, tujuUrl = '/alatku/kompres-pdf.html';
  var halaman404 = d.body.getAttribute('data-halaman') === '404';
  var MAKS = 8;
  var data = null, janji = null, pilih = -1, terakhir = [], tokenAkhir = [];

  var HENTI = { saya: 1, mau: 1, ingin: 1, aku: 1, cara: 1, untuk: 1, dan: 1, yang: 1, di: 1, ke: 1, dari: 1, online: 1, gratis: 1, aplikasi: 1, alat: 1, html: 1 };
  var SINONIM = {
    foto: ['gambar'], gambar: ['foto'], image: ['gambar', 'foto'], jpeg: ['jpg'],
    sholat: ['salat', 'shalat'], salat: ['sholat'], shalat: ['sholat'], solat: ['sholat'],
    ramadhan: ['ramadan', 'imsakiyah'], puasa: ['imsakiyah', 'ramadan'], lebaran: ['thr', 'idulfitri'],
    pns: ['asn'], asn: ['pns'], resume: ['cv'], kecilkan: ['kompres'], perkecil: ['kompres'], compress: ['kompres'],
    background: ['latar'], bg: ['latar'], gaji: ['upah'], upah: ['gaji'], izin: ['ijin'], ijin: ['izin'],
    kwitansi: ['kuitansi'], kuitansi: ['kwitansi'], pasfoto: ['pas', 'foto'], merge: ['gabung'], split: ['pisah']
  };

  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/([a-z])([0-9])/g, '$1 $2').replace(/([0-9])([a-z])/g, '$1 $2')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function siapkan(j) {
    return j.h.map(function (r, i) {
      var s = j.s[r[0]];
      var beranda = r[1] === '' && r[4] !== 3;
      var label = beranda ? s[1] : r[2];
      return {
        i: i, s: s, url: '/' + s[0] + '/' + r[1], label: label, beranda: beranda, daerah: r[4] === 1, utama: r[4] === 2 || r[4] === 3,
        kata: norm(label + ' ' + (beranda ? r[2] + ' ' : '') + (r[3] || '')).split(' '),
        nama: norm(s[1])
      };
    });
  }

  function ambil() {
    if (!janji) {
      janji = fetch(input.getAttribute('data-indeks'), { credentials: 'omit' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (j) { data = siapkan(j); return data; })
        .catch(function () { janji = null; return null; });
    }
    return janji;
  }

  function tokenDari(q) {
    var semua = norm(q).split(' ').filter(Boolean);
    var isi = semua.filter(function (t) { return !HENTI[t]; });
    if (!isi.length) isi = semua.filter(function (t) { return t !== 'html'; });
    return isi.slice(0, 8).map(function (t) { return [t].concat(SINONIM[t] || []); });
  }

  function nilai(e, token) {
    var total = 0, kenaNama = false;
    for (var t = 0; t < token.length; t++) {
      var alt = token[t], best = 0;
      for (var a = 0; a < alt.length; a++) {
        var q = alt[a], asli = a === 0;
        for (var k = 0; k < e.kata.length; k++) {
          var wd = e.kata[k];
          if (wd === q) best = Math.max(best, asli ? 3 : 2.5);
          else if (q.length >= 2 && wd.indexOf(q) === 0) best = Math.max(best, asli ? 2 : 1.5);
        }
        if (q.length >= 3 && e.nama.indexOf(q) === 0) {
          best = Math.max(best, 1);
          if (q.length >= e.nama.length - 1) kenaNama = true;
        }
      }
      if (!best) return 0;
      total += best;
    }
    // Beranda aplikasi didahulukan hanya bila namanya yang dicari; halaman alat yang tepat lebih berguna.
    if (e.beranda) total += kenaNama ? 2 : -1;
    if (e.utama) total += 0.4;
    if (e.daerah) total -= 1.6;
    return total;
  }

  function cari(q) {
    var token = tokenDari(q);
    tokenAkhir = token;
    if (!token.length || !data) return [];
    var cocok = [];
    for (var n = 0; n < data.length; n++) {
      var v = nilai(data[n], token);
      if (v > 0) cocok.push({ e: data[n], v: v });
    }
    cocok.sort(function (x, y) { return y.v - x.v || x.e.label.length - y.e.label.length || x.e.i - y.e.i; });
    var umum = cocok.some(function (c) { return !c.e.daerah; });
    var hasil = [], jmlDaerah = 0, sudah = {};
    for (n = 0; n < cocok.length && hasil.length < MAKS; n++) {
      var c = cocok[n].e;
      if (sudah[c.url]) continue;
      if (c.daerah && umum) { if (jmlDaerah >= 3) continue; jmlDaerah++; }
      sudah[c.url] = 1;
      hasil.push(c);
    }
    return hasil;
  }

  function sorot(el, teks, token) {
    var bagian = teks.split(/(\s+)/);
    bagian.forEach(function (b) {
      if (!b.trim()) { el.appendChild(d.createTextNode(b)); return; }
      var nb = norm(b).split(' ');
      var kena = token.some(function (alt) {
        return alt.some(function (q) { return nb.some(function (x) { return x === q || (q.length >= 2 && x.indexOf(q) === 0); }); });
      });
      if (kena) { var m = d.createElement('mark'); m.textContent = b; el.appendChild(m); }
      else el.appendChild(d.createTextNode(b));
    });
  }

  function tandai() {
    var li = daftar.children;
    for (var n = 0; n < li.length; n++) li[n].setAttribute('aria-selected', n === pilih ? 'true' : 'false');
    if (pilih >= 0 && li[pilih]) {
      input.setAttribute('aria-activedescendant', li[pilih].id);
      if (li[pilih].scrollIntoView) li[pilih].scrollIntoView({ block: 'nearest' });
    } else input.removeAttribute('aria-activedescendant');
  }

  function tampil(q) {
    var hasil = cari(q);
    terakhir = hasil;
    pilih = -1;
    daftar.textContent = '';
    hasil.forEach(function (e, n) {
      var li = d.createElement('li');
      li.id = 'hasil-' + n;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      var a = d.createElement('a');
      a.href = e.url;
      a.tabIndex = -1;
      var img = d.createElement('img');
      img.src = e.s[2]; img.alt = ''; img.width = 26; img.height = 26;
      var lab = d.createElement('span');
      lab.className = 'h-label';
      sorot(lab, e.label, tokenAkhir);
      var st = d.createElement('span');
      st.className = 'h-situs';
      st.textContent = e.beranda ? 'semua alat' : e.s[1];
      a.appendChild(img); a.appendChild(lab); a.appendChild(st);
      li.appendChild(a);
      daftar.appendChild(li);
    });
    if (hasil.length) arahkan(hasil[0].s[2], hasil[0].url, hasil[0].label);
    var adaKata = tokenAkhir.length > 0;
    daftar.hidden = !hasil.length;
    input.setAttribute('aria-expanded', hasil.length ? 'true' : 'false');
    input.removeAttribute('aria-activedescendant');
    if (adaKata && !hasil.length && data) {
      kosong.textContent = 'Belum ada alat untuk \u201c' + q.trim() + '\u201d. Coba kata lain, atau ';
      var minta = d.createElement('button');
      minta.type = 'button'; minta.textContent = 'minta dibuatkan';
      minta.addEventListener('click', function () { if (w.__rMasukan) w.__rMasukan('usul', 'Saya butuh alat: ' + q.trim()); });
      kosong.appendChild(minta);
      kosong.appendChild(d.createTextNode('.'));
      kosong.hidden = false;
      catatNihil(q);
    } else kosong.hidden = true;
    status.textContent = adaKata && data ? (hasil.length ? hasil.length + ' alat cocok' : 'Tidak ada alat yang cocok') : '';
  }

  // Kata yang tidak menemukan alat dicatat (tanpa identitas) supaya alatnya bisa dibuatkan.
  var tundaNihil = 0, sudahNihil = {};
  function catatNihil(q) {
    clearTimeout(tundaNihil);
    if (halaman404) return;
    var k = norm(q);
    tundaNihil = setTimeout(function () {
      if (k.length < 4 || sudahNihil[k] || norm(input.value) !== k || !w.__rKirim || lewatiStat()) return;
      sudahNihil[k] = 1;
      w.__rKirim({ a: 'nihil', q: k }).catch(function () { /* abaikan */ });
    }, 2200);
  }
  function lewatiStat() { try { return localStorage.getItem('skipgc') === 't'; } catch (e) { return false; } }

  // Tombol di ujung isian: ikonnya mengikuti alat yang akan dibuka.
  function arahkan(ikon, url, nama) {
    if (!tuju) return;
    tujuUrl = url;
    if (tujuIkon.getAttribute('src') !== ikon) tujuIkon.src = ikon;
    tuju.setAttribute('aria-label', 'Buka ' + nama);
  }
  if (tuju) tuju.addEventListener('click', function () {
    if (input.value.trim() && !terakhir.length) { input.focus(); jalankan(); return; }
    location.href = tujuUrl;
  });
  function ukur() {
    var n = input.value.length, k = input.parentNode.classList;
    k.toggle('panjang', n > 14 && n <= 24);
    k.toggle('sangat', n > 24);
  }

  var tunda = 0;
  function jalankan() {
    var q = input.value;
    if (!q.trim()) { tampil(''); return; }
    if (data) { tampil(q); return; }
    ambil().then(function () { if (input.value === q) tampil(q); });
  }
  input.addEventListener('input', function () { ukur(); clearTimeout(tunda); tunda = setTimeout(jalankan, 60); });
  input.addEventListener('focus', ambil);
  input.addEventListener('keydown', function (ev) {
    var n = terakhir.length;
    if (ev.key === 'ArrowDown' && n) { pilih = (pilih + 1) % n; tandai(); ev.preventDefault(); }
    else if (ev.key === 'ArrowUp' && n) { pilih = pilih <= 0 ? n - 1 : pilih - 1; tandai(); ev.preventDefault(); }
    else if (ev.key === 'Enter') {
      ev.preventDefault();
      var e = terakhir[pilih >= 0 ? pilih : 0];
      if (e) location.href = e.url;
      else jalankan();
    } else if (ev.key === 'Escape' && input.value) { input.value = ''; ukur(); tampil(''); ev.preventDefault(); }
  });

  // Isian yang mengetik contoh sendiri, berhenti saat kolom dipakai atau gerak dikurangi.
  var CONTOH = [
    ['kompres PDF', 'alatku', 'kompres-pdf.html'], ['hitung THR 2027', 'hitungku', 'kalkulator-thr.html'],
    ['latihan CPNS', 'siapcpns', 'simulasi/'], ['foto latar merah', 'pasfotoku', 'latar-merah/'],
    ['buat surat izin', 'suratku', 'surat-izin-tidak-masuk-kerja/'], ['tes Kraepelin', 'psikotesku', 'tes-kraepelin/'],
    ['buat CV', 'cvku', 'buat-cv/'], ['hitung pajak', 'bendaharaku', 'tarif-pajak-bendahara/'],
    ['ukur tanah', 'tanahku', ''], ['naik pangkat', 'pangkatku', '']
  ];
  function ikonApl(k) { return '/' + k + (k === 'alatku' || k === 'hitungku' ? '/assets/favicon.svg' : '/assets/img/favicon.svg'); }
  function pasangContoh(c) { arahkan(ikonApl(c[1]), '/' + c[1] + '/' + c[2], 'alat ' + c[0]); }
  var DIAM = 'ketik di sini';
  var geraknyaKurang = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!geraknyaKurang && !halaman404) {
    var ke = 0, pos = 0, hapus = false, jeda = 0;
    var ketik = function () {
      if (d.activeElement === input || input.value || d.hidden) { jeda = setTimeout(ketik, 700); return; }
      var teks = CONTOH[ke][0];
      if (!hapus && pos === 0) pasangContoh(CONTOH[ke]);
      if (!hapus) {
        pos++;
        input.placeholder = teks.slice(0, pos);
        if (pos >= teks.length) { hapus = true; jeda = setTimeout(ketik, 2000); return; }
        jeda = setTimeout(ketik, 55 + Math.random() * 60);
      } else {
        pos--;
        input.placeholder = teks.slice(0, pos);
        if (pos <= 0) { hapus = false; ke = (ke + 1) % CONTOH.length; jeda = setTimeout(ketik, 380); return; }
        jeda = setTimeout(ketik, 22);
      }
    };
    input.placeholder = '';
    jeda = setTimeout(ketik, 700);
    input.addEventListener('focus', function () { input.placeholder = DIAM; });
    input.addEventListener('blur', function () { if (!input.value) { pos = 0; hapus = false; input.placeholder = ''; } });
  }

  // Isi dari alamat: ?q=... di halaman utama, atau kata-kata dari alamat yang salah di halaman 404.
  var awal = '';
  try { awal = new URLSearchParams(location.search).get('q') || ''; } catch (e) { /* abaikan */ }
  if (halaman404) {
    var jalur = location.pathname;
    var kode = d.getElementById('alamat-salah');
    if (kode) kode.textContent = decodeURIComponent(jalur);
    if (!awal) {
      var potong = decodeURIComponent(jalur).split('/').filter(Boolean);
      var akhir = potong.length ? potong[potong.length - 1] : '';
      akhir = akhir.replace(/\.(html?|php|aspx?)$/i, '').replace(/[-_+.]+/g, ' ').trim();
      if (/[a-z]/i.test(akhir) && akhir.length <= 60 && !/^index$/i.test(akhir)) awal = akhir;
    }
  }
  if (awal) {
    input.value = awal.slice(0, 80);
    ukur();
    ambil().then(function () { tampil(input.value); });
  }
})();
