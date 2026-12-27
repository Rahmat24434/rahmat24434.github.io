#!/usr/bin/env python3
"""Pembangun Cari Makalah (https://urusanku.id/makalah/). Pakai: python3 -B _src/makalah/build_makalah.py
Pencariannya langsung dari peramban ke DOAJ (jurnal Indonesia), OpenAlex (seluruh dunia), dan Europe PMC (kedokteran)."""
import json
import os
import sys
from urllib.parse import quote_plus

sys.dont_write_bytecode = True
SINI = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [SINI, os.path.dirname(SINI)]
from bidang import BIDANG  # noqa: E402
from cabang import DASAR, Cabang, e, ik, ld_tanya, remah, tanya  # noqa: E402

C = Cabang('makalah', 'Cari Makalah', [('/makalah/', 'Cari'), ('/makalah/#bidang', 'Bidang ilmu'), ('/makalah/simpanan/', 'Simpanan saya'), ('/buku/', 'Toko buku')], '#1f3b6d', '#14233f',
           'Hasil pencarian berasal dari <a href="https://doaj.org/" rel="noopener">DOAJ</a>, <a href="https://openalex.org/" rel="noopener">OpenAlex</a>, dan <a href="https://europepmc.org/" rel="noopener">Europe PMC</a>. Makalahnya dibuka di situs jurnal masing-masing, dan hak ciptanya tetap milik penulis.',
           huruf=['/makalah/aset/gabarito-latin-wght-normal.woff2', '/baca/aset/figtree-latin-wght-normal.woff2'], tanggal='2026-12-28', desk='Cari jurnal dan makalah ilmiah yang boleh dibaca lengkap, lalu simpan dan buat kutipannya.')


def kotak(kata='', s='indonesia'):
    pil = ''.join(f'<label><input type="radio" name="s" value="{v}"{" checked" if v == s else ""}><span>{n}</span></label>' for v, n in (('indonesia', 'Jurnal Indonesia'), ('dunia', 'Seluruh dunia'), ('medis', 'Kedokteran dan biologi')))
    th = ''.join(f'<option value="{y}">{y}</option>' for y in range(2026, 2014, -1))
    return f'''<form id="fc" role="search" action="/makalah/"><div class="kotak-c">{ik('search')}<input type="search" name="q" id="q" value="{e(kata)}" placeholder="Topik atau judul, misalnya stunting balita" aria-label="Cari makalah" autocomplete="off" enterkeyhint="search"><button>Cari</button></div>
<div class="pilih-c"><fieldset class="pil"><legend class="sr">Cari di</legend>{pil}</fieldset><label class="isian">Sejak tahun <select id="th" name="th"><option value="">bebas</option>{th}</select></label><label class="isian">Urutkan <select id="ur" name="ur"><option value="">paling cocok</option><option value="baru">terbaru</option></select></label></div></form>'''


HASIL = '<div id="saran" hidden></div><p class="jml" id="jml" role="status" hidden></p><ul class="hs" id="hs"></ul><div class="baris" style="margin-top:20px"><button type="button" class="tb" id="lagi" hidden>Tampilkan lebih banyak</button></div><div id="lain" hidden></div>'
TANYA = [
    ('Apakah makalahnya benar-benar gratis dan lengkap?', 'Ya. Yang ditampilkan hanya makalah akses terbuka, artinya penerbitnya mengizinkan siapa saja membaca versi lengkapnya tanpa membayar. Tombol Baca lengkap membuka halaman atau PDF di situs jurnalnya.'),
    ('Bagaimana kalau makalah yang dicari berbayar?', 'Coba cari judul yang sama di pilihan Seluruh dunia karena penulis sering menaruh salinan resminya di repositori kampus. Kalau tetap tidak ada, kirim surel ke penulisnya. Banyak peneliti senang mengirim salinannya.'),
    ('Kata kuncinya bahasa Indonesia atau Inggris?', 'Untuk jurnal Indonesia, pakai bahasa Indonesia. Untuk Seluruh dunia dan Kedokteran, bahasa Inggris memberi hasil jauh lebih banyak. Halaman tiap bidang ilmu menyediakan daftar istilah Inggrisnya.'),
    ('Kutipannya bisa langsung dipakai?', 'Bisa dijadikan dasar. Periksa lagi ejaan nama, volume, dan halamannya di situs jurnal karena data katalog kadang tidak lengkap. Untuk menyusun daftar pustaka lengkap, pakai <a href="/alatku/daftar-pustaka.html">pembuat daftar pustaka</a>.')]


