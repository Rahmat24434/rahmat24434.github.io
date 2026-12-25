#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'a5fec1792a4c780c9b986a212c05aee057c91ff6b1ce9320b0d7e3e0baa9acd7  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan: 305 alat, gambar ke vektor, klip video di Desainku'
git push
