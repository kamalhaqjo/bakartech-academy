#!/bin/bash
# Final picture: six parts one after another (one browser at a time), then joined with the mix.
cd "$(dirname "$0")"; N=${N:-5}; : > out/parts.txt
for a in 0 243 486 729 972 1215; do node render.mjs --n $N --from $a --to $((a+243)) --crf 14 --out out/raw_$a.mp4 || exit 1; echo "file raw_$a.mp4" >> out/parts.txt; done
ffmpeg -v error -y -f concat -safe 0 -i out/parts.txt -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart out/ad_trader60_1080x1920.mp4 && echo FINISHED
