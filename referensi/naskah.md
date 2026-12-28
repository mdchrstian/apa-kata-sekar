# Aturan naskah

Panduan ini merangkum tiga skill dan menyesuaikannya untuk Apa Kata Sekar: **content-principles** (membuat orang terus menonton), **visual-storytelling-design** (alur dan bukti visual), dan **Humanizer** (menghapus bau tulisan AI). Panduan ini cukup untuk bekerja sendiri. Kalau naskah ditolak pengguna dan skill aslinya terpasang, buka skill yang sesuai dengan masalahnya.

Semua yang di sini adalah cara berpikir, bukan cetakan. Uji: kalau topiknya diganti dan naskahnya masih cocok, naskah itu terlalu umum.

## Urutan menulis

1. **Satu kalimat inti**, maksimal 10 kata, yang bisa dimengerti anak 10 tahun. Contoh: "Handuk bau karena tidak pernah benar-benar kering." Belum bisa? Topiknya masih terlalu lebar.
2. **Cek fakta.** Fakta yang belum punya sumber ditandai `[CEK]` di naskah dan tidak boleh ikut ke rekaman.
3. **Tiga hook** dengan jenis berbeda. Pilih satu, sebutkan alasannya.
4. **Tulis** memakai bagian tipe videonya di bawah.
5. **Dua kali sunting** (bagian "Sunting"), lalu hitung kata dan durasi.
6. **Serahkan** dalam format tabel di bagian akhir. Tunggu persetujuan sebelum membuat suara atau animasi.

## Berlaku untuk semua tipe

**Bicara ke satu orang.** "Kamu", bukan "teman-teman" atau "kalian semua". Bayangkan anak kos yang menonton sambil rebahan.

**Tiga kata pertama membawa hook.** Tanpa salam, tanpa nama akun, tanpa "di video ini". Gambar di detik 0 sudah memperlihatkan masalahnya, besar dan bergerak. Di detik pertama, jangan menumpuk subtitle dengan tulisan lain.

| Jenis hook | Contoh |
| --- | --- |
| Kejanggalan | "Sabun mukaku habis dalam empat hari." |
| Pertanyaan yang pernah dipikirkan penonton | "Handuk baru dicuci, kok udah bau lagi, sih?" |
| Kebiasaan yang ternyata keliru | "Kamu nyimpen spons di situ?" |
| Akibat dulu, sebab belakangan | "Aku diusir dari grup kos gara-gara jemuran." |
| Omongan tokoh yang aneh | Bapak: "Motor Bapak sekarang glowing." |

Jangan memakai jenis yang sama di dua video beruntun.

**Buat penasaran, lalu bayar.** Tunjukkan akibat sebelum menjelaskan sebab. Nilai pertama yang nyata sampai di detik 5-10. Di sekitar 60-70% video, buka satu pertanyaan atau belokan baru supaya bagian akhir tetap ditunggu. Jangan membocorkan jawabannya lewat teks layar.

**Spesifik.** Angka, nama, tempat, jam, dan benda. "Handuk di balik pintu kamar mandi", bukan "handuk yang disimpan sembarangan".

**Satu kalimat satu napas.** Rata-rata di bawah 9 kata, tapi panjangnya bervariasi. Baca keras-keras; yang membuat lidah tersandung ditulis ulang.

**Yang menarik tapi tidak perlu, dibuang.** Tiap kalimat harus menambah informasi, tawa, atau perasaan.

**Jawab bantahan penonton** sebelum ia sempat mengetiknya di komentar. Contoh: "Udah pakai pewangi? Baunya cuma ketutup."

**Gambar membuktikan, suara menjelaskan.** Kalau gambarnya sudah memperlihatkan, kalimatnya tidak perlu mengulang. Satu perubahan per shot, dan tunjuk bagian yang penting (`lingkari`, `panah`, dorongan kamera).

**Perbandingan harus jujur.** Sebelum dan sesudah memakai sudut dan ukuran yang sama. Angka diberi pembanding ("dua kali lebih lama dari...") dan sumbernya disimpan di catatan naskah. Kalau ada batasnya, sebutkan.

**Tutup dengan membayar kalimat pertama.** Kembali ke hook dengan arti baru. Maksimal satu ajakan, dan boleh tidak ada.

**Durasi.** Hitung 2,4 kata per detik. 20 detik sekitar 48 kata, 30 detik sekitar 72, 45 detik sekitar 108.

## Subtitle

Semua yang diucapkan, dialog maupun narasi, tampil di layar. Banyak orang menonton tanpa suara, dan bisikan sulit ditangkap di speaker HP.

