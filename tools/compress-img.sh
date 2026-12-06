#!/bin/sh
# Сжатие иллюстраций: design/illustrations/out/<id>.png (или .jpg) -> assets/img/<id>.webp и <id>-640.webp
# Запуск из корня репозитория: sh tools/compress-img.sh [id ...]
# Без аргументов — все png/jpg из out/ (листы cast-* и карту встраиваем позже, поэтому ids для них указывают явно;
# при запуске без аргументов они пропускаются).
# Нужен ffmpeg; если его нет — python с Pillow (PIL). Ширина 960, не больше исходника; 640 для srcset; качество 70.
SRC=design/illustrations/out
OUT=assets/img
mkdir -p "$OUT"
ids="$@"
[ -z "$ids" ] && ids=$(ls $SRC/*.png $SRC/*.jpg 2>/dev/null | sed 's|.*/||; s|\.[a-z]*$||' | grep -v '^cast-')
for id in $ids; do
  f="$SRC/$id.png"; [ -f "$f" ] || f="$SRC/$id.jpg"
  [ -f "$f" ] || { echo "нет исходника для $id" >&2; continue; }
  if command -v ffmpeg >/dev/null 2>&1; then
    for w in 960 640; do
      s=$id; [ $w = 640 ] && s=$id-640
      ffmpeg -v error -y -i "$f" -vf "scale='min($w,iw)':-2:flags=lanczos" -c:v libwebp -quality 70 -compression_level 6 "$OUT/$s.webp"
    done
  else
    python - "$f" "$OUT/$id" <<'PY'
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert("RGB")
for w, suf in ((960, ""), (640, "-640")):
    k = min(w, im.width) / im.width
    im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS).save(sys.argv[2] + suf + ".webp", quality=70, method=6)
PY
  fi
done
ls -l $OUT/*.webp | awk '{print $5, $9}'
