#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '5c9e7752dfd07d9040b4c007f418c5659f9412d208218e56f969978294d1dcd5  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
pip install -q pillow==13.0.0
python3 ambil-gambar.py
rm ambil-gambar.py ambil-gambar.json
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Toko Buku: buku dibalik seperti buku asli dan 74 buku bergambar'
git push
