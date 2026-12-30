# -*- coding: utf-8 -*-
import json, sys
sys.path.insert(0, '/home/claude/work/isi'); import ritme1 as r, kawan1 as a, kawan2 as b
A = '/home/claude/hub/_src/tabalong/'
KEC = ['Tanjung','Murung Pudak','Tanta','Kelua','Muara Harus','Pugaan','Banua Lawas','Haruai','Bintang Ara','Upau','Muara Uya','Jaro']
def q(s): return "'" + s + "'" if "'" not in s else '"' + s + '"'
KW = a.K + b.K; tam = []
def t(x): tam.append(x); return q(x[0])
data = "/** kalimat tiap kecamatan: subuh, pagi, siang, sore, malam, larut, hujan */\nexport const RITME = {\n" + ",\n".join(f"  {q(k)}: [{', '.join(t(x) for x in r.R[k])}]" for k in KEC) + ",\n};\n"
data += "/** hari pasar dan hari ziarah: [kecamatan, hari (0 = Minggu), kalimat] */\nexport const HARI_KHUSUS = [" + ", ".join(f"[{q(k[0])}, {k[1]}, {t(v)}]" for k, v in r.H.items()) + "];\n"
data += "export const JUDUL_FASE = [" + ", ".join(t(x) for x in r.F) + "];\n"
data += "/** dua kawan tetap di tiap kecamatan. T: [fase (s subuh, p pagi, t siang, o sore, m malam), tempat, sikap]; S: sapaan pagi, siang, sore, malam, hujan; A: sapaan akrab; C: cerita */\nexport const KAWAN = [\n"
for k in KW:
    L = k['L']; T = ", ".join(f"[{q(f)}, {q(p)}, {q(s)}]" for f, p, s in k['T'])
    data += f"  {{ id: {q(k['id'])}, nama: {q(k['nama'])}, n: {q(k['n'])}, mv: {k['mv']}, kec: {q(k['kec'])}, desa: {q(k['desa'])}, kerja: {t(L[0])}, T: [{T}],\n    S: [{', '.join(t(x) for x in L[1:6])}],\n    A: {t(L[6])}, C: [{', '.join(t(x) for x in L[7:10])}] }},\n"
data += "];\n"
open(A + 'js/kawan.js', 'w', encoding='utf8').write("// Isi ritme kecamatan dan kawan kampung. Dibuat oleh pembuat/isi/pasang280.py; ubah kalimatnya di sana supaya tiga bahasanya tetap sama.\n" + data)
k = json.load(open(A + 'bahasa/kamus.json', encoding='utf8')); n0 = len(k)
LAIN = json.load(open('/home/claude/work/isi/lain280.json', encoding='utf8')) if len(sys.argv) < 2 else {}
for x in tam: k[x[0]] = [x[1], x[2]]
for i, v in LAIN.items(): k[i] = v
json.dump(k, open(A + 'bahasa/kamus.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0); print('kalimat', len(tam), 'kamus', n0, '->', len(k))
