#!/usr/bin/env python3
"""Menyusun data.json: 38 provinsi, 514 kabupaten/kota, UMP dan UMK 2027 (dari Hitungku), dan id daerah di Karirhub.
Sumber: kode wilayah Kemendagri (github.com/cahyadsn/wilayah, MIT), daftar daerah Karirhub (diambil 27 Desember 2026).
Pakai: python3 data.py <folder kodepos> <karirhub.json> <folder hitungku>"""
import json
import os
import re
import sys

sys.dont_write_bytecode = True
kp, kh, ht = sys.argv[1:4]
sys.path.insert(0, kp)
import urai  # noqa: E402

W, K = urai.W, json.load(open(kh))
BEDA = {'9602': '9604', '9603': '9605', '9604': '9609', '9605': '9610'}  # Karirhub masih memakai kode lama untuk Papua Barat Daya
calc = open(os.path.join(ht, 'public/assets/calc.js'), encoding='utf-8').read()
blok = calc[calc.index('ump: ['):]
UMP = {m[0]: (float(m[1]), None if m[2] == 'null' else float(m[2])) for m in re.findall(r"\['([^']+)', ([\d.]+), ([\d.]+|null)\]", blok[:blok.index('\n    ],')])}
UMK = json.load(open(os.path.join(ht, 'data/umk2027.json'), encoding='utf-8'))
NAMA = {'DI Yogyakarta': 'DI Yogyakarta', 'Daerah Istimewa Yogyakarta': 'DI Yogyakarta', 'Daerah Khusus Ibukota Jakarta': 'DKI Jakarta', 'Daerah Khusus Jakarta': 'DKI Jakarta'}
rapi = lambda t: re.sub(r'[^a-z]', '', t.lower().replace('kabupaten', 'k').replace('kota', 'o'))
slug = lambda t: re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')
out = []
for c in sorted(x for x in W if len(x) == 2):
    n = NAMA.get(W[c], W[c])
    assert n in UMP, n
    kota = []
    umk = {rapi(a): b for a, b in UMK.get(n, {}).get('data', [])}
    ikut = {rapi(a) for a in UMK.get(n, {}).get('ikut', [])}
    for k in sorted(x for x in W if len(x) == 5 and x.startswith(c)):
        kode = k.replace('.', '')
        o = {'kode': kode, 'nama': W[k], 'id': K[BEDA.get(kode, kode)]}
        if umk and rapi(W[k]) in umk and rapi(W[k]) not in ikut:
            o['umk'] = umk.pop(rapi(W[k]))
        elif umk:
            umk.pop(rapi(W[k]), None)
        kota.append(o)
    if umk:
        print('UMK tak terpasang', n, umk)
    out.append({'kode': c, 'nama': n, 'slug': slug(n), 'id': K['P' + c], 'ump': UMP[n][0], 'ump26': UMP[n][1], 'kota': kota})
json.dump({'provinsi': out}, open('data.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), sum(len(p['kota']) for p in out), sum('umk' in k for p in out for k in p['kota']))
