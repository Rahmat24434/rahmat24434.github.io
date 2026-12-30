// papan nama umum untuk kuliner, olahraga, kantor, toko, dan layanan (karangan sendiri, tanpa merek siapa pun)
const { chromium } = require('/opt/npm-tools/node_modules/playwright'), fs = require('fs'), D = __dirname + '/font/';
const F = ['luckiest', 'titan', 'baloo', 'fredoka', 'nunito'].map(n => `@font-face{font-family:${n};src:url(data:font/ttf;base64,${fs.readFileSync(D + n + '.ttf').toString('base64')})}`).join('');
const T = (x, y, s, f, u, w, o = '') => `<text x="${x}" y="${y}" font-family="${f}" font-size="${u}" fill="${w}" text-anchor="middle" ${o}>${s}</text>`;
const R = (w, h, i, r = 0) => `<rect width="${w}" height="${h}" rx="${r}" fill="${i}"/>`;
const mangkuk = (x, y, k, w) => `<g transform="translate(${x},${y}) scale(${k})" fill="${w}"><path d="M-60 0h120a60 56 0 0 1-120 0z"/><rect x="-30" y="58" width="60" height="10" rx="4"/><path d="M-28-14c-10-16 12-22 0-42M4-14c-10-16 12-22 0-42M34-14c-10-16 12-22 0-42" fill="none" stroke="${w}" stroke-width="9" stroke-linecap="round"/></g>`;
const cangkir = (x, y, k, w) => `<g transform="translate(${x},${y}) scale(${k})"><path d="M-46-20h84v44a34 34 0 0 1-34 34h-16a34 34 0 0 1-34-34z" fill="${w}"/><path d="M38-6h12a18 18 0 0 1 0 36h-12" fill="none" stroke="${w}" stroke-width="11"/><path d="M-20-36c-8-12 10-18 0-34M8-36c-8-12 10-18 0-34" fill="none" stroke="${w}" stroke-width="8" stroke-linecap="round"/></g>`;
const ayam = (x, y, k, w) => `<g transform="translate(${x},${y}) scale(${k})" fill="${w}"><path d="M-10-50c34-8 62 14 58 46-4 26-30 40-52 34l-34 34c4 10-2 20-12 20-8 0-12-6-12-12-8 0-14-6-12-14 2-8 12-12 20-8l30-34c-10-26-8-60 14-66z"/></g>`;
const bola = (x, y, r, a, b) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${a}"/><path d="M${x} ${y - r * .42}l${r * .4} ${r * .3}l${-r * .15} ${r * .47}h${-r * .5}l${-r * .15} ${-r * .47}z" fill="${b}"/>` + [0, 1, 2, 3, 4].map(i => { const t = -Math.PI / 2 + i * Math.PI * 2 / 5; return `<path d="M${x + Math.cos(t) * r * .42} ${y + Math.sin(t) * r * .42}L${x + Math.cos(t) * r * .96} ${y + Math.sin(t) * r * .96}" stroke="${b}" stroke-width="${r * .09}"/>`; }).join('');
const plus = (x, y, k, w) => `<path d="M${x - k} ${y - k * 3}h${k * 2}v${k * 2}h${k * 2}v${k * 2}h${-k * 2}v${k * 2}h${-k * 2}v${-k * 2}h${-k * 2}v${-k * 2}h${k * 2}z" fill="${w}"/>`;
const barbel = (x, y, k, w) => `<g transform="translate(${x},${y}) scale(${k})" fill="${w}"><rect x="-50" y="-7" width="100" height="14"/><rect x="-72" y="-40" width="24" height="80" rx="6"/><rect x="48" y="-40" width="24" height="80" rx="6"/><rect x="-92" y="-26" width="18" height="52" rx="5"/><rect x="74" y="-26" width="18" height="52" rx="5"/></g>`;
const ombak = (w, h, c) => { let s = `M0 ${h - 34}`; for (let x = 0; x < w; x += 80) s += `q20 -26 40 0t40 0`; return `<path d="${s}V${h}H0z" fill="${c}"/>`; };
const L = {
  'rm': [1100, 250, R(1100, 250, '#c62a22') + `<rect y="212" width="1100" height="38" fill="#ffc93d"/>` + mangkuk(112, 112, 1.0, '#ffe9b0') + T(650, 150, 'RUMAH MAKAN', 'titan', 100, '#fff')],
  'rm-menu': [1100, 190, R(1100, 190, '#fff4d8') + T(550, 88, 'SOTO  SATE  NASI KUNING', 'fredoka', 74, '#b3261e') + T(550, 160, 'GANGAN  IKAN BAKAR  KOPI', 'fredoka', 62, '#2c5a2e')],
  'kopi': [820, 250, R(820, 250, '#1d1a18') + cangkir(130, 128, 1.35, '#f6e7cd') + T(500, 168, 'KOPI', 'titan', 150, '#f6e7cd')],
  'kopi-menu': [360, 420, R(360, 420, '#26302b', 18) + `<rect x="12" y="12" width="336" height="396" rx="12" fill="none" stroke="#c89a5b" stroke-width="7"/>` + T(180, 90, 'Hari ini', 'fredoka', 60, '#ffd98a') + T(180, 180, 'Kopi susu', 'fredoka', 56, '#fff') + T(180, 256, 'Gula aren', 'fredoka', 56, '#fff') + T(180, 332, 'Teh tarik', 'fredoka', 56, '#fff')],
  'crispy': [1000, 270, R(1000, 270, '#d9271c') + `<rect y="226" width="1000" height="44" fill="#fff"/>` + ayam(104, 118, 1.2, '#ffe08a') + T(585, 154, 'AYAM CRISPY', 'titan', 100, '#fff')],
  'tenda': [1500, 330, R(1500, 330, '#1e6ab0') + `<rect y="250" width="1500" height="80" fill="#ffd23f"/>` + ayam(130, 128, 1.2, '#ffd23f') + T(790, 118, 'AYAM  LELE  BEBEK', 'titan', 106, '#fff') + T(790, 220, 'NASI GORENG  SEAFOOD', 'titan', 82, '#ffe9b0') + T(750, 308, 'Sambal bikin sendiri', 'fredoka', 58, '#8a1d14')],
  'angkringan': [900, 200, R(900, 200, '#3a2415') + T(450, 132, 'ANGKRINGAN', 'titan', 104, '#ffd98a')],
  'roti': [900, 220, R(900, 220, '#fff2dc') + `<rect x="10" y="10" width="880" height="200" rx="26" fill="none" stroke="#b4672c" stroke-width="10"/>` + T(450, 146, 'ROTI DAN KUE', 'titan', 96, '#8c4516')],
  'mini': [1200, 220, R(1200, 220, '#f6f8f9') + `<rect width="1200" height="42" fill="#1f73c4"/><rect y="178" width="1200" height="42" fill="#e5322d"/>` + T(600, 152, 'MINIMARKET', 'titan', 112, '#1f4f96')],
  'elektronik': [1000, 220, R(1000, 220, '#0e4d92') + T(500, 110, 'ELEKTRONIK', 'titan', 88, '#fff') + T(500, 186, 'HP  KOMPUTER  PULSA', 'fredoka', 60, '#ffe27a')],
  'busana': [1000, 220, R(1000, 220, '#8d2f63') + T(500, 112, 'BUSANA', 'titan', 96, '#fff') + T(500, 188, 'BAJU  SASIRANGAN  JILBAB', 'fredoka', 56, '#ffd8ec')],
  'bank': [800, 230, R(800, 230, '#0d3f78') + `<path d="M70 176h120v16H70zM82 106h96v12H82zM130 50l64 42H66z" fill="#ffd34d"/><path d="M90 122h16v50H90zM122 122h16v50h-16zM154 122h16v50h-16z" fill="#ffd34d"/>` + T(480, 156, 'BANK', 'titan', 140, '#fff')],
  'atm': [420, 200, R(420, 200, '#ffd34d') + T(210, 142, 'ATM', 'titan', 126, '#0d3f78')],
  'hotel': [900, 260, R(900, 260, '#20262e') + T(450, 178, 'HOTEL', 'titan', 168, '#ffd98a')],
  'inap': [1100, 210, R(1100, 210, '#1f6f6b') + T(550, 142, 'PENGINAPAN', 'titan', 120, '#fff')],
  'dinas': [1200, 230, R(1200, 230, '#f7f3e8') + `<rect y="196" width="1200" height="34" fill="#b5402c"/>` + T(600, 100, 'KANTOR DINAS', 'titan', 98, '#3a2a1c') + T(600, 172, 'KABUPATEN TABALONG', 'fredoka', 62, '#7c4a2c')],
  'polisi': [900, 230, R(900, 230, '#3a2b20') + `<path d="M120 46l64 24c4 60-18 104-64 126-46-22-68-66-64-126z" fill="#ffd34d"/>` + T(530, 156, 'POLISI', 'titan', 138, '#ffd34d')],
  'damkar': [1400, 230, R(1400, 230, '#c91f1a') + `<path d="M120 40c10 34 52 50 52 100 0 34-24 56-52 56s-52-22-52-56c0-22 12-34 22-46 2 18 10 26 18 28-6-34 2-60 12-82z" fill="#ffc22e"/>` + T(780, 148, 'PEMADAM KEBAKARAN', 'titan', 90, '#fff')],
  'pos': [1000, 220, R(1000, 220, '#f07c1c') + `<path d="M46 62h150v98H46zM46 62l75 56 75-56" fill="#fff" stroke="#f07c1c" stroke-width="8"/>` + T(600, 150, 'KANTOR POS', 'titan', 100, '#fff')],
  'terminal': [1400, 210, R(1400, 210, '#15613a') + T(700, 142, 'TERMINAL', 'titan', 132, '#fff')],
  'futsal': [1000, 250, R(1000, 250, '#12884a') + bola(130, 125, 78, '#fff', '#15231b') + T(590, 170, 'FUTSAL', 'titan', 144, '#fff')],
  'gor': [1400, 220, R(1400, 220, '#1c56a6') + bola(116, 110, 68, '#ffb03a', '#7a3d08') + T(780, 146, 'GEDUNG OLAHRAGA', 'titan', 106, '#fff')],
  'renang': [1300, 240, R(1300, 240, '#1597c9') + ombak(1300, 240, '#0b6c97') + T(650, 146, 'KOLAM RENANG', 'titan', 120, '#fff')],
  'gym': [800, 240, R(800, 240, '#16181c') + barbel(140, 120, 1.0, '#ff5a2e') + T(520, 170, 'GYM', 'titan', 150, '#fff')],
  'panjat': [700, 180, R(700, 180, '#e2571e') + T(350, 122, 'PANJAT TEBING', 'titan', 84, '#fff')],
  'apotek': [900, 220, R(900, 220, '#12905a') + plus(120, 110, 26, '#fff') + T(530, 150, 'APOTEK', 'titan', 122, '#fff')],
  'klinik': [900, 220, R(900, 220, '#f7fbfb') + plus(120, 110, 26, '#e0332c') + T(530, 150, 'KLINIK', 'titan', 122, '#156b86')],
  'cuci': [1200, 210, R(1200, 210, '#1678c8') + ombak(1200, 210, '#0f5a99') + T(600, 128, 'CUCI MOTOR MOBIL', 'titan', 102, '#fff')],
  'pangkas': [900, 200, R(900, 200, '#fff') + `<rect width="70" height="200" fill="#d42a22"/><rect x="830" width="70" height="200" fill="#1f4f96"/>` + T(450, 128, 'PANGKAS RAMBUT', 'titan', 74, '#22262b')],
  'kampus': [900, 210, R(900, 210, '#27418c') + T(450, 144, 'KAMPUS', 'titan', 128, '#ffd98a')],
  'perpus': [1200, 220, R(1200, 220, '#f4ead4') + `<path d="M50 60c40-18 76-12 100 8 24-20 60-26 100-8v104c-40-16-76-12-100 8-24-20-60-24-100-8z" fill="#2f6f9c"/><path d="M150 70v102" stroke="#fff" stroke-width="6"/>` + T(730, 146, 'PERPUSTAKAAN', 'titan', 100, '#234c6b')],
  'serbaguna': [1300, 210, R(1300, 210, '#7a2230') + T(650, 138, 'GEDUNG SERBAGUNA', 'titan', 104, '#ffe2a0')],
  'bioskop': [900, 220, R(900, 220, '#241433') + Array.from({ length: 16 }, (_, i) => `<circle cx="${30 + i * 56}" cy="20" r="9" fill="#ffd34d"/><circle cx="${30 + i * 56}" cy="200" r="9" fill="#ffd34d"/>`).join('') + T(450, 146, 'BIOSKOP', 'titan', 118, '#ff6fa8')],
  'karaoke': [900, 220, R(900, 220, '#2b1350') + T(450, 146, 'KARAOKE', 'titan', 118, '#6fe7ff')],
  'dealer': [1000, 220, R(1000, 220, '#c8352e') + T(500, 146, 'DEALER', 'titan', 130, '#fff')],
  'bengkel': [900, 200, R(900, 200, '#e6a02a') + T(450, 136, 'BENGKEL', 'titan', 118, '#22262b')],
  'panti': [1000, 210, R(1000, 210, '#2f8f7a') + T(500, 138, 'PANTI ASUHAN', 'titan', 104, '#fff')],
  'sosial': [900, 210, R(900, 210, '#fff') + `<path d="M116 170c-60-40-74-72-60-98 12-22 44-22 60 4 16-26 48-26 60-4 14 26 0 58-60 98z" fill="#e0332c"/>` + T(540, 142, 'PEDULI', 'titan', 118, '#b3261e')],
  'mebel': [900, 200, R(900, 200, '#6d4122') + T(450, 136, 'MEBEL', 'titan', 122, '#ffe2b0')],
  'bunga': [900, 200, R(900, 200, '#f7d7e2') + T(450, 132, 'TOKO BUNGA', 'titan', 98, '#a02457')],
};
(async () => { const b = await chromium.launch(), p = await b.newPage(); for (const [k, [w, h, s]] of Object.entries(L)) { await p.setViewportSize({ width: w, height: h }); await p.setContent(`<style>${F}*{margin:0}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(50); await p.screenshot({ path: __dirname + '/label/' + k + '.png', omitBackground: true }); } await b.close(); console.log(Object.keys(L).length, 'papan'); })();
