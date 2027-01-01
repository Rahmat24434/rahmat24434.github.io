#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'e0fa49692d7070308967a16504c8a4d24b6b4c4f5e8f793f108a30e4cda866c7  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Alamat pendek kelas, kurban, tidur, gaul; kelompok sorotan baru; halaman Saraba-AI'
git push
