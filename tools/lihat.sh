#!/bin/bash
# lihat.sh FOLDER            : cek kesalahan, lalu lembar.png berisi 24 gambar dari seluruh film
# lihat.sh FOLDER 1.5,3.2    : gambar ukuran penuh pada detik itu (lihat-1.png, ...)
set -euo pipefail
export PATH="$HOME/.local/bin:$PATH"; cd "$1"
command -v bloodmotion >/dev/null || { echo "BloodMotion belum terpasang, lihat SKILL.md bagian Pasang" >&2; exit 1; }
if [ -n "${2:-}" ]; then
  T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; bloodmotion snapshot . --at "$2" --json > "$T/h.json"
  python3 - "$T/h.json" "$(echo "$2" | tr ',' '\n' | wc -l)" <<'P'
import json,sys,shutil
for i,f in enumerate(json.load(open(sys.argv[1]))['frames'][:int(sys.argv[2])],1): shutil.copy(f['path'],f'lihat-{i}.png'); print(f"lihat-{i}.png  detik {f['time']}")
P
  exit 0
fi
{ bloodmotion check . --json 2>/dev/null || true; } | python3 -c '
import sys,json
d=json.load(sys.stdin); e=[x for x in d["errors"] if "contrast" not in x]; u=[x for x in d["unsupported"] if x["effect"]!="harmless"]
print("KESALAHAN:" if e or u else "Tidak ada kesalahan.",*e,*u,sep="\n"); sys.exit(1 if e else 0)' || GAGAL=1
S=$(mktemp -d); trap 'rm -rf "$S"' EXIT; bloodmotion index.html --at 0 --out "$S" --eval 'console.log("Bunyi: " + window.__suara.join(", "))' 2>&1 | grep -o 'Bunyi: .*' || true
bloodmotion render . -o draf.mp4 --quality draft --quiet
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 draf.mp4)
ffmpeg -v error -y -i draf.mp4 -vf "fps=24/$DUR,scale=200:-1,tile=8x3" -frames:v 1 lembar.png; echo "lembar.png dan draf.mp4 ($DUR detik)"
exit ${GAGAL:-0}
