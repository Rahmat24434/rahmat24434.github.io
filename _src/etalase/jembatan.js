// Jembatan browser untuk aplikasi usaha Urusanku. Aplikasi Android-nya memakai SQLite, printer, dan menu berbagi milik HP;
// di sini bagian itu diganti dengan yang bisa jalan di browser. Data disimpan di perangkat ini saja (IndexedDB).
(function () {
  'use strict';
  var K = window.COBA || {}, kode = K.kode, db = null, SQL = null, awal = 0, kotor = 0, simpanT = 0;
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
    if (/INSERT INTO (sales|jobs|tenants)\(/.test(t) && !bolehJual()) return JSON.stringify({ ok: false, code: 'LICENSE', error: 'Batas coba di browser sudah tercapai. Mulai ulang contohnya, atau pasang aplikasinya di HP Android.' });
    var res = [], st; try { db.exec('BEGIN'); JSON.parse(t).forEach(function (x) { var s = x.s.trim(), j = s.slice(0, 6).toUpperCase(); st = db.prepare(s); st.bind(x.p || []); st.step(); st.free(); st = null; var n = /INSERT|UPDATE|DELETE/.test(j) ? db.getRowsModified() : 0, id = j === 'INSERT' ? satu('SELECT last_insert_rowid()') : 0; res.push({ n: n, id: id }); }); db.exec('COMMIT'); berubah(); return JSON.stringify({ ok: true, res: res }); }
    catch (e) { if (st) try { st.free(); } catch (x) {} try { db.exec('ROLLBACK'); } catch (x) {} return galat(e); }
  }
  // ---------- gambar ----------
  var alamat = {};
  function imgUrl(id) { if (alamat[id]) return alamat[id]; var st = db.prepare('SELECT mime, data FROM images WHERE id = ?'); st.bind([id]); var u = ''; if (st.step()) { var g = st.get(); u = URL.createObjectURL(new Blob([g[1]], { type: g[0] })); } st.free(); return alamat[id] = u; }
  // ---------- lisensi: sama dengan demo di HP, 14 hari atau 50 transaksi ----------
  function lisensi() { var n = 0; try { n = satu('SELECT COUNT(*) FROM sales') - awal; } catch (e) {} var s = Math.max(0, 50 - Math.max(0, n)); return { device: 'COBA-DI-BROWSER', full: false, until: '', days: 14, sales: s, maxDays: 14, maxSales: 50, ended: s === 0 }; }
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
  window.Coba = { K: K, mulai: function () {
      return Promise.all([initSqlJs({ locateFile: function () { return K.wasm; } }), idb('readonly', function (s) { return s.get(kode); }).catch(function () { return null; }), 0]).then(function (h) {
        SQL = h[0]; if (h[1] && h[1].v === K.versi) { db = new SQL.Database(h[1].b); awal = h[1].awal || 0; return; }
        var kosong = 0; try { kosong = sessionStorage.getItem('coba-kosong-' + kode); sessionStorage.removeItem('coba-kosong-' + kode); } catch (e) {}
        if (!K.contoh || kosong) { db = new SQL.Database(); return; }
        return fetch(K.contoh).then(function (r) { if (!r.ok) throw new Error('contoh'); return r.arrayBuffer(); }).then(function (b) { db = new SQL.Database(new Uint8Array(b)); geser(); awal = satu('SELECT COUNT(*) FROM sales'); berubah(); });
      }).then(function () { window.YansNative = N; }); },
    ulang: function (kosong) { try { if (kosong) sessionStorage.setItem('coba-kosong-' + kode, '1'); } catch (e) {} kotor = 0; clearTimeout(simpanT); return idb('readwrite', function (s) { return s.delete(kode); }).catch(function () {}).then(function () { try { localStorage.removeItem('logo'); } catch (e) {} location.reload(); }); },
    keluarkan: function () { return db.export(); }, tanya: function (s, p) { return JSON.parse(query(s, JSON.stringify(p || []))); }, jalankan: function (s, p) { db.run(s, p); berubah(); }, unduh: unduh, simpan: simpan, lisensi: lisensi };
})();
