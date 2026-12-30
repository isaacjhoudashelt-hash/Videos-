#!/bin/bash
# bash prep.sh 21 name1 name2  -> voices, music, speech check, and a contact sheet of every shot
cd "$(dirname "$0")"; n=$1; shift; python3 wire.py $n && node export.mjs $n && python3 audio.py "$@" | cut -c1-20 && python3 asr.py "$@" 2>/dev/null
for v in "$@"; do rm -f build/${v}_[0-9]*.jpg; a=$(python3 -c "
import json;L=json.load(open('build/$v.json'))['lines']
print(*[f'{i}:{((l[\"d\"] or (l[\"end\"]-l[\"t\"]))*.62):.2f}' for i,l in enumerate(L)])"); node shoot.js $v still $a 2>&1 | grep -v 404 | head -5; montage $(ls build/${v}_[0-9]*.jpg) -resize 200x -tile 11x -geometry +3+3 build/sheet_$v.jpg; echo build/sheet_$v.jpg; done
