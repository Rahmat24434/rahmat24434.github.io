// Bahasa kecil untuk merakit model benda dari bentuk dasar. Satuan: sentimeter. Sumbu y ke atas, z ke arah pembaca.
import { Group, Mesh, MeshLambertMaterial, CylinderGeometry, LatheGeometry, ExtrudeGeometry, TubeGeometry, TorusGeometry, SphereGeometry, PlaneGeometry, CatmullRomCurve3, Vector2, Vector3, Shape, Path, CanvasTexture, DoubleSide, Quaternion, BoxGeometry, BufferGeometry, Float32BufferAttribute } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const D = Math.PI / 180;
export const WARNA = { putih: '#f4f6f6', gading: '#efe9d9', terang: '#e2e8ea', abu: '#c5cdd1', abut: '#94a0a7', gelap: '#66727a', hitam: '#4d575e', besi: '#b9c2c7', krom: '#dbe2e5', kuningan: '#dcb457', tembaga: '#cd8550', emas: '#e3bd55', merah: '#db4a3a', biru: '#4180c8', birum: '#a9cdea', biruT: '#2f5f9e', hijau: '#46a266', hijaum: '#a5d6b0', pcb: '#3a9468', kuning: '#f4c63a', oranye: '#ee9238', cokelat: '#91613f', kayu: '#dcb98a', kayut: '#c49a66', karet: '#565f66', krem: '#f3e3bd', pink: '#ea9db2', ungu: '#8d76c4', kertas: '#fbfaf4', tembok: '#e9e4d8', semen: '#b8b6ae', tanah: '#b48c63', kulit: '#e9b78f', daun: '#7db66b', air: '#7cc6ee', kaca: '#cfe8f1', api: '#4b9dff', oli: '#d8a13a', kotor: '#a58d6c' };
const BENING = { kaca: .38, air: .62, bening: .3, api: .8 };
const simpanan = new Map();
export function bahan(c) {
  if (typeof c !== 'string') return c;
  if (simpanan.has(c)) return simpanan.get(c);
  const [n, a] = c.split('/'), o = a ? +a : BENING[n] || 1, m = new MeshLambertMaterial({ color: WARNA[n] || (n[0] === '#' ? n : '#ff00ff'), side: DoubleSide, transparent: o < 1, opacity: o, depthWrite: o === 1 });
  m.userData.bening = o < 1; simpanan.set(c, m); return m;
}

// ---- susunan bagian
let kini = null, kitab = null, gab = 0;
export const mulai = f => { const g = new Group(), k0 = kini, b0 = kitab; kini = g; kitab = { akar: g, bagian: {}, titik: {} }; f(); const h = kitab; kini = k0; kitab = b0; return h; };
const alat = m => { m.di = (x, y, z) => (m.position.set(x, y, z), m); m.ptr = (x = 0, y = 0, z = 0) => (m.rotation.set(x * D, y * D, z * D), m); m.skl = (x, y = x, z = x) => (m.scale.set(x, y, z), m); m.arah = (x, y, z) => (m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(x, y, z).normalize()), m); m.geser = (x, y, z) => (m.position.add(new Vector3(x, y, z)), m); return m; };
export function jala(geo, c = 'abu') { const m = new Mesh(geo, bahan(c)); m.castShadow = !m.material.userData.bening; m.receiveShadow = true; if (gab) m.userData.gab = gab; kini.add(m); return alat(m); }
/** Kelompok biasa; isinya bisa digeser bersama. */
export function grup(f) { const g = new Group(), k = kini; k.add(g); kini = g; f(g); kini = k; return alat(g); }
/** Bagian bernama: bisa disorot, disembunyikan, atau dilepas di langkah panduan. */
export function bagian(n, f, lepas) { const g = grup(f); g.name = n; g.userData.lepas = lepas; kitab.bagian[n] = g; return g; }
/** Titik bernama untuk nomor penunjuk atau ujung alat. */
export function titik(n, x, y, z) { const g = new Group(); kini.add(g); g.position.set(x, y, z); g.name = n; kitab.titik[n] = g; return g; }
let noGab = 1;
/** Bentuk di dalamnya digambar tanpa garis sambungan, seperti satu benda. */
export function satu(f) { const g0 = gab; gab = 'g' + noGab++; const g = grup(f); gab = g0; return g; }
export const ulang = (n, f) => { for (let i = 0; i < n; i++) f(i, i / n * 360); };
/** Sisipkan model lain (alat atau suku cadang) sebagai kelompok. */
export function sisip(kit) { kini.add(kit.akar); Object.assign(kitab.bagian, Object.fromEntries(Object.entries(kit.bagian).filter(([k]) => !(k in kitab.bagian)))); return alat(kit.akar); }

