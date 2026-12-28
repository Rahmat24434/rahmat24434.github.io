#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'f6417abb912a9778f9794918d0e308ca32f998f5dde0e47c4b6ca6ce55c9711f  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Lab Keamanan Web di pencarian dan kategori'
git push
