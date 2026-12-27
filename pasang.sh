#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '30f9cc700df2d64c63671d5977bedaa6a3d549a2e10d8706048308b1c3228864  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm '12 alat baru: kosakata, kata baku, kartu hafalan, kisi-kisi, niat Ramadan'
git push
