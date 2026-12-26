/* Halaman depan urusanku.id: pencarian alat dari sebelas aplikasi, isian "Saya mau" yang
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
  var data = null, janji = null, pilih = -1, terakhir = [], tokenAkhir = [], sebagian = false;

  var HENTI = { saya: 1, mau: 1, ingin: 1, aku: 1, cara: 1, untuk: 1, dan: 1, yang: 1, di: 1, ke: 1, dari: 1, online: 1, gratis: 1, aplikasi: 1, alat: 1, html: 1,
    tool: 1, tools: 1, web: 1, situs: 1, website: 1, pakai: 1, tolong: 1, jadi: 1, menjadi: 1, dengan: 1, atau: 1, buatkan: 1, terbaru: 1 };
  // kata yang menambah nilai bila cocok, tetapi tidak menggugurkan alat yang tidak memuatnya
  var LUNAK = { hitung: 1, menghitung: 1, hitungan: 1, kalkulator: 1, calculator: 1, buat: 1, bikin: 1, membuat: 1, pembuat: 1, cek: 1, tes: 1, test: 1, ubah: 1, mengubah: 1, konversi: 1, convert: 1, converter: 1,
    cari: 1, lihat: 1, daftar: 1, berapa: 1, hari: 1, ini: 1, sekarang: 1, contoh: 1, rumus: 1, otomatis: 1, cepat: 1, mudah: 1, simulasi: 1, latihan: 1, generator: 1, maker: 1, editor: 1, edit: 1, hp: 1, laptop: 1, my: 1, a: 1 };
  var SINONIM = {
    foto: ['gambar'], gambar: ['foto'], image: ['gambar', 'foto'], jpeg: ['jpg'],
    sholat: ['salat', 'shalat'], salat: ['sholat'], shalat: ['sholat'], solat: ['sholat'],
    ramadhan: ['ramadan', 'imsakiyah'], puasa: ['imsakiyah', 'ramadan'], lebaran: ['thr', 'idulfitri'],
    pns: ['asn'], asn: ['pns'], resume: ['cv'], kecilkan: ['kompres'], perkecil: ['kompres'], compress: ['kompres'],
    background: ['latar'], bg: ['latar'], gaji: ['upah'], upah: ['gaji'], izin: ['ijin'], ijin: ['izin'],
    kwitansi: ['kuitansi'], kuitansi: ['kwitansi'], pasfoto: ['pas', 'foto'], merge: ['gabung'], split: ['pisah'],
    dolar: ['dollar', 'usd'], dollar: ['dolar', 'usd'], font: ['huruf', 'tulisan'], huruf: ['font', 'tulisan'], keren: ['aesthetic'], estetik: ['aesthetic'],
    spin: ['roda', 'undian'], undian: ['spin', 'kocok'], motor: ['kendaraan', 'cicilan'], mobil: ['kendaraan', 'cicilan'], hamil: ['kehamilan', 'hpl'],
    potong: ['crop', 'pisah'], crop: ['potong'], lagu: ['musik', 'mp'], musik: ['lagu'], ktp: ['foto'], kartu: ['kartu'], wa: ['whatsapp'], whatsapp: ['wa'],
    mic: ['mikrofon'], mikropon: ['mikrofon'], speaker: ['suara'], wifi: ['internet'], speedtest: ['kecepatan', 'internet'], password: ['sandi'], sandi: ['password'],
    nikah: ['pernikahan'], pernikahan: ['nikah'], ppt: ['powerpoint', 'presentasi'], slide: ['presentasi'], brosur: ['dokumen'], kaos: ['kaus'],
    weton: ['jawa'], primbon: ['weton'], skck: ['surat'], hpl: ['kehamilan'], imt: ['bmi'], bmi: ['imt'], ttd: ['tanda', 'tangan'], barcode: ['qr'], koran: ['kraepelin'],
    mbti: ['kepribadian'], introvert: ['kepribadian'], ekstrovert: ['kepribadian'], karakter: ['kepribadian'], sanguinis: ['temperamen'], koleris: ['temperamen'], melankolis: ['temperamen'], plegmatis: ['temperamen'],
    ishihara: ['warna'], riasec: ['minat'], holland: ['minat'], jurusan: ['minat'], ingatan: ['hafalan'], memori: ['hafalan'], fokus: ['konsentrasi'], raven: ['gambar'], tkd: ['skd'], tpa: ['logika', 'verbal']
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
    var keras = isi.some(function (t) { return !LUNAK[t]; });
    return isi.slice(0, 8).map(function (t) { var alt = [t].concat(SINONIM[t] || []); alt.lunak = keras && !!LUNAK[t]; return alt; });
  }

  // jarak ejaan antara dua kata, berhenti bila melebihi batas
  function jarak(a, b, batas) {
    if (Math.abs(a.length - b.length) > batas) return batas + 1;
    var lalu = [], kini, lalu2, i, j;
    for (j = 0; j <= b.length; j++) lalu[j] = j;
    for (i = 1; i <= a.length; i++) {
      kini = [i]; var min = i;
      for (j = 1; j <= b.length; j++) {
        var c = Math.min(lalu[j] + 1, kini[j - 1] + 1, lalu[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (lalu2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c = Math.min(c, lalu2[j - 2] + 1);
        kini[j] = c; if (c < min) min = c;
      }
      if (min > batas) return batas + 1;
      lalu2 = lalu; lalu = kini;
    }
    return lalu[b.length];
  }

  // kata yang tidak dikenal diganti kata terdekat di indeks, misalnya "krapelin" jadi "kraepelin"
  var kosakata = null;
  function perbaiki(token) {
    if (!kosakata) { kosakata = {}; data.forEach(function (e) { e.kata.concat(e.nama.split(' ')).forEach(function (k) { if (k.length > 3) kosakata[k] = (kosakata[k] || 0) + (e.daerah ? 0.01 : 1); }); }); }
    var daftarKata = Object.keys(kosakata), ada = false;
    var baru = token.map(function (alt) {
      var q = alt[0];
      if (q.length < 4 || daftarKata.some(function (k) { return k.indexOf(q) === 0; })) return alt;
      var batas = q.length >= 7 ? 2 : 1, terbaik = null, nilaiT = 99;
      daftarKata.forEach(function (k) { var j = jarak(q, k, batas); if (j <= batas) { var n = j - Math.min(0.5, kosakata[k] / 100); if (n < nilaiT) { nilaiT = n; terbaik = k; } } });
      if (!terbaik) return alt;
      ada = true; var x = [terbaik].concat(SINONIM[terbaik] || []); x.lunak = alt.lunak; return x;
    });
    return ada ? baru : null;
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
      if (!best) { if (alt.lunak) { total -= 0.6; continue; } return 0; }
      total += alt.lunak ? best * 0.6 : best;
    }
    // Beranda aplikasi didahulukan hanya bila namanya yang dicari; halaman alat yang tepat lebih berguna.
    if (e.beranda) total += kenaNama ? 2 : -1;
    if (e.utama) total += 0.4;
    if (e.daerah) total -= 1.6;
    return total;
  }

  function cocokkan(token) {
    var cocok = [];
    for (var n = 0; n < data.length; n++) {
      var v = nilai(data[n], token);
      if (v > 0) cocok.push({ e: data[n], v: v });
    }
    return cocok;
  }

  function cari(q) {
    var token = tokenDari(q), n;
    tokenAkhir = token; sebagian = false;
    if (!token.length || !data) return [];
    var cocok = cocokkan(token);
    if (!cocok.length) {
      var t2 = perbaiki(token);
      if (t2) { token = tokenAkhir = t2; cocok = cocokkan(t2); }
      // masih kosong: cukup sebagian katanya yang cocok
      if (!cocok.length && token.length > 1) {
        var satu = token.filter(function (alt) { return !alt.lunak; }).map(function (alt) { return cocokkan([alt]); }).filter(function (c) { return c.length; });
        satu.sort(function (a, b) { return a.length - b.length; });
        if (satu.length) { cocok = satu[0]; sebagian = true; }
      }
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
    if (adaKata && (!hasil.length || sebagian) && data) {
      kosong.textContent = hasil.length ? 'Belum ada yang persis untuk \u201c' + q.trim() + '\u201d. Di atas yang mendekati. Kamu juga bisa ' : 'Belum ada alat untuk \u201c' + q.trim() + '\u201d. Coba kata lain, atau ';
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
    ['kompres PDF', 'alatku', 'kompres-pdf.html'], ['desain poster', 'alatku', 'desainku.html', '/alatku/assets/ikon-desainku.svg'], ['hitung THR 2027', 'hitungku', 'kalkulator-thr.html'],
    ['edit video', 'alatku', 'edit-video.html', '/alatku/assets/ikon-video.svg'],
    ['latihan CPNS', 'siapcpns', 'simulasi/'], ['foto latar merah', 'pasfotoku', 'latar-merah/'],
    ['buat surat izin', 'suratku', 'surat-izin-tidak-masuk-kerja/'], ['tes Kraepelin', 'psikotesku', 'tes-kraepelin/'],
    ['buat CV', 'cvku', 'buat-cv/'], ['hitung pajak', 'bendaharaku', 'tarif-pajak-bendahara/'],
    ['ukur tanah', 'tanahku', ''], ['naik pangkat', 'pangkatku', '']
  ];
  function ikonApl(k) { return '/' + k + (k === 'alatku' || k === 'hitungku' ? '/assets/favicon.svg' : '/assets/img/favicon.svg'); }
  function pasangContoh(c) { arahkan(c[3] || ikonApl(c[1]), '/' + c[1] + '/' + c[2], 'alat ' + c[0]); }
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

// Unggulan: cuplikan template berputar saat terlihat, garis waktunya ikut bergerak, dan bisa diganti lewat gambar kecil di sampingnya.
(function () {
  'use strict';
  var w = window, d = document, ev = d.querySelector('[data-ev]');
  if (!ev) return;
  var layar = ev.querySelector('.ev-layar'), gambar = layar.querySelector('img'), garis = ev.querySelector('.ev-garis'), tombol = Array.prototype.slice.call(ev.querySelectorAll('.ev-pilih button'));
  var diam = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches, hemat = navigator.connection && navigator.connection.saveData, terlihat = false, video = null, kini = tombol[0];

  function putar() {
    if (diam || hemat || !terlihat) return;
    if (!video) {
      video = d.createElement('video');
      video.muted = true; video.loop = true; video.playsInline = true;
      video.setAttribute('muted', ''); video.setAttribute('playsinline', ''); video.setAttribute('aria-hidden', 'true'); video.tabIndex = -1;
      video.style.opacity = '0';
      video.addEventListener('playing', function () { video.style.opacity = '1'; jarum(); });
      layar.insertBefore(video, layar.lastElementChild);
    }
    var alamat = '/alatku/contoh/tv/' + kini.dataset.t + '.mp4';
    if (video.getAttribute('src') !== alamat) { video.style.opacity = '0'; video.src = alamat; }
    var p = video.play(); if (p && p.catch) p.catch(function () { /* cukup gambar diamnya */ });
  }
  var jalan = 0;
  function jarum() {
    cancelAnimationFrame(jalan);
    (function gerak() {
      if (!video || video.paused || !terlihat) return;
      if (video.duration) garis.style.setProperty('--maju', (0.02 + 0.94 * video.currentTime / video.duration).toFixed(4));
      jalan = requestAnimationFrame(gerak);
    })();
  }
  function pilih(b) {
    kini = b;
    tombol.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    var im = b.querySelector('img');
    gambar.src = im.getAttribute('src'); gambar.alt = 'Contoh video ' + im.alt;
    layar.href = '/alatku/template-video.html#' + b.dataset.t;
    garis.querySelector('[data-judul]').textContent = b.dataset.judul;
    garis.querySelector('[data-efek]').textContent = 'Efek ' + b.dataset.efek;
    var k = b.dataset.klip.split(' ');
    Array.prototype.forEach.call(garis.querySelectorAll('.ev-klip i'), function (x, n) { x.style.setProperty('--k', k[n % k.length]); });
    if (video) video.style.opacity = '0';
    putar();
  }
  tombol.forEach(function (b) { b.addEventListener('click', function () { pilih(b); }); });
  // cuplikan pembuka mengikuti musim: tahun baru, Ramadan dan Idulfitri tetap relevan tanpa perlu diubah tiap kali
  var t = new Date(), hari = (t.getMonth() + 1) * 100 + t.getDate();
  if (hari > 105 && hari < 1215) pilih(tombol[1]);
  if (w.IntersectionObserver) new IntersectionObserver(function (es) { terlihat = es[0].isIntersecting; if (terlihat) putar(); else if (video) video.pause(); }, { threshold: 0.25 }).observe(ev);
  else { terlihat = true; putar(); }
})();

