# rahmat24434.github.io

Halaman induk untuk sepuluh aplikasi web gratis berbahasa Indonesia:
[Alatku](https://rahmat24434.github.io/alatku/), [Suratku](https://rahmat24434.github.io/suratku/),
[CVku](https://rahmat24434.github.io/cvku/), [PasFotoku](https://rahmat24434.github.io/pasfotoku/),
[Hitungku](https://rahmat24434.github.io/hitungku/), [Bendaharaku](https://rahmat24434.github.io/bendaharaku/),
[Tanahku](https://rahmat24434.github.io/tanahku/), [SiapCPNS](https://rahmat24434.github.io/siapcpns/),
[Psikotesku](https://rahmat24434.github.io/psikotesku/), dan [Pangkatku](https://rahmat24434.github.io/pangkatku/).

Isi repo ini:

- `index.html`: daftar aplikasi dan kolom pencarian "Saya mau ..." yang mencari di semua aplikasi.
- `404.html`: halaman untuk alamat yang salah; mengarahkan `/Alatku/` ke `/alatku/` dan menyarankan alat yang mirip.
- `robots.txt`: berlaku untuk seluruh `rahmat24434.github.io`, berisi peta situs semua aplikasi.
- `cari.json`: indeks pencarian, dibuat dari `sitemap.xml` tiap aplikasi.
- `_src/build.py`: membuat ulang semua berkas di atas. Jalankan `python3 _src/build.py <folder-induk>`, dengan folder induk berisi `alatku-repo/` dan `situs/<aplikasi>/`.

Huruf Schibsted Grotesk dan Courier Prime dipakai dengan lisensi SIL Open Font License 1.1 (lihat folder `LISENSI`).

## IndexNow

Berkas `23246dab313ca091ed0407bf722ca6fe.txt` adalah kunci IndexNow untuk seluruh `rahmat24434.github.io`. Setelah menerbitkan halaman baru, kirim alamatnya ke IndexNow (Bing, Yandex, Seznam, Naver) dengan:

```
POST https://api.indexnow.org/indexnow
Content-Type: application/json; charset=utf-8

{"host": "rahmat24434.github.io", "key": "23246dab313ca091ed0407bf722ca6fe", "keyLocation": "https://rahmat24434.github.io/23246dab313ca091ed0407bf722ca6fe.txt", "urlList": ["https://rahmat24434.github.io/..."]}
```

Jangan hapus atau ubah berkas kunci ini.

## Verifikasi mesin pencari

- `google3ae5c68626703087.html`: verifikasi Google Search Console.
- `BingSiteAuth.xml`: verifikasi Bing Webmaster Tools.

Kedua berkas ini harus tetap ada di akar situs. Kalau terhapus, verifikasi di Search Console atau Bing Webmaster bisa gugur.

