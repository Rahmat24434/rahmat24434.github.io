#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '2bf07e927e26fff0caeceaa62950f49affbe47c5dc3863adb60d351b5f76de99  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Game Tabalong: voli warga jadi 3D, ikon dan potret dirapikan'
git push
