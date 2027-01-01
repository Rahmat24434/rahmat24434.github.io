// Jembatan browser untuk aplikasi usaha Urusanku. Aplikasi Android-nya memakai SQLite, printer, dan menu berbagi milik HP;
// di sini bagian itu diganti dengan yang bisa jalan di browser. Data disimpan di perangkat ini saja (IndexedDB).
(function () {
  'use strict';
  var K = window.COBA || {}, kode = K.kode, HITUNG = K.hitung || ['sales'], HABIS = new RegExp('INSERT INTO (' + HITUNG.concat(K.kunci || ['jobs', 'tenants']).join('|') + ')\\('), db = null, SQL = null, awal = 0, kotor = 0, simpanT = 0;
  var toB64 = function (u) { var s = ''; for (var i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
  var dariB64 = function (t) { var s = atob(t), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };
  var kabar = function (jenis, isi) { document.dispatchEvent(new CustomEvent('coba:' + jenis, { detail: isi })); };
  // ---------- simpanan ----------
  function idb(cara, kerja) { return new Promise(function (ya, tidak) { var r; try { r = indexedDB.open('coba-usaha', 1); } catch (e) { return tidak(e); } r.onupgradeneeded = function () { r.result.createObjectStore('data'); }; r.onerror = function () { tidak(r.error); }; r.onsuccess = function () { var t = r.result.transaction('data', cara), h = kerja(t.objectStore('data')); t.oncomplete = function () { r.result.close(); ya(h && h.result); }; t.onerror = t.onabort = function () { r.result.close(); tidak(t.error); }; }; }); }
  function simpan() { clearTimeout(simpanT); simpanT = 0; if (!kotor || !db) return Promise.resolve(); kotor = 0; var u = db.export(); db.exec('PRAGMA foreign_keys = OFF'); return idb('readwrite', function (s) { return s.put({ v: K.versi, b: u, awal: awal }, kode); }).catch(function () {}); }
  function berubah() { kotor = 1; if (!simpanT) simpanT = setTimeout(simpan, 700); }
  addEventListener('pagehide', simpan); document.addEventListener('visibilitychange', function () { if (document.hidden) simpan(); });
  // ---------- SQL ----------
  var galat = function (e) { return JSON.stringify({ ok: false, error: String(e && e.message || e) }); };
  function query(sql, p) { var st; try { st = db.prepare(sql); st.bind(JSON.parse(p || '[]')); var c = st.getColumnNames(), r = []; while (st.step()) r.push(st.get().map(function (x) { return x instanceof Uint8Array ? null : x; })); return JSON.stringify({ ok: true, c: c, r: r }); } catch (e) { return galat(e); } finally { if (st) st.free(); } }
  function satu(sql, p) { var h = JSON.parse(query(sql, JSON.stringify(p || []))); return h.ok && h.r[0] ? h.r[0][0] : 0; }
  function bolehJual() { return lisensi().ended !== true; }
  function batch(t) {
    if (HABIS.test(t) && !bolehJual()) return JSON.stringify({ ok: false, code: 'LICENSE', error: 'Batas coba di browser sudah tercapai. Mulai ulang contohnya, atau pasang aplikasinya di HP Android.' });
    var res = [], st; try { db.exec('BEGIN'); JSON.parse(t).forEach(function (x) { var s = x.s.trim(), j = s.slice(0, 6).toUpperCase(); st = db.prepare(s); st.bind(x.p || []); st.step(); st.free(); st = null; var n = /INSERT|UPDATE|DELETE/.test(j) ? db.getRowsModified() : 0, id = j === 'INSERT' ? satu('SELECT last_insert_rowid()') : 0; res.push({ n: n, id: id }); }); db.exec('COMMIT'); berubah(); return JSON.stringify({ ok: true, res: res }); }
    catch (e) { if (st) try { st.free(); } catch (x) {} try { db.exec('ROLLBACK'); } catch (x) {} return galat(e); }
  }
  // ---------- gambar ----------
  var alamat = {};
  function imgUrl(id) { if (alamat[id]) return alamat[id]; var st = db.prepare('SELECT mime, data FROM images WHERE id = ?'); st.bind([id]); var u = ''; if (st.step()) { var g = st.get(); u = URL.createObjectURL(new Blob([g[1]], { type: g[0] })); } st.free(); return alamat[id] = u; }
  // ---------- lisensi: sama dengan demo di HP, 14 hari atau 50 transaksi ----------
  function banyak() { var n = 0; HITUNG.forEach(function (x) { n += +satu('SELECT COUNT(*) FROM ' + x) || 0; }); return n; }
  function lisensi() { var n = 0; try { n = banyak() - awal; } catch (e) {} var s = Math.max(0, 50 - Math.max(0, n)); return { device: 'COBA-DI-BROWSER', full: false, until: '', days: 14, sales: s, maxDays: 14, maxSales: 50, ended: s === 0 }; }
  // ---------- jawaban tak langsung ----------
  var jawab = function (id, ok, isi) { setTimeout(function () { window.__yansCb(id, ok, isi); }, 0); };
  var unduh = function (nama, b, mime) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([b], { type: mime || 'application/octet-stream' })); a.download = nama; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); };
  var PRINTER = { type: 'bt', address: 'CO:BA:58', name: 'Printer contoh 58 mm', printer: true };
  var N = {
    info: function () { return JSON.stringify({ app: K.app || '1.0.0', sdk: 34, brand: 'Browser', model: 'Coba di browser', webview: (/Chrom\w*\/([\d.]+)/.exec(navigator.userAgent) || [])[1] || '', fontScale: 1, hasCamera: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia), hasBt: true, hasUsb: false }); },
    query: query, batch: batch, imgUrl: imgUrl,
    imgPut: function (mime, b) { try { db.run('INSERT INTO images(mime, data) VALUES(?, ?)', [mime, dariB64(b)]); berubah(); return String(satu('SELECT last_insert_rowid()')); } catch (e) { return '-1'; } },
    toast: function (t) { kabar('pesan', t); }, keepAwake: function () {}, bars: function () {},
    vibrate: function (n) { try { navigator.vibrate && navigator.vibrate(Math.max(1, Math.min(500, n))); } catch (e) {} },
    exit: function () { kabar('keluar'); }, openUrl: function (u) { kabar('tautan', u); }, pinIcon: function () { kabar('pesan', 'Ikon bisa dipasang di layar utama lewat aplikasi Android-nya.'); return false; }, openSettings: function () {},
    whatsapps: function () { return '["com.whatsapp"]'; }, license: function () { return JSON.stringify(lisensi()); },
    activate: function () { return JSON.stringify({ ok: false, code: 'BROWSER', message: 'Kode aktivasi dipakai di aplikasi Android, bukan di browser.' }); },
    copy: function (t) { try { navigator.clipboard.writeText(t); } catch (e) {} }, paste: function () { return ''; },
    printers: function (id) { jawab(id, true, { bt: { supported: true, enabled: true, permission: true }, list: [PRINTER] }); }, enableBt: function (id) { jawab(id, true, { ok: true }); },
    check: function (id) { jawab(id, true, { ok: true }); }, print: function (id, p, b) { kabar('cetak', dariB64(b)); setTimeout(function () { jawab(id, true, { ok: true }); }, 450); },
    share: function (id, j) { var o = JSON.parse(j), b = dariB64(o.b64); kabar('bagikan', { nama: o.name, mime: o.mime, isi: b, teks: o.text || '', telp: o.phone || '', wa: o.target || '', judul: o.title || '' }); jawab(id, true, { ok: true }); },
    saveFile: function (id, j) { var o = JSON.parse(j); unduh(o.name, dariB64(o.b64), o.mime); jawab(id, true, { ok: true }); },
    backup: function (id, j) { var o = JSON.parse(j); if (o.mode === 'auto') return jawab(id, true, { ok: true, name: '' }); var u = db.export(), d = new Date(), z = function (n) { return String(n).padStart(2, '0'); }; unduh(K.berkas + '-' + d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + '.' + K.ekor, u); jawab(id, true, { ok: true }); },
    restore: function (id) { var i = document.createElement('input'); i.type = 'file'; var beres = 0; i.oncancel = function () { if (!beres) jawab(id, true, { status: 'cancel' }); }; i.onchange = function () { beres = 1; i.files[0].arrayBuffer().then(function (b) { var u = new Uint8Array(b), t = null; try { t = new SQL.Database(u); if (t.exec('PRAGMA application_id')[0].values[0][0] !== K.tanda) throw 0; } catch (e) { if (t) t.close(); return jawab(id, false, { code: 'RESTORE', message: 'Berkas ini bukan backup ' + K.nama + ' tanpa sandi' }); } db.close(); db = t; berubah(); simpan().then(function () { jawab(id, true, { status: 'ok' }); }); }); }; i.click(); }
  };
  // ---------- tanggal data contoh digeser supaya selalu terasa baru ----------
  function tabel() { return JSON.parse(query("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")).r.map(function (t) { return [t[0], JSON.parse(query('PRAGMA table_info("' + t[0] + '")')).r.filter(function (c) { return c[2] === 'TEXT'; }).map(function (c) { return c[1]; })]; }); }
  function geser() {
    if (!K.dasar) return; var a = new Date(K.dasar + 'T00:00:00'), k = new Date(); k.setHours(0, 0, 0, 0); var n = Math.round((k - a) / 864e5), T = tabel(), g = (n > 0 ? '+' : '') + n + ' days', N = "GLOB '[A-Z][A-Z][A-Z]-[0-9][0-9][0-9][0-9][0-9][0-9]-*'", z = function (x) { return String(x).padStart(2, '0'); };
    db.exec('BEGIN');
    if (n) {
      T.forEach(function (t) { t[1].forEach(function (c) { var q = '"' + c + '"', d = "date('20' || substr(" + q + ",5,2) || '-' || substr(" + q + ",7,2) || '-' || substr(" + q + ',9,2), ?)';
        db.run('UPDATE "' + t[0] + '" SET ' + q + ' = date(substr(' + q + ',1,10), ?) || substr(' + q + ',11) WHERE ' + q + " GLOB '20[0-9][0-9]-[0-1][0-9]-[0-3][0-9]*' AND length(" + q + ') IN (10,16,19)', [g]);
        if (JSON.parse(query('SELECT COUNT(*) FROM "' + t[0] + '" WHERE ' + q + ' ' + N)).r[0][0]) { db.run('UPDATE "' + t[0] + '" SET ' + q + " = '~' || substr(" + q + ",1,4) || substr(" + d + ',3,2) || substr(' + d + ',6,2) || substr(' + d + ',9,2) || substr(' + q + ',11) WHERE ' + q + ' ' + N, [g, g, g]); db.run('UPDATE "' + t[0] + '" SET ' + q + ' = substr(' + q + ",2) WHERE " + q + " LIKE '~%'"); } }); });
      // masa sewa yang tertulis di kuitansi kos mengikuti tagihannya
      var BL = 'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'.split(' '), pd = function (s, y) { return +s.slice(8, 10) + ' ' + BL[s.slice(5, 7) - 1] + (y ? ' ' + s.slice(0, 4) : ''); };
      JSON.parse(query('SELECT s.id, s.info, b.p_from, b.p_to FROM sales s JOIN bills b ON b.id = s.bill_id')).r.forEach(function (r) { var o = JSON.parse(r[1]), f = r[2], e = r[3]; o.info.forEach(function (x) { if (x[0] === 'Periode') x[1] = pd(f, f.slice(0, 4) !== e.slice(0, 4)) + ' - ' + pd(e, 1); }); db.run('UPDATE sales SET info = ? WHERE id = ?', [JSON.stringify(o), r[0]]); });
    }
    // yang jamnya belum lewat hari ini dirapatkan ke menit-menit terakhir
    var w = new Date(), kini = w.getFullYear() + '-' + z(w.getMonth() + 1) + '-' + z(w.getDate()) + ' ' + z(w.getHours()) + ':' + z(w.getMinutes()) + ':00', D = T.filter(function (t) { return t[1].indexOf('dt') >= 0; }), nanti = {};
    D.forEach(function (t) { JSON.parse(query('SELECT DISTINCT dt FROM "' + t[0] + '" WHERE dt > ?', JSON.stringify([kini]))).r.forEach(function (r) { nanti[r[0]] = 1; }); }); nanti = Object.keys(nanti).sort();
    nanti.forEach(function (x, i) { var d = new Date(w - (nanti.length - i) * 7 * 6e4 - 12e4), y = d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()) + ':' + x.slice(17, 19); D.forEach(function (t) { db.run('UPDATE "' + t[0] + '" SET dt = ? WHERE dt = ?', [y, x]); }); });
    db.exec('COMMIT');
  }
  // ---------- penggeser untuk aplikasi baru: tanggal di dalam catatan ikut bergeser, yang bulanan tetap di tanggalnya ----------
  function geserBaru() {
    var a = new Date(K.dasar + 'T00:00:00'), k = new Date(); k.setHours(0, 0, 0, 0); var n = Math.round((k - a) / 864e5), bl = 0, z = function (x) { return String(x).padStart(2, '0'); }, hs;
    if (K.geser === 'bulan') { bl = (k.getFullYear() - a.getFullYear()) * 12 + k.getMonth() - a.getMonth() - (k.getDate() < a.getDate() ? 1 : 0); n = 0; hs = (k.getDay() - a.getDay() + 7) % 7; } else { if (K.geser === 'minggu') n = Math.floor(n / 7) * 7; hs = (n % 7 + 7) % 7; }
    var C = {}, gs = function (y, m, d) { var q = y * 1e4 + m * 100 + d; if (C[q]) return C[q]; var t, j = 0; if (bl) { var ak = new Date(y, m + bl, 0).getDate(); j = Math.max(0, d - ak); t = new Date(y, m - 1 + bl, Math.min(d, ak)); } else t = new Date(y, m - 1, d + n); return C[q] = [t.getFullYear(), t.getMonth() + 1, t.getDate(), j]; };
    var PB = 'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'.split(' '), PJ = 'Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember'.split(' '), HR = 'Minggu Senin Selasa Rabu Kamis Jumat Sabtu'.split(' '), ADA = /20\d\d-\d\d|-\d{6}-|\d (Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des)|[a-z] 20\d\d/;
    var gt = function (s) {
      if (/^20\d\d-\d\d$/.test(s)) { var b = gs(+s.slice(0, 4), +s.slice(5), 15); return b[0] + '-' + z(b[1]); }
      return s.replace(/(20\d\d)-([01]\d)-([0-3]\d)/g, function (x, y, m, d) { var g = gs(+y, +m, +d); return g[0] + '-' + z(g[1]) + '-' + z(g[2]); })
        .replace(/\b([A-Z]{1,4})-(\d\d)([01]\d)([0-3]\d)-(\d{2,4})\b/g, function (x, p, y, m, d, e) { var g = gs(2000 + +y, +m, +d); return p + '-' + z(g[0] % 100) + z(g[1]) + z(g[2]) + '-' + (g[3] ? String(+e + 100 + 200 * g[3]) : e); })
        .replace(/\b(\d{1,2}) (Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des) (20\d\d)/g, function (x, d, m, y) { var g = gs(+y, PB.indexOf(m) + 1, +d); return g[2] + ' ' + PB[g[1] - 1] + ' ' + g[0]; })
        .replace(/\b(Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember) (20\d\d)/g, function (x, m, y) { var g = gs(+y, PJ.indexOf(m) + 1, 15); return PJ[g[1] - 1] + ' ' + g[0]; });
    };
    var T = tabel(), UNIK = { trx_no: 1, no: 1 }; db.exec('BEGIN');
    if (n || bl) T.forEach(function (t) {
      if (!t[1].length || t[0] === 'settings' || t[0] === 'users') return; var q = t[1].map(function (c) { return '"' + c + '"'; }), st = db.prepare('SELECT rowid, ' + q.join(', ') + ' FROM "' + t[0] + '"'), U = []; while (st.step()) { var g = st.get(), b = {}, ada = 0; for (var i = 1; i < g.length; i++) { var v = g[i]; if (typeof v !== 'string' || !ADA.test(v)) continue; var w = gt(v); if (w !== v) { b[t[1][i - 1]] = UNIK[t[1][i - 1]] ? '~' + w : w; ada = 1; } } if (ada) U.push([g[0], b]); } st.free();
      var P = {}; U.forEach(function (u) { var c = Object.keys(u[1]), s = c.join(); if (!P[s]) P[s] = db.prepare('UPDATE "' + t[0] + '" SET ' + c.map(function (x) { return '"' + x + '" = ?'; }).join(', ') + ' WHERE rowid = ?'); P[s].run(c.map(function (x) { return u[1][x]; }).concat(u[0])); }); Object.keys(P).forEach(function (s) { P[s].free(); });
      t[1].forEach(function (c) { if (UNIK[c]) db.run('UPDATE "' + t[0] + '" SET "' + c + '" = substr("' + c + "\", 2) WHERE \"" + c + "\" LIKE '~%'"); });
    });
    // pada geseran mingguan, catatan yang tidak terikat hari tetap dirapatkan ke hari ini
    var sisa = Math.round((k - a) / 864e5) - n; if (K.sisa && sisa > 0) K.sisa.forEach(function (r) { r[2].forEach(function (c) { db.run('UPDATE ' + r[0] + ' SET "' + c + '" = date(substr("' + c + '", 1, 10), ?) || substr("' + c + '", 11) WHERE ' + r[1], ['+' + sisa + ' days']); }); });
    // nama hari pada jadwal kelas mengikuti hari ini
    if (hs) (K.namaHari || []).forEach(function (t) { JSON.parse(query('SELECT id, info FROM ' + t)).r.forEach(function (r) { var o = JSON.parse(r[1]); if (!o.hari) return; o.hari = o.hari.map(function (h) { return HR[(HR.indexOf(h) + hs) % 7]; }); db.run('UPDATE ' + t + ' SET info = ? WHERE id = ?', [JSON.stringify(o), r[0]]); }); });
    var w = new Date(), fm = function (d) { return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()); };
    // yang sedang berjalan (antrean, meja terisi, TV menyala) dihitung dari saat ini
    if (K.langsung) { var J = K.langsung.jam.split(':'), beda = Math.round((w - new Date(w.getFullYear(), w.getMonth(), w.getDate(), +J[0], +J[1])) / 6e4) * 6e4; K.langsung.aturan.forEach(function (r) { r[2].forEach(function (c) { JSON.parse(query('SELECT id, "' + c + '" FROM ' + r[0] + ' WHERE "' + c + '" IS NOT NULL AND (' + r[1] + ')')).r.forEach(function (x) { var d = new Date(new Date(x[1].replace(' ', 'T')).getTime() + beda), y = fm(d) + ':' + z(d.getSeconds()); db.run('UPDATE ' + r[0] + ' SET "' + c + '" = ? WHERE id = ?', [y, x[0]]); if (r[0] === 'held_carts') db.run('UPDATE held_carts SET data = replace(data, ?, ?) WHERE id = ?', [x[1], y, x[0]]); }); }); }); }
    // catatan hari ini yang jamnya belum lewat dirapatkan ke menit-menit terakhir
    var kini = fm(w) + ':00', D = T.filter(function (t) { return t[1].indexOf('dt') >= 0; }), nanti = {}, sy = function (t) { return ' dt > ? AND substr(dt, 1, 10) = ?' + (t[0] === 'notes' ? " AND kind NOT IN ('jumat', 'kegiatan')" : ''); }, hi = kini.slice(0, 10);
    D.forEach(function (t) { JSON.parse(query('SELECT DISTINCT dt FROM "' + t[0] + '" WHERE' + sy(t), JSON.stringify([kini, hi]))).r.forEach(function (r) { nanti[r[0]] = 1; }); }); nanti = Object.keys(nanti).sort();
    nanti.forEach(function (x, i) { var y = fm(new Date(w - (nanti.length - i) * 3 * 6e4 - 6e4)) + ':' + x.slice(17, 19); D.forEach(function (t) { db.run('UPDATE "' + t[0] + '" SET dt = ? WHERE dt = ?' + (t[0] === 'notes' ? " AND kind NOT IN ('jumat', 'kegiatan')" : ''), [y, x]); }); });
    db.exec('COMMIT');
  }
  // data contoh aplikasi baru dikirim terkompres
  function buka(b) {
    if (b[0] !== 31 || b[1] !== 139) return Promise.resolve(b);
    if (window.DecompressionStream) return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer().then(function (x) { return new Uint8Array(x); });
    return Promise.resolve(kempis(b));
  }
  function kempis(b) { // pembuka gzip untuk browser lama
    var p = 10, f = b[3], o = new Uint8Array(new DataView(b.buffer, b.byteOffset + b.length - 4).getUint32(0, true)), n = 0, bb = 0, bn = 0; if (f & 4) p += 2 + b[p] + b[p + 1] * 256; if (f & 8) while (b[p++]); if (f & 16) while (b[p++]); if (f & 2) p += 2;
    var bit = function (k) { while (bn < k) { bb |= b[p++] << bn; bn += 8; } var v = bb & ((1 << k) - 1); bb >>>= k; bn -= k; return v; }, pohon = function (L) { var c = new Uint16Array(16), s = new Uint16Array(L.length), t = new Uint16Array(16), i, a = 0; for (i = 0; i < L.length; i++) c[L[i]]++; c[0] = 0; for (i = 1; i < 16; i++) { t[i] = a; a += c[i]; } for (i = 0; i < L.length; i++) if (L[i]) s[t[L[i]]++] = i; return [c, s]; }, baca = function (t) { var k = 0, a = 0, i = 0; for (var l = 1; l < 16; l++) { k |= bit(1); var c = t[0][l]; if (k - c < a) return t[1][i + k - a]; i += c; a = a + c << 1; k <<= 1; } throw new Error('gzip'); };
    var LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], UR = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], akhir, i;
    do { akhir = bit(1); var j = bit(2), lt, dt; if (!j) { bb = bn = 0; var q = b[p] + b[p + 1] * 256; p += 4; o.set(b.subarray(p, p + q), n); n += q; p += q; continue; }
      if (j === 1) { var L = []; for (i = 0; i < 288; i++) L.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8); lt = pohon(L); dt = pohon(new Array(30).fill(5)); } else { var hl = bit(5) + 257, hd = bit(5) + 1, hc = bit(4) + 4, cl = new Array(19).fill(0), R = []; for (i = 0; i < hc; i++) cl[UR[i]] = bit(3); var ct = pohon(cl); while (R.length < hl + hd) { var s = baca(ct); if (s < 16) R.push(s); else { var v = s === 16 ? R[R.length - 1] : 0, u = s === 16 ? 3 + bit(2) : s === 17 ? 3 + bit(3) : 11 + bit(7); while (u--) R.push(v); } } lt = pohon(R.slice(0, hl)); dt = pohon(R.slice(hl)); }
      for (;;) { var y = baca(lt); if (y < 256) o[n++] = y; else if (y === 256) break; else { y -= 257; var l = LB[y] + bit(LE[y]), e = baca(dt), d = DB[e] + bit(DE[e]); while (l--) { o[n] = o[n - d]; n++; } } } } while (!akhir); return o;
  }
  // pembaca barcode cukup disimpan satu untuk semua aplikasi
  if (K.zxing) { var ambil = window.fetch; window.fetch = function (u, o) { return ambil.call(window, typeof u === 'string' && /zxing_reader\.wasm$/.test(u) ? K.zxing : u, o); }; }
  window.Coba = { K: K, mulai: function () {
      return Promise.all([initSqlJs({ locateFile: function () { return K.wasm; } }), idb('readonly', function (s) { return s.get(kode); }).catch(function () { return null; }), 0]).then(function (h) {
        SQL = h[0]; if (h[1] && h[1].v === K.versi) { db = new SQL.Database(h[1].b); awal = h[1].awal || 0; return; }
        var kosong = 0; try { kosong = sessionStorage.getItem('coba-kosong-' + kode); sessionStorage.removeItem('coba-kosong-' + kode); } catch (e) {}
        if (!K.contoh || kosong) { db = new SQL.Database(); return; }
        var C = K.contoh; if (K.varian) { var hi = new Date().getDate(), V = Object.keys(K.varian).map(Number).sort(function (x, y) { return x - y; }), v = V.filter(function (x) { return x <= hi; }).pop() || V[V.length - 1]; C = K.varian[v]; K.dasar = K.dasar.slice(0, 8) + String(v).padStart(2, '0'); }
        return fetch(C).then(function (r) { if (!r.ok) throw new Error('contoh'); return r.arrayBuffer(); }).then(function (b) { return buka(new Uint8Array(b)); }).then(function (b) { db = new SQL.Database(b); if (K.geser) geserBaru(); else geser(); awal = banyak(); berubah(); });
      }).then(function () { window.YansNative = N; }); },
    ulang: function (kosong) { try { if (kosong) sessionStorage.setItem('coba-kosong-' + kode, '1'); } catch (e) {} kotor = 0; clearTimeout(simpanT); return idb('readwrite', function (s) { return s.delete(kode); }).catch(function () {}).then(function () { try { localStorage.removeItem('logo'); } catch (e) {} location.reload(); }); },
    keluarkan: function () { return db.export(); }, tanya: function (s, p) { return JSON.parse(query(s, JSON.stringify(p || []))); }, jalankan: function (s, p) { db.run(s, p); berubah(); }, unduh: unduh, simpan: simpan, lisensi: lisensi };
})();
