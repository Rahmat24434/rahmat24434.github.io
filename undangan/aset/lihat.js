/* Penampil undangan digital. Semua isi dibaca dari tautan (setelah tanda #) dan digambar di perangkat tamu.
   Judul tab sengaja umum: nama mempelai dan nama tamu tidak ikut ke statistik kunjungan. */
(function () {
  'use strict';
  var d = document, w = window, U = w.Und, B = d.body, J = B.getAttribute('data-jenis'), T = B.getAttribute('data-tema'), jenis = U.JENIS[J], pratinjau = /[?&]pratinjau/.test(location.search);
  var S = { D: null, tamu: '', contoh: false }, akar = d.getElementById('u'), musik = null, jamHitung = 0, tabur = null;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var br = function (s) { return esc(s).replace(/\n/g, '<br>'); };
  var q = function (s, a) { return (a || d).querySelector(s); }, qa = function (s, a) { return [].slice.call((a || d).querySelectorAll(s)); };
  var IK = {
    peta: '<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>', kal: '<path d="M8 2v4M16 2v4M3 10h18"/><rect width="18" height="18" x="3" y="4" rx="2"/>',
    salin: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>', nada: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    diam: '<path d="M9 18V9M9 5l12-2v11M2 2l20 20"/><circle cx="6" cy="18" r="3"/>', main: '<path d="m16 13 5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    wa: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/>',
  };
  function ik(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IK[n] + '</svg>'; }

  // ---------- susunan isi ----------
  function nama(D, t) {
    var n = U.namaBesar(J, D), pj = Math.max.apply(null, n.map(function (x) { return Math.max.apply(null, x.split(/\s+/).map(function (y) { return y.length; })); })), semua = n.join(' ').length;
    return '<' + t + ' class="nama' + (jenis.dua ? ' dua' : jenis.satu ? '' : ' judul') + (pj > 11 || semua > 30 && !jenis.dua ? ' kecil' : pj > 8 || semua > 18 && !jenis.dua ? ' sedang' : '') + '">' + (jenis.dua ? '<span>' + esc(n[0]) + '</span><i>&amp;</i><span>' + esc(n[1]) + '</span>' : '<span>' + esc(n[0]) + '</span>') + '</' + t + '>';
  }
  function kapan(D) { var e = D.e && D.e[0]; return e ? U.tglTeks(e[1]) : ''; }
  function anakDari(p) { var o = [p[2], p[3]].filter(Boolean); return o.length ? '<p class="ortu">' + (p[4] ? esc(p[4]) + ' dari' : jenis.dua || jenis.satu ? 'Putra/putri dari' : '') + '<br>' + o.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join(' dan ') + '</p>' : ''; }
  function foto(u, alt) { var a = U.aman(u); return a ? '<img src="' + esc(a) + '" alt="' + esc(alt || '') + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add(\'gagal\')">' : ''; }
  function orang(p) {
    if (!p) return ''; var f = foto(p[6], 'Foto ' + (p[1] || p[0]));
    return '<div class="orang">' + (f ? '<figure class="wajah">' + f + '</figure>' : '') + '<h3>' + esc(p[0] || p[1]) + '</h3>' + anakDari(p) + (p[5] ? '<p class="ig"><a href="https://www.instagram.com/' + encodeURIComponent(String(p[5]).replace(/^@/, '')) + '" target="_blank" rel="noopener nofollow">@' + esc(String(p[5]).replace(/^@/, '')) + '</a></p>' : '') + '</div>';
  }
  function petaUrl(e) { return U.aman(e[6], 'peta') || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([e[4], e[5]].filter(Boolean).join(', ')); }
  function utc(t) { return new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); }
  function judulAcara(D, e) { var n = U.namaBesar(J, D); return (e[0] ? e[0] + ' ' : '') + (jenis.dua ? n.join(' & ') : jenis.satu ? n[0] : e[0] && n[0].toLowerCase().indexOf(e[0].toLowerCase()) >= 0 ? '' : n[0]); }
  function kalUrl(D, e) {
    var a = U.saat(e, D.z), z = e[3] ? U.saat(e, D.z, true) : a + 72e5, penuh = !e[2], t = function (x) { return penuh ? e[1] : utc(x); }, b = U.tgl(e[1]), esok = b ? new Date(Date.UTC(b.y, b.m - 1, b.d + 1)).toISOString().slice(0, 10).replace(/-/g, '') : '';
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(judulAcara(D, e).trim()) + '&dates=' + t(a) + '/' + (penuh ? esok : utc(z)) + '&location=' + encodeURIComponent([e[4], e[5]].filter(Boolean).join(', ')) + '&details=' + encodeURIComponent('Undangan: ' + location.href.slice(0, 1500));
  }
  function acara(D, e, n) {
    var x = U.tgl(e[1]); if (!x && !e[4]) return '';
    return '<article class="acara">' + (e[0] ? '<h3>' + esc(e[0]) + '</h3>' : '') + (x ? '<p class="tanggal"><span>' + U.HARI[x.h] + '</span><b>' + x.d + '</b><span>' + U.BULAN[x.m - 1] + ' ' + x.y + '</span></p>' : '') + (U.jamTeks(e, D.z) ? '<p class="jam">' + U.jamTeks(e, D.z) + '</p>' : '') +
      (e[4] ? '<p class="tempat"><b>' + esc(e[4]) + '</b>' + (e[5] ? '<br>' + br(e[5]) : '') + '</p>' : '') + '<p class="tombol2">' + (e[4] || e[6] ? '<a class="tb" href="' + esc(petaUrl(e)) + '" target="_blank" rel="noopener nofollow">' + ik('peta') + 'Buka peta</a>' : '') + (x ? '<a class="tb" href="' + esc(kalUrl(D, e)) + '" target="_blank" rel="noopener nofollow" data-kal="' + n + '">' + ik('kal') + 'Simpan tanggal</a>' : '') + '</p></article>';
  }
  // rujukan ayat: teksnya dibuka di Quran Kemenag, di sini hanya keterangan isinya
  var RUJUK = { 'q.s. ar-rum: 21': ['https://quran.kemenag.go.id/quran/per-ayat/surah/30?from=21&to=21', 'Tentang pasangan hidup, ketenteraman, dan kasih sayang.'] };
  function bagian(k, judul, isi) { return isi ? '<section class="b b-' + k + '">' + (judul ? '<h2>' + judul + '</h2>' : '') + isi + '</section>' : ''; }

  function isiHalaman(D) {
    var s = U.salam(J, D), n = U.namaBesar(J, D), o = '', dari = (D.o || []).filter(Boolean);
    o += '<section class="hero"><i class="h h1"></i><i class="h h2"></i><i class="h h3"></i><i class="h h4"></i><i class="h h5"></i><i class="h h6"></i><div class="hero-isi"><p class="s-jenis">' + (jenis.dua || jenis.satu ? esc(jenis.n) + (J === 'ultah' && D.u ? ' ke-' + esc(D.u) : '') : esc(dari[0] || jenis.j)) + '</p>' + nama(D, 'h1') + '<p class="s-tgl">' + kapan(D) + '</p><div class="hitung" data-hitung hidden></div></div></section>';
    var rj = D.q && RUJUK[String(D.q[1] || '').toLowerCase()], kutip = D.q && (D.q[0] || D.q[1]) ? '<blockquote class="kutip">' + (D.q[0] || rj ? '<p>' + br(D.q[0] || rj[1]) + '</p>' : '') + (D.q[1] ? '<cite>' + (rj ? '<a href="' + rj[0] + '" target="_blank" rel="noopener">' + esc(D.q[1]) + '</a>' : esc(D.q[1])) + '</cite>' : '') + '</blockquote>' : '';
    o += bagian('salam', '', '<p class="salam">' + esc(s.a) + '</p><p>' + br(U.pembuka(J, D)) + '</p>' + (dari.length && !jenis.dua && !jenis.satu ? '<p class="dari">' + dari.map(esc).join('<br>') + '</p>' : ''));
    if (jenis.dua) o += bagian('dua', '', orang(D.a) + '<p class="dan" aria-hidden="true">&amp;</p>' + orang(D.b));
    else if (jenis.satu && D.a) { var l = D.a[5] ? U.tglTeks(String(D.a[5]).slice(0, 8)) : '', lj = J === 'aqiqah' && D.a[5] ? String(D.a[5]).slice(8) : ''; var p = D.a.slice(); p[5] = ''; o += bagian('satu', '', orang(p) + (l ? '<p class="lahir">Lahir ' + l + (U.jam(lj) ? ', pukul ' + U.jam(lj) + ' ' + U.ZONA[D.z || 0] : '') + '</p>' : '')); }
    o += kutip ? bagian('kutip', '', kutip) : '';
    o += bagian('acara', (D.e || []).length > 1 ? 'Waktu dan tempat' : '', (D.e || []).map(function (e, i) { return acara(D, e, i); }).join('') + (D.d ? '<p class="catatan">' + br(Array.isArray(D.d) ? D.d.join('\n') : D.d) + '</p>' : ''));
    if (D.l && D.l[1] && U.aman(D.l[1], 'siaran')) o += bagian('siaran', 'Siaran langsung', '<p>Belum bisa datang? Saksikan acaranya dari mana saja.</p><p class="tombol2"><a class="tb" href="' + esc(U.aman(D.l[1], 'siaran')) + '" target="_blank" rel="noopener nofollow">' + ik('main') + 'Tonton di ' + esc(D.l[0] || 'siaran') + '</a></p>');
    o += bagian('cerita', 'Cerita kami', (D.c || []).length ? '<ol class="cerita">' + D.c.map(function (c) { return '<li>' + (c[0] ? '<span>' + esc(c[0]) + '</span>' : '') + (c[1] ? '<h3>' + esc(c[1]) + '</h3>' : '') + (c[2] ? '<p>' + br(c[2]) + '</p>' : '') + '</li>'; }).join('') + '</ol>' : '');
    var g = (D.f || []).map(function (x, i) { var f = foto(x, 'Foto ' + (i + 1)); return f ? '<li>' + f + '</li>' : ''; }).join(''); o += bagian('galeri', 'Foto kami', g ? '<ul class="galeri n' + Math.min(6, (D.f || []).length) + '">' + g + '</ul>' : '');
    if (D.w && U.wa(D.w)) o += bagian('hadir', 'Konfirmasi kehadiran', '<p>' + (D.r && U.tgl(D.r) ? 'Mohon kabari kami paling lambat ' + U.tglTeks(D.r, true) + '.' : 'Mohon kabari kami supaya tempat dan hidangannya cukup.') + '</p><form class="hadir" novalidate><label>Nama<input name="n" maxlength="80" autocomplete="name" value="' + esc(S.contoh ? '' : S.tamu) + '"></label><fieldset><legend>Bisa datang?</legend><label><input type="radio" name="h" value="1" checked><span>Bisa</span></label><label><input type="radio" name="h" value="2"><span>Belum pasti</span></label><label><input type="radio" name="h" value="0"><span>Tidak bisa</span></label></fieldset><div class="jumlah" data-jumlah><span id="lj">Berapa orang?</span><button type="button" aria-label="Kurangi">−</button><output aria-labelledby="lj">1</output><button type="button" aria-label="Tambah">+</button></div><label>Ucapan dan doa<textarea name="u" rows="3" maxlength="600"></textarea></label><button class="tb utama" type="submit">' + ik('wa') + 'Kirim lewat WhatsApp</button></form>');
    var kado = (D.h || []).filter(function (h) { return h && (h[1] || h[0]); }).map(function (h) { return '<li><b>' + esc(h[0]) + '</b><span class="norek">' + esc(h[1]) + '</span>' + (h[2] ? '<span>a.n. ' + esc(h[2]) + '</span>' : '') + (h[1] ? '<button class="tb" type="button" data-salin="' + esc(String(h[1]).replace(/[\s.-]/g, '')) + '">' + ik('salin') + 'Salin nomor</button>' : '') + '</li>'; }).join('');
    o += bagian('kado', 'Tanda kasih', kado || D.k ? '<p>Doa dan kehadiranmu sudah lebih dari cukup. Bila ingin mengirim hadiah, silakan lewat sini.</p>' + (kado ? '<ul class="rek">' + kado + '</ul>' : '') + (D.k ? '<div class="alamat"><b>Alamat kirim kado</b><p>' + br(D.k) + '</p><button class="tb" type="button" data-salin="' + esc(D.k) + '">' + ik('salin') + 'Salin alamat</button></div>' : '') : '');
    var orangtua = jenis.dua ? '<p class="keluarga">Kami yang berbahagia</p><p class="ttd">' + esc(n[0]) + ' &amp; ' + esc(n[1]) + '</p>' + (D.a && (D.a[2] || D.a[3]) || D.b && (D.b[2] || D.b[3]) ? '<div class="dua-keluarga">' + [D.a, D.b].map(function (p) { return p && (p[2] || p[3]) ? '<p>' + [p[2], p[3]].filter(Boolean).map(esc).join('<br>') + '</p>' : ''; }).join('') + '</div>' : '') : jenis.satu ? '<p class="keluarga">Kami yang berbahagia</p><p class="ttd">' + (D.a ? [D.a[2], D.a[3]].filter(Boolean).map(esc).join(' dan ') || esc(n[0]) : '') + '</p>' : dari.length ? '<p class="ttd">' + dari.map(esc).join('<br>') + '</p>' : '';
    o += bagian('tutup', '', '<p>' + br(U.penutup(J, D)) + '</p><p class="salam">' + esc(s.z) + '</p>' + orangtua + ((D.i || []).length ? '<div class="turut"><b>Turut mengundang</b><ul>' + D.i.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>' : ''));
    o += '<footer class="kaki"><p>Undangan ini dibuat pengirimnya di <a href="/undangan/">urusanku.id</a>. Isinya ada di dalam tautan, tidak disimpan di server kami.</p><p><a class="buatku" href="/undangan/">Buat undangan seperti ini, gratis</a></p></footer>';
    return o;
  }

  function sampul(D) {
    var r = ''; for (var i = 1; i <= 8; i++) r += '<i class="o o' + i + '"></i>';
    return '<div class="sampul-isi"><p class="s-jenis">' + esc(jenis.j) + (J === 'ultah' && D.u ? ' ke-' + esc(D.u) : '') + '</p>' + nama(D, 'p') + '<p class="s-tgl">' + kapan(D) + '</p><div class="s-tamu"><p>Kepada ' + (J === 'ultah' && (+D.u || 99) <= 12 ? 'teman kami' : 'Yth.') + '</p><p class="s-kpd' + (S.tamu.length > 34 ? ' panjang' : '') + '">' + esc(S.tamu || (J === 'ultah' && (+D.u || 99) <= 12 ? 'Kamu' : U.ANDA)) + '</p></div><button class="buka" type="button">Buka undangan</button></div>' + r;
  }

  function gambar(terbuka) {
    var D = S.D; if (D.v) B.setAttribute('data-huruf', D.v); else B.removeAttribute('data-huruf');
    akar.innerHTML = '<div class="sampul" role="dialog" aria-label="Sampul undangan">' + sampul(D) + '</div><main class="isi">' + isiHalaman(D) + '</main><button class="musik" type="button" hidden></button>' + (S.contoh && !pratinjau ? '<p class="contoh">Contoh tampilan. <a href="/undangan/buat/#' + J + '-' + T + '">Pakai tema ini</a></p>' : '');
    q('.buka').addEventListener('click', function () { bukaSampul(false); });
    pasang(D); if (terbuka) { q('.sampul').classList.add('selesai'); B.classList.add('terbuka'); }
    hitungMundur(D);
  }

  function bukaSampul(langsung) {
    var sp = q('.sampul'); if (B.classList.contains('terbuka')) return;
    B.classList.add('membuka'); w.scrollTo(0, 0); mulaiMusik(); butir();
    setTimeout(function () { B.classList.add('terbuka'); }, 60);
    setTimeout(function () { sp.classList.add('selesai'); B.classList.remove('membuka'); var h = q('.hero h1'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }, langsung ? 0 : +getComputedStyle(B).getPropertyValue('--lama') || 2200);
    if (pratinjau && w.parent !== w) w.parent.postMessage({ und: 'terbuka' }, location.origin);
  }

  // ---------- interaksi ----------
  function roti(t) { var x = q('.roti') || B.appendChild(d.createElement('p')); x.className = 'roti'; x.setAttribute('role', 'status'); x.textContent = t; x.classList.add('ada'); clearTimeout(roti.t); roti.t = setTimeout(function () { x.classList.remove('ada'); }, 2200); }
  function salin(t) { var beres = function () { roti('Sudah disalin'); }; if (navigator.clipboard) navigator.clipboard.writeText(t).then(beres, cara2); else cara2(); function cara2() { var a = d.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; B.appendChild(a); a.select(); try { d.execCommand('copy'); beres(); } catch (e) { roti('Tekan lama nomornya untuk menyalin'); } a.remove(); } }
  function pasang(D) {
    qa('[data-salin]').forEach(function (b) { b.addEventListener('click', function () { salin(b.getAttribute('data-salin')); }); });
    var f = q('form.hadir'); if (!f) return; var out = q('output', f), jm = 1, kotak = q('[data-jumlah]', f), bt = qa('button', kotak);
    bt[0].addEventListener('click', function () { jm = Math.max(1, jm - 1); out.textContent = jm; }); bt[1].addEventListener('click', function () { jm = Math.min(20, jm + 1); out.textContent = jm; });
    f.addEventListener('change', function () { kotak.hidden = f.h.value === '0'; });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault(); var n = f.n.value.trim(); if (!n) { roti('Tulis namamu dulu'); f.n.focus(); return; }
      var h = f.h.value, nm = U.namaBesar(J, D).join(' & '), is = (D.s || jenis.salam) === 'is', t = (is ? "Assalamu'alaikum" : 'Halo') + ', saya ' + n + '.\n\nKonfirmasi untuk ' + (jenis.dua || jenis.satu ? jenis.n.toLowerCase() + ' ' + nm : nm) + ': ' + (h === '1' ? '*bisa hadir*' + (jm > 1 ? ', ' + jm + ' orang' : '') : h === '2' ? '*belum pasti*' + (jm > 1 ? ', kemungkinan ' + jm + ' orang' : '') : '*belum bisa hadir*') + '.' + (f.u.value.trim() ? '\n\n' + f.u.value.trim() : '');
      if (S.contoh || pratinjau) { roti('Ini contoh. Di undangan asli, pesannya masuk ke WhatsApp pengundang.'); return; }
      w.open('https://wa.me/' + U.wa(D.w) + '?text=' + encodeURIComponent(t), '_blank', 'noopener');
    });
  }
  function hitungMundur(D) {
    clearInterval(jamHitung); var k = q('[data-hitung]'), e = (D.e || [])[0]; if (!k || !e) return; var a = U.saat(e, D.z), ak = Math.max.apply(null, D.e.map(function (x) { return x[3] || !x[2] ? U.saat(x, D.z, true) : U.saat(x, D.z) + 108e5; }));
    if (!a) return; k.hidden = false;
    function j() { var s = Math.floor((a - Date.now()) / 1000); if (s <= 0) { k.innerHTML = '<p>' + (Date.now() < ak ? 'Acaranya sedang berlangsung' : 'Acaranya sudah selesai. Terima kasih atas doa dan kehadirannya.') + '</p>'; clearInterval(jamHitung); return; } var v = [[Math.floor(s / 86400), 'hari'], [Math.floor(s / 3600) % 24, 'jam'], [Math.floor(s / 60) % 60, 'menit'], [s % 60, 'detik']]; if (!k.firstElementChild || k.children.length !== 4) k.innerHTML = v.map(function (x) { return '<div><b></b><span>' + x[1] + '</span></div>'; }).join(''); v.forEach(function (x, i) { var b = k.children[i].firstChild, t = i ? ('0' + x[0]).slice(-2) : String(x[0]); if (b.textContent !== t) b.textContent = t; }); }
    j(); jamHitung = setInterval(j, 1000);
  }

  // ---------- musik dan butiran, dimuat hanya bila dipakai ----------
  function muat(src, cb) { var s = d.createElement('script'); s.src = src; s.onload = cb; d.head.appendChild(s); }
  function mulaiMusik() {
    if (S.D.m === '0') return; var id = S.D.m || B.getAttribute('data-musik') || 'kanon', b = q('.musik');
    function siap() { musik = w.UndMusik(id); musik.mulai(); b.hidden = false; rupa(); b.onclick = function () { if (musik.nyala()) musik.henti(); else musik.mulai(); rupa(); }; }
    function rupa() { var y = musik.nyala(); b.innerHTML = ik(y ? 'nada' : 'diam'); b.setAttribute('aria-label', y ? 'Matikan musik' : 'Nyalakan musik'); }
    if (musik) { musik.henti(); musik = null; } if (w.UndMusik) siap(); else muat('/undangan/aset/musik.js?v=' + B.getAttribute('data-v'), siap);
  }
  d.addEventListener('visibilitychange', function () { if (!musik) return; if (d.hidden) { if (musik.nyala()) { musik.henti(); musik.tunda = true; } } else if (musik.tunda) { musik.tunda = false; musik.mulai(); } });
  function butir() {
    var jn = getComputedStyle(B).getPropertyValue('--tabur').trim(); if (!jn || w.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = d.createElement('canvas'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, P = [], t0 = performance.now(), mt = jn.split(' ')[0], wr = jn.split(' ').slice(1), n = mt === 'konfeti' ? 90 : 34;
    c.className = 'butir'; B.appendChild(c);
    for (var i = 0; i < n; i++) P.push(mt === 'konfeti' ? { x: W / 2, y: H * 0.62, vx: (Math.random() - 0.5) * W * 0.024, vy: -H * (0.012 + Math.random() * 0.016), r: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.3, s: 5 + Math.random() * 6, w: wr[i % wr.length], g: H * 0.00033 } : { x: Math.random() * W, y: -20 - Math.random() * H * 0.9, vx: (Math.random() - 0.5) * 0.5, vy: H * (0.0013 + Math.random() * 0.0016), r: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.05, s: 6 + Math.random() * 7, w: wr[i % wr.length], g: 0, f: Math.random() * 6 });
    (function putar(t) {
      var k = t - t0; x.clearRect(0, 0, W, H); if (k > 9000 || !c.parentNode) { c.remove(); return; } x.globalAlpha = k > 7400 ? (9000 - k) / 1600 : 1;
      P.forEach(function (p) { p.vy += p.g; p.x += p.vx + (p.f != null ? Math.sin(k / 700 + p.f) * 0.6 : 0); p.y += p.vy; if (mt === 'konfeti') p.vx *= 0.985; p.r += p.vr; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.w; if (mt === 'konfeti') { x.scale(1, Math.cos(k / 160 + p.r)); x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.66); } else if (mt === 'bintang') { x.beginPath(); for (var a = 0; a < 8; a++) { var R = a % 2 ? p.s * 0.22 : p.s * 0.62; x.lineTo(Math.cos(a * Math.PI / 4) * R, Math.sin(a * Math.PI / 4) * R); } x.fill(); } else { x.beginPath(); x.moveTo(0, -p.s); x.bezierCurveTo(p.s * 0.9, -p.s * 0.5, p.s * 0.6, p.s * 0.7, 0, p.s); x.bezierCurveTo(-p.s * 0.6, p.s * 0.7, -p.s * 0.9, -p.s * 0.5, 0, -p.s); x.fill(); } x.restore(); });
      requestAnimationFrame(putar);
    })(t0);
  }

  // ---------- mulai ----------
  function rusak() { akar.innerHTML = '<main class="rusak"><h1>Tautan undangannya terpotong</h1><p>Sebagian tautan hilang saat disalin atau diteruskan, jadi isinya tidak bisa dibaca. Minta pengirimnya mengirim ulang tautan yang lengkap.</p><p><a href="/undangan/">Buka urusanku.id/undangan</a></p></main>'; B.classList.add('terbuka'); }
  function baca() {
    var r = U.urai(location.hash);
    if (r.kosong) { S.D = JSON.parse(JSON.stringify(U.CONTOH[J])); S.D.z = 0; S.tamu = J === 'ultah' ? 'Naufal' : 'Bapak Budi dan keluarga'; S.contoh = true; }
    else if (!r.D) return rusak(); else { S.D = r.D; S.tamu = r.tamu; S.contoh = false; }
    B.classList.remove('terbuka', 'membuka'); gambar(false);
  }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  baca(); w.addEventListener('hashchange', baca);
  if (pratinjau) {
    w.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || !e.data.D) return; var y = w.scrollY, buka = B.classList.contains('terbuka');
      S.D = e.data.D; S.tamu = e.data.tamu || ''; S.contoh = !!e.data.contoh; if (e.data.sampul) { B.classList.remove('terbuka', 'membuka'); buka = false; if (musik) { musik.henti(); musik = null; } } else if (e.data.buka) buka = true;
      gambar(buka); if (buka) { var el = e.data.ke && q('.b-' + e.data.ke); var atas = el && el.getBoundingClientRect().top + w.scrollY, tinggi = el && el.offsetHeight; d.documentElement.style.scrollBehavior = 'auto'; w.scrollTo(0, el ? Math.max(0, tinggi > innerHeight * 0.8 ? atas - 30 : atas - (innerHeight - tinggi) / 2) : y); }
    });
    w.parent.postMessage({ und: 'siap' }, location.origin);
  }
  // hitungan kunjungan tanpa cookie: hanya jenis dan tema, tanpa isi undangan
  try { if (location.hostname === 'urusanku.id' && !pratinjau && w.self === w.top && localStorage.getItem('skipgc') !== 't') new Image().src = 'https://rahmat24434.goatcounter.com/count?p=' + encodeURIComponent(location.pathname) + '&t=' + encodeURIComponent(jenis.j + ' (penampil)') + '&rnd=' + Math.random().toString(36).slice(2, 8); } catch (e) { /* abaikan */ }
})();
