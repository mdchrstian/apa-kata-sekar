# Apa Kata Sekar

Skill untuk Claude Code dan Google Antigravity yang membuat video vertikal animasi 2D (1080x1920) bersama Sekar dan teman-temannya. Kamu memberi topik, agen AI menulis naskah, menyusun adegan dari kit, lalu merender MP4.

![Tokoh](referensi/lembar/tokoh.jpg)

Isi kit: 9 tokoh, 28 emosi, 24 pose lengan, latar dengan tiga palet, benda, efek, dan efek suara. Daftar lengkapnya di [katalog](referensi/katalog.md).

## Pasang

Jalankan perintah untuk aplikasimu di terminal (macOS Apple silicon, Linux, atau WSL2). Pakai dua-duanya? Jalankan keduanya.

**Claude Code**

```bash
git clone --depth 1 https://github.com/mdchrstian/apa-kata-sekar.git ~/.claude/skills/apa-kata-sekar && bash ~/.claude/skills/apa-kata-sekar/install.sh
```

**Google Antigravity** (aplikasi, IDE, dan CLI)

```bash
git clone --depth 1 https://github.com/mdchrstian/apa-kata-sekar.git ~/.gemini/config/skills/apa-kata-sekar && bash ~/.gemini/config/skills/apa-kata-sekar/install.sh
```

Atau kirim ini ke agennya:

> Pasang skill dari https://github.com/mdchrstian/apa-kata-sekar beserta dependensinya. Ikuti README-nya.

Setelah selesai, buka sesi baru. **Memperbarui:** jalankan lagi `install.sh` di folder skill-nya. BloodMotion yang sudah terpasang tidak ikut diperbarui.

### Dependensi

