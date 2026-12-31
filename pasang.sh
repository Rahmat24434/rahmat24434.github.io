#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'edafd68e0b9d40d466c5628dad8dfdcc552ac27253b2a3ab201ccbe2cf71c99d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Wallpaper dan tema HP di halaman depan'
git push
