#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'dd641d7d6497bffea69af200d602663e434a3c068a189287bf541e5bb7e4f63f  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Alamat pendek kirim, ikut, dan radio; sepuluh alat baru di beranda, kategori, dan Laci'
git push
