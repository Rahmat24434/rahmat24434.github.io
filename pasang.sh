#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'c5cafe85d42580facc0f88234f271e5b31a94ec3e7cd70854853701bc7c677c8  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Etalase: tombol coba langsung bisa diklik'
git push
