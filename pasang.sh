#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '110a8607a9f1d2939d526e4ac33883de2a0c71afbfc9c61420d264c7ae3b8d2b  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Menu Lagu Gratis dan Hapus Akun, sorotan baru di halaman depan'
git push
