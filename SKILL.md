---
name: apa-kata-sekar
description: Membuat video vertikal animasi 2D akun TikTok "Apa Kata Sekar" (explainer, cerita, dan affiliate barang sehari-hari) dengan kit siap pakai berisi Sekar dan tokoh pendamping, emosi, pose, gerak, kondisi kulit, latar tempat, benda, dan efek, dirender dengan BloodMotion. Pakai saat pengguna minta video, animasi, adegan, naskah yang dianimasikan, karakter, latar, atau aset untuk Apa Kata Sekar, atau menyebut Sekar, meskipun tidak menyebut nama skill ini.
---

# Apa Kata Sekar

Satu video = satu folder berisi `index.html` dan salinan kit. Semua gambar sudah ada di kit; tugasmu menyusun adegan, bukan menggambar. Folder tempat `SKILL.md` ini berada disebut `$SKILL` di bawah; variabel itu tidak ada di terminal, jadi ganti dengan path lengkapnya.

## Baca sebelum mulai

- `referensi/katalog.md`: semua nama yang bisa dipakai (tokoh, emosi, pose, kondisi, latar, benda, efek). Jangan menebak nama; nama yang salah menghentikan film dengan pesan jelas.
- `referensi/gerak.md`: semua perintah adegan, kamera, dan tokoh, dengan contoh.
- `referensi/naskah.md`: aturan menulis naskah untuk tiap tipe video. Wajib dibaca sebelum menulis atau menyunting naskah.
- `referensi/suara.md`: suara ElevenLabs tiap tokoh, cara membuat dan memasang rekaman, dan aturan efek suara.
- `referensi/aturan-gaya.md`: hanya wajib kalau terpaksa membuat aset baru.
- `contoh/explainer`, `contoh/cerita`, `contoh/affiliate`: satu film jadi per tipe. Baca `index.html`-nya sebagai pola sebelum menulis film pertama; `lembar.png` memperlihatkan hasilnya. Contoh-contoh ini dibuat sebelum aturan subtitle penuh: tiru susunan adegannya, jangan teks layarnya.
- Lembar gambar di `referensi/lembar/`: buka yang relevan untuk melihat bentuk aset sebelum memilih.

## Alur kerja

1. **Tentukan tipe** (tabel di bawah) dan tanyakan hanya yang tidak bisa ditebak: topik, produk, atau rekaman suara.
2. **Naskah dan daftar adegan.** Ikuti `referensi/naskah.md`: satu kalimat inti, tiga hook, lalu tabel detik, kalimat, gambar, kata kuning, dan suara. Tunjukkan ke pengguna dan tunggu persetujuannya sebelum menganimasikan, kecuali ia minta langsung jadi.
3. **Suara** (kalau videonya memakai pengisi suara). Ikuti `referensi/suara.md`. ElevenLabs memakai kredit berbayar: sebut perkiraan biayanya dan tunggu persetujuan. Rekaman dibuat sebelum animasi karena rekaman yang menentukan waktunya.
4. **Buat folder:** `bash $SKILL/tools/baru.sh <folder>`, lalu isi `index.html`. Sesuaikan `data-duration` di `#root`.
5. **Lihat:** `bash $SKILL/tools/lihat.sh <folder>`. Buka `lembar.png`. Untuk momen penting buka ukuran penuh: `lihat.sh <folder> 2.4,7.1`. Baca juga daftar bunyi yang dicetak. Perbaiki, ulangi.
6. **Render:** `bash $SKILL/tools/render.sh <folder>` menghasilkan `film.mp4`. Beri tahu pengguna lokasi, durasi, dan hal yang belum beres.

## Tiga tipe video

| Tipe | Susunan | Aset andalan |
| --- | --- | --- |
| **Explainer** | Masalah yang dirasakan Sekar (0-3 dtk) → masuk ke dalam (kulit, kain, spons) → penyebab → cara yang benar → satu kalimat ingatan | Latar `pori`, `kulit`, `kuman`, `mimpi`, `panggung`; tokoh `tetes`, `kuman`; efek kategori explainer; kondisi kulit |
| **Cerita** | Kalimat atau kejadian janggal → konteks singkat → keadaan memburuk → belokan → reaksi Sekar | Latar tempat sehari-hari; dua tokoh; percakapan; ganti palet saat suasana berubah |
| **Affiliate** | Masalah nyata sehari-hari → usaha yang gagal → produk masuk → cara pakai → ajakan | Efek kategori produk; latar `meja`, `panggung`, atau tempat produk dipakai |

