/* Perlengkapan kecil bersama: pesan singkat, salin, simpanan di perangkat, dan unduh berkas. */
(function () {
  'use strict';
  var U = window.Cabang = {};
  U.q = function (s, r) { return (r || document).querySelector(s); };
  U.qa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  U.aman = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  U.simpan = function (k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  U.muat = function (k, b) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? b : v; } catch (e) { return b; } };
  var jeda;
  U.roti = function (t) {
    var r = U.q('.roti'); if (!r) { r = document.createElement('div'); r.className = 'roti'; r.setAttribute('role', 'status'); document.body.appendChild(r); }
    r.textContent = t; r.hidden = false; clearTimeout(jeda); jeda = setTimeout(function () { r.hidden = true; }, 3200);
  };
  U.salin = function (t, pesan) {
    function lama() { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* abaikan */ } a.remove(); return ok; }
    var p = navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(t).then(function () { return true; }, lama) : Promise.resolve(lama());
    return p.then(function (ok) { U.roti(ok ? pesan || 'Tersalin' : 'Belum bisa menyalin. Pilih teksnya lalu salin sendiri.'); return ok; });
  };
  U.unduh = function (nama, isi, jenis) {
    var b = isi instanceof Blob ? isi : new Blob([isi], { type: jenis || 'text/plain;charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = nama; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  };
  U.hitung = function (n) { try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'pakai: ' + n, title: n, event: true }); } catch (e) { /* abaikan */ } };
  document.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-salin]'); if (!t) return; var s = U.q(t.getAttribute('data-salin')); if (s) U.salin(s.value != null ? s.value : s.innerText); });
})();
