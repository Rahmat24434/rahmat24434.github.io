// Aturan catur lengkap: standar, Catur 960, Raja di Puncak, Tiga Skak. Petak 0 = a1, 63 = h8.
export const AWAL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
export const nama = s => 'abcdefgh'[s & 7] + ((s >> 3) + 1), petak = t => t.charCodeAt(0) - 97 + (t.charCodeAt(1) - 49) * 8;
export const warna = p => p ? (p < 'a' ? 'w' : 'b') : '', lawan = w => w === 'w' ? 'b' : 'w';
const KUDA = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], LURUS = [[1, 0], [-1, 0], [0, 1], [0, -1]], MIRING = [[1, 1], [1, -1], [-1, 1], [-1, -1]], SEMUA = LURUS.concat(MIRING);
const PUNCAK = [27, 28, 35, 36];
export const VARIAN = { standar: 'Catur biasa', acak: 'Catur Acak 960', puncak: 'Raja di Puncak', tiga: 'Tiga Skak' };
export class Catur {
  constructor(fen = AWAL, varian = 'standar') { this.varian = varian; this.muat(fen); }
  muat(fen) {
    const [a, g, r, e, h, f] = fen.trim().split(/\s+/); this.b = Array(64).fill(''); let y = 7;
    for (const br of a.split('/')) { let x = 0; for (const c of br) if (c > '0' && c < '9') x += +c; else this.b[y * 8 + x++] = c; y--; }
    this.g = g || 'w'; this.ep = e && e !== '-' ? petak(e) : -1; this.h = +h || 0; this.f = +f || 1; this.rk = { w: [-1, -1], b: [-1, -1] }; this.skakHit = { w: 0, b: 0 };
    for (const c of r || '-') { if (c === '-') continue; const w = c < 'a' ? 'w' : 'b', br = w === 'w' ? 0 : 56, rj = this.b.indexOf(w === 'w' ? 'K' : 'k') & 7, bt = w === 'w' ? 'R' : 'r', C = c.toUpperCase(); let q = -1; if (C === 'K') { for (let x = 7; x > rj; x--) if (this.b[br + x] === bt) { q = x; break; } } else if (C === 'Q') { for (let x = 0; x < rj; x++) if (this.b[br + x] === bt) { q = x; break; } } else q = C.charCodeAt(0) - 65; if (q >= 0) this.rk[w][q > rj ? 0 : 1] = q; }
    this.mulai = this.fen(); this.riwayat = []; this.hitung = {}; this.hitung[this.kunci()] = 1; return this;
  }
  get acak() { return this.varian === 'acak'; }
  _rokade() { let t = ''; for (const w of ['w', 'b']) for (const i of [0, 1]) { const q = this.rk[w][i]; if (q >= 0) { const c = this.acak ? 'ABCDEFGH'[q] : 'KQ'[i]; t += w === 'w' ? c : c.toLowerCase(); } } return t || '-'; }
  susunan() { let t = ''; for (let y = 7; y >= 0; y--) { let n = 0; for (let x = 0; x < 8; x++) { const p = this.b[y * 8 + x]; if (p) { if (n) t += n; n = 0; t += p; } else n++; } if (n) t += n; if (y) t += '/'; } return t; }
  epNyata() { if (this.ep < 0) return false; const d = this.g === 'w' ? -8 : 8, p = this.g === 'w' ? 'P' : 'p', x = this.ep & 7; return (x > 0 && this.b[this.ep + d - 1] === p) || (x < 7 && this.b[this.ep + d + 1] === p); }
  fen() { return `${this.susunan()} ${this.g} ${this._rokade()} ${this.epNyata() ? nama(this.ep) : '-'} ${this.h} ${this.f}`; }
  kunci() { return this.susunan() + this.g + this._rokade() + (this.epNyata() ? this.ep : '') + (this.varian === 'tiga' ? this.skakHit.w + ',' + this.skakHit.b : ''); }
  raja(w) { return this.b.indexOf(w === 'w' ? 'K' : 'k'); }
  diserang(s, oleh, b = this.b) {
    const x = s & 7, y = s >> 3, W = oleh === 'w', P = (a, c) => a >= 0 && a < 8 && c >= 0 && c < 8 ? b[c * 8 + a] : '', d = W ? -1 : 1, pn = W ? 'P' : 'p';
    if (P(x - 1, y + d) === pn || P(x + 1, y + d) === pn) return true; for (const [a, c] of KUDA) if (P(x + a, y + c) === (W ? 'N' : 'n')) return true; for (const [a, c] of SEMUA) if (P(x + a, y + c) === (W ? 'K' : 'k')) return true;
    for (const [D, q] of [[LURUS, W ? 'RQ' : 'rq'], [MIRING, W ? 'BQ' : 'bq']]) for (const [a, c] of D) { let i = x + a, j = y + c; while (i >= 0 && i < 8 && j >= 0 && j < 8) { const p = b[j * 8 + i]; if (p) { if (q.includes(p)) return true; break; } i += a; j += c; } } return false;
  }
  skak(w = this.g) { const r = this.raja(w); return r >= 0 && this.diserang(r, lawan(w)); }
  _semu(hanya = -1) {
    const L = [], g = this.g, W = g === 'w', b = this.b;
    for (let s = 0; s < 64; s++) {
      if (hanya >= 0 && s !== hanya) continue; const p = b[s]; if (!p || warna(p) !== g) continue; const x = s & 7, y = s >> 3, T = p.toUpperCase();
      if (T === 'P') {
        const d = W ? 1 : -1, akh = W ? 7 : 0, tam = (k, e) => { if (k >> 3 === akh) for (const q of 'qrbn') L.push({ d: s, k, p: q, e }); else L.push({ d: s, k, e }); }; if (y + d < 0 || y + d > 7) continue; const k = s + d * 8;
        if (!b[k]) { tam(k); if (y === (W ? 1 : 6) && !b[k + d * 8]) L.push({ d: s, k: k + d * 8, dua: 1 }); }
        for (const a of [-1, 1]) { if (x + a < 0 || x + a > 7) continue; const q = k + a; if (b[q] && warna(b[q]) !== g) tam(q); else if (q === this.ep && !b[q]) tam(q, 1); }
      } else if (T === 'N' || T === 'K') { for (const [a, c] of T === 'N' ? KUDA : SEMUA) { const i = x + a, j = y + c; if (i < 0 || i > 7 || j < 0 || j > 7) continue; const k = j * 8 + i; if (!b[k] || warna(b[k]) !== g) L.push({ d: s, k }); } if (T === 'K') this._tambahRokade(s, L); }
      else for (const [a, c] of T === 'R' ? LURUS : T === 'B' ? MIRING : SEMUA) { let i = x + a, j = y + c; while (i >= 0 && i < 8 && j >= 0 && j < 8) { const k = j * 8 + i; if (b[k]) { if (warna(b[k]) !== g) L.push({ d: s, k }); break; } L.push({ d: s, k }); i += a; j += c; } }
    } return L;
  }
  _tambahRokade(s, L) {
    const g = this.g, br = g === 'w' ? 0 : 56; if (s >> 3 !== br >> 3) return;
    for (const i of [0, 1]) { const q = this.rk[g][i]; if (q < 0) continue; const bt = br + q; if (this.b[bt] !== (g === 'w' ? 'R' : 'r')) continue; const kr = br + (i ? 2 : 6), kb = br + (i ? 3 : 5); let ok = true;
      for (let t = Math.min(s, bt, kr, kb); t <= Math.max(s, bt, kr, kb) && ok; t++) { const a = t >= Math.min(s, kr) && t <= Math.max(s, kr), c = t >= Math.min(bt, kb) && t <= Math.max(bt, kb); if ((a || c) && t !== s && t !== bt && this.b[t]) ok = false; }
      if (!ok) continue; const u = this.b.slice(); u[s] = u[bt] = ''; for (let t = Math.min(s, kr); t <= Math.max(s, kr) && ok; t++) if (this.diserang(t, lawan(g), t === s ? this.b : u)) ok = false; if (ok) { u[kb] = g === 'w' ? 'R' : 'r'; if (this.diserang(kr, lawan(g), u)) ok = false; } if (ok) L.push({ d: s, k: this.acak ? bt : kr, rok: i, bt, kr, kb }); }
  }
  langkah(dari = -1) { const r = this.raja(this.g); return this._semu(dari).filter(m => { if (m.rok !== undefined) return true; const b = this.b.slice(); this._pindah(b, m); const k = m.d === r ? m.k : r; return k < 0 || !this.diserang(k, lawan(this.g), b); }); }
  _pindah(b, m) { const p = b[m.d]; if (m.rok !== undefined) { const t = b[m.bt]; b[m.d] = b[m.bt] = ''; b[m.kr] = p; b[m.kb] = t; return; } b[m.d] = ''; if (m.e) b[m.k + (this.g === 'w' ? -8 : 8)] = ''; b[m.k] = m.p ? (this.g === 'w' ? m.p.toUpperCase() : m.p) : p; }
  cari(u) { if (typeof u !== 'string') u = nama(u.d) + nama(u.k) + (u.p || ''); const d = petak(u), k = petak(u.slice(2)), p = u[4] || ''; const L = this.langkah(d); return L.find(m => m.k === k && (m.p || '') === p) || L.find(m => m.rok !== undefined && (m.bt === k || m.kr === k)) || (!p && L.find(m => m.k === k && m.p === 'q')) || null; }
  san(m) {
    let t; const p = this.b[m.d], T = p.toUpperCase(); if (m.rok !== undefined) t = m.rok ? 'O-O-O' : 'O-O'; else { const mk = this.b[m.k] || m.e; if (T === 'P') t = (mk ? nama(m.d)[0] + 'x' : '') + nama(m.k) + (m.p ? '=' + m.p.toUpperCase() : ''); else { const L = this.langkah().filter(q => q.k === m.k && q.d !== m.d && this.b[q.d] === p && q.rok === undefined); let z = ''; if (L.length) { const n = nama(m.d); z = !L.some(q => (q.d & 7) === (m.d & 7)) ? n[0] : !L.some(q => q.d >> 3 === m.d >> 3) ? n[1] : n; } t = T + z + (mk ? 'x' : '') + nama(m.k); } }
    const s = this._simpan(); this._jalan(m); const sk = this.skak(); if (sk) t += this.langkah().length ? '+' : '#'; this._pulih(s); return t;
  }
  _simpan() { return { b: this.b.slice(), g: this.g, ep: this.ep, h: this.h, f: this.f, rk: { w: this.rk.w.slice(), b: this.rk.b.slice() }, sh: { ...this.skakHit } }; }
  _pulih(s) { this.b = s.b; this.g = s.g; this.ep = s.ep; this.h = s.h; this.f = s.f; this.rk = s.rk; this.skakHit = s.sh; }
  _jalan(m) { const g = this.g, p = this.b[m.d], mk = m.rok === undefined && (this.b[m.k] || m.e), br = g === 'w' ? 0 : 56, lb = g === 'w' ? 56 : 0; this._pindah(this.b, m); this.h = mk || p.toUpperCase() === 'P' ? 0 : this.h + 1; this.ep = m.dua ? (m.d + m.k) / 2 : -1; if (p.toUpperCase() === 'K') this.rk[g] = [-1, -1]; for (const i of [0, 1]) { if (m.d === br + this.rk[g][i]) this.rk[g][i] = -1; if (m.rok === undefined && m.k === lb + this.rk[lawan(g)][i] && this.rk[lawan(g)][i] >= 0) this.rk[lawan(g)][i] = -1; } this.g = lawan(g); if (g === 'b') this.f++; if (this.varian === 'tiga' && this.skak()) this.skakHit[g]++; }
  main(u) { const m = this.cari(u); if (!m) return null; const bidak = this.b[m.d], makan = m.rok === undefined ? (m.e ? (this.g === 'w' ? 'p' : 'P') : this.b[m.k]) : '', san = this.san(m), s = this._simpan(); this._jalan(m); const k = this.kunci(); this.hitung[k] = (this.hitung[k] || 0) + 1; const r = { ...m, uci: nama(m.d) + nama(m.k) + (m.p || ''), san, bidak, makan, skak: this.skak(), fen: this.fen(), _s: s, _k: k }; this.riwayat.push(r); return r; }
  batal() { const r = this.riwayat.pop(); if (!r) return null; this.hitung[r._k]--; this._pulih(r._s); return r; }
  kurang() { const a = this.b.map((p, s) => [p, s]).filter(x => x[0] && !'Kk'.includes(x[0])); if (!a.length) return true; if (a.length === 1) return 'NnBb'.includes(a[0][0]); return a.every(x => 'Bb'.includes(x[0]) && ((x[1] >> 3) + (x[1] & 7)) % 2 === ((a[0][1] >> 3) + (a[0][1] & 7)) % 2); }
  bisaMenang(w) { const a = this.b.filter(p => p && warna(p) === w && !'Kk'.includes(p)); return a.length > 1 || (a.length === 1 && !'NnBb'.includes(a[0])); }
  // null atau {hasil:'1-0'|'0-1'|'½-½', sebab}
  akhir() {
    const l = lawan(this.g), M = l === 'w' ? '1-0' : '0-1'; if (this.varian === 'puncak' && PUNCAK.includes(this.raja(l))) return { hasil: M, sebab: 'puncak' }; if (this.varian === 'tiga' && this.skakHit[l] >= 3) return { hasil: M, sebab: 'tiga' };
    if (!this.langkah().length) return this.skak() ? { hasil: M, sebab: 'mat' } : { hasil: '½-½', sebab: 'pat' }; if (this.varian !== 'puncak' && this.varian !== 'tiga' && this.kurang()) return { hasil: '½-½', sebab: 'kurang' }; if (this.hitung[this.kunci()] >= 3) return { hasil: '½-½', sebab: 'ulang' }; if (this.h >= 100) return { hasil: '½-½', sebab: 'limapuluh' }; return null;
  }
  salin() { const c = new Catur(this.fen(), this.varian); c.skakHit = { ...this.skakHit }; return c; }
}
export const SEBAB = { mat: 'skakmat', pat: 'pat, tidak ada langkah sah', kurang: 'bidak tidak cukup untuk skakmat', ulang: 'posisi terulang tiga kali', limapuluh: '50 langkah tanpa makan atau gerak pion', menyerah: 'menyerah', waktu: 'waktu habis', setuju: 'sepakat remis', puncak: 'raja sampai di tengah papan', tiga: 'tiga kali skak', pergi: 'lawan meninggalkan meja', panitia: 'keputusan panitia' };
export function acak960(r = Math.random) {
  const a = Array(8).fill(''), pilih = L => L[Math.floor(r() * L.length)], kos = () => a.map((x, i) => x ? -1 : i).filter(i => i >= 0); a[pilih([1, 3, 5, 7])] = 'b'; a[pilih([0, 2, 4, 6])] = 'b'; a[pilih(kos())] = 'q'; a[pilih(kos())] = 'n'; a[pilih(kos())] = 'n'; const [x, y, z] = kos(); a[x] = 'r'; a[y] = 'k'; a[z] = 'r'; const s = a.join(''), h = 'ABCDEFGH'; return `${s}/pppppppp/8/8/8/8/PPPPPPPP/${s.toUpperCase()} w ${h[z]}${h[x]}${h[z].toLowerCase()}${h[x].toLowerCase()} - 0 1`;
}
const HURUF = { K: 'R', Q: 'M', R: 'B', B: 'G', N: 'K' };
export const keIndo = s => s.replace(/[KQRBN]/g, c => HURUF[c]);
export function dariSan(c, t) { const n = t.replace(/[+#!?]+$/g, '').replace(/0/g, 'O').replace(/e\.p\.$/, ''); return c.langkah().find(m => c.san(m).replace(/[+#]+$/, '') === n) || null; }
export function bacaPgn(t) {
  const H = {}; t.replace(/^\s*\[(\w+)\s+"([^"]*)"\]/gm, (_, a, b) => { H[a] = b; }); let i = t.replace(/^\s*\[[^\]]*\]\s*$/gm, '').replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' '); while (/\([^()]*\)/.test(i)) i = i.replace(/\([^()]*\)/g, ' '); const v = /960|fischer/i.test(H.Variant || '') ? 'acak' : /king of/i.test(H.Variant || '') ? 'puncak' : /three/i.test(H.Variant || '') ? 'tiga' : 'standar', c = new Catur(H.FEN || AWAL, v);
  for (const k of i.replace(/\d+\.(\.\.)?/g, ' ').replace(/\$\d+/g, ' ').split(/\s+/)) { if (!k || /^(1-0|0-1|1\/2-1\/2|\*|½-½|\.+)$/.test(k)) continue; const m = dariSan(c, k); if (!m) return { c, H, galat: k }; c.main(m); } return { c, H };
}
export function tulisPgn(c, H = {}) { const t = [], awal = c.mulai; const hd = { Event: 'Meja Catur', Site: 'urusanku.id', Date: new Date().toISOString().slice(0, 10).replace(/-/g, '.'), White: 'Putih', Black: 'Hitam', Result: '*', ...H }; if (awal !== AWAL) { hd.SetUp = '1'; hd.FEN = awal; } if (c.varian !== 'standar') hd.Variant = { acak: 'Chess960', puncak: 'King of the Hill', tiga: 'Three-check' }[c.varian]; hd.Result = hd.Result.replace('½-½', '1/2-1/2'); let n = +awal.split(' ')[5] || 1, g = awal.split(' ')[1]; c.riwayat.forEach((m, i) => { if (g === 'w') t.push(n + '.'); else if (!i) t.push(n + '...'); t.push(m.san); if (g === 'b') n++; g = lawan(g); }); return Object.entries(hd).map(([a, b]) => `[${a} "${String(b).replace(/"/g, "'")}"]`).join('\n') + '\n\n' + t.concat(hd.Result).join(' ') + '\n'; }
