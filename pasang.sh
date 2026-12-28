#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '9c235eb45fdebe6a24459fa2b491585bcf361943d049cc333fbbdfd87ccd0c6a  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Dimensiku dan Radio Online di Sorotan'
git push