- Teksnya sama dengan yang diucapkan. Tag suara (`[whispers]`) tidak ikut. Angka boleh ditulis pendek ("47 ribu").
- Satu potongan satu frasa, maksimal 6 kata dan dua baris. Kalimat panjang dipecah di jeda alaminya.
- Potongan muncul saat kata pertamanya terdengar dan hilang saat potongan berikutnya muncul, atau sesaat setelah kata terakhir. Tidak pernah ada dua sekaligus.
- `<b>` paling banyak satu per potongan, untuk kata yang membawa lelucon atau informasi. Tidak setiap potongan perlu. Tanda baca di belakangnya ikut di dalam `<b>` (`<b>47 ribu.</b>`), dan kata ulang yang patah di tanda hubung diberi `<br>` sebelumnya.
- Tulis dengan `F.cap(teks, mulai, lama, { suara: false })` memakai waktu film, supaya tidak ada bunyi pop di tiap potongan. Waktu kata bisa diambil dari hasil ElevenLabs (`words`).
- Jangan menambah teks kata kunci terpisah di atas subtitle. Kartu `chat` atau `notif` yang isinya diucapkan tetap diberi subtitle.

## Suara tiap tokoh

Tutup nama tokohnya; dari kalimatnya saja harus ketahuan siapa yang bicara.

| Tokoh | Cara bicara | Tidak pernah |
| --- | --- | --- |
| Sekar | Penasaran, jujur soal kebodohannya sendiri, sering mengomentari diri | Menggurui |
| Nala | Cepat, semangat, hafal nama bahan, suka memotong | Ragu |
| Hana | Kalimat pendek, menanyakan hal yang tidak terpikir orang lain | Menghakimi |
| Raka | Datar, seperlunya, salah paham dengan percaya diri | Antusias |
| Ibu | Khawatir yang keluar sebagai omelan, selalu soal makan | Bilang "Ibu kangen" di awal |
| Bapak | Celetukan santai, pembanding zaman dulu | Merasa bersalah |
| Mang Dadang | Manggil "Neng", tahu kabar semua orang | Langsung ke inti |
| Tetes | Pemandu kecil yang bangga, menyuruh "lihat sini" | Memakai istilah tanpa contoh |
| Kuman | Penjahat yang merasa jadi tuan rumah | Menakutkan sungguhan |

## Explainer

Tujuan: penonton bisa menjelaskan ulang sebabnya ke temannya. Durasi 25-45 detik.

- **Detik 0-3:** gejala yang pernah dialami penonton.
- **Sampai detik 10:** sudah masuk ke dalam benda atau kulit, dan penonton melihat pelakunya.
- **Tengah:** satu sebab saja. Kalau sebabnya tiga, jadikan tiga video.
- **Sesudahnya:** satu hal yang bisa dilakukan malam ini, dengan barang yang sudah ada.
- **Akhir:** kalimat ingatan yang menyambung ke gejala tadi.

Bentuk lain yang boleh: mitos dibongkar dengan percobaan, dua cara dibandingkan, atau Kuman yang bercerita dari sisinya. Perumpamaan dipakai kalau (1) penonton kenal bendanya, (2) cara kerjanya memang mirip, (3) bisa digambar, (4) tidak menyesatkan di bagian penting, dan (5) lebih pendek dari penjelasan aslinya.

Topik kulit dan kesehatan: jelaskan cara kerja umum, jangan mendiagnosis. Keluhan yang menetap atau parah diarahkan ke dokter.

Di ketiga contoh di bawah, kolom "Teks layar" hanya menandai kata yang dikuningkan. Di video, seluruh kalimatnya tetap tampil sebagai subtitle.

**Contoh, 27 detik, 61 kata:**

| Detik | Kalimat | Gambar | Teks layar | Suara |
| --- | --- | --- | --- | --- |
| 0-3,3 | Sekar: Handuk baru dicuci, kok udah bau lagi, sih? | `mandi`, Sekar `jijik`, handuk di tangan, dekat | Kok udah **bau?** | `error` 1,5 |
| 3,3-7,1 | Tetes: Ikut aku masuk ke seratnya. Ada yang lagi pesta. | Masuk ke `kuman`, transisi `iris` | | `bubbles` |
| 7,1-10,4 | Kuman: Selama handuknya lembap, kita makan enak tiap malam! | Tiga kuman, lompat bergantian | Selama **lembap** | `multipop` |
| 10,4-15,8 | Tetes: Mereka makan sisa kulit dan keringat kamu. Nah, baunya datang dari situ. | `kaca` ke serat kain | Dari **sini** | |
| 15,8-20,8 | Sekar: Pantesan. Handukku kan digantung dobel di balik pintu, nggak pernah kena angin. | `mandi`, Sekar `malu`, `garuk` | | |
| 20,8-23,7 | Tetes: Bentangin selapis, sampai kering beneran. | `rooftop` pagi, jemuran | Selapis, **kering** | `success` |
| 23,7-27 | Sekar: Yang pesta sekarang aku. Tamu lama nggak diundang. | Sekar `bangga`, peluk handuk | | `shine` |

