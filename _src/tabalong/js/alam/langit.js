// Langit, matahari, dan kabut menurut jam. Warnanya dipakai bersama oleh air dan kabut.
import * as T from 'three'; import { U } from './bahan.js';
const { sin, cos, PI, max, min } = Math, W = h => new T.Color(h), bt = (v, a, b) => max(a, min(b, v)), hl = (a, b, x) => { const t = bt((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
//        tinggi matahari: [puncak langit, kaki langit, cahaya matahari, kuat, langit-langit ambien, tanah ambien, kuat ambien]
const K = [[-14, '#04081a', '#0c1630', '#9db8ff', .0, '#3a4f86', '#141a26', .50], [-4, '#131d44', '#7a5a70', '#ff9a66', .0, '#55608c', '#2a2428', .62], [3, '#36548f', '#f5a765', '#ffa45e', 2.0, '#8c98b8', '#5a4638', .85], [14, '#3f7cc4', '#f0dcb8', '#ffd59a', 3.3, '#a8c4e0', '#6e6247', 1.0], [34, '#2c74c8', '#c4e0f0', '#fff0d2', 4.1, '#b4d2f0', '#6f7048', 1.08], [80, '#2268bf', '#bcdcf0', '#fff6e4', 4.4, '#b8d6f2', '#74764c', 1.1]];
export function cahaya(jam, mendung = 0) {
  const t = (jam - 6) / 12, el = jam >= 5 && jam <= 19 ? 76 * sin(PI * bt(t, -.084, 1.084)) : -20, az = PI * bt(t, -.1, 1.1); let i = 0; while (i < K.length - 2 && el > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], k = bt((el - a[0]) / (b[0] - a[0]), 0, 1), c = j => W(a[j]).lerp(W(b[j]), k), n = j => a[j] + (b[j] - a[j]) * k, mlm = 1 - hl(-10, 2, el), r = { el, malam: mlm, atas: c(1), kaki: c(2), sinar: c(3), kuat: n(4), amb: c(5), tanah: c(6), kamb: n(7), jam };
  const e = max(el, 2) * PI / 180; r.arah = new T.Vector3(cos(az) * cos(e), sin(e), .42 * cos(e) + .12).normalize(); if (mlm > .5) { r.arah.set(-.38, .74, .46).normalize(); r.sinar = W('#9fb6ee'); r.kuat = .95; }
  if (mendung > 0) { const g = W('#9fb0bc').multiplyScalar(1 - mlm * .86); r.atas.lerp(g, mendung * .8); r.kaki.lerp(W('#c5d0d6').multiplyScalar(1 - mlm * .86), mendung * .75); r.kuat *= 1 - mendung * .72; r.kamb *= 1 + mendung * .18; r.sinar.lerp(W('#dfe6ea'), mendung * .7); } r.mendung = mendung; return r;
}
export function buatLangit(c) {
  const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { uWk: U.uWk, uD: U.uD, a: { value: c.atas }, k: { value: c.kaki }, s: { value: c.sinar }, d: { value: c.arah }, q: { value: new T.Vector3(c.malam, c.mendung, max(0, c.kuat) / 4) } },
    vertexShader: 'varying vec3 v;void main(){v=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 v;uniform float uWk;uniform sampler2D uD;uniform vec3 a,k,s,d,q;void main(){vec3 n=normalize(v);float y=max(n.y,0.);vec3 c=mix(k,a,pow(y,.48));c=mix(c,k*.94,smoothstep(.0,-.12,n.y));float h=max(dot(n,d),0.);c+=s*(pow(h,9.)*.16+pow(h,64.)*.22)*(1.-q.y)*q.z*1.4;if(q.x<.5)c+=s*smoothstep(.99945,.99975,h)*9.*(1.-q.y);else{float b=smoothstep(.9992,.99945,h);c=mix(c,vec3(.92,.95,1.)*1.1,b);c+=vec3(.5,.6,.9)*pow(h,90.)*.22;vec2 g=n.xz/(abs(n.y)+.3)*34.;vec2 i=floor(g);float r=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453);float t=smoothstep(.965,1.,r)*smoothstep(.34,.0,length(fract(g)-.5))*(.6+.4*sin(uWk*2.+r*90.));c+=vec3(t)*smoothstep(.05,.4,n.y)*(1.-q.y);}
if(n.y>.01){vec2 p=n.xz/(n.y+.16);vec2 w=vec2(uWk*.0022,uWk*.0009);float f=texture2D(uD,p*.055+w).r*.55+texture2D(uD,p*.14+w*1.7).g*.28+texture2D(uD,p*.37+w*2.4).b*.17;float r=mix(.50,.24,q.y);float e=smoothstep(r,r+.26,f);float e2=texture2D(uD,(p+d.xz*.10)*.055+w).r*.6+texture2D(uD,(p+d.xz*.10)*.14+w*1.7).g*.4;float t=clamp(.62+(f-e2)*2.6,0.,1.);vec3 o=mix(mix(a,k,.55)*.80,mix(vec3(1.),s,.38)*(.55+.75*q.z)+k*.28,t);o=mix(o,vec3(.05,.06,.10),q.x*.88);c=mix(c,o,e*smoothstep(.01,.2,n.y)*.92);}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` }), o = new T.Mesh(new T.SphereGeometry(50, 32, 18), m); o.renderOrder = -100; o.frustumCulled = false; return o;
}
