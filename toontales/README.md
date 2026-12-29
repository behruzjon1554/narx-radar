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

## 2-qismdan boshlab

`core.js` (qahramonlar, dunyo) + `epN.js` (qism sahnalari), `sfx.py` + `audioN.py` (ovoz).
`scene.js` va `audio.py` faqat 1-qism uchun.

```
EP=2 ./stills.sh 0.1 5 12 20                                   # sinov kadrlari -> sheet.jpg
for k in 0 1 2 3; do EP=2 node render.js full $k & done; wait  # kadrlar -> fr2/
python3 audio2.py                                              # -> a2.wav
```

- `iceworld.js` - muzli dunyo va qahramonlar (ajdarcha, pingvinlar). `epN.js` ichida `//@include iceworld.js` bilan ulanadi.
- `cut.py` - tayyor qismni Shorts uchun qisqartirish: `python3 cut.py 4 "0.35-1.95,2.3-3.3" chiqish.mp4`
- `epgameN.js`, `audiogameN.py` - o'yin videolari (`EP=game2`).
- `WIDE=1` - 1920x1080, uzun video uchun.

## Uzun multfilm (bitta voqea, 16:9)
`epmovie1.js` (sahnalar `SC`, vaqtlar `TT`), `sets.js` (poyga va ko'prik sahnalari), `audiomovie1.py` (o'sha `TT` bilan).

    EP=movie1 ./stillsw.sh 0.5 12 40        # sinov kadrlari -> sheet.jpg
    for k in 0 1 2 3; do WIDE=1 EP=movie1 node render.js full $k & done; wait   # -> widemovie1/
    WIDE=1 EP=movie1 MINF=152 MAXF=648 node render.js full 0                    # faqat bir bo'lagi
    CHECK=1 python3 audiomovie1.py          # hayvon ovozi fondan past joylarni ko'rsatadi

## Blender'da chizish (asosiy yo'l, 28-dekabrdan)
Kerak: `uv venv --python 3.13 /root/blenv && uv pip install --python /root/blenv/bin/python bpy==5.2.6 numpy pillow scikit-image scipy`, `X=<ish papkasi>`.

    TALL=1 EP=count1 node blender/export.js $X/c24 24                         # harakat, kamera, yozuvlar (uzun videoda TALL'siz)
    TALL=1 SOFT=1 RES=720 SPP=4 SCENES="0 408" blender/run.sh $X/c24 $X/kadr   # to'xtasa, qayta yuritilsa davom etadi (fon chegarasi 2 soat)
    python3 blender/compose.py $X/c24 $X/kadr ovoz.wav chiqish.mp4             # 1080p, yozuvlar va ovoz bilan
    TALL=1 SOFT=1 RES=540 SPP=4 /root/blenv/bin/python blender/toon.py $X/c24 $X/sinov still 60,212   # sinov kadrlari
