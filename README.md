# Urusanku (urusanku.id)

Halaman induk untuk sebelas aplikasi web gratis berbahasa Indonesia:
[Alatku](https://urusanku.id/alatku/), [Desainku](https://urusanku.id/desain/), [Suratku](https://urusanku.id/suratku/),
[CVku](https://urusanku.id/cvku/), [PasFotoku](https://urusanku.id/pasfotoku/),
[Hitungku](https://urusanku.id/hitungku/), [Bendaharaku](https://urusanku.id/bendaharaku/),
[Tanahku](https://urusanku.id/tanahku/), [SiapCPNS](https://urusanku.id/siapcpns/),
[Psikotesku](https://urusanku.id/psikotesku/), dan [Pangkatku](https://urusanku.id/pangkatku/).

Isi repo ini:

- `index.html`: daftar aplikasi dan kolom pencarian "Saya mau ..." yang mencari di semua aplikasi.
- `404.html`: halaman untuk alamat yang salah; mengarahkan `/Alatku/` ke `/alatku/` dan menyarankan alat yang mirip.
- `robots.txt`: berlaku untuk seluruh `urusanku.id`, berisi peta situs semua aplikasi.
- `cari.json`: indeks pencarian, dibuat dari `sitemap.xml` tiap aplikasi.
- `_src/build.py`: membuat ulang semua berkas di atas. Jalankan `python3 _src/build.py <folder-induk>`, dengan folder induk berisi `alatku-repo/` dan `situs/<aplikasi>/`.

Huruf Plus Jakarta Sans dipakai dengan lisensi SIL Open Font License 1.1 (lihat folder `LISENSI`).

Created by Rahmat Ridhatullah.

## IndexNow

Berkas `23246dab313ca091ed0407bf722ca6fe.txt` adalah kunci IndexNow untuk seluruh `urusanku.id`. Setelah menerbitkan halaman baru, kirim alamatnya ke IndexNow (Bing, Yandex, Seznam, Naver) dengan:

```
POST https://api.indexnow.org/indexnow
Content-Type: application/json; charset=utf-8

{"host": "urusanku.id", "key": "23246dab313ca091ed0407bf722ca6fe", "keyLocation": "https://urusanku.id/23246dab313ca091ed0407bf722ca6fe.txt", "urlList": ["https://urusanku.id/..."]}
```

Jangan hapus atau ubah berkas kunci ini.

## Verifikasi mesin pencari

- `google3ae5c68626703087.html`: verifikasi Google Search Console.
- `BingSiteAuth.xml`: verifikasi Bing Webmaster Tools.

Kedua berkas ini harus tetap ada di akar situs. Kalau terhapus, verifikasi di Search Console atau Bing Webmaster bisa gugur.

