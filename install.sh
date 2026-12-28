#!/bin/bash
# Memasang atau memperbarui skill apa-kata-sekar beserta dependensinya (macOS Apple silicon, Linux, WSL2).
set -euo pipefail
main() {
  REPO=https://github.com/mdchrstian/apa-kata-sekar.git
  TUJUAN="$HOME/.claude/skills/apa-kata-sekar"
  export PATH="$HOME/.local/bin:/opt/homebrew/bin:$PATH"
  gagal() { echo "GAGAL: $1" >&2; exit 1; }

  case "$(uname -sm)" in
    "Darwin arm64" | "Linux x86_64" | "Linux aarch64" | "Linux arm64") ;;
    "Darwin x86_64") gagal "BloodMotion tidak mendukung Mac Intel." ;;
    *) gagal "sistem ini tidak didukung. Di Windows, jalankan dari dalam WSL2 (Ubuntu 24.04)." ;;
  esac

  echo "1/3 Alat bantu: git, python3, ffmpeg"
  kurang=()
  for p in git python3 ffmpeg; do command -v "$p" >/dev/null || kurang+=("$p"); done
  if [ ${#kurang[@]} -gt 0 ]; then
    echo "Memasang: ${kurang[*]}"
    if command -v brew >/dev/null; then brew install "${kurang[@]}"
    elif command -v apt-get >/dev/null; then
      SUDO=sudo; [ "$(id -u)" != 0 ] || SUDO=
      $SUDO apt-get update && $SUDO apt-get install -y "${kurang[@]}"
    elif [ "$(uname)" = Darwin ]; then gagal "butuh Homebrew untuk memasang ${kurang[*]}. Pasang dari https://brew.sh lalu ulangi."
    else gagal "pasang dulu dengan pengelola paket sistemmu: ${kurang[*]}"; fi
  fi

  echo "2/3 BloodMotion"
  if bloodmotion --version >/dev/null 2>&1; then echo "Sudah ada: $(bloodmotion --version)"
  else curl -fsSL https://github.com/bikinmotion/bloodmotion/releases/latest/download/install.sh | sh; fi
  bloodmotion --version >/dev/null || gagal "BloodMotion tidak bisa dijalankan."

  echo "3/3 Skill"
  if [ -d "$TUJUAN/.git" ]; then git -C "$TUJUAN" pull --ff-only
  elif [ -e "$TUJUAN" ]; then gagal "$TUJUAN sudah ada dan bukan hasil installer ini. Pindahkan dulu, lalu ulangi."
  else mkdir -p "$(dirname "$TUJUAN")"; git clone --depth 1 "$REPO" "$TUJUAN"; fi

  echo "Selesai. Buka sesi Claude Code baru, lalu ketik: /apa-kata-sekar"
}
main
