#!/bin/sh
S="uv run -q --with playwright python tools/shot.py --plain --size 1280x720"
($S --times=-1 --dist 420 --yaw 0.5 --target=60,20,60 --label c1 & $S --times=0.3,2,6 --dist 560 --yaw 0.5 --target=-90,20,40 --label c2 & $S --scene strike --times=6 --dist 560 --yaw 3.4 --pitch 0.3 --target=20,0,-200 --label c3 & $S --scene collision --times=5 --dist 560 --yaw 0.1 --pitch .3 --target=0,0,20 --label c4 & $S --scene collision --times=5 --dist 560 --yaw 2.2 --pitch .3 --target=0,0,20 --label c5 & $S --scene twist --times=4.5 --dist 560 --target=-330,0,0 --label c6 & wait) | grep -i error
tools/sheet.sh shots/s2.png shots/c1--1.png shots/c2-0.3.png shots/c2-2.png shots/c2-6.png shots/c3-6.png shots/c6-4.5.png shots/c4-5.png shots/c5-5.png
