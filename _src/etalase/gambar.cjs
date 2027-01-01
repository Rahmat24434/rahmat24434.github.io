// Foto layar aplikasi untuk halaman etalase: layar utama dan satu gambar tiap adegan. Pakai: node gambar.cjs [aplikasi ...]
// Butuh playwright dan python3 dengan Pillow. Pita "Versi demo" disembunyikan karena tidak ada di versi penuh.
// posisi.json mencatat adegan yang bagian pentingnya ada di bawah layar (lembar yang naik dari bawah).
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/npm-tools/node_modules/playwright'), http = require('http'), fs = require('fs'), path = require('path'), cp = require('child_process');
const HUB = path.join(__dirname, '..', '..'), T = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', woff2: 'font/woff2', webp: 'image/webp', wasm: 'application/wasm' };
const srv = http.createServer((q, r) => { let f = path.join(HUB, decodeURIComponent(q.url.split('?')[0])); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
srv.listen(0, '127.0.0.1', async () => {
  const U = 'http://127.0.0.1:' + srv.address().port, pilih = process.argv.slice(2), D = JSON.parse(cp.execFileSync('python3', ['-B', '-c', `import sys,json;sys.path.insert(0,${JSON.stringify(__dirname)});import data;print(json.dumps([[a['id'],[[x[2],x[3]] for x in a['adegan']]] for a in data.APP]))`], { maxBuffer: 1e8 }));
  const b = await chromium.launch(), out = path.join(__dirname, 'gambar'), tmp = fs.mkdtempSync('/tmp/etl-'), fp = path.join(out, 'posisi.json'), POS = new Set(fs.existsSync(fp) ? JSON.parse(fs.readFileSync(fp)) : []); fs.mkdirSync(out, { recursive: true }); let gagal = 0;
  for (const [id, A] of D) {
    if (pilih.length && !pilih.includes(id)) continue;
    const c = await b.newContext({ viewport: { width: 390, height: 872 }, deviceScaleFactor: 2, timezoneId: 'Asia/Makassar', locale: 'id-ID', serviceWorkers: 'block' }), p = await c.newPage(); await p.goto(`${U}/etalase/${id}/coba/`); await p.waitForSelector('.panggung.hidup', { timeout: 60000 }); await p.waitForTimeout(900);
    const f = p.frames().find(x => x.url().includes('/app/')), rapi = () => f.evaluate(() => { if (!document.getElementById('rapi')) { const s = document.createElement('style'); s.id = 'rapi'; s.textContent = '.demo,#jari-contoh,.toast,.toasts{display:none!important}'; document.head.appendChild(s); } }), foto = async (nama) => { await p.waitForTimeout(250); await p.evaluate(() => document.querySelectorAll('.printer,.kabar,.lembar').forEach(x => { x.style.display = 'none'; })); await (await p.$('.layar')).screenshot({ path: `${tmp}/${nama}.png` }); await p.evaluate(() => document.querySelectorAll('.printer,.kabar,.lembar').forEach(x => { x.style.display = ''; })); };
    await rapi(); await foto(id + '-utama');
    await p.evaluate(() => { window.__p = new Panggung(document.querySelector('.panggung'), { penuh: true }); });
    for (let i = 0; i < A.length; i++) {
      const [S, n] = A[i], h = await p.evaluate(async s => { const q = window.__p; q.f = document.querySelector('.layar iframe'); q.siap = Promise.resolve(q); q.akar.classList.add('hidup'); const r = await q.putar(s); return r === true ? 'ok' : String(r && r.message); }, n ? S.slice(0, n) : S); await rapi(); await p.waitForTimeout(700); await f.evaluate(() => { if (document.activeElement) document.activeElement.blur(); });
      const bawah = await f.evaluate(() => { const L = [...document.querySelectorAll('.sheet .panel')].filter(x => x.getBoundingClientRect().height > 0), x = L[L.length - 1]; return !!x && x.getBoundingClientRect().top > innerHeight * .2; }), k = `${id}-${i + 1}`; if (bawah) POS.add(k); else POS.delete(k);
      await foto(k); if (h !== 'ok') { gagal++; console.log(id, i + 1, h); }
    }
    await c.close(); cp.execFileSync('python3', ['-c', `import glob,os\nfrom PIL import Image\nfor f in glob.glob('${tmp}/*.png'):\n    i=Image.open(f).convert('RGB'); n=os.path.basename(f)[:-4]; i.save('${out}/'+n+'.webp',quality=80,method=6)\n    if n.endswith('-utama'):\n        w=300; k=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS).crop((0,0,w,330)); k.save('${out}/'+n[:-6]+'-kios.webp',quality=78,method=6)\n    os.remove(f)`]); fs.writeFileSync(fp, JSON.stringify([...POS].sort())); console.log(id, 'selesai');
  }
  console.log(fs.readdirSync(out).length, 'berkas, gagal', gagal); await b.close(); srv.close(); process.exit();
});
