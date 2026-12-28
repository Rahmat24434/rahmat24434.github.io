// Panggung gambar: menata model, memotret dengan garis tepi, dan menghitung letak nomor. Dipakai saat membuat gambar dan saat gambar diputar di halaman.
import { WebGLRenderer, Scene, PerspectiveCamera, OrthographicCamera, HemisphereLight, DirectionalLight, Mesh, PlaneGeometry, ShadowMaterial, ShaderMaterial, MeshBasicMaterial, WebGLRenderTarget, HalfFloatType, NearestFilter, LinearFilter, ColorManagement, LinearSRGBColorSpace, Box3, Vector3, Vector2, PCFShadowMap, DoubleSide, Color, Quaternion, MeshLambertMaterial, DataUtils } from 'three';
import { D } from './bentuk.js';
ColorManagement.enabled = false;
const V = (...a) => new Vector3(...a);
const VS = 'varying vec3 vN;varying float vZ;void main(){vec4 m=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vZ=-m.z;gl_Position=projectionMatrix*m;}';
const FS = 'uniform float id;varying vec3 vN;varying float vZ;void main(){vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.);gl_FragColor=vec4(n.xy,id,vZ);}';
const FK = `precision highp float;uniform sampler2D tC,tN,tG;uniform vec2 px;uniform float tb,lb,ada;uniform vec3 tinta,aksen;varying vec2 u;
float luar(sampler2D t,vec4 o,float r){float h=0.;for(int i=0;i<4;i++){float a=float(i)*.7854+.39;vec2 d=vec2(cos(a),sin(a))*px*r;vec4 p=texture2D(t,u+d),q=texture2D(t,u-d);float l=abs(p.a+q.a-2.*o.a)/lb;h=max(h,smoothstep(.009,.016,l)*(1.-step(300.,o.a)*0.));}return h;}
float dalam(sampler2D t,vec4 o,float r){float h=0.;if(o.a>9000.)return 0.;for(int i=0;i<4;i++){float a=float(i)*.7854;vec2 d=vec2(cos(a),sin(a))*px*r;vec4 p=texture2D(t,u+d),q=texture2D(t,u-d);
 float n=max(length(p.rg-o.rg),length(q.rg-o.rg));float s=max(step(.25,abs(abs(p.b)-abs(o.b))),step(.25,abs(abs(q.b)-abs(o.b))));h=max(h,max(s,smoothstep(.34,.55,n)));}return h;}
float halo(sampler2D t,vec4 o,float r){if(o.b<0.)return 0.;float h=0.;for(int i=0;i<20;i++){float a=float(i)*.31416;vec2 d=vec2(cos(a),sin(a))*px*r;vec4 p=texture2D(t,u+d),q=texture2D(t,u+d*.5);if(p.b<-.1&&p.a<o.a+lb*.01)h=1.;if(q.b<-.1&&q.a<o.a+lb*.01)h=1.;}return h;}
void main(){vec4 c=texture2D(tC,u),o=texture2D(tN,u);
 float L=luar(tN,o,tb),I=dalam(tN,o,tb*.62);float g=max(L*.92,I*.5);
 c=vec4(mix(c.rgb,tinta,g),max(c.a,g));
 if(ada>.5){vec4 k=texture2D(tG,u),m=k;for(int i=0;i<8;i++){float a=float(i)*.7854;vec4 q=texture2D(tG,u+vec2(cos(a),sin(a))*px*tb);if(q.a<m.a)m=q;}
 float lihat=(fract(abs(m.b))>.25||m.a<o.a+lb*.004)?1.:0.;float l=max(luar(tG,k,tb*.8)*.62,dalam(tG,k,tb*.5)*.26)*lihat;c=vec4(mix(c.rgb,tinta,l),max(c.a,l));float hg=halo(tG,k,tb*2.7);c=vec4(mix(c.rgb,aksen,hg),max(c.a,hg));}
 float h=halo(tN,o,tb*2.7);c=vec4(mix(c.rgb,aksen,h),max(c.a,h));gl_FragColor=c;}`;
const TEMBUS = new MeshLambertMaterial({ color: '#8fb2c4', transparent: true, opacity: .13, depthWrite: false, side: DoubleSide });

