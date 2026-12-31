(function jalan(n) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/loker/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
/* Pencarian loker: menyusun tautan ke Karirhub dan portal lain dari posisi dan daerah yang diketik. */
(function () {
  'use strict';
  var U = window.Cabang, F = U.q('#cari'); if (!F) return;
  var iq = U.q('#posisi'), iw = U.q('#daerah'), dl = U.q('#daftar-daerah'), W = null, minta = null;
  var enc = encodeURIComponent;
  function uuid(b) { var s = atob(b.replace(/-/g, '+').replace(/_/g, '/') + '=='), h = ''; for (var i = 0; i < 16; i++) h += ('0' + s.charCodeAt(i).toString(16)).slice(-2); return h.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5'); }
  function muat() {
    if (!minta) minta = fetch(F.getAttribute('data-wilayah')).then(function (r) { return r.json(); }).then(function (d) {
      W = d; dl.innerHTML = d.map(function (x) { return '<option value="' + U.aman(x[0]) + '">'; }).join(''); return d;
    }).catch(function () { minta = null; return null; });
    return minta;
  }
  var rapi = function (t) { return t.toLowerCase().replace(/^(kabupaten|kab\.?|kota administrasi|kota adm\.?|kota|provinsi|prov\.?)\s+/, '').replace(/[^a-z]/g, ''); };
  function cocok(t) {
    if (!W || !t) return null; var a = t.toLowerCase().trim(), r = rapi(t), kota = /^kota/i.test(a), kab = /^kab/i.test(a), c = null;
    W.forEach(function (x) { if (x[0].toLowerCase() === a) c = x; }); if (c) return c;
    var s = W.filter(function (x) { return rapi(x[0]) === r; });
    if (!s.length && r.length > 3) s = W.filter(function (x) { return rapi(x[0]).indexOf(r) === 0; });
    if (s.length > 1) s = s.filter(function (x) { return kab ? /^Kab/.test(x[0]) : kota ? /^Kota/.test(x[0]) : true; }).sort(function (p, q) { return (/^Kota/.test(q[0]) ? 1 : 0) - (/^Kota/.test(p[0]) ? 1 : 0); });
    return s[0] || null;
  }
  function pendek(n) { return n.replace(/^(Kabupaten Administrasi|Kabupaten|Kota Administrasi|Kota)\s+/, ''); }
  function karirhub(q, w) {
    var p = []; if (q) p.push('keyword=' + enc(q));
    if (w) p.push('locations%5B0%5D%5Bid%5D=' + uuid(w[2]), 'locations%5B0%5D%5Btype%5D=' + (w[1] === 'p' ? 'province' : 'city'), 'locations%5B0%5D%5Blabel%5D=' + enc(w[0]));
    return 'https://karirhub.kemnaker.go.id/lowongan-dalam-negeri/lowongan' + (p.length ? '?' + p.join('&') : '');
  }
  function perbarui() {
    var q = iq.value.trim(), t = iw.value.trim(), w = cocok(t), k = w ? pendek(w[0]) : t;
    U.q('#buka').href = karirhub(q, w);
    var L = {
      jobstreet: 'https://id.jobstreet.com/id/jobs?keywords=' + enc(q) + '&where=' + enc(k), indeed: 'https://id.indeed.com/jobs?q=' + enc(q) + '&l=' + enc(k),
      linkedin: 'https://www.linkedin.com/jobs/search/?keywords=' + enc(q) + '&location=' + enc(k || 'Indonesia'), google: 'https://www.google.com/search?udm=8&hl=id&q=' + enc('lowongan kerja ' + q + ' ' + k),
      kitalulus: 'https://www.kitalulus.com/lowongan?keyword=' + enc(q), toploker: 'https://toploker.com/loker?q=' + enc(q), lokerid: 'https://www.loker.id/cari-lowongan-kerja?q=' + enc(q),
      glints: 'https://glints.com/id/opportunities/jobs/explore?country=ID&keyword=' + enc(q), kalibrr: 'https://www.kalibrr.com/id-ID/home' + (q ? '/te/' + enc(q) : ''), dealls: 'https://dealls.com/loker?searchJob=' + enc(q)
    };
    U.qa('[data-portal]').forEach(function (a) { a.href = L[a.getAttribute('data-portal')]; });
    var ket = U.q('#ket-buka'); ket.textContent = w ? 'Karirhub akan menampilkan lowongan ' + (q ? q + ' ' : '') + 'di ' + w[0] + '.' : t && W ? 'Daerah "' + t + '" belum dikenali. Pilih dari daftar supaya hasilnya sesuai daerah.' : ket.getAttribute('data-awal');
    U.simpan('loker-cari', { q: q, w: t });
  }
  var S = U.muat('loker-cari', null), Q = new URLSearchParams(location.search);
  if (Q.get('posisi') || Q.get('daerah')) S = { q: Q.get('posisi') || '', w: Q.get('daerah') || '' };
  if (S && (S.q || S.w)) { iq.value = S.q || ''; iw.value = S.w || ''; }
  if (iw.value) muat().then(perbarui); else perbarui();
  iw.addEventListener('focus', muat); iq.addEventListener('focus', muat);
  [iq, iw].forEach(function (i) { i.addEventListener('input', function () { if (i === iw && !W) muat().then(perbarui); perbarui(); }); });
  F.addEventListener('submit', function (e) { e.preventDefault(); (iw.value ? muat() : Promise.resolve()).then(function () { perbarui(); U.hitung('cari loker'); var a = U.q('#buka'); a.click(); }); });
  U.qa('[data-posisi]').forEach(function (b) { b.addEventListener('click', function () { iq.value = b.getAttribute('data-posisi'); perbarui(); F.scrollIntoView({ block: 'center' }); U.q('#buka').focus({ preventScroll: true }); }); });
})();
})(0);
