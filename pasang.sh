#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '28e74344eb055e5e0726b70a39178180ce8a864fe2971ad63bc4e7820d4657f8  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
python3 salin.py
rm salin.py salin.txt
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Etalase: baris saringan tidak bergeser ke samping'
git push
