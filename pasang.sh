#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '86cffe6354c67a4098c10a5ac51f767999a674f11941f74ed7d5db9ae6861a89  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
pip install -q pillow==13.0.0
python3 ambil-gambar.py
rm ambil-gambar.py ambil-gambar.json
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Toko Buku: terjemahan Indonesia otomatis, kertas di tema gelap, dan 9 buku bergambar lagi'
git push
