# Urusanku (urusanku.id)

Halaman induk untuk sebelas aplikasi web gratis berbahasa Indonesia:
[Alatku](https://urusanku.id/alatku/), [Desainku](https://urusanku.id/desain/), [Suratku](https://urusanku.id/suratku/),
[CVku](https://urusanku.id/cvku/), [PasFotoku](https://urusanku.id/pasfotoku/),
[Hitungku](https://urusanku.id/hitungku/), [Bendaharaku](https://urusanku.id/bendaharaku/),
[Tanahku](https://urusanku.id/tanahku/), [SiapCPNS](https://urusanku.id/siapcpns/),
[Psikotesku](https://urusanku.id/psikotesku/), dan [Pangkatku](https://urusanku.id/pangkatku/).

Isi repo ini:

- `index.html`: halaman depan. Bagian pertamanya lemari Laci: kolom kuning "Saya mau ..." yang mencari di semua aplikasi dan menjawab pertanyaan, lalu satu laci untuk tiap kategori. Di bawahnya ada kabar hari ini, sorotan, alat yang paling sering dipakai, yang baru, dan yang sedang musim. Gaya khususnya di `aset/beranda.css`, gambar sorotannya dibuat dari `_src/sorot/`.
- `pdf/`, `foto/`, `sekolah/`, dan dua belas folder lain: satu halaman per kategori. Isinya diatur di `_src/urusan.py`.
- `baca/`, `buku/`, `makalah/`, `perbaikan/`, `loker/`, `kodepos/`, `undangan/`, `sim/`, `dokumen/`, dan `tanya/`: bagian yang tinggal di repo ini. Sumbernya di `_src/<nama>/`.
- `perbaikan/` (Bengkel Sendiri): teks panduan di `_src/perbaikan/panduan/`, model 3D di `_src/perbaikan/3d/`. Semua teks, gambar, dan modelnya dibuat sendiri. Mesin 3D memakai three.js (MIT).
- `baru/` dan bagian "Baru minggu ini": diisi otomatis dari `_src/lahir.json`, yang mencatat kapan tiap alat pertama kali dipasang. Lewat 7 hari, alatnya hilang sendiri dari sana tanpa perlu membangun ulang.
- `manifest.webmanifest`: supaya seluruh situs bisa dipasang sebagai satu aplikasi.
- `404.html`: halaman untuk alamat yang salah; mengarahkan `/Alatku/` ke `/alatku/` dan menyarankan alat yang mirip.
- `admin/`: halaman pemilik situs (pakai kata sandi). Menu Kapasitas membandingkan ukuran tiap repo dengan batas GitHub Pages dan memberi tahu apakah masih aman menambah alat. Beban CPU dan RAM tiap halaman ada di `admin/berat.json`, hasil `_src/berat.cjs` lalu `_src/berat_susun.py`; ukur ulang sesekali.
- `robots.txt`: berlaku untuk seluruh `urusanku.id`, berisi peta situs semua aplikasi.
- `cari.json`: indeks pencarian, dibuat dari `sitemap.xml` tiap aplikasi.
- `_src/build.py`: membuat ulang semua berkas di atas. Jalankan `python3 _src/build.py <folder-induk>`, dengan folder induk berisi `alatku-repo/` dan `situs/<aplikasi>/`.

Huruf Plus Jakarta Sans, Bricolage Grotesque, dan Atkinson Hyperlegible dipakai dengan lisensi SIL Open Font License 1.1 (lihat folder `LISENSI`). Ikon dari Lucide (lisensi ISC).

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

