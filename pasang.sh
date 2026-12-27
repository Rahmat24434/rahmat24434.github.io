#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '1ed750fff8888866c7819ce8e4ce388e5e6e0572ab0f2b089296f8953bebf596  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Ucapan Isra Mikraj, Imlek, Ramadan di halaman depan dan Laci'
git push
