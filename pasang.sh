#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'c2958252e898e37a7557b8ce3af65bd1d91d692aa704cf3b0e28603ca37915f5  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Paket koding dan polling di halaman depan dan Laci'
git push
