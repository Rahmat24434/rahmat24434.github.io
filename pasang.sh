#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '3c20242adebddc59c4c406fc3a3555b2aaf027573b196727abc44ac1fc7f500c  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan: jumlah template desain'
git push