| Kebutuhan | Untuk apa | Dipasang `install.sh`? |
| --- | --- | --- |
| [BloodMotion](https://github.com/bikinmotion/bloodmotion) | Mengubah halaman HTML menjadi video | Ya |
| `ffmpeg` | Encode video, menyamakan suara, lembar pratinjau | Ya, lewat Homebrew atau apt |
| `python3` | Dipakai skrip di `tools/` | Ya, lewat Homebrew atau apt |
| `git` | Mengunduh dan memperbarui skill | Harus sudah ada untuk perintah di atas |
| [Claude Code](https://claude.com/claude-code) atau [Antigravity](https://antigravity.google) | Menjalankan skill | Tidak, pasang sendiri |
| Akun ElevenLabs dan konektor atau [server MCP](https://antigravity.google/docs/mcp)-nya | Pengisi suara. **Opsional**, memakai kredit akunmu | Tidak, sambungkan sendiri |
| `node` | Hanya untuk mengubah isi kit | Tidak |

Di Mac tanpa Homebrew, pasang dulu dari [brew.sh](https://brew.sh). Di Linux selain Debian/Ubuntu, pasang `git python3 ffmpeg` dengan pengelola paketmu.

**Tidak didukung:** Mac Intel, macOS di bawah 15, dan Linux dengan glibc di bawah 2.39 (pakai Ubuntu 24.04, Debian 13, Fedora 40, atau yang lebih baru). Di Windows, jalankan semuanya di dalam WSL2.

## Cara pakai

Buka Claude Code atau Antigravity di folder tempat videomu akan disimpan, lalu minta dengan kalimat biasa atau ketik `/apa-kata-sekar`:

```
/apa-kata-sekar explainer 30 detik: kenapa handuk cepat bau padahal baru dicuci
```

1. **Naskah.** Agen memberi satu kalimat inti, tiga pilihan hook, dan tabel adegan. Baca dan setujui, atau minta diubah.
2. **Suara** (opsional). Agen menyebut perkiraan kredit ElevenLabs dan menunggu persetujuanmu. Bisa juga memakai rekamanmu sendiri: taruh di `suara/` dalam folder film.
3. **Pratinjau.** Agen membuat `lembar.png` (24 gambar dari seluruh film) dan `draf.mp4`. Beri koreksi di sini.
4. **Render akhir.** Hasilnya `film.mp4`, 1080x1920, 30 fps.

### Tiga tipe video

| Tipe | Durasi | Contoh permintaan |
| --- | --- | --- |
| Explainer | 25-45 detik | "Explainer kenapa spons cuci piring bau. Tetes jadi pemandu." |
| Cerita | 20-45 detik | "Cerita lucu 25 detik: Sekar ditagih utang Mang Dadang, ternyata yang ngutang Bapak." |
| Affiliate | 20-35 detik | "Affiliate gantungan handuk ini. Foto dan data produknya ada di folder `produk/`." |

## Supaya hasilnya bagus

- **Satu video, satu ide.** Kalau sebabnya tiga, jadikan tiga video.
- **Beri bahan yang spesifik.** "Handuk digantung dobel di balik pintu" menghasilkan naskah lebih baik daripada "tips handuk".
- **Sebut tipe, durasi, tokoh, dan suasana** kalau sudah punya bayangan. Sisanya biar agen yang memilih.
- **Beresi naskah sebelum animasi**, dan animasi sebelum render akhir. Mengubah kalimat setelah rekaman berarti membayar kredit suara lagi.
- **Buat suara sebelum animasi.** Rekaman menentukan waktu mulut, subtitle, dan pergantian adegan.
- **Koreksi pakai detik:** "detik 7, kartu chat menutupi wajah Nala" lebih cepat beres daripada "kurang rapi".
- **Tonton `draf.mp4` di HP dengan suara menyala.** Gambar diam tidak memperlihatkan tempo dan bunyi.
- **Satu folder per video.** Tiap folder punya salinan kit sendiri, jadi film lama tidak berubah saat skill diperbarui.

## Aturan pemakaian

- **Penampilan tokoh dikunci:** rambut, bunga, baju, dan warna Sekar, garis plum, tiga palet, dan font Poppins. Jangan mengubah `kit/` untuk kebutuhan satu video.
- **Semua ucapan diberi subtitle**, bukan hanya kata kunci.
- **Satu tokoh satu suara.** Daftarnya di [suara.md](referensi/suara.md).
- **Produk affiliate memakai foto asli.** Harga, klaim, dan ulasan hanya dari data yang kamu berikan. Jangan mengaku sudah memakai produk kalau belum.
- **Cek fakta.** Kalimat bertanda `[CEK]` tidak boleh masuk rekaman. Topik kesehatan menjelaskan cara kerja umum, bukan mendiagnosis.
- **Ikuti aturan TikTok** soal penandaan konten promosi dan konten AI.

Detailnya: [naskah](referensi/naskah.md), [gerak](referensi/gerak.md), [suara](referensi/suara.md), [aturan gaya](referensi/aturan-gaya.md).

## Contoh

Folder [contoh/](contoh) berisi satu film per tipe. Videonya tidak disimpan di repo; render sendiri (di Antigravity, ganti `~/.claude/skills` dengan `~/.gemini/config/skills`):

```bash
bash ~/.claude/skills/apa-kata-sekar/tools/render.sh ~/.claude/skills/apa-kata-sekar/contoh/explainer
```

![Contoh explainer](contoh/explainer/lembar.png)

Contoh ini dibuat sebelum aturan subtitle penuh, jadi teks layarnya masih kata kunci saja.

## Kalau ada masalah

| Gejala | Yang dilakukan |
| --- | --- |
| Skill tidak muncul | Buka sesi baru. Pastikan ada `~/.claude/skills/apa-kata-sekar/SKILL.md` (Claude Code) atau `~/.gemini/config/skills/apa-kata-sekar/SKILL.md` (Antigravity). Di Antigravity CLI yang sedang berjalan: `/skills reload` |
| `bloodmotion: command not found` | Tambahkan `export PATH="$HOME/.local/bin:$PATH"` ke `~/.zshrc` atau `~/.bashrc` |
| Render gagal | Jalankan `bloodmotion doctor`, lalu tempel hasilnya ke agen |
| `voice_id` ditolak | Pakai suara cadangan di [suara.md](referensi/suara.md) |

## Bahan pihak ketiga

- [GSAP](https://gsap.com/standard-license): lisensi standar GSAP.
- Font Poppins: [SIL Open Font License 1.1](kit/Poppins-OFL.txt).
- Efek suara: 20 dari Kenyset Free SFX Pack, 7 dibuat di ElevenLabs. Hak atas bunyi Kenyset tetap milik pembuatnya.
