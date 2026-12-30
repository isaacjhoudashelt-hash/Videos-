#!/bin/bash
# bash render.sh name  -> out/name.mp4 (about 5-9 minutes; run with nohup in the background and poll the log for ALLDONE)
cd "$(dirname "$0")"; v=$1; N=$(python3 -c "import json;print(json.load(open('build/$v.json'))['N'])");M=$((N/2))
node shoot.js $v render 0 $M build/${v}_a.mp4 & node shoot.js $v render $M $N build/${v}_b.mp4; wait
printf "file '${v}_a.mp4'\nfile '${v}_b.mp4'\n">build/$v.txt;ffmpeg -y -v error -f concat -safe 0 -i build/$v.txt -i build/$v.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/$v.mp4 && echo ALLDONE
