#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '56c45aa5e3349becb2b109448883a0192be9456132ea88672418c802de785f40  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: warga punya kegiatan nyata, pohon dan tiang tidak bisa ditembus, perahu mengapung di air'
git push
