#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '0be4008eb9596030ca80bef49787466954613a745765746326d5d291fe9cb909  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan: sorotan alat baru'
git push
