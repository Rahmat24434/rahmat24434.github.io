#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '935fd6b42f3c110ce7e0f5970521f10bbeaf5fa80acfd54b989064e8fc2db32d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Kuis video, emoji, ikon, menggambar di halaman depan dan Laci'
git push