// ---- bentuk dasar
export const kotak = (w, h, d, r = 0, c) => jala(r ? new RoundedBoxGeometry(w, h, d, r > .4 ? 5 : 3, Math.min(r, w / 2.02, h / 2.02, d / 2.02)) : new BoxGeometry(w, h, d), c);
/** Tabung tegak. o: {r2 jari-jari atas, n ruas, b serong tepi, buka} */
export function tab(r, h, c, o = {}) {
  const r2 = o.r2 ?? r, n = o.n || (r > 4 ? 64 : r > 1 ? 40 : 24), b = o.b ? Math.min(o.b, h / 2.01, r * .9) : 0;
  if (o.buka) return jala(new CylinderGeometry(r2, r, h, n, 1, true), c);
  return jala(new LatheGeometry([[0, -h / 2], [r - b, -h / 2], ...(b ? [[r, -h / 2 + b], [r2, h / 2 - b]] : [[r2, h / 2]]), ...(b ? [[r2 - b, h / 2]] : []), [0, h / 2]].map(p => new Vector2(Math.max(0, p[0]), p[1])), n).toNonIndexed(), c).pakaiRata();
}
Mesh.prototype.pakaiRata = function () { rata(this.geometry, 32); return this; };
/** Hitung ulang arah permukaan: sudut tajam tetap tajam, lengkung tetap halus. */
export function rata(g, batas = 32) {
  const p = g.attributes.position, n = p.count, N = [], peta = new Map(), a = new Vector3(), b = new Vector3(), c = new Vector3(), k = Math.cos(batas * D);
  for (let i = 0; i < n; i += 3) { a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); b.sub(a); c.sub(a); const f = b.clone().cross(c); N.push(f); for (let j = 0; j < 3; j++) { const q = i + j, t = p.getX(q).toFixed(3) + ',' + p.getY(q).toFixed(3) + ',' + p.getZ(q).toFixed(3); (peta.get(t) || peta.set(t, []).get(t)).push(i / 3); } }
  const S = N.map(f => f.clone().normalize()), h = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const t = p.getX(i).toFixed(3) + ',' + p.getY(i).toFixed(3) + ',' + p.getZ(i).toFixed(3), f = i / 3 | 0, j = new Vector3(); for (const x of peta.get(t)) if (S[x].dot(S[f]) > k) j.add(N[x]); if (!j.lengthSq()) j.copy(S[f]); j.normalize(); h[i * 3] = j.x; h[i * 3 + 1] = j.y; h[i * 3 + 2] = j.z; }
  g.setAttribute('normal', new Float32BufferAttribute(h, 3)); return g;
}
/** Benda bubut: daftar [jari-jari, tinggi] diputar mengelilingi sumbu y. */
export const bubut = (pts, c, o = {}) => jala(new LatheGeometry(pts.map(p => new Vector2(p[0], p[1])), o.n || 56, (o.dari || 0) * D, (o.sapu || 360) * D).toNonIndexed(), c).pakaiRata();
export const bola = (r, c, o = {}) => jala(new SphereGeometry(r, 36, 24, 0, Math.PI * 2, 0, (o.sapu || 180) * D), c);
/** Cincin bulat. a: panjang busur dalam derajat. */
export const donat = (R, r, c, a = 360) => jala(new TorusGeometry(R, r, r > .5 ? 18 : 12, Math.max(12, Math.round(R > 5 ? 80 : 48) * a / 360 | 0), a * D), c);
/** Kabel atau pipa mengikuti titik-titik. */
export function pipa(pts, r, c, o = {}) {
  const k = new CatmullRomCurve3(pts.map(p => new Vector3(...p)), !!o.tutup, 'centripetal'), m = jala(new TubeGeometry(k, o.n || Math.max(12, pts.length * 12), r, o.s || 12, !!o.tutup), c);
  if (!o.tutup && !o.tanpaUjung) for (const [t, u] of [[0, -1], [1, 1]]) { const q = k.getPoint(t), v = k.getTangent(t).multiplyScalar(u), z = new Mesh(new CylinderGeometry(r, r, .001, o.s || 12), m.material); z.position.copy(q); z.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), v); z.userData.gab = m.userData.gab = m.userData.gab || 'p' + noGab++; m.add(z); }
  return m;
}
/** Batang lurus dari a ke b. */
export function batang(a, b, r, c, o = {}) { const A = new Vector3(...a), B = new Vector3(...b), m = tab(r, A.distanceTo(B), c, o); m.position.copy(A).add(B).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), B.sub(A).normalize()); return m; }

