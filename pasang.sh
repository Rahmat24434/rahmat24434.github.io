#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo 'de963e4a195668a01a43c3ef7d1ee2dcf568ebf92b3c6a2a0d00bdf286b7cf51  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Game Coret Jadi Robot: coretan anak menjadi robot 3D yang hidup'
git push
