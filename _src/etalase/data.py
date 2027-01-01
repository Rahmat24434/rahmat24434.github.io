"""Isi etalase aplikasi usaha: gabungan semua kelompok, diurutkan seperti daftar harga pembuatnya.
Mengubah harga: cari nama aplikasinya di data_*.py, ganti angka harga=..., lalu jalankan build_etalase.py dan build.py.
teknis.json berisi pengenal tiap aplikasi dan aturan data contohnya (dibuat sekali dari APK)."""
import json
import os

import data_jasa
import data_kuliner
import data_lain
import data_lama
import data_sewa
import data_toko
import data_uang

PENJUAL = 'Radit007x'
HARI, TRANSAKSI = 14, 50
# (kunci, nama, ikon lucide, keterangan, urutan aplikasi)
KELOMPOK = [
    ('toko', 'Toko dan kasir', 'store', 'Warung, grosir, baju, bangunan, apotek, sampai pom mini.', 'kasira grosira pulsira modira bangunira frozira partira gasira pomira apotira'),
    ('jasa', 'Jasa dan bengkel', 'wrench', 'Bengkel, laundry, servis, salon, penjahit, dan percetakan.', 'montira otomira kilapira cucira servira ademira cukira salonira jahitira cetakira fotira satwira mebelira'),
    ('kuliner', 'Kuliner', 'utensils', 'Warung makan, kedai kopi, katering, dan toko kue.', 'rasira kopira katerira rotira modalira'),
    ('sewa', 'Sewa dan kos', 'key-round', 'Kos, rental kendaraan, PlayStation, tenda, lapangan, dan homestay.', 'kosira rentira gamira tendira arenira adatira kemahira inapira'),
    ('uang', 'Uang dan warga', 'wallet', 'Uang pribadi, utang, arisan, kas RT, kas masjid, dan gaji.', 'catatira lunasira arisira cicilira wargira amanira gajira'),
    ('lain', 'Belajar dan lainnya', 'graduation-cap', 'Bimbel, PAUD, gym, dan peternakan.', 'belajira tunasira bugarira ternakira'),
]
PILIHAN = ['kasira', 'montira', 'rasira', 'kosira', 'catatira', 'belajira']  # satu dari tiap kelompok, tampil di halaman depan
TEKNIS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'teknis.json'), encoding='utf-8'))
_semua = {a['id']: a for M in (data_lama, data_toko, data_jasa, data_kuliner, data_sewa, data_uang, data_lain) for a in M.APP}
APP = []
for _k, _n, _i, _d, _u in KELOMPOK:
    for _a in _u.split():
        a = _semua.pop(_a)
        a['kelompok'] = _k
        for x, y in TEKNIS[_a].items():
            a.setdefault(x, y)
        a['adegan'] = [tuple(t) + (None,) * (4 - len(t)) for t in a['adegan']]  # (judul, teks, langkah, langkah sebelum foto)
        APP.append(a)
assert not _semua, list(_semua)
