// Air: sungai yang mengalir dengan buih, danau yang memantulkan langit, air terjun, dan kabut percikan.
import * as T from 'three'; import { U } from './bahan.js';
/** atribut geometri: al (arah alir x, z dan laju), dl (dalam m, buih 0..1). o: { dangkal, dalam, jernih } */
export function bahanAir(ch, o = {}) {
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: o.tulis ?? false, fog: true, side: o.dua ? T.DoubleSide : T.FrontSide, uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.fog), ...T.UniformsUtils.clone(T.UniformsLib.lights), uWk: U.uWk, uD: U.uD, a: { value: ch.atas }, k: { value: ch.kaki }, s: { value: ch.sinar }, d: { value: ch.arah }, am: { value: new T.Vector3() }, w1: { value: new T.Color(o.dangkal || '#7fb59a') }, w2: { value: new T.Color(o.dalam || '#1d4a3c') }, q: { value: new T.Vector4(o.jernih ?? 1.6, o.riak ?? 1, ch.kuat / 4, ch.malam) }, pt: { value: null }, uR: { value: new T.Vector4(0, 0, o.pantul ? 1 : 0, o.gelombang ?? 0) } },
    vertexShader: `attribute vec3 al;attribute vec2 dl;uniform float uWk;uniform vec4 uR;varying vec3 vP,vA;varying vec2 vL;varying vec4 vS;
#include <fog_pars_vertex>
void main(){vec3 p=position;vec4 w=modelMatrix*vec4(p,1.);if(uR.w>0.){float g=uR.w*smoothstep(0.,1.2,dl.x);w.y+=g*(sin(w.x*.55+uWk*1.1)*.5+sin(w.z*.43-uWk*.9+w.x*.2)*.5);}vP=w.xyz;vA=al;vL=dl;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;vS=gl_Position;
#include <fog_vertex>
}`,
    fragmentShader: `uniform float uWk;uniform sampler2D uD,pt;uniform vec3 a,k,s,d,am,w1,w2;uniform vec4 q,uR;varying vec3 vP,vA;varying vec2 vL;varying vec4 vS;
#include <common>
#include <fog_pars_fragment>
vec2 gr(vec2 p){vec4 t=texture2D(uD,p);vec4 u=texture2D(uD,p*1.9+.37);return vec2(t.r-t.g,t.b-t.a)+.6*vec2(u.g-u.b,u.r-u.a);}
void main(){float v=length(vA.xy);vec2 f=vA.xy;float lj=max(v,.001);
/* dua tahap arus yang bergantian supaya alirannya tidak terputus */
float t0=fract(uWk*.42),t1=fract(uWk*.42+.5),c=abs(t0*2.-1.);vec2 p0=vP.xz-f*t0*2.4,p1=vP.xz-f*t1*2.4+17.3;float r=q.y*(.35+min(v*.34,1.25));vec2 n=mix(gr(p0*.17)*.75+gr(p0*.51)*.5,gr(p1*.17)*.75+gr(p1*.51)*.5,c)*r+gr(vP.xz*.035+uWk*.012)*.35*q.y;
vec3 N=normalize(vec3(n.x*.62,1.,n.y*.62)),E=normalize(cameraPosition-vP);float jr=length(cameraPosition-vP);N=normalize(mix(N,vec3(0.,1.,0.),smoothstep(18.,120.,jr)*.72));
float fr=.02+.98*pow(1.-max(dot(E,N),0.),5.);vec3 R=reflect(-E,N);R.y=abs(R.y);vec3 lg=mix(k,a,pow(R.y,.48));lg+=s*pow(max(dot(R,d),0.),14.)*.25*q.z;
if(uR.z>.5){vec2 u=vS.xy/vS.w*.5+.5;u.x=1.-u.x;u+=N.xz*vec2(-.055,.11);lg=mix(lg,texture2D(pt,clamp(u,.002,.998)).rgb,.94);}
float dl=max(vL.x,0.);float tb=1.-exp(-dl*q.x);vec3 cy=am+s*max(d.y,0.)*q.z*1.1;vec3 b=mix(w1,w2,tb)*(.30+.70*cy);
float ks=texture2D(uD,vP.xz*.24+n*.12+uWk*.03).b*texture2D(uD,vP.xz*.31-n*.1-uWk*.025).r;b+=w1*s*q.z*smoothstep(.34,.55,ks)*.30*(1.-tb)*step(.01,dl);
vec3 o=mix(b,lg,fr);float sp=pow(max(dot(normalize(E+d),N),0.),280.)*q.z*2.2+pow(max(dot(normalize(E+d),N),0.),900.)*q.z*7.;o+=s*sp;
float bn=mix(texture2D(uD,p0*.33).g*.6+texture2D(uD,p0*.95).r*.4,texture2D(uD,p1*.33).g*.6+texture2D(uD,p1*.95).r*.4,c);float bh=vL.y*.86+smoothstep(.16,.0,dl)*.34;float b2=mix(texture2D(uD,p0*1.9).a,texture2D(uD,p1*1.9).a,c),b3=mix(texture2D(uD,p0*.11+.5).b,texture2D(uD,p1*.11+.5).b,c);float e=smoothstep(1.04-bh,1.34-bh*.74,bn+.30*(b2-.5)+.34*(b3-.5)+.28);float tb2=.62+.38*smoothstep(.25,.75,b2*.55+bn*.55);vec3 wb=mix(vec3(.56,.74,.72),vec3(.97,1.,.99),tb2)*(.30+.72*cy);o=mix(o,wb,clamp(e,0.,1.)*.93);
float al_=clamp(mix(.30+.66*tb,1.,fr)+e+sp,0.,1.);al_*=smoothstep(-.02,.05,dl);gl_FragColor=vec4(o,al_);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}` }); m.uniforms.am.value.set(ch.amb.r, ch.amb.g, ch.amb.b).multiplyScalar(ch.kamb * .62); return m;
}
/** air terjun: pita tegak dengan guratan jatuh. atribut uv: x melintang, y dari atas ke bawah (m) */
export function bahanTerjun(ch, o = {}) {
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, fog: true, uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.fog), uWk: U.uWk, uD: U.uD, s: { value: ch.sinar }, am: { value: new T.Vector3(ch.amb.r, ch.amb.g, ch.amb.b).multiplyScalar(ch.kamb * .7) }, q: { value: new T.Vector3(o.laju ?? 1, ch.kuat / 4, o.tipis ?? 0) } }, vertexShader: 'varying vec2 u;varying float h;\n#include <fog_pars_vertex>\nuniform float uWk;void main(){u=uv;vec3 p=position;vec4 mvPosition=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}', fragmentShader: `varying vec2 u;uniform float uWk;uniform sampler2D uD;uniform vec3 s,am,q;
#include <common>
#include <fog_pars_fragment>
void main(){float y=u.y,t=uWk*q.x;float j=sqrt(max(y,0.)+.15);vec2 p=vec2(u.x*1.6,j*1.05-t*.95);float a=texture2D(uD,p*vec2(.34,.20)).r*.5+texture2D(uD,p*vec2(.95,.33)+.3).g*.32+texture2D(uD,p*vec2(2.3,.62)+.7).b*.18;float e=smoothstep(.34+q.z*.12,.66,a);float tp=smoothstep(0.,.13,u.x-floor(u.x))*1.;vec3 c=mix(vec3(.50,.68,.66),vec3(.96,.99,.99),e)*(am+s*q.y*.95);float al=mix(.50,.97,e)*smoothstep(0.,.10,y+.02);gl_FragColor=vec4(c,al*(1.-q.z*.4*(1.-e)));
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}` }); return m;
}
/** kartu kabut lembut di pangkal air terjun dan di atas sungai */
export class Kabut { constructor(induk, peta, ch, L) { this.L = L; const g = new T.PlaneGeometry(1, 1), m = this.m = new T.MeshBasicMaterial({ map: peta, transparent: true, depthWrite: false, opacity: .5, color: ch.kaki.clone().lerp(new T.Color('#ffffff'), .5).multiplyScalar(ch.malam > .5 ? .25 : 1), fog: true }), n = this.n = new T.InstancedMesh(g, m, L.length); n.frustumCulled = false; n.renderOrder = 15; this.t = L.map(() => Math.random() * 9); induk.add(n); this.M = new T.Matrix4(); this.S = new T.Vector3(); this.P = new T.Vector3(); this.Q = new T.Quaternion(); }
  maju(dt, c) { this.Q.copy(c.quaternion); this.L.forEach(([x, y, z, s, h = 1], i) => { const t = this.t[i] += dt * .22, f = t % 1, k = s * (.7 + .8 * f); this.P.set(x + Math.sin(t * 1.7 + i) * s * .2, y + f * s * .5 * h, z + Math.cos(t * 1.3 + i) * s * .2); const a = Math.sin(f * Math.PI); this.S.set(k * a, k * a * .8, 1); this.n.setMatrixAt(i, this.M.compose(this.P, this.Q, this.S)); }); this.n.instanceMatrix.needsUpdate = true; } }
