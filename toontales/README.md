# Toon Tales: Egg Thief

Blokli 3D multik seriali (Shorts, 1080x1920, 30 fps). So'zsiz, hayvon ovozlari bilan.

- `scene.js` - qahramonlar, sahna va animatsiya
- `audio.py` - ovoz va musiqa (numpy, scipy)
- `render.js` - kadrlarni chiqarish (Playwright)
- `esc/` - CC0 hayvon ovozlari, manbalari `CREDITS.txt` da
- `episodes/` - tayyor qismlar

```
npm install
for k in 0 1 2 3; do node render.js full $k & done; wait
python3 audio.py
ffmpeg -framerate 30 -i fr/%04d.jpg -i a.wav -af loudnorm=I=-14:TP=-1.5 -ar 44100 -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest episodes/egg-thief-ep1.mp4
```
