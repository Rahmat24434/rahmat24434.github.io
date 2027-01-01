#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo 'bbc89b23d70bf7f22d263b8564430eba6634aa39dedc10cf5b795dc367dee2c6  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: wajah dan pakaian warga dari foto model aslinya, kamera obrolan yang lapang, gambar baru di Kabar dan Olahraga'
git push
