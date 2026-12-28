# Aturan gaya Apa Kata Sekar

Wajib untuk setiap karakter, latar, benda, dan adegan baru. Angkanya sama dengan yang dipakai di `kit/`. Kalau aset baru melanggar satu aturan **WAJIB** atau **JANGAN**, perbaiki dulu sebelum ditunjukkan ke pengguna.

Yang bertanda (P) adalah keputusan pemilik akun dan hanya boleh diubah olehnya. Sisanya ditarik dari gambar yang ada dan boleh disesuaikan kalau ia setuju.

## 1. Garis

- WAJIB: semua bentuk utama punya garis tepi, ujung dan sudut membulat (`round`).
- WAJIB: warna garis karakter selalu plum `#3a1a35` (`LN`), di palet mana pun.
- WAJIB: warna garis latar dan benda latar dari palet (`p.ln`), lewat `ink(p, tebal)`.
- JANGAN: hitam murni, garis abu-abu, garis tipis seperti sketsa, atau bentuk utama tanpa garis.

| Bagian | Tebal |
| --- | --- |
| Bentuk utama karakter (kepala, badan, rambut, tangan) | 11 |
| Mulut, bagian aksesori | 9 |
| Garis bulu mata atas | 12 |
| Motif baju, kancing, detail kecil | 6-8 |
| Benda besar di latar | 8-9 |
| Benda sedang di latar | 6-7 |
| Detail kecil di latar | 4-5 |

Tebal dihitung pada kanvas 1080x1920, skala 1. Aset yang diperkecil harus menyesuaikan tebalnya supaya tetap terbaca.

## 2. Bentuk

- WAJIB: gembul, bulat, sederhana. Siluetnya harus bisa dikenali tanpa detail.
- WAJIB: kepala memakai `HEAD` (sekitar 370 x 336), bukan lingkaran. Pipi lebih lebar dari dahi.
- WAJIB: tubuh pendek. Kepala dan rambut sekitar sepertiga tinggi karakter atau lebih. Telapak kaki di y=690.
- WAJIB: leher dan kerah terlihat, kecuali tertutup hijab atau syal. (P)
- WAJIB: lengan dan kaki berisi dan berwarna kulit/baju. JANGAN lengan garis hitam seperti akun referensi.
- WAJIB: rambut belakang dan tudung digambar di belakang badan. (P)
- WAJIB: bentuk tangan hanya empat: kepal, buka, tunjuk, jempol (sudah menempel di tiap pose lengan). JANGAN jari terpisah satu per satu.

## 3. Wajah

- WAJIB: memakai fungsi `face()`. Mata oval putih, iris besar, dua titik kilau, bulu mata atas tebal, pipi merona dengan dua garis kecil, hidung satu garis kecil.
- WAJIB: tiap karakter punya satu ciri wajah sendiri (Sekar: tahi lalat; Raka: plester; Nala: stiker bintang; Hana: kacamata; Bapak: kumis; Mang Dadang: janggut tipis).
- WAJIB: warna kulit asli. JANGAN wajah putih polos.

| Karakter | Kulit | Bayangan |
| --- | --- | --- |
| Sekar (P: tidak terlalu gelap, tidak putih) | `#ebb488` | `#cc8a6c` |
| Nala | `#f6c49c` | `#dd9480` |
| Hana | `#eeb488` | `#cc8570` |
| Raka | `#b9774f` | `#8f4f43` |
| Ibu | `#e6ab80` | `#c07f63` |
| Bapak | `#c98a60` | `#9c5f4a` |
| Mang Dadang | `#a86c48` | `#7f4839` |

Karakter baru: bayangan kulit lebih gelap dan sedikit lebih merah, bukan abu-abu.

## 4. Sekar dikunci (P)

Rambut hitam `#2b2432` dicepol, kuncir kuning `#ffd447`, poni sisi kanan gambar diselipkan ke belakang kuping, bunga kamboja di kuping itu (bukan di kuncir), baju ungu `#a274e6` dengan satu kamboja besar, celana ungu sama, sepatu putih, tanpa kaos kaki.

Baju lain hanya kalau cerita memerlukannya dan pengguna setuju. Rambut, kuncir, dan bunga tetap.

## 5. Warna

- WAJIB: latar mengambil warna dari `PAL`. JANGAN menulis kode warna langsung di latar. Pengecualian: dunia kecil (`pori`, `kulit`, `kuman`), yang punya warna sendiri.
- WAJIB: setiap latar baru diuji di tiga palet.
- WAJIB: benda mengambil warna dari `W` di `core.js` dan tetap sama di semua palet, seperti tokoh.
- WAJIB: warna karakter sama di semua palet. Suasana datang dari latar dan lapisan `grade`.
- Ketiga palet dipakai sesuai suasana cerita, tidak dikunci ke satu. (P)

