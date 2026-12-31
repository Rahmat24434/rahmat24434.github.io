/* Mencoba aplikasi sepenuh layar (terutama di HP). Struk yang dicetak muncul dari bawah. */
(function () {
  'use strict';
  var w = window, d = document, P = d.querySelector('.panggung'); if (!P || !w.Panggung) return; var pr = P.querySelector('.printer'), S = JSON.parse(d.getElementById('adegan-data').textContent);
  var p = new w.Panggung(P, { penuh: true, bukaPrinter: function () { pr.classList.add('buka'); }, tutupPrinter: function () { pr.classList.remove('buka'); } }); p.nyala().catch(function () {});
  var menu = d.querySelector('.bar details'), tutup = function () { if (menu) menu.open = false; };
  d.addEventListener('click', function (e) {
    var t = e.target.closest('[data-aksi]'); if (!t) { if (menu && menu.open && !menu.contains(e.target)) tutup(); return; } var a = t.getAttribute('data-aksi'); tutup(); pr.classList.remove('buka');
    if (a === 'tonton') p.putar(S[0]); if (a === 'ulang') p.ulang(); if (a === 'kosong') p.ulang(true);
  });
})();
