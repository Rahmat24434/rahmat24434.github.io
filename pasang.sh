#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '945a739d4918216e8bb2d9db097c89a0b9a129e993803fc456e48ce3227fa497  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Kodingku: perbaikan Python, Go, Pascal, dan Lisp'
git push
