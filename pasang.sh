#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '3b8ec9e1754b2440b3f61c70d810a40651928301b50916e28d60e4700dc333e8  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan baru: dasbor dengan menu kategori, kalender harian, dan bagian Baru 7 hari'
git push
