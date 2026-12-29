#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '3aaaf48b8fff4a825ba9f4f77d38e14d336ed3a3d0c63ffb1a0e318157bf7d74  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Kapasitas situs hanya di menu admin'
git push
