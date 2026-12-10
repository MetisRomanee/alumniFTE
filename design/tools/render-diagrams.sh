#!/usr/bin/env bash
# เรนเดอร์ไฟล์ .puml ทุกไฟล์ใน design/*/src เป็น PNG (300 dpi) ไว้ที่โฟลเดอร์แม่ของ src
# และ SVG (ภาพเวกเตอร์ ขยายได้ไม่แตก) ไว้ที่โฟลเดอร์ svg/
# ใช้: bash design/tools/render-diagrams.sh
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
export GRAPHVIZ_DOT="$HERE/graphviz/Graphviz-12.2.1-win64/bin/dot.exe"
for src in "$HERE"/../*/src; do
  ls "$src"/*.puml >/dev/null 2>&1 || continue
  (cd "$src" && java -DPLANTUML_LIMIT_SIZE=16384 -jar "$HERE/plantuml.jar" -tpng -charset UTF-8 -o .. ./*.puml \
    && java -DPLANTUML_LIMIT_SIZE=16384 -jar "$HERE/plantuml.jar" -tsvg -charset UTF-8 -o ../svg ./*.puml)
  echo "rendered: $src"
done
