// Foto layar aplikasi untuk halaman etalase: layar utama dan akhir tiap adegan. Pakai: node gambar.cjs [aplikasi]
// Butuh playwright (NODE_PATH) dan python3 dengan Pillow. Pita "Versi demo" disembunyikan karena tidak ada di versi penuh.
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
const HUB = path.join(__dirname, '..', '..'), T = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', webp: 'image/webp', wasm: 'application/wasm' };
const srv = http.createServer((q, r) => { let f = path.join(HUB, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const U = 'http://127.0.0.1:' + srv.address().port, D = JSON.parse(cp.execFileSync('python3', ['-B', '-c', `import sys,json;sys.path.insert(0,${JSON.stringify(__dirname)});import data;print(json.dumps([[a['id'],len(a['adegan'])] for a in data.APP]))`]));
  const b = await chromium.launch(), out = path.join(__dirname, 'gambar'), tmp = fs.mkdtempSync('/tmp/etl-'); fs.mkdirSync(out, { recursive: true });
  for (const [id, n] of D) {
    if (process.argv[2] && process.argv[2] !== id) continue;
    const c = await b.newContext({ viewport: { width: 390, height: 872 }, deviceScaleFactor: 2, timezoneId: 'Asia/Makassar', serviceWorkers: 'block' }), p = await c.newPage(); await p.goto(`${U}/etalase/${id}/coba/`); await p.waitForSelector('.panggung.hidup'); await p.waitForTimeout(900);
    const f = p.frames().find(x => x.url().includes('/app/')), rapi = () => f.evaluate(() => { if (!document.getElementById('rapi')) { const s = document.createElement('style'); s.id = 'rapi'; s.textContent = '.demo,#jari-contoh,.toast,.toasts{display:none!important}'; document.head.appendChild(s); } }), foto = async (nama) => { await p.waitForTimeout(250); await p.evaluate(() => document.querySelectorAll('.printer,.kabar').forEach(x => { x.style.display = 'none'; })); await (await p.$('.layar')).screenshot({ path: `${tmp}/${nama}.png` }); await p.evaluate(() => document.querySelectorAll('.printer,.kabar').forEach(x => { x.style.display = ''; })); };
    await rapi(); await foto(id + '-utama'); const S = JSON.parse(await p.textContent('#adegan-data'));
    await p.evaluate(() => { window.__p = new Panggung(document.querySelector('.panggung'), { penuh: true }); });
    for (let i = 0; i < n; i++) { const h = await p.evaluate(async s => { const q = window.__p; q.f = document.querySelector('.layar iframe'); q.siap = Promise.resolve(q); q.akar.classList.add('hidup'); const r = await q.putar(s); return r === true ? 'ok' : String(r && r.message); }, S[i]); await rapi(); await p.waitForTimeout(700); await foto(`${id}-${i + 1}`); console.log(id, i + 1, h); }
    await c.close();
  }
  cp.execFileSync('python3', ['-c', `import glob,os\nfrom PIL import Image\nfor f in glob.glob('${tmp}/*.png'):\n    i=Image.open(f).convert('RGB'); i.save('${out}/'+os.path.basename(f)[:-4]+'.webp',quality=80,method=6)`]); console.log(fs.readdirSync(out).length, 'gambar'); await b.close(); srv.close(); process.exit();
});
