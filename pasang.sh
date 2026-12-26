#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'ee08ec960ff76a271757722d22e20ae14a08301b0c06261dded8b44f92928097  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tampilkan solitaire, drum, foto jadi kartun, cek ejaan, dan tebak kata di halaman depan'
git push
