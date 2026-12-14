#!/bin/sh
# Instagram (and the Metricool upload for TikTok) take files up to 100 MB: every part over 95 MB is re-encoded once, two-pass, at the
# bitrate that lands it at about 92 MB (same picture, same standard colour, AAC 128k) -> out/SMC_liquidity_partN_ig_1920x1080.mp4.
# Parts already under 95 MB are hard-linked under the _ig name, so the upload step always reads the _ig files.
# usage: tools/ig_parts.sh   (after tools/finish.sh)
cd "$(dirname "$0")/.." || exit 1
COL="-color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709"
for n in 1 2 3 4 5; do
  IN=out/SMC_liquidity_part${n}_1920x1080.mp4 OUT=out/SMC_liquidity_part${n}_ig_1920x1080.mp4
  SIZE=$(stat -c %s $IN); DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $IN)
  if [ $SIZE -le 99614720 ]; then ln -f $IN $OUT; echo "part $n: $((SIZE / 1048576)) MB, kept"; continue; fi
  VB=$(python3 -c "print(int(92 * 8 * 1024 * 1024 / $DUR / 1000 - 128))")
  LOG=$(mktemp -d)/p
  ffmpeg -hide_banner -loglevel error -y -i $IN -c:v libx264 -preset slow -b:v ${VB}k -pass 1 -passlogfile $LOG -profile:v high -r 30 -g 60 $COL -an -f mp4 /dev/null || exit 1
  ffmpeg -hide_banner -loglevel error -y -i $IN -c:v libx264 -preset slow -b:v ${VB}k -pass 2 -passlogfile $LOG -profile:v high -r 30 -g 60 $COL -c:a aac -b:a 128k -ar 48000 -movflags +faststart $OUT || exit 1
  rm -rf "$(dirname $LOG)"; echo "part $n: ${VB}k -> $(($(stat -c %s $OUT) / 1048576)) MB"
done
