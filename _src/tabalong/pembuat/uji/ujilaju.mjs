globalThis.localStorage = { getItem: () => null, setItem() { } };
const Lj = await import('/home/claude/hub/_src/tabalong/js/laju.js');
// model: js = a + b*kf, kartu = c*lyr^2*(.55+.45*kf)*(mutu 2: 1.5, 1: 1, 0: .7); bingkai = kelipatan 16,67 dari yang terbesar + gangguan luar
const jalan = (nama, { a = 2, b = 2, c = 6, luar = () => 0, hz = 60, ukur = true, detik = 90, m0 = 1 }) => { Lj.ulang(); Lj.tenang(3); const G = { lyr: 1, kf: 1, mutu: m0, msG: 0, aturJauh(v) { this.kf = v; } }, K = { G3: G, auto3: m0, terapkan3() { G.mutu = K.auto3; }, msJ: a + b, menyerah3() { nama += ' MENYERAH'; } }, g = { atur: {}, ms: 16.7 }, sg = 1000 / hz; let t = 0, n = 0, ubah = [], jml = 0, telat = 0, nA = 0; while (t < detik) { const js = a + b * G.kf, gp = c * G.lyr ** 2 * (.55 + .45 * G.kf) * [.7, 1, 1.5][G.mutu], kerja = Math.max(js + 1, gp + 1) + luar(n, t); let k = Math.max(1, Math.ceil(kerja / sg)); const jt = Lj.jatah(); while (k * sg < jt) k++; const d = k * sg; n++; t += d / 1000; Lj.segaran(t * 1000); Lj.hitung(d); Lj.catat(d); K.msJ = K.msJ * .95 + js * .05; if (ukur) G.msG = gp; const s = [G.lyr, G.kf, G.mutu].join(); Lj.aturLaju(g, Math.min(.05, d / 1000), K); if ([G.lyr, G.kf, G.mutu].join() !== s) ubah.push(t.toFixed(0) + ':' + [G.lyr.toFixed(2), G.kf.toFixed(2), G.mutu].join('/')); if (t > detik - 20) { nA++; jml += d; if (d > sg * 1.5 && !(jt > 0)) telat++; } } console.log(nama.padEnd(44), '| akhir', G.lyr.toFixed(2), G.kf.toFixed(2), G.mutu, '| ms akhir', (jml / nA).toFixed(1), 'telat', (telat / nA * 100).toFixed(0) + '%', '| ubah', ubah.length, ubah.slice(0, 7).join(' '), ubah.length > 7 ? '... ' + ubah.slice(-2).join(' ') : ''); };
let s = 7; const ac = () => (s = (s * 16807) % 2147483647) / 2147483647;
jalan('laptop pengguna (kartu 5, js 4,5)', { a: 2.5, b: 2, c: 7 });
jalan('sama, gangguan luar 15% bingkai', { a: 2.5, b: 2, c: 7, luar: () => ac() < .15 ? 14 : 0 });
jalan('sama, gangguan luar 30% bingkai', { a: 2.5, b: 2, c: 7, luar: () => ac() < .3 ? 14 : 0 });
jalan('sama, sentakan 200 ms tiap 3 dtk', { a: 2.5, b: 2, c: 7, luar: n => n % 170 < 3 ? 180 : 0 });
jalan('kartu 22 ms', { c: 22 });
jalan('kartu 22 ms tanpa pengukur', { c: 22, ukur: false });
jalan('kartu 45 ms tanpa pengukur', { c: 45, ukur: false });
jalan('prosesor 9 + 12 kf', { a: 9, b: 12, c: 5 });
jalan('prosesor 9 + 12 kf tanpa pengukur', { a: 9, b: 12, c: 5, ukur: false });
jalan('HP sangat lemah js 30, kartu 60', { a: 22, b: 10, c: 60, ukur: false });
jalan('layar 120 Hz ringan', { hz: 120 });
jalan('layar 90 Hz, kartu 12', { hz: 90, c: 12 });
jalan('komputer kuat', { a: 1, b: 1, c: 2 });
