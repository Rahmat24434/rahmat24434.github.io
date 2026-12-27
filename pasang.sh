#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '9e7dea1a259c82163b178e1cad60efa18c8df9393f56eba9ea64ecd4aa5a1746  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Daftarkan 14 alat gelombang 13, kotak game kumpul, dan jawaban Laci'
git push
