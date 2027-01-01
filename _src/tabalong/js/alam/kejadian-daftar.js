// Daftar kejadian sehari-hari 3D dan kelasnya.
import { Kejadian, kebakaran, banjir } from './kejadian.js';
import { lalin, pelatihan, bedah } from './kejadian2.js';
import { peresmian, bandara, ronda } from './kejadian3.js';
import { kebunSatwa } from './kebun.js';
import { sungai, digital } from './kejadian4.js';
const K = { sungai, digital, satwa: kebunSatwa, kebakaran, banjir, lalin, pelatihan, bedah, peresmian, bandara, ronda };
export const buatKejadian = (A, o) => new Kejadian(A, o, K[o.jenis]);
