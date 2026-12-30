#!/bin/bash
# jt3.sh <nama> : jalankan t3 di latar dengan T dari /tmp/T3_<nama>.json lalu susun lembar
cd /tmp; T="$(cat /tmp/T3_$1.json)" UK=${UK:-960x540} MT=${MT:-1} TT=${TT:-6500} timeout 600 bash /home/claude/work/jalan.sh /tmp/main.cjs /tmp/t3.js 2>&1 | grep -v ReadPixels > /tmp/t3_$1.log; L=$(python3 -c "import json;print(' '.join('/tmp/s_t3_'+q[0]+'.png' for q in json.load(open('/tmp/T3_$1.json'))))"); python3 /tmp/lembar.py /tmp/lb_$1.jpg ${K:-2} $L; echo SELESAI >> /tmp/t3_$1.log
