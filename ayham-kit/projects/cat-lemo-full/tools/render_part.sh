#!/bin/sh
# usage: sh tools/render_part.sh <part>   -> out/<part>/<part>_b<i>.mp4 (B-roll only, 1920x1080, 25 fps, silent) + out/<part>/blocks.json
set -e
LIB="${LEMO_LIB:-$HOME/lemo-opuscar}"   # the Lemo render engine (installed by ayham-kit/install.sh)
HERE=$(cd "$(dirname "$0")/.." && pwd)
PART=$1; OUT="$HERE/out/$PART"; mkdir -p "$OUT"
cd "$LIB"
node core/render/events.mjs "$HERE" --q "part=$PART" --out "$OUT/events.json"
python -I -c "import json,sys;d=json.load(open(sys.argv[1]));b=[e for e in d['ev'] if e['type']=='block'];json.dump(b,open(sys.argv[2],'w'),indent=1);print(len(b))" "$OUT/events.json" "$OUT/blocks.json" > "$OUT/n.txt"
N=$(cat "$OUT/n.txt"); i=0
while [ $i -lt $N ]; do
  node core/render/video.mjs "$HERE" --fps 25 --workers 3 --q "part=$PART&block=$i" --out "$OUT/${PART}_b$i.mp4"
  i=$((i+1))
done
echo "rendered $N blocks"
