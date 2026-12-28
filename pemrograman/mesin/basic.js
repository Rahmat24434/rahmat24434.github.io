/* Penerjemah BASIC untuk Kodingku. Dialeknya mengikuti QBasic: tanpa nomor baris, ada SUB, FUNCTION, TYPE, SELECT CASE.
   jalankanBasic(kode, {masukan: [baris...], tulis: f(teks), gambar: f(perintah), batas: jumlah langkah}) -> {galat, baris} */
(function (G) {
'use strict';
class Galat extends Error { constructor(p, b) { super(p); this.baris = b; } }
class Berhenti extends Error {}
const ASLI = {}; const A = n => ASLI[n] || n;
const KUNCI = new Set('PRINT INPUT LINE LET IF THEN ELSE ELSEIF END FOR TO STEP NEXT WHILE WEND DO LOOP UNTIL EXIT SELECT CASE IS SUB FUNCTION CALL DIM SHARED AS CONST DATA READ RESTORE GOTO GOSUB RETURN REM SWAP TYPE MOD AND OR NOT XOR USING RANDOMIZE CLS SCREEN COLOR LOCATE PSET CIRCLE PAINT SLEEP STOP SYSTEM DECLARE BEEP REDIM STATIC ON ERROR RESUME INTEGER LONG SINGLE DOUBLE STRING BEEP SOUND WIDTH'.split(' '));
function pecah(kode) {
  for (const k in ASLI) delete ASLI[k];
  const t = []; let i = 0, b = 1, m; const awal = () => !t.length || t[t.length - 1].j === 'nl';
  const re = /[ \t\r]+|('.*)|("[^"\n]*"?)|(\d+\.?\d*(?:[eEdD][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[%&!#]?|(&[hH][0-9a-fA-F]+)|([A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)*[$%&!#]?)|(<=|>=|<>|=<|=>|[-+*\/\\^=<>(),;:?#.])|(\n)/y;
  while (i < kode.length) {
    re.lastIndex = i; m = re.exec(kode); if (!m) throw new Galat(`Tanda "${kode[i]}" tidak dikenal`, b); i = re.lastIndex;
    if (m[1]) continue;
    if (m[2] !== undefined) { if (m[2].length < 2 || !m[2].endsWith('"')) throw new Galat('Tanda kutip penutup belum ada', b); t.push({ j: 's', v: m[2].slice(1, -1), b }); }
    else if (m[3]) t.push({ j: awal() && /^\d+$/.test(m[3]) ? 'label' : 'n', v: Number(m[3].replace(/[dD]/, 'e')), b });
    else if (m[4]) t.push({ j: 'n', v: parseInt(m[4].slice(2), 16), b });
    else if (m[5]) {
      const u = m[5].toUpperCase();
      if (u === 'REM') { while (i < kode.length && kode[i] !== '\n') i++; continue; }
      if (u === 'DATA' ) { let q = i; while (q < kode.length && kode[q] !== '\n') q++; t.push({ j: 'data', v: kode.slice(i, q), b }); i = q; continue; }
      if (awal() && !KUNCI.has(u) && /^[ \t]*:(?!=)/.test(kode.slice(i))) { t.push({ j: 'label', v: u, b }); i += /^[ \t]*:/.exec(kode.slice(i))[0].length; t.push({ j: 'nl', b }); continue; }
      if (!KUNCI.has(u) && !ASLI[u]) ASLI[u] = m[5]; t.push({ j: KUNCI.has(u) ? 'k' : 'i', v: u, a: m[5], b });
    }
    else if (m[6]) t.push(m[6] === ':' ? { j: 'nl', v: ':', b } : { j: 'o', v: m[6] === '=<' ? '<=' : m[6] === '=>' ? '>=' : m[6], b });
    else if (m[7]) { t.push({ j: 'nl', b }); b++; }
  }
  t.push({ j: 'nl', b }, { j: 'habis', b }); return t;
}
const bulat = x => { const r = Math.round(x); return Math.abs(x % 1) === 0.5 && r % 2 ? r - 1 : r; };
const jenisNama = n => n.endsWith('$') ? 's' : /[%&]$/.test(n) ? 'i' : 'n';
const angka = x => { if (Number.isInteger(x) && Math.abs(x) < 1e15) return String(x); let s = String(Number(x.toPrecision(Math.abs(x) < 1e7 ? 7 : 15))); return s.replace(/^(-?)0\./, '$1.').replace('e', 'E'); };
const teksAngka = x => (x >= 0 ? ' ' : '') + angka(x);
const FN = {
  ABS: Math.abs, INT: Math.floor, FIX: Math.trunc, SIN: Math.sin, COS: Math.cos, TAN: Math.tan, ATN: Math.atan, EXP: Math.exp, SGN: Math.sign, CINT: bulat, CLNG: bulat, CSNG: x => x, CDBL: x => x,
  SQR(x) { if (x < 0) throw new Galat('Akar bilangan negatif tidak ada'); return Math.sqrt(x); }, LOG(x) { if (x <= 0) throw new Galat('LOG butuh bilangan lebih dari nol'); return Math.log(x); },
  LEN: s => String(s).length, 'LEFT$': (s, n) => s.slice(0, Math.max(0, bulat(n))), 'RIGHT$': (s, n) => n <= 0 ? '' : s.slice(-bulat(n)), 'MID$': (s, a, n) => s.substr(bulat(a) - 1, n === undefined ? undefined : bulat(n)),
  'UCASE$': s => s.toUpperCase(), 'LCASE$': s => s.toLowerCase(), 'STR$': teksAngka, VAL: s => { const m = /^\s*[-+]?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?/.exec(s); return m ? Number(m[0]) : 0; },
  'CHR$': n => String.fromCharCode(n), ASC(s) { if (!s) throw new Galat('ASC butuh teks yang ada isinya'); return s.charCodeAt(0); }, 'STRING$': (n, c) => (typeof c === 'number' ? String.fromCharCode(c) : c.slice(0, 1)).repeat(Math.max(0, bulat(n))), 'SPACE$': n => ' '.repeat(Math.max(0, bulat(n))),
  INSTR(a, b, c) { return c === undefined ? a.indexOf(b) + 1 : b.indexOf(c, a - 1) + 1; }, 'LTRIM$': s => s.replace(/^ +/, ''), 'RTRIM$': s => s.replace(/ +$/, ''), '_TRIM$': s => s.trim(), 'HEX$': n => (n >>> 0).toString(16).toUpperCase(), 'OCT$': n => (n >>> 0).toString(8),
};
const FTEKS = { LEN: 1, 'LEFT$': 1, 'RIGHT$': 1, 'MID$': 1, 'UCASE$': 1, 'LCASE$': 1, VAL: 1, ASC: 1, 'LTRIM$': 1, 'RTRIM$': 1 };
function pola(f, a) {            // PRINT USING
  let i = 0, k = 0, h = ''; const re = /\\( *)\\|(\+?)(\$\$|\*\*)?([#,]+)(?:\.(#+))?|&|!/y;
  while (i < f.length) {
    re.lastIndex = i; const m = re.exec(f); if (!m) { h += f[i++]; continue; }
    if (k >= a.length) return h; const v = a[k++]; i = re.lastIndex;
    if (m[0] === '&') h += v; else if (m[0] === '!') h += String(v)[0] || ' '; else if (m[1] !== undefined) h += String(v).slice(0, m[1].length + 2).padEnd(m[1].length + 2);
    else { const d = m[5] ? m[5].length : 0; let s = Math.abs(v).toFixed(d); if (m[4].includes(',')) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); if (m[3] === '$$') s = '$' + s; s = (v < 0 ? '-' : m[2] ? '+' : '') + s; h += s.padStart(m[0].length); }
    if (i >= f.length && k < a.length) i = 0;
  }
  return h;
}
function susun(kode) {
  const t = pecah(kode); let p = 0, blok = [], ini = null; const PROC = {}, TIPE = {}, DATA = [], SHARED = new Set(), utama = { nama: '', op: [], label: {}, par: [], arr: {} };
  const lihat = (n = 0) => t[p + n], ambil = () => t[p++], B = () => t[p].b, salah = s => { throw new Galat(s, t[p].b); };
  const adalah = (v, n = 0) => { const x = t[p + n]; return x && (x.j === 'k' || x.j === 'o' || x.j === 'i') && x.v === v; };
  const makan = v => adalah(v) ? (p++, true) : false;
  const nm = x => x.j === 'nl' ? 'akhir baris' : x.j === 'habis' ? 'akhir program' : x.j === 's' ? `"${x.v}"` : x.a || String(x.v);
  const perlu = v => { if (!makan(v)) salah(`Seharusnya ada ${v} sebelum ${nm(t[p])}`); };
  const akhir = () => { if (lihat().j !== 'nl' && lihat().j !== 'habis' && !adalah('ELSE')) salah(`"${nm(t[p])}" tidak seharusnya ada di sini`); };
  // daftar SUB dan FUNCTION dibaca dulu supaya bisa dipanggil sebelum ditulis
  for (let i = 0; i < t.length; i++) if (t[i].j === 'k' && (t[i].v === 'SUB' || t[i].v === 'FUNCTION') && !(i && t[i - 1].j === 'k' && ['END', 'EXIT', 'DECLARE'].includes(t[i - 1].v)) && t[i + 1] && t[i + 1].j === 'i') PROC[t[i + 1].v] = { nama: t[i + 1].v, fungsi: t[i].v === 'FUNCTION', op: [], label: {}, par: [], arr: {} };
  ini = utama; const emit = (f, b = B()) => { f.b = b; ini.op.push(f); return ini.op.length - 1; }; const disini = () => ini.op.length;
  // ---- ungkapan: menghasilkan fungsi (bingkai) => nilai, dengan .j = 's' atau 'n' bila tahu
  const U = (f, j) => { f.j = j; return f; };
  const jSama = (a, b, o) => { if (a.j && b.j && a.j !== b.j) salah(`Teks dan bilangan tidak bisa digabung dengan ${o}. Ubah dulu dengan STR$ atau VAL`); };
  const cek = (a, b, o, br) => { if (typeof a !== typeof b) throw new Galat(`Teks dan bilangan tidak bisa digabung dengan ${o}`, br); };
  function ung() { return xor(); }
  function dua(naik, tabel) { return () => { let a = naik(); while ((t[p].j === 'k' || t[p].j === 'o') && Object.prototype.hasOwnProperty.call(tabel, t[p].v)) { const o = ambil().v, br = B(), b = naik(), f = tabel[o]; jSama(a, b, o); const x = a; if ((a.j === 's' || b.j === 's') && !'+=<><=>='.includes(o)) salah(`Tanda ${o} hanya untuk bilangan`); a = U(k => { const l = x(k), r = b(k); cek(l, r, o, br); return f(l, r, br); }, o === '+' ? a.j : 'n'); } return a; }; }
  const bol = x => x ? -1 : 0;
  const pangkat = () => { let a = pokok(); while (makan('^')) { const x = a, b = tanda(); a = U(k => Math.pow(x(k), b(k)), 'n'); } return a; };
  const tanda = () => { if (makan('-')) { const a = tanda(); return U(k => -a(k), 'n'); } if (makan('+')) return tanda(); return pangkat(); };
  const nolb = (y, br) => { if (y === 0) throw new Galat('Tidak bisa membagi dengan nol', br); };
  const kali = dua(tanda, { '*': (a, b) => a * b, '/': (a, b, br) => (nolb(b, br), a / b) });
  const bagiB = dua(kali, { '\\': (a, b, br) => (nolb(bulat(b), br), Math.trunc(bulat(a) / bulat(b))) });
  const modulo = dua(bagiB, { MOD: (a, b, br) => (nolb(bulat(b), br), bulat(a) % bulat(b)) });
  const tambah = dua(modulo, { '+': (a, b) => a + b, '-': (a, b) => a - b });
  const banding = dua(tambah, { '=': (a, b) => bol(a === b), '<>': (a, b) => bol(a !== b), '<': (a, b) => bol(a < b), '>': (a, b) => bol(a > b), '<=': (a, b) => bol(a <= b), '>=': (a, b) => bol(a >= b) });
  const bukan = () => { if (makan('NOT')) { const a = bukan(); return U(k => ~a(k), 'n'); } return banding(); };
  const dan = dua(bukan, { AND: (a, b) => a & b }), atau = dua(dan, { OR: (a, b) => a | b }), xor = dua(atau, { XOR: (a, b) => a ^ b });
  function argumen() { const a = []; perlu('('); if (makan(')')) return a; do a.push(arg()); while (makan(',')); perlu(')'); return a; }
  // argumen: kalau berupa nama saja, kirim selnya (perubahan di dalam SUB ikut terlihat)
  function arg() {
    if (lihat().j === 'i' && [',', ')'].includes(lihat(1).v) && lihat(1).j === 'o' || lihat().j === 'i' && (lihat(1).j === 'nl')) { const n = lihat().v; if (!PROC[n] && !FN[n] && n !== 'RND' && n !== 'TIMER' && n !== 'DATE$' && n !== 'TIME$') { const s = sel(); return { sel: s, f: U(k => nilai(s(k)), s.j) }; } }
    if (lihat().j === 'i' && adalah('(', 1) && !PROC[lihat().v] && !FN[lihat().v]) { const q = p, n = lihat().v; if (adalah(')', 2)) { p += 3; return { larik: n, f: null }; } const s = sel(); if (adalah(',') || adalah(')') || lihat().j === 'nl') return { sel: s, f: U(k => nilai(s(k)), s.j) }; p = q; }
    return { f: ung() };
  }
  const nilai = c => c.v;
  const barisIni = () => t[Math.max(0, p - 1)].b;
  function sel() {                          // variabel, isi larik, atau isi TYPE: fungsi (bingkai) => sel {v}
    const x = ambil(); if (x.j !== 'i') { p--; salah(`Seharusnya ada nama variabel, bukan ${nm(x)}`); }
    const bagian = x.v.split('.'), n = bagian[0], sisa = bagian.slice(1), br = x.b; let f, idx = null;
    if (adalah('(')) { perlu('('); idx = []; do idx.push(ung()); while (makan(',')); perlu(')'); }
    while (makan('.')) sisa.push(ambil().v);
    if (idx) f = k => { const L = cariLarik(k, n, idx.length, br); return unsur(L, idx.map(g => bulat(g(k))), br, n); };
    else f = k => cariSel(k, n);
    if (!sisa.length) return U(f, idx ? (n.endsWith('$') ? 's' : undefined) : n.endsWith('$') ? 's' : undefined);
    return U(k => { let c = f(k); for (const s of sisa) { if (!c.v || typeof c.v !== 'object') throw new Galat(`${A(n)} bukan TYPE, jadi tidak punya bagian ${A(s)}`, br); c = c.v[s]; if (!c) throw new Galat(`Bagian ${A(s)} tidak ada di TYPE ini`, br); } return c; });
  }
  function pokok() {
    const x = lihat(), br = x.b;
    if (x.j === 'n') { p++; const v = x.v; return U(() => v, 'n'); } if (x.j === 'label') { p++; const v = x.v; return U(() => v, 'n'); } if (x.j === 's') { p++; const v = x.v; return U(() => v, 's'); }
    if (makan('(')) { const a = ung(); perlu(')'); return U(k => a(k), a.j); }
    if (x.j === 'k' && x.v === 'STRING') salah('Untuk mengulang huruf, tulis STRING$(jumlah, huruf)');
    if (x.j !== 'i') salah(`Seharusnya ada nilai, bukan ${nm(x)}`);
    if (x.v === 'RND') { p++; if (adalah('(')) argumen(); return U(k => k.G.acak(), 'n'); } if (x.v === 'TIMER') { p++; return U(() => (Date.now() / 1000) % 86400, 'n'); }
    if (x.v === 'DATE$') { p++; return U(() => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `${z(d.getMonth() + 1)}-${z(d.getDate())}-${d.getFullYear()}`; }, 's'); } if (x.v === 'TIME$') { p++; return U(() => new Date().toTimeString().slice(0, 8), 's'); }
    if (x.v === 'UBOUND' || x.v === 'LBOUND') { p++; perlu('('); const n = ambil().v; let d = null; if (makan('(')) perlu(')'); if (makan(',')) d = ung(); perlu(')'); return U(k => { const L = cariLarik(k, n, 0, br), i = d ? d(k) - 1 : 0; return x.v === 'UBOUND' ? L.dim[i][1] : L.dim[i][0]; }, 'n'); }
    if (FN[x.v]) {
      p++; const a = argumen().map(g => g.f), f = FN[x.v]; if (!a.length) salah(`${x.v} butuh nilai di dalam kurung`); if (FTEKS[x.v] && a[0].j === 'n' && x.v !== 'LEN') salah(`${x.v} butuh teks, bukan bilangan`); if (x.v === 'STR$' && a[0].j === 's') salah('STR$ butuh bilangan, bukan teks');
      return U(k => { const v = a.map(g => g(k)); if (FTEKS[x.v] && typeof v[0] !== 'string') throw new Galat(`${x.v} butuh teks, bukan bilangan`, br); try { return f(...v); } catch (e) { if (e instanceof Galat && !e.baris) e.baris = br; throw e; } }, x.v.endsWith('$') ? 's' : 'n');
    }
    if (PROC[x.v]) { const P = PROC[x.v]; if (!(ini === P && !adalah('(', 1))) { if (!P.fungsi) salah(`${x.a} adalah SUB, jadi tidak menghasilkan nilai`); p++; const a = adalah('(') ? argumen() : []; return U(k => panggil(k, P, a, br), x.v.endsWith('$') ? 's' : undefined); } }
    if (adalah('(', 1) && x.v.endsWith('$') && !ini.arr[x.v] && !utama.arr[x.v]) salah(`${x.a} belum dikenal`);
    const s = sel(); return U(k => nilai(s(k)), s.j);
  }
  // ---- perintah
  function tipe() { const x = ambil(); if (x.j === 'k') { const j = { INTEGER: 'i', LONG: 'i', SINGLE: 'n', DOUBLE: 'n', STRING: 's' }[x.v]; if (!j) { p--; salah(`${nm(x)} bukan nama tipe`); } if (j === 's' && makan('*')) ung(); return j; } if (x.j === 'i') { if (!TIPE[x.v]) { p--; salah(`TYPE ${x.a} belum dibuat`); } return TIPE[x.v]; } p--; salah('Seharusnya ada nama tipe setelah AS'); }
  function isiBlok(...henti) { while (true) { while (lihat().j === 'nl') p++; const x = lihat(); if (x.j === 'habis') { if (henti.length) { const b = blok[blok.length - 1]; throw new Galat(`${b.n} di baris ${b.b} belum ditutup dengan ${b.t}`, b.b); } return ''; } if (x.j === 'k') for (const h of henti) { const w = h.split(' '); if (w.every((v, i) => lihat(i).v === v && (lihat(i).j === 'k'))) return h; } if (henti.length === 0 && x.j === 'k' && ['NEXT', 'WEND', 'LOOP', 'ELSE', 'ELSEIF'].includes(x.v)) salah(`${x.v} tanpa pasangannya`); perintah(); } }
  function dalam(n, tt, f) { blok.push({ n, t: tt, b: barisIni() }); const r = f(); blok.pop(); return r; }
  const lompat = k => { k.pc = k.tuju; };
  function perintah() {
    const x = lihat(), br = x.b;
    if (x.j === 'label') { p++; ini.label[String(x.v)] = disini(); return; }
    if (x.j === 'data') { p++; for (const m of x.v.matchAll(/\s*(?:"([^"]*)"|([^,]*))\s*(?:,|$)/g)) if (m[0]) DATA.push(m[1] !== undefined ? m[1] : m[2].trim()); return; }
    if (x.j === 'o' && x.v === '?') { p++; return cetak(br); }
    if (x.j === 'i') {
      if (PROC[x.v] && !PROC[x.v].fungsi) { p++; let a; if (adalah('(')) { a = argumen(); } else { a = []; if (lihat().j !== 'nl' && !adalah('ELSE')) do a.push(arg()); while (makan(',')); } akhir(); const P = PROC[x.v]; if (a.length !== P.n && P.n !== undefined) salah(`${x.a} butuh ${P.n} masukan, tetapi diberi ${a.length}`); emit(k => { panggil(k, P, a, br); }, br); return; }
      return isi(br);
    }
    if (x.j !== 'k') salah(`${nm(x)} tidak bisa berada di awal baris`);
    p++;
    switch (x.v) {
      case 'PRINT': return cetak(br);
      case 'LET': return isi(br);
      case 'INPUT': return masuk(br, false);
      case 'LINE': if (makan('INPUT')) return masuk(br, true); return garis(br);
      case 'IF': return jika(br);
      case 'FOR': return dalam('FOR', 'NEXT', () => {
        const c = sel(); perlu('='); const a = ung(); perlu('TO'); const z = ung(), s = makan('STEP') ? ung() : null; akhir(); const kunci = Symbol(), L = { exit: [], j: 'FOR' }; ini.lup = [...(ini.lup || []), L];
        emit(k => { const v = a(k), e = z(k), st = s ? s(k) : 1; if (typeof v !== 'number' || typeof e !== 'number') throw new Galat('FOR butuh bilangan', br); c(k).v = v; k[kunci] = [e, st]; }, br);
        const atas = emit(k => { const [e, st] = k[kunci]; if (st >= 0 ? c(k).v > e + 1e-12 : c(k).v < e - 1e-12) k.pc = keluar; }, br); let keluar = 0;
        isiBlok('NEXT'); p++; if (lihat().j === 'i') { sel(); if (adalah(',')) salah('Tutup setiap FOR dengan NEXT sendiri'); }
        emit(k => { const s2 = c(k); s2.v += k[kunci][1]; k.pc = atas; }, br); keluar = disini(); L.exit.forEach(o => { o.t = keluar; }); ini.lup.pop();
      });
      case 'WHILE': return dalam('WHILE', 'WEND', () => { const s = ung(); akhir(); let keluar = 0; const L = { exit: [], j: 'WHILE' }; ini.lup = [...(ini.lup || []), L]; const atas = emit(k => { if (!s(k)) k.pc = keluar; }, br); isiBlok('WEND'); p++; emit(k => { k.pc = atas; }, br); keluar = disini(); L.exit.forEach(o => { o.t = keluar; }); ini.lup.pop(); });
      case 'DO': return dalam('DO', 'LOOP', () => {
        let w = null; if (adalah('WHILE') || adalah('UNTIL')) { w = ambil().v; } const s = w ? ung() : null; akhir(); let keluar = 0; const L = { exit: [], j: 'DO' }; ini.lup = [...(ini.lup || []), L];
        const atas = disini(); if (s) emit(k => { if (!s(k) === (w === 'WHILE')) k.pc = keluar; }, br); isiBlok('LOOP'); p++; const b2 = barisIni(); let w2 = null; if (adalah('WHILE') || adalah('UNTIL')) w2 = ambil().v; const s2 = w2 ? ung() : null;
        emit(k => { if (!s2 || (w2 === 'WHILE') === !!s2(k)) k.pc = atas; }, b2); keluar = disini(); L.exit.forEach(o => { o.t = keluar; }); ini.lup.pop();
      });
      case 'EXIT': {
        const w = ambil().v; if (w === 'SUB' || w === 'FUNCTION') { emit(k => { k.pc = 1e9; }, br); return; }
        const L = (ini.lup || []).filter(q => q.j === w).pop(); if (!L) { p--; salah(`EXIT ${w} hanya bisa dipakai di dalam ${w}`); } const o = { t: 0 }; L.exit.push(o); emit(k => { k.pc = o.t; }, br); return;
      }
      case 'SELECT': return dalam('SELECT CASE', 'END SELECT', () => pilih(br));
      case 'GOTO': case 'GOSUB': { const l = String(ambil().v), P = ini; if (x.v === 'GOTO') emit(k => { k.pc = tujuan(P, l, br); }, br); else emit(k => { k.balik.push(k.pc); k.pc = tujuan(P, l, br); }, br); return; }
      case 'RETURN': emit(k => { if (!k.balik.length) throw new Galat('RETURN tanpa GOSUB', br); k.pc = k.balik.pop(); }, br); return;
      case 'DIM': case 'REDIM': case 'STATIC': { const sh = makan('SHARED'); do {
        const n = ambil(); if (n.j !== 'i') { p--; salah('Seharusnya ada nama setelah DIM'); } let d = null;
        if (makan('(')) { d = []; if (!adalah(')')) do { const a = ung(); d.push(makan('TO') ? [a, ung()] : [() => 0, a]); } while (makan(',')); perlu(')'); ini.arr[n.v] = 1; }
        const tp = makan('AS') ? tipe() : jenisNama(n.v); if (sh || ini === utama) { /* nama bersama */ } if (sh) SHARED.add(n.v);
        emit(k => { const w = d ? { dim: d.map(([a, z]) => [bulat(a(k)), bulat(z(k))]), tp, isi: new Map() } : { v: baru(tp), tp }; if (d) k.arr.set(n.v, w); else if (x.v !== 'STATIC' || !k.v.has(n.v)) k.v.set(n.v, w); }, br);
      } while (makan(',')); return; }
      case 'SHARED': do { const n = ambil().v; if (makan('(')) perlu(')'); SHARED.add(n); if (makan('AS')) tipe(); } while (makan(',')); return;
      case 'CONST': do { const n = ambil().v; perlu('='); const a = ung(); SHARED.add(n); emit(k => { k.G.dasar.v.set(n, { v: a(k), tp: typeof a(k) === 'string' ? 's' : 'n', tetap: true }); }, br); } while (makan(',')); return;
      case 'READ': do { const s = sel(); emit(k => { if (k.G.dt >= DATA.length) throw new Galat('Isi DATA sudah habis dibaca', br); const c = s(k), v = DATA[k.G.dt++]; taruh(c, typeof c.v === 'string' ? v : FN.VAL(v), br); }, br); } while (makan(',')); return;
      case 'RESTORE': if (lihat().j === 'i' || lihat().j === 'n') p++; emit(k => { k.G.dt = 0; }, br); return;
      case 'SWAP': { const a = sel(); perlu(','); const b = sel(); emit(k => { const c = a(k), d = b(k), v = c.v; c.v = d.v; d.v = v; }, br); return; }
      case 'CALL': { const n = ambil(); if (!PROC[n.v]) { p--; salah(`SUB ${n.a} tidak ada`); } const a = adalah('(') ? argumen() : []; const P = PROC[n.v]; emit(k => { panggil(k, P, a, br); }, br); return; }
      case 'TYPE': { const n = ambil().v, T = TIPE[n] = { nama: n, isi: [] }; while (true) { while (lihat().j === 'nl') p++; if (lihat().j === 'habis') salah('TYPE belum ditutup dengan END TYPE'); if (adalah('END') && adalah('TYPE', 1)) { p += 2; return; } const f = ambil().v; perlu('AS'); T.isi.push([f, tipe()]); } }
      case 'DECLARE': while (lihat().j !== 'nl') p++; return;
      case 'SUB': case 'FUNCTION': {
        if (ini !== utama) salah(`${x.v} tidak bisa dibuat di dalam ${A(ini.nama)}`); const n = ambil(), P = PROC[n.v]; ini = P; P.b = br;
        if (makan('(')) { if (!makan(')')) { do { const q = ambil(); let larik = false; if (makan('(')) { perlu(')'); larik = true; P.arr[q.v] = 1; } P.par.push({ n: q.v, larik, tp: makan('AS') ? tipe() : jenisNama(q.v) }); } while (makan(',')); perlu(')'); } } if (makan('AS')) P.tp = tipe(); makan('STATIC'); P.n = P.par.length;
        dalam(x.v, 'END ' + x.v, () => { isiBlok('END ' + x.v); p += 2; }); ini = utama; return;
      }
      case 'END': if (lihat().j === 'nl' || lihat().j === 'habis') { emit(() => { throw new Berhenti(); }, br); return; } salah(`END ${nm(lihat())} tanpa pasangannya`); break;
      case 'STOP': case 'SYSTEM': emit(() => { throw new Berhenti(); }, br); return;
      case 'RANDOMIZE': { if (makan('TIMER') || lihat().j === 'nl') return; const a = ung(); emit(k => { k.G.benih = Math.abs(Math.trunc(a(k))) || 1; }, br); return; }
      case 'SLEEP': case 'BEEP': case 'SOUND': case 'WIDTH': while (lihat().j !== 'nl' && !adalah('ELSE')) p++; return;
      case 'CLS': emit(k => k.G.gambar({ o: 'cls' }), br); return;
      case 'SCREEN': { const a = ung(); while (makan(',')) if (lihat().j !== 'nl' && !adalah(',')) ung(); emit(k => { k.G.gambar({ o: 'screen', m: a(k) }); k.G.warna = 15; }, br); return; }
      case 'COLOR': { const a = ung(); while (makan(',')) ung(); emit(k => { k.G.warna = a(k); }, br); return; }
      case 'LOCATE': { const a = ung(), b = makan(',') ? ung() : null; emit(k => { const G = k.G; G.gambar({ o: 'locate', y: a(k), x: b ? b(k) : 1 }); }, br); return; }
      case 'PSET': { const [a, b] = titik(), c = makan(',') ? ung() : null; emit(k => { const G = k.G; G.px = a(k); G.py = b(k); G.gambar({ o: 'pset', x: G.px, y: G.py, w: c ? c(k) : G.warna }); }, br); return; }
      case 'CIRCLE': { const [a, b] = titik(); perlu(','); const r = ung(), c = makan(',') && lihat().j !== 'nl' ? ung() : null; emit(k => { const G = k.G; G.px = a(k); G.py = b(k); G.gambar({ o: 'circle', x: G.px, y: G.py, r: r(k), w: c ? c(k) : G.warna }); }, br); return; }
      case 'PAINT': { const [a, b] = titik(), c = makan(',') ? ung() : null, d = makan(',') ? ung() : null; emit(k => k.G.gambar({ o: 'paint', x: a(k), y: b(k), w: c ? c(k) : k.G.warna, t: d ? d(k) : c ? c(k) : k.G.warna }), br); return; }
      case 'ON': { perlu('ERROR'); perlu('GOTO'); const l = String(ambil().v), P = ini; emit(k => { k.G.tangkap = l === '0' ? null : { P, l, k }; }, br); return; }
      case 'RESUME': { const n = makan('NEXT'); emit(k => { if (!k.G.di) throw new Galat('RESUME tanpa kesalahan', br); k.pc = k.G.di + (n ? 1 : 0); k.G.di = 0; }, br); return; }
      default: p--; salah(`${x.v} tidak bisa berada di awal baris`);
    }
  }
  function titik() { perlu('('); const a = ung(); perlu(','); const b = ung(); perlu(')'); return [a, b]; }
  function garis(br) { const a = adalah('(') ? titik() : null; perlu('-'); const b = titik(); let c = null, m = ''; if (makan(',')) { if (!adalah(',')) c = ung(); if (makan(',')) m = ambil().v; } emit(k => { const G = k.G, x1 = a ? a[0](k) : G.px || 0, y1 = a ? a[1](k) : G.py || 0; G.px = b[0](k); G.py = b[1](k); G.gambar({ o: 'line', x1, y1, x2: G.px, y2: G.py, w: c ? c(k) : G.warna, m }); }, br); }
  function isi(br) { const P = ini, q = lihat().v, hasil = P.fungsi && q === P.nama && !adalah('(', 1), s = hasil ? (p++, k => k.hasil) : sel(); if (!adalah('=')) { p--; const n = t[p]; if (n.j === 'i' && !adalah('(', 1)) { p++; salah(`"${n.a}" bukan perintah yang dikenal`); } p++; salah('Seharusnya ada tanda ='); } p++; const a = ung(); akhir(); if (s.j === 's' && a.j === 'n') { p--; salah('Variabel berakhiran $ hanya untuk teks'); } emit(k => { taruh(s(k), a(k), br); }, br); }
  function cetak(br) {
    if (makan('USING')) { const f = ung(); if (!makan(';')) perlu(','); const a = []; let nl = true; while (lihat().j !== 'nl' && !adalah('ELSE')) { a.push(ung()); nl = true; if (makan(';') || makan(',')) nl = false; else break; } emit(k => { k.G.cetak(pola(f(k), a.map(g => g(k))) + (nl ? '\n' : '')); }, br); return; }
    const a = []; let nl = true;
    while (lihat().j !== 'nl' && lihat().j !== 'habis' && !adalah('ELSE')) {
      if (makan(';')) { nl = false; continue; } if (makan(',')) { a.push(k => { const s = 14 - (k.G.kol % 14); k.G.cetak(' '.repeat(s)); }); nl = false; continue; }
      if (lihat().j === 'i' && (lihat().v === 'TAB' || lihat().v === 'SPC') && adalah('(', 1)) { const n = ambil().v; perlu('('); const g = ung(); perlu(')'); a.push(k => { const v = bulat(g(k)); if (n === 'SPC') k.G.cetak(' '.repeat(Math.max(0, v))); else { if (k.G.kol >= v) k.G.cetak('\n'); k.G.cetak(' '.repeat(Math.max(0, v - 1 - k.G.kol))); } }); nl = false; continue; }
      const g = ung(); a.push(k => { const v = g(k); if (typeof v === 'object') throw new Galat('TYPE tidak bisa ditampilkan langsung', br); k.G.cetak(typeof v === 'number' ? teksAngka(v) + ' ' : v); }); nl = true;
    }
    akhir(); emit(k => { for (const g of a) g(k); if (nl) k.G.cetak('\n'); }, br);
  }
  function masuk(br, penuh) {
    makan(';'); let tanya = null, tt = !penuh; if (lihat().j === 's' && (adalah(';', 1) || adalah(',', 1))) { tanya = ambil().v; tt = ambil().v === ';' && !penuh; } const s = []; do s.push(sel()); while (makan(',')); akhir();
    emit(k => { const G = k.G; if (tanya !== null) G.cetak(tanya); if (tt) G.cetak('? '); const b = G.baca(br); if (tanya !== null || tt) G.kol = 0; if ((tanya !== null && tanya !== '') || tt) G.cetak('\n'); if (penuh) { taruh(s[0](k), b, br); return; }
      const a = s.length > 1 ? b.split(',') : [b]; s.forEach((f, i) => { const c = f(k), v = (a[i] === undefined ? '' : a[i]).trim(); taruh(c, typeof c.v === 'string' ? v : FN.VAL(v), br); }); }, br);
  }
  function jika(br) {
    const s = ung(); let gagal = 0, usai = 0; if (!makan('THEN')) { if (adalah('GOTO')) { /* IF x GOTO y */ } else salah('IF butuh THEN'); }
    const cekk = f => emit(k => { if (!f(k)) k.pc = gagal; }, br);
    if (lihat().j !== 'nl') {              // satu baris
      let g1 = 0, g2 = 0; emit(k => { if (!s(k)) k.pc = g1; }, br); const satu = () => { do { if (lihat().j === 'label' || lihat().j === 'n') { const l = String(ambil().v), P = ini; emit(k => { k.pc = tujuan(P, l, br); }, br); } else perintah(); } while (lihat().j === 'nl' && lihat().v === ':' && p++ >= 0 && lihat().j !== 'nl'); };
      satu(); if (makan('ELSE')) { emit(k => { k.pc = g2; }, br); g1 = disini(); satu(); g2 = disini(); } else g1 = disini(); return;
    }
    return dalam('IF', 'END IF', () => {
      const akh = { t: 0 }; let g = { t: 0 }, q = g; emit(k => { if (!s(k)) k.pc = q.t; }, br); let h;
      while (true) {
        h = isiBlok('ELSEIF', 'ELSE', 'END IF'); if (h === 'END IF') { p += 2; g.t = disini(); break; }
        emit(k => { k.pc = akh.t; }, B()); g.t = disini(); p++;
        if (h === 'ELSE') { if (adalah('IF')) salah('Tulis ELSEIF tanpa spasi'); isiBlok('END IF'); p += 2; break; }
        const s2 = ung(), b2 = barisIni(); perlu('THEN'); const g2 = { t: 0 }; g = g2; emit(k => { if (!s2(k)) k.pc = g2.t; }, b2);
      }
      akh.t = disini();
    });
  }
  function pilih(br) {
    perlu('CASE'); const s = ung(), kunci = Symbol(); akhir(); emit(k => { k[kunci] = s(k); }, br); const akh = { t: 0 }; let g = null; while (lihat().j === 'nl') p++;
    while (true) {
      const h = isiBlok('CASE', 'END SELECT'); if (h === 'END SELECT') { p += 2; if (g) g.t = disini(); break; }
      if (g) { emit(k => { k.pc = akh.t; }, B()); g.t = disini(); } const b2 = B(); p++; const gg = g = { t: 0 };
      if (makan('ELSE')) { continue; }
      const c = []; do { if (makan('IS')) { const o = ambil().v, a = ung(); c.push((v, k) => { const w = a(k); return { '=': v === w, '<>': v !== w, '<': v < w, '>': v > w, '<=': v <= w, '>=': v >= w }[o]; }); } else { const a = ung(); if (makan('TO')) { const z = ung(); c.push((v, k) => v >= a(k) && v <= z(k)); } else c.push((v, k) => v === a(k)); } } while (makan(',')); akhir();
      emit(k => { const v = k[kunci]; if (!c.some(f => f(v, k))) k.pc = gg.t; }, b2);
    }
    akh.t = disini();
  }
  function tujuan(P, l, br) { if (!(l in P.label)) throw new Galat(`Label ${A(l)} tidak ada`, br); return P.label[l]; }
  // ---- saat berjalan
  const baru = tp => tp === 's' ? '' : tp && typeof tp === 'object' ? Object.fromEntries(tp.isi.map(([n, q]) => [n, { v: baru(q), tp: q }])) : 0;
  const salin = v => v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([n, c]) => [n, { v: salin(c.v), tp: c.tp }])) : v;
  function taruh(c, v, br) { if (c.tetap) throw new Galat('Nilai CONST tidak bisa diubah', br); if (typeof c.v !== typeof v) throw new Galat(typeof c.v === 'string' ? 'Variabel ini untuk teks, tetapi diisi bilangan' : 'Variabel ini untuk bilangan, tetapi diisi teks', br); c.v = c.tp === 'i' ? bulat(v) : typeof v === 'object' ? salin(v) : v; }
  function cariSel(k, n) { let c = k.v.get(n); if (c) return c; const D = k.G.dasar; if (k !== D && SHARED.has(n) && (c = D.v.get(n))) return c; c = { v: baru(jenisNama(n)), tp: jenisNama(n) }; k.v.set(n, c); return c; }
  function cariLarik(k, n, d, br) { let L = k.arr.get(n) || (SHARED.has(n) && k.G.dasar.arr.get(n)); if (!L) { if (!d) throw new Galat(`Larik ${A(n)} belum dibuat dengan DIM`, br); L = { dim: Array.from({ length: d }, () => [0, 10]), tp: jenisNama(n), isi: new Map() }; k.arr.set(n, L); } return L; }
  function unsur(L, i, br, n) { if (i.length !== L.dim.length) throw new Galat(`Larik ${A(n)} punya ${L.dim.length} nomor urut`, br); i.forEach((x, q) => { if (x < L.dim[q][0] || x > L.dim[q][1]) throw new Galat(`Nomor ${x} di luar batas larik ${A(n)} (${L.dim[q][0]} sampai ${L.dim[q][1]})`, br); }); const key = i.join(); let c = L.isi.get(key); if (!c) L.isi.set(key, c = { v: baru(L.tp), tp: L.tp }); return c; }
  function panggil(k, P, a, br) {
    if (a.length !== P.par.length) throw new Galat(`${A(P.nama)} butuh ${P.par.length} masukan, tetapi diberi ${a.length}`, br); const G = k.G; if (++G.dalam > 1500) throw new Galat(`${A(P.nama)} memanggil dirinya sendiri tanpa berhenti`, br);
    const f = bingkai(G); P.par.forEach((q, i) => { const g = a[i]; if (q.larik) { if (!g.larik) throw new Galat(`Masukan ke-${i + 1} harus berupa larik`, br); f.arr.set(q.n, cariLarik(k, g.larik, 0, br)); return; } if (g.larik) throw new Galat(`Masukan ke-${i + 1} tidak boleh berupa larik`, br); const v = g.f(k); if (typeof v !== typeof baru(q.tp)) throw new Galat(typeof v === 'string' ? `Masukan ke-${i + 1} harus bilangan, bukan teks` : `Masukan ke-${i + 1} harus teks, bukan bilangan`, br); if (g.sel && !(q.tp === 'i' && g.sel(k).tp !== 'i')) f.v.set(q.n, g.sel(k)); else f.v.set(q.n, { v: q.tp === 'i' ? bulat(v) : v, tp: q.tp }); });
    if (P.fungsi) { const tp = P.tp || jenisNama(P.nama); f.hasil = { v: baru(tp), tp }; } laju(P, f); G.dalam--; return P.fungsi ? f.hasil.v : undefined;
  }
  const bingkai = G => ({ G, v: new Map(), arr: new Map(), pc: 0, balik: [] });
  function laju(P, k) {
    const op = P.op, G = k.G;
    while (k.pc < op.length) {
      const o = op[k.pc++]; if (--G.sisa < 0) throw new Galat('Program berjalan terlalu lama. Periksa pengulangannya, mungkin tidak pernah berhenti', o.b);
      try { o(k); } catch (e) { if (e instanceof Berhenti) throw e; if (e instanceof RangeError) throw new Galat('Panggilan SUB atau FUNCTION terlalu dalam', o.b); if (!(e instanceof Galat)) throw e; if (e.baris === undefined) e.baris = o.b; if (G.tangkap && G.tangkap.P === P && G.tangkap.k === k && !G.di) { G.di = k.pc - 1; k.pc = tujuan(P, G.tangkap.l, o.b); } else throw e; }
    }
  }
  isiBlok();
  return opsi => {
    const kol = { v: 0 }, masukan = (opsi.masukan || []).slice(); const GG = { sisa: opsi.batas || 2e7, dalam: 0, dt: 0, warna: 15, benih: opsi.benih || (Date.now() % 1e9) + 1, kol: 0, gambar: opsi.gambar || (() => {}),
      acak() { let b = GG.benih = (GG.benih + 0x6D2B79F5) | 0; b = Math.imul(b ^ (b >>> 15), 1 | b); b = (b + Math.imul(b ^ (b >>> 7), 61 | b)) ^ b; return ((b ^ (b >>> 14)) >>> 0) / 4294967296; },
      cetak(s) { const i = s.lastIndexOf('\n'); GG.kol = i < 0 ? GG.kol + s.length : s.length - i - 1; opsi.tulis(s); },
      baca(br) { if (!masukan.length) throw new Galat('Program meminta masukan, tetapi masukannya sudah habis', br); return masukan.shift().replace(/\r$/, ''); } };
    const k = bingkai(GG); GG.dasar = k; laju(utama, k);
  };
}
function jalankanBasic(kode, opsi) {
  try { susun(kode)(opsi); return { galat: null }; }
  catch (e) { if (e instanceof Berhenti) return { galat: null }; if (e instanceof Galat) return { galat: e.message, baris: e.baris }; return { galat: 'Penerjemah BASIC berhenti: ' + (e && e.message || e), baris: 0 }; }
}
G.jalankanBasic = jalankanBasic; if (typeof module !== 'undefined') module.exports = { jalankanBasic };
})(typeof self !== 'undefined' ? self : globalThis);