def beranda():
    laci = ''.join(f'<li><a href="/makalah/{b["jalur"]}/"><b>{ik(b["ikon"])}{b["nama"]}</b></a></li>' for b in BIDANG)
    isi = f'''<main id="isi"><div class="cari-m"><div class="lebar"><h1>118 juta makalah, dibaca lengkap tanpa bayar</h1><p>Cari di 502 ribu artikel jurnal Indonesia atau katalog makalah terbuka sedunia. Hasilnya menuju teks lengkap, bukan halaman berbayar.</p>{kotak()}
<ul class="contoh" aria-label="Contoh pencarian">{''.join(f'<li><a href="/makalah/?q={quote_plus(x)}">{x}</a></li>' for x in ('kesehatan mental remaja', 'kurikulum merdeka', 'umkm digital', 'analisis sentimen', 'pupuk organik cair', 'pelayanan publik'))}</ul></div></div>
<div class="lebar">{HASIL}
<section class="bagian" id="bidang"><header><h2>Buka laci bidang ilmu</h2><p>Setiap laci berisi topik yang sering diteliti dan padanan istilah Inggrisnya.</p></header><ul class="lemari">{laci}</ul></section>
<section class="bagian"><header><h2>Untuk tugas dan skripsi</h2></header><ul class="tj"><li><a href="/alatku/daftar-pustaka.html">{ik('list-ordered')}<b>Pembuat daftar pustaka</b><span>APA 7, Harvard, MLA, Chicago, atau IEEE, siap tempel ke Word.</span></a></li><li><a href="/alatku/olah-data-skripsi.html">{ik('chart-column')}<b>Olah data skripsi</b><span>Tempel data Excel, keluar tabel, grafik, dan kalimat untuk Bab 4.</span></a></li><li><a href="/buku/">{ik('book-open')}<b>Toko buku gratis</b><span>Ratusan buku klasik dunia dan buku lama Indonesia.</span></a></li><li><a href="/alatku/buat-kuesioner.html">{ik('clipboard-list')}<b>Pembuat kuesioner</b><span>Tabel skala Likert jadi sendiri, unduh Word atau PDF.</span></a></li></ul></section>
<section class="bagian bacaan"><header><h2>Pertanyaan yang sering muncul</h2></header>{tanya(TANYA)}</section></div></main>'''
    C.halaman('', 'Cari Jurnal dan Makalah Ilmiah Gratis, Langsung Teks Lengkap', 'Cari jurnal Indonesia dan internasional yang boleh dibaca lengkap: 502 ribu artikel jurnal Indonesia dan 118 juta makalah dunia. Ada abstrak, PDF, dan kutipan APA.', isi, aktif='/makalah/', skrip=('makalah.js',),
              ld=[ld_tanya(TANYA), {'@type': 'WebSite', 'name': 'Cari Makalah Urusanku', 'url': DASAR + '/makalah/', 'potentialAction': {'@type': 'SearchAction', 'target': DASAR + '/makalah/?q={kata}', 'query-input': 'required name=kata'}}])


