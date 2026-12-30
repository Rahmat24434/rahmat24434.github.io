// spanduk dan papan kecil khas pinggir jalan (kalimat karangan sendiri)
const { chromium } = require('/opt/npm-tools/node_modules/playwright'), fs = require('fs'), D = __dirname + '/font/';
const F = ['luckiest', 'titan', 'baloo', 'fredoka', 'nunito'].map(n => `@font-face{font-family:${n};src:url(data:font/ttf;base64,${fs.readFileSync(D + n + '.ttf').toString('base64')})}`).join('');
const S = (a, b, w, t, p, x = '') => [1200, 300, `<rect width="1200" height="300" fill="${w}"/>${x}<rect x="14" y="14" width="1172" height="272" fill="none" stroke="${p}" stroke-width="6"/><text x="600" y="${b ? 142 : 185}" font-family="titan" font-size="${Math.min(118, 1500 / a.length)}" fill="${t}" text-anchor="middle">${a}</text>${b ? `<text x="600" y="236" font-family="baloo" font-size="${Math.min(74, 2050 / b.length)}" fill="${p}" text-anchor="middle">${b}</text>` : ''}`];
const L = {
  'pancing': [1000, 240, `<rect width="1000" height="240" fill="#1f7a8f"/><text x="500" y="158" font-family="titan" font-size="112" fill="#fff" text-anchor="middle">PEMANCINGAN</text>`],
  'sp-tahunbaru': S('SELAMAT TAHUN BARU 2027', 'Banua kita, rukun samuaan', '#143a7a', '#ffe14d', '#fff', '<circle cx="90" cy="70" r="30" fill="#ff6fa8"/><circle cx="1110" cy="80" r="26" fill="#6fe7ff"/>'),
  'sp-pengajian': S('PENGAJIAN RUTIN', 'Malam Jumat, ba’da Isya, langgar kita', '#0f6b48', '#fff', '#ffe14d'),
  'sp-voli': S('TURNAMEN VOLI ANTAR DESA', 'Tiap sore, lapangan desa. Gratis!', '#d8432f', '#fff', '#ffe14d'),
  'sp-anak': S('PELAN-PELAN, LAH!', 'Banyak kakanakan bamainan', '#ffd21f', '#1d1d1d', '#c22a1a'),
  'sp-bibit': S('JUAL BIBIT KARET', 'Okulasi, siap tanam', '#fff', '#2f7d3a', '#333'),
  'sp-kerja': S('GOTONG ROYONG', 'Minggu pagi, bawa parang wan cangkul', '#fff', '#c22a1a', '#1d3f7a'),
  'sp-ramadan': S('MARHABAN YA RAMADAN', 'Mohon maaf lahir dan batin', '#0b5a3c', '#ffe14d', '#fff'),
  'sp-hutri': S('DIRGAHAYU INDONESIA', 'Merdeka!', '#d3201f', '#fff', '#fff', '<rect y="150" width="1200" height="150" fill="#b81a19"/>'),
  'sp-harijadi': S('HARI JADI TABALONG', 'Saraba Kawa', '#f2c43a', '#14532d', '#7a2230'),
  'pentol': [900, 220, `<rect width="900" height="220" fill="#d8432f"/><text x="450" y="152" font-family="titan" font-size="130" fill="#ffe14d" text-anchor="middle">PENTOL</text>`],
  'bensin': [700, 260, `<rect width="700" height="260" fill="#fff"/><text x="350" y="120" font-family="titan" font-size="104" fill="#c22a1a" text-anchor="middle">BENSIN</text><text x="350" y="216" font-family="baloo" font-size="78" fill="#1d3f7a" text-anchor="middle">tambal ban</text>`],
  'ronda': [900, 200, `<rect width="900" height="200" fill="#1f7a4f"/><text x="450" y="134" font-family="titan" font-size="98" fill="#fff" text-anchor="middle">POS RONDA</text>`],
  'gang': [700, 200, `<rect width="700" height="200" rx="12" fill="#1f5fa8"/><text x="350" y="134" font-family="titan" font-size="96" fill="#fff" text-anchor="middle">GANG RUKUN</text>`],
  'jagungbakar': [900, 200, `<rect width="900" height="200" fill="#f2a61f"/><text x="450" y="132" font-family="titan" font-size="92" fill="#5a2410" text-anchor="middle">JAGUNG BAKAR</text>`],
};
(async () => { const b = await chromium.launch(), p = await b.newPage(); for (const [k, [w, h, s]] of Object.entries(L)) { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<style>${F}*{margin:0}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(50); await p.screenshot({ path: __dirname + '/label/' + k + '.png' }); } await b.close(); console.log(Object.keys(L).length, 'papan'); })();