| Palet | Cocok untuk |
| --- | --- |
| `pagi` | Rutinitas, tips, explainer yang ringan |
| `sore` | Cerita hangat, kangen, plot twist |
| `malam` | Overthinking, misteri, tegang |

- WAJIB: tokoh utama paling menonjol. Warna latar di belakang kepala harus berbeda terang atau rona dari rambut dan kulitnya.
- JANGAN: menjadikan ungu Sekar warna besar tepat di belakang badannya.

## 6. Cahaya dan bayangan

- WAJIB: warna datar, satu bentuk bayangan, satu kilau. Tidak lebih.
- WAJIB: pada karakter, bayangan di sisi kiri gambar dan garis cahaya di sisi kanan.
- WAJIB: benda mengilap punya satu garis kilau putih transparan di sisi kiri, seperti botol di `benda.js`.
- WAJIB: karakter yang berdiri punya bayangan elips di lantai.
- Gradasi hanya untuk langit, dinding besar, lantai, cairan, dan cahaya lampu.
- JANGAN: `filter`, blur, `mix-blend-mode`, tekstur foto, efek 3D, atau bayangan jatuh yang kabur. Pakai transparansi biasa.

## 7. Latar

- WAJIB: 1080x1920, tiga lapis `[jauh, tengah, dekat]`, digambar melebar sekitar 80 unit di luar tiap sisi supaya tepinya tidak terlihat saat kamera bergerak.
- WAJIB: garis lantai di antara y=1430 dan 1480; telapak tokoh di y=1550.
- WAJIB: ruang tengah (sekitar x 300-780) cukup kosong untuk karakter.
- WAJIB: ada 1-2 benda di lapis dekat, di pojok bawah, dan tidak menutupi karakter.
- WAJIB: minimal satu benda yang langsung menjelaskan tempatnya, dan satu yang bisa bergerak (kelas `sway`).
- Tulisan di latar pendek, bahasa Indonesia, Poppins 800. JANGAN memakai merek asli.

## 8. Benda dan produk

- WAJIB: benda dikenali dalam satu detik tanpa label.
- WAJIB: benda yang dipakai karakter digambar sebagai fungsi sendiri, supaya bisa dipegang dan dianimasikan.
- WAJIB: produk affiliate memakai foto asli. JANGAN menggambar ulang produk yang dijual.
- Kuman, minyak, dan sel boleh punya wajah lucu. JANGAN dibuat menjijikkan.

## 9. Teks di layar

- Semua dialog dan narasi tampil sebagai subtitle (aturannya di `naskah.md` bagian "Subtitle").
- Poppins 800, 74px, putih dengan garis plum, satu kata kunci di kotak kuning `#ffd447` dengan tulisan plum.
- Maksimal dua baris, mulai di y=1236, lebar 900. Lebih bawah dari itu tertutup tombol TikTok.
- JANGAN lebih dari satu kotak kuning per teks.

## 10. Gerak

- WAJIB: 30fps, dan tidak ada frame yang diam. Karakter bernapas, berkedip, dan kepalanya bergoyang sedikit; rambut dan kuping menyusul sekitar 0,2 detik kemudian.
- WAJIB: kamera selalu bergerak pelan. Kedalaman lapisan: jauh .82, tengah .92, karakter 1, dekat 1.25.
- WAJIB: ganti shot kira-kira setiap 2-3 detik.
- WAJIB: kepala, rambut, dan bunga tidak terpotong tepi layar, kecuali saat transisi masuk ke kulit.
- Kilat, garis cepat, dan zoom mendadak hanya untuk momen kejutan.
- Setiap video tidak boleh selalu dibuka di tempat yang sama.

## 11. Beda dari cerita.syalala (P: terinspirasi, bukan meniru)

JANGAN: rambut pink berpita, wajah putih polos, badan kotak sempit dengan lengan garis hitam, angka hitung mundur di atas kepala, benang emas, atau meniru alur ceritanya.

## Cek sebelum menunjukkan aset

1. Tokoh baru: jejerkan dengan yang lama lewat `tools/lembar.sh OUT.png js ...`. Tebal garis, ukuran kepala, dan matanya harus terlihat satu keluarga.
2. Latar baru: `tools/lembar.sh OUT.png latar <kunci>` di `pagi`, `sore`, dan `malam`, dengan Sekar di tengah.
3. Benda baru: `tools/lembar.sh OUT.png benda <kunci>`; lingkaran kulit di gambarnya adalah ukuran kepalan tangan.
4. Lihat pada lebar sekitar 270px. Kalau tidak langsung jelas, sederhanakan.
5. Cek sambungan: leher, bahu saat tangan diangkat, rambut dengan aksesori, dan bagian belakang yang tidak menembus ke depan.
