#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '775e8ca966a8277d2a2f36249ae6e6a6af62adc63484715322ef3fcd85a63ba5  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Alamat darurat, p3k, spt, dan kuliah; kelompok Saat darurat di halaman depan'
git push
