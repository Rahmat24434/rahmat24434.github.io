#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '706b4d355b4d7252d908bd5ada663ec983a8f2b48396b6783a5b331cecb999eb  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: semua jembatan bisa dilewati, dinding tak terlihat di jalan dihapus'
git push