// Desainku: lembar contoh berganti ukuran dan isi. Berganti sendiri selama terlihat, berhenti begitu pengunjung memilih.
(function () {
  'use strict';
  var w = window, d = document, dk = d.querySelector('[data-dk]');
  if (!dk) return;
  var lembar = dk.querySelector('.dk-lembar'), ukuran = lembar.querySelector('b'), tombol = Array.prototype.slice.call(dk.querySelectorAll('.dk-jenis button'));
  var diam = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches, hemat = navigator.connection && navigator.connection.saveData, terlihat = false, dipilih = false, ke = 0, jam = 0, giliran = 0;

  function muat(n) { var i = new Image(); i.src = tombol[n].dataset.g; return i.decode ? i.decode().then(function () { return i; }, function () { return i; }) : Promise.resolve(i); }
  function pilih(n) {
    var b = tombol[n], no = ++giliran; ke = n;
    muat(n).then(function (im) {
      if (no !== giliran) return;
      var lama = lembar.querySelectorAll('img');
      im.alt = ''; im.className = 'masuk'; lembar.insertBefore(im, ukuran.parentNode.querySelector('s'));
      tombol.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      lembar.style.setProperty('--r', b.dataset.r); lembar.href = '/alatku/desainku.html#' + b.dataset.t; lembar.setAttribute('aria-label', 'Pakai template ' + b.dataset.n); ukuran.textContent = b.dataset.u;
      void im.offsetWidth; im.className = '';
      setTimeout(function () { Array.prototype.forEach.call(lama, function (x) { x.remove(); }); }, 420);
    });
  }
  function atur() { clearInterval(jam); if (terlihat && !dipilih && !diam && !hemat) { muat((ke + 1) % tombol.length); jam = setInterval(function () { if (d.hidden) return; pilih((ke + 1) % tombol.length); muat((ke + 1) % tombol.length); }, 3000); } }
  tombol.forEach(function (b, n) { b.addEventListener('click', function () { dipilih = true; clearInterval(jam); pilih(n); }); });
  lembar.addEventListener('pointerenter', function () { clearInterval(jam); });
  lembar.addEventListener('pointerleave', atur);
  if (w.IntersectionObserver) new IntersectionObserver(function (es) { terlihat = es[0].isIntersecting; atur(); }, { threshold: 0.45 }).observe(dk);
})();

// hitung mundur tahun baru di kotak unggulan
(function () {
  var m = document.querySelector('[data-mundur]'); if (!m) return;
  var b = m.querySelectorAll('b');
  function tulis() {
    var n = new Date(), s = Math.max(0, Math.floor((new Date(n.getFullYear() + 1, 0, 1) - n) / 1000));
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (v, i) { b[i].textContent = v; });
    m.classList.add('siap');
  }
  tulis(); setInterval(function () { if (!document.hidden) tulis(); }, 1000);
})();
