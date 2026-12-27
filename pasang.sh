#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'ee4efde2afaff56acaa3150a98b33ffb140eed35bd6a3d919293e4c2525cc910  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Ubin twibbon dan kalender foto, 13 halaman baru terdaftar, Laci mengenalnya'
git push
