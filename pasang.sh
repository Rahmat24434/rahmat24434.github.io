#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '6b590c0962fd9055e51ae894a2dc62853a83d55ef596bce4d0881d224dcc646e  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Undangan digital: 24 tema bernama tamu, contoh kata, ceklis dan anggaran nikah'
git push
