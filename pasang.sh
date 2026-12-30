#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '230b3111d35e4af47104cdde2a1b670a25653be108949666c842fe1f5934f24a  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: sudut persimpangan membulat di semua jalan, ternak tidak masuk taman kota'
git push
