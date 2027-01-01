// Tanda bulat di atas petak: hasil partai, nilai langkah, benar atau salah. Satu sumber untuk papan datar (SVG) dan meja 3D (kanvas).
const RAJA = 'M39.5 21.1L40.2 21.6L46.1 20.2L47 20.5L47.1 31.5L39.4 31.9L31.7 33.1L25.1 35.2L23.4 36.1L22.8 37.1L23.4 40.3L34.3 59.2L33.1 61.1L33.5 63.6L35.5 64.9L38.4 65L37.2 70.2L35.3 73.1L34.5 74L30.7 74L28.9 74.5L27.6 76.6L27.7 81L24.7 81.1L22.6 82.5L22 84.4L22.3 88.4L23.5 89.9L25.4 90.5L75.9 90.2L77.4 89L77.9 87.8L78 84.4L77.4 82.5L75.3 81.1L72.3 81L72.4 76.6L71.1 74.5L69.3 74L65.5 74L64.7 73.1L62.8 70.2L61.6 65L64.5 64.9L66.5 63.6L66.9 61.1L65.7 59.2L76.6 40.1L77.2 38.1L76.9 36.6L74.8 35.1L68.2 33.1L60.6 31.9L52.9 31.5L53 20.5L53.9 20.2L59.8 21.6L60.6 20.7L60.5 12.9L59.8 12.4L53.8 13.6L53.4 12.9L54.4 8.4L53.9 7.7L46 7.7L45.6 8.4L46.6 12.9L46.1 13.6L39.6 12.6z';
// isi: [d, jenis 'f' isi atau 's' garis, tebal]
export const LENCANA = {
  menang: { w: '#4f9a3a', n: 'Pemenang', ket: 'Pemain ini menang.', isi: [['M4.6 15.6L3.9 8.3 8.3 11 12 5.6 15.700 11 20.1 8.3 19.4 15.600z', 'f'], ['M5 17h14v1.9H5z', 'f']] },
  kalah: { w: '#e2452f', n: 'Raja tumbang', ket: 'Raja ini kena skakmat.', raja: true },
  menyerah: { w: '#5f6b76', n: 'Menyerah', ket: 'Pemain ini menyerah atau pergi.', isi: [['M7.300 4.600V19.600', 's', 1.9], ['M7.300 5.200H17.800L15.200 8.800 17.800 12.400H7.300z', 'f']] },
  waktu: { w: '#d2691e', n: 'Waktu habis', ket: 'Waktu pemain ini habis.', isi: [['M12 5.200a6.800 6.800 0 1 0 0 13.600 6.800 6.800 0 1 0 0-13.600z', 's', 1.9], ['M12 8.200V12l2.800 1.900', 's', 1.9]] },
  remis: { w: '#6c7680', n: 'Remis', ket: 'Partai berakhir seri.', teks: '½' },
  skak: { w: '#c2281c', n: 'Skak', pil: 'Skak' },
  brilian: { w: '#0e8f98', n: 'Brilian', ket: 'Mengorbankan bidak, dan itu langkah yang tepat.', teks: '!!' },
  hebat: { w: '#2b6fb3', n: 'Hebat', ket: 'Satu-satunya langkah yang bagus.', teks: '!' },
  terbaik: { w: '#3f9142', n: 'Terbaik', ket: 'Sama dengan pilihan mesin.', isi: [['M12 4.300l2.300 4.900 5.300.7-3.900 3.700 1 5.300L12 16.300l-4.700 2.600 1-5.300L4.400 9.900l5.300-.7z', 'f']] },
  istimewa: { w: '#5a9a45', n: 'Sangat bagus', ket: 'Hampir tidak ada bedanya dengan pilihan mesin.', isi: [['M4.800 10.800h3v8h-3zM9.200 10.800l3-6.300c1.400 0 2.100 1 1.800 2.300L13.500 9.700h4.400c1.100 0 1.700.9 1.500 1.900l-1.300 5.700c-.2.900-.9 1.500-1.800 1.500H9.200z', 'f']] },
  bagus: { w: '#6d9a4f', n: 'Bagus', ket: 'Baik, walau ada yang sedikit lebih kuat.', isi: [['M6 12.500l4 4 8-8.800', 's', 2.7]] },
  buku: { w: '#8a6746', n: 'Pembukaan', ket: 'Langkah yang dikenal dalam teori pembukaan.', isi: [['M4.300 7.100c2.500-.9 5-.7 7 .7v10c-2-1.400-4.500-1.600-7-.7zM19.700 7.100c-2.500-.9-5-.7-7 .7v10c2-1.400 4.500-1.600 7-.7z', 'f']] },
  kurang: { w: '#c98a10', n: 'Kurang tepat', ket: 'Ada langkah yang sedikit lebih baik.', teks: '?!' },
  salah: { w: '#d96f1b', n: 'Salah', ket: 'Keunggulan berkurang cukup banyak.', teks: '?' },
  lewat: { w: '#b34d78', n: 'Terlewat', ket: 'Lawan baru saja keliru, tetapi tidak dimanfaatkan.', isi: [['M7.500 7.500l9 9M16.500 7.500l-9 9', 's', 2.900]] },
  blunder: { w: '#c5301f', n: 'Blunder', ket: 'Kesalahan besar yang mengubah jalannya partai.', teks: '??' },
  benar: { w: '#3f9142', n: 'Benar', ket: 'Jawabanmu benar.', isi: [['M6 12.500l4 4 8-8.800', 's', 2.9]] },
  keliru: { w: '#c5301f', n: 'Belum tepat', ket: 'Coba langkah lain.', isi: [['M7.300 7.300l9.400 9.400M16.700 7.300l-9.400 9.400', 's', 2.9]] }
};
export const NL = { c: 'brilian', h: 'hebat', t: 'terbaik', e: 'istimewa', g: 'bagus', u: 'buku', k: 'kurang', s: 'salah', l: 'lewat', b: 'blunder' };
const TR = 'translate(12 12.3) rotate(-90) scale(.178) translate(-50 -49)';
export function svgLencana(j, w = 'b') {
  const L = LENCANA[j]; if (!L) return ''; if (L.pil) return `<b class="pil" style="background:${L.w}">${L.pil}</b>`;
  const isi = L.raja ? `<path transform="${TR}" d="${RAJA}" fill="${w === 'w' ? '#fff' : '#1c1917'}"${w === 'w' ? ' stroke="#1c1917" stroke-width="5" paint-order="stroke" stroke-linejoin="round"' : ''}/>` : L.teks ? `<text x="12" y="${L.teks === '½' ? 16.3 : 16.7}" text-anchor="middle" font-family="Archivo,Arial,sans-serif" font-weight="800" font-size="${L.teks.length > 1 ? 11.5 : 14}" letter-spacing="-.4" fill="#fff">${L.teks}</text>` : L.isi.map(([d, t, k]) => t === 'f' ? `<path d="${d}" fill="#fff"/>` : `<path d="${d}" fill="none" stroke="#fff" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11.2" fill="${L.w}" stroke="#fff" stroke-width="1.100"/>${isi}</svg>`;
}
export function kanvasLencana(j, w = 'b', u = 128) {
  const L = LENCANA[j], c = document.createElement('canvas'), pil = !!L.pil; c.width = pil ? u * 2 : u; c.height = u; const x = c.getContext('2d'), s = u / 26; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  if (pil) { x.fillStyle = L.w; x.strokeStyle = '#fff'; x.lineWidth = s * .9; x.beginPath(); x.roundRect(s, u * .2, c.width - 2 * s, u * .6, u * .3); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.font = `800 ${u * .4}px Archivo,sans-serif`; x.fillText(L.pil, c.width / 2, u * .64); return c; }
  x.scale(s, s); x.translate(1, 1); x.beginPath(); x.arc(12, 12, 11.2, 0, 7); x.fillStyle = L.w; x.fill(); x.lineWidth = 1.1; x.strokeStyle = '#fff'; x.stroke(); x.fillStyle = '#fff'; x.lineCap = x.lineJoin = 'round';
  if (L.raja) { x.translate(12, 12.3); x.rotate(-Math.PI / 2); x.scale(.178, .178); x.translate(-50, -49); const p = new Path2D(RAJA); if (w === 'w') { x.strokeStyle = '#1c1917'; x.lineWidth = 5; x.stroke(p); } x.fillStyle = w === 'w' ? '#fff' : '#1c1917'; x.fill(p); } else if (L.teks) { x.font = `800 ${L.teks.length > 1 ? 11.5 : 14}px Archivo,sans-serif`; x.fillText(L.teks, 12, L.teks === '½' ? 16.3 : 16.7); } else for (const [d, t, k] of L.isi) { const p = new Path2D(d); if (t === 'f') x.fill(p); else { x.lineWidth = k; x.stroke(p); } }
  return c;
}
