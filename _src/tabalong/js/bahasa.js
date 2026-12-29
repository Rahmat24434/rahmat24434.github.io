// Bahasa permainan. Nilainya diganti saat membangun (lihat bahasa/bangun.cjs); terjemahannya ada di bahasa/kamus.json.
export const BHS = 'id', PETA = {}, PILIHAN = [['id', 'Indonesia'], ['bjn', 'Banjar'], ['en', 'English']], SUARA = { id: 'id-ID', bjn: 'id-ID', en: 'en-US' }[BHS];
/** ganti bahasa: simpan pilihannya, lalu muat ulang dengan berkas bahasa itu */
export function gantiBahasa(b) { if (b === BHS) return; try { localStorage.setItem('tb-bahasa', b); } catch (e) { } location.reload(); }
export const tombolBahasa = () => `<span class="uk bhs" role="group" aria-label="Bahasa / Language">${PILIHAN.map(([k, n]) => `<button data-bhs="${k}" class="${k === BHS ? 'on' : ''}" lang="${k}">${n}</button>`).join('')}</span>`;
export const terjemahPeta = T => { if (BHS === 'id') return; for (const w of T.wisata) w[6] = PETA[w[6]] || w[6]; for (const d of T.industri || []) d.t = PETA[d.t] || d.t; };
