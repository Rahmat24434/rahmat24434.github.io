#!/bin/bash
# memasang APK di emulator, membukanya, lalu memotret layarnya; tiap perintah dibatasi waktunya
set -x; K=android/hasil; mkdir -p $K; A() { timeout "$1" adb "${@:2}"; }; curl -fsSLo /tmp/a.apk "https://urusanku.id/tabalong/unduh/keliling-tabalong.apk"; ls -la /tmp/a.apk
A 40 shell 'echo "chrome --disable-fre --no-default-browser-check --no-first-run" > /data/local/tmp/chrome-command-line'; A 30 shell am set-debug-app --persistent com.android.chrome
A 120 install -r /tmp/a.apk; A 30 shell pm list packages | grep -i 'chrome\|tabalong'; A 30 shell dumpsys package com.android.chrome | grep versionName | head -1
A 20 shell wm size 540x1200; A 20 shell wm density 210
sleep 6; A 60 shell pm verify-app-links --re-verify id.urusanku.tabalong; A 20 logcat -c; sleep 6; A 40 shell pm get-app-links id.urusanku.tabalong
A 40 shell monkey -p id.urusanku.tabalong -c android.intent.category.LAUNCHER 1
for i in 1 2 3 4 5; do sleep 20; date; A 90 exec-out screencap -p > $K/$i.png; ls -la $K/$i.png; A 40 shell dumpsys activity activities | grep -i 'mResumedActivity\|topResumed' | head -2; done
A 60 logcat -d | grep -i 'TWA\|TrustedWeb\|asset.*link\|chromium.*CONSOLE\|OriginVerifier\|digital\|FATAL\|AndroidRuntime' | tail -40 > $K/log.txt; A 40 shell dumpsys meminfo com.android.chrome | grep -i 'TOTAL PSS' | head -2; echo selesai
