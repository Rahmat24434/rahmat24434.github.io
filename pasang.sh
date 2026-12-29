#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '5d3737b43c96f0ee8f68333a3ae866936df95599bb0315fa879da835771cfb17  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Zoom di game Tabalong, lima unggulan di atas, dan halaman kapasitas'
git push
