(function jalan(n, m) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/pemrograman/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
  var K = [['KD', 'halaman.js'], ['KDW', 'warna.js']].filter(function (k) { return !window[k[0]]; })[0]; if (K) { m = (m || 0) + 1; if (m > 40) return; if (m === 2 && !(window.cbSiap || {})[K[1]]) { var t = document.createElement('script'); t.src = '/pemrograman/aset/' + K[1] + '?u=1'; document.head.appendChild(t); } setTimeout(function () { jalan(n, m); }, 250); return; }
/* Kodingku: halaman depan. Tombol papan ketik mengganti program di layar. */
(function (w, d) {
  'use strict';
  var U = w.Cabang, q = U.q, qa = U.qa, KD = w.KD, W = w.KDW, D = KD.data, L = q('[data-layar]'), pre = q('pre', L), kd = q('code', pre), kini = 'python', tp = 'fungsi', data = null, T = KD.T;
  if (T.akhir && T.akhir[2]) { var k = q('[data-lanjut]'); q('b', k).textContent = 'Lanjutkan ' + T.akhir[3]; q('span', k).textContent = 'Terakhir: ' + T.akhir[2] + '. Sudah ' + Object.keys(T.s).length + ' latihan selesai.'; q('a', k).href = '/pemrograman/' + T.akhir[0] + '/' + T.akhir[1] + '/'; k.hidden = false; }
  function muat() { return data ? Promise.resolve(data) : KD.ambil(D.dt).then(function (x) { data = x; return x; }); }
  function tampil() {
    muat().then(function (x) {
      var b = x[kini], i = { halo: 0, ulang: 1, fungsi: 2 }[tp], s = b[3][Math.min(i, b[3].length - 1)]; q('[data-nm]', L).textContent = b[0]; q('[data-fl]', L).textContent = b[1]; q('[data-kt]', L).textContent = b[2]; var a = q('[data-ke]', L); a.textContent = 'Belajar ' + b[0]; a.href = '/pemrograman/' + kini + '/';
      pre.classList.remove('ganti'); kd.innerHTML = W.warna(s, kini).split('\n').map(function (l, n) { return '<span class="bk" style="--i:' + Math.min(n, 26) + '">' + l + '</span>'; }).join(''); pre.scrollTop = 0; pre.scrollLeft = 0; void pre.offsetWidth; pre.classList.add('ganti');
    }, function () { U.roti('Contohnya belum bisa diunduh. Periksa sambungan internetmu.'); });
  }
  function pilih(id) { kini = id; qa('[data-papan] .tt').forEach(function (t) { t.setAttribute('aria-pressed', t.dataset.id === id); }); tampil(); }
  qa('[data-papan] .tt').forEach(function (t) { t.setAttribute('role', 'button'); t.setAttribute('aria-pressed', t.dataset.id === kini); t.setAttribute('aria-label', 'Tampilkan ' + D.n[t.dataset.id]); });
  q('[data-papan]').addEventListener('click', function (e) { var t = e.target.closest('.tt'); if (!t || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); pilih(t.dataset.id); });
  q('[data-papan]').addEventListener('keydown', function (e) { var t = e.target.closest('.tt'); if (!t) return; if (e.key === ' ') { e.preventDefault(); pilih(t.dataset.id); return; } var A = qa('[data-papan] .tt'), i = A.indexOf(t), n = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + 11, ArrowUp: i - 11 }[e.key]; if (n == null) return; e.preventDefault(); n = Math.max(0, Math.min(A.length - 1, n)); A[n].focus(); });
  qa('input[name=tp]', L).forEach(function (r) { r.addEventListener('change', function () { tp = r.value; tampil(); }); });
  q('[data-papan]').addEventListener('pointerenter', muat, { once: true }); (w.requestIdleCallback || function (f) { setTimeout(f, 1500); })(function () { muat().catch(function () { /* nanti dicoba lagi */ }); });
})(window, document);
})(0);
