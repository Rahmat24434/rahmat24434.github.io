#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '799083a171f4ceea91685fd295f18747c26fa561d325bd17ec57e97e336c9e9d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Dua puluh satu alat baru: buku nilai, jurnal PKL, LKPD, dan lainnya'
git push
