#!/bin/sh
# The public Schengen file: the variable font cut down to m, a and z, every axis kept (DECISIONS 99).
# The grid and the mark need nothing else; any other character falls through to the next font.
# Run from angular/ after the licence is bought, with the licensed TTF as the argument:
#   sh scripts/subset-schengen.sh path/to/ABCSchengenVariable.ttf
# Needs fontTools with brotli (pip install fonttools brotli); PYTHON picks the interpreter.
set -eu
src="${1:-public/fonts/local/ABCSchengenVariableTrial.ttf}"
out="public/fonts/ABCSchengenVariable-maz.woff2"
"${PYTHON:-python3}" -m fontTools.subset "$src" \
  --unicodes="U+0061,U+006D,U+007A" \
  --layout-features="kern" \
  --no-hinting \
  --desubroutinize \
  --flavor=woff2 \
  --output-file="$out"
echo "$out"
