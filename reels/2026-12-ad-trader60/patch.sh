#!/bin/bash
# Re-renders only the scenes that show the owner's photo and puts them into the finished master (out/raw_master.mp4).
cd "$(dirname "$0")"; rm -f out/fix_*.mp4
r(){ node render.mjs --n 5 --from $1 --to $2 --crf 14 --out out/fix_$1.mp4 > out/fix_$1.log 2>&1; }
r 366 439 & sleep 5; r 1252 1327 & sleep 5; r 1327 1402 & wait
for p in 366:73 1252:75 1327:75; do [ "$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 out/fix_${p%:*}.mp4)" = "${p#*:}" ] || { echo "incomplete $p"; exit 1; }; done
ffmpeg -v error -y -i out/raw_master.mp4 -i out/fix_366.mp4 -i out/fix_1252.mp4 -i out/fix_1327.mp4 -filter_complex "[0:v]split=3[a][b][c];[a]trim=end_frame=366,setpts=PTS-STARTPTS[a1];[b]trim=start_frame=439:end_frame=1252,setpts=PTS-STARTPTS[b1];[c]trim=start_frame=1402,setpts=PTS-STARTPTS[c1];[1:v]setpts=PTS-STARTPTS[x];[2:v]setpts=PTS-STARTPTS[y];[3:v]setpts=PTS-STARTPTS[z];[a1][x][b1][y][z][c1]concat=n=6:v=1:a=0,setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709[v]" -map "[v]" -map 0:a -r 30 -c:v libx264 -preset medium -profile:v high -crf 19 -maxrate 16M -bufsize 24M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a copy -movflags +faststart out/ad_trader60_v2_1080x1920.mp4 && echo FINISHED
