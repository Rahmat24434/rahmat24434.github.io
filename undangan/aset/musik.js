/* Musik undangan, dibunyikan langsung di browser tanpa berkas suara. Lagu lama yang sudah bebas dipakai
   (Pachelbel, Brahms, Wagner, Satie, Hill) dan gubahan sendiri untuk gamelan, panting, zapin, gambus, dan ukulele. */
(function () {
  'use strict';
  var NADA = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
  function hz(n) { var m = /^([A-G]#?)(-?\d)$/.exec(n); return 440 * Math.pow(2, (NADA[m[1]] + 12 * (+m[2] + 1) - 69) / 12); }
  // "C4 1 E4 .5 _ 1": nada lalu panjang ketukannya
  function urai(s, alat, v, geser) { var o = [], x = s.trim().split(/\s+/), t = geser || 0; for (var i = 0; i < x.length; i += 2) { var d = +x[i + 1]; if (x[i] !== '_') x[i].split('+').forEach(function (n) { o.push({ t: t, f: hz(n), d: d, v: v, a: alat }); }); t += d; } o.akhir = t; return o; }
 

  var LAGU = {
    kanon: function () {
      var e = [], bas = 'D3 A2 B2 F#2 G2 D2 G2 A2'.split(' '), ak = ['D4 F#4 A4', 'C#4 E4 A4', 'D4 F#4 B4', 'C#4 F#4 A4', 'B3 D4 G4', 'A3 D4 F#4', 'B3 D4 G4', 'C#4 E4 A4'].map(function (x) { return x.split(' '); });
      var m = ['F#5 2 E5 2 D5 2 C#5 2 B4 2 A4 2 B4 2 C#5 2', 'D5 2 C#5 2 B4 2 A4 2 G4 2 F#4 2 G4 2 E4 2', 'D5 1 F#5 1 A5 1 G5 1 F#5 1 D5 1 F#5 1 E5 1 D5 1 B4 1 D5 1 A5 1 G5 1 B5 1 A5 1 G5 1', 'F#5 1 D5 1 E5 1 C#6 1 D6 1 F#6 1 A5 1 G5 1 F#5 1 D5 1 G5 1 F#5 1 E5 1 D5 1 C#5 1 E5 1'];
      for (var p = 0; p < 4; p++) { for (var i = 0; i < 8; i++) { var t = p * 16 + i * 2; e.push({ t: t, f: hz(bas[i]), d: 2, v: 0.5, a: 'piano' }); [0, 1, 2, 1].forEach(function (k, n) { e.push({ t: t + n * 0.5, f: hz(ak[i][k]), d: 1, v: 0.26, a: 'piano' }); }); } e = e.concat(urai(m[p], 'piano', 0.5, p * 16)); }
      return { bpm: 76, n: 64, e: e };
    },
    gymno: function () {
      var e = [], i; for (i = 0; i < 16; i++) { e.push({ t: i * 3, f: hz(i % 2 ? 'D2' : 'G2'), d: 3, v: 0.5, a: 'piano' }); (i % 2 ? ['A3', 'C#4', 'F#4'] : ['B3', 'D4', 'F#4']).forEach(function (n) { e.push({ t: i * 3 + 1, f: hz(n), d: 2, v: 0.2, a: 'piano' }); }); }
      return { bpm: 72, n: 48, e: e.concat(urai('_ 13 F#5 1 A5 1 G5 1 F#5 1 C#5 1 B4 1 C#5 1 D5 1 A4 3 F#4 9 _ 1 F#5 1 A5 1 G5 1 F#5 1 C#5 1 B4 1 C#5 1 D5 1 A4 3', 'piano', 0.52)) };
    },
    bridal: function () {
      var m = 'G4 1 C5 .75 C5 .25 C5 2 G4 1 D5 .75 B4 .25 C5 2 G4 1 C5 .75 F5 .25 F5 1 E5 .75 D5 .25 C5 1 B4 .75 C5 .25 D5 2 G4 1 C5 .75 C5 .25 C5 2 G4 1 D5 .75 B4 .25 C5 2 G4 1 C5 .75 E5 .25 G5 1 E5 .75 C5 .25 A4 1 D5 .75 E5 .25 C5 2', b = [];
      'C C G C C F C G C C G C C C F C'.split(' ').forEach(function (c, i) { var a = { C: ['C3', 'E4', 'G4'], G: ['G2', 'D4', 'F4'], F: ['F2', 'C4', 'A4'] }[c]; b.push({ t: i * 2, f: hz(a[0]), d: 2, v: 0.42, a: 'piano' }); [1, 2].forEach(function (k) { b.push({ t: i * 2 + 1, f: hz(a[k]), d: 1, v: 0.18, a: 'piano' }); }); });
      return { bpm: 66, n: 34, e: b.concat(urai(m, 'piano', 0.5)) };
    },
    nina: function () {
      var m = 'E4 .5 E4 .5 G4 2 E4 .5 E4 .5 G4 2 E4 .5 G4 .5 C5 1 B4 1 A4 1 A4 1 G4 1 D4 .5 E4 .5 F4 1 D4 1 D4 .5 E4 .5 F4 2 D4 .5 F4 .5 B4 .5 A4 .5 G4 1 B4 1 C5 2 C4 .5 C4 .5 C5 2 A4 .5 F4 .5 G4 2 E4 .5 C4 .5 F4 1 G4 1 A4 1 G4 2 C4 .5 C4 .5 C5 2 A4 .5 F4 .5 G4 2 E4 .5 C4 .5 F4 1 E4 1 D4 1 C4 3', x = urai(m, 'denting', 0.5), e = [];
      x.forEach(function (k) { k.f *= 2; }); for (var i = 0; i * 3 + 1 < x.akhir; i++) e.push({ t: i * 3 + 1, f: hz(i % 4 === 3 ? 'G3' : i % 4 === 2 ? 'F3' : 'C3') * 2, d: 2, v: 0.2, a: 'denting' });
      return { bpm: 84, n: Math.ceil(x.akhir) + 2, e: e.concat(x) };
    },
    ultah: function () {
      var m = 'G4 .75 G4 .25 A4 1 G4 1 C5 1 B4 2 G4 .75 G4 .25 A4 1 G4 1 D5 1 C5 2 G4 .75 G4 .25 G5 1 E5 1 C5 1 B4 1 A4 1 F5 .75 F5 .25 E5 1 C5 1 D5 1 C5 3', x = urai(m, 'denting', 0.55), e = [];
      ['C', 'C', 'G', 'G', 'C', 'C', 'F', 'C'].forEach(function (c, i) { var a = { C: ['C3', 'E4', 'G4'], G: ['G2', 'D4', 'B4'], F: ['F2', 'C4', 'A4'] }[c]; e.push({ t: 1 + i * 3, f: hz(a[0]), d: 2, v: 0.4, a: 'petik' }); [1, 2].forEach(function (k) { [1, 2].forEach(function (n) { e.push({ t: 1 + i * 3 + n, f: hz(a[k]), d: 0.6, v: 0.16, a: 'petik' }); }); }); });
      return { bpm: 118, n: 27, e: e.concat(x) };
    },
    riang: function () {
      var e = [], ak = [['C4', 'E4', 'G4', 'C5'], ['G3', 'D4', 'G4', 'B4'], ['A3', 'E4', 'A4', 'C5'], ['F3', 'C4', 'A4', 'C5']], m = 'E5 1 G5 .5 E5 .5 D5 1 C5 1 D5 1.5 B4 .5 G4 2 C5 1 E5 .5 C5 .5 A4 1 C5 1 A4 1.5 G4 .5 A4 2 E5 1 G5 .5 A5 .5 G5 1 E5 1 D5 1.5 E5 .5 D5 2 C5 .5 D5 .5 E5 .5 G5 .5 E5 1 C5 1 A4 1 B4 1 C5 2';
      for (var i = 0; i < 8; i++) { var a = ak[i % 4]; e.push({ t: i * 4, f: hz(a[0]) / 2, d: 3, v: 0.34, a: 'petik' }); [0, 1, 1.5, 2.5, 3, 3.5].forEach(function (t, n) { a.slice(1).forEach(function (x, k) { e.push({ t: i * 4 + t + k * 0.03, f: hz(x), d: 0.8, v: n % 2 ? 0.1 : 0.16, a: 'petik' }); }); }); }
      return { bpm: 112, n: 32, e: e.concat(urai(m, 'petik', 0.42)) };
    },
    // pelog: jarak nadanya tidak sama dengan tangga nada piano
    gamelan: function () {
      var C = [0, 0, 120, 270, 540, 675, 785, 950], p = function (n, o) { return 293 * Math.pow(2, C[n] / 1200 + (o || 0)); }, bal = [6, 5, 3, 2, 3, 5, 3, 2, 5, 6, 5, 3, 2, 1, 2, 6, 5, 3, 5, 6, 5, 3, 2, 1, 3, 2, 1, 2, 3, 5, 6, 5], e = [];
      bal.forEach(function (n, i) {
        var t = i * 2; e.push({ t: t, f: p(n, -1), d: 3, v: 0.3, a: 'gender' }, { t: t, f: p(n), d: 2, v: 0.3, a: 'saron' }); var x = bal[(i + 1) % bal.length];
        [n, x, n, x].forEach(function (k, j) { if (j || i % 2) e.push({ t: t + j * 0.5, f: p(k, 1), d: 0.7, v: j % 2 ? 0.12 : 0.17, a: 'saron' }); });
        if (i % 16 === 15) e.push({ t: t, f: p(6, -3) * 1.02, d: 8, v: 0.62, a: 'gong' }); else if (i % 8 === 7) e.push({ t: t, f: p(5, -2), d: 5, v: 0.3, a: 'gong' }); else if (i % 4 === 1) e.push({ t: t, f: p(6, -1), d: 1, v: 0.16, a: 'ketuk' });
      });
      return { bpm: 68, n: 64, e: e };
    },
    panting: function () {
      var S = ['A3', 'C4', 'D4', 'E4', 'G4', 'A4', 'C5', 'D5', 'E5', 'G5', 'A5'], pola = [5, 7, 8, 7, 5, 4, 5, 3, 4, 5, 7, 5, 4, 3, 2, 3, 5, 7, 8, 9, 8, 7, 5, 7, 4, 5, 4, 3, 2, 1, 2, 0], e = [];
      pola.concat(pola.slice().map(function (x, i) { return i % 8 < 4 ? Math.min(10, x + 1) : x; })).forEach(function (n, i) { e.push({ t: i * 0.5, f: hz(S[n]), d: 0.9, v: i % 4 ? 0.3 : 0.44, a: 'gambus' }); if (i % 2) e.push({ t: i * 0.5 + 0.25, f: hz(S[Math.max(0, n - 2)]), d: 0.5, v: 0.13, a: 'gambus' }); if (i % 8 === 0) e.push({ t: i * 0.5, f: hz(['A2', 'G2', 'D3', 'A2'][(i / 8) % 4]), d: 2.5, v: 0.42, a: 'petik' }); if (i % 4 === 0 || i % 8 === 6) e.push({ t: i * 0.5, f: 92, d: 0.3, v: 0.3, a: 'babun' }); });
      return { bpm: 96, n: 32, e: e };
    },
    melayu: function () {
      var m = 'E4 .5 A4 .5 B4 .5 C5 .5 B4 1 A4 1 B4 .5 C5 .5 D5 .5 C5 .5 B4 2 D5 .5 C5 .5 B4 .5 A4 .5 G4 1 B4 1 A4 .5 G4 .5 F4 .5 A4 .5 E4 2 E5 .5 D5 .5 C5 .5 D5 .5 E5 1 C5 1 D5 .5 C5 .5 B4 .5 C5 .5 D5 2 C5 .5 B4 .5 A4 .5 G4 .5 F4 1 A4 1 G#4 .5 A4 .5 B4 .5 G#4 .5 A4 2', e = [], b = ['A2', 'E3', 'A2', 'E3', 'G2', 'D3', 'F2', 'E2', 'A2', 'E3', 'G2', 'D3', 'F2', 'C3', 'E2', 'A2'];
      b.forEach(function (n, i) { e.push({ t: i * 2, f: hz(n), d: 1.8, v: 0.4, a: 'petik' }, { t: i * 2, f: 84, d: 0.3, v: 0.34, a: 'babun' }, { t: i * 2 + 0.75, f: 210, d: 0.1, v: 0.12, a: 'tak' }, { t: i * 2 + 1, f: 84, d: 0.2, v: 0.2, a: 'babun' }, { t: i * 2 + 1.5, f: 210, d: 0.1, v: 0.16, a: 'tak' }); });
      return { bpm: 92, n: 32, e: e.concat(urai(m, 'gambus', 0.42)) };
    },
    gambus: function () {
      var m = 'D4 1 D#4 .5 F#4 .5 G4 1.5 F#4 .5 D#4 .5 F#4 .5 D#4 1 D4 2 A4 1 A#4 .5 A4 .5 G4 1 F#4 1 G4 .5 F#4 .5 D#4 1 D4 2 D5 1 C5 .5 A#4 .5 A4 1.5 G4 .5 A4 .5 A#4 .5 A4 .5 G4 .5 F#4 2 G4 .5 A4 .5 G4 .5 F#4 .5 D#4 1 F#4 1 D#4 .5 D4 .5 C4 .5 D#4 .5 D4 2', e = [];
      for (var i = 0; i < 16; i++) e.push({ t: i * 2, f: hz(i % 4 === 2 ? 'G2' : i % 8 === 5 ? 'C3' : 'D2') * (i % 4 === 2 ? 1 : i % 8 === 5 ? 1 : 2) / 1, d: 2, v: 0.34, a: 'petik' }, { t: i * 2, f: 78, d: 0.3, v: 0.26, a: 'babun' }, { t: i * 2 + 1.5, f: 190, d: 0.1, v: 0.1, a: 'tak' });
      return { bpm: 74, n: 32, e: e.concat(urai(m, 'gambus', 0.42)) };
    },
  };

  window.UndMusik = function (id) {
    var AC = window.AudioContext || window.webkitAudioContext, L = (LAGU[id] || LAGU.kanon)(), ac = null, induk, gema, jam = 0, mulai = 0, ke = 0, putaran = 0, desis = null;
    L.e.sort(function (a, b) { return a.t - b.t; });
    if (!AC) return { mulai: function () {}, henti: function () {}, nyala: function () { return false; } };
    function siap() {
      ac = new AC(); induk = ac.createGain(); induk.gain.value = 0.0001; var k = ac.createDynamicsCompressor(); induk.connect(k); k.connect(ac.destination);
      var n = Math.floor(ac.sampleRate * 1.7), b = ac.createBuffer(2, n, ac.sampleRate); for (var c = 0; c < 2; c++) { var x = b.getChannelData(c); for (var i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
      gema = ac.createConvolver(); gema.buffer = b; var g = ac.createGain(); g.gain.value = 0.22; gema.connect(g); g.connect(induk);
      desis = ac.createBuffer(1, ac.sampleRate * 0.2, ac.sampleRate); var z = desis.getChannelData(0); for (i = 0; i < z.length; i++) z[i] = Math.random() * 2 - 1;
    }
    function osc(f, w, v, p, tipe, ke2, serang) { var o = ac.createOscillator(), g = ac.createGain(); o.type = tipe || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.00001, w); g.gain.linearRampToValueAtTime(v, w + (serang || 0.005)); g.gain.exponentialRampToValueAtTime(0.0002, w + p); o.connect(g); g.connect(ke2); o.start(w); o.stop(w + p + 0.02); return o; }
    function bunyi(n, w, bt) {
      var g = ac.createGain(), v = n.v * 0.5; g.connect(induk); g.connect(gema); var f = n.f, d = n.d * bt;
      if (n.a === 'piano') [[1, 1, 2.4], [2, 0.42, 1.7], [3, 0.16, 1.1], [4, 0.09, 0.8], [5.02, 0.04, 0.5]].forEach(function (h) { if (f * h[0] < 9000) osc(f * h[0], w, v * h[1], Math.max(0.5, Math.min(h[2], d + 1.1)), 'sine', g); });
      else if (n.a === 'denting') [[1, 0.9, 1.9], [3.01, 0.22, 0.9], [5.9, 0.09, 0.4]].forEach(function (h) { osc(f * h[0], w, v * h[1], h[2], 'sine', g, 0.002); });
      else if (n.a === 'saron') [[1, 0.8, 1.6], [2.71, 0.24, 0.7], [5.15, 0.1, 0.3]].forEach(function (h) { osc(f * h[0], w, v * h[1], h[2], 'sine', g, 0.002); osc(f * h[0] * 1.004, w, v * h[1] * 0.5, h[2], 'sine', g, 0.002); });
      else if (n.a === 'gender') { osc(f, w, v, 3.4, 'sine', g, 0.02); osc(f * 1.006, w, v * 0.7, 3.4, 'sine', g, 0.02); osc(f * 3, w, v * 0.06, 0.8, 'sine', g); }
      else if (n.a === 'gong') { var o = osc(f, w, v, 6, 'sine', g, 0.03); osc(f * 1.012, w, v * 0.6, 6, 'sine', g, 0.03); osc(f * 1.52, w, v * 0.22, 3, 'sine', g, 0.02); osc(f * 2.3, w, v * 0.1, 1.6, 'sine', g); o.frequency.setValueAtTime(f * 1.03, w); o.frequency.exponentialRampToValueAtTime(f, w + 0.3); }
      else if (n.a === 'ketuk') osc(f, w, v, 0.22, 'triangle', g, 0.002);
      else if (n.a === 'babun') { var b = osc(f * 1.7, w, v * 1.1, 0.34, 'sine', g, 0.003); b.frequency.setValueAtTime(f * 1.7, w); b.frequency.exponentialRampToValueAtTime(f * 0.8, w + 0.12); }
      else if (n.a === 'tak') { var s = ac.createBufferSource(), y = ac.createBiquadFilter(), q = ac.createGain(); s.buffer = desis; y.type = 'bandpass'; y.frequency.value = 1700; y.Q.value = 1.4; q.gain.setValueAtTime(v * 1.6, w); q.gain.exponentialRampToValueAtTime(0.0002, w + 0.07); s.connect(y); y.connect(q); q.connect(g); s.start(w); s.stop(w + 0.1); }
      else { var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.2; var a = n.a === 'gambus'; lp.frequency.setValueAtTime(Math.min(9000, f * (a ? 9 : 6)), w); lp.frequency.exponentialRampToValueAtTime(Math.max(200, f * 1.4), w + (a ? 0.4 : 0.6)); lp.connect(g); osc(f, w, v * (a ? 0.6 : 0.7), Math.max(0.35, Math.min(1.6, d + 0.5)), a ? 'sawtooth' : 'triangle', lp, 0.003); if (n.v >= 0.2) osc(f * 1.003, w, v * 0.3, Math.max(0.3, Math.min(1.3, d + 0.4)), 'triangle', lp, 0.003); }
      setTimeout(function () { try { g.disconnect(); } catch (e) { /* sudah lepas */ } }, (w - ac.currentTime + 7) * 1000);
    }
    function jadwal() { var bt = 60 / L.bpm; for (;;) { if (ke >= L.e.length) { ke = 0; putaran++; } var n = L.e[ke], w = mulai + (putaran * L.n + n.t) * bt; if (w > ac.currentTime + 1.4) break; if (w > ac.currentTime - 0.05) bunyi(n, Math.max(w, ac.currentTime + 0.01) + Math.random() * 0.008, bt); ke++; } }
    return {
      mulai: function () { try { if (!ac) { siap(); mulai = ac.currentTime + 0.25; } var p = ac.resume(); if (p && p.catch) p.catch(function () { /* menunggu ketukan */ }); induk.gain.cancelScheduledValues(ac.currentTime); induk.gain.setTargetAtTime(0.85, ac.currentTime, 0.5); clearInterval(jam); jadwal(); jam = setInterval(jadwal, 350); } catch (e) { /* tanpa musik */ } },
      henti: function () { clearInterval(jam); jam = 0; if (ac) ac.suspend(); },
      nyala: function () { return !!jam; },
      tutup: function () { clearInterval(jam); jam = 0; if (ac) ac.close(); ac = null; },
      isi: L,
    };
  };
  window.UndMusik.DAFTAR = [['kanon', 'Kanon, Pachelbel'], ['bridal', 'Mars pengantin, Wagner'], ['gymno', 'Piano tenang, Satie'], ['gamelan', 'Gamelan'], ['panting', 'Petikan panting'], ['melayu', 'Zapin Melayu'], ['gambus', 'Gambus'], ['ultah', 'Selamat ulang tahun'], ['nina', 'Lagu tidur, Brahms'], ['riang', 'Ukulele riang'], ['0', 'Tanpa musik']];
})();
