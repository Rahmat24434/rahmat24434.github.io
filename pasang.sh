#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '7dd9e0325085966775d4f45cfc85562c98d49da834e5ccf2a80bbbf612f8b307  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan: alat konten baru di Alatku'
git push
