#!/bin/bash
# uji ketiga: halaman ringan dulu (membuktikan aplikasi tampil penuh tanpa bilah alamat), lalu permainan
set -x; K=android/hasil3; mkdir -p $K; A() { timeout "$1" adb "${@:2}"; }; F() { A 60 exec-out screencap -p > $K/$1.png; ls -la $K/$1.png; }; curl -fsSLo /tmp/a.apk "https://urusanku.id/tabalong/unduh/keliling-tabalong.apk"
A 40 shell 'echo "chrome --disable-fre --no-default-browser-check --no-first-run" > /data/local/tmp/chrome-command-line'; A 30 shell am set-debug-app --persistent com.android.chrome
A 120 install -r /tmp/a.apk; A 20 shell wm size 540x1200; A 20 shell wm density 210; sleep 5; A 60 shell pm verify-app-links --re-verify id.urusanku.tabalong; A 20 logcat -c; sleep 6; A 40 shell pm get-app-links id.urusanku.tabalong
F 0-beranda; A 40 shell am start -W -a android.intent.action.VIEW -c android.intent.category.BROWSABLE -d "https://urusanku.id/tabalong/main/manifest.webmanifest" id.urusanku.tabalong; sleep 14; F 1-ringan; A 40 shell dumpsys activity activities | grep -i 'topResumed' | head -2; sleep 12; F 2-ringan
A 40 logcat -d | grep -i 'TWA\|TrustedWeb\|OriginVerifier\|digital\|FATAL\|AndroidRuntime' | tail -30 > $K/log1.txt
A 30 shell am force-stop id.urusanku.tabalong; A 30 shell am force-stop com.android.chrome; sleep 3; A 40 shell monkey -p id.urusanku.tabalong -c android.intent.category.LAUNCHER 1; for i in 1 2 3 4 5 6; do sleep 3; F 3-main$i; done
A 40 logcat -d | grep -i 'TWA\|TrustedWeb\|OriginVerifier\|digital\|FATAL\|AndroidRuntime\|CONSOLE' | tail -40 > $K/log2.txt; echo selesai
