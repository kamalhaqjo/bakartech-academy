#!/bin/sh
# Finishes the render: Remotion writes full-range BT.601 colour (yuvj420p), which Instagram can refuse, so the video is re-encoded once to
# standard TV-range BT.709 yuv420p (H.264 High, AAC 48 kHz, faststart) -> out/Fundamental_L2-4_youtube.mp4, the one file for YouTube.
# Instagram and TikTok get the eight vertical clips (reels/SOCIAL_SPLIT.md, ../tools/vclip), never the full video.
# usage: tools/finish.sh   (after `node remotion/render.mjs`)
cd "$(dirname "$0")/.." || exit 1
RAW=remotion/out/fund_l24_raw.mp4 MAIN=out/Fundamental_L2-4_youtube.mp4
ENC="-c:v libx264 -preset medium -crf 18 -profile:v high -level:v 4.1 -r 30 -g 60 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -movflags +faststart"
mkdir -p out
ffmpeg -hide_banner -loglevel error -y -i $RAW -vf "scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p" $ENC $MAIN || exit 1
