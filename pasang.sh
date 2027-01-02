#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '67de90a924e766ca13506580786d1348c08dc2a5576a66cfa2016f46b1d8a882  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
python3 salin.py
rm salin.py salin.txt
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: main bareng teman lewat internet, mendaki dan balapan'
git push
