/* Kodingku: menjalankan kode. Sebagian bahasa jalan di perangkat (bingkai terkurung + utas terpisah), sisanya lewat kompilator umum. */
(function (w) {
  'use strict';
  var J = w.KDJ = {}, K = w.KD_JALAN || {}, MES = K.mesin || '/pemrograman/mesin/', LUAR = K.luar || '/alatku/assets/';
  // m = mesin di perangkat, ce = Compiler Explorer, wb = Wandbox
  var B = J.B = {
    javascript: { m: 'js' }, typescript: { m: 'ts' }, python: { m: 'py' }, php: { m: 'php' }, lua: { m: 'lua' }, scheme: { m: 'scheme' }, prolog: { m: 'prolog' }, basic: { m: 'basic' }, assembly: { m: 'asm' }, sql: { m: 'sql' }, html: { m: 'web' }, css: { m: 'web' }, glsl: { m: 'glsl' },
    c: { ce: ['cg162', 'c', '-O1 -std=c17 -Wall -lm'], wb: ['gcc-head-c', '-std=c17\n-Wall\n-lm'] }, cpp: { ce: ['g162', 'c++', '-O1 -std=c++20 -Wall'], wb: ['gcc-head', '-std=c++20\n-Wall'] }, java: { ce: ['java2700', 'java', ''], wb: ['openjdk-jdk-22+36'] }, csharp: { ce: ['dotnet100csharpcoreclr', 'csharp', ''], wb: ['dotnetcore-8.0.402'] },
    go: { ce: ['gl1260', 'go', ''], wb: ['go-1.27.4'] }, rust: { ce: ['r1990', 'rust', '--edition=2021'], wb: ['rust-1.100.0'] }, kotlin: { ce: ['kotlinc2500', 'kotlin', ''] }, swift: { ce: ['swift644', 'swift', ''], wb: ['swift-6.0.1'] }, dart: { ce: ['dart3142', 'dart', ''] }, ruby: { ce: ['ruby4010', 'ruby', ''], wb: ['ruby-4.0.2'] }, r: { wb: ['r-4.4.1'] },
    pascal: { ce: ['fpc322', 'pascal', '-Mobjfpc -Sh'], wb: ['fpc-3.2.2', '-Mobjfpc\n-Sh'] }, bash: { wb: ['bash'] }, perl: { ce: ['perl5440', 'perl', ''], wb: ['perl-5.44.0'] }, scala: { ce: ['scalac3101', 'scala', ''], wb: ['scala-3.5.1'] }, haskell: { ce: ['ghc9122', 'haskell', ''], wb: ['ghc-9.10.1'] }, julia: { ce: ['julia_1_13_4', 'julia', ''], wb: ['julia-1.10.5'] },
    vb: { ce: ['dotnet100vbcoreclr', 'vb', ''] }, fsharp: { ce: ['dotnet100fsharpcoreclr', 'fsharp', ''] }, fortran: { ce: ['gfortran162', 'fortran', ''] }, cobol: { ce: ['gnucobol32', 'cobol', '-free'] }, ada: { ce: ['gnat162', 'ada', ''] }, d: { ce: ['ldc1_42', 'd', ''], wb: ['ldc-1.39.0'] }, nim: { ce: ['nim242', 'nim', ''], wb: ['nim-2.4.2'] }, crystal: { ce: ['crystal1221', 'crystal', ''], wb: ['crystal-1.13.3'] },
    zig: { wb: ['zig-0.17.1'], ce: ['z0171', 'zig', ''] }, ocaml: { ce: ['ocaml5502', 'ocaml', ''], wb: ['ocaml-5.2.0'] }, clojure: { ce: ['clojure1123', 'clojure', ''] }, lisp: { wb: ['clisp-2.49'] }, groovy: { wb: ['groovy-4.0.23'] }, vala: { ce: ['valac05606', 'vala', ''] }, raku: { ce: ['rakudo-moar-2026-06-01', 'raku', ''] }
  };
  J.dalam = function (id) { return !!(B[id] && B[id].m); };
  J.layanan = function (id) { var b = B[id]; return !b || b.m ? '' : b.ce && b.wb ? 'Compiler Explorer atau Wandbox' : b.ce ? 'Compiler Explorer' : 'Wandbox'; };
  // ---------- bingkai terkurung ----------
  var BING = '<!doctype html><meta charset="utf-8"><script>var k=null,m="";function buat(s){if(k)k.terminate();m=s||m;k=new Worker("data:text/javascript;charset=utf-8;base64,"+btoa(unescape(encodeURIComponent(m))),{type:JENIS});k.onmessage=function(e){parent.postMessage({kd:1,d:e.data},"*",e.data&&e.data.b&&e.data.b.buffer?[e.data.b.buffer]:[])};k.onerror=function(e){parent.postMessage({kd:1,d:{t:"galat",p:e.message||"Mesinnya berhenti",b:0}},"*")}}onmessage=function(e){var d=e.data;if(d.buat)buat(d.buat);else if(d.bunuh){if(k)k.terminate();k=null}else if(k)k.postMessage(d)};parent.postMessage({kd:1,d:{t:"bingkai"}},"*")<\/script>';
  function Kotak(jenis, alamat, ubah) {
    var me = this, ifr = null, siap = null, sumber = null; me.terima = null; me.hidup = false;
    w.addEventListener('message', function (e) { if (!ifr || e.source !== ifr.contentWindow || !e.data || !e.data.kd) return; var d = e.data.d; if (d.t === 'bingkai') { siap.ya(); return; } if (me.terima) me.terima(d); });
    me.pasang = function () { if (siap) return siap.p; siap = {}; siap.p = fetch(alamat()).then(function (r) { if (!r.ok) throw new Error('unduh'); return r.text(); }).then(function (t) { sumber = ubah ? ubah(t) : t; return new Promise(function (ya) { siap.ya = ya; ifr = document.createElement('iframe'); ifr.setAttribute('sandbox', 'allow-scripts'); ifr.setAttribute('aria-hidden', 'true'); ifr.tabIndex = -1; ifr.title = 'Mesin kode'; ifr.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden'; ifr.srcdoc = BING.replace('JENIS', JSON.stringify(jenis)); document.body.appendChild(ifr); }); }); siap.p.catch(function () { siap = null; }); return siap.p; };
    me.kirim = function (o) { ifr.contentWindow.postMessage(o, '*'); }; me.lahir = function () { me.kirim({ buat: sumber }); me.hidup = true; }; me.bunuh = function () { if (ifr) me.kirim({ bunuh: 1 }); me.hidup = false; };
  }
  var V = K.versi || {}, q = function (f) { return V[f] ? '?v=' + V[f] : ''; }, kotakU = new Kotak('classic', function () { return MES + 'pekerja.js' + q('pekerja.js'); }), kotakP = new Kotak('module', function () { return LUAR + 'py-worker.js'; }, function (t) { return t.replace("    if not _st['cek']: print(v)\n", ''); }); // masukan tidak ditulis ulang di hasil, sama seperti Python aslinya
  var sekarang = null;                       // {batal: f}
  J.henti = function () { if (sekarang) sekarang.batal(); };
  J.sibuk = function () { return !!sekarang; };
  function mutlak(u) { return new URL(u, location.href).href; }
  var BATAS = 15000;
  function dalamUmum(id, kode, o) {
    return new Promise(function (ya) {
      var has = { ok: false, keluar: '', galat: null }, waktu = 0, mulai = false, segar = B[id].m === 'js'; function usai(x) { clearTimeout(waktu); kotakU.terima = null; sekarang = null; Object.assign(has, x); ya(has); }
      function pantau(ms, p) { clearTimeout(waktu); waktu = setTimeout(function () { kotakU.bunuh(); usai({ galat: { p: p, b: 0, waktu: 1 } }); }, ms); }
      sekarang = { batal: function () { kotakU.bunuh(); usai({ galat: { p: 'Program dihentikan.', b: 0, henti: 1 } }); } };
      kotakU.pasang().then(function () {
        if (!sekarang) return; if (segar || !kotakU.hidup || kotakU.mesin !== B[id].m) kotakU.lahir(); kotakU.mesin = B[id].m; pantau(120000, 'Mesinnya tidak selesai diunduh. Periksa sambungan internetmu, lalu coba lagi.');
        kotakU.terima = function (d) {
          if (d.t === 'kabar') { if (o.kabar) o.kabar(d.s); } else if (d.t === 'mulai') { mulai = true; if (o.kabar) o.kabar('Program berjalan'); pantau(o.batas || BATAS, 'Program berjalan lebih dari ' + Math.round((o.batas || BATAS) / 1000) + ' detik, jadi dihentikan. Mungkin pengulangannya tidak pernah berhenti.'); }
          else if (d.t === 'tulis') { has.keluar += d.s; if (o.tulis) o.tulis(d.s); } else if (d.t === 'tabel') { has.tabel = d.h; } else if (d.t === 'gambar') { has.gambar = d.g; }
          else if (d.t === 'penuh') { kotakU.bunuh(); usai({ galat: { p: 'Keluarannya terlalu banyak, jadi programnya dihentikan. Periksa pengulangannya.', b: 0 } }); }
          else if (d.t === 'selesai') { if (segar) kotakU.bunuh(); usai({ ok: true, lama: d.lama }); } else if (d.t === 'galat') { if (segar || d.mesin) kotakU.bunuh(); usai({ galat: { p: d.p, b: d.b, nama: d.nama, tampung: d.tampung }, lama: d.lama }); }
        };
        kotakU.kirim({ m: B[id].m, kode: kode, masukan: o.masukan || [], versi: V, dasar: mutlak(MES), luar: mutlak(LUAR), data: o.data, periksaq: o.periksaq }); void mulai;
      }, function () { usai({ galat: { p: 'Mesinnya belum bisa diunduh. Periksa sambungan internetmu, lalu coba lagi.', b: 0 } }); });
    });
  }
  function dalamPython(kode, o) {
    return new Promise(function (ya) {
      var has = { ok: false, keluar: '', galat: null }, waktu = 0, t0 = 0; function usai(x) { clearTimeout(waktu); kotakP.terima = null; sekarang = null; Object.assign(has, x); if (t0) has.lama = performance.now() - t0; ya(has); }
      function pantau(ms, p) { clearTimeout(waktu); waktu = setTimeout(function () { kotakP.bunuh(); usai({ galat: { p: p, b: 0, waktu: 1 } }); }, ms); }
      sekarang = { batal: function () { kotakP.bunuh(); usai({ galat: { p: 'Program dihentikan.', b: 0, henti: 1 } }); } };
      kotakP.pasang().then(function () {
        if (!sekarang) return; if (!kotakP.hidup) kotakP.lahir(); pantau(150000, 'Python tidak selesai diunduh. Mesinnya diambil dari cdn.jsdelivr.net, yang kadang diblokir jaringan kantor atau sekolah.');
        if (o.kabar) o.kabar('Menyiapkan Python. Yang pertama kali perlu mengunduh sekitar 6 MB');
        kotakP.terima = function (d) {
          if (d.t === 'kabar') { if (o.kabar) o.kabar(d.s); } else if (d.t === 'mulai') { t0 = performance.now(); if (o.kabar) o.kabar('Program berjalan'); pantau(o.batas || BATAS, 'Program berjalan lebih dari ' + Math.round((o.batas || BATAS) / 1000) + ' detik, jadi dihentikan. Mungkin pengulangannya tidak pernah berhenti.'); }
          else if (d.t === 'tulis') { has.keluar += d.s; if (o.tulis) o.tulis(d.s); } else if (d.t === 'lukis') { (has.kura = has.kura || []).push(d.s); } else if (d.t === 'minta' || d.t === 'perlu') { kotakP.bunuh(); usai({ galat: { p: 'Program meminta masukan, tetapi kotak masukannya sudah habis.', b: 0, masukan: 1 } }); }
          else if (d.t === 'penuh') { kotakP.bunuh(); usai({ galat: { p: 'Keluarannya terlalu banyak, jadi programnya dihentikan. Periksa pengulangannya.', b: 0 } }); }
          else if (d.t === 'gagal') { kotakP.bunuh(); usai({ galat: { p: 'Mesin Python belum bisa dimuat. Periksa sambungan internetmu. Mesinnya diambil dari cdn.jsdelivr.net, yang kadang diblokir jaringan kantor atau sekolah.', b: 0 } }); }
          else if (d.t === 'selesai') usai({ ok: true }); else if (d.t === 'galat') usai({ galat: { p: d.j + (d.p && d.p !== d.j ? (d.j ? ': ' : '') + d.p : ''), b: d.b } });
        };
        kotakP.kirim({ t: 'jalan', src: kode, ulang: (o.masukan || []).slice(), benih: 7 });
      }, function () { usai({ galat: { p: 'Mesinnya belum bisa diunduh. Periksa sambungan internetmu, lalu coba lagi.', b: 0 } }); });
    });
  }
  // ---------- layanan luar ----------
  var bersihA = function (s) { return String(s || '').replace(/\u001b\[[0-9;?]*[A-Za-z]/g, '').replace(/\u001b\][^\u0007]*\u0007/g, ''); };
  var gab = function (a) { return bersihA((a || []).map(function (x) { return x.text; }).join('\n')); };
  function siapkanKode(id, kode) { return id === 'java' ? kode.replace(/^(\s*)public\s+((?:final\s+|abstract\s+)*(?:class|interface|enum|record)\s+Main\b)/m, '$1$2') : kode; }
  function barisGalat(id, t, tags) { var i; for (i = 0; tags && i < tags.length; i++) if (tags[i].tag && tags[i].tag.line && (tags[i].tag.severity === undefined || tags[i].tag.severity >= 3)) return tags[i].tag.line; var m = /(?:error|galat)[^\n]*?[:\s(](\d+)[:,)]/i.exec(t) || /(?:[\w./\\<>-]+\.(?:java|c|cpp|cs|go|rs|kt|swift|dart|rb|R|pas|sh|pl|scala|hs|jl|vb|fs|f90|cob|cbl|adb|d|nim|cr|zig|ml|clj|lisp|groovy|vala|raku)|<source>|prog\w*|example|main|Main)[:(](\d+)/.exec(t) || /\bline (\d+)\b/i.exec(t) || /:(\d+):\d+/.exec(t); return m ? +m[1] : 0; }
  function rapikanGalat(t) { return t.replace(/(?:\/app\/|\/tmp\/compiler-explorer-compiler[\w.-]*\/|\/home\/[\w/.-]*?\/)(?=[\w.-]+)/g, '').replace(/^.*(?:Unable to determine the current character|compiler-explorer).*$\n?/gm, '').trim(); }
  function lewatCE(id, kode, o, sinyal) {
    var c = B[id].ce; return fetch('https://godbolt.org/api/compiler/' + c[0] + '/compile', { method: 'POST', signal: sinyal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ source: siapkanKode(id, kode), compiler: c[0], lang: c[1], allowStoreCodeDebug: false, options: { userArguments: c[2], executeParameters: { args: [], stdin: (o.masukan || []).join('\n') + ((o.masukan || []).length ? '\n' : '') }, compilerOptions: { executorRequest: true }, filters: { execute: true }, tools: [], libraries: [] } }) }).then(function (r) { if (!r.ok) throw new Error('layanan ' + r.status); return r.json(); }).then(function (r) {
      var b = r.buildResult || {}, kom = gab(b.stderr) || gab(b.stdout), out = gab(r.stdout), er = gab(r.stderr), h = { ok: true, keluar: out, galat: null, layanan: 'Compiler Explorer', lama: r.execTime ? +r.execTime : undefined };
      if (!r.didExecute && (b.code || r.code)) { var p = rapikanGalat(kom || er || out); if (/internal|unable to|no space|queue|failed to (?:download|start)/i.test(p) && !/error/i.test(p)) throw new Error('layanan'); h.ok = false; h.keluar = ''; h.galat = { p: p || 'Kode ini tidak bisa dikompilasi.', b: barisGalat(id, p, b.stderr), kompilasi: 1 }; return h; }
      if (r.timedOut) { h.ok = false; h.galat = { p: 'Program berjalan terlalu lama, jadi dihentikan. Mungkin pengulangannya tidak pernah berhenti.', b: 0 }; return h; }
      if (r.code !== 0) { h.ok = false; er = rapikanGalat(er); h.galat = { p: er || 'Program berhenti dengan kode ' + r.code + '.', b: barisGalat(id, er) }; return h; }
      if (er && !/^\s*$/.test(er)) h.catatan = rapikanGalat(er); return h;
    });
  }
  function lewatWB(id, kode, o, sinyal) {
    var c = B[id].wb; return fetch('https://wandbox.org/api/compile.json', { method: 'POST', signal: sinyal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ compiler: c[0], code: siapkanKode(id, kode), stdin: (o.masukan || []).join('\n') + ((o.masukan || []).length ? '\n' : ''), 'compiler-option-raw': c[1] || '', save: false }) }).then(function (r) { if (!r.ok) throw new Error('layanan ' + r.status); return r.json(); }).then(function (r) {
      var kom = bersihA(r.compiler_error || ''), er = bersihA(r.program_error || ''), h = { ok: true, keluar: bersihA(r.program_output || ''), galat: null, layanan: 'Wandbox' }, s = String(r.status || '');
      if (s === '0' || s === '') { if (r.signal) { h.ok = false; h.galat = { p: /Killed/i.test(r.signal) ? 'Program berjalan terlalu lama, jadi dihentikan. Mungkin pengulangannya tidak pernah berhenti.' : 'Program berhenti mendadak (' + r.signal + ').', b: 0 }; return h; } if (kom && !h.keluar && !er && /error/i.test(kom)) { h.ok = false; h.galat = { p: rapikanGalat(kom), b: barisGalat(id, kom), kompilasi: 1 }; } else if (er) h.catatan = rapikanGalat(er); return h; }
      h.ok = false; var p = rapikanGalat(er || kom || bersihA(r.compiler_output || '')); h.galat = { p: p || 'Program berhenti dengan kode ' + s + '.', b: barisGalat(id, p), kompilasi: !er && !!kom }; if (h.galat.kompilasi) h.keluar = ''; return h;
    });
  }
  function lewatKotlin(kode, o, sinyal) { var isi = JSON.stringify((o.masukan || []).join('\n') + '\n').replace(/\$/g, '\\$'); var src = kode.replace(/fun\s+main\s*\(([^)]*)\)\s*\{/, function (m) { return m + ' System.setIn(java.io.ByteArrayInputStream(' + isi + '.toByteArray()));'; }); return fetch('https://api.kotlinlang.org/api/2.5.0/compiler/run', { method: 'POST', signal: sinyal, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ args: '', files: [{ name: 'File.kt', text: src, publicId: '' }], confType: 'java' }) }).then(function (r) { if (!r.ok) throw new Error('layanan'); return r.json(); }).then(function (r) { var g = []; Object.keys(r.errors || {}).forEach(function (f) { r.errors[f].forEach(function (x) { if (x.severity === 'ERROR') g.push([x.interval.start.line + 1, x.message]); }); }); var h = { ok: true, layanan: 'Kotlin Playground', galat: null, keluar: String(r.text || '').replace(/<errStream>[\s\S]*?<\/errStream>/g, '').replace(/<\/?outStream>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&') }; if (g.length) { h.ok = false; h.keluar = ''; h.galat = { p: g.slice(0, 5).map(function (x) { return 'Baris ' + x[0] + ': ' + x[1]; }).join('\n'), b: g[0][0], kompilasi: 1 }; } else if (r.exception) { h.ok = false; h.galat = { p: (r.exception.fullName || '') + ': ' + (r.exception.message || ''), b: 0 }; } return h; }); }
  J.urut = {};                                // layanan yang gagal dipindah ke belakang selama halaman terbuka
  function luar(id, kode, o) {
    var b = B[id], u = J.urut[id] || Object.keys(b); if (id === 'kotlin' && u.indexOf('kt') < 0) u = u.concat('kt');
    var t0 = performance.now(), hidup = true, jam = null, tundaan = [], ac = [], mulai = 0, gagal = 0, ramai = false;
    if (o.kabar) { o.kabar('Mengirim ke kompilator'); jam = setInterval(function () { var s = Math.round((performance.now() - t0) / 1000); if (hidup) o.kabar(s < 4 ? 'Mengirim ke kompilator' : s < 45 ? 'Kompilatornya sedang disiapkan, ' + s + ' detik. Yang pertama memang lama' : 'Masih menunggu, ' + s + ' detik'); }, 1000); }
    return new Promise(function (ya) {
      function akhir(h) { if (!hidup) return; hidup = false; clearInterval(jam); tundaan.forEach(clearTimeout); sekarang = null; ac.forEach(function (a) { a.abort(); }); h.lamaTotal = performance.now() - t0; ya(h); }
      sekarang = { batal: function () { akhir({ ok: false, keluar: '', galat: { p: 'Dihentikan.', b: 0, henti: 1 } }); } };
      // layanan kedua ikut dipanggil bila yang pertama gagal atau belum menjawab dalam 12 detik; yang lebih dulu menjawab dipakai
      function coba(i) {
        if (!hidup || i >= u.length || i < mulai) return; mulai = i + 1;
        var a = new AbortController(), l = u[i], f = l === 'ce' ? lewatCE : l === 'wb' ? lewatWB : function (d, k, o2, s) { return lewatKotlin(k, o2, s); }; ac.push(a);
        tundaan.push(setTimeout(function () { a.abort(); }, 60000), setTimeout(function () { coba(i + 1); }, 12000));
        f(id, kode, o, a.signal).then(function (h) { if (hidup && i > 0) J.urut[id] = u.slice(i).concat(u.slice(0, i)); akhir(h); }, function (e) {
          if (!hidup) return; gagal++; ramai = ramai || /429/.test(String(e && e.message)); if (mulai < u.length) { if (o.kabar) o.kabar('Layanan pertama tidak menjawab. Mencoba yang lain'); coba(mulai); return; } if (gagal < mulai) return;
          akhir({ ok: false, keluar: '', galat: { p: navigator.onLine === false ? 'Perangkatmu sedang tidak tersambung ke internet. Bahasa ini butuh internet untuk dijalankan.' : ramai ? 'Terlalu banyak program dikirim dalam waktu singkat. Tunggu sekitar satu menit, lalu jalankan lagi.' : 'Kompilatornya sedang tidak bisa dihubungi. Tunggu sebentar, lalu coba lagi.', b: 0, layanan: 1 } });
        });
      }
      coba(0);
    });
  }
  var AKHIR = 0;
  J.jalan = function (id, kode, o) {
    o = o || {}; if (sekarang) return Promise.resolve({ ok: false, sibuk: 1, keluar: '', galat: { p: 'Masih ada program yang berjalan.', b: 0 } }); if (!B[id]) return Promise.resolve({ ok: false, keluar: '', galat: { p: 'Bahasa ini belum bisa dijalankan di sini.', b: 0 } });
    if (B[id].m === 'py') return dalamPython(kode, o); if (B[id].m) return dalamUmum(id, kode, o);
    var jeda = Math.max(0, 700 - (Date.now() - AKHIR)); AKHIR = Date.now() + jeda; sekarang = { batal: function () { /* menunggu giliran */ } }; return new Promise(function (y) { setTimeout(y, jeda); }).then(function () { return luar(id, kode, o); });
  };
  J.rapi = function (s) { return String(s || '').replace(/\r/g, '').replace(/\s+$/, '').split('\n').map(function (x) { return x.replace(/\s+$/, ''); }).join('\n'); };
  // memeriksa jawaban: kasus [[masukan, harapan], ...]; berhenti di kasus pertama yang salah
  J.periksa = function (id, kode, kasus, o) {
    o = o || {}; var i = 0; function lanjut() { if (i >= kasus.length) return Promise.resolve({ benar: true, n: kasus.length }); var k = kasus[i]; if (o.langkah) o.langkah(i + 1, kasus.length); return J.jalan(id, kode, { masukan: k[0] === '' ? [] : k[0].split('\n'), kabar: o.kabar, batas: 10000 }).then(function (h) { if (h.galat) return { benar: false, i: i, n: kasus.length, k: k, h: h }; if (J.rapi(h.keluar) !== J.rapi(k[1])) return { benar: false, i: i, n: kasus.length, k: k, h: h }; i++; return lanjut(); }); }
    return lanjut();
  };
})(window);