Yang bekerja: gejala dulu, pelakunya kelihatan sebelum detik 8, kebiasaan yang salah diakui Sekar sendiri, dan "pesta" di akhir membayar "pesta" di awal.

## Cerita

Tujuan: penonton merasa sesuatu, lalu menandai temannya. Durasi 20-45 detik. Tidak harus ada pelajaran.

- **Kalimat pertama** adalah kejadian janggal, bukan perkenalan.
- **Konteks** paling banyak satu kalimat, diselipkan di dalam percakapan.
- **Tiap adegan mengubah keadaan.** Sambungannya "tapi" atau "gara-gara itu", bukan "lalu".
- **Belokan** datang di sekitar 60-75% dan petunjuknya sudah kelihatan sebelumnya, di gambar atau kalimat.
- **Akhir:** reaksi, bukan kesimpulan. Percayai penonton untuk paham.

Tulis suasana tiap adegan di kolom suara (tegang, hangat, lucu, sunyi), karena itu yang menentukan bunyinya. Cerita seram yang berakhir hangat butuh dua suasana bunyi yang jelas berbeda.

Perasaan boleh campur: lucu tapi agak sedih, kesal tapi sayang. Tulis lewat percakapan; narasi hanya untuk melompati waktu. Cerita yang dibuat-buat jangan diaku sebagai kejadian nyata pengguna.

**Contoh, 20 detik, 44 kata:**

| Detik | Kalimat | Gambar | Teks layar | Suara |
| --- | --- | --- | --- | --- |
| 0-4,2 | Sekar: Sabun mukaku habis dalam empat hari. Padahal aku tinggal sendiri. | `mandi`, botol kosong dekat, Sekar `bingung` | **Empat** hari | `plop` saat botol dikocok |
| 4,2-7,1 | Nala: Kamu cuci muka berapa kali sehari, sih? | `kos`, berdua, Nala `bingung` | | |
| 7,1-10,4 | Sekar: Dua kali. Botolnya aja masih ada stiker harganya. | Sekar mengangkat botol | | |
| 10,4-13,3 | Hana: Minggu kemarin siapa yang mampir ke kos? | Hana tenang, dorong pelan ke Sekar | | sunyi |
| 13,3-14,8 | Sekar: ...Bapak. | Ekstrem ke Sekar `kaget` | | `bloop` |
| 14,8-17,7 | Bapak: Wangi, Kar. Motor Bapak sekarang mulus banget. | `gang` pagi, Bapak `bangga`, pegang lap | | `shine` |
| 17,7-20 | Sekar: Itu sabun jerawat, Pak. | Sekar `datar`, Bapak pelan-pelan menaruh lap | | sunyi |

Yang bekerja: petunjuknya ("tinggal sendiri", "siapa yang mampir") jujur, diam satu ketuk sebelum "Bapak", dan tidak ada kalimat penutup yang menjelaskan leluconnya.

## Affiliate

Tujuan: penonton yang punya masalah itu merasa barangnya masuk akal. Durasi 20-35 detik. Hanya dibuat setelah akun memenuhi syarat keranjang; sebelum itu buat explainer dan cerita saja.

- **Buka dengan masalahnya**, bukan produknya. Masalahnya tetap menarik walau tidak ada yang dijual.
- **Usaha gagal** yang memang biasa dilakukan orang.
- **Produk masuk di sekitar 50-55%**, setelah penonton dapat sesuatu. Dalam satu kalimat: apa barangnya dan bagian mana yang menyelesaikan masalah tadi.
- **Cara pakai** diperlihatkan, bukan disebut sifatnya. "Tinggal dijepit di pintu" mengalahkan "praktis dan multifungsi".
- **Sebut satu batasnya** kalau ada (ukuran, tidak cocok untuk apa). Ini yang membuat sisanya dipercaya.
- **Ajakan** satu kali, singkat, menyambung ke masalah.

**Batas yang tidak boleh dilanggar:**

