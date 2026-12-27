#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '1757b87807138d17232d0109d427702b67c366050e81e9478ea963005444e437  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Sebelas alat baru: rumus, gaple, editor HTML, bandingkan harga, dan lainnya'
git push