// ---- pelat dari gambar garis (jalur seperti SVG: M L H V C Q Z, huruf kecil relatif)
export function jalur(d, S = new Shape()) {
  const t = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g); let i = 0, x = 0, y = 0, sx = 0, sy = 0, k = ''; const a = () => +t[i++];
  while (i < t.length) {
    if (/[a-zA-Z]/.test(t[i])) k = t[i++]; const r = k === k.toLowerCase(), ox = r ? x : 0, oy = r ? y : 0;
    switch (k.toUpperCase()) {
      case 'M': x = ox + a(); y = oy + a(); S.moveTo(x, y); sx = x; sy = y; k = r ? 'l' : 'L'; break;
      case 'L': x = ox + a(); y = oy + a(); S.lineTo(x, y); break;
      case 'H': x = ox + a(); S.lineTo(x, y); break;
      case 'V': y = oy + a(); S.lineTo(x, y); break;
      case 'Q': { const p = ox + a(), q = oy + a(); x = ox + a(); y = oy + a(); S.quadraticCurveTo(p, q, x, y); break; }
      case 'C': { const p = ox + a(), q = oy + a(), u = ox + a(), v = oy + a(); x = ox + a(); y = oy + a(); S.bezierCurveTo(p, q, u, v, x, y); break; }
      case 'Z': S.closePath(); x = sx; y = sy; break;
      default: throw new Error('jalur: ' + k);
    }
  }
  return S;
}
/** Persegi bersudut bulat berpusat di (x,y). */
export function bundar(w, h, r = 0, x = 0, y = 0, S = new Shape()) { const a = x - w / 2, b = y - h / 2; r = Math.min(r, w / 2, h / 2); S.moveTo(a + r, b); S.lineTo(a + w - r, b); if (r) S.absarc(a + w - r, b + r, r, -Math.PI / 2, 0); S.lineTo(a + w, b + h - r); if (r) S.absarc(a + w - r, b + h - r, r, 0, Math.PI / 2); S.lineTo(a + r, b + h); if (r) S.absarc(a + r, b + h - r, r, Math.PI / 2, Math.PI); S.lineTo(a, b + r); if (r) S.absarc(a + r, b + r, r, Math.PI, Math.PI * 1.5); S.closePath(); return S; }
export function lingkar(r, x = 0, y = 0, S = new Shape()) { S.absarc(x, y, r, 0, Math.PI * 2); return S; }
export function segi(n, r, S = new Shape(), a0 = 0) { for (let i = 0; i < n; i++) { const a = a0 * D + i / n * Math.PI * 2; S[i ? 'lineTo' : 'moveTo'](r * Math.cos(a), r * Math.sin(a)); } S.closePath(); return S; }
/** Roda gigi atau tepi bergerigi. */
export function gigi(n, r, t, isi = .5, S = new Shape()) { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, w = Math.PI * 2 / n; [[r, 0], [r, w * (1 - isi) * .8], [r + t, w * (1 - isi)], [r + t, w * .92]].forEach(([q, u], j) => S[i + j ? 'lineTo' : 'moveTo'](q * Math.cos(a + u), q * Math.sin(a + u))); } S.closePath(); return S; }
export const lubang = (S, ...l) => { if (typeof S === 'string') S = jalur(S); l.forEach(x => S.holes.push(typeof x === 'string' ? jalur(x, new Path()) : x)); return S; };
export const Lb = { lingkar: (r, x, y) => lingkar(r, x, y, new Path()), bundar: (w, h, r, x, y) => bundar(w, h, r, x, y, new Path()), segi: (n, r) => segi(n, r, new Path()) };
/** Tebalkan bidang menjadi pelat, berpusat di z=0. */
export function pelat(S, t, c, o = {}) { const g = new ExtrudeGeometry(typeof S === 'string' ? jalur(S) : S, { depth: t - (o.b ? 2 * o.b : 0), bevelEnabled: !!o.b, bevelThickness: o.b || 0, bevelSize: o.b || 0, bevelOffset: -(o.b || 0), bevelSegments: o.b > .15 ? 4 : 2, curveSegments: o.n || 20 }); g.translate(0, 0, -t / 2 + (o.b || 0)); return jala(g.index ? g.toNonIndexed() : g, c).pakaiRata(); }

