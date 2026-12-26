// Mengukur unduhan (gzip), kerja CPU, dan RAM tiap halaman saat pertama dibuka, dengan CPU diperlambat 4x seperti HP murah.
const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs'),zlib=require('zlib');
const [,,bag='0',dari='2',batas='9999']=process.argv;
const U=Object.keys(JSON.parse(fs.readFileSync('/home/claude/hub/aset/katalog.json','utf8'))).concat(['/','/alatku/','/hitungku/','/siapcpns/','/cvku/','/suratku/','/psikotesku/']).filter((x,i)=>i%+dari===+bag).slice(0,+batas);
const G={};const TEKS=/text|javascript|json|svg|xml|wasm|manifest/;
(async()=>{const o={};const L=()=>chromium.launch({args:['--no-proxy-server','--host-resolver-rules=MAP urusanku.id 127.0.0.1:8443, MAP * ~NOTFOUND','--disable-features=SpareRendererForSitePerProcess','--no-sandbox']});
let b=await L(),n=0;
async function pss(br){const s=await br.newBrowserCDPSession();const {processInfo}=await s.send('SystemInfo.getProcessInfo');await s.detach();let t=0;for(const p of processInfo)if(p.type==='renderer'){try{t+=+/^Pss:\s+(\d+)/m.exec(fs.readFileSync('/proc/'+p.id+'/smaps_rollup','utf8'))[1]}catch(e){}}return t/1024}
const c0=await b.newContext();const p0=await c0.newPage();await p0.goto('about:blank');await p0.waitForTimeout(500);const dasar=await pss(b);await c0.close();console.log('dasar',dasar.toFixed(1),U.length);
for(const u of U){if(n&&n%60===0){await b.close();b=await L()}n++;
 try{const c=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,ignoreHTTPSErrors:true,serviceWorkers:'block'});const p=await c.newPage();let kb=0,jml=0;const tg=[];
 p.on('response',r=>{const a=r.url().split('?')[0];if(!a.startsWith('https://urusanku.id')||r.status()>=300)return;jml++;if(G[a]!=null){kb+=G[a];return}tg.push(r.body().then(x=>{const t=r.headers()['content-type']||'';G[a]=TEKS.test(t)?zlib.gzipSync(x).length:x.length;kb+=G[a]}).catch(()=>0))});
 const s=await c.newCDPSession(p);await s.send('Performance.enable');await s.send('Emulation.setCPUThrottlingRate',{rate:4});
 await p.goto('https://urusanku.id'+u,{waitUntil:'load',timeout:30000});await p.waitForTimeout(700);await Promise.all(tg);
 const m=Object.fromEntries((await s.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));const r=await pss(b);
 o[u]=[Math.round(kb/1024),Math.round(m.TaskDuration*1000),Math.round(m.JSHeapUsedSize/1048576*10)/10,Math.max(0,Math.round(r-dasar)),jml];await c.close()}catch(e){o[u]=[0,0,0,0,0,e.message.slice(0,60)]}
 if(n%50===0){fs.writeFileSync('/home/claude/work/berat_'+bag+'.json',JSON.stringify(o));console.log(n,u,JSON.stringify(o[u]))}}
fs.writeFileSync('/home/claude/work/berat_'+bag+'.json',JSON.stringify(o));await b.close();console.log('selesai',n)})()