/** jala dari kisi titik: f(i, j) -> { p: [x,y,z], ... } ; A = { nama: banyak komponen } */
export function kisi(nu, nv, f, A = {}) { const n = (nu + 1) * (nv + 1), P = new Float32Array(n * 3), X = Object.fromEntries(Object.entries(A).map(([k, c]) => [k, new Float32Array(n * c)])), I = new (n > 65535 ? Uint32Array : Uint16Array)(nu * nv * 6); let q = 0; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++, q++) { const r = f(i, j); P.set(r.p, q * 3); for (const k in A) X[k].set(r[k], q * A[k]); } q = 0; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; I[q++] = a; I[q++] = b; I[q++] = a + 1; I[q++] = a + 1; I[q++] = b; I[q++] = b + 1; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); for (const k in A) g.setAttribute(k, new T.BufferAttribute(X[k], A[k])); g.setIndex(new T.BufferAttribute(I, 1)); return g; }
/** pantulan datar untuk danau: adegan digambar terbalik ke tekstur */
export class Cermin { constructor(r, y, sk = .5) { this.y = y; this.sk = sk; this.t = new T.WebGLRenderTarget(16, 16, { type: T.HalfFloatType }); this.c = new T.PerspectiveCamera(); this.kl = new T.Plane(new T.Vector3(0, 1, 0), -y + .02); this.r = r; }
  gambar(s, c, L, sembunyi) { const r = this.r, v = r.getDrawingBufferSize(new T.Vector2()), w = Math.max(64, v.x * this.sk | 0), h = Math.max(64, v.y * this.sk | 0); if (this.t.width !== w || this.t.height !== h) this.t.setSize(w, h); const k = this.c; c.updateMatrixWorld(); k.copy(c); const M = new T.Matrix4().set(1, 0, 0, 0, 0, -1, 0, 2 * this.y, 0, 0, 1, 0, 0, 0, 0, 1); k.matrixAutoUpdate = false; k.matrixWorldAutoUpdate = false; k.matrixWorld.multiplyMatrices(M, c.matrixWorld); k.matrixWorldInverse.copy(k.matrixWorld).invert(); k.projectionMatrix.copy(c.projectionMatrix); k.projectionMatrix.elements[0] *= -1; const sb = sembunyi.map(o => o.visible); sembunyi.forEach(o => o.visible = false); const sh = r.shadowMap.autoUpdate, cp = r.clippingPlanes; r.shadowMap.autoUpdate = false; r.clippingPlanes = [this.kl]; const tm = r.toneMapping; r.toneMapping = T.NoToneMapping; r.setRenderTarget(this.t); r.clear(); r.render(s, k); r.setRenderTarget(null); r.toneMapping = tm; r.clippingPlanes = cp; r.shadowMap.autoUpdate = sh; sembunyi.forEach((o, i) => o.visible = sb[i]); for (const m of L) m.uniforms.pt.value = this.t.texture; }
  buang() { this.t.dispose(); } }
