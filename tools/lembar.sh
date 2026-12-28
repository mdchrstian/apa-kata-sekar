#!/bin/bash
# Lembar contoh dari kit, digambar BloodMotion pada 1650x1500. Hasilnya OUT.png (efek: OUT-1.png, OUT-2.png, ...).
#   lembar.sh OUT.png tokoh semua|emosi|pose|kondisi     tokoh dan tubuhnya
#   lembar.sh OUT.png latar mandi,kos pagi,sore,malam      latar di tiap palet, dengan Sekar di tengah
#   lembar.sh OUT.png benda sabun,hp                       benda, atau nama kategori, atau "semua"
#   lembar.sh OUT.png efek hujan,panah 0.2,0.8,1.5         efek pada detik-detik itu
#   lembar.sh OUT.png js 'KODE yang mengembalikan SVG' '-340 -430 680 1160'    gambar bebas dengan viewBox itu
set -euo pipefail
export PATH="$HOME/.local/bin:$PATH"
SINI=$(cd "$(dirname "$0")" && pwd); OUT=$1; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
cp "$SINI"/../kit/*.* "$SINI/lembar.js" "$T/"
python3 - "$T/index.html" "$2" "${3:-}" "${4:-}" <<'P'
import sys,json,os
out,*arg=sys.argv[1:]; d=os.path.dirname(out)
js=[f for f in ['gsap.min.js','core.js','karakter.js','latar.js','benda.js','efek.js','gerak.js'] if os.path.exists(d+'/'+f)]
open(out,'w').write('''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Poppins;src:url(Poppins-ExtraBold.ttf);font-weight:800}
html,body{margin:0;background:#f3dcc0}#root{position:relative;width:1650px;height:1500px;overflow:hidden}.clip,.clip>svg{position:absolute;left:0;top:0;width:1650px;height:1500px}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-width="1650" data-height="1500" data-duration="6"><div class="clip" id="A" data-start="0" data-duration="6" data-track-index="0"></div></div>
<script>window.onerror=m=>{document.getElementById("A").innerHTML="<h1 style=\\"color:red;font-size:60px\\">"+m+"</h1>"}</script>
'''+''.join(f'<script src="{f}"></script>' for f in js)+'<script>const ARG='+json.dumps(arg)+'</script><script src="lembar.js"></script></body></html>')
P
AT=0; [ "$2" = efek ] && AT=${4:-0.2,0.8,1.5}
bloodmotion snapshot "$T" --at "$AT" --json > "$T/hasil.json" 2>&1 || { cat "$T/hasil.json" >&2; exit 1; }
# gambar kosong hampir selalu berarti skrip gagal: tunjukkan errornya
F=$(find "$T/.hyperframes" -name 'frame-*.png' | sort | head -1)
if [ "$(wc -c < "$F")" -lt 25000 ]; then { bloodmotion check "$T" --json 2>/dev/null || true; } | python3 -c 'import sys,json; e=json.load(sys.stdin)["errors"]; print(*e,sep="\n",file=sys.stderr); sys.exit(bool(e))'; fi
N=$(echo "$AT" | tr ',' '\n' | wc -l | tr -d ' '); [ "$N" -gt 1 ] || N=1
i=0; find "$T/.hyperframes" -name 'frame-*.png' | sort | head -"$N" | while read -r f; do i=$((i+1)); O=$OUT; [ "$N" -gt 1 ] && O=${OUT%.png}-$i.png; cp "$f" "$O"; echo "$O"; done
