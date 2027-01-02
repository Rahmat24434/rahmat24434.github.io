# bahasa/harian/*.txt -> js/obrolharian.js (teks Indonesia dan pola) dan bahasa/kamus.json (Inggris, Banjar). Jalankan setiap teksnya berubah: python3 -B _src/tabalong/bahasa/harian.py
import re, json, glob, os
D = os.path.dirname(os.path.abspath(__file__)); K = json.load(open(D + '/kamus.json')); HR = []; X = {}; baru = ubah = 0; kini = None
def js(s): return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"
def simpan(a, e, b):
    global baru, ubah
    if a not in K: K[a] = [e, b]; baru += 1
    elif K[a] != [e, b] and a in LM: K[a] = [e, b]; ubah += 1
LM = set(json.load(open(D + '/harian/kunci.json'))) if os.path.exists(D + '/harian/kunci.json') else set(); KB = set(); JB = []
for f in sorted(glob.glob(D + '/harian/*.txt')):
    for no, l in enumerate(open(f, encoding='utf8'), 1):
        l = l.rstrip('\n')
        if not l.strip() or l.startswith('#'): continue
        if l.startswith('==='):
            n = l[3:].strip(); kini = {'id': n, 'r': None, 'd': {}, 'o': {}}
            if n.startswith('_'): X[n[1:]] = kini['d']
            elif n.startswith('?'): JB.append(kini)
            else: HR.append(kini)
        elif l.startswith('~ '): kini['r'] = l[2:].strip()
        elif l.startswith('! '): kini['o'] = dict(x.split('=') for x in l[2:].split())
        else:
            p = [x.strip() for x in l.split(' ¦ ')]; assert len(p) == 4, (f, no, len(p), l[:80]); P = [x.split(' || ') for x in p[1:]]; assert len({len(x) for x in P}) == 1, (f, no, 'gelembung tidak sama', l[:80])
            if P[0][0] == '-': continue
            for a, e, b in zip(*P):
                assert set(re.findall(r'\{\w+\}', a)) == set(re.findall(r'\{\w+\}', e)) == set(re.findall(r'\{\w+\}', b)), (f, no, 'isian tidak sama', a); simpan(a, e, b); KB.add(a)
            kini['d'].setdefault(p[0], []).append(P[0] if len(P[0]) > 1 else P[0][0])
lit = lambda v: js(v) if isinstance(v, str) else '[' + ', '.join(js(x) for x in v) + ']'; obj = lambda d: '{ ' + ', '.join(k + ': [' + ', '.join(lit(v) for v in L) + ']' for k, L in d.items()) + ' }'
T = ['// Dibuat oleh bahasa/harian.py dari bahasa/harian/*.txt. Jangan diubah di sini.', '/** percakapan sehari-hari: [niat, pola, jawaban, pilihan] */', 'export const HARIAN = [']
for q in HR: re.compile(q['r'].replace(r'\p{L}', r'\w')); T.append('  [' + js(q['id']) + ', /' + q['r'] + '/u, ' + obj(q['d']) + (', { ' + ', '.join(k + ': ' + (v if v.isdigit() else js(v)) for k, v in q['o'].items()) + ' }' if q['o'] else '') + '],')
T.append('];'); T += ['/** jawaban yang diketik sendiri atas pertanyaan warga: [pertanyaan, pola, jawaban, pilihan] */', 'export const JWBN = [']
for q in JB: re.compile(q['r'].replace(r'\p{L}', r'\w')); T.append('  [' + js(q['id'][1:]) + ', /' + q['r'] + '/u, ' + obj(q['d']) + (', { ' + ', '.join(k + ': ' + (v if v.isdigit() else js(v)) for k, v in q['o'].items()) + ' }' if q['o'] else '') + '],')
T.append('];'); [T.append(f'export const {n.upper()} = ' + obj(d) + ';') for n, d in X.items()]
open(D + '/../js/obrolharian.js', 'w', encoding='utf8').write('\n'.join(T) + '\n'); json.dump(K, open(D + '/kamus.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0); json.dump(sorted(KB | LM), open(D + '/harian/kunci.json', 'w', encoding='utf8'), ensure_ascii=False, indent=0)
print(len(HR), 'niat', len(KB), 'kalimat, baru', baru, 'diperbarui', ubah)