// ---- gambar dan tulisan di permukaan
export function gambar(w, h, f, o = {}) {
  const s = o.s || 64, k = document.createElement('canvas'); k.width = Math.round(w * s); k.height = Math.round(h * s); const x = k.getContext('2d'); x.scale(k.width / w, k.height / h); f(x, w, h);
  const t = new CanvasTexture(k); t.anisotropy = 8; const m = new MeshLambertMaterial({ map: t, transparent: true, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); m.userData.stiker = true;
  const j = new Mesh(new PlaneGeometry(w, h), m); j.userData.stiker = true; j.receiveShadow = true; kini.add(j); return alat(j);
}
export const teks = (s, t, c = '#2b353b', o = {}) => { const b = String(s).split('\n'), l = Math.max(...b.map(x => x.length)), w = o.w || l * t * .62 + t * .4, h = o.h || b.length * t * 1.25; return gambar(w, h, x => { if (o.latar) { x.fillStyle = o.latar; x.fillRect(0, 0, w, h); } x.fillStyle = c; x.font = `${o.tebal || 700} ${t}px Atkinson, Arial, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; b.forEach((q, i) => x.fillText(q, w / 2, h / 2 + (i - (b.length - 1) / 2) * t * 1.2, w * .96)); }, { s: Math.min(220, 60 / t) }); };

const acak = s => () => ((s = Math.sin(s * 12.9898 + 4.1) * 43758.5453) , s -= Math.floor(s), s);
/** Noda, debu, atau kerak: bercak tembus pandang di permukaan datar w x h. */
export const noda = (w, h, o = {}) => gambar(w, h, x => { const R = acak(o.benih || 7), c = o.c || '#8a6a42', r = o.r || Math.min(w, h) * .1; for (let i = 0; i < (o.n || 40); i++) { const a = R() * w, b = R() * h, q = r * (.4 + R()); x.globalAlpha = (o.a || .5) * (.5 + R() * .5); x.fillStyle = c; x.beginPath(); for (let k = 0; k <= 9; k++) { const t = k / 9 * Math.PI * 2, u = q * (.7 + R() * .5); x[k ? 'lineTo' : 'moveTo'](Math.max(0, Math.min(w, a + Math.cos(t) * u * 1.3)), Math.max(0, Math.min(h, b + Math.sin(t) * u))); } x.fill(); } }, { s: Math.min(40, 700 / Math.max(w, h)) });
/** Label melengkung di sisi tabung, menghadap +z. a: lebar sudut dalam derajat. */
export function label(r, h, a, f, o = {}) { const j = gambar(r * a * D, h, f, o), g = new CylinderGeometry(r + .02, r + .02, h, 28, 1, true, -a * D / 2, a * D); j.geometry.dispose(); j.geometry = g; return j; }
export const labelTeks = (r, h, a, s, o = {}) => label(r, h, a, (x, w, t) => { x.fillStyle = o.latar || '#fff'; x.fillRect(0, 0, w, t); const b = s.split('\n'), u = o.u || Math.min(t / (b.length * 1.5), 1.55 * w / Math.max(...b.map(q => q.length))); x.fillStyle = o.c || '#2b353b'; x.font = `700 ${u}px Atkinson, Arial`; x.textAlign = 'center'; x.textBaseline = 'middle'; b.forEach((q, i) => x.fillText(q, w / 2, t / 2 + (i - (b.length - 1) / 2) * u * 1.25 + u * .06)); if (o.pita) { x.fillStyle = o.pita; x.fillRect(0, t * .86, w, t * .14); } }, o);

// ---- pengikat
/** Sekrup: kepala di atas (y=0 sampai +), batang ke bawah. jenis: plus, minus, hex, L, bintang */
export function sekrup(r = .35, p = 1.6, jenis = 'plus', c = 'krom') {
  return grup(() => {
    const t = r * .7;
    if (jenis === 'hex') pelat(segi(6, r * 1.12), t * 1.1, c, { b: r * .08 }).ptr(-90).di(0, t * .55, 0);
    else if (jenis === 'L') { pelat(lubang(lingkar(r), Lb.segi(6, r * .52)), t * 1.3, c).ptr(-90).di(0, t * .65, 0); tab(r * .6, t * .3, 'gelap').di(0, t * .3, 0); }
    else { bubut([[0, 0], [r, 0], [r * .97, t * .35], [r * .6, t * .86], [0, t]], c, { n: 28 }); for (const a of jenis === 'minus' ? [0] : [0, 90]) kotak(r * 1.35, t * .4, r * .26, 0, 'hitam').di(0, t * .86, 0).ptr(0, a, 0); }
    tab(r * .5, p, 'besi', { n: 14 }).di(0, -p / 2, 0); for (let y = -p * .25; y > -p; y -= r * .42) donat(r * .5, r * .1, 'besi').ptr(84).di(0, y, 0);
  });
}
export const mur = (r = .5, t = .45, c = 'besi') => grup(() => { pelat(lubang(segi(6, r), Lb.lingkar(r * .52)), t, c, { b: r * .07 }).ptr(-90).di(0, 0, 0); });
export { Group, Mesh, Vector3, Quaternion, Shape, Path, BufferGeometry, Float32BufferAttribute };
