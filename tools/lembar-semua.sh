#!/bin/bash
# Menggambar ulang semua lembar di referensi/lembar/ (sekitar 1 menit). Jalankan setelah kit berubah.
set -euo pipefail
cd "$(dirname "$0")/.."; mkdir -p referensi/lembar; export T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
{ for k in semua emosi pose kondisi; do echo "$([ $k = semua ] && echo tokoh || echo $k)|tokoh|$k|"; done
  for p in pagi sore malam; do echo "latar-$p|latar|semua|$p"; done
  for k in $(node tools/katalog.js --kategori benda); do echo "benda-$k|benda|$k|"; done
  for k in $(node tools/katalog.js --kategori efek); do echo "efek-$k|efek|$k|$([ $k = transisi ] && echo 0.8 || echo 1.6)"; done
} | tr '\n' '\0' | xargs -0 -P 3 -I{} bash -c 'IFS="|" read -r n j i x <<< "$1"; bash tools/lembar.sh "$T/$n.png" "$j" "$i" "$x" >/dev/null && ffmpeg -v error -y -i "$T/$n.png" -q:v 3 "referensi/lembar/$n.jpg" && echo "$n.jpg"' _ {}