Aturan khusus affiliate: produk memakai **foto asli** dari pengguna lewat efek `fotoproduk` (`src`), jangan digambar ulang. Harga, klaim, dan ulasan hanya dari data yang diberikan pengguna; jangan mengarang. Benda skincare di kit hanya untuk contoh umum tanpa merek.

## Supaya enak ditonton

- Kalimat pertama terdengar dan gerakan pertama terjadi di 0,5 detik pertama. Jangan membuka dengan salam atau judul.
- Ganti shot tiap 2-3 detik: potong kamera (`potong`), ganti adegan, atau dorong ke wajah saat emosi berubah.
- Satu kejadian per shot. Emosi berubah dulu, baru mulut bicara, lalu tangan bergerak (selisih 0,1-0,2 detik).
- Setiap emosi besar (kaget, marah, tawa) ditemani dorongan kamera atau `guncang` kecil. Pakai jarang supaya tetap terasa.
- Tokoh memandang lawan bicaranya (`hadap`, `lihat`) dan bereaksi saat orang lain bicara.
- **Semua dialog dan narasi tampil sebagai subtitle**, bukan cuma momen penting. Potong per frasa (maksimal 6 kata, paling banyak satu `<b>kata kunci</b>` per potongan) dan samakan waktunya dengan rekaman. Aturan lengkapnya di `referensi/naskah.md` bagian "Subtitle". Teks ada di tinggi y 1236, jadi jangan menaruh benda penting di situ.
- Kartu besar (`chat`, `fotoproduk`, `keranjang`, dan sejenisnya) jangan menutupi wajah: geser kartunya (`x`, `y`, `s`) atau kecilkan tokohnya. Kartu berisi beberapa baris butuh sekitar 2,5 detik.
- Wajah, rambut, dan bunga tidak terpotong tepi atau tertutup benda lapis dekat; lihat kolom "ruang tokoh" di katalog.
- Jangan membuka semua video di tempat yang sama, dan ubah palet mengikuti suasana.

## Yang dikunci

Rambut, bunga, baju, dan warna Sekar; garis plum; tiga palet; Poppins. Jangan mengubah berkas di `kit/` untuk kebutuhan satu video.

Kalau ada aset yang benar-benar tidak ada: cek dulu apakah benda lain, opsi warna, atau `svg` kecil di adegan sudah cukup. Kalau tetap perlu, ikuti `referensi/aturan-gaya.md`, tambahkan ke berkas kit yang sesuai di `$SKILL/kit/`, cek dengan `tools/lembar.sh`, perbarui katalog dan lembar dengan `node $SKILL/tools/katalog.js` lalu `bash $SKILL/tools/lembar-semua.sh`, dan beri tahu pengguna.

## Suara

Efek suara sudah berbunyi sendiri untuk pindah adegan, kata kunci, dan sebagian besar efek. Tambahkan `a.suara(nama, detik)` hanya untuk kejadian penting yang belum berbunyi, sekitar satu bunyi tiap 2-3 detik. Bunyinya harus cocok dengan suasana cerita: adegan seram atau tegang memakai `F.mencekam(t0, t1)`, bukan pop dan whoosh ceria. Kalau bunyi yang dibutuhkan tidak ada di kit, buat di ElevenLabs. Daftarnya di katalog, aturan dan caranya di `referensi/suara.md`.

Rekaman suara dipasang sebagai `<audio>` di dalam `#root` (contohnya ada di template). Ambil waktu tiap kalimat dari rekaman itu untuk `bicara([[mulai, selesai], ...])`, `cap`, dan pergantian adegan. Tanpa rekaman, perkirakan 2,4 kata per detik.

## Pasang (sekali saja)

Butuh `ffmpeg`, `python3`, dan BloodMotion (macOS Apple silicon, Linux, atau Windows lewat WSL2). Kalau salah satunya tidak ada, minta izin pengguna lalu pasang yang kurang: `ffmpeg` dan `python3` lewat Homebrew atau apt, BloodMotion dengan:

```bash
curl -fsSL https://github.com/bikinmotion/bloodmotion/releases/latest/download/install.sh | sh
```

Pemasangan skill dari awal dan pembaruannya memakai `install.sh`, lihat `README.md`. Menambah atau mengubah kit juga butuh `node`.
