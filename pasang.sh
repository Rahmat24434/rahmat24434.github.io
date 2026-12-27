#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '04b05a4fff2a7e318599d94f2f427cd56af134c8241ebabf465685531cdacd6e  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Urus Dokumen: syarat, biaya, dan langkah 38 dokumen serta urutan peristiwa'
git push
