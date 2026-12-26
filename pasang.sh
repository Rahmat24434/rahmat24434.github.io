#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '495123fb759da25abadc969beb77ec84748e3f671c24506865b8ec76a6cbdf3f  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman Kapasitas di admin, pencarian kategori, dan urutan hasil pencarian'
git push
