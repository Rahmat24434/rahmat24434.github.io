#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'f54a3224d654fe02359844f068840161dba44b2bce2b8c29e53ac161312ee8db  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Kode Pos: kode pos 83.762 desa dan kelurahan, cari dari nama atau angkanya'
git push
