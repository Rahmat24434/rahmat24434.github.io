#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'a03faa5e654702e3392e346eacdcb47282bdd2b8cc2b80d9202644eac1d0635b  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Perbaiki pengambilan jumlah pengunjung setelah halamannya lebih dari seratus'
git push
