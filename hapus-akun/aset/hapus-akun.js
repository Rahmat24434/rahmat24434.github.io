(function jalan(n) { if (!window.Cabang) { if (n > 2) return; var s = document.createElement('script'); s.src = '/hapus-akun/aset/cabang.js?v=57631efd2b&u=' + (n + 1); s.onload = function () { jalan(n + 1); }; s.onerror = function () { setTimeout(function () { jalan(n + 1); }, 1500 * (n + 1)); }; document.head.appendChild(s); return; }
/* Hapus Akun (urusanku.id/hapus-akun/): pencarian direktori, daftar akun yang mau dihapus, dan surat permintaan penghapusan. */
(() => {
  'use strict';
  const U = window.Cabang, q = U.q, qa = U.qa, aman = U.aman, K = JSON.parse((q('#konfig') || { textContent: '{}' }).textContent);
  const TK = { m: 'Mudah', s: 'Sedang', l: 'Sulit', x: 'Tidak bisa tuntas', t: 'Terbatas' }, W = ['#0e7c86', '#b0413e', '#2f6f4f', '#7b4fa3', '#b06a00', '#2b5fae', '#94395f', '#4d6a1e', '#5b5470', '#a4512a'];
  const warna = n => { let h = 0; for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0; return W[h % W.length]; };
  let DAFTAR = U.muat('hapus-akun', {}); if (!DAFTAR || typeof DAFTAR !== 'object' || Array.isArray(DAFTAR)) DAFTAR = {};
  const simpan = () => { if (!U.simpan('hapus-akun', DAFTAR)) U.roti('Penyimpanan peramban penuh, daftarnya belum tersimpan.'); };
  const tk = t => `<span class="tk ${t === 't' ? 'x' : t}">${TK[t]}</span>`;

  // ---------- pencarian ----------
  let SEMUA = null;
  const muat = () => SEMUA || (SEMUA = fetch('/hapus-akun/aset/direktori.json?v=' + '3b7805da6a').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { SEMUA = null; throw e; }));
  const rapi = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const BUANG = /\b(cara|hapus|menghapus|akun|account|permanen|tutup|menutup|nonaktifkan|delete|di|hp|lewat|aplikasi|saya)\b/g;
  function baris(x) { // [nama, tingkat, alamat, catatan, surel, jalur panduan]
    const sd = DAFTAR[x[5] || x[0]], mk = `<span class="mk" style="--kw:${warna(x[0])}" aria-hidden="true">${aman([...x[0]][0].toUpperCase())}</span>`;
    if (x[5]) return `<li class="${sd && sd.s ? 'sudah' : ''}"><a href="/hapus-akun/${x[5]}/">${mk}<b>${aman(x[0])}</b>${tk(x[1])}</a></li>`;
    return `<li><div class="luar">${mk}<b>${aman(x[0])}</b>${tk(x[1])}${x[3] ? `<p class="ket" lang="en">${aman(x[3])}</p>` : ''}<span class="tau"><a href="${aman(x[2])}" target="_blank" rel="noopener nofollow">Buka halaman hapus akun</a>${x[4] ? `<a href="/hapus-akun/surat/?l=${encodeURIComponent(x[0])}&amp;e=${encodeURIComponent(x[4])}">Tulis surat permintaan</a>` : ''}</span></div></li>`;
  }
  async function cari(teks) {
    const w = q('#hasil'), l = q('#hs'), j = q('#jml'); let k = rapi(teks), bersih = rapi(k.replace(BUANG, ' ')); if (bersih) k = bersih;
    qa('[data-depan]').forEach(x => { x.hidden = !!k; }); w.hidden = !k; if (!k) return;
    try {
      const d = await muat(); if (rapi(q('#q').value) !== rapi(teks)) return;
      const nilai = x => { const n = rapi(x[0]), p = n.replace(/ /g, ''), kk = k.replace(/ /g, ''); return n === k ? 100 : n.startsWith(k) || p.startsWith(kk) ? 80 - n.length / 50 : (' ' + n).includes(' ' + k) ? 60 : p.includes(kk) ? 40 : rapi(x[2].replace(/^https?:\/\/(www\.)?/, '').split('/')[0]).replace(/ /g, '').includes(kk) ? 20 : 0; };
      const h = d.map(x => [nilai(x) + (x[5] ? 15 : 0), x]).filter(x => x[0] >= 20 && nilai(x[1])).sort((a, b) => b[0] - a[0] || a[1][0].localeCompare(b[1][0]));
      j.textContent = h.length ? h.length + ' layanan cocok' + (h.length > 60 ? ', ditampilkan 60 teratas' : '') : '';
      l.innerHTML = h.slice(0, 60).map(x => baris(x[1])).join(''); q('#nihil').hidden = !!h.length; q('#nihil-n').textContent = teks.trim(); q('#nihil-a').href = '/hapus-akun/surat/?l=' + encodeURIComponent(teks.trim());
    } catch (e) { j.textContent = 'Daftarnya belum bisa dimuat. Periksa sambungan internetmu, lalu coba lagi.'; }
  }

  // ---------- halaman ----------
  const f = q('#fc');
  if (f && K.jenis === 'depan') {
    let jeda; q('#q').addEventListener('input', () => { clearTimeout(jeda); jeda = setTimeout(() => cari(q('#q').value), 160); });
    f.addEventListener('submit', e => { e.preventDefault(); cari(q('#q').value); history.replaceState(null, '', q('#q').value.trim() ? '?q=' + encodeURIComponent(q('#q').value.trim()) : location.pathname); });
    const t = new URLSearchParams(location.search).get('q'); if (t) { q('#q').value = t; cari(t); }
  }
  function tandaiBaris() { qa('.lay a[href^="/hapus-akun/"]').forEach(a => { const s = a.getAttribute('href').split('/')[2], d = DAFTAR[s]; a.parentElement.classList.toggle('sudah', !!(d && d.s)); }); }
  tandaiBaris();
  if (K.jenis === 'panduan') {
    const kt = q('.kartu'), a = q('#t-daftar'), b = q('#t-sudah'), segar = () => { const d = DAFTAR[K.s]; a.setAttribute('aria-pressed', !!(d && !d.s)); a.lastChild.textContent = d && !d.s ? 'Ada di daftarku' : 'Masukkan ke daftarku'; a.hidden = !!(d && d.s); b.setAttribute('aria-pressed', !!(d && d.s)); b.lastChild.textContent = d && d.s ? 'Sudah dihapus' : 'Tandai sudah dihapus'; if (kt) kt.classList.toggle('terpotong', !!(d && d.s)); };
    a.onclick = () => { if (DAFTAR[K.s]) delete DAFTAR[K.s]; else { DAFTAR[K.s] = { n: K.n, s: 0 }; U.roti('Masuk ke daftarmu'); } simpan(); segar(); };
    b.onclick = () => { const d = DAFTAR[K.s]; if (d && d.s) d.s = 0; else { DAFTAR[K.s] = { n: K.n, s: Date.now() }; U.hitung('hapus akun'); } simpan(); segar(); };
    segar();
  }
  if (K.jenis === 'daftar') {
    const isi = () => { const k = Object.keys(DAFTAR), n = k.filter(x => DAFTAR[x].s).length; q('#kosong').hidden = !!k.length; q('#maju').hidden = !k.length; q('#maju progress').max = k.length || 1; q('#maju progress').value = n; q('#maju span').textContent = `${n} dari ${k.length} akun sudah dihapus`;
      q('#dl').innerHTML = k.sort((x, y) => (DAFTAR[x].s ? 1 : 0) - (DAFTAR[y].s ? 1 : 0) || DAFTAR[x].n.localeCompare(DAFTAR[y].n)).map(x => { const d = DAFTAR[x], ada = K.ada.includes(x); return `<li><label class="centang"><input type="checkbox" data-k="${aman(x)}"${d.s ? ' checked' : ''}><span><b>${aman(d.n)}</b><small>${d.s ? 'Dihapus ' + new Date(d.s).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Belum dihapus'}${ada ? `. <a href="/hapus-akun/${x}/">Buka panduannya</a>` : ''}. <button type="button" class="tx-tb" data-buang="${aman(x)}">Keluarkan</button></small></span></label></li>`; }).join(''); };
    q('#dl').addEventListener('change', e => { const k = e.target.getAttribute('data-k'); if (!k) return; DAFTAR[k].s = e.target.checked ? Date.now() : 0; simpan(); isi(); });
    q('#dl').addEventListener('click', e => { const b = e.target.closest('[data-buang]'); if (!b) return; e.preventDefault(); delete DAFTAR[b.getAttribute('data-buang')]; simpan(); isi(); });
    q('#ft').addEventListener('submit', e => { e.preventDefault(); const n = q('#fn').value.trim(); if (!n) return; const s = Object.keys(K.nama).find(x => rapi(x) === rapi(n)), k = s ? K.nama[s] : n; if (!DAFTAR[k]) DAFTAR[k] = { n: s || n, s: 0 }; simpan(); q('#fn').value = ''; isi(); });
    isi();
  }
  if (K.jenis === 'surat') {
    const id = ['l', 'e', 'n', 'm', 'h', 'a'], o = {}; id.forEach(x => { o[x] = q('#s-' + x); }); const p = new URLSearchParams(location.search); if (p.get('l')) o.l.value = p.get('l'); if (p.get('e')) o.e.value = p.get('e');
    const teks = () => { const l = o.l.value.trim() || '[nama layanan]', n = o.n.value.trim() || '[nama lengkap]', m = o.m.value.trim() || '[email yang terdaftar]', h = o.h.value.trim(), en = q('input[name=bh]:checked').value === 'en';
      if (en) return [`Subject: Request to delete my account and personal data`, '', `Dear ${l} team,`, '', `I would like to permanently delete my ${l} account and all personal data linked to it.`, '', `Name: ${n}`, `Registered email: ${m}`, h && `Phone number: ${h}`, '', o.a.checked ? `As an Indonesian resident I am exercising my right to erasure under Article 8 of Law Number 27 of 2022 on Personal Data Protection.\n` : null, `Please confirm once the deletion is complete, or tell me what is still needed to verify that I own the account.`, '', 'Regards,', n].filter(x => x !== null && x !== '' || x === '').filter(x => x !== undefined && x !== false).join('\n');
      return [`Perihal: Permintaan penghapusan akun dan data pribadi`, '', `Yth. Tim ${l},`, '', `Saya meminta akun ${l} saya dihapus secara permanen beserta data pribadi yang terkait dengannya.`, '', `Nama: ${n}`, `Email terdaftar: ${m}`, h && `Nomor HP: ${h}`, '', o.a.checked ? `Permintaan ini saya ajukan berdasarkan Pasal 8 Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, yang memberi pemilik data hak untuk mengakhiri pemrosesan, menghapus, dan memusnahkan data pribadinya.\n` : null, `Mohon beri tahu saya setelah penghapusannya selesai, atau sampaikan data apa yang masih diperlukan untuk memastikan kepemilikan akun.`, '', 'Hormat saya,', n].filter(x => x !== null && x !== false && x !== undefined).join('\n'); };
    const segar = () => { const t = teks(), [s, ...b] = t.split('\n'); q('#s-hasil').textContent = t; const a = q('#s-email'); a.href = 'mailto:' + encodeURIComponent(o.e.value.trim()).replace('%40', '@') + '?subject=' + encodeURIComponent(s.replace(/^\w+: /, '')) + '&body=' + encodeURIComponent(b.join('\n').trim()); };
    qa('#fs input').forEach(x => x.addEventListener('input', segar)); q('#s-salin').onclick = () => U.salin(q('#s-hasil').textContent, 'Suratnya tersalin'); segar();
  }
})();
})(0);
