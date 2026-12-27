#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'c941d88f0eae6fa52c1c0b59b39032f80962ff9b1feafc694080ab28f0b0a580  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Dua belas alat harian di kategori usaha dan info, kelompok Keamanan, Laci mengenali penipuan'
git push