- Klaim hanya yang tertulis di label atau halaman produk. Pakai "membantu mengurangi", bukan "menyembuhkan", "pasti", "permanen", "100%", atau "termurah".
- Tidak menjanjikan sembuh, turun berat badan, atau kulit memutih. Tidak menjelekkan merek lain.
- Harga, diskon, rating, dan jumlah terjual diambil dari halaman produk pada hari pembuatan. Belum ada datanya? Tulis `[HARGA]` dan minta ke pengguna.
- Jangan mengaku sudah memakai kalau pengguna belum memakainya.
- Produk di video sama persis dengan yang di tautan, dan memakai foto asli.
- Obat bebas dan obat bebas terbatas perlu kalimat "Baca aturan pakai. Jika sakit berlanjut, hubungi dokter." Hindari obat tidur, suplemen, dan pelangsing.
- Ikuti aturan TikTok yang berlaku tentang penandaan konten promosi dan konten AI.

**Contoh, 25 detik, 53 kata (gantungan handuk pintu, data produk masih kosong):**

| Detik | Kalimat | Gambar | Teks layar | Suara |
| --- | --- | --- | --- | --- |
| 0-3,3 | Sekar: Handukku lebih sering jatuh daripada dipakai. Serius, lihat. | `mandi`, handuk jatuh dari paku | **Jatuh** lagi | `plop` |
| 3,3-7,5 | Raka: Taruh di kursi aja. Sekar: Kursinya sekarang ikut lembap, Raka. | `kos`, Raka santai, kursi basah | | `error` |
| 7,5-12,5 | Sekar: Masalahnya, kamar kosku nggak boleh dipaku. Jemuran juga nggak muat. | Sekar menunjuk tembok | Nggak boleh **dipaku** | |
| 12,5-17,5 | Sekar: Terus nemu gantungan ini. Dijepit di atas pintu, handuknya kebuka lebar. | `fotoproduk`, foto asli | Tanpa **paku** | `success` |
| 17,5-21,7 | Sekar: Cek tebal pintumu dulu. Maksimal [TEBAL DARI LISTING]. | `label` ke bagian jepitan | Ukur **dulu** | |
| 21,7-25 | Raka: Kursiku gimana? Sekar: Jemur. Gantungannya ada di keranjang. | Raka angkat kursi, `keranjang` | | `shine` |

Yang bekerja: larangan memaku adalah masalah nyata anak kos, produk baru muncul di tengah, batasnya disebut, dan ajakannya satu kalimat.

## Sunting

**Putaran 1, isi.** Coret kalimat yang kalau dihapus tidak ada yang hilang. Pastikan kalimat kedua terasa perlu didengar setelah kalimat pertama. Cari titik paling membosankan, lalu potong atau pindahkan.

**Putaran 2, bau AI.** Tanya: "Bagian mana yang jelas ditulis mesin?" lalu perbaiki. Tanda yang paling sering muncul:

| Bau AI | Ganti dengan |
| --- | --- |
| "Tahukah kamu", "Yuk simak", "Mari kita bahas", "Di era sekarang" | Langsung isinya |
| "Bukan cuma X, tapi juga Y" | Sebut Y |
| Selalu tiga hal berderet | Satu atau dua yang benar-benar penting |
| "Para ahli bilang", "banyak penelitian" | Nama sumbernya, atau buang |
| "Solusi", "ampuh", "wajib punya", "game changer" | Apa yang terjadi di gambar |
| "Jujur ya...", "Percaya nggak percaya" | Langsung ucapannya |
| Kalimat mutiara di akhir | Reaksi tokoh atau hook yang kembali |
| "Nah, jadi", "Ternyata" di tiap adegan | Paling banyak sekali per video |
| Potongan. Pendek. Semua. | Campur panjang dan pendek |
| Tanda pisah panjang (—) | Titik atau koma |
| Kata baku yang tidak diucapkan: "tidak", "sudah", "hanya" | "nggak", "udah", "cuma" |

Partikel "sih", "kok", "tuh", "lah" dipakai seperti orang bicara, tidak di setiap kalimat. Pertahankan detail yang aneh tapi nyata; itu yang membuat naskah terasa ditulis orang.

## Format yang diserahkan

```
Judul kerja | tipe | target durasi | jumlah kata
Inti: ... (maksimal 10 kata)
Hook: 1) ... 2) ... 3) ... → pilih nomor ..., karena ...

| Detik | Tokoh: kalimat | Gambar (latar, palet, tokoh, emosi, pose, benda, kamera) | Kata kuning | Suara |

Sumber fakta: ...
Masih [CEK] / data yang kurang: ...
```

Hitung kata dari kalimat yang diucapkan saja, tanpa nama tokoh dan tag. Nama latar, emosi, pose, benda, efek, dan suara harus ada di `katalog.md`.
