// Gambar daun bersama (dari pandangan jalan) untuk pohon di adegan alam.
import * as T from 'three'; const P = {};
export async function daunPeta(A, kecil) { const k = kecil ? '-k' : ''; if (P.t) return P.t; const r = await fetch(A.v(A.akar + 'tiga/daun' + k + '.webp')); if (!r.ok) throw new Error('daun'); const b = await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }), t = P.t = new T.Texture(b); t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.wrapS = t.wrapT = T.ClampToEdgeWrapping; t.userData = { bersama: 1 }; t.needsUpdate = true; return t; }
export const buangPeta = () => { P.t?.dispose(); P.t = null; };
