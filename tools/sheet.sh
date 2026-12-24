#!/bin/sh
# Contact sheet: sheet.sh out.png a.png b.png ...
out=$1; shift
magick montage "$@" -tile 2x -geometry 960x+4+4 -background '#222' "$out"
