#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '7c36315a9b3f5e5deac29811f5d4d18439373b0848119a9d41525c7ebbe68f57  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: warung, kebun, dan semua bangunan dalam 3D, bersih sungai, dan kelas aman digital'
git push