export class Panggung {
  constructor(kanvas, o = {}) {
    const r = this.r = new WebGLRenderer({ canvas: kanvas, alpha: true, antialias: false, preserveDrawingBuffer: true, powerPreference: 'low-power' });
    r.outputColorSpace = LinearSRGBColorSpace; r.setClearColor(0, 0); r.shadowMap.enabled = true; r.shadowMap.type = PCFShadowMap; r.autoClear = true;
    this.alat = o.alat; this.simpanAlat = {}; this.tinta = new Color(o.tinta || '#26323a'); this.aksen = new Color(o.aksen || '#e5402b');
    this.s = new Scene(); this.kam = new PerspectiveCamera(20, 4 / 3, 1, 4000);
    this.langit = new HemisphereLight('#ffffff', '#b9c4cb', 2.15); this.s.add(this.langit);
    this.surya = new DirectionalLight('#fffdf6', 1.7); this.surya.castShadow = true; this.surya.shadow.mapSize.set(2048, 2048); this.surya.shadow.bias = -.0006; this.surya.shadow.radius = 5; this.s.add(this.surya, this.surya.target);
    this.lantai = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ opacity: .2, color: '#15212a' })); this.lantai.rotation.x = -Math.PI / 2; this.lantai.receiveShadow = true; this.lantai.userData.lantai = true; this.s.add(this.lantai);
    const rt = f => new WebGLRenderTarget(4, 4, { type: HalfFloatType, minFilter: f, magFilter: f, depthBuffer: true });
    this.tC = rt(LinearFilter); this.tN = rt(NearestFilter); this.tG = rt(NearestFilter);
    this.kom = new ShaderMaterial({ vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: FK, uniforms: { tC: { value: this.tC.texture }, tN: { value: this.tN.texture }, tG: { value: this.tG.texture }, px: { value: new Vector2() }, tb: { value: 1.5 }, lb: { value: 40 }, ada: { value: 0 }, tinta: { value: this.tinta }, aksen: { value: this.aksen } }, depthTest: false, depthWrite: false, transparent: true, premultipliedAlpha: true });
    this.sk = new Scene(); this.sk.add(new Mesh(new PlaneGeometry(2, 2), this.kom)); this.ok = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.ukur(o.w || 960, o.h || 720, o.ss || 2);
  }
  ukur(w, h, ss) { this.w = w; this.h = h; this.ss = ss; this.r.setPixelRatio(1); this.r.setSize(w * ss, h * ss, false); for (const t of [this.tC, this.tN, this.tG]) t.setSize(w * ss, h * ss); this.kom.uniforms.px.value.set(1 / (w * ss), 1 / (h * ss)); this.kom.uniforms.tb.value = .78 * ss * Math.max(.8, w / 960); this.kam.aspect = w / h; this.kam.updateProjectionMatrix(); }
  /** Pasang model baru di panggung. */
  pasang(kit) {
    if (this.kit === kit) return; if (this.kit) this.s.remove(this.kit.akar); this.kit = kit; this.s.add(kit.akar);
    if (!kit.siap) { kit.siap = 1; kit.asal = {}; for (const [n, g] of Object.entries(kit.bagian)) kit.asal[n] = [g.position.clone(), g.quaternion.clone()]; }
  }
  cari(n) { const [a, b] = n.split('@'), g = this.kit.bagian[a] || this.kit.titik[a] || this.pasangan?.[a]; if (!g) throw new Error('bagian tidak ada: ' + a); g.updateWorldMatrix(true, true); const k = new Box3(); if (this.kit.titik[a]) return g.getWorldPosition(V()).add(b ? V(...b.split(',').map(Number)) : V()); g.traverse(m => m.isMesh && !m.userData.stiker && k.expandByObject(m, false)); const p = k.isEmpty() ? k.setFromObject(g).getCenter(V()) : k.getCenter(V()); return b ? p.add(V(...b.split(',').map(Number))) : p; }
  letak(a) { return typeof a === 'string' ? this.cari(a) : V(...a); }
  /** Tata satu adegan. g: {k:[az,el,dekat,geser x,geser y], f:[fokus], h:[sembunyi], o:[hanya], m:{bagian:[dx,dy,dz,rx,ry,rz]}, s:[sorot], t:[tembus], a:[[alat,di,arah,putar]], p:[panah], n:[nomor], lantai} */
  tata(g, maju = 1) {
    this.g = g; const K = this.kit, bg = K.bagian;
    for (const [n, x] of Object.entries(bg)) { const [p, q] = K.asal[n]; x.position.copy(p); x.quaternion.copy(q); x.visible = true; }
    K.akar.rotation.set(...(g.r || [0, 0, 0]).slice(0, 3).map(x => x * D)); K.akar.position.set(0, 0, 0);
    const perlu = (l, f) => (l || []).forEach(n => { if (!bg[n]) throw new Error('bagian tidak ada: ' + n + ' (ada: ' + Object.keys(bg).join(' ') + ')'); f(bg[n], n); });
    if (g.o) { for (const x of Object.values(bg)) x.visible = false; perlu(g.o, x => { for (let y = x; y && y !== K.akar; y = y.parent) y.visible = true; x.traverse(z => { if (z.name) z.visible = true; }); }); }
    perlu(g.h, x => { x.visible = false; });
    this.jejak = [];
    for (const [n, m] of Object.entries(g.m || {})) { perlu([n], x => { const d = m === 1 ? x.userData.lepas || [0, 0, 0] : m, a = this.cari(n); if (d.length > 3) { x.quaternion.premultiply(new Quaternion().setFromEuler(new (x.rotation.constructor)((d[3] || 0) * D * maju, (d[4] || 0) * D * maju, (d[5] || 0) * D * maju))); const c = this.cari(n); x.position.add(x.parent.worldToLocal(a.clone()).sub(x.parent.worldToLocal(c))); } x.position.add(V(d[0], d[1], d[2]).multiplyScalar(maju)); const b = this.cari(n); if (g.j !== false && a.distanceTo(b) > .01) this.jejak.push([a, b, n]); }); }
    // alat bantu di sekitar benda
    this.pasangan = {}; if (this.kelAlat) this.s.remove(this.kelAlat); this.kelAlat = new (K.akar.constructor)(); this.s.add(this.kelAlat);
    (g.a || []).forEach(([n, di, ar, pt = 0, sk = 1, nama]) => { if (!this.alat[n]) throw new Error('alat tidak ada: ' + n); const kit = this.alat[n](); const x = kit.akar; x.position.copy(this.letak(di)); x.scale.setScalar(sk); if (ar) { x.quaternion.setFromUnitVectors(V(0, 1, 0), V(...ar).normalize()); } x.quaternion.multiply(new Quaternion().setFromAxisAngle(V(0, 1, 0), pt * D)); this.kelAlat.add(x); this.pasangan[nama || n] = x; });
    const S = new Set(), T = new Set(); const kumpul = (l, s) => (l || []).forEach(n => { const x = bg[n] || this.pasangan[n]; if (!x) throw new Error('bagian tidak ada: ' + n); x.traverse(m => s.add(m)); }); kumpul(g.s, S); kumpul(g.t, T);
    let no = 1, nt = 1; const gab = new Map(); this.mesh = [];
    this.s.updateMatrixWorld(true);
    this.s.traverseVisible(m => { if (!m.isMesh || m.userData.lantai) return; let id; const kg = m.userData.gab; if (kg) { const kk = kg; id = gab.get(kk) || (gab.set(kk, no++), no - 1); } else id = no++; if (T.has(m)) id = (nt++ % 900) + .5; if (S.has(m)) id = -id; if (!m.userData.idm) m.userData.idm = new ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { id: { value: 0 } }, side: DoubleSide }); m.userData.idm.uniforms.id.value = id; if (!m.userData.asli) m.userData.asli = m.material; m.userData.tembus = T.has(m); this.mesh.push(m); });
    // kotak pembatas untuk cahaya dan bidikan
    const k = new Box3(); this.mesh.forEach(m => k.expandByObject(m, false)); this.kotak = k; const c = k.getCenter(V()), u = k.getSize(V()).length() / 2;
    const [az, el] = g.k || [30, 25]; const la = (az - 48) * D, le = 52 * D; this.surya.position.set(c.x + Math.sin(la) * Math.cos(le) * u * 3, c.y + Math.sin(le) * u * 3, c.z + Math.cos(la) * Math.cos(le) * u * 3); this.surya.target.position.copy(c); const q = this.surya.shadow.camera; q.left = q.bottom = -u * 1.25; q.right = q.top = u * 1.25; q.near = u * .5; q.far = u * 6; q.updateProjectionMatrix(); this.surya.shadow.normalBias = u * .0022;
    this.lantai.visible = g.lantai !== false; this.lantai.position.set(c.x, typeof g.lantai === 'number' ? g.lantai : g.r || g.lantai === 'bawah' ? k.min.y : Math.min(0, k.min.y), c.z); this.lantai.scale.setScalar(u * 8);
    this.bidik(g); return this;
  }
  /** Arahkan kamera supaya yang penting pas di bingkai. */
  bidik(g) {
    const [az = 30, el = 25, dk = 1, gx = 0, gy = 0] = g.k || [], K = this.kam, arah = V(Math.sin(az * D) * Math.cos(el * D), Math.sin(el * D), Math.cos(az * D) * Math.cos(el * D)), P = []; const fk = new Set();
    if (g.f && g.f.length === 2 && g.f.every(Array.isArray)) { const [a, b] = g.f; for (let i = 0; i < 8; i++) P.push(V((i & 1 ? a : b)[0], (i & 2 ? a : b)[1], (i & 4 ? a : b)[2])); } else if (g.f) g.f.forEach(n => { if (Array.isArray(n)) return P.push(V(...n)); const x = this.kit.bagian[n] || this.pasangan[n]; if (!x) throw new Error('fokus tidak ada: ' + n); x.traverse(m => fk.add(m)); });
    for (const m of this.mesh) { if (g.f && !fk.has(m)) continue; const b = m.geometry.boundingBox || (m.geometry.computeBoundingBox(), m.geometry.boundingBox); for (let i = 0; i < 8; i++) P.push(V(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(m.matrixWorld)); }
    if (!P.length) throw new Error('tidak ada yang dibidik');
    const t = new Box3().setFromPoints(P).getCenter(V()); let j = new Box3().setFromPoints(P).getSize(V()).length() * 3; const th = Math.tan(K.fov * D / 2);
    for (let i = 0; i < 8; i++) {
      K.position.copy(t).addScaledVector(arah, j); K.up.set(0, 1, 0); if (Math.abs(el) > 88) K.up.set(-Math.sin(az * D), 0, -Math.cos(az * D)); K.lookAt(t); K.updateMatrixWorld(true); K.near = Math.max(.1, j * .05); K.far = j * 20; K.updateProjectionMatrix();
      let a = 9, b = -9, c = 9, d = -9; for (const p of P) { const q = p.clone().project(K); a = Math.min(a, q.x); b = Math.max(b, q.x); c = Math.min(c, q.y); d = Math.max(d, q.y); }
      const kn = V().setFromMatrixColumn(K.matrixWorld, 0), at = V().setFromMatrixColumn(K.matrixWorld, 1); t.addScaledVector(kn, (a + b) / 2 * j * th * K.aspect).addScaledVector(at, (c + d) / 2 * j * th); j *= Math.max((b - a) / 2, (d - c) / 2) / .84;
    }
    j /= dk; const kn = V().setFromMatrixColumn(K.matrixWorld, 0), at = V().setFromMatrixColumn(K.matrixWorld, 1); t.addScaledVector(kn, -gx * j * th * K.aspect * 2).addScaledVector(at, -gy * j * th * 2);
    this.pusat = t; this.jarak = j; this.az = az; this.el = el; this.arahkan();
  }
  arahkan() { const K = this.kam, { az, el, jarak: j, pusat: t } = this; K.position.set(t.x + Math.sin(az * D) * Math.cos(el * D) * j, t.y + Math.sin(el * D) * j, t.z + Math.cos(az * D) * Math.cos(el * D) * j); K.up.set(0, 1, 0); if (Math.abs(el) > 88) K.up.set(-Math.sin(az * D), 0, -Math.cos(az * D)); K.near = Math.max(.1, j * .05); K.far = j * 20; K.updateProjectionMatrix(); K.lookAt(t); K.updateMatrixWorld(true); this.kom.uniforms.lb.value = 2 * j * Math.tan(K.fov * D / 2) * K.aspect; }
  lapis = m => m.userData.tembus || (m.userData.asli.userData.bening && !m.userData.stiker);
  potret() {
    const { r, s, kam } = this, lt = this.lantai.visible; let ada = false;
    for (const m of this.mesh) { m.material = m.userData.tembus ? TEMBUS : m.userData.asli; if (m.userData.tembus) ada = true; m.userData.cs = m.castShadow; if (m.userData.tembus) m.castShadow = false; if (m.userData.stiker && m.userData.tembus) m.visible = false; }
    r.shadowMap.autoUpdate = true; r.setRenderTarget(this.tC); r.setClearColor(0, 0); r.clear(); r.render(s, kam);
    r.shadowMap.autoUpdate = false; this.lantai.visible = false;
    const lapis = this.lapis;
    if (!this.sj) { const j = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'void main(){gl_FragColor=vec4(0.,0.,0.,10000.);}', depthWrite: false, depthTest: false })); j.frustumCulled = false; this.sj = new Scene(); this.sj.add(j); }
    const lalu = (t, pakai) => { const sm = []; for (const m of this.mesh) { m.material = m.userData.idm; if (!pakai(m)) { sm.push([m, m.visible]); m.visible = false; } } r.setRenderTarget(t); r.autoClear = false; r.clear(); r.render(this.sj, this.ok); r.clearDepth(); r.render(s, kam); r.autoClear = true; sm.forEach(([m, v]) => { m.visible = v; }); };
    lalu(this.tN, m => !m.userData.stiker && !lapis(m)); if (this.mesh.some(m => lapis(m))) { ada = true; lalu(this.tG, m => !m.userData.stiker && lapis(m)); }
    for (const m of this.mesh) { m.material = m.userData.asli; m.castShadow = m.userData.cs; if (m.userData.stiker) m.visible = true; } this.lantai.visible = lt; r.shadowMap.autoUpdate = true;
    this.kom.uniforms.ada.value = ada ? 1 : 0; r.setRenderTarget(null); r.setClearColor(0, 0); r.clear(); r.render(this.sk, this.ok); return this;
  }
  px(p) { const q = p.clone().project(this.kam); return [(q.x + 1) / 2 * this.w, (1 - q.y) / 2 * this.h]; }
  /** Panah dan garis putus di atas gambar. */
  hias(x) {
    const g = this.g, L = this.w / 960; x.save(); x.lineCap = 'round'; x.lineJoin = 'round';
    const garis = (P, w, c) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); P.forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](...q)); x.stroke(); };
    for (const [a, b] of this.jejak || []) { const p = this.px(a), q = this.px(b); if (Math.hypot(p[0] - q[0], p[1] - q[1]) < 40 * L) continue; x.setLineDash([2 * L, 9 * L]); garis([p, q], 3 * L, '#26323acc'); x.setLineDash([]); }
    for (const [j, ...a] of g.p || []) {
      let P; if (j === 'busur') { const [c, sb, R, m, sp] = a, o = this.letak(c), n = V(...sb).normalize(), e1 = Math.abs(n.y) > .9 ? V(1, 0, 0) : V(0, 1, 0).cross(n).normalize(), e2 = n.clone().cross(e1); P = Array.from({ length: 33 }, (_, i) => { const t = (m + sp * i / 32) * D; return this.px(o.clone().addScaledVector(e1, R * Math.cos(t)).addScaledVector(e2, R * Math.sin(t))); }); }
      else P = [this.px(this.letak(a[0])), this.px(this.letak(a[1]))];
      if (j === 'putus') { x.setLineDash([2 * L, 9 * L]); garis(P, 3 * L, '#26323acc'); x.setLineDash([]); continue; }
      const w = 11 * L, k = 30 * L, n = P.length, ujung = P[n - 1]; let i = n - 2; while (i > 0 && Math.hypot(P[i][0] - ujung[0], P[i][1] - ujung[1]) < k * .9) i--; const s = Math.atan2(ujung[1] - P[i][1], ujung[0] - P[i][0]), pk = [ujung[0] - Math.cos(s) * k * .8, ujung[1] - Math.sin(s) * k * .8], B = [...P.slice(0, i + 1), pk];
      const kep = t => { x.beginPath(); x.moveTo(ujung[0] + Math.cos(s) * t, ujung[1] + Math.sin(s) * t); for (const v of [2.55, -2.55]) x.lineTo(ujung[0] + Math.cos(s + v) * (k + t), ujung[1] + Math.sin(s + v) * (k + t)); x.closePath(); };
      garis(B, w + 7 * L, '#fff'); kep(5 * L); x.fillStyle = '#fff'; x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 5 * L; x.stroke(); garis(B, w, '#e5402b'); kep(0); x.fillStyle = '#e5402b'; x.fill(); x.strokeStyle = '#e5402b'; x.lineWidth = 3 * L; x.stroke();
    }
    x.restore();
  }
  nomor() { return (this.g.n || []).map(a => this.px(this.letak(a))); }
  /** Titik nomor yang pasti jatuh di bagian yang terlihat. Mengembalikan [x, y, posisi 3D, terlihat]. Panggil setelah potret(). */
  jangkar() {
    const g = this.g; if (!(g.n || []).length) return []; const W = this.w * this.ss, H = this.h * this.ss, q = 6, C = Math.ceil(W / q), R = Math.ceil(H / q), th = Math.tan(this.kam.fov * D / 2);
    const baca = t => { const b = new Uint16Array(W * H * 4); this.r.readRenderTargetPixels(t, 0, 0, W, H, b); const id = new Float32Array(C * R), z = new Float32Array(C * R); for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const i = ((H - 1 - Math.min(H - 1, y * q)) * W + Math.min(W - 1, x * q)) * 4; id[y * C + x] = Math.abs(DataUtils.fromHalfFloat(b[i + 2])); z[y * C + x] = DataUtils.fromHalfFloat(b[i + 3]); } return { id, z }; };
    const N = baca(this.tN), G = this.mesh.some(m => this.lapis(m)) ? baca(this.tG) : null;
    return g.n.map(a => {
      const p3 = this.letak(a), p = this.px(p3); if (typeof a !== 'string') return [p[0], p[1], p3, 1]; const [n, off] = a.split('@'), b = this.kit.bagian[n] || this.pasangan[n]; if (!b) return [p[0], p[1], p3, 1];
      const sn = new Set(), sg = new Set(); b.traverse(m => { if (m.isMesh && m.userData.idm && !m.userData.stiker && this.mesh.includes(m)) (this.lapis(m) ? sg : sn).add(Math.abs(m.userData.idm.uniforms.id.value)); });
      const M = new Uint8Array(C * R); let ada = 0; for (let i = 0; i < C * R; i++) if (N.z[i] < 9000 && sn.has(N.id[i])) { M[i] = 1; ada++; } else if (G && G.z[i] < 9000 && sg.has(G.id[i]) && (G.id[i] % 1 || G.z[i] < N.z[i] + .5)) { M[i] = 2; ada++; }
      if (!ada) return [p[0], p[1], p3, sn.size || sg.size ? 0 : 1];
      let t = null; const cx = p[0] * this.ss / q, cy = p[1] * this.ss / q; for (let y = 3; y < R - 3; y++) for (let x = 3; x < C - 3; x++) { const i = y * C + x; if (!M[i]) continue; let s = 0; for (let v = -3; v < 4; v++) for (let u = -3; u < 4; u++) if (M[i + v * C + u]) s++; const j = Math.hypot(x - cx, y - cy), nilai = off ? j + (s < 12 ? (12 - s) * .8 : 0) : j * .55 + (s < 34 ? (34 - s) * 1.1 : 0); if (!t || nilai < t[0]) t = [nilai, x, y, i]; }
      if (!t) return [p[0], p[1], p3, 1]; const X = t[1] * q / this.ss, Y = t[2] * q / this.ss, z = M[t[3]] === 1 ? N.z[t[3]] : G.z[t[3]], v = V((X / this.w * 2 - 1) * th * this.kam.aspect * z, (1 - Y / this.h * 2) * th * z, -z).applyMatrix4(this.kam.matrixWorld); return [X, Y, v, 1];
    });
  }
}
