#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '20aed3b239da300190775b943f5a258079b4738283189afcf7922ff779e09427  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: kamera tidak tertutup papan, pohon, orang, dan dinding; petunjuk awal tidak menutup tombol'
git push
