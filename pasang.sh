#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'd0673ab87f7a19fdb0fb54482649aa352e4f14295614ac8927e63114cfd416a2  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
rm -f 'loker/aset/soal-interview.json'
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Latihan interview: 242 pertanyaan dengan contoh jawaban, 24 halaman per posisi, cerita pengalaman, dan perkenalan diri'
git push
