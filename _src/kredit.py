"""Dipakai sekali (25 Desember 2026): menambah kredit pembuat di kaki halaman dan keterangan
tombol suka serta kolom masukan di halaman privasi. Dijalankan dari akar repo tiap aplikasi.
Aman dijalankan ulang: berkas yang sudah berubah dilewati."""
import pathlib
import subprocess

KREDIT = ('<p class="pembuat" style="margin:0;padding:6px 20px 26px;text-align:center;font-size:.92em">'
          'Bagian dari <a href="https://urusanku.id/">Urusanku</a>. <span style="white-space:nowrap">Created by <b>Rahmat Ridhatullah</b></span></p>')
GANTI = [
    ('<span>© 2026 Hitungku</span>', '<span>© 2026 Hitungku, bagian dari <a href="https://urusanku.id/">Urusanku</a>. <span style="white-space:nowrap">Created by Rahmat Ridhatullah</span></span>'),
    ('<p class="copy">© 2026 Alatku</p>', '<p class="copy">© 2026 Alatku, bagian dari <a href="https://urusanku.id/">Urusanku</a>. <span style="white-space:nowrap">Created by Rahmat Ridhatullah</span></p>'),
]
MASUKAN = (' Bila halaman gagal berjalan, pesan galat teknisnya dicatat tanpa isian{mu}. Kalau {kamu} menekan tombol suka atau '
           'mengirim masukan, pilihan dan tulisan{mu} disimpan bersama alamat halaman dan jenis perangkat di Google Sheets '
           'milik pembuat situs. Nama atau kontak hanya ada bila {kamu} menulisnya.')
KAMU, ANDA = MASUKAN.format(mu='mu', kamu='kamu'), MASUKAN.format(mu=' Anda', kamu='Anda')
PRIVASI = [
    ('Isi file, teks yang kamu ketik, dan hasil alat tidak pernah ikut dikirim.', KAMU),
    ('Angka yang Anda isi tidak ikut dikirim.', ANDA),
    ('Jawaban, nilai, dan riwayatmu tidak ikut dikirim.', KAMU),
    ('Isi CV dan surat lamaran tidak ikut dikirim.', KAMU),
    ('Foto tidak pernah ikut dikirim.', KAMU),
    ('Isian, berkas, dan hasil tidak ikut dikirim.', KAMU),
]

berkas = subprocess.run(['git', 'ls-files', '-z'], capture_output=True, text=True, check=True).stdout.split('\0')
jml = 0
for nama in berkas:
    if not nama.endswith(('.html', '.py')) or nama.endswith('kredit.py'):
        continue
    p = pathlib.Path(nama)
    asli = s = p.read_text(encoding='utf-8')
    if 'Created by' not in s:
        ada = False
        for a, b in GANTI:
            if a in s:
                s, ada = s.replace(a, b), True
        if not ada and '</footer>' in s:
            kiri, _, kanan = s.rpartition('</footer>')
            s = kiri + KREDIT + '</footer>' + kanan
    if 'Kalau kamu menekan tombol suka' not in s and 'Kalau Anda menekan tombol suka' not in s:
        for a, b in PRIVASI:
            if s.count(a) == 1 and 'GoatCounter' in s:
                s = s.replace(a, a + b)
    if s != asli:
        p.write_text(s, encoding='utf-8')
        jml += 1
print(jml, 'berkas berubah')
