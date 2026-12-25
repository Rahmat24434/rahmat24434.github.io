#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'cef7d78625e388e64753d243524c714bb771c2317b128170220bdaf75c31e334  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Halaman depan: Desainku jadi unggulan dan aplikasi ke-11, spin undian, alamat pendek /desain dan /video'
git push
