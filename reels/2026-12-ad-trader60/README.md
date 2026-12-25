# Ad: نقشهٔ تریدر ۶۰ روزه (9:16, 48.6 s)

Real 3D (three.js, software WebGL) driven by the owner's voice, `input/voice.mp3`. Every frame is a pure function of time.

    npm install
    python3 tools/outlines.py                    # Persian words -> 3D letter outlines (uharfbuzz, fonttools, skia-pathops)
    node render.mjs --stills 1.2,40.4 --n 8      # test frames -> out/stills
    node render.mjs --n 8                        # picture -> out/raw.mp4   (one render at a time)
    python3 tools/mix.py                         # voice + score + effects -> out/mix.wav
    python3 tools/qa.py out/ad_trader60_1080x1920.mp4

- `timing/words.json`: the owner's text with measured word times; captions and hits follow it.
- `web/engine.js`: motion blur, bloom, mirror floor, gold, letters. `web/main.js`: the nine scenes, captions and cover (t = 100).
- `input/music_lyria.mp3`: score generated with vidIQ (Lyria 3 Pro), re-cut on its 120 BPM bars in `tools/mix.py`.
