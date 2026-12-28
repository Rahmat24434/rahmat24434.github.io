#!/usr/bin/env python3
"""Pembangun Hapus Akun (https://urusanku.id/hapus-akun/). Pakai: python3 -B _src/hapus-akun/build_hapus.py
direktori.json disusun dari data JustDelete.me (jdm-contrib/jdm, MIT). Perbarui dengan: JDM=/jalur/ke/jdm python3 -B ..."""
import json
import os
import re
import sys
from urllib.parse import quote

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
import layanan as Y  # noqa: E402
from cabang import DASAR, Cabang, e, ik, ld_tanya, remah, ribu, tanya  # noqa: E402

JDM = os.environ.get('JDM', '/home/claude/jdm/repo')
MENTAH = os.path.join(SINI, 'direktori-mentah.json')
KODE = {'easy': 'm', 'medium': 's', 'hard': 'l', 'impossible': 'x', 'limited': 't'}
LEWATI = {'bet365', 'Betano', 'Betnacional', 'e621', 'Fur Affinity', 'Grindr', 'OnlyFans', 'PAGBET', 'PornHub', 'Replay Poker', 'Tois Bet', 'XVideos'}  # situs dewasa dan judi
L = Y.semua()
W = ['#0e7c86', '#b0413e', '#2f6f4f', '#7b4fa3', '#b06a00', '#2b5fae', '#94395f', '#4d6a1e', '#5b5470', '#a4512a']

C = Cabang('hapus-akun', 'Hapus Akun', [('/hapus-akun/', 'Cari layanan'), ('/hapus-akun/daftar/', 'Daftarku'), ('/hapus-akun/surat/', 'Surat permintaan')], '#46236b', '#2c1645',
           'Panduan ini disusun dari data terbuka <a href="https://justdeleteme.xyz/id" rel="noopener">JustDelete.me</a> (<a href="/hapus-akun/aset/lisensi.txt">lisensi MIT</a>), diterjemahkan, lalu ditambah layanan Indonesia. Nama layanan adalah merek milik perusahaannya masing-masing.',
           huruf=['/hapus-akun/aset/familjen-grotesk-latin-wght-normal.woff2'], tanggal='2026-12-28', desk='Cari cara menghapus akun di ribuan aplikasi dan situs, lengkap dengan tingkat kesulitannya.')


def warna(n):
    h = 0
    for c in n:
        h = (h * 31 + ord(c)) & 0xffffffff
    return W[h % len(W)]


