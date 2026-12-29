#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'db39fb0eddae4546e2986c00c4eaa5f8a4411c30e23f0db71c8185d97f2068e0  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Game Tabalong: perbaiki layar hitam, layar memuat dengan persen, tiga bahasa'
git push
