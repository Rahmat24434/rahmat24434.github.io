/* Lagu Gratis (urusanku.id/lagu/): pencarian, rak genre, pemutar, dan unduhan.
   Sumbernya Internet Archive (rilis Jamendo dan netlabel berlisensi Creative Commons) dan Wikimedia Commons, langsung dari peramban. */
(() => {
  'use strict';
  const U = window.Cabang, q = U.q, qa = U.qa, aman = U.aman;
  const AR = 'https://archive.org', WC = 'https://commons.wikimedia.org/wiki/File:';
  const IK = {"play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>","pause":"<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/> <rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\"/>","heart":"<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>","download":"<path d=\"M12 15V3\"/> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/> <path d=\"m7 10 5 5 5-5\"/>","ellipsis":"<circle cx=\"12\" cy=\"12\" r=\"1\"/> <circle cx=\"19\" cy=\"12\" r=\"1\"/> <circle cx=\"5\" cy=\"12\" r=\"1\"/>","badge-check":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76\"/> <path d=\"m16 9-5.5 5.5L8 12\"/>","video":"<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\"/> <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\"/>","headphones":"<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\"/>","skip-back":"<path d=\"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z\"/> <path d=\"M3 20V4\"/>","skip-forward":"<path d=\"M21 4v16\"/> <path d=\"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z\"/>","repeat":"<path d=\"m17 2 4 4-4 4\"/> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/> <path d=\"m7 22-4-4 4-4\"/> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>","repeat-1":"<path d=\"m17 2 4 4-4 4\"/> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/> <path d=\"m7 22-4-4 4-4\"/> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/> <path d=\"M11 10h1v4\"/>","moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>","x":"<path d=\"M18 6 6 18\"/> <path d=\"m6 6 12 12\"/>","check":"<path d=\"M20 6 9 17l-5-5\"/>","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","share-2":"<circle cx=\"18\" cy=\"5\" r=\"3\"/> <circle cx=\"6\" cy=\"12\" r=\"3\"/> <circle cx=\"18\" cy=\"19\" r=\"3\"/> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>","external-link":"<path d=\"M15 3h6v6\"/> <path d=\"M10 14 21 3\"/> <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>"};
  const ik = n => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true">${IK[n] || ''}</svg>`;
  let K = {}, giliran = 0;                 // isi halaman yang sedang terbuka, penanda supaya hasil lama tidak menimpa yang baru
  const LAGU = {}, RILIS = {};             // semua lagu dan rilis yang pernah tampil
  const DASAR = 'collection:(jamendo-albums OR netlabels) AND licenseurl:*creativecommons*', RAPI = 'collection:jamendo-albums AND licenseurl:*creativecommons*'; // rak genre hanya dari Jamendo karena tandanya lebih rapi
  const SARING = {
    '': '', konten: 'licenseurl:(*licenses\\/by\\/* OR *licenses\\/by-sa\\/* OR *licenses\\/by-nc\\/* OR *licenses\\/by-nc-sa\\/* OR *publicdomain*)',
    jualan: 'licenseurl:(*licenses\\/by\\/* OR *licenses\\/by-sa\\/* OR *publicdomain*)'
  };
  const LIS = { cc0: ['CC0', 3], pd: ['Domain publik', 3], by: ['CC BY', 3], 'by-sa': ['CC BY-SA', 3], 'by-nd': ['CC BY-ND', 1], 'by-nc': ['CC BY-NC', 2], 'by-nc-sa': ['CC BY-NC-SA', 2], 'by-nc-nd': ['CC BY-NC-ND', 1], raya: ['Domain publik', 2] };
  const IZIN = { 3: ['Boleh untuk konten dan jualan', 'badge-check', 'Konten dan jualan'], 2: ['Boleh untuk konten tanpa jualan', 'video', 'Konten nonjualan'], 1: ['Untuk didengar dan dibagikan', 'headphones', 'Untuk didengar'] };
  const LARANG = /\b(porn\w*|sex\w*|f+u+c+k\w*|cunt\w*|bitch\w*|shit\w*|slut\w*|whore\w*|nsfw|hentai|rape\w*|nazi\w*|hitler|suicid\w*|penis|vagina\w*|titit|memek|kontol|ngentot|bangsat|bajingan|wank\w*|cock|cocks|horny|erotic\w*|nude\w*|poontang|loli|gagging|blowjob\w*|orgasm\w*)\b/i;
  const zona = l => (LIS[l] || ['', 1])[1];
  const lencana = l => `<span class="zn z${zona(l)}">${ik(IZIN[zona(l)][1])}<span class="pj">${IZIN[zona(l)][0]}</span><span class="pd">${IZIN[zona(l)][2]}</span></span>`;
  const satu = v => Array.isArray(v) ? v[0] : v;
  const menit = d => { d = Math.round(d || 0); const j = Math.floor(d / 3600), m = Math.floor(d % 3600 / 60), s = String(d % 60).padStart(2, '0'); return (j ? j + ':' + String(m).padStart(2, '0') : m) + ':' + s; };
  const ribu = n => String(n).replace(/\B(?=(\d{3})+$)/g, '.');
  const detik = x => Math.round(String(x || 0).split(':').map(Number).reduce((a, b) => a * 60 + b, 0)) || 0;
  const alamat = s => s.split('/').map(encodeURIComponent).join('/');
  const urut = (a, b) => a.localeCompare(b, 'id', { numeric: true });

  // ---------- mengambil data ----------
  const gudang = { ambil(k) { try { return JSON.parse(sessionStorage.getItem('lagu:' + k)); } catch (e) { return null; } }, taruh(k, v) { try { sessionStorage.setItem('lagu:' + k, JSON.stringify(v)); } catch (e) { try { sessionStorage.clear(); } catch (e2) { /* abaikan */ } } } };
  async function json(u, batas) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), batas || 25000);
    try { const r = await fetch(u, { signal: c.signal }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); } finally { clearTimeout(t); }
  }
  const kodeLisensi = u => { u = String(satu(u) || ''); const m = /licenses\/(by(?:-nc)?(?:-nd|-sa)?)\//.exec(u); return m ? m[1] : /publicdomain\/zero/.test(u) ? 'cc0' : /publicdomain/.test(u) ? 'pd' : ''; };
  function rapikan(judul, artis) { // "[YESNO 042] FRAU - Starlit Carousel" jadi artis dan judul terpisah
    let j = String(judul || '').replace(/^\s*[[(][^\])]{2,16}[\])]\s*/, '').trim(), a = String(artis || '').trim();
    if (a && j.toLowerCase().startsWith(a.toLowerCase() + ' - ')) j = j.slice(a.length + 3).trim();
    else { const m = /^(.{2,60}?)\s+[-–]\s+(.{2,})$/.exec(j); if (m) { a = m[1].trim(); j = m[2].trim(); } }
    return [j || 'Tanpa judul', a || 'Musisi tidak disebut'];
  }
  function dariCari(d) {
    const l = kodeLisensi(d.licenseurl); if (!l) return null;
    if (LARANG.test([d.title, satu(d.creator), [].concat(d.subject || []).join(' ')].join(' '))) return null;
    const [j, a] = rapikan(d.title, satu(d.creator));
    return RILIS[d.identifier] || (RILIS[d.identifier] = { id: d.identifier, j, a, t: d.year || '', l, lagu: null });
  }
  async function cari(kueri, hal, urutan, n) {
    const k = [kueri, hal, urutan].join('|'), simpan = urutan === 'random' ? null : gudang.ambil(k);
    let d = simpan;
    if (!d) {
      const r = await json(AR + '/advancedsearch.php?q=' + encodeURIComponent(kueri) + ['identifier', 'title', 'creator', 'licenseurl', 'year', 'subject'].map(f => '&fl[]=' + f).join('') + '&rows=' + n + '&page=' + hal + '&output=json' + (urutan ? '&sort[]=' + encodeURIComponent(urutan) : ''));
      if (!r.response) throw new Error('kosong');
      d = { n: r.response.numFound, d: r.response.docs }; if (urutan !== 'random') gudang.taruh(k, d);
    }
    return { jumlah: d.n, mentah: d.d.length, rilis: d.d.map(dariCari).filter(Boolean) };
  }
  function namaLagu(f, no, artis) {
    let t = String(f.title || f.name.split('/').pop().replace(/\.mp3$/i, '')).replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
    const m = /^(\d{1,3})(?:\s*[-.)]+\s*|\s+)(?=\S)/.exec(t);
    if (m && (m[1][0] === '0' || +m[1] === no + 1) && t.length > m[0].length + 1) t = t.slice(m[0].length);
    if (artis && t.toLowerCase().startsWith(artis.toLowerCase())) { const s = t.slice(artis.length).replace(/^\s*[-–:]\s*/, ''); if (s && s.length < t.length - artis.length) t = s; }
    return t || 'Lagu ' + (no + 1);
  }
  async function rincian(id) {
    const r = RILIS[id] || (RILIS[id] = { id, j: '', a: '', t: '', l: '', lagu: null });
    if (r.lagu) return r;
    let s = gudang.ambil('r:' + id);
    if (!s) {
      const m = await json(AR + '/metadata/' + encodeURIComponent(id)); if (!m.files) throw new Error('kosong');
      let f = m.files.filter(x => /mp3/i.test(x.format || '') && /\.mp3$/i.test(x.name) && String(x.private) !== 'true');
      if (f.some(x => x.source === 'original')) f = f.filter(x => x.source === 'original');
      f.sort((a, b) => urut(a.name, b.name));
      const ada = []; f = f.filter(x => { const b = x.name.replace(/_(64kb|vbr|128kb)\.mp3$/i, '').replace(/\.mp3$/i, ''), jd = String(x.title || b).toLowerCase(), d = detik(x.length); if (ada.some(y => y[0] === b || (y[1] === jd && Math.abs(y[2] - d) < 9))) return false; ada.push([b, jd, d]); return true; });
      const g = m.metadata || {}, [j, a] = rapikan(satu(g.title), satu(g.creator));
      s = { j, a, t: String(satu(g.year) || satu(g.date) || '').slice(0, 4), l: kodeLisensi(g.licenseurl), f: f.map((x, i) => [x.name, namaLagu(x, i, a), detik(x.length), +x.size || 0, satu(x.creator || x.artist || '')]) };
      gudang.taruh('r:' + id, s);
    }
    if (!r.j) { r.j = s.j; r.a = s.a; } r.l = r.l || s.l; r.t = r.t || s.t;
    r.lagu = s.f.filter(x => !LARANG.test(x[1])).map(x => ({ i: id + '/' + x[0], j: x[1], a: r.a, d: x[2], b: x[3], l: r.l, u: AR + '/download/' + id + '/' + alamat(x[0]), s: AR + '/details/' + id, c: AR + '/services/img/' + id, al: r.j }));
    return r;
  }
  const dariCommons = x => ({ i: 'wc/' + x[0], j: x[1], a: x[2], d: x[3], l: x[4], u: x[5], s: WC + encodeURIComponent(x[0].replace(/ /g, '_')), c: '', b: 0 });

  // ---------- simpanan ----------
  let SIMPAN = U.muat('lagu-simpan', []); if (!Array.isArray(SIMPAN)) SIMPAN = [];
  const tersimpan = i => SIMPAN.some(x => x.i === i);
  function gantiSimpan(t) {
    if (tersimpan(t.i)) { SIMPAN = SIMPAN.filter(x => x.i !== t.i); U.roti('Dihapus dari simpanan'); } else { SIMPAN.unshift(t); SIMPAN = SIMPAN.slice(0, 500); U.roti('Disimpan. Buka lewat menu Simpanan.'); }
    if (!U.simpan('lagu-simpan', SIMPAN)) U.roti('Penyimpanan peramban penuh, lagu belum tersimpan.');
    tandai();
  }

  // ---------- tampilan daftar ----------
  function baris(t, gambar) {
    LAGU[t.i] = t;
    return `<li class="bl" data-i="${aman(t.i)}"><button type="button" class="pt" data-a="putar" aria-label="Putar ${aman(t.j)}">${ik('play')}</button>${gambar ? `<img src="${aman(t.c)}" alt="" width="52" height="52" loading="lazy" decoding="async">` : ''}<span class="jd"><b>${aman(t.j)}</b><i>${aman(t.a)}</i>${gambar ? lencana(t.l) : ''}</span><span class="wk">${t.d ? menit(t.d) : ''}</span><span class="tmb"><button type="button" class="ib hati" data-a="simpan" aria-pressed="${tersimpan(t.i)}" aria-label="Simpan ${aman(t.j)}">${ik('heart')}</button><button type="button" class="un" data-a="unduh" aria-label="Unduh ${aman(t.j)}">${ik('download')}<span>Unduh</span></button><button type="button" class="ib" data-a="info" aria-label="Lisensi dan bagikan ${aman(t.j)}">${ik('ellipsis')}</button></span></li>`;
  }
  const BANYAK = 5;
  function isiRilis(r, semua) {
    if (r.lagu.length === 1) return `<ol class="dl">${baris(r.lagu[0], true)}</ol>`;
    const L = semua ? r.lagu : r.lagu.slice(0, BANYAK), sisa = r.lagu.length - L.length;
    return `<header><img src="${AR}/services/img/${aman(r.id)}" alt="" width="76" height="76" loading="lazy" decoding="async"><div><h3>${aman(r.j)}</h3><p>${aman(r.a)}${r.t ? ', ' + aman(r.t) : ''}</p>${lencana(r.l)}</div><div class="baris"><button type="button" class="tb kecil" data-a="putar-rilis">${ik('play')}Putar</button><button type="button" class="tb kecil" data-a="unduh-rilis">${ik('download')}<span>Unduh ${r.lagu.length} lagu</span></button></div></header><ol class="dl">${L.map(t => baris(t)).join('')}</ol>${sisa > 0 ? `<button type="button" class="lg-lagi" data-a="buka-rilis">Tampilkan ${sisa} lagu lain</button>` : ''}`;
  }
  const kotak = r => r.lagu ? `<section class="rl${r.lagu.length === 1 ? ' satu' : ''}" data-r="${aman(r.id)}">${isiRilis(r)}</section>`
    : `<section class="rl tunggu" data-r="${aman(r.id)}"><header><span class="sm"></span><div><h3>${aman(r.j)}</h3><p>${aman(r.a)}</p></div></header></section>`;
  let jalan = 0; const antreMuat = [];
  function muatRilis(el) {
    if (el._janji) return el._janji;
    return (el._janji = new Promise(ok => { antreMuat.push([el, ok]); lanjutMuat(); }));
  }
  async function lanjutMuat() {
    if (jalan >= 4 || !antreMuat.length) return;
    const [el, ok] = antreMuat.shift(); jalan++;
    try {
      const r = await rincian(el.getAttribute('data-r'));
      if (!r.lagu.length) el.remove();
      else { el.classList.remove('tunggu'); if (r.lagu.length === 1) el.classList.add('satu'); el.innerHTML = isiRilis(r, el.hasAttribute('data-semua')); tandai(); }
    } catch (e) { const p = q('p', el); if (p) p.textContent = 'Daftar lagunya belum bisa dimuat. Coba muat ulang halaman.'; }
    jalan--; ok(); lanjutMuat();
  }
  const pengintip = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { pengintip.unobserve(e.target); muatRilis(e.target); } }), { rootMargin: '500px 0px' }) : null;
  const intip = w => qa('.rl.tunggu', w).forEach(el => { if (pengintip) pengintip.observe(el); else muatRilis(el); });

  // ---------- daftar dari Arsip (rak genre dan pencarian) ----------
  function pasangDaftar(o) { // o: {wadah, jumlah, lagi, kueri:[...], urut, saring}
    const w = o.wadah, no = ++giliran; let hal = 0, ke = 0, tampil = 0, sibuk = false;
    w.innerHTML = '<p class="muat">Mengambil daftar lagu</p>'; if (o.lagi) o.lagi.hidden = true; if (o.jumlah) o.jumlah.textContent = '';
    const susun = () => [o.dasar || DASAR, o.saring && SARING[o.saring], '(' + o.kueri[ke] + ')'].filter(Boolean).join(' AND ');
    async function lanjut() {
      if (sibuk) return; sibuk = true; hal++; if (o.lagi) { o.lagi.disabled = true; o.lagi.textContent = 'Memuat'; }
      try {
        let h = await cari(susun(), hal, o.urut, 20);
        while (hal === 1 && h.jumlah < 3 && ke < o.kueri.length - 1) { ke++; h = await cari(susun(), 1, o.urut, 20); }
        if (no !== giliran) return;
        if (hal === 1) w.innerHTML = '';
        const baru = h.rilis.filter(r => !q(`[data-r="${CSS.escape(r.id)}"]`, w)); tampil += baru.length;
        w.insertAdjacentHTML('beforeend', baru.map(kotak).join('')); intip(w); tandai();
        if (o.jumlah) o.jumlah.textContent = h.jumlah ? ribu(h.jumlah) + ' rilis' : '';
        if (o.lagi) { o.lagi.hidden = !(h.mentah === 20 && hal < 40); }
        if (!tampil && hal === 1 && o.kosong) o.kosong(w);
      } catch (e) {
        if (no !== giliran) return;
        if (hal === 1) { w.innerHTML = '<div class="kosong"><p><b>Gudang lagunya belum menjawab.</b></p><p>Internet Archive kadang sibuk beberapa menit. Periksa sambunganmu, lalu coba lagi.</p><p><button type="button" class="tb" data-ulang>Coba lagi</button></p></div>'; q('[data-ulang]', w).onclick = () => { hal = 0; w.innerHTML = '<p class="muat">Mengambil daftar lagu</p>'; lanjut(); }; }
        else { hal--; U.roti('Belum bisa memuat lagi. Coba sebentar lagi.'); if (o.lagi) o.lagi.hidden = false; }
      } finally { sibuk = false; if (o.lagi) { o.lagi.disabled = false; o.lagi.textContent = 'Tampilkan lebih banyak'; } }
    }
    if (o.lagi) o.lagi.onclick = lanjut;
    return lanjut();
  }

  // ---------- pencarian ----------
  const BUANG = new Set('lagu lagunya musik music mp3 download donwload dowload unduh mendownload gratis free yang buat untuk dan di ke dari versi terbaru full album lirik tanpa copyright no non bebas hak cipta royalti backsound backsong latar suara the a an of by song songs dengan ada cari mencari situs'.split(' '));
  const ARTI = { sedih: 'sad', galau: 'sad', haru: 'emotional', ceria: 'happy', senang: 'happy', gembira: 'happy', bahagia: 'happy', semangat: 'energetic', motivasi: 'motivational', santai: 'chillout', tenang: 'peaceful', damai: 'peaceful', relaksasi: 'relaxing', relax: 'relaxing', rileks: 'relaxing', tidur: 'sleep', belajar: 'lofi', romantis: 'romantic', cinta: 'love', horor: 'horror', seram: 'horror', tegang: 'tense', misteri: 'mystery', lucu: 'funny', kocak: 'funny', sinematik: 'cinematic', epik: 'epic', megah: 'epic', film: 'filmscore', gitar: 'guitar', biola: 'violin', seruling: 'flute', suling: 'flute', drum: 'drums', terompet: 'trumpet', saksofon: 'saxophone', harpa: 'harp', akustik: 'acoustic', elektronik: 'electronic', klasik: 'classical', natal: 'christmas', anak: 'children', bayi: 'lullaby', hujan: 'rain', pantai: 'beach', laut: 'ocean', hutan: 'forest', alam: 'nature', kopi: 'coffee', kafe: 'lounge', cafe: 'lounge', pagi: 'morning', malam: 'night', pernikahan: 'wedding', nikah: 'wedding', pengantin: 'wedding', olahraga: 'sport', gym: 'sport', senam: 'dance', pesta: 'party', perjalanan: 'travel', presentasi: 'corporate', iklan: 'advertising', game: 'videogame', permainan: 'videogame', arab: 'arabic', islami: 'islamic', jepang: 'japanese', korea: 'korean', india: 'indian', cina: 'chinese', afrika: 'african', latin: 'latin', dunia: 'world', masak: 'cooking', kucing: 'cat', perang: 'war', petualangan: 'adventure', mimpi: 'dreamy', rindu: 'melancholic', kangen: 'melancholic', instrumen: 'instrumental', dingdong: '8bit', koplo: 'dance', ambyar: 'sad', lofi: 'lofi', reggae: 'reggae', jazz: 'jazz', rock: 'rock', metal: 'metal', pop: 'pop', punk: 'punk', blues: 'blues', piano: 'piano', ambient: 'ambient', edm: 'edm', house: 'house', techno: 'techno', rap: 'rap', trap: 'trap', country: 'country', folk: 'folk', funk: 'funk', soul: 'soul', disco: 'disco', disko: 'disco', instrumental: 'instrumental', ukulele: 'ukulele', chill: 'chillout', christmas: 'christmas', love: 'love', sad: 'sad', happy: 'happy' };
  const kata = s => String(s || '').toLowerCase().replace(/lo-?\s?fi/g, 'lofi').replace(/hip[\s-]?hop/g, 'hiphop').replace(/[^\p{L}\p{N}\s']/gu, ' ').split(/\s+/).filter(x => x && x !== 'and' && x !== 'or' && x !== 'not');
  function kueriDari(teks) {
    const w = kata(teks), inti = w.filter(x => !BUANG.has(x)), pakai = (inti.length ? inti : w).slice(0, 7);
    if (!inti.length) return { kueri: ['mediatype:audio'], urut: 'downloads desc', inti };
    const m = f => pakai.map(x => { const p = ARTI[x] && ARTI[x] !== x ? `(${x} OR ${ARTI[x]})` : x; return f(p); });
    const ketat = m(p => `(title:${p} OR creator:${p} OR subject:${p})`).join(' AND ');
    const bebas = m(p => p).join(' AND '), longgar = pakai.length > 1 ? m(p => `title:${p} OR creator:${p} OR subject:${p}`).join(' OR ') : null;
    return { kueri: [ketat, bebas, longgar].filter(Boolean), urut: pakai.every(x => ARTI[x]) ? 'downloads desc' : '', inti: pakai };
  }
  let LOKAL = null;
  const lokal = () => LOKAL || (LOKAL = json('/lagu/aset/lokal.json?v=' + '32392e8cbb').catch(e => { LOKAL = null; throw e; }));
  function cocokLokal(d, inti) {
    if (!inti.length) return { lagu: [], album: [] };
    const nilai = s => { const h = ' ' + kata(s).join(' '); let n = 0; for (const x of inti) { if (h.includes(' ' + x + ' ') || h.endsWith(' ' + x)) n += 3; else if (h.includes(' ' + x)) n += 2; else if (x.length > 3 && h.replace(/ /g, '').includes(x)) n += 1; else return 0; } return n; };
    const lagu = d.wc.map(x => [nilai([x[1], x[2], x[6], x[7]].join(' ')), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 12).map(x => dariCommons(x[1]));
    const album = d.al.map(x => [nilai([x.j, x.a, x.k, x.lagu.join(' ')].join(' ')), x]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 6).map(x => x[1]);
    return { lagu, album };
  }
  const HALAMAN = [["/lagu/pop/","Pop",["pop"]],["/lagu/akustik/","Akustik",["akustik"]],["/lagu/lofi/","Lo-fi",["belajar","fi","kerja","lo","lofi"]],["/lagu/hip-hop/","Hip-hop",["hip","hiphop","hop"]],["/lagu/edm/","EDM dan elektronik",["edm","elektronik"]],["/lagu/rock/","Rock",["rock"]],["/lagu/metal/","Metal",["metal"]],["/lagu/indie/","Indie",["indie"]],["/lagu/jazz/","Jazz",["jazz"]],["/lagu/blues/","Blues",["blues"]],["/lagu/reggae/","Reggae",["reggae"]],["/lagu/country-folk/","Country dan folk",["country","countryfolk","folk"]],["/lagu/rnb-soul/","R&B dan soul",["rnb","rnbsoul","soul"]],["/lagu/piano/","Piano",["piano"]],["/lagu/gitar/","Gitar",["gitar"]],["/lagu/relaksasi/","Relaksasi dan tidur",["bayi","hujan","meditasi","relaksasi","tidur","yoga"]],["/lagu/dunia/","Musik dunia",["dunia","musik"]],["/lagu/retro/","Retro 80-an",["retro"]],["/lagu/punk/","Punk",["punk"]],["/lagu/anak/","Anak-anak",["anak"]],["/lagu/natal/","Natal",["natal"]],["/lagu/backsound/ceria/","Backsound ceria",["ceria"]],["/lagu/backsound/sedih/","Backsound sedih",["sedih"]],["/lagu/backsound/semangat/","Backsound semangat",["semangat"]],["/lagu/backsound/sinematik/","Backsound sinematik",["sinematik"]],["/lagu/backsound/romantis/","Backsound romantis",["romantis"]],["/lagu/backsound/santai/","Backsound santai",["santai"]],["/lagu/backsound/presentasi/","Backsound presentasi",["presentasi"]],["/lagu/backsound/horor/","Backsound horor dan tegang",["horor","tegang"]],["/lagu/backsound/lucu/","Backsound lucu",["lucu"]],["/lagu/backsound/perjalanan/","Backsound perjalanan",["perjalanan"]],["/lagu/backsound/game/","Backsound game",["game"]],["/lagu/indonesia-raya/","Indonesia Raya",["kebangsaan","raya","stanza","supratman","upacara"]],["/lagu/daerah/","Lagu daerah",["aceh","bali","banjar","daerah","maluku","nusantara","papua","sunda","tradisional"]],["/lagu/gamelan/","Gamelan",["campursari","gamelan","gending","jawa","karawitan","sinden"]],["/lagu/klasik/","Musik klasik",["bach","beethoven","chopin","klasik","mozart","orkestra","pengantin","pernikahan","vivaldi","wedding","wisuda"]],["/lagu/indonesia/","Album musisi Indonesia",["indo","indonesia","lokal"]]];
  const LAYANAN = [['YouTube Music', 'https://music.youtube.com/search?q='], ['Spotify', 'https://open.spotify.com/search/'], ['Apple Music', 'https://music.apple.com/id/search?term='], ['YouTube', 'https://www.youtube.com/results?search_query=']];
  const tautResmi = t => LAYANAN.map(([n, u]) => `<a class="tb kecil" href="${aman(u + encodeURIComponent(t))}" target="_blank" rel="noopener">${n}</a>`).join('');
  async function cariTeks(teks) {
    const w = q('#hasil'), h = q('#hs'), lk = q('#lokal'), rk = q('#rak-cocok'), saring = q('#sr'), no = ++giliran;
    teks = teks.trim(); w.hidden = false; qa('[data-depan]').forEach(x => { x.hidden = true; });
    q('#kata').textContent = teks; q('#resmi-hasil').innerHTML = `<h3>Mencari lagu yang sedang ramai?</h3><p>Lagu yang diputar di radio dan TikTok umumnya tidak dibagikan gratis oleh pemiliknya, jadi tidak ada di sini. Dengarkan “${aman(teks)}” di layanan resminya.</p><div class="baris">${tautResmi(teks)}</div>`;
    const k = kueriDari(teks), hl = HALAMAN.filter(x => x[2].some(y => kata(teks).includes(y))).slice(0, 5);
    rk.innerHTML = hl.length ? '<p>Buka juga raknya:</p><ul class="contoh">' + hl.map(x => `<li><a href="${x[0]}">${aman(x[1])}</a></li>`).join('') + '</ul>' : '';
    lk.innerHTML = '';
    const pasang = () => pasangDaftar({ wadah: h, jumlah: q('#jml'), lagi: q('#lagi'), kueri: k.kueri, urut: k.urut, saring: saring.value, kosong: x => { x.innerHTML = lk.children.length ? '' : '<div class="kosong"><p><b>Belum ada lagu gratis dengan kata itu.</b></p><p>Coba satu kata saja, misalnya suasananya (sedih, ceria, tenang) atau alat musiknya (piano, gitar, biola).</p></div>'; } });
    saring.onchange = pasang; pasang(); U.hitung('lagu cari');
    try {
      const d = await lokal(), c = cocokLokal(d, k.inti); if (no > giliran) return;
      if (q('#kata').textContent !== teks) return;
      c.album.forEach(x => { if (!RILIS[x.id]) RILIS[x.id] = { id: x.id, j: x.j, a: x.a, t: x.t, l: x.l, lagu: null }; });
      lk.innerHTML = (c.lagu.length ? `<section class="rl"><ol class="dl">${c.lagu.map(t => baris(t)).join('')}</ol></section>` : '') + c.album.map(x => kotak(RILIS[x.id])).join('');
      if (lk.children.length) { const ks = q('.kosong', h); if (ks && !ks.querySelector('[data-ulang]')) h.innerHTML = ''; }
      intip(lk); tandai();
    } catch (e) { /* daftar setempat tidak wajib */ }
  }

  // ---------- pemutar ----------
  const au = new Audio(); au.preload = 'none';
  let kini = null, wadahKini = null, antre = [], ulang = U.muat('lagu-ulang', 'mati'), tidur = 0, tidurSampai = 0, gagal = 0, geser = false;
  const pita = p => { const k = 13, b = 29, r1 = Math.sqrt(k * k + (1 - p) * (b * b - k * k)), r2 = Math.sqrt(k * k + p * (b * b - k * k)); qa('[data-pita]').forEach(s => { const c = qa('.gulungan', s), f = +s.getAttribute('data-pita') || 1; if (c[0]) c[0].setAttribute('r', (r1 * f).toFixed(1)); if (c[1]) c[1].setAttribute('r', (r2 * f).toFixed(1)); }); };
  const gigi = (x, y, r) => `<g class="gigi"><circle cx="${x}" cy="${y}" r="${r}" fill="#f4f1f8"/><g stroke="#2b2433" stroke-width="${r / 3.4}" stroke-linecap="round">${[0, 60, 120, 180, 240, 300].map(d => { const a = d * Math.PI / 180; return `<path d="M${(x + Math.cos(a) * r * .55).toFixed(1)} ${(y + Math.sin(a) * r * .55).toFixed(1)}L${(x + Math.cos(a) * r * .95).toFixed(1)} ${(y + Math.sin(a) * r * .95).toFixed(1)}"/>`; }).join('')}</g></g>`;
  const kasetKecil = `<svg class="kst" viewBox="0 0 118 74" aria-hidden="true" data-pita=".62"><rect x="1" y="1" width="116" height="72" rx="8" fill="#443a52"/><rect x="8" y="7" width="102" height="50" rx="4" fill="#fff"/><path d="M8 25h102v7H8z" fill="#ef2b6d"/><path d="M8 32h102v7H8z" fill="#f47a1f"/><path d="M8 39h102v7H8z" fill="#ffc400"/><rect x="21" y="19" width="76" height="32" rx="16" fill="#1a1520"/><clipPath id="jk"><rect x="21" y="19" width="76" height="32" rx="16"/></clipPath><g clip-path="url(#jk)" fill="#6b4431"><circle class="gulungan" cx="38" cy="35" r="18"/><circle class="gulungan" cx="80" cy="35" r="8"/></g>${gigi(38, 35, 6.5)}${gigi(80, 35, 6.5)}<path d="M28 73l4-11h54l4 11z" fill="#2b2433"/></svg>`;
  let pm = null;
  function bangunPemutar() {
    pm = document.createElement('div'); pm.className = 'pm'; pm.setAttribute('role', 'region'); pm.setAttribute('aria-label', 'Pemutar lagu');
    pm.innerHTML = `<div class="lebar">${kasetKecil}<div class="pm-j"><b></b><span></span></div><div class="pm-t"><button type="button" class="ib lwt mundur" data-p="mundur" aria-label="Lagu sebelumnya">${ik('skip-back')}</button><button type="button" class="ib utama" data-p="main" aria-label="Jeda">${ik('pause')}</button><button type="button" class="ib lwt" data-p="maju" aria-label="Lagu berikutnya">${ik('skip-forward')}</button><button type="button" class="ib pm-atur" data-p="atur" aria-label="Pilihan lain">${ik('ellipsis')}</button></div><div class="pm-s"><span data-w1>0:00</span><input type="range" min="0" max="1000" value="0" step="1" aria-label="Posisi lagu"><span data-w2>0:00</span></div><div class="pm-l"><button type="button" class="ib hati" data-p="simpan" aria-pressed="false" aria-label="Simpan lagu ini">${ik('heart')}</button><button type="button" class="ib" data-p="unduh" aria-label="Unduh lagu ini">${ik('download')}</button><button type="button" class="ib" data-p="ulang" aria-pressed="false" aria-label="Ulangi">${ik('repeat')}</button><button type="button" class="ib" data-p="tidur" aria-pressed="false" aria-label="Pengatur waktu tidur">${ik('moon')}</button><button type="button" class="ib" data-p="info" aria-label="Lisensi dan bagikan">${ik('ellipsis')}</button><button type="button" class="ib" data-p="tutup" aria-label="Tutup pemutar">${ik('x')}</button></div></div>`;
    document.body.appendChild(pm); document.body.classList.add('ada-pemutar');
    const g = q('input', pm);
    g.addEventListener('input', () => { geser = true; const d = au.duration || kini.d || 0; q('[data-w1]', pm).textContent = menit(d * g.value / 1000); });
    g.addEventListener('change', () => { const d = au.duration || 0; if (d && isFinite(d)) au.currentTime = d * g.value / 1000; geser = false; });
    pm.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) perintah(b.getAttribute('data-p'), b); });
    ulangTanda();
  }
  function perintah(p, b) {
    if (p === 'main') jeda(); else if (p === 'maju') pindah(1); else if (p === 'mundur') { if (au.currentTime > 4) au.currentTime = 0; else pindah(-1); }
    else if (p === 'simpan') gantiSimpan(kini); else if (p === 'unduh') unduh(kini, b); else if (p === 'info') info(kini); else if (p === 'tidur') aturTidur(); else if (p === 'atur') atur();
    else if (p === 'ulang') { ulang = ulang === 'mati' ? 'semua' : ulang === 'semua' ? 'satu' : 'mati'; U.simpan('lagu-ulang', ulang); ulangTanda(); U.roti({ mati: 'Berhenti setelah daftar habis', semua: 'Mengulang seluruh daftar', satu: 'Mengulang lagu ini' }[ulang]); }
    else if (p === 'tutup') { au.pause(); au.removeAttribute('src'); au.load(); kini = null; pm.remove(); pm = null; document.body.classList.remove('ada-pemutar', 'berputar'); pita(0); tandai(); }
  }
  function ulangTanda() { if (!pm) return; const b = q('[data-p=ulang]', pm); b.innerHTML = ik(ulang === 'satu' ? 'repeat-1' : 'repeat'); b.setAttribute('aria-pressed', ulang !== 'mati'); b.setAttribute('aria-label', { mati: 'Ulangi: mati', semua: 'Ulangi: seluruh daftar', satu: 'Ulangi: lagu ini' }[ulang]); }
  const deret = () => { const w = wadahKini && document.contains(wadahKini) ? wadahKini : null; if (w) { const d = qa('.bl', w).map(x => LAGU[x.getAttribute('data-i')]).filter(Boolean); if (d.some(x => kini && x.i === kini.i)) antre = d; } return antre; };
  function putar(t, li) {
    if (li) { wadahKini = li.closest('[data-daftar]') || li.closest('main'); }
    if (kini && kini.i === t.i && au.src) return jeda();
    kini = t; if (li) deret(); else if (!antre.some(x => x.i === t.i)) antre = [t];
    if (!pm) bangunPemutar();
    q('.pm-j b', pm).textContent = t.j; q('.pm-j span', pm).textContent = t.a; q('[data-w1]', pm).textContent = '0:00'; q('[data-w2]', pm).textContent = menit(t.d); q('input', pm).value = 0; pita(0);
    au.src = t.u; const p = au.play(); if (p && p.catch) p.catch(e => { if (e.name === 'NotAllowedError') U.roti('Ketuk tombol putar sekali lagi.'); });
    tandai(); U.hitung('lagu putar');
    if ('mediaSession' in navigator) { try { navigator.mediaSession.metadata = new MediaMetadata({ title: t.j, artist: t.a, album: t.al || 'Lagu Gratis Urusanku', artwork: t.c ? [{ src: t.c }] : [] }); } catch (e) { /* abaikan */ } }
  }
  const jeda = () => { if (!kini) return; if (au.paused) { const p = au.play(); if (p && p.catch) p.catch(() => {}); } else au.pause(); };
  async function pindah(n, otomatis) {
    if (!kini) return;
    let d = deret(), i = d.findIndex(x => x.i === kini.i) + n;
    if (i >= d.length && wadahKini && document.contains(wadahKini)) { const el = q('.rl.tunggu', wadahKini); if (el) { await muatRilis(el); d = deret(); i = d.findIndex(x => x.i === kini.i) + n; } }
    if (i >= d.length) { if (otomatis && ulang !== 'semua') { tandai(); return; } i = 0; }
    if (i < 0) i = d.length - 1;
    const t = d[i]; if (!t) return; if (t.i === kini.i) { au.currentTime = 0; au.play(); return; }
    putar(t);
  }
  au.addEventListener('timeupdate', () => { if (!pm || !kini) return; const d = isFinite(au.duration) && au.duration || kini.d || 0, p = d ? Math.min(1, au.currentTime / d) : 0; if (!geser) { q('input', pm).value = p * 1000; q('[data-w1]', pm).textContent = menit(au.currentTime); } q('[data-w2]', pm).textContent = menit(d); pita(p); });
  au.addEventListener('ended', () => { if (ulang === 'satu') { au.currentTime = 0; au.play(); } else pindah(1, true); });
  ['play', 'playing', 'pause', 'waiting'].forEach(x => au.addEventListener(x, tandai)); au.addEventListener('playing', () => { gagal = 0; });
  au.addEventListener('error', () => { if (!kini || !au.getAttribute('src')) return; gagal++; U.roti(gagal > 2 ? 'Beberapa lagu tidak bisa diputar. Periksa sambungan internetmu.' : 'Lagu ini tidak bisa diputar, lanjut ke berikutnya.'); if (gagal <= 2 && antre.length > 1) setTimeout(() => pindah(1, true), 900); });
  if ('mediaSession' in navigator) [['play', jeda], ['pause', jeda], ['nexttrack', () => pindah(1)], ['previoustrack', () => perintah('mundur')]].forEach(([a, f]) => { try { navigator.mediaSession.setActionHandler(a, f); } catch (e) { /* abaikan */ } });
  function tandai() { // samakan semua tombol dengan keadaan pemutar
    const jl = !!kini && !au.paused; document.body.classList.toggle('berputar', jl);
    qa('.bl').forEach(li => { const i = li.getAttribute('data-i'), ya = !!kini && kini.i === i, b = q('.pt', li), t = LAGU[i] || {}, m = ya && jl ? 'pause' : 'play'; li.classList.toggle('main', ya); if (b.getAttribute('data-ik') !== m) { b.setAttribute('data-ik', m); b.innerHTML = ik(m); b.setAttribute('aria-label', (m === 'pause' ? 'Jeda ' : 'Putar ') + (t.j || '')); } const h = q('.hati', li); if (h) h.setAttribute('aria-pressed', tersimpan(i)); });
    if (pm && kini) { const b = q('[data-p=main]', pm), m = jl ? 'pause' : 'play'; if (b.getAttribute('data-ik') !== m) { b.setAttribute('data-ik', m); b.innerHTML = ik(m); b.setAttribute('aria-label', jl ? 'Jeda' : 'Putar'); } q('[data-p=simpan]', pm).setAttribute('aria-pressed', tersimpan(kini.i)); }
  }

  // ---------- unduh ----------
  const namaBerkas = s => s.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 110) || 'lagu';
  async function unduh(t, b, diam) {
    const s = b && b.classList.contains('un') ? q('span', b) : null, semula = s && s.textContent; if (b) b.disabled = true; if (s) s.textContent = '0%'; else if (!diam) U.roti('Mengunduh ' + t.j);
    try {
      const r = await fetch(t.u); if (!r.ok) throw new Error(r.status);
      const total = +r.headers.get('content-length') || t.b || 0, rd = r.body && r.body.getReader ? r.body.getReader() : null; let isi;
      if (rd) { const p = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; p.push(value); n += value.length; if (s) s.textContent = total ? Math.min(99, Math.round(n / total * 100)) + '%' : (n / 1e6).toFixed(1) + ' MB'; } isi = new Blob(p, { type: 'audio/mpeg' }); } else isi = new Blob([await r.arrayBuffer()], { type: 'audio/mpeg' });
      if (isi.size < 2000) throw new Error('kosong');
      U.unduh(namaBerkas(t.j + (t.a ? ' - ' + t.a : '')) + '.mp3', isi); U.hitung('lagu unduh'); if (!diam) U.roti('Selesai. Cari di folder Unduhan (Download).'); return true;
    } catch (e) {
      if (diam) return false;
      const a = document.createElement('a'); a.href = t.u; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
      U.roti('Lagunya dibuka di tab baru. Ketuk titik tiga di pemutarnya, lalu pilih Unduh.'); return false;
    } finally { if (b) b.disabled = false; if (s) s.textContent = semula; }
  }
  async function unduhRilis(r, b) {
    const s = q('span', b), semula = s.textContent; b.disabled = true; let ok = 0;
    for (let i = 0; i < r.lagu.length; i++) { s.textContent = `${i + 1} dari ${r.lagu.length}`; if (await unduh(r.lagu[i], null, true)) ok++; await new Promise(z => setTimeout(z, 350)); }
    b.disabled = false; s.textContent = semula; U.roti(ok === r.lagu.length ? ok + ' lagu tersimpan di folder Unduhan.' : ok + ' dari ' + r.lagu.length + ' lagu tersimpan. Kalau peramban bertanya soal beberapa unduhan, pilih Izinkan.');
  }

  // ---------- lisensi, kredit, dan bagikan ----------
  const kredit = t => `“${t.j}” oleh ${t.a}, ${(LIS[t.l] || ['lihat halaman sumber'])[0]}, ${t.s}`;
  let dlg = null;
  function dialog(isi) { if (dlg) dlg.remove(); dlg = document.createElement('dialog'); dlg.innerHTML = `<button type="button" class="ib tutup" aria-label="Tutup">${ik('x')}</button>` + isi; document.body.appendChild(dlg); q('.tutup', dlg).onclick = () => dlg.close(); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); dlg.showModal(); return dlg; }
  function info(t) {
    const z = zona(t.l), ya = v => v ? `<span class="ya">${ik('check')}</span>` : `<span class="tdk">${ik('x')}</span>`, perlu = !['cc0', 'pd', 'raya'].includes(t.l), raya = t.l === 'raya';
    const d = dialog(`<h2>${aman(t.j)}</h2><p class="bantu" style="margin:6px 0 0">${aman(t.a)}${t.al && t.al !== t.j ? ', dari rilis ' + aman(t.al) : ''}. Lisensi: ${aman((LIS[t.l] || ['tidak disebut'])[0])}.</p><ul class="izin"><li>${ya(true)}<span>Didengarkan, diunduh, dan dibagikan</span></li>${raya ? `<li>${ya(true)}<span>Diputar di upacara, kelas, dan video kegiatan</span></li><li>${ya(false)}<span>Dipakai untuk iklan dengan tujuan komersial (Pasal 64 UU 24/2009)</span></li>` : `<li>${ya(z >= 2)}<span>Jadi latar video yang tidak menghasilkan uang</span></li><li>${ya(z === 3)}<span>Jadi latar video bermonetisasi, iklan, atau jualan</span></li><li>${ya(z >= 2)}<span>Dipotong atau dicampur jadi karya baru${/sa$/.test(t.l) ? ', asal hasilnya berlisensi sama' : ''}</span></li>`}</ul>${perlu ? '<p style="margin-bottom:8px">Kalau kamu memakai atau membagikannya, tulis kredit ini di keterangan:</p>' : '<p style="margin-bottom:8px">Kredit tidak wajib, tapi baik untuk ditulis:</p>'}<p class="kredit">${aman(kredit(t))}</p><div class="baris"><button type="button" class="tb isi" data-d="salin">${ik('copy')}Salin kredit</button><button type="button" class="tb" data-d="bagi">${ik('share-2')}Bagikan</button><a class="tb" href="${aman(t.s)}" target="_blank" rel="noopener">${ik('external-link')}Halaman asli</a><button type="button" class="tb" data-d="simpan">${ik('heart')}${tersimpan(t.i) ? 'Hapus dari simpanan' : 'Simpan'}</button></div>`);
    d.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; const a = b.getAttribute('data-d'); if (a === 'salin') U.salin(kredit(t), 'Kredit tersalin'); else if (a === 'simpan') { gantiSimpan(t); d.close(); } else { const u = t.i.startsWith('wc/') ? location.origin + '/lagu/?q=' + encodeURIComponent(t.j) : location.origin + '/lagu/?r=' + encodeURIComponent(t.i.split('/')[0]), s = { title: t.j, text: `Dengarkan “${t.j}” oleh ${t.a}, gratis dan boleh diunduh`, url: u }; if (navigator.share) navigator.share(s).catch(() => {}); else U.salin(s.text + ' ' + u, 'Tautan tersalin'); } });
  }
  function aturTidur() {
    const sisa = tidurSampai ? Math.max(1, Math.round((tidurSampai - Date.now()) / 60000)) : 0;
    const d = dialog(`<h2>Berhenti sendiri</h2><p class="bantu">${sisa ? 'Lagu akan berhenti sekitar ' + sisa + ' menit lagi.' : 'Pilih kapan lagunya berhenti, misalnya saat dipakai pengantar tidur.'}</p><ul class="atur-l">${[15, 30, 45, 60, 90].map(m => `<li><button type="button" class="tb" data-m="${m}">${ik('moon')}${m} menit lagi</button></li>`).join('')}${sisa ? `<li><button type="button" class="tb" data-m="0">${ik('x')}Batalkan</button></li>` : ''}</ul>`);
    d.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; const m = +b.getAttribute('data-m'); clearTimeout(tidur); tidurSampai = 0; if (m) { tidurSampai = Date.now() + m * 60000; tidur = setTimeout(redup, m * 60000); } if (pm) q('[data-p=tidur]', pm).setAttribute('aria-pressed', !!m); U.roti(m ? 'Lagu berhenti ' + m + ' menit lagi' : 'Pengatur waktu dimatikan'); d.close(); });
  }
  function redup() { tidurSampai = 0; const v = au.volume; let n = 20; const t = setInterval(() => { n--; au.volume = Math.max(0, v * n / 20); if (n <= 0) { clearInterval(t); au.pause(); au.volume = v; if (pm) q('[data-p=tidur]', pm).setAttribute('aria-pressed', false); } }, 250); }
  function atur() {
    const d = dialog(`<h2>${aman(kini.j)}</h2><ul class="atur-l">${[['simpan', 'heart', tersimpan(kini.i) ? 'Hapus dari simpanan' : 'Simpan lagu ini'], ['unduh', 'download', 'Unduh MP3'], ['mundur', 'skip-back', 'Lagu sebelumnya'], ['ulang', 'repeat', { mati: 'Ulangi: mati', semua: 'Ulangi: seluruh daftar', satu: 'Ulangi: lagu ini' }[ulang]], ['tidur', 'moon', 'Berhenti sendiri'], ['info', 'badge-check', 'Lisensi, kredit, dan bagikan'], ['tutup', 'x', 'Tutup pemutar']].map(x => `<li><button type="button" class="tb" data-p="${x[0]}">${ik(x[1])}${aman(x[2])}</button></li>`).join('')}</ul>`);
    d.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; d.close(); perintah(b.getAttribute('data-p'), null); });
  }

  // ---------- klik di halaman ----------
  document.addEventListener('click', e => {
    if (e.defaultPrevented) return;
    const a = e.target.closest('[data-a]'), li = e.target.closest('.bl'), rl = e.target.closest('.rl');
    if (a) {
      const p = a.getAttribute('data-a'), t = li && LAGU[li.getAttribute('data-i')], r = rl && RILIS[rl.getAttribute('data-r')];
      if (p === 'putar' && t) putar(t, li); else if (p === 'unduh' && t) unduh(t, a); else if (p === 'simpan' && t) { gantiSimpan(t); if (K.jenis === 'simpanan') simpanan(); } else if (p === 'info' && t) info(t);
      else if (p === 'putar-rilis' && rl) { const x = q('.bl', rl); if (x) { if (!q('.lg-lagi', rl)) putar(LAGU[x.getAttribute('data-i')], x); else { bukaRilis(rl, r); putar(LAGU[q('.bl', rl).getAttribute('data-i')], q('.bl', rl)); } } }
      else if (p === 'unduh-rilis' && r) unduhRilis(r, a); else if (p === 'buka-rilis' && r) bukaRilis(rl, r);
      else if (p === 'putar-semua') { const w = q(a.getAttribute('data-w') || '#hs'); (async () => { let x = q('.bl', w); if (!x) { const t0 = q('.rl.tunggu', w); if (t0) { await muatRilis(t0); x = q('.bl', w); } } if (x) { if (kini && deret().some(z => z.i === kini.i) && w.contains(wadahKini)) jeda(); else putar(LAGU[x.getAttribute('data-i')], x); } else U.roti('Daftarnya masih dimuat, tunggu sebentar.'); })(); }
      else if (p === 'unduh-semua-w') unduhWadah(q(a.getAttribute('data-w')), a);
      return;
    }
    if (li && !e.target.closest('a,button,input') && !String(getSelection())) { const t = LAGU[li.getAttribute('data-i')]; if (t) putar(t, li); return; }
    const l = e.target.closest('a[href]'); if (l && e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !l.target && !l.hasAttribute('download')) { const u = new URL(l.href); if (u.origin === location.origin && /^\/lagu\//.test(u.pathname) && !/\.\w+$/.test(u.pathname)) { if (u.pathname === location.pathname && u.search === location.search && u.hash) return; if (kini) { e.preventDefault(); buka(u.href, true); } } }
  });
  function bukaRilis(rl, r) { rl.setAttribute('data-semua', ''); rl.innerHTML = isiRilis(r, true); tandai(); }
  async function unduhWadah(w, b) { const L = qa('.bl', w).map(x => LAGU[x.getAttribute('data-i')]).filter(Boolean); if (L.length) unduhRilis({ lagu: L }, b); }
  document.addEventListener('keydown', e => { if (e.key !== ' ' || !kini || /^(INPUT|SELECT|TEXTAREA|BUTTON|A)$/.test((document.activeElement || {}).tagName || '')) return; e.preventDefault(); jeda(); });

  // ---------- pindah halaman tanpa mematikan lagu ----------
  async function buka(u, catat) {
    try {
      const r = await fetch(u); if (!r.ok) throw new Error(r.status);
      const d = new DOMParser().parseFromString(await r.text(), 'text/html'), m = q('main', d); if (!m || !q('#konfig', d)) throw new Error('bukan halaman lagu');
      if (catat) history.pushState({ lagu: 1 }, '', u);
      document.title = d.title; q('main').replaceWith(document.adoptNode(m)); q('#konfig').textContent = q('#konfig', d).textContent;
      const n = q('.atas nav', d); if (n) q('.atas nav').replaceWith(document.adoptNode(n));
      const h = new URL(u).hash; if (h && q(h)) q(h).scrollIntoView(); else scrollTo(0, 0); mulai();
    } catch (e) { location.href = u; }
  }
  addEventListener('popstate', () => { if (kini) buka(location.href, false); else location.reload(); });

  // ---------- isi tiap halaman ----------
  function pasangStatis() { // lagu yang sudah tertulis di halaman
    (K.lagu || []).forEach(x => { const t = dariCommons(x); LAGU[t.i] = t; });
    (K.album || []).forEach(x => { if (!RILIS[x.id]) RILIS[x.id] = { id: x.id, j: x.j, a: x.a, t: x.t, l: x.l, lagu: null }; });
  }
  function simpanan() {
    const w = q('#hs'), b = q('#alat-s'); w.innerHTML = SIMPAN.length ? `<section class="rl"><ol class="dl">${SIMPAN.map(t => baris(t)).join('')}</ol></section>` : '<div class="kosong"><p><b>Belum ada lagu yang disimpan.</b></p><p>Ketuk tanda hati di samping lagu, lalu lagunya muncul di sini. Di HP, tandanya ada di menu titik tiga.</p><p><a class="tb" href="/lagu/">Cari lagu</a></p></div>'; b.hidden = !SIMPAN.length; q('#jml').textContent = SIMPAN.length ? SIMPAN.length + ' lagu' : ''; tandai();
    q('#s-kredit').onclick = () => U.salin(SIMPAN.map(kredit).join('\n'), 'Kredit semua lagu tersalin');
  }
  function mulai() {
    K = JSON.parse((q('#konfig') || { textContent: '{}' }).textContent); pasangStatis(); tandai();
    if (kini && au.duration) pita(au.currentTime / au.duration); else pita(0);
    const f = q('#fc');
    if (f) f.addEventListener('submit', e => { e.preventDefault(); const t = q('#q').value.trim(); if (!t) { q('#q').focus(); return; } if (!q('#hasil')) { const u = '/lagu/?q=' + encodeURIComponent(t); if (kini) buka(location.origin + u, true); else location.href = u; return; } history.replaceState(history.state, '', '/lagu/?q=' + encodeURIComponent(t)); cariTeks(t); q('#hasil').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); q('#q').blur(); });
    const rs = q('#resmi-q'); if (rs) { const g = () => { q('#resmi-t').innerHTML = tautResmi(rs.value.trim() || 'lagu Indonesia'); }; rs.addEventListener('input', g); g(); }
    if (K.jenis === 'depan') { const p = new URLSearchParams(location.search), t = p.get('q'), r = p.get('r'); if (t) { q('#q').value = t; cariTeks(t); } else if (r && /^[\w.-]{3,120}$/.test(r)) bukaBagian(r); }
    else if (K.jenis === 'rak') { const u = q('#ur'), s = q('#sr'), go = () => pasangDaftar({ wadah: q('#hs'), jumlah: q('#jml'), lagi: q('#lagi'), dasar: RAPI, kueri: K.kueri, urut: u.value, saring: K.saring || (s ? s.value : ''), kosong: w => { w.innerHTML = '<div class="kosong"><p><b>Tidak ada yang cocok dengan pilihan ini.</b></p><p>Pilih lagi "Semua lagu" pada saringannya.</p></div>'; } }); u.onchange = go; if (s) s.onchange = go; go(); }
    else if (K.jenis === 'album') { const el = q('.rl.tunggu'); if (el) { el.setAttribute('data-semua', ''); muatRilis(el); } }
    else if (K.jenis === 'simpanan') simpanan();
    qa('[data-geser]').forEach(b => { b.onclick = () => { const w = q(b.getAttribute('data-geser')); if (w) w.scrollBy({ left: w.clientWidth * .8, behavior: 'smooth' }); }; });
  }
  async function bukaBagian(id) { const w = q('#hasil'); w.hidden = false; qa('[data-depan]').forEach(x => { x.hidden = true; }); q('#judul-hasil').textContent = 'Lagu yang dibagikan kepadamu'; q('#saring-hasil').hidden = true; q('#resmi-hasil').hidden = true; const h = q('#hs'); h.innerHTML = `<section class="rl tunggu" data-semua data-r="${aman(id)}"><header><span class="sm"></span><div><h3>Memuat lagu</h3><p></p></div></header></section>`; await muatRilis(q('.rl', h)); }
  mulai();
})();
