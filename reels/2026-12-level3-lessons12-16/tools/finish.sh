#!/bin/sh
# Finishes the render: Remotion writes full-range BT.601 colour (yuvj420p), which Instagram can refuse, so the video is re-encoded once to
# standard TV-range BT.709 yuv420p (H.264 High, AAC 48 kHz, faststart) -> out/L3_lessons12-16_youtube.mp4, the one file for YouTube and Instagram.
# For accounts whose Reels stop at three minutes it also cuts the video into parts under three minutes at shot boundaries (a chapter card
# is preferred as a cut point when one falls late enough), each with short fades: out/L3_lessons12-16_instagram_partN_1920x1080.mp4.
# The YouTube file is also copied to remotion/public/main.mp4, which remotion/shorts.mjs cuts the Shorts from.
# usage: tools/finish.sh   (after `node remotion/render.mjs`);  tools/finish.sh --parts   (only the Instagram parts, from an existing YouTube file)
cd "$(dirname "$0")/.." || exit 1
RAW=remotion/out/l3_lessons12-16_raw.mp4 MAIN=out/L3_lessons12-16_youtube.mp4
ENC="-c:v libx264 -preset medium -crf 18 -profile:v high -level:v 4.1 -r 30 -g 60 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart"
mkdir -p out
[ "$1" = "--parts" ] || ffmpeg -hide_banner -loglevel error -y -i $RAW -vf "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p" $ENC $MAIN || exit 1
cp $MAIN remotion/public/main.mp4 || exit 1
# greedy cut points: each part ends at the latest shot start that keeps it under 175 s, or at a chapter card if one lies in its last 55 s
set -- $(python3 -c "
import json
d = json.load(open('remotion/src/shots.json')); S = d['shots']; end = d['duration']; MAX = 175
cuts, a = [0.0], 0.0
while end - a > MAX:
    starts = [s for s in S if a + 20 < s['from'] <= a + MAX]
    titles = [s for s in starts if s['type'] == 'title' and s['from'] >= a + MAX - 55]
    a = (titles[-1] if titles else starts[-1])['from']; cuts.append(a)
print(*cuts, end)")
LAST=$(($# - 1)) n=0
while [ $# -ge 2 ]; do
  n=$((n + 1)); A=$1 B=$2; shift
  S=$(python3 -c "print(max(0, round($A - 0.15, 3)))") D=$(python3 -c "print(round($B - max(0, $A - 0.15), 3))") O=$(python3 -c "print(round($B - max(0, $A - 0.15) - 0.4, 3))")
  FI=""; [ $n -gt 1 ] && FI="fade=t=in:d=0.3,"; AI=""; [ $n -gt 1 ] && AI="afade=t=in:d=0.3,"
  FO="fade=t=out:st=$O:d=0.4"; AO="afade=t=out:st=$O:d=0.4"; [ $n -eq $LAST ] && FO="null" && AO="anull"
  ffmpeg -hide_banner -loglevel error -y -ss $S -i $MAIN -t $D -vf "$FI$FO" -af "$AI$AO" $ENC "out/L3_lessons12-16_instagram_part${n}_1920x1080.mp4" || exit 1
done
