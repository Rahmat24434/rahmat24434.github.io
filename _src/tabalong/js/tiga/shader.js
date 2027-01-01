// Naungan (shader) untuk mode 3D. Semua letak dihitung relatif terhadap kamera supaya tetap teliti di peta selebar 100 km.
import { CAT, VELG, LAMPU, glsl } from '../warnacat.js';
const P = 'precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DArray;precision highp sampler2DArrayShadow;\n';
// Di Windows (Direct3D) pengambilan tekstur biasa di dalam percabangan membuat semua cabang ikut dihitung, jadi bayangan dibaca dengan turunan nol.
const D3D = typeof navigator !== 'undefined' && /Windows/.test(navigator.userAgent) ? '#define SB(q) textureGrad(uTB,q,vec2(0.),vec2(0.))\n' : '#define SB(q) texture(uTB,q)\n';
import { RUMUS } from './foto.js';
export const V = '#version 300 es\n' + P, F = '#version 300 es\n' + P + D3D + 'layout(location=0) out vec4 o;\n';
/** nilai bersama satu bingkai. uO: geser dunia (mod 960), tinggi kamera, waktu. uHj: hujan, genangan, angin, 1/ukuran bayangan. uMt: mutu */
export const UB = `layout(std140) uniform G{mat4 uVP;mat4 uBy[3];vec4 uO;vec4 uS;vec4 uSc;vec4 uAa;vec4 uAb;vec4 uKb;vec4 uZn;vec4 uGl;vec4 uLm;vec4 uSr;vec4 uSa;vec4 uHj;vec4 uCs;vec4 uMt;};\n`;
export const CAHAYA = UB + `uniform sampler2DArrayShadow uTB;uniform sampler2D uLamp,uDr;
vec3 lin(vec3 c){return c*(c*(c*.305306011+.682171111)+.012522878);}
vec4 enk(vec3 c){c=max(c,vec3(0.));return vec4(sqrt(c/(1.+max(c.r,max(c.g,c.b)))),1.);}
/** daun yang basah lebih pekat hijaunya. Daun dan rumput asli memantulkan jauh lebih sedikit cahaya daripada tembok: nilainya disamakan dengan foto Tabalong di siang hari (warna tengah hijau 55, 65, 39) */
vec3 hijau(vec3 a){float l=dot(a,vec3(.25,.60,.15));return max(mix(vec3(l)*vec3(1.04,1.,.84),a,.78+uSc.w*.50),vec3(l*.10))*mix(mix(vec3(.37,.355,.36),vec3(.42,.385,.33),uSc.w),vec3(.84,.84,.92),uAa.w);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float bayang(vec3 p,vec3 n){float d=length(p);if(d>uCs.w||uS.w<.01)return 1.;int c=d<uCs.x?0:d<uCs.y?1:2;float nb=c==0?.035:c==1?.12:.45;vec4 s=uBy[c]*vec4(p+n*nb,1.);vec3 q=s.xyz*.5+.5;if(q.z>=1.||q.x<0.||q.y<0.||q.x>1.||q.y>1.)return 1.;float t=uHj.w,h=0.,b=c==0?.0006:c==1?.0010:.0018;q.z-=b;
if(uMt.x<1.5||(c>0&&uMt.x<5.)){h=SB(vec4(q.xy,float(c),q.z));}
else if(uMt.x<4.5){h=(SB(vec4(q.xy+vec2(-.75,-.25)*t,float(c),q.z))+SB(vec4(q.xy+vec2(.25,-.75)*t,float(c),q.z))+SB(vec4(q.xy+vec2(.75,.25)*t,float(c),q.z))+SB(vec4(q.xy+vec2(-.25,.75)*t,float(c),q.z)))*.25;}
else{float a=ign(gl_FragCoord.xy)*6.2831853;for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)*.125)*(c==0?2.1:1.4),g=a+float(i)*2.3999632;h+=SB(vec4(q.xy+vec2(cos(g),sin(g))*r*t,float(c),q.z));}h*=.125;}
return mix(h,1.,smoothstep(uCs.w*.82,uCs.w,d));}
vec3 langit(vec3 d){float h=max(d.z,0.);vec3 c=mix(uZn.rgb,uKb.rgb,pow(1.-h,3.4));float s=max(dot(d,uS.xyz),0.);c+=uGl.rgb*(pow(s,5.)*.22+pow(s,48.)*.55);return mix(c,uAb.rgb*.85+uKb.rgb*.10,smoothstep(.03,-.14,d.z));}
vec3 kabut(vec3 c,vec3 p){float d=length(p);vec3 v=p/max(d,1e-3);float q=p.z*uKb.w,f=abs(q)>.0005?(1.-exp(-q))/q:1.,a=1.-exp(-uAb.w*d*clamp(f,.02,6.));vec3 k=uKb.rgb+uGl.rgb*(pow(max(dot(v,uS.xyz),0.),6.)*.55+.03);return mix(c,k,min(a,1.));}
vec3 lampu(vec3 p,float h){vec2 q=(p.xy-uLm.xy)*uLm.z+.5;if(uLm.w<.01||q.x<0.||q.y<0.||q.x>1.||q.y>1.)return vec3(0.);return textureLod(uLamp,q,0.).rgb*4.*uLm.w*exp(-max(h-3.4,0.)*.42);}
vec3 sorot(vec3 p,vec3 n,out float sp){sp=0.;if(uSr.w<.01)return vec3(0.);vec3 d=p-uSr.xyz;float l=length(d);d/=l;vec3 a=uSa.xyz;float y=dot(d.xy,a.xy)/max(length(d.xy)*length(a.xy),.001),w=smoothstep(uSa.w,mix(uSa.w,1.,.55),y)*smoothstep(-.34,-.02,d.z-a.z*.0+.02)*smoothstep(.20,.02,d.z)*smoothstep(0.,2.2,dot(p.xy-uSr.xy,normalize(a.xy)));float f=uSr.w*w/(1.+l*l*.0075);sp=f;return vec3(1.,.93,.80)*f*(.35+.65*max(dot(n,-d),0.));}
float GGX(float nh,float a){float a2=a*a,d=nh*nh*(a2-1.)+1.;return a2/(3.14159*d*d+1e-5);}
/** al = warna, n = arah permukaan, ks = kasar, lg = logam, ao = teduh sudut, h = tinggi di atas tanah */
vec3 terangi(vec3 al,vec3 n,vec3 ng,vec3 p,float ks,float lg,float ao,float h){vec3 v=normalize(-p),du=dFdx(n),dv=dFdy(n);float va=min(.5*(dot(du,du)+dot(dv,dv)),.20);ks=sqrt(sqrt(min(1.,ks*ks*ks*ks+va)));float sh=bayang(p,ng),nl=max(dot(n,uS.xyz),0.)*sh*uS.w,sp;vec3 am=mix(uAb.rgb,uAa.rgb,n.z*.5+.5)*ao,sr=sorot(p,n,sp),lm=lampu(p,h);
vec3 c=al*(1.-lg)*(am+uSc.rgb*nl+sr+lm*(.55+.45*ao));if(ks<.82||lg>0.){float nv=max(dot(n,v),.02);vec3 f0=mix(vec3(.04),al,lg),fr=f0+(max(vec3(1.-ks),f0)-f0)*pow(1.-nv,5.);
vec3 hv=normalize(v+uS.xyz);float a=max(ks*ks,.012);c+=uSc.rgb*nl*min(GGX(max(dot(n,hv),0.),a)*.25/max(.25,nv),24.)*mix(f0,vec3(1.),pow(1.-max(dot(v,hv),0.),5.));
vec3 r=reflect(-v,n);float kl=(1.-ks)*(1.-ks);vec3 lk=ks<.45?langit(vec3(r.xy,mix(r.z,max(r.z,.12),ks))):mix(uKb.rgb,uZn.rgb,clamp(r.z*1.1,0.,1.));c+=lk*fr*kl*mix(ao,1.,.25)+lm*fr*kl*.8+sr*kl*.10;}return c;}
`;
export const BAHAN = `uniform sampler2DArray uBh;const float UK[16]=float[16](2.,2.6,1.8,1.44,1.6,1.,3.,1.2,2.4,1.25,2.2,3.6,2.4,2.,1.4,1.);
/** pola halus menurut arah bidang: balik nilai terang, n diubah */
float pola(int L,vec3 q,vec3 g,inout vec3 n,mat3 M,float k,vec3 dx,vec3 dy){vec3 t=abs(g.z)<.985?normalize(vec3(-g.y,g.x,0.)):vec3(1.,0.,0.),b=cross(g,t);vec2 uv=vec2(dot(q,t),dot(q,b))/UK[L];vec2 a=vec2(dot(dx,t),dot(dx,b)),e=vec2(dot(dy,t),dot(dy,b));float u=dot(a,a),w=dot(e,e);vec4 s=textureLod(uBh,vec3(uv.x,uv.y,float(L)),.5*log2(max(mix(min(u,w),max(u,w),.4)/(UK[L]*UK[L]),1e-12))+float(textureSize(uBh,0).x>300?9:8));vec2 m=(s.rg*2.-1.)*k;n=normalize(n+M*(t*m.x+b*m.y));return s.b*2.;}
`;
// ---------- model pejal ----------
const INST = `layout(location=5) in vec4 i0;layout(location=6) in vec4 i1;layout(location=7) in vec4 i2;layout(location=8) in vec4 i3;uniform vec3 uA,uD;\n`;
const RAKIT = `#ifdef KEND
uniform vec4 uRd[8];vec3 q0(vec3 q,inout vec3 n,int w){if(w>0){vec4 r=uRd[w-1];q-=r.xyz;float a=i3.z/r.w,c=cos(a),s=sin(a);q=vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c);n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);if(r.x>.1){c=cos(i3.w);s=sin(i3.w);q=vec3(q.x*c-q.y*s,q.x*s+q.y*c,q.z);n=vec3(n.x*c-n.y*s,n.x*s+n.y*c,n.z);}q+=r.xyz;}
else{float c=cos(i3.x),s=sin(i3.x);q=vec3(q.x*c-q.z*s,q.y,q.x*s+q.z*c);n=vec3(n.x*c-n.z*s,n.y,n.x*s+n.z*c);}float c=cos(i3.y),s=sin(i3.y);q=vec3(q.x,q.y*c-q.z*s,q.y*s+q.z*c);n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);return q;}
/** seluruh kendaraan, rodanya juga, rebah mengikuti jalan: i2.x menanjak, i2.y miring ke samping. Hanya bila i2.w = -1; bangunan yang modelnya memuat roda memakai i2 untuk warna */
vec3 lereng(vec3 q,inout vec3 n){if(i2.w>-.5)return q;float c=cos(i2.x),s=sin(i2.x);q=vec3(q.x*c-q.z*s,q.y,q.x*s+q.z*c);n=vec3(n.x*c-n.z*s,n.y,n.x*s+n.z*c);c=cos(i2.y);s=sin(i2.y);q=vec3(q.x,q.y*c-q.z*s,q.y*s+q.z*c);n=vec3(n.x,n.y*c-n.z*s,n.y*s+n.z*c);return q;}
#else
vec3 q0(vec3 q,inout vec3 n,int w){return q;}
vec3 lereng(vec3 q,inout vec3 n){return q;}
#endif
vec3 pt(vec3 v){return vec3(v.x*i1.x-v.y*i1.y,v.x*i1.y+v.y*i1.x,v.z);}
`;
/** bangunan dan benda diam: warna cat dan atap dihitung per titik, tanpa bagian tembus pandang, supaya kartu gambar dapat melewati bagian yang tertutup. JAUH: arah permukaan dihitung di layar (titiknya digabung) dan tanpa pola halus */
const WARNA = `vec3 warna(vec4 a,int f){vec3 c=a.rgb;if((f&1)!=0&&i2.w>-.5)c*=i2.rgb;if((f&2)!=0)c=i3.rgb*(c.r*.32+.76);if((f&8)!=0&&i2.w>.5)c=mix(c,i2.rgb*max(c.r,max(c.g,c.b))*1.15,step(.12,abs(c.r-c.g)+abs(c.g-c.b)));return c*(c*(c*.305306011+.682171111)+.012522878);}\n`;
export const BD_V = V + UB + INST + `layout(location=0) in vec4 aP;layout(location=1) in vec4 aN;layout(location=2) in vec4 aC;layout(location=3) in vec4 aM;
out vec3 vP,vO;out vec4 vC;flat out vec4 vM,vI;
#ifndef JAUH
out vec3 vN;
#endif
` + RAKIT + WARNA + `void main(){vec3 q=uA+aP.xyz*uD;vO=q*i0.w;vP=pt(q)*i0.w+i0.xyz;
#ifndef JAUH
vN=pt(aN.xyz);
#endif
int f=int(aM.w)&15;vC=vec4(warna(aC,f),aC.a);vM=vec4(aM.x+float(f)*16.,aM.y/255.,aM.z<=100.5?aM.z/100.:0.,aM.z>=127.5?(aM.z-128.)/25.4:0.);vI=i1;gl_Position=uVP*vec4(vP,1.);}`;
export const BD_F = F + CAHAYA + BAHAN + `in vec3 vP,vO;in vec4 vC;flat in vec4 vM,vI;
#ifndef JAUH
in vec3 vN;
#endif
void main(){int m=int(vM.x+.5),L=m&15,f=m>>4;float ks=vM.y,lg=vM.z,em=vM.w,ao=vC.a;vec3 al=vC.rgb,ce=al,n,na;
#ifdef JAUH
n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,vP)>0.)n=-n;na=n;
#else
vec3 gx=dFdx(vO),gy=dFdy(vO);n=normalize(vN);na=n;if(!gl_FrontFacing)n=-n;
if(L>0){vec3 g=normalize(cross(gx,gy));float C=vI.x,Q=vI.y;mat3 M=mat3(vec3(C,Q,0.),vec3(-Q,C,0.),vec3(0.,0.,1.));vec3 gw=M*g;if(dot(gw,n)<0.)g=-g;al*=pola(L,vO,g,n,M,uMt.z,gx,gy);}
#endif
float h=vO.z;if((f&4)!=0){ks=.06;float t=vI.z*uAa.w;if(t>.01){vec2 k=floor(vec2(dot(vO.xy,vec2(1.31,.93)),vO.z)*1.05);float a=fract(sin(dot(k+vI.w,vec2(12.99,78.23)))*4375.5);al=mix(al,vec3(.35,.24,.12),.8);em+=t*(.28+.95*a);ce=vec3(1.,.4766,.1072);}else{vec2 k=floor(vec2(dot(vO.xy,vec2(.83,.61))*.62,vO.z*.33));float r=fract(sin(dot(k+vI.w,vec2(12.99,78.23)))*4375.5),w=dot(vO.xy,vec2(1.,1.));al*=.34;if(r>.45){float g=.72+.28*sin(w*31.);al=mix(al,mix(vec3(.62,.56,.44),vec3(.50,.58,.60),step(.78,r))*g,smoothstep(.30,.36,abs(fract(w*.55+r)-.5))*.85);}}}
/* vI.z negatif = lampu lalu lintas: -1 merah, -2 kuning, -3 hijau; hanya bola yang sesuai yang menyala */
else{if(em>0.){if(vI.z<-.5){float q=al.g>al.r?3.:al.g<al.r*.3?1.:2.;if(abs(q+vI.z)<.5){ce=q<1.5?vec3(1.,.03,.015):q<2.5?vec3(1.,.40,.02):vec3(.03,1.,.22);em=2.4;}else{al*=.30;em=0.;}}else em*=.10+uAa.w*vI.z*1.1;}if(uHj.y>.0&&n.z>.6)ks=mix(ks,.25,uSc.w);}
/* rumput, pagar tanaman, dan daun yang menjadi bagian bangunan atau tugu: disamakan dengan rumput di sekitarnya */
if((f&11)==0&&lg<.01){float r=al.r/max(al.g,.001),b=al.b/max(al.g,.001),v=smoothstep(.28,.40,r)*smoothstep(1.03,.96,r)*smoothstep(.46,.32,b)*step(.03,al.g);if(v>.01){vec2 q=vO.xy*2.6;float z=.5+.5*sin(q.x*1.7+sin(q.y*2.3)*1.4)*sin(q.y*1.9+sin(q.x*1.6)*1.7);vec3 w=hijau(al)*(.80+.20*z);
#ifndef JAUH
if(L==0&&n.z>.6){vec3 g=vec3(0.,0.,1.);mat3 M=mat3(vec3(vI.x,vI.y,0.),vec3(-vI.y,vI.x,0.),vec3(0.,0.,1.));w*=pola(12,vO,g,n,M,uMt.z,gx,gy)*1.1;}
#endif
al=mix(al,w,v);ks=mix(ks,.95,v);}}
if(uSc.w>.02&&n.z>.25){al*=1.-uSc.w*.28;ks=mix(ks,ks*.5,uSc.w*n.z);}
vec3 k=terangi(al,n,na,vP,max(ks,.05),lg,ao,h);if((f&8)!=0){float fr=pow(1.-max(dot(n,normalize(-vP)),0.),5.);k+=langit(reflect(normalize(vP),n))*(.045+.75*fr)*mix(ao,1.,.4);}k+=ce*em;o=enk(kabut(k,vP));}`;
/** tulisan dan gambar pada papan nama */
export const LB_V = V + UB + INST + `layout(location=0) in vec4 aP;layout(location=1) in vec4 aN;layout(location=2) in vec4 aC;layout(location=3) in vec4 aM;layout(location=4) in vec2 aU;
out vec3 vP,vN;out vec4 vC;out vec3 vU;flat out vec4 vM;
` + RAKIT + WARNA + `void main(){vec3 q=uA+aP.xyz*uD;vP=pt(q)*i0.w+i0.xyz;vN=pt(aN.xyz);vC=vec4(warna(aC,0),aC.a);vU=vec3(aU,q.z*i0.w);vM=vec4(aM.x-16.,0.,aM.z<=100.5?aM.z/100.:0.,aM.z>=127.5?(aM.z-128.)/25.4*(.10+uAa.w*i1.z*1.1):0.);gl_Position=uVP*vec4(vP,1.);}`;
export const LB_F = F + CAHAYA + `in vec3 vP,vN;in vec4 vC;in vec3 vU;flat in vec4 vM;uniform sampler2DArray uLb;
void main(){vec4 t=texture(uLb,vec3(vU.xy,vM.x));if(t.a<.4)discard;vec3 al=lin(t.rgb),n=normalize(vN),na=n;if(!gl_FrontFacing)n=-n;if(uSc.w>.02&&n.z>.25)al*=1.-uSc.w*.28;vec3 k=terangi(al,n,na,vP,.55,vM.z,vC.a,vU.z);k+=vC.rgb*vM.w;o=enk(kabut(k,vP));}`;
/** kendaraan: roda, setang, dan badan bergerak; termasuk tulisan */
export const KD_V = V + UB + INST + `layout(location=0) in vec4 aP;layout(location=1) in vec4 aN;layout(location=2) in vec4 aC;layout(location=3) in vec4 aM;layout(location=4) in vec2 aU;
out vec3 vP,vN,vO;out vec4 vC;flat out vec4 vM,vI;out vec2 vU;
` + RAKIT + glsl('CTK', CAT) + glsl('VLG', VELG) + glsl('LMD', LAMPU) + `/** cat bengkel: i2.z memuat nomor cat, velg, dan lampu (warnacat.js). Helm pengendara roda dua tidak ikut dicat */
vec3 modif(vec3 c,float z){int k=int(i2.z+.5)-2,a=k&15,v=(k>>4)&7,l=(k>>7)&3,w=int(aM.w)>>4;if(a>0&&(int(aM.w)&8)!=0&&(k<512||z<1.47))return CTK[a];if(v>0&&w>0&&aM.z>30.&&aM.z<100.5)return VLG[v]*(aM.z>70.?1.:.6);if(l>0&&aM.z>127.5&&c.r>.85&&c.g>.85)return LMD[l];return c;}
void main(){vec3 n=aN.xyz,q=q0(uA+aP.xyz*uD,n,int(aM.w)>>4);vC=vec4(i2.z>1.5?modif(aC.rgb,uA.z+aP.z*uD.z):aC.rgb,aC.a);vO=q*i0.w;q=lereng(q,n);vP=pt(q)*i0.w+i0.xyz;vN=pt(n);vM=aM;vU=aU;vI=i1;gl_Position=uVP*vec4(vP,1.);}`;
export const KD_F = F + CAHAYA + BAHAN + `in vec3 vP,vN,vO;in vec4 vC;flat in vec4 vM,vI;in vec2 vU;uniform sampler2DArray uLb;uniform float uDt;
void main(){vec3 gx=dFdx(vO),gy=dFdy(vO);vec2 ux=dFdx(vU),uy=dFdy(vU);int L=int(vM.x+.5),f=int(vM.w+.5)&15;float ks=vM.y/255.,lg=vM.z<=100.5?vM.z/100.:0.,em=vM.z>=127.5?(vM.z-128.)/25.4:0.,ao=vC.a;vec3 c=vC.rgb,n=normalize(vN),na;if(uDt>.5){n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,vP)>0.)n=-n;na=n;}else{na=n;if(!gl_FrontFacing)n=-n;}
vec3 al;if(L>15){vec4 t=textureGrad(uLb,vec3(vU,float(L-16)),ux,uy);if(t.a<.4)discard;al=lin(t.rgb);ks=.55;}
else{al=lin(c);
if(L>0){vec3 g=normalize(cross(gx,gy));float C=vI.x,Q=vI.y;mat3 M=mat3(vec3(C,Q,0.),vec3(-Q,C,0.),vec3(0.,0.,1.));vec3 gw=M*g;if(dot(gw,n)<0.)g=-g;al*=pola(L,vO,g,n,M,uMt.z,gx,gy);}
}
float h=vO.z;if((f&4)!=0){vec3 r=reflect(normalize(vP),n);ks=.06;float t=vI.z*uAa.w;
al*=.5;
}
if(em>0.)em*=.25+uAa.w*5.;
if(uSc.w>.02&&n.z>.25){al*=1.-uSc.w*.28;ks=mix(ks,ks*.5,uSc.w*n.z);}
vec3 k=terangi(al,n,na,vP,max(ks,.05),lg,ao,h);if((f&8)!=0){float fr=pow(1.-max(dot(n,normalize(-vP)),0.),5.);k+=langit(reflect(normalize(vP),n))*(.045+.75*fr)*mix(ao,1.,.4);}k+=lin(c)*em;o=enk(kabut(k,vP));}`;
export const BY_V = V + UB + INST + `layout(location=0) in vec4 aP;layout(location=3) in vec4 aM;uniform mat4 uK;
` + RAKIT + `void main(){vec3 n=vec3(0.,0.,1.),q=lereng(q0(uA+aP.xyz*uD,n,int(aM.w)>>4),n);gl_Position=uK*vec4(pt(q)*i0.w+i0.xyz,1.);gl_Position.z=max(gl_Position.z,-gl_Position.w);}`;
export const BY_F = '#version 300 es\nprecision mediump float;void main(){}';
// ---------- pohon, semak, rumput ----------
const DN_I = `layout(location=0) in vec3 aP;layout(location=1) in vec4 aN;layout(location=2) in vec2 aU;layout(location=3) in vec4 aC;layout(location=5) in vec4 i0;layout(location=6) in vec4 i1;layout(location=7) in vec4 i2;
vec3 pt(vec3 v){return vec3(v.x*i1.x-v.y*i1.y,v.x*i1.y+v.y*i1.x,v.z);}vec3 goyang(vec3 p,float w){float t=uO.w,f=i1.w*6.28+dot(i0.xy+uO.xy,vec2(.07,.05));float a=uHj.z*w;return p+vec3(sin(t*1.25+f)*.55+sin(t*2.9+f*2.+p.z)*.22,cos(t*1.05+f)*.40+sin(t*3.4+p.x*2.)*.16,sin(t*3.1+p.x*1.7+p.y)*.10)*a;}\n`;
export const DN_V = V + UB + DN_I + `out vec3 vP,vN;out vec2 vU;out vec4 vC;flat out vec4 vT;void main(){vec3 p=pt(aP)*vec3(i0.w,i0.w,i0.w*i1.z)+i0.xyz;p=goyang(p,aC.g*i0.w);vP=p;vN=pt(aN.xyz);vU=aU;vC=aC;vT=i2;gl_Position=uVP*vec4(p,1.);}`;
export const DN_F = F + CAHAYA + `in vec3 vP,vN;in vec2 vU;in vec4 vC;flat in vec4 vT;uniform sampler2D uDn;uniform sampler2DArray uBh;uniform float uA2;
void main(){vec3 n=normalize(vN),al;float ao=vC.r;vec4 t=texture(uDn,vU);vec2 z=vU*2048.,zx=dFdx(z),zy=dFdy(z);float mg=.5*log2(max(max(dot(zx,zx),dot(zy,zy)),1e-9)),mp=max(0.,mg);t.a*=1.+mp*.28;float fa=max(fwidth(t.a),.001);if(vC.b>.5){vec4 s=textureLod(uBh,vec3(vU*vec2(1.6,.8),5.),mg-(textureSize(uBh,0).x>300?1.3:2.3));al=lin(vec3(.40,.34,.27)*(vT.w>1.5?vec3(1.35,1.38,1.36):vec3(1.)))*s.b*1.9;vec3 k=terangi(al,n,n,vP,.95,0.,ao,99.);o=enk(kabut(k,vP));return;}
if(uA2>.5){t.a=(t.a-.5)/fa+.5;if(t.a<.02)discard;}else if(t.a<.45)discard;
al=hijau(lin(t.rgb)*vT.rgb*(.62+.40*vC.a));vec3 v=normalize(-vP);float sh=bayang(vP,n),d=dot(n,uS.xyz),nl=(max(d,0.)*.80+.20*smoothstep(-.4,.6,d))*sh*uS.w,tb=pow(max(dot(-v,uS.xyz),0.),4.)*sh*uS.w,sp;
vec3 am=mix(uAb.rgb,uAa.rgb,n.z*.5+.5)*ao;vec3 k=al*(am*1.05+uSc.rgb*nl)+al*vec3(1.2,1.15,.40)*uSc.rgb*tb*1.1*ao+al*(sorot(vP,n,sp)+lampu(vP,1.));k+=mix(uZn.rgb,uKb.rgb,.55)*(.012+uSc.w*.03)*ao;o=enk(kabut(k,vP));o.a=uA2>.5?clamp(t.a,0.,1.):1.;}`;
export const DB_V = V + UB + DN_I + `uniform mat4 uK;out vec2 vU;out float vB;void main(){vec3 p=pt(aP)*vec3(i0.w,i0.w,i0.w*i1.z)+i0.xyz;p=goyang(p,aC.g*i0.w);vU=aU;vB=aC.b;gl_Position=uK*vec4(p,1.);gl_Position.z=max(gl_Position.z,-gl_Position.w);}`;
export const DB_F = '#version 300 es\nprecision mediump float;in vec2 vU;in float vB;uniform sampler2D uDn;void main(){if(vB<.5&&texture(uDn,vU,-1.).a<.42)discard;}';
// membuat gambar pohon jauh: warna dan arah permukaan
export const IP_V = V + `layout(location=0) in vec3 aP;layout(location=1) in vec4 aN;layout(location=2) in vec2 aU;layout(location=3) in vec4 aC;uniform vec4 uQ;uniform vec3 uW;out vec2 vU;out vec3 vN;out vec4 vC;void main(){vec2 r=vec2(aP.x*uQ.x-aP.y*uQ.y,aP.x*uQ.y+aP.y*uQ.x);vN=vec3(aN.x*uQ.x-aN.y*uQ.y,aN.z,-(aN.x*uQ.y+aN.y*uQ.x));vU=aU;vC=aC;gl_Position=vec4(r.x/uW.x,aP.z/uW.y*2.-1.,r.y/uW.z,1.);}`;
export const IP_F = '#version 300 es\n' + P + `layout(location=0) out vec4 o;layout(location=1) out vec4 o2;in vec2 vU;in vec3 vN;in vec4 vC;uniform sampler2D uDn;uniform float uT;void main(){vec3 c;if(vC.b>.5)c=vec3(.40,.34,.27)*(uT>1.5?1.35:1.)*.9;else{vec4 t=texture(uDn,vU,-.5);if(t.a<.4)discard;c=t.rgb*(.86+.26*vC.a);}vec3 n=normalize(vN);o=vec4(c*(.45+.55*vC.r),1.);o2=vec4(n*.5+.5,vC.r);}`;
export const IM_V = V + UB + `layout(location=5) in vec4 i0;layout(location=6) in vec4 i1;layout(location=7) in vec4 i2;uniform vec3 uKk;out vec3 vP;out vec3 vT;flat out vec4 vI;flat out vec2 vA;void main(){vec2 k=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));vec2 d=normalize(i0.xy),r=vec2(-d.y,d.x);r=-r;vec2 m=vec2((k.x-.5)*2.*i1.x,k.y*i1.y)*i0.w;m.x+=sin(uO.w*1.2+i1.w*6.28)*uHj.z*.12*k.y*i0.w;vP=vec3(i0.xy+r*m.x,i0.z+m.y);float a=atan(d.y,d.x)+i1.w*6.2831853;float q=floor(fract(a/6.2831853)*4.);vT=vec3((q+k.x*.984+.008)/4.,k.y*.99+.005,i1.z);vI=i2;vA=r;gl_Position=uVP*vec4(vP-vec3(d*.8,0.),1.);}`;
export const IM_F = F + CAHAYA + `in vec3 vP;in vec3 vT;flat in vec4 vI;flat in vec2 vA;uniform sampler2DArray uIw,uIn;uniform float uA2;void main(){vec4 t=texture(uIw,vT);vec2 z=vT.xy*vec2(1024.,256.);float mp=max(0.,.5*log2(max(dot(dFdx(z),dFdx(z)),dot(dFdy(z),dFdy(z)))));t.a*=1.+mp*.22;if(uA2>.5){t.a=(t.a-.5)/max(fwidth(t.a),.001)+.5;if(t.a<.02)discard;}else if(t.a<.45)discard;vec4 m=texture(uIn,vT);vec3 e=m.xyz*2.-1.;vec3 n=normalize(vec3(vA*e.x+vec2(-vA.y,vA.x)*-e.z,e.y));vec3 al=hijau(lin(t.rgb)*vI.rgb*.82);float d=dot(n,uS.xyz),sh=mix(1.,bayang(vP,vec3(0.,0.,1.)),.75);vec3 v=normalize(-vP);vec3 k=al*(mix(uAb.rgb,uAa.rgb,n.z*.5+.5)*mix(.55,1.,m.a)+uSc.rgb*uS.w*sh*(max(d,0.)*.8+.2*smoothstep(-.4,.6,d)))+al*vec3(1.25,1.1,.35)*uSc.rgb*uS.w*pow(max(dot(-v,uS.xyz),0.),4.)*.5;k+=al*lampu(vP,2.);o=enk(kabut(k,vP));o.a=uA2>.5?clamp(t.a,0.,1.):1.;}`;
// ---------- tanah: cincin kisi mengikuti kamera, tinggi diambil dari tekstur ----------
const TG = `uniform sampler2D uTg,uTn2,uTab;uniform vec4 uLv,uLd;uniform vec2 uDa;float tz(ivec2 i){return texelFetch(uTg,ivec2((i.x%240+240)%240,(i.y%240+240)%240),0).r;}
float tinggi(vec2 w){vec2 q=w/50.;ivec2 i=ivec2(floor(q));vec2 f=q-vec2(i);float a=tz(i+ivec2(1,0)),b=tz(i+ivec2(0,1));float z=tz(i);return f.x+f.y<1.?z+(a-z)*f.x+(b-z)*f.y:tz(i+1)+(b-tz(i+1))*(1.-f.x)+(a-tz(i+1))*(1.-f.y);}
float airT(vec2 w){return (textureLod(uTab,w/12000.,0.).r*255.-128.)/4.;}\n`;
export const TR_V = V + UB + TG + `layout(location=0) in vec2 aG;out vec3 vP;out vec2 vW;void main(){float c=uLv.x;vec2 g=aG;float e=min(min(g.x,g.y),min(64.-g.x,64.-g.y)),m=clamp((9.-e)/7.,0.,1.)*uLv.w;g-=fract(g*.5)*2.*m;vec2 w=uLd.xy+g*c;vW=w;float z=tinggi(w);
#ifdef AIR
z-=.62;
#else
float a=airT(w);z-=smoothstep(-1.4,3.2,a)*2.1+smoothstep(3.,14.,a)*1.6;
#endif
vP=vec3(w-uDa,z-uO.z);gl_Position=uVP*vec4(vP,1.);}`;
const TNH = `uniform sampler2D uSat,uLh;uniform sampler2DArray uTn;uniform vec3 uR[5];uniform vec4 uLc;\n`;
export const TR_F = F + CAHAYA + BAHAN + TG + TNH + `in vec3 vP;in vec2 vW;void main(){vec2 d=abs(vW-uLc.xy);if(max(d.x,d.y)<uLc.z)discard;vec2 w=vW,p=mod(w,960.);float l=length(vP);vec2 gx=dFdx(vW),gy=dFdy(vW);vec3 st=texture(uSat,w/12000.).rgb;
float air=airT(w);vec2 lh=texture(uLh,w/12000.).rg;float ph=lh.r,ld=lh.g;vec4 n1=texture(uDr,p/80.),n2=texture(uDr,p/20.),n3=texture(uDr,p/4.8);air+=(n2.r-.5)*1.2;ph+=(n2.g-.5)*.5;ld+=(n1.b-.5)*.5;
float hj=st.g-max(st.r,st.b*1.04)+(n2.b-.5)*.20+(n1.g-.5)*.12;float wr=smoothstep(-.115,-.015,hj),wh=smoothstep(.5,.8,ph),wl=smoothstep(.45,.7,ld)*(1.-smoothstep(.3,.55,ph)),ws=smoothstep(.47,.53,n1.r);
vec3 tr=texture(uTn,vec3(p/4.,1.)).rgb*vec3(.80,.77,.73),rr=texture(uTn,vec3(p/4.8,0.)).rgb;vec3 c=mix(tr,rr,wr),r=mix(uR[1],uR[0],wr);vec4 gz=vec4(gx,gy)/8.;if(wh>.004){vec3 ht=mix(textureGrad(uTn,vec3(p/8.,4.),gz.xy,gz.zw).rgb,rr*vec3(.80,.84,.74),.45);c=mix(c,ht,wh*.86);r=mix(r,uR[4],wh*.86);}if(wl>.004){vec3 kb=ws<.996?textureGrad(uTn,vec3(p/8.,3.),gz.xy,gz.zw).rgb:vec3(0.),sw=ws>.004?textureGrad(uTn,vec3(p/8.,2.),gz.xy,gz.zw).rgb:vec3(0.);c=mix(c,mix(kb,sw,ws),wl);r=mix(r,mix(uR[3],uR[2],ws),wl);}
vec3 sr=st/max(r,vec3(.08));float sl=dot(sr,vec3(.3,.59,.11));sr=mix(vec3(sl),sr,.55);vec3 cd=c*mix(vec3(1.),clamp(sr,.62,1.32),.55);float jh=smoothstep(120.,900.,l);cd=mix(cd,st*1.06,jh*.72);cd*=(.74+n1.a*.16+n3.r*.12)*mix(1.,.90,wr);cd.rb*=vec2(.99,.92);
float tp=smoothstep(-3.2,-.6,air);cd=mix(cd,vec3(.36,.29,.20)*(.8+n3.g*.4),tp);vec2 nx=texture(uTn2,w/12000.+vec2(.5/240.)).rg*2.-1.;vec3 n=normalize(vec3(nx,1.)),ng=n;vec3 px=dFdx(vP),py=dFdy(vP);if(air>-1.6){vec3 g=normalize(cross(px,py));n=normalize(mix(n,g*sign(g.z),smoothstep(-1.6,-.6,air)));}
float gn=0.,ks=.95;if(l<70.&&uMt.z>.01){vec4 q=textureLod(uBh,vec3(p/2.4,wr>.5?12.:11.),.5*log2(max(mix(dot(gx,gx),dot(gy,gy),.5)/5.76,1e-12))+float(textureSize(uBh,0).x>300?9:8));vec2 m=(q.rg*2.-1.)*uMt.z*(1.-smoothstep(30.,70.,l));n=normalize(n+vec3(m*.8,0.));cd*=mix(1.,q.b*2.,.55*(1.-smoothstep(30.,70.,l)));}
float bs=uSc.w;if(uHj.y>.02){gn=smoothstep(.60,.65,n1.r*.45+n2.a*.55+uHj.y*.24-.250-.095*wr)*(1.-wh*.6)*(1.-wl);n=normalize(mix(n,vec3(0.,0.,1.),gn));ks=mix(ks,.06,gn);}cd*=1.-bs*.26-gn*.25;
vec3 al=lin(cd);al=mix(al*.70,hijau(al)*1.22,wr*(1.-tp));o=enk(kabut(terangi(al,n,ng,vP,mix(ks,.6,bs*(1.-gn)),0.,1.-tp*.25,0.),vP));}`;
export const AR_F = F + CAHAYA + TG + TNH + `in vec3 vP;in vec2 vW;void main(){vec2 d=abs(vW-uLc.xy);if(max(d.x,d.y)<uLc.z)discard;float a=airT(vW);if(a<-1.8)discard;vec2 p=mod(vW,960.);float t=uO.w,l=length(vP),k=1.-smoothstep(60.,420.,l);vec4 q=texture(uDr,p/12.+vec2(t*.016,t*.009)),r=texture(uDr,p/5.+vec2(-t*.021,t*.017));vec2 e=(q.rg-.5)*.11+(r.ba-.5)*.09;if(uHj.x>.02){vec2 h=fract(p*1.6)-.5,c=floor(p*1.6);float s=fract(sin(dot(c,vec2(12.98,78.23)))*4375.5),w=fract(t*1.3+s),y=length(h);e+=h/max(y,.01)*sin((y-w*.6)*44.)*exp(-abs(y-w*.6)*18.)*(1.-w)*uHj.x*.30*(1.-smoothstep(8.,38.,l));}vec3 n=normalize(vec3(e*mix(.35,1.,k),1.)),v=normalize(-vP);float nv=max(dot(n,v),.02),f=.02+.98*pow(1.-nv,5.);
vec3 st=texture(uSat,vW/12000.).rgb,al=lin(mix(vec3(.30,.255,.16),st*vec3(1.02,.92,.70),.35))*.8,dl=mix(vec3(.30,.23,.13)*.6,al,smoothstep(-.4,2.6,a));float sh=bayang(vP,vec3(0.,0.,1.));vec3 c=dl*(uAa.rgb*.95+uSc.rgb*uS.w*sh*max(uS.z,0.)*.8+lampu(vP,0.));vec3 g=reflect(-v,n);g.z=abs(g.z);c=mix(c,langit(g),f*.92);vec3 h=normalize(v+uS.xyz);c+=uSc.rgb*uS.w*sh*min(GGX(max(dot(n,h),0.),.05)*.25,20.)*f*2.5;c+=vec3(.5)*uAa.rgb*smoothstep(-.2,-.75,a)*smoothstep(-1.4,-.8,a)*(.4+q.r*.6)*.25;o=enk(kabut(c,vP));o.a=1.;}`;
// ---------- jalan ----------
export const JL_V = V + UB + `layout(location=0) in vec3 aP;layout(location=1) in vec4 aU;layout(location=2) in float aK;uniform vec3 uP;out vec4 vU;out vec3 vP;out vec2 vW;flat out float vK;void main(){vP=aP+uP;vU=aU;vK=aK;vW=vP.xy+uO.xy;gl_Position=uVP*vec4(vP+vec3(0.,0.,.035),1.);gl_Position.z-=.00004*gl_Position.w+.0009;}`;
export const JL_F = F + CAHAYA + BAHAN + `in vec4 vU;in vec3 vP;in vec2 vW;flat in float vK;uniform sampler2DArray uTn;uniform float uLap;
void main(){float k=mod(vK,16.),tn=step(16.,mod(vK,32.)),jb=step(32.,mod(vK,64.)),sp=step(64.,vK),u=vU.x,hw=vU.y,s=vU.z,tp=vU.w,d=abs(u)-hw,aa=max(fwidth(u)*.8,.004),l=length(vP);vec2 p=vW,gx=dFdx(vW),gy=dFdy(vW);vec4 n=texture(uDr,p/20.),n3=texture(uDr,p/4.),n8=texture(uDr,p/80.);vec3 c,N=vec3(0.,0.,1.);float a,ks=.92,nk=1.,rg=0.;int L=10;float gn=0.,ao=1.;
if(k>10.5&&k<11.5){float q=smoothstep(.9,-.3,d+(n.r-.5)*1.4);if(q<.02||uLap<.5)discard;vec3 v=normalize(-vP);vec2 e=(textureGrad(uDr,p/3.+uO.w*vec2(.03,.02),gx/3.,gy/3.).rg-.5)*.12;vec3 m=normalize(vec3(e,1.));float f=.02+.98*pow(1.-max(dot(m,v),.02),5.);vec3 h=mix(lin(vec3(.36,.31,.20))*uAa.rgb,langit(reflect(-v,m)),f*.9);float t=smoothstep(-.7,.4,d);h=mix(h,lin(vec3(.36,.30,.20))*(uAa.rgb+uSc.rgb*uS.w*.5*bayang(vP,N)),t);o=enk(kabut(h,vP));o.a=q;return;}
if(uLap<.5){if(k>7.5)discard;a=smoothstep(1.25,.05,d+(n3.r-.5)*1.3+(n.g-.5)*.5)*(k>6.5?.55:.94);if(a<.01)discard;c=textureGrad(uTn,vec3(p/4.,1.),gx/4.,gy/4.).rgb*(k<3.5?vec3(.60,.505,.445):vec3(.62,.515,.45));rg=smoothstep(.55,.72,n.b+(d-.4)*.25)*.65;c=mix(c,textureGrad(uTn,vec3(p/4.8,0.),gx/4.8,gy/4.8).rgb,rg);L=11;}
else{a=smoothstep(aa,-aa,d);float lb=0.;
if(k>11.5){vec2 q=vec2(abs(u)-hw,abs(s)-tp);float w=(n3.r-.5)*.22+(n3.g-.5)*.14;
if(k<12.5){float t=max(q.x,q.y)+w;a=smoothstep(.03,-.03,t)*.92;c=vec3(.285,.282,.28)*(.9+n3.g*.22);c=mix(c,vec3(.10),smoothstep(-.12,-.02,t)*.7);}
else if(k<13.5){float r=length(vec2(u/hw,s/tp))+w*2.5+(n.b-.5)*.5;a=smoothstep(1.06,.94,r);lb=smoothstep(.80,.66,r);c=mix(vec3(.27,.263,.255),vec3(.42,.355,.29)*(.55+n3.r*.6),lb);c*=1.-.45*smoothstep(.55,.85,r);}
else if(k>14.5){float g=fract(u/.98+.25),br=smoothstep(.25-aa,.25+aa,abs(g-.5)),gr=(1.-br)*(.94-.55*smoothstep(.50,.72,n3.g+(n.b-.5)*.5)),tl=smoothstep(.24,.18,abs(u));a=smoothstep(.03,-.03,max(q.x,q.y))*max(gr,tl);c=mix(vec3(.40,.392,.385),vec3(.90,.895,.86)*(.93+n3.r*.1),gr/max(.01,max(gr,tl)));ks=.7;}
else{float t=s/tp;a=smoothstep(.03,-.03,max(q.x,q.y))*.98;c=mix(vec3(.31,.305,.30),sp>.5?vec3(.95,.72,.10):vec3(.80,.79,.75),step(.5,fract(u/(sp>.5?.9:1.3)+.02))*(sp>.5?.95:smoothstep(.36,.60,n3.g+.12)*.8))*(.92+n3.g*.16);N=normalize(vec3(0.,0.,1.));ao=1.-.25*smoothstep(.55,1.,abs(t));}}
else if(k>9.5){c=textureGrad(uTn,vec3(p/8.,0.),gx/8.,gy/8.).rgb*(mod(floor(s/6.),2.)<.5?1.08:.97);rg=1.-clamp(smoothstep(.16+aa,.16,abs(d+.6)),0.,1.);c=mix(vec3(.96),c,.15+.85*rg);L=12;}
else if(tn>.5||k>6.5){c=textureGrad(uTn,vec3(p/4.,1.),gx/4.,gy/4.).rgb*vec3(.74,.625,.54);float j=smoothstep(.55,.15,abs(abs(u)-hw*.5)/max(hw*.5,.3));c*=1.-.16*j;rg=(1.-smoothstep(.12,.5,abs(u)+(n3.g-.5)*.5))*.6*step(k,6.5);c=mix(c,textureGrad(uTn,vec3(p/4.8,0.),gx/4.8,gy/4.8).rgb,rg);a*=smoothstep(.45,-.35,d+(n3.b-.5)*.9);L=11;}
else{c=mix(vec3(.365,.358,.35),vec3(.305,.302,.30),step(k,2.5));c*=.88+n.r*.16+(n3.g-.5)*.12+(n8.b-.5)*.12;ks=.88;nk=1.3;if(sp<.5){c*=1.+.07*smoothstep(.4,.1,abs(abs(u)-hw*.5));c=mix(c,c*.80,smoothstep(-.9,0.,d)*smoothstep(1.,9.,tp));}c=mix(c,vec3(.52,.515,.50)*(.95+n3.r*.1),jb*.8);
if(sp<.5){float m=smoothstep(7.,10.,tp),au=smoothstep(.30,.62,n3.r+(n.g-.5)*.6)*.45+.55;if(k<3.5||k>7.5){float w=k>7.5?.45:.065,g=smoothstep(w+aa,w-aa*.3,abs(u))*step(fract(s/(k>7.5?60.:7.)),.5)*m*min(1.,w*2./aa);c=mix(c,vec3(.90,.89,.83),g*.95*au);}
if(k<2.5||k>7.5){float g=smoothstep(.06+aa,.06-aa*.3,abs(d+.38))*m*min(1.,.12/aa);c=mix(c,vec3(.90,.89,.85),g*.88*au);}c=mix(c,vec3(.74,.73,.70),jb*smoothstep(-.42,-.30,d));
if(k>1.5&&k<5.5&&jb<.5){float kr=smoothstep(.030,.006,abs(n3.b-.5))*smoothstep(.55,.70,n.g+(k-3.)*.02);c*=1.-.40*kr;c=mix(c,vec3(.46,.33,.22),smoothstep(-.55,.05,d+(n3.r-.5)*.9)*smoothstep(3.,4.5,k)*smoothstep(1.,9.,tp)*.55);}}}
float lek=smoothstep(.9,.0,abs(abs(u)-hw*.78))*.10;gn=k>9.5?0.:smoothstep(.60,.65,n.r*.5+n.a*.5+uHj.y*.26-.268+lek*uHj.y)*step(.02,uHj.y);if(k>11.5)gn=max(k<13.5?gn:0.,lb*smoothstep(.06,.16,uSc.w));}
if(a<.004)discard;if(uMt.z>.01&&l<90.){vec4 q=textureLod(uBh,vec3(p/(L==10?2.4:3.),float(L)),.5*log2(max(mix(dot(gx,gx),dot(gy,gy),.5)/(L==10?5.76:9.),1e-12))+float(textureSize(uBh,0).x>300?9:8));float w=1.-smoothstep(35.,90.,l);N=normalize(N+vec3((q.rg*2.-1.)*uMt.z*nk*w,0.));c*=mix(1.,q.b*2.,(L==10?.85:.5)*w);}
if(gn>.01){vec3 M=vec3(0.,0.,1.);float jr=1.-smoothstep(5.,24.,l);if(uHj.x>.02&&jr>.01){vec2 z=floor(p*2.2);float r=fract(sin(dot(z,vec2(12.98,78.23)))*4375.5),t=uO.w*1.6+r,w=fract(t),r2=fract(r*57.3+floor(t)*.618);vec2 y=fract(p*2.2)-.5-(vec2(r2,fract(r2*31.7))-.5)*.5;float b=length(y);M=normalize(vec3(y/max(b,.01)*sin((b-w*.42)*52.)*exp(-abs(b-w*.42)*24.)*(1.-w)*uHj.x*.26*jr,1.));}N=normalize(mix(N,M,gn));}
float bs=uSc.w;c*=1.-bs*.36-gn*.22;ks=mix(mix(ks,.38,bs),.05+uHj.x*.10*smoothstep(6.,40.,l),gn);vec3 al=lin(c);if(rg>.01)al=mix(al,hijau(al)*1.22,rg);o=enk(kabut(terangi(al,N,vec3(0.,0.,1.),vP,ks,0.,ao,0.),vP));o.a=a;}`;
// ---------- jembatan ----------
export const JB_V = V + UB + `layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aW;layout(location=3) in vec2 aT;uniform vec3 uP;out vec3 vP,vN,vL;out vec4 vW;out vec2 vT;void main(){vP=aP+uP;vN=aN;vL=aP;vW=aW;vT=aT;gl_Position=aW.w>2.5&&aW.w<3.5?vec4(2.,2.,2.,1.):uVP*vec4(vP,1.);}`;
export const JB_F = F + CAHAYA + BAHAN + `in vec3 vP,vN,vL;in vec4 vW;in vec2 vT;uniform sampler2DArray uTn;void main(){float m=vW.w;vec3 n=normalize(vN),c=vW.rgb,ng=n;if(dot(n,vP)>0.)n=-n;vec4 q=texture(uDr,(vL.xy+vL.z*vec2(.73,.41))/9.),r=texture(uDr,(vL.xy*1.7+vL.z*vec2(.9,1.3))/3.1);float ks=.9,lg=0.,aa=max(fwidth(vT.x)*.8,.004);int L=0;
if(m<.5){c*=.86+q.r*.20;c=mix(c,c*vec3(.62,.60,.55),smoothstep(.62,.9,q.g)*.45);L=6;}
else if(m<1.5){c*=.90+q.r*.14;c=mix(c,vec3(.40,.24,.15),smoothstep(.70,.92,r.g*.6+q.b*.4)*.55);ks=.5;}
else if(m<2.5){c*=.80+.34*r.r;c*=.93+.14*fract(sin(floor(vT.y*.45)*91.7)*4375.8);L=5;}
else if(m<4.5){float k=c.r,hw=c.g,W=c.b,u=vT.x,s=vT.y,d=abs(u)-hw;c=vec3(.50,.493,.48)*(.93+q.r*.10);c*=1.-.10*smoothstep(.4,.05,abs(abs(u)-hw*.5));c=mix(c,vec3(.30),smoothstep(.10+aa,.02,abs(fract(s/15.+.5)-.5)*15.)*.5);if(k<3.5){float g=smoothstep(.075+aa,.075,abs(u))*step(fract(s/7.),.5);c=mix(c,vec3(.90,.89,.83),g*.92);}if(k<2.5){float g=smoothstep(.07+aa,.07,abs(d+.34));c=mix(c,vec3(.90,.89,.85),g*.85);}c*=1.-.22*smoothstep(-.45,0.,d);ks=.85;L=6;}
else if(m<5.5){vec2 g=vec2(vT.y*1.5,vL.z*2.6);g.x+=step(1.,mod(floor(g.y),2.))*.5;vec2 f=fract(g);float j=smoothstep(.0,.10,f.x)*smoothstep(1.,.90,f.x)*smoothstep(.0,.14,f.y)*smoothstep(1.,.86,f.y);c*=mix(.62,1.,j)*(.84+.34*fract(sin(dot(floor(g),vec2(12.99,78.2)))*4375.5));}
else if(m<6.5){float t=vT.y/.26,f=fract(t),w=fract(sin(floor(t)*78.23)*4375.5);c*=.78+.42*w+(r.r-.5)*.25;c*=smoothstep(0.,.10,f)*smoothstep(1.,.92,f)*.6+.4;L=5;}
else if(m<7.5){float t=fract((vT.y+vT.x*1.3)/.34);c=mix(vec3(.06),vec3(.96,.76,.08),step(.5,t));ks=.5;}
else{c=texture(uTn,vec3(vL.xy/4.8+vL.z*.2,0.)).rgb*(.9+r.g*.25);c=mix(c,vec3(.45,.36,.25),smoothstep(.66,.86,q.b)*.5);L=12;}
if(L>0){vec3 g=ng;c*=pola(L,vL,g,n,mat3(1.),uMt.z,dFdx(vL),dFdy(vL));}float bs=uSc.w*max(n.z,0.);c*=1.-bs*.3;o=enk(kabut(terangi(lin(c),n,ng,vP,mix(ks,.35,bs),lg,.92,n.z>.7?0.:2.),vP));}`;
export const JS_V = V + `layout(location=0) in vec3 aP;layout(location=2) in vec4 aW;uniform vec3 uP;uniform mat4 uK;void main(){gl_Position=aW.w>2.5&&aW.w<3.5?vec4(2.,2.,2.,1.):uK*vec4(aP+uP,1.);}`;
// ---------- langit ----------
export const LG_V = V + `uniform mat4 uIv;out vec3 vD;void main(){vec2 k=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2))*2.-1.;vec4 a=uIv*vec4(k,1.,1.);vD=a.xyz/a.w;gl_Position=vec4(k,.99999,1.);}`;
export const LG_F = F + CAHAYA + `in vec3 vD;uniform sampler2DArray uTn;void main(){vec3 d=normalize(vD);float h=max(d.z,0.);vec3 c=mix(uZn.rgb,uKb.rgb,pow(1.-h,3.4));float s=max(dot(d,uS.xyz),0.);c+=uGl.rgb*(pow(s,5.)*.22+pow(s,48.)*.55);float ml=uAa.w;
if(d.z>.012){vec2 u=d.xy/(d.z+.10);vec2 g=u*.55+uO.w*vec2(.0021,.0012);float a=texture(uDr,g*.28).r*.5+texture(uDr,g*.9+.3).g*.3+texture(uDr,g*2.6+.7).b*.2;float w=uZn.w,q=smoothstep(.66-w*.46,.86-w*.30,a);float t=texture(uDr,(g+uS.xy*.05)*.28).r*.6+texture(uDr,(g+uS.xy*.05)*.9+.3).g*.4;float tr=clamp(1.15-(t-.36)*1.5,.35,1.2);vec3 aw=uAa.rgb*1.05+uSc.rgb*tr*.34*(1.-w*.72)+uGl.rgb*pow(s,8.)*.5;aw=mix(aw,uKb.rgb,.35);c=mix(c,aw,q*smoothstep(.012,.20,d.z)*.92);
if(ml>.3){vec2 b=d.xy/(d.z+.4)*90.;vec2 i=floor(b),f=fract(b)-.5;float r=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5),e=step(.965,r)*smoothstep(.22,.02,length(f+vec2(r*7.-6.8,.1)*.3));c+=vec3(.8,.88,1.)*e*(ml-.3)*(1.-q)*(1.-w)*.9*(.7+.3*sin(uO.w*2.+r*90.));}}
float ct=dot(d,uS.xyz);c+=(ml>.5?vec3(.75,.82,.95)*.9:uSc.rgb*9.)*smoothstep(ml>.5?.99985:.99965,ml>.5?.99992:.9999,ct)*(1.-uZn.w*.95)*step(0.,d.z);o=enk(c);}`;
// ---------- cahaya lampu di peta, partikel, tanda, pasca ----------
export const LM_V = V + `layout(location=5) in vec4 i0;layout(location=6) in vec4 i1;layout(location=7) in vec4 i2;uniform vec4 uLm2;out vec2 vK;flat out vec4 vC,vD;void main(){vec2 k=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;vK=k*i0.w;vC=i1;vD=i2;gl_Position=vec4((i0.xy+vK-uLm2.xy)*uLm2.z*2.,0.,1.);}`;
export const LM_F = F + `in vec2 vK;flat in vec4 vC,vD;void main(){float r=length(vK),R=vC.w,a=max(0.,1.-r/R);a*=a;if(vD.z>.5){vec2 d=vK/max(r,.001);a*=smoothstep(vD.w,mix(vD.w,1.,.5),dot(d,vD.xy))*smoothstep(0.,2.,r)*1.6;}o=vec4(vC.rgb*a*.25,1.);}`;
export const TK_V = V + UB + `layout(location=5) in vec4 i0;layout(location=6) in vec4 i1;uniform vec4 uKr,uKa;out vec2 vK;out vec4 vC;out float vL;void main(){vec2 k=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;vK=k;vec3 p=i0.xyz+(uKr.xyz*k.x+uKa.xyz*k.y)*i0.w;vC=i1;vL=length(p);gl_Position=uVP*vec4(p,1.);}`;
export const TK_F = F + UB + `in vec2 vK;in vec4 vC;in float vL;void main(){float r=length(vK);vec3 c;float a;if(vC.a<0.){a=pow(max(0.,1.-r),2.2)*-vC.a;c=vC.rgb*a*exp(-uAb.w*vL*.6);o=vec4(sqrt(c/(1.+max(c.r,max(c.g,c.b)))),0.);}else{a=smoothstep(1.,.15,r)*vC.a;c=vC.rgb*vC.rgb;o=vec4(sqrt(c/(1.+max(c.r,max(c.g,c.b))))*a,a);}}`;
export const CC_V = V + UB + `layout(location=5) in vec4 i0;layout(location=6) in vec4 i1;out vec2 vK;out vec4 vC;void main(){vec2 k=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;vK=k*1.25;vC=i1;vec3 p=vec3(i0.xy+vK*i0.w,i0.z+.06);gl_Position=uVP*vec4(p,1.);gl_Position.z-=.0012;}`;
export const CC_F = F + UB + `in vec2 vK;in vec4 vC;void main(){float r=length(vK),g=smoothstep(.075,.02,abs(r-.92+.05*sin(uO.w*3.)))+smoothstep(1.,.0,r)*.22;float a=clamp(g,0.,1.)*vC.a;vec3 c=vC.rgb*1.4;o=vec4(sqrt(c/(1.+max(c.r,max(c.g,c.b))))*a,a);}`;
export const RT_V = V + UB + `layout(location=0) in vec3 aP;layout(location=1) in vec2 aU;uniform vec3 uP;out vec2 vU;out vec3 vP;void main(){vP=aP+uP;vU=aU;gl_Position=uVP*vec4(vP+vec3(0.,0.,.07),1.);gl_Position.z-=.00006*gl_Position.w+.0014;}`;
export const RT_F = F + UB + `in vec2 vU;in vec3 vP;void main(){float d=abs(vU.x),aa=fwidth(vU.x);float a=smoothstep(1.,1.-aa*2.,d)*smoothstep(0.,6.,length(vP.xy))*(1.-smoothstep(140.,260.,length(vP)));if(a<.01)discard;float f=fract((vU.y-d*1.1)/5.-uO.w*1.4);vec3 c=mix(vec3(.02,.42,.40),vec3(.45,1.,.88),smoothstep(.60,.70,f)*smoothstep(.98,.9,f));a*=.62;o=vec4(sqrt(c/(1.+max(c.r,max(c.g,c.b))))*a,a);}`;
export const KB_V = V + UB + `layout(location=5) in vec4 i0;layout(location=6) in vec4 i1;uniform float uPx;out float vA;void main(){vec2 k=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1));vec3 a=i0.xyz,b=i1.xyz,p=mix(a,b,k.y),e=normalize(b-a),v=normalize(p);float l=length(p),w=max(i0.w,l*uPx);vA=min(1.,i0.w/w*1.6);vec3 s=normalize(cross(e,v));p+=s*k.x*w;gl_Position=uVP*vec4(p,1.);vA*=exp(-uAb.w*l);}`;
export const KB_F = F + `in float vA;uniform vec3 uC;void main(){o=vec4(uC*vA,vA);}`;
export const HJ_V = V + UB + `uniform vec3 uGs;out float vA;void main(){int i=gl_InstanceID;vec3 h=fract(sin(vec3(float(i)*12.9898,float(i)*78.233,float(i)*39.425))*43758.5453);vec3 b=vec3(26.,26.,16.);vec3 s=vec3(uHj.z*1.2,.3,-1.)*(9.+h.z*3.);vec3 q=h*b*2.+s*uO.w-uGs;q=mod(q,b*2.)-b;float l=length(q);vec2 k=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1));vec3 e=normalize(s),d=normalize(cross(e,normalize(q+.001)));q+=e*k.y*.62+d*k.x*max(.006,l*.0009);vA=smoothstep(1.2,3.5,l)*smoothstep(26.,12.,l)*.30;gl_Position=uVP*vec4(q,1.);}`;
export const HJ_F = F + UB + `in float vA;void main(){vec3 c=uAa.rgb*1.1+vec3(.02);o=vec4(sqrt(c/(1.+max(c.r,max(c.g,c.b))))*vA,vA);}`;
export const QD_V = V + `uniform vec2 uSk;out vec2 vK,vQ;void main(){vec2 k=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));vK=k*uSk;vQ=k;gl_Position=vec4(k*2.-1.,0.,1.);}`;
const DEK = 'vec3 dek(vec3 e){vec3 q=e*e;float m=max(q.r,max(q.g,q.b));return q/max(1.-m,.004);}\n';
export const TR2_F = F + DEK + `in vec2 vK;uniform sampler2D uG;uniform vec2 uX;uniform float uAm;void main(){vec3 s=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec2 q=vec2(float(i&1),float(i>>1))*2.-1.;vec3 c=dek(texture(uG,vK+q*uX).rgb);float l=max(c.r,max(c.g,c.b));c*=max(0.,l-uAm)/max(l,.001);float g=1./(1.+l*.25);s+=c*g;w+=g;}o=vec4(min(s/w,vec3(12.)),1.);}`;
export const BL_F = F + `in vec2 vK;uniform sampler2D uG;uniform vec2 uX;void main(){vec3 c=texture(uG,vK).rgb*4.;c+=(texture(uG,vK+vec2(uX.x,0.)).rgb+texture(uG,vK-vec2(uX.x,0.)).rgb+texture(uG,vK+vec2(0.,uX.y)).rgb+texture(uG,vK-vec2(0.,uX.y)).rgb)*2.;c+=texture(uG,vK+uX).rgb+texture(uG,vK-uX).rgb+texture(uG,vK+vec2(uX.x,-uX.y)).rgb+texture(uG,vK+vec2(-uX.x,uX.y)).rgb;o=vec4(c/16.,1.);}`;
export const PS_F = F + DEK + `in vec2 vK,vQ;uniform vec2 uMx;uniform sampler2D uG,uB;uniform vec4 uE;uniform vec3 uW1,uW2;uniform vec2 uX;uniform float uFx;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 ambil(vec2 k){if(uFx<.5)return texture(uG,k).rgb;vec3 m=texture(uG,k).rgb;vec3 l=vec3(.299,.587,.114);float M=dot(m,l),a=dot(texture(uG,k+vec2(-uX.x,-uX.y)).rgb,l),b=dot(texture(uG,k+vec2(uX.x,-uX.y)).rgb,l),c=dot(texture(uG,k+vec2(-uX.x,uX.y)).rgb,l),d=dot(texture(uG,k+vec2(uX.x,uX.y)).rgb,l),lo=min(M,min(min(a,b),min(c,d))),hi=max(M,max(max(a,b),max(c,d)));if(hi-lo<.06)return m;vec2 e=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=1./(min(abs(e.x),abs(e.y))+max((a+b+c+d)*.03,.0078));e=clamp(e*r,-8.,8.)*uX;vec3 A=.5*(texture(uG,k+e*(1./3.-.5)).rgb+texture(uG,k+e*(2./3.-.5)).rgb),B=A*.5+.25*(texture(uG,k-e*.5).rgb+texture(uG,k+e*.5).rgb);float L=dot(B,l);return L<lo||L>hi?A:B;}
void main(){vec2 k=min(vK,uMx);vec3 c=dek(ambil(k));c+=texture(uB,k).rgb*uE.y;c*=uE.x;c=aces(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uE.z);c+=uW1*(1.-l)*(1.-l)+uW2*l*l;vec2 q=vQ-.5;c*=1.-dot(q,q)*uE.w;c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;o=vec4(c,1.);}`;
// ---------- orang: gerak dari tekstur ----------
export const OR_V = V + UB + `layout(location=1) in vec4 aC;layout(location=5) in vec4 i0;layout(location=6) in vec4 i1;layout(location=7) in vec4 i2;layout(location=8) in vec4 i3;layout(location=2) in float aK;
#ifndef BYG
layout(location=9) in vec3 aV;layout(location=10) in vec3 aQ;layout(location=11) in vec3 aR;out vec3 vFp,vFn,vFs;
#endif
uniform highp usampler2D uGr;uniform vec3 uA,uD;uniform int uNv;uniform ivec2 uTg3;
#ifdef BYG
uniform mat4 uK;
#endif
out vec3 vP,vN;out vec4 vC;flat out vec4 vT;out float vH,vK;uvec4 am(int f){int n=f*uNv+gl_VertexID;return texelFetch(uGr,ivec2(n%uTg3.x,n/uTg3.x),0);}
vec3 ar(uint e){vec2 q=vec2(float(e&255u),float(e>>8))/31.5-1.;vec3 n=vec3(q,1.-abs(q.x)-abs(q.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x>=0.?1.:-1.,n.y>=0.?1.:-1.);return normalize(n);}
void main(){uvec4 a=am(int(i1.z)),b=am(int(i1.w));vec3 q=uA+mix(vec3(a.xyz),vec3(b.xyz),i2.z)*uD;vec3 n=normalize(mix(ar(a.w),ar(b.w),i2.z));if(i2.w>.004){q+=(q-uA-vec3(am(0).xyz)*uD)*i2.w*1.7;float s=sin(i2.w),c=cos(i2.w);q=vec3(q.x*c+q.z*s,q.y,q.z*c-q.x*s*.3);}vec3 p=vec3(q.x*i1.x-q.y*i1.y,q.x*i1.y+q.y*i1.x,q.z)*i0.w;/* tungkai mengikuti kemiringan tanah, jadi kedua telapak menapak di tanjakan */p.z+=dot(i3.xy,p.xy)*(1.-smoothstep(.04,.58,q.z));p+=i0.xyz;vP=p;vN=vec3(n.x*i1.x-n.y*i1.y,n.x*i1.y+n.y*i1.x,n.z);vC=aC;vT=i2;vH=q.z;vK=aK;
#ifdef BYG
gl_Position=uK*vec4(p,1.);gl_Position.z+=.0003;
#else
vFp=aQ;vFn=aR;vFs=aV;gl_Position=uVP*vec4(p,1.);
#endif
}`;
export const OR_F = F + CAHAYA + `in vec3 vP,vN,vFp,vFn,vFs;in vec4 vC;flat in vec4 vT;in float vH,vK;uniform sampler2D uFt;uniform vec3 uFo;vec3 ft_(vec2 p){return texture(uFt,p/1024.).rgb;}void main(){vec3 n=normalize(vN),c=vC.rgb;if(!gl_FrontFacing)n=-n;if(uFo.x>.5)${RUMUS('ft_', 'c', 'vFp', 'vFn', 'vFs', 'uFo.yz')}if(vT.x>.5&&vK>.02){float a=vT.x*.785;vec3 k=vec3(.57735),q=c*cos(a)+cross(k,c)*sin(a)+k*dot(k,c)*(1.-cos(a));c=mix(c,max(q,0.),vK);}else if(uFo.x<.5&&vT.y>.5&&vT.y<2.5&&c.b<.215&&max(c.r,c.g)>.62){/* garis pantul baju dinas */float z=vK*1.9;if(vT.y<1.5)c=mix(c,vec3(.86,.88,.90),smoothstep(.028,.020,abs(z-1.045))+smoothstep(.028,.020,abs(z-1.225)));else{float a=min(abs(z-1.13),abs(z-.33));c=mix(c,vec3(.80,.92,.20),smoothstep(.046,.038,a));c=mix(c,vec3(.88,.90,.92),smoothstep(.022,.015,a));}}vec3 k=terangi(lin(c),n,normalize(vN),vP,.85,0.,vC.a*mix(.72,1.,smoothstep(0.,.5,vH)),vH);o=enk(kabut(k,vP));}`;