def direktori():
    if os.path.exists(os.path.join(JDM, '_data', 'sites.json')):
        S = json.load(open(os.path.join(JDM, '_data', 'sites.json'), encoding='utf-8'))
        d, lewat, ada = [], [], set()
        for x in S:
            if x['name'] in LEWATI:
                lewat.append(x['name'])
                continue
            if x['name'] in ada:
                continue
            ada.add(x['name'])
            n = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', x.get('notes_id') or x.get('notes') or '')
            d.append([x['name'], KODE[x['difficulty']], x['url'], re.sub(r'[*_`]{1,2}([^*_`]+)[*_`]{1,2}', r'\1', re.sub(r'\s+', ' ', n.replace('⮕', ' > '))).replace('  ', ' ').strip()[:420], x.get('email', '')])
        json.dump(sorted(d, key=lambda x: x[0].lower()), open(MENTAH, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        print('dilewati:', len(lewat), ', '.join(lewat)[:700])
    m = json.load(open(MENTAH, encoding='utf-8'))
    kami = {x['jdm'] for x in L}
    return [[x['n'], x['t'], x['u'], '', x['e'], x['s']] for x in L] + [x for x in m if x[0] not in kami]


def tk(t):
    return f'<span class="tk {t}">{Y.TINGKAT[t][0]}</span>'


def baris(x):
    return f'<li><a href="/hapus-akun/{x["s"]}/"><span class="mk" style="--kw:{warna(x["n"])}" aria-hidden="true">{e(x["n"][0].upper())}</span><b>{e(x["n"])}</b>{tk(x["t"])}</a></li>'


def kartu(nama, w, nomor, gunting=True):
    isi = f'<span class="chip"></span><span><b>{e(nama)}</b></span><i>{nomor}</i>'
    return (f'<div class="kartu" style="--kw:{w}" aria-hidden="true">' + (f'<span class="gt">{ik("scissors")}</span><span class="grs"></span>' if gunting else '') +
            f'<div class="bl a">{isi}</div><div class="bl b">{isi}</div></div>' if gunting else f'<div class="kartu" style="--kw:{w}" aria-hidden="true"><div class="bl">{isi}</div></div>')


def nomor(n):
    h = sum((i + 7) * ord(c) for i, c in enumerate(n))
    return f'{h % 9000 + 1000} {h * 7 % 9000 + 1000}'


SYARAT = [('Unduh dulu datamu', 'Foto, chat, dokumen, dan bukti transaksi tidak bisa diambil lagi setelah akunnya hilang.'), ('Batalkan langganan', 'Tagihan lewat Play Store, App Store, atau kartu tetap berjalan walau akunnya dihapus.'),
          ('Ganti cara masuk aplikasi lain', 'Kalau ada aplikasi yang masuk memakai akun ini, daftarkan email biasa lebih dulu.'), ('Habiskan saldo dan lunasi tagihan', 'Saldo, koin, dan poin biasanya hangus. Akun yang masih punya tagihan ditolak penghapusannya.'),
          ('Keluar dari semua perangkat', 'Untuk akun Google, Apple, Samsung, dan Xiaomi, keluarkan dulu dari HP supaya HP-nya tidak terkunci.')]
T_BEDA = ('Apa bedanya menonaktifkan dan menghapus akun?', 'Menonaktifkan hanya menyembunyikan akun, dan semuanya kembali saat kamu masuk lagi. Menghapus membuang akun beserta isinya setelah masa tunggunya lewat.')
T_COPOT = ('Bukankah cukup mencopot aplikasinya?', 'Tidak. Mencopot aplikasi hanya membuangnya dari HP. Akun, foto, dan datamu tetap tersimpan di server mereka.')
TANYA = [T_BEDA, T_COPOT,
         ('Apakah saya berhak meminta data saya dihapus?', 'Ya. Pasal 8 Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi memberi pemilik data hak untuk mengakhiri pemrosesan, menghapus, dan memusnahkan data pribadinya. Perusahaan boleh tetap menyimpan sebagian data kalau diwajibkan undang-undang, misalnya catatan transaksi keuangan.'),
         ('Ada yang menawarkan jasa hapus akun. Aman?', 'Jangan dipakai. Penghapusan akun selalu gratis lewat jalur resmi. Penyedia jasa semacam itu biasanya meminta kata sandi atau kode OTP, lalu mengambil alih akunmu.'),
         ('Apakah situs ini bisa menghapus akun saya?', 'Tidak. Situs ini hanya menunjukkan jalannya. Kamu sendiri yang masuk dan menghapus di halaman resmi tiap layanan, jadi kata sandimu tidak pernah lewat sini.')]


def syarat():
    return '<ul class="syarat">' + ''.join(f'<li><label class="centang"><input type="checkbox"><span><b>{a}</b><small>{b}</small></span></label></li>' for a, b in SYARAT) + '</ul>'


def beranda(n):
    pop = [next(x for x in L if x['s'] == s) for s in 'instagram facebook tiktok whatsapp telegram shopee tokopedia dana gojek google x-twitter chatgpt'.split()]
    bag = ''.join(f'<section class="bagian" data-depan id="{k}"><header><h2>{nm}</h2></header><ul class="lay">{"".join(baris(x) for x in sorted((x for x in L if x["k"] == k), key=lambda x: x["n"].lower()))}</ul></section>' for k, nm, _ in Y.KELOMPOK)
    isi = f'''<main id="isi"><div class="meja"><div class="lebar"><div><h1>Hapus akun yang tidak kamu pakai lagi</h1><p>Akun lama menyimpan nomor HP, alamat, dan foto. Cari layanannya, lalu ikuti langkahnya sampai tuntas.</p>
<form class="cari-a" id="fc" role="search" action="/hapus-akun/">{ik('search')}<input type="search" name="q" id="q" placeholder="Nama aplikasi atau situs" aria-label="Cari layanan" autocomplete="off" enterkeyhint="search"><button>Cari</button></form></div>
<div class="tumpuk">{kartu('Akun belanja lama', '#b06a00', '4471 2093', False)}{kartu('Media sosial SMA', '#94395f', '8810 5526', False)}{kartu('Game yang sudah bosan', '#0e7c86', '3027 9184', False)}</div></div></div>
<div class="lebar"><section class="bagian" id="hasil" hidden style="margin-top:28px"><p class="jml" id="jml" role="status"></p><ul class="lay" id="hs" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,440px),1fr))"></ul>
<div class="kotak" id="nihil" hidden style="max-width:70ch;margin-top:16px"><p><b>“<span id="nihil-n"></span>” belum ada di direktori.</b></p><p>Buka pengaturan di aplikasinya, lalu cari menu Akun atau Privasi. Kalau tidak ada tombol hapus, kirim permintaan tertulis.</p><p style="margin:0"><a class="tb" id="nihil-a" href="/hapus-akun/surat/">{ik('mail')}Tulis surat permintaan</a></p></div></section>
<section class="bagian" data-depan style="margin-top:36px"><header><h2>Paling sering dicari</h2><p>Direktori ini berisi {ribu(n)} layanan. {len(L)} di antaranya punya panduan lengkap berbahasa Indonesia.</p></header><ul class="lay">{''.join(baris(x) for x in pop)}</ul></section>
<section class="bagian" data-depan><header><h2>Bereskan ini sebelum menghapus</h2></header>{syarat()}</section>
{bag}
<section class="bagian" data-depan><header><h2>Tidak ada tombol hapusnya?</h2></header><p style="max-width:64ch">Kirim permintaan tertulis. Isi nama layanan dan emailmu, lalu suratnya jadi dalam bahasa Indonesia atau Inggris.</p><p><a class="tb isi" href="/hapus-akun/surat/">{ik('mail')}Tulis surat permintaan</a></p></section>
<section class="bagian bacaan" data-depan><header><h2>Yang sering ditanyakan</h2></header>{tanya(TANYA)}</section></div></main>'''
    C.halaman('', 'Cara Hapus Akun Permanen: Instagram, FB, TikTok, Shopee', f'Panduan menghapus akun di {ribu(n)} aplikasi dan situs: tautan langsung ke halaman resminya, tingkat kesulitan, masa tunggu, dan surat permintaan.', isi, aktif='/hapus-akun/', skrip=('hapus-akun.js',), data=konfig(jenis='depan'),
              ld=[ld_tanya(TANYA), {'@type': 'WebSite', 'name': 'Hapus Akun Urusanku', 'url': DASAR + '/hapus-akun/', 'potentialAction': {'@type': 'SearchAction', 'target': DASAR + '/hapus-akun/?q={nama}', 'query-input': 'required name=nama'}}])


def konfig(**k):
    return '<script type="application/json" id="konfig">' + json.dumps(k, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + '</script>'


def panduan(x):
    n = x['n']
    pendek = re.sub(r' \(.*\)$', '', n)
    akun = pendek if re.match(r'(?i)akun|gmail saja', pendek) else 'akun ' + pendek
    akun = {'Gmail saja': 'Gmail saja'}.get(pendek, akun).replace('Akun ', 'akun ')
    kel = next(k for k in Y.KELOMPOK if k[0] == x['k'])
    jejak = [('Hapus Akun', '/hapus-akun/'), (kel[1], f'/hapus-akun/#{x["k"]}'), (pendek, f'/hapus-akun/{x["s"]}/')]
    lama = (f'Sekitar {x["tg"]}. Selama itu akunnya disembunyikan, dan umumnya masih bisa dibatalkan dengan masuk lagi.' if x['tg'] else 'Umumnya segera setelah permintaanmu dikonfirmasi. Salinan cadangan di server mereka bisa perlu waktu lebih lama untuk ikut terhapus.')
    if x['t'] == 'x':
        lama = 'Akunnya bisa ditutup, tetapi sebagian datanya tetap disimpan oleh penyedia layanan.'
    T = [(f'Berapa lama sampai {akun} benar-benar hilang?', lama), (f'Lupa kata sandi {pendek}?', 'Pakai menu Lupa kata sandi lebih dulu. Kalau email atau nomor lamanya sudah tidak aktif, hubungi layanan bantuannya untuk membuktikan bahwa akun itu milikmu.'), T_COPOT]
    lain = [y for y in L if y['k'] == x['k'] and y is not x]
    i = L.index(x)
    lain = (lain[i % len(lain):] + lain)[:6]
    em = f'<a class="tb" href="/hapus-akun/surat/?l={quote(pendek)}&amp;e={quote(x["e"])}">{ik("mail")}Tulis surat permintaan</a>' if x['t'] in 'lx' or x['e'] else ''
    isi = f'''<main id="isi"><div class="meja"><div class="lebar"><div>{remah(jejak)}<h1>Cara menghapus {e(akun)}</h1><p>{Y.TINGKAT[x['t']][1]}{f" Masa tunggunya {x['tg']}." if x['tg'] else ''}</p></div>{kartu(pendek, warna(n), nomor(n))}</div></div>
<div class="lebar"><div class="pokok"><div><h2 class="sr">Langkahnya</h2><ol class="lk">{''.join(f'<li>{e(t)}</li>' for t in x['lk'])}</ol>
<p class="baris" style="margin:22px 0 0"><a class="tb isi" href="{e(x['u'])}" target="_blank" rel="noopener nofollow">{ik('external-link')}Buka halaman resminya</a>{em}</p>
{f'<div class="catat" style="margin-top:26px"><p>{e(x["c"])}</p></div>' if x['c'] else ''}</div>
<aside><dl class="info"><div><dt>Tingkat kesulitan</dt><dd>{tk(x['t'])}</dd></div><div><dt>Masa tunggu</dt><dd>{x['tg'] or 'Tidak disebutkan'}</dd></div>{f'<div><dt>Email resminya</dt><dd style="overflow-wrap:anywhere">{x["e"]}</dd></div>' if x['e'] else ''}</dl>
<div class="tanda"><button type="button" class="tb" id="t-daftar" aria-pressed="false">{ik('list-plus')}<span>Masukkan ke daftarku</span></button><button type="button" class="tb" id="t-sudah" aria-pressed="false">{ik('scissors')}<span>Tandai sudah dihapus</span></button></div></aside></div>
<section class="bagian"><header><h2>Bereskan ini dulu</h2></header>{syarat()}</section>
<section class="bagian bacaan"><header><h2>Yang sering ditanyakan</h2></header>{tanya(T)}</section>
<section class="bagian"><header><h2>Layanan lain</h2></header><ul class="lay">{''.join(baris(y) for y in lain)}</ul><p style="margin:18px 0 0"><a href="/hapus-akun/">Cari di seluruh direktori</a></p></section></div></main>'''
    judul = f'Cara Hapus {akun[0].upper() + akun[1:]} Permanen'
    desk = f'{len(x["lk"])} langkah menghapus {akun}: {x["lk"][0].rstrip(".")}. Tingkat: {Y.TINGKAT[x["t"]][0].lower()}.' + (f' Masa tunggu {x["tg"]}.' if x['tg'] else '') + ' Ada tautan resmi dan hal yang perlu dibereskan dulu.'
    if len(desk) > 172:
        desk = f'Langkah menghapus {akun} secara permanen lewat halaman resminya. Tingkat: {Y.TINGKAT[x["t"]][0].lower()}.' + (f' Masa tunggu {x["tg"]}.' if x['tg'] else '') + ' Lengkap dengan yang perlu dibereskan dulu.'
    C.halaman(x['s'] + '/', judul, desk[:172], isi, jejak=[(a, b.split('#')[0]) for a, b in (jejak[0], jejak[2])], ld=[ld_tanya(T), {'@type': 'HowTo', 'name': f'Cara menghapus {akun}', 'step': [{'@type': 'HowToStep', 'text': t} for t in x['lk']]}], skrip=('hapus-akun.js',), data=konfig(jenis='panduan', s=x['s'], n=pendek))


def daftar():
    isi = f'''<main id="isi"><div class="lebar">{remah([('Hapus Akun', '/hapus-akun/'), ('Daftarku', '')])}<div class="pembuka"><h1>Akun yang mau saya hapus</h1><p>Catat semua akun lama, lalu centang satu per satu setelah dihapus. Daftarnya hanya ada di perangkat ini.</p></div>
<form id="ft" class="baris" style="align-items:end;margin-bottom:24px"><label class="isian" style="flex:1 1 260px;max-width:420px">Nama layanan<input type="text" id="fn" autocomplete="off" list="dn" placeholder="Misalnya Instagram"></label><datalist id="dn">{''.join(f'<option value="{e(re.sub(r" [(].*[)]$", "", x["n"]))}">' for x in L)}</datalist><button class="tb isi">{ik('list-plus')}Tambahkan</button></form>
<div class="maju" id="maju" hidden><progress max="1" value="0"></progress><span></span></div><ul class="syarat" id="dl"></ul>
<div class="kotak" id="kosong" style="max-width:66ch"><p><b>Daftarnya masih kosong.</b></p><p style="margin:0">Tidak ingat pernah daftar di mana saja? Cari kata “selamat datang”, “verifikasi”, atau “welcome” di emailmu. Akun yang masuk lewat Google juga terlihat di pengaturan akun Google, bagian koneksi pihak ketiga.</p></div></div></main>'''
    C.halaman('daftar/', 'Daftar Akun yang Mau Dihapus', 'Catat akun lama yang ingin kamu hapus dan centang setelah selesai. Ada tautan ke panduan tiap layanan, dan daftarnya hanya tersimpan di perangkatmu.', isi, aktif='/hapus-akun/daftar/', skrip=('hapus-akun.js',),
              data=konfig(jenis='daftar', ada=[x['s'] for x in L], nama={re.sub(r' \(.*\)$', '', x['n']): x['s'] for x in L}))


def surat():
    f = lambda i, l, h, t='text', a='off': f'<label class="isian">{l}<input type="{t}" id="s-{i}" placeholder="{h}" autocomplete="{a}"></label>'
    T = [('Dikirim ke mana?', 'Cari alamat email privasi atau petugas pelindungan data di halaman Kebijakan Privasi layanan itu. Kalau tidak ada, kirim ke layanan pelanggannya dari email yang kamu pakai mendaftar.'),
         ('Kalau tidak dibalas?', 'Kirim ulang dengan menyebut tanggal surat pertama. Simpan semua buktinya. Untuk perusahaan di Indonesia, kamu bisa mengadu ke Kementerian Komunikasi dan Digital lewat aduankonten.id atau layanan pengaduan resminya.'),
         ('Haruskah melampirkan foto KTP?', 'Jangan dilampirkan di surat pertama. Kalau mereka memintanya untuk memastikan kepemilikan akun, tutupi data yang tidak perlu dan beri tanda air tujuan penggunaannya.')]
    isi = f'''<main id="isi"><div class="lebar">{remah([('Hapus Akun', '/hapus-akun/'), ('Surat permintaan', '')])}<div class="pembuka"><h1>Surat permintaan hapus akun</h1><p>Untuk layanan yang tidak menyediakan tombol hapus. Isi seperlunya, lalu kirim dari email yang terdaftar.</p></div>
<div class="pokok" style="grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);margin-top:10px" id="pk-surat"><form id="fs" onsubmit="return false" style="display:grid;gap:16px">{f('l', 'Nama layanan', 'Misalnya Garena')}{f('e', 'Email tujuan <small>Boleh dikosongkan dulu.</small>', 'privacy@contoh.com', 'text')}{f('n', 'Nama lengkapmu', 'Sesuai data akun', a='name')}{f('m', 'Email yang terdaftar', 'nama@gmail.com', a='email')}{f('h', 'Nomor HP yang terdaftar <small>Kalau akunnya memakai nomor HP.</small>', '0812...', a='tel')}
<fieldset class="pil"><legend>Bahasa surat</legend><label><input type="radio" name="bh" value="id" checked><span>Indonesia</span></label><label><input type="radio" name="bh" value="en"><span>Inggris</span></label></fieldset><label class="centang"><input type="checkbox" id="s-a" checked><span>Sebutkan dasar hukumnya (UU Pelindungan Data Pribadi)</span></label></form>
<div><p class="hasil-t" id="s-hasil"></p><div class="baris"><button type="button" class="tb isi" id="s-salin">{ik('copy')}Salin surat</button><a class="tb" id="s-email" href="mailto:">{ik('mail')}Buka di aplikasi email</a></div></div></div>
<section class="bagian bacaan"><header><h2>Yang sering ditanyakan</h2></header>{tanya(T)}</section></div></main>'''
    C.halaman('surat/', 'Contoh Surat Permintaan Hapus Akun dan Data Pribadi', 'Buat surat permintaan penghapusan akun dan data pribadi dalam bahasa Indonesia atau Inggris, lengkap dengan dasar hukum UU PDP. Tinggal salin atau kirim.', isi, aktif='/hapus-akun/surat/', ld=[ld_tanya(T)], skrip=('hapus-akun.js',), data=konfig(jenis='surat'))


if __name__ == '__main__':
    d = direktori()
    C.tambah('direktori.json', json.dumps(d, ensure_ascii=False, separators=(',', ':')))
    lis = os.path.join(JDM, 'LICENSE')
    sim = os.path.join(SINI, 'lisensi-jdm.txt')
    if os.path.exists(lis):
        open(sim, 'w', encoding='utf-8').write('Data direktori layanan berasal dari proyek JustDelete.me (https://github.com/jdm-contrib/jdm).\n\n' + open(lis, encoding='utf-8').read())
    C.tambah('lisensi.txt', open(sim, encoding='utf-8').read())
    C.tambah('hapus-akun.js', open(os.path.join(SINI, 'aset', 'hapus-akun.js'), encoding='utf-8').read().replace("/*VDATA*/'1'", repr(C.v['direktori.json'])))
    beranda(len(d))
    for x in L:
        panduan(x)
    daftar()
    surat()
    C.selesai()
