#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo '423882d963561e0cb4b8c3c2b226c1070eee32834971fdf12f38294c6308c59a  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: ritme waktu tiap kecamatan, 24 warga tetap, buku kunjungan, warga datang dan pulang berjalan kaki, cahaya seperti foto asli'
git push
