#!/usr/bin/env bash
# เรนเดอร์ไดอะแกรมชุด v2: src/*.puml -> png/ (300 dpi) และ vector/ (SVG) แล้ววัดขนาดตัวอักษรเมื่อวางในหน้า A4
# ใช้: bash design/v2/render.sh            (ทุกไฟล์)
#      bash design/v2/render.sh uc-01a     (เฉพาะไฟล์ที่ชื่อขึ้นต้นด้วยคำนี้)
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
TOOLS="$HERE/../tools"
export GRAPHVIZ_DOT="$TOOLS/graphviz/Graphviz-12.2.1-win64/bin/dot.exe"
cd "$HERE/src"
FILES=$(ls ${1:-}*.puml)
java -DPLANTUML_LIMIT_SIZE=16384 -jar "$TOOLS/plantuml.jar" -tpng -charset UTF-8 -o ../png $FILES
java -DPLANTUML_LIMIT_SIZE=16384 -jar "$TOOLS/plantuml.jar" -tsvg -charset UTF-8 -o ../vector $FILES
cd "$HERE/png"
PYTHONIOENCODING=utf-8 py -3 "$HERE/check-a4.py" $(for f in $FILES; do echo "${f%.puml}.png"; done)
