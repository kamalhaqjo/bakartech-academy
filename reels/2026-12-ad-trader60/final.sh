#!/bin/bash
# Final picture: six parts, three at a time (each uses one core; frames are pure functions of time), then joined with the mix.
# Afterwards tools/qa.py and tools/verify.py check for odd frames and that parts equal a separate single render.
cd "$(dirname "$0")"; export N=${N:-5}; : > out/parts.txt; rm -f out/raw_*.mp4
for a in 0 243 486 729 972 1215; do echo "file raw_$a.mp4" >> out/parts.txt; done
for g in "0 486 972" "243 729 1215"; do for a in $g; do node render.mjs --n $N --from $a --to $((a+243)) --crf 14 --out out/raw_$a.mp4 > out/part_$a.log 2>&1 & sleep 6; done; wait; done
for a in 0 243 486 729 972 1215; do [ "$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 out/raw_$a.mp4)" = 243 ] || { echo "part $a incomplete"; exit 1; }; done
ffmpeg -v error -y -f concat -safe 0 -i out/parts.txt -i out/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart out/ad_trader60_1080x1920.mp4 && echo FINISHED
