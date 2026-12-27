#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '30f66f32b9c3e6cf03891b4a2e312c02643ccf471e4cb22bc85c330bc1402084  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Laci, asisten tanya jawab di halaman depan, dan logo baru'
git push
