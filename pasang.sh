#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '1a2380bb1d2df14b1325a40bf6ac84ee86e88c7da06877ec6219cda25ca74c0a  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan: tampilkan web ucapan, jumlah alat dan pencarian diperbarui'
git push
