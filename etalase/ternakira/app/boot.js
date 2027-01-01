// Mesin tampilan (WebView) yang terlalu lama tidak bisa menjalankan aplikasi. Beri tahu cara memperbaruinya, jangan layar kosong.
(function () {
  var ok = false;
  try { ok = 'noModule' in document.createElement('script') && typeof ''.replaceAll === 'function' && typeof IntersectionObserver === 'function' && typeof ResizeObserver === 'function' && !!window.crypto.subtle; } catch (e) { ok = false; }
  var el = document.getElementById('boot');
  try { var L = JSON.parse(localStorage.getItem('logo')), s = L && el.querySelector('svg'), g = s && s.querySelectorAll('g:last-of-type > path'); if (g && g.length === 2) { g[0].setAttribute('d', L.a); g[1].setAttribute('d', L.b); s.setAttribute('viewBox', '0 0 ' + (L.w + 128) + ' 100'); } } catch (e) {}
  if (!ok) { el.innerHTML = '<div><div style="font-size:19px;margin-bottom:8px">Perbarui Android System WebView</div><div style="font-weight:400;max-width:320px">Buka Play Store, cari "Android System WebView" dan "Chrome", perbarui keduanya, lalu buka lagi Ternakira.</div></div>'; window.__yansHold = true; }
  else setTimeout(function () { if (document.getElementById('boot')) el.innerHTML = '<div><div style="font-size:19px;margin-bottom:8px">Aplikasi belum terbuka</div><div style="font-weight:400;max-width:320px">Tutup lalu buka lagi Ternakira. Bila tetap begini, perbarui "Android System WebView" di Play Store.</div></div>'; }, 9000);
})();
