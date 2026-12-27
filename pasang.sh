#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'fe740b3eabdae26d41e02b799cc075614b0849d1119d7d133dc589d3f20b44bc  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tampilkan 37 alat baru: statistik skripsi, grafik, teks upacara, laba rugi, dan lainnya'
git push
