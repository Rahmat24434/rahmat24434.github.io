#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '38a40a87e10de62d8d8ec89cb1de4d36280eff4a9d48b726a044d34eac44c66e  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Ruang Baca: 72 cerita, komik, pembuat komik, pembaca EPUB dan PDF, alat baca'
git push
