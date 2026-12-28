/* Komputer kecil untuk belajar assembly x86-64 (gaya NASM, Linux) di Kodingku. Isinya sebagian kecil perintah prosesor asli:
   cukup untuk pelajaran di sini. new Rakitan(kode, masukan) lalu .maju() satu perintah atau .habiskan(). */
(function (G) {
'use strict';
class Galat extends Error { constructor(p, b) { super(p); this.baris = b; } }
const R64 = 'rax rcx rdx rbx rsp rbp rsi rdi r8 r9 r10 r11 r12 r13 r14 r15'.split(' '), REG = {};
R64.forEach((n, i) => { REG[n] = [i, 8]; });
'eax ecx edx ebx esp ebp esi edi'.split(' ').forEach((n, i) => { REG[n] = [i, 4]; }); 'ax cx dx bx sp bp si di'.split(' ').forEach((n, i) => { REG[n] = [i, 2]; });
'al cl dl bl spl bpl sil dil'.split(' ').forEach((n, i) => { REG[n] = [i, 1]; }); 'ah ch dh bh'.split(' ').forEach((n, i) => { REG[n] = [i, 1, 1]; });
for (let i = 8; i < 16; i++) { REG['r' + i + 'd'] = [i, 4]; REG['r' + i + 'w'] = [i, 2]; REG['r' + i + 'b'] = [i, 1]; }
const UK = { byte: 1, word: 2, dword: 4, qword: 8 }, DAT = { db: 1, dw: 2, dd: 4, dq: 8 }, RES = { resb: 1, resw: 2, resd: 4, resq: 8 };
const M = { 1: 0xFFn, 2: 0xFFFFn, 4: 0xFFFFFFFFn, 8: 0xFFFFFFFFFFFFFFFFn }, TT = { 1: 0x80n, 2: 0x8000n, 4: 0x80000000n, 8: 0x8000000000000000n };
const sgn = (v, u) => BigInt.asIntN(u * 8, v);
const SY = { e: f => f.Z, z: f => f.Z, ne: f => !f.Z, nz: f => !f.Z, l: f => f.S !== f.O, nge: f => f.S !== f.O, ge: f => f.S === f.O, nl: f => f.S === f.O, le: f => f.Z || f.S !== f.O, ng: f => f.Z || f.S !== f.O, g: f => !f.Z && f.S === f.O, nle: f => !f.Z && f.S === f.O,
  b: f => f.C, c: f => f.C, nae: f => f.C, ae: f => !f.C, nb: f => !f.C, nc: f => !f.C, be: f => f.C || f.Z, na: f => f.C || f.Z, a: f => !f.C && !f.Z, nbe: f => !f.C && !f.Z, s: f => f.S, ns: f => !f.S, o: f => f.O, no: f => !f.O };
const N_OP = { mov: 2, movzx: 2, movsx: 2, movsxd: 2, lea: 2, add: 2, sub: 2, adc: 2, sbb: 2, and: 2, or: 2, xor: 2, cmp: 2, test: 2, shl: 2, sal: 2, shr: 2, sar: 2, xchg: 2, inc: 1, dec: 1, neg: 1, not: 1, mul: 1, imul: [1, 2, 3], div: 1, idiv: 1, push: 1, pop: 1, call: 1, jmp: 1, loop: 1, ret: 0, syscall: 0, nop: 0, cqo: 0, cdq: 0, leave: 0, cld: 0 };
function potong(s, b) {                    // pisah operand dengan koma di luar kutip dan kurung
  const r = []; let k = '', q = '', d = 0;
  for (const c of s) { if (q) { k += c; if (c === q) q = ''; continue; } if (c === '"' || c === "'" || c === '`') { q = c; k += c; } else if (c === '[' || c === '(') { d++; k += c; } else if (c === ']' || c === ')') { d--; k += c; } else if (c === ',' && !d) { r.push(k.trim()); k = ''; } else k += c; }
  if (q) throw new Galat('Tanda kutip penutup belum ada', b); if (k.trim() || r.length) r.push(k.trim()); return r;
}
function tanpaKomentar(s) { let q = ''; for (let i = 0; i < s.length; i++) { const c = s[i]; if (q) { if (c === q) q = ''; } else if (c === '"' || c === "'" || c === '`') q = c; else if (c === ';') return s.slice(0, i); } return s; }
class Rakitan {
  constructor(kode, masukan) {
    this.masukan = new TextEncoder().encode(masukan || ''); this.mi = 0; this.keluar = []; this.kode = null; this.langkah = 0; this.berubah = new Set();
    this.r = new BigUint64Array(16); this.f = { Z: false, S: false, C: false, O: false }; this.rakit(String(kode).replace(/\r/g, '')); this.r[4] = this.dasarTumpuk + BigInt(this.tumpuk.length - 64);
  }
  rakit(kode) {
    const L = kode.split('\n'), data = [], sim = this.sim = {}, ins = this.ins = []; let bag = '.text', induk = '', bss = 0, tunda = []; const DB = 0x402000; this.awalan = null;
    const daftar = (n, v, b) => { const k = n.startsWith('.') ? induk + n : n; if (k in sim) throw new Galat(`Nama ${n} dipakai dua kali`, b); sim[k] = v; if (!n.startsWith('.')) induk = n; };
    // putaran pertama: ukuran dan alamat
    L.forEach((asli, i) => {
      const b = i + 1; let s = tanpaKomentar(asli).trim(); if (!s) return; let m;
      if ((m = /^(?:section|segment)\s+(\.\w+)/i.exec(s))) { bag = m[1].toLowerCase(); if (!['.text', '.data', '.bss', '.rodata'].includes(bag)) throw new Galat(`Bagian ${m[1]} tidak dikenal`, b); return; }
      if ((m = /^(global|extern|default|bits)\b\s*(.*)/i.exec(s))) { if (/^extern$/i.test(m[1])) throw new Galat('extern belum bisa dipakai di sini', b); return; }
      const alamat = () => bag === '.text' ? { ins: ins.length } : bag === '.bss' ? { bss } : { data: data.length };
      if ((m = /^([A-Za-z_.][\w.]*)\s*:\s*(.*)$/.exec(s))) { daftar(m[1], alamat(), b); s = m[2]; if (!s) return; }
      if ((m = /^([A-Za-z_.][\w.]*)\s+equ\s+(.+)$/i.exec(s))) { daftar(m[1], { equ: m[2], di: data.length, induk }, b); return; }
      if ((m = /^([A-Za-z_.][\w.]*)\s+((?:times\s+.+?\s+)?(?:d[bwdq]|res[bwdq])\b.*)$/i.exec(s)) && !/^times$/i.test(m[1])) { daftar(m[1], alamat(), b); s = m[2]; }
      let ulang = 1; if ((m = /^times\s+(\d+)\s+(.*)$/i.exec(s))) { ulang = +m[1]; s = m[2]; }
      m = /^(\S+)\s*(.*)$/.exec(s); const p = m[1].toLowerCase(), sisa = m[2];
      if (DAT[p]) {
        if (bag === '.bss') throw new Galat(`${p} tidak bisa berada di .bss. Pakai ${p.replace('d', 'res')} atau pindahkan ke .data`, b); if (bag === '.text') throw new Galat(`Data sebaiknya berada di section .data`, b); if (!sisa) throw new Galat(`${p} butuh isi`, b);
        for (let u = 0; u < ulang; u++) for (const o of potong(sisa, b)) { if (/^(['"`]).*\1$/.test(o) && (o.length > 3 || p === 'db')) { const y = new TextEncoder().encode(o.slice(1, -1)); data.push(...y); while (y.length && data.length % DAT[p] && p !== 'db') data.push(0); } else { tunda.push({ di: data.length, u: DAT[p], o, b, induk }); for (let k = 0; k < DAT[p]; k++) data.push(0); } } return;
      }
      if (RES[p]) { if (bag !== '.bss') throw new Galat(`${p} harus berada di section .bss`, b); bss += RES[p] * Number(this.hitung(sisa, b, induk, 0)) * ulang; if (bss > 4e6) throw new Galat('Memori yang diminta terlalu besar', b); return; }
      if (bag !== '.text') throw new Galat(`Perintah ${p} harus berada di section .text`, b);
      for (let u = 0; u < ulang; u++) ins.push({ p, sisa, b, induk });
    });
    this.dData = BigInt(DB); this.dBss = BigInt(DB + ((data.length + 15) & ~15) + 0x1000); this.data = new Uint8Array(data); this.bss = new Uint8Array(bss + 16); this.tumpuk = new Uint8Array(65536); this.dasarTumpuk = 0x7FFFFFFE0000n;
    for (const k in sim) { const v = sim[k]; if (v.data !== undefined) sim[k] = this.dData + BigInt(v.data); else if (v.bss !== undefined) sim[k] = this.dBss + BigInt(v.bss); else if (v.ins !== undefined) sim[k] = 0x401000n + BigInt(v.ins * 4); }
    for (const k in sim) if (typeof sim[k] === 'object') sim[k] = this.hitung(sim[k].equ, 0, sim[k].induk, this.dData + BigInt(sim[k].di));
    for (const t of tunda) { let v = BigInt.asUintN(64, this.hitung(t.o, t.b, t.induk, this.dData + BigInt(t.di))); for (let k = 0; k < t.u; k++) { this.data[t.di + k] = Number(v & 0xFFn); v >>= 8n; } }
    // putaran kedua: perintah
    for (const x of ins) { const sy = /^(j|set|cmov)(\w+)$/.exec(x.p); const o = potong(x.sisa.replace(/^rep\s+/i, ''), x.b); x.o = o.map(q => this.operand(q, x.b, x.induk));
      if (x.p === 'rep' || x.p === 'movsb' || x.p === 'stosb') throw new Galat(`${x.p} belum bisa dipakai di sini`, x.b);
      if (sy && SY[sy[2]] && x.p !== 'jmp') { x.sy = SY[sy[2]]; x.p = sy[1]; if (x.o.length !== (x.p === 'cmov' ? 2 : 1)) throw new Galat('Banyaknya operand tidak sesuai', x.b); continue; }
      const n = N_OP[x.p]; if (n === undefined) throw new Galat(`Perintah "${x.p}" tidak dikenal di sini`, x.b); if (![].concat(n).includes(x.o.length)) throw new Galat(`${x.p} butuh ${[].concat(n).join(' atau ')} operand`, x.b);
      if (x.o.length > 1 && x.o[0].t === 'm' && x.o[1].t === 'm') throw new Galat(`${x.p} tidak bisa memakai dua alamat memori sekaligus. Lewatkan register dulu`, x.b);
      if (x.o.length && x.o[0].t === 'i' && !['push', 'call', 'jmp', 'loop', 'j'].includes(x.p)) throw new Galat(`Tujuan ${x.p} harus register atau memori`, x.b);
      const u = x.o.map(q => q.u).filter(Boolean); if (x.o.length === 2 && x.o[0].t === 'r' && x.o[1].t === 'r' && x.o[0].u !== x.o[1].u && !/^mov[sz]x|^sh|^sa/.test(x.p)) throw new Galat(`Ukuran ${x.sisa} tidak sama`, x.b);
      if (!u.length && x.o.some(q => q.t === 'm') && !['jmp', 'call'].includes(x.p)) throw new Galat(`Ukurannya tidak jelas. Tulis misalnya "${x.p} qword ${x.sisa}"`, x.b); }
    if (!('_start' in sim)) throw new Galat('Label _start belum ada. Dari sanalah program dimulai', 0); this.pc = Number((sim._start - 0x401000n) / 4n);
  }
  hitung(s, b, induk, di) {                // ungkapan tetap: angka, nama, $, + - * / ( )
    let i = 0; const t = s.match(/0x[0-9a-f_]+|0b[01_]+|\d[\d_]*|'(?:[^']+)'|"(?:[^"]+)"|[A-Za-z_.][\w.]*|\$\$?|[-+*\/()%~]/gi) || []; const salah = () => { throw new Galat(`Nilai "${s}" tidak bisa dihitung`, b); };
    const sk = () => { const x = t[i++]; if (x === undefined) salah(); if (x === '(') { const v = tm(); if (t[i++] !== ')') salah(); return v; } if (x === '-') return -sk(); if (x === '+') return sk(); if (x === '~') return ~sk(); if (/^\d/.test(x)) return BigInt(x.replace(/_/g, '')); if (/^['"]/.test(x)) { let v = 0n; [...new TextEncoder().encode(x.slice(1, -1))].forEach((c, k) => { v |= BigInt(c) << BigInt(8 * k); }); return v; } if (x === '$') return di || 0n; if (x === '$$') return this.dData || 0n; const k = x.startsWith('.') ? induk + x : x, v = this.sim[k]; if (v === undefined) throw new Galat(`Nama "${x}" tidak ditemukan`, b); if (typeof v === 'object') { if (v.equ) return this.hitung(v.equ, b, v.induk, v.di === undefined ? 0n : (this.dData || 0n) + BigInt(v.di)); return 0n; } return v; };
    const kl = () => { let v = sk(); while (t[i] === '*' || t[i] === '/' || t[i] === '%') { const o = t[i++], w = sk(); if (o !== '*' && w === 0n) salah(); v = o === '*' ? v * w : o === '/' ? v / w : v % w; } return v; }; const tm = () => { let v = kl(); while (t[i] === '+' || t[i] === '-') v = t[i++] === '+' ? v + kl() : v - kl(); return v; };
    const v = tm(); if (i < t.length || t.join('').length !== s.replace(/\s+/g, '').length && !/['"]/.test(s)) salah(); return v;
  }
  operand(s, b, induk) {
    let u = 0, m; if ((m = /^(byte|word|dword|qword)\s*(?:ptr\s*)?(.*)$/i.exec(s))) { u = UK[m[1].toLowerCase()]; s = m[2]; } s = s.replace(/^(short|near)\s+/i, ''); const k = s.toLowerCase(); if (REG[k]) return { t: 'r', n: REG[k][0], u: REG[k][1], h: REG[k][2], nm: k };
    if ((m = /^\[(.*)\]$/.exec(s))) {
      let isi = m[1].replace(/^\s*(rel|abs)\s+/i, ''); const q = { t: 'm', u, a: null, x: null, k: 1n, d: 0n, nm: s }; let sisa = '';
      for (const [bagian] of isi.replace(/\s+/g, '').matchAll(/[+-]?[^+-]+/g)) { const g = bagian.replace(/^\+/, ''), e = /^(?:(\w+)\*(\d)|(\d)\*(\w+))$/.exec(g), n = e ? (e[1] || e[4]).toLowerCase() : g.toLowerCase(); if (REG[n]) { if (REG[n][1] < 4) throw new Galat(`${n} tidak bisa dipakai sebagai alamat`, b); if (REG[n][1] !== 8) throw new Galat(`Alamat memakai register 64 bit, misalnya ${R64[REG[n][0]]}`, b); if (e || q.a !== null) { if (q.x !== null) throw new Galat('Alamat paling banyak memakai dua register', b); q.x = REG[n][0]; q.k = BigInt(e ? e[2] || e[3] : 1); if (![1n, 2n, 4n, 8n].includes(q.k)) throw new Galat('Pengali di alamat hanya boleh 1, 2, 4, atau 8', b); } else q.a = REG[n][0]; } else sisa += bagian.startsWith('-') ? bagian : '+' + g; }
      if (sisa) q.d = this.hitung(sisa.replace(/^\+/, ''), b, induk); return q;
    }
    return { t: 'i', u, v: this.hitung(s, b, induk), nm: s };
  }
  // ---- memori
  tempat(a, u, b) { const c = (d, arr) => { const o = a - d; return o >= 0n && o + BigInt(u) <= BigInt(arr.length) ? [arr, Number(o)] : null; }; const r = c(this.dData, this.data) || c(this.dBss, this.bss) || c(this.dasarTumpuk, this.tumpuk); if (!r) throw new Galat(`Alamat 0x${a.toString(16)} bukan milik program ini (segmentation fault)`, b); return r; }
  bacaM(a, u, b) { const [m, o] = this.tempat(a, u, b); let v = 0n; for (let i = u - 1; i >= 0; i--) v = v << 8n | BigInt(m[o + i]); return v; }
  tulisM(a, u, v, b) { const [m, o] = this.tempat(a, u, b); for (let i = 0; i < u; i++) { m[o + i] = Number(v & 0xFFn); v >>= 8n; } }
  alamat(q) { return BigInt.asUintN(64, (q.a === null ? 0n : this.r[q.a]) + (q.x === null ? 0n : this.r[q.x] * q.k) + q.d); }
  ambil(q, u, b) { if (q.t === 'r') { const v = this.r[q.n]; return q.h ? v >> 8n & 0xFFn : v & M[q.u]; } if (q.t === 'i') return BigInt.asUintN(u * 8, q.v); return this.bacaM(this.alamat(q), q.u || u, b); }
  taruh(q, v, u, b) { if (q.t === 'r') { this.berubah.add(q.n); const l = this.r[q.n]; if (q.h) this.r[q.n] = l & ~0xFF00n | (v & 0xFFn) << 8n; else if (q.u === 8) this.r[q.n] = v & M[8]; else if (q.u === 4) this.r[q.n] = v & M[4]; else this.r[q.n] = l & (M[8] ^ M[q.u]) | v & M[q.u]; } else this.tulisM(this.alamat(q), q.u || u, v, b); }
  dorong(v, b) { this.r[4] -= 8n; this.berubah.add(4); this.tulisM(this.r[4], 8, v, b); } cabut(b) { const v = this.bacaM(this.r[4], 8, b); this.r[4] += 8n; this.berubah.add(4); return v; }
  tanda(v, u) { this.f.Z = v === 0n; this.f.S = (v & TT[u]) !== 0n; }
  tuju(q, b) { const a = this.ambil(q, 8, b), n = Number((a - 0x401000n) / 4n); if (a < 0x401000n || n > this.ins.length) throw new Galat(`Tidak ada perintah di alamat 0x${a.toString(16)}`, b); return n; }
  selesai() { return this.kode !== null; }
  baris() { const x = this.ins[this.pc]; return x ? x.b : 0; }
  maju() {
    if (this.kode !== null) return false; const x = this.ins[this.pc]; if (!x) throw new Galat('Program berjalan melewati perintah terakhir. Akhiri dengan syscall exit (rax = 60)', this.ins.length ? this.ins[this.ins.length - 1].b : 0);
    this.berubah.clear(); this.langkah++; this.pc++; const [A, B, C] = x.o, b = x.b, u = x.o.length ? (A.t === 'r' ? A.u : A.u || (B && B.u) || 8) : 8, f = this.f; let a, c, h;
    switch (x.p) {
      case 'mov': this.taruh(A, this.ambil(B, u, b), u, b); break;
      case 'movzx': this.taruh(A, this.ambil(B, B.u || 1, b), u, b); break;
      case 'movsx': case 'movsxd': this.taruh(A, BigInt.asUintN(64, sgn(this.ambil(B, B.u || 4, b), B.u || 4)), u, b); break;
      case 'lea': if (B.t !== 'm') throw new Galat('lea butuh alamat di dalam kurung siku', b); this.taruh(A, this.alamat(B), u, b); break;
      case 'add': case 'adc': a = this.ambil(A, u, b); c = this.ambil(B, u, b); h = a + c + (x.p === 'adc' && f.C ? 1n : 0n); f.C = h > M[u]; h &= M[u]; f.O = ((a ^ h) & (c ^ h) & TT[u]) !== 0n; this.tanda(h, u); this.taruh(A, h, u, b); break;
      case 'sub': case 'cmp': case 'sbb': a = this.ambil(A, u, b); c = this.ambil(B, u, b); { const p = x.p === 'sbb' && f.C ? 1n : 0n; h = a - c - p; f.C = h < 0n; } h = BigInt.asUintN(u * 8, h); f.O = ((a ^ c) & (a ^ h) & TT[u]) !== 0n; this.tanda(h, u); if (x.p !== 'cmp') this.taruh(A, h, u, b); break;
      case 'and': case 'or': case 'xor': case 'test': a = this.ambil(A, u, b); c = this.ambil(B, u, b); h = x.p === 'or' ? a | c : x.p === 'xor' ? a ^ c : a & c; f.C = f.O = false; this.tanda(h, u); if (x.p !== 'test') this.taruh(A, h, u, b); break;
      case 'not': this.taruh(A, ~this.ambil(A, u, b) & M[u], u, b); break;
      case 'neg': a = this.ambil(A, u, b); h = BigInt.asUintN(u * 8, -a); f.C = a !== 0n; f.O = a === TT[u]; this.tanda(h, u); this.taruh(A, h, u, b); break;
      case 'inc': case 'dec': a = this.ambil(A, u, b); h = BigInt.asUintN(u * 8, x.p === 'inc' ? a + 1n : a - 1n); f.O = x.p === 'inc' ? h === TT[u] : a === TT[u]; this.tanda(h, u); this.taruh(A, h, u, b); break;
      case 'shl': case 'sal': case 'shr': case 'sar': a = this.ambil(A, u, b); c = this.ambil(B, 1, b) & (u === 8 ? 63n : 31n); if (c) { h = x.p === 'shr' ? a >> c : x.p === 'sar' ? BigInt.asUintN(u * 8, sgn(a, u) >> c) : a << c & M[u]; f.C = x.p[1] === 'h' && x.p !== 'shr' || x.p === 'sal' ? (a << c & (M[u] + 1n)) !== 0n : (a >> (c - 1n) & 1n) === 1n; this.tanda(h, u); this.taruh(A, h, u, b); } break;
      case 'xchg': a = this.ambil(A, u, b); c = this.ambil(B, u, b); this.taruh(A, c, u, b); this.taruh(B, a, u, b); break;
      case 'mul': case 'imul': {
        if (x.o.length > 1) { const p = x.o.length === 3 ? B : A, q = x.o.length === 3 ? C : B; h = sgn(this.ambil(p, u, b), u) * sgn(this.ambil(q, u, b), u); const g = BigInt.asIntN(u * 8, h); f.C = f.O = g !== h; this.taruh(A, BigInt.asUintN(u * 8, h), u, b); break; }
        a = this.r[0] & M[u]; c = this.ambil(A, u, b); h = x.p === 'mul' ? a * c : BigInt.asUintN(u * 16, sgn(a, u) * sgn(c, u)); if (u === 1) this.taruh({ t: 'r', n: 0, u: 2 }, h, 2); else { this.taruh({ t: 'r', n: 0, u }, h & M[u], u); this.taruh({ t: 'r', n: 2, u }, h >> BigInt(u * 8), u); } f.C = f.O = h >> BigInt(u * 8) !== 0n; break; }
      case 'div': case 'idiv': {
        c = this.ambil(A, u, b); if (c === 0n) throw new Galat('Pembagian dengan nol. Prosesor menghentikan program', b); const bt = BigInt(u * 8), pj = u === 1 ? this.r[0] & 0xFFFFn : (this.r[2] & M[u]) << bt | this.r[0] & M[u]; let q, s; if (x.p === 'div') { q = pj / c; s = pj % c; if (q > M[u]) throw new Galat('Hasil bagi terlalu besar. Biasanya karena rdx belum dikosongkan sebelum div (xor rdx, rdx)', b); } else { const p2 = BigInt.asIntN(u * 16, pj), c2 = sgn(c, u); q = p2 / c2; s = p2 % c2; if (BigInt.asIntN(u * 8, q) !== q) throw new Galat('Hasil bagi terlalu besar. Biasanya karena lupa cqo sebelum idiv', b); }
        if (u === 1) { this.taruh({ t: 'r', n: 0, u: 1 }, q & 0xFFn, 1); this.taruh({ t: 'r', n: 0, u: 1, h: 1 }, s & 0xFFn, 1); } else { this.taruh({ t: 'r', n: 0, u }, BigInt.asUintN(64, q), u); this.taruh({ t: 'r', n: 2, u }, BigInt.asUintN(64, s), u); } break; }
      case 'cqo': this.r[2] = this.r[0] & TT[8] ? M[8] : 0n; this.berubah.add(2); break;
      case 'cdq': this.taruh({ t: 'r', n: 2, u: 4 }, this.r[0] & TT[4] ? M[4] : 0n, 4); break;
      case 'push': this.dorong(A.t === 'i' ? BigInt.asUintN(64, A.v) : this.ambil(A, 8, b), b); break;
      case 'pop': this.taruh(A, this.cabut(b), 8, b); break;
      case 'leave': this.r[4] = this.r[5]; this.r[5] = this.cabut(b); this.berubah.add(5); break;
      case 'call': { const t = this.tuju(A, b); this.dorong(0x401000n + BigInt(this.pc * 4), b); this.pc = t; break; }
      case 'ret': { const t = this.cabut(b), n = Number((t - 0x401000n) / 4n); if (t < 0x401000n || n > this.ins.length) throw new Galat('ret tidak menemukan alamat pulang. Mungkin push dan pop tidak seimbang, atau program utama belum diakhiri syscall exit', b); this.pc = n; break; }
      case 'jmp': this.pc = this.tuju(A, b); break;
      case 'j': if (x.sy(f)) this.pc = this.tuju(A, b); break;
      case 'set': this.taruh(A, x.sy(f) ? 1n : 0n, 1, b); break;
      case 'cmov': c = this.ambil(B, u, b); if (x.sy(f)) this.taruh(A, c, u, b); else if (u === 4) this.taruh(A, this.ambil(A, 4, b), 4, b); break;
      case 'loop': this.r[1] -= 1n; this.berubah.add(1); if (this.r[1] !== 0n) this.pc = this.tuju(A, b); break;
      case 'syscall': this.panggilan(b); break;
      default: break;
    }
    return this.kode === null;
  }
  panggilan(b) {
    const r = this.r, n = Number(r[0]); let h = 0n;
    if (n === 60 || n === 231) { this.kode = Number(r[7] & 0xFFn); return; }
    if (n === 1) { const p = Number(r[2]); if (r[7] !== 1n && r[7] !== 2n) h = -9n; else { if (p > 1e6) throw new Galat('Panjang teks di rdx terlalu besar', b); const u = []; for (let i = 0; i < p; i++) u.push(Number(this.bacaM(r[6] + BigInt(i), 1, b))); this.keluar.push(...u); if (this.keluar.length > 200000) throw new Galat('Keluarannya terlalu panjang. Periksa pengulangannya', b); h = BigInt(p); } }
    else if (n === 0) { const p = Math.min(Number(r[2]), 1e6); let i = 0; while (i < p && this.mi < this.masukan.length) { const c = this.masukan[this.mi++]; this.tulisM(r[6] + BigInt(i++), 1, BigInt(c), b); if (c === 10) break; } h = BigInt(i); }
    else h = -38n;
    r[0] = BigInt.asUintN(64, h); r[1] = 0x401000n + BigInt(this.pc * 4); r[11] = 0x202n; this.berubah.add(0).add(1).add(11);
  }
  teks() { return new TextDecoder().decode(new Uint8Array(this.keluar)); }
  habiskan(batas) { const n = batas || 3e6; while (this.kode === null) { if (this.langkah > n) throw new Galat('Program berjalan terlalu lama. Periksa pengulangannya, mungkin tidak pernah berhenti', this.baris()); this.maju(); } return this; }
}
function jalankanRakitan(kode, masukan, batas) { let m = null; try { m = new Rakitan(kode, masukan); m.habiskan(batas); return { keluar: m.teks(), kode: m.kode, langkah: m.langkah, galat: null }; } catch (e) { if (!(e instanceof Galat)) return { keluar: m ? m.teks() : '', galat: 'Mesin berhenti: ' + (e && e.message || e), baris: 0 }; return { keluar: m ? m.teks() : '', galat: e.message, baris: e.baris }; } }
G.Rakitan = Rakitan; G.jalankanRakitan = jalankanRakitan; G.NAMA_REGISTER = R64; if (typeof module !== 'undefined') module.exports = { Rakitan, jalankanRakitan, R64 };
})(typeof self !== 'undefined' ? self : globalThis);
