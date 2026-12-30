#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '46bd35f09bfd5dffd9b388afc8d65d0eb6f8742126c3854c128f7d379a93ae37  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Keliling Tabalong: motor bisa lewat di samping kendaraan, bangunan tegak lagi, klakson'
git push