def bidang(b):
    jejak = [('Cari Makalah', '/makalah/'), (b['nama'], f'/makalah/{b["jalur"]}/')]
    nm = b['nama']
    kc = nm if nm.startswith('Bahasa') or nm == 'Agama Islam' else nm[0].lower() + nm[1:]
    isi = f'''<main id="isi"><div class="cari-m"><div class="lebar">{remah(jejak)}<h1>Jurnal {kc}</h1><p>{b['ket']} Semua hasilnya bisa dibaca lengkap tanpa bayar.</p>{kotak(b['contoh'][0])}
<ul class="contoh" aria-label="Topik yang sering dicari">{''.join(f'<li><a href="/makalah/{b["jalur"]}/?q={quote_plus(x)}">{x}</a></li>' for x in b['contoh'])}</ul></div></div>
<div class="lebar">{HASIL}
<section class="bagian"><header><h2>Istilah Inggrisnya</h2><p>Pakai kata ini untuk mencari di jurnal internasional.</p></header><ul class="istilah">{''.join(f'<li><a href="/makalah/{b["jalur"]}/?s=dunia&amp;q={quote_plus(i)}" lang="en">{e(i)}</a><span>{e(a)}</span></li>' for a, i in b['istilah'])}</ul></section>
<section class="bagian"><header><h2>Laci lain</h2></header><ul class="contoh" style="margin:0">{''.join(f'<li><a href="/makalah/{x["jalur"]}/">{x["nama"]}</a></li>' for x in BIDANG if x is not b)}</ul></section></div></main>'''
    judul = f'Jurnal {nm} PDF Gratis, Baca Teks Lengkap'
    C.halaman(b['jalur'] + '/', judul if len(judul) <= 70 else f'Jurnal {nm} PDF Gratis', f'Cari jurnal {kc} yang gratis dibaca lengkap: {", ".join(b["contoh"][:4])}, dan topik lain. Lengkap dengan abstrak, PDF, dan kutipan APA.'[:172], isi, jejak=jejak, skrip=('makalah.js',))


def simpanan():
    isi = f'''<main id="isi"><div class="lebar">{remah([('Cari Makalah', '/makalah/'), ('Simpanan saya', '')])}<div class="pembuka"><h1>Makalah yang disimpan</h1><p>Tersimpan di perangkat ini. Salin daftar pustakanya atau pindahkan ke Mendeley dan Zotero.</p></div>
<div class="baris" id="alat-s" hidden style="margin-bottom:18px"><button type="button" class="tb isi" id="s-salin">{ik('copy')}Salin daftar pustaka</button><button type="button" class="tb" id="s-ris">{ik('download')}Unduh untuk Mendeley atau Zotero</button><button type="button" class="tx-tb" id="s-kosong">Kosongkan</button></div>
<ul class="hs" id="hs"></ul></div></main>'''
    C.halaman('simpanan/', 'Makalah yang Disimpan', 'Daftar makalah yang kamu simpan dari pencarian, lengkap dengan kutipan APA dan berkas RIS untuk Mendeley atau Zotero. Tersimpan di perangkatmu.', isi, aktif='/makalah/simpanan/', skrip=('makalah.js',), peta=False)


if __name__ == '__main__':
    ist = {a: i for b in BIDANG for a, i in b['istilah']}
    ist.update({'balita': 'toddlers', 'mahasiswa': 'college students', 'siswa': 'students', 'pengaruh': 'effect', 'analisis': 'analysis', 'kesehatan': 'health', 'mental': 'mental', 'pendidikan': 'education', 'ekonomi': 'economy', 'lingkungan': 'environment', 'pertanian': 'agriculture', 'sampah': 'waste', 'air': 'water', 'desa': 'village', 'digital': 'digital',
                'pembelajaran': 'learning', 'perilaku': 'behavior', 'kepuasan': 'satisfaction', 'pelanggan': 'customer', 'karyawan': 'employee', 'kinerja': 'performance', 'motivasi': 'motivation', 'belajar': 'learning', 'anak': 'children', 'ibu': 'mothers', 'hamil': 'pregnant', 'obat': 'drug', 'tanaman': 'plant', 'hukum': 'law', 'politik': 'politics', 'budaya': 'culture', 'olahraga': 'sport', 'pemasaran': 'marketing',
                'kecerdasan buatan': 'artificial intelligence', 'keamanan': 'security', 'data': 'data', 'jaringan': 'network', 'sekolah': 'school', 'dasar': 'elementary', 'pencegahan': 'prevention', 'penyakit': 'disease', 'daun': 'leaf', 'padi': 'rice', 'ayam': 'chicken', 'ikan': 'fish', 'sapi': 'cattle', 'beton': 'concrete', 'jalan': 'road', 'gaya kepemimpinan': 'leadership style', 'stres': 'stress', 'kecemasan': 'anxiety', 'tidur': 'sleep', 'kerja': 'work'})
    C.tambah('makalah.js', open(os.path.join(SINI, 'aset', 'makalah.js'), encoding='utf-8').read().replace('/*ISTILAH*/{}', json.dumps(ist, ensure_ascii=False, separators=(',', ':'))))
    beranda()
    for b in BIDANG:
        bidang(b)
    simpanan()
    C.selesai()
