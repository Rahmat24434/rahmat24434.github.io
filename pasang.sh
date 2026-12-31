#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '6b2cc4aee61fa64219ef7ad240696380fb9735ebaf2e764f095ba2c6df364635  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Game Tabalong: sepak bola 3D diperbaiki, masjid agung, pasar ikan, dan stadion bisa dimasuki'
git push
