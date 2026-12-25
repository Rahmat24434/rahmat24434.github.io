#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '3560dd5a8836e7fc4dde4c5bcc7eace901e142ffad37c01f86f90fd62dbd9626  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Perbarui indeks pencarian: 206 alat Alatku'
git push
