#!/bin/bash
# baru.sh FOLDER : membuat folder film baru berisi template dan salinan kit (film lama tidak berubah saat kit diperbarui)
set -euo pipefail
S=$(cd "$(dirname "$0")/.." && pwd); [ ! -e "$1/index.html" ] || { echo "$1/index.html sudah ada" >&2; exit 1; }
mkdir -p "$1"; cp -R "$S/kit" "$1/kit"; cp "$S/template/index.html" "$1/"; echo "$1/index.html"
