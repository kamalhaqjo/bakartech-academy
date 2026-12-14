#!/bin/sh
# Finishes the render: Remotion writes full-range BT.601 colour (yuvj420p), which Instagram can refuse, so the video is re-encoded once to
# standard TV-range BT.709 yuv420p (H.264 High, AAC 48 kHz, faststart) -> out/L3_lessons12-16_youtube.mp4, the one file for YouTube and Instagram.
# Instagram and TikTok take the long video badly, so it is also cut into its five chapters (the first one with the opening, the last one with
# the ending), each with short fades: out/L3_lessons12-16_chapterN_1920x1080.mp4, cut at the chapter cards.
# The YouTube file is also copied to remotion/public/main.mp4, which remotion/shorts.mjs cuts the Shorts from.
# usage: tools/finish.sh   (after `node remotion/render.mjs`);  tools/finish.sh --parts   (only the chapter files, from an existing YouTube file)
cd "$(dirname "$0")/.." || exit 1
RAW=remotion/out/l3_lessons12-16_raw.mp4 MAIN=out/L3_lessons12-16_youtube.mp4
ENC="-c:v libx264 -preset medium -crf 18 -profile:v high -level:v 4.1 -r 30 -g 60 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart"
mkdir -p out
[ "$1" = "--parts" ] || ffmpeg -hide_banner -loglevel error -y -i $RAW -vf "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p" $ENC $MAIN || exit 1
ln -f $MAIN remotion/public/main.mp4 2>/dev/null || cp $MAIN remotion/public/main.mp4 || exit 1   # a hard link where possible: no second copy on disk
# the five chapters: from each chapter card to the next one (chapter 1 from the start, chapter 5 to the end)
set -- $(python3 -c "
import json
d = json.load(open('remotion/src/shots.json')); f = {s['id']: s['from'] for s in d['shots']}
print(0, f['P033'], f['P058'], f['P083'], f['P103'], d['duration'])")
LAST=$(($# - 1)) n=0
while [ $# -ge 2 ]; do
  n=$((n + 1)); A=$1 B=$2; shift
  S=$(python3 -c "print(max(0, round($A - 0.15, 3)))") D=$(python3 -c "print(round($B - max(0, $A - 0.15), 3))") O=$(python3 -c "print(round($B - max(0, $A - 0.15) - 0.4, 3))")
  FI=""; [ $n -gt 1 ] && FI="fade=t=in:d=0.3,"; AI=""; [ $n -gt 1 ] && AI="afade=t=in:d=0.3,"
  FO="fade=t=out:st=$O:d=0.4"; AO="afade=t=out:st=$O:d=0.4"; [ $n -eq $LAST ] && FO="null" && AO="anull"
  ffmpeg -hide_banner -loglevel error -y -ss $S -i $MAIN -t $D -vf "$FI$FO" -af "$AI$AO" $ENC "out/L3_lessons12-16_chapter${n}_1920x1080.mp4" || exit 1
done
