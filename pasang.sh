#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'c18a15594e6a4a2d506344b0edffa47f5779e64b07aa299ae89e39d6f7873318  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Sepuluh aplikasi pencatatan dan sekolah, tautan di halaman depan, dan asisten'
git push
