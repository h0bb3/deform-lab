#!/bin/sh
S="uv run -q --with playwright python tools/shot.py --plain --size 1280x720"
($S --times=0.25,0.7,3,8 & $S --scene strike --times=1.2,5 & $S --scene twist --times=3,7 & $S --scene collision --times=2.5,7 & $S --scene well --times=1.2,2.6 & $S --scene salvo --times=3,5 & wait) 2>&1 | grep -E "png|rror"
tools/sheet.sh shots/s1.png shots/reactor-live-0.25.png shots/reactor-live-0.7.png shots/reactor-live-3.png shots/reactor-live-8.png shots/strike-live-1.2.png shots/strike-live-5.png shots/twist-live-3.png shots/twist-live-7.png shots/collision-live-2.5.png shots/collision-live-7.png shots/well-live-1.2.png shots/well-live-2.6.png shots/salvo-live-3.png shots/salvo-live-5.png
