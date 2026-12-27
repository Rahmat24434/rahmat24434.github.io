#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '912c3108ed9ee8f9e57d566840b0a895a650c2c5e274711d696de6e991cbd7c1  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Dua belas alat baru: undangan cetak, denah lokasi, formulir'
git push
