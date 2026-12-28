#!/bin/bash
# render.sh FOLDER [HASIL.mp4] : render akhir 1080x1920 30 fps; kalau ada rekaman suara, kerasnya disamakan ke -14 LUFS
set -euo pipefail
export PATH="$HOME/.local/bin:$PATH"; cd "$1"; H="${2:-film.mp4}"; bloodmotion render . -o "$H" --quality high --quiet
if python3 -c "import re;exit('<audio' not in re.sub(r'<!--.*?-->','',open('index.html',encoding='utf-8').read(),flags=re.S))"; then
  T="I=-14:TP=-1.5:LRA=11"; K="${H%.mp4}.keras.mp4"
  A=$(ffmpeg -hide_banner -i "$H" -vn -af "loudnorm=$T:print_format=json" -f null - 2>&1 | python3 -c '
import sys,json
s=sys.stdin.read(); d=json.loads(s[s.rindex("{"):s.rindex("}")+1]); print("measured_I={input_i}:measured_TP={input_tp}:measured_LRA={input_lra}:measured_thresh={input_thresh}:offset={target_offset}".format(**d))')
  ffmpeg -v error -y -i "$H" -c:v copy -c:a aac -b:a 192k -ar 48000 -af "loudnorm=$T:$A:linear=true" -shortest "$K"; mv "$K" "$H"; echo "Suara disamakan ke -14 LUFS"
fi
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 "$H"
