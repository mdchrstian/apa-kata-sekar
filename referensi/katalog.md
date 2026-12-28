# Katalog kit

Dibuat otomatis oleh `tools/katalog.js`. Gambarnya ada di `referensi/lembar/`.

## Tokoh (9) · lembar `tokoh.jpg`

| Kunci | Nama | Peran |
| --- | --- | --- |
| `sekar` | Sekar | Tokoh utama |
| `nala` | Nala | Sahabat Sekar, paling rajin skincare |
| `hana` | Hana | Teman yang tenang, pemberi saran |
| `raka` | Raka | Teman cowok, cuek dan sering salah paham |
| `ibu` | Ibu | Ibunya Sekar: hangat, bawel, penuh tips lama |
| `bapak` | Bapak | Bapaknya Sekar: santai, sarungan, celetukan lucu |
| `dadang` | Mang Dadang | Penjual warung: ramah, tahu semua gosip |
| `tetes` | Tetes | Maskot air, pemandu explainer di dalam kulit |
| `kuman` | Kuman | Penjahat lucu untuk explainer |

`tetes` dan `kuman` adalah maskot: tidak punya pose kaki, kondisi kulit, atau tampak belakang.

## Emosi (28) · lembar `emosi.jpg`

`biasa` `senang` `tawa` `bangga` `lega` `kagum` `cinta` `malu` `iseng` `melet` `bingung` `mikir` `ide` `kaget` `panik` `takut` `sedih` `nangis` `kecewa` `marah` `kesal` `curiga` `datar` `capek` `ngantuk` `sakit` `jijik` `pusing`

## Pose · lembar `pose.jpg`

**Lengan (24)**, untuk `armL`/`armR` dan `pose(t, {L, R})`: `rest` di samping · `hip` berkacak pinggang · `belakang` di balik punggung · `hold` menggenggam di depan perut · `cheek` di pipi · `wave` melambai · `up` memegang sisi kepala · `tunjuk` menunjuk ke samping · `atas` telunjuk ke atas (tips) · `jempol` jempol · `pikir` telunjuk di dagu · `mulut` menutup mulut, makan, minum, sikat gigi · `muka` telapak menutup muka · `kepala` memegang kepala (pusing, panik) · `garuk` menggaruk kepala · `dada` telapak di dada · `silang` melintang di perut · `tawar` telapak terbuka rendah · `bahu` angkat bahu · `pegang` memegang benda setinggi dada · `pamer` mengangkat benda di samping wajah · `sorak` tangan ke atas · `layar` memegang HP di depan dada · `tarik` terentang

**Kaki (6)**, untuk `kaki`: `berdiri` berdiri · `duduk` duduk di kursi · `sila` duduk bersila di lantai · `jongkok` jongkok · `lebar` kaki terbuka · `angkat` berjinjit

## Kondisi (22) · lembar `kondisi.jpg`

`jerawat` Jerawat · `bekas` Bekas jerawat · `komedo` Komedo · `minyak` Berminyak · `kusam` Kusam · `kering` Kering dan mengelupas · `merah` Kemerahan / iritasi · `gosong` Terbakar matahari · `panda` Mata panda · `keringat` Berkeringat · `glowing` Glowing · `whitecast` Sunscreen belum rata · `krim` Titik krim · `maskerkain` Masker kain (sheet mask) · `clay` Masker lumpur · `patch` Stiker jerawat · `kotor` Kotor · `busa` Busa di wajah · `busarambut` Keramas · `basah` Basah · `ketombe` Ketombe · `bau` Bau badan

## Latar (20) · lembar `latar-pagi.jpg`, `latar-sore.jpg`, `latar-malam.jpg`

Palet: `pagi` (Embun pagi), `sore` (Sore jingga), `malam` (Malam neon).

| Kunci | Tempat | Kegunaan | Ruang tokoh (x tengah) | Dudukan (y) | Permukaan benda (y) |
| --- | --- | --- | --- | --- | --- |
| `mandi` | Kamar mandi | Rutinitas, sebelum-sesudah, tips cepat | 560-860 | - | rak y=742 (penuh) |
| `kos` | Kamar kos | Overthinking, curhat, cerita anak kos | 480-900 | kasur 1240, x 700-1000 | meja (lapis dekat) 1010, x 20-60 |
| `toko` | Toko skincare | Membandingkan produk, belanja | 300-860 | - | - |
| `rooftop` | Rooftop jemuran | Drama, plot twist, penutup | 250-820 | tembok 1200 | tembok 1200 |
| `pori` | Di dalam pori | Explainer, saat kamera masuk ke pori | tokoh kecil s .5-.74 di x 540, y 700-800 | - | - |
| `dapur` | Dapur kecil | Masak, cuci piring, alat dapur, cerita makan | 280-740 | - | meja 1000, x 330-380 dan 480-580 |
| `cuci` | Tempat cuci baju | Laundry, noda baju, sabun, handuk | 330-740 | - | bibir bak 1096, x 0-330 |
| `ruangtamu` | Ruang tamu keluarga | Cerita keluarga, kumpul, nonton, tamu datang | 430-860 | sofa 1200, x 300-660 | meja (lapis dekat) 1500, x 215-295 |
| `warung` | Warung kelontong | Beli sachet, harga murah vs mahal, ngobrol tetangga | 330-760 | bangku (lapis dekat) 1420, x 960 | meja warung 1010, x 370-770 |
| `gang` | Gang perumahan | Jalan pulang, tetangga, cerita malam | 330-860 | motor 1287, x 985 | - |
| `kampus` | Ruang kelas kampus | Tugas kelompok, presentasi, teman kuliah | 330-760 | kursi 1286, x 145 dan 1276, x 875 | meja lipat 1170, x 10-170 dan 740-900 |
| `krl` | Dalam kereta | Berangkat kerja atau kuliah, capek pulang, berdesakan | 320-860 | bangku 1140, x 100-600 | - |
| `halte` | Halte bus | Menunggu, kepanasan atau kehujanan, ketemu orang | 330-760 | bangku 1216, x 540-880 | - |
| `kafe` | Kafe kecil | Nongkrong, curhat, kerja dari kafe, kencan | 300-860 | kursi 1284, x 1000 | meja bulat 1205, x 910-940 |
| `rias` | Meja rias | Skincare, dandan, siap-siap, sebelum-sesudah | 380-740 | bangku (lapis dekat) 1414, x 930 | meja 1066, x 370-700 |
| `meja` | Permukaan meja | Memajang benda atau foto produk dari dekat | tanpa tokoh | - | alas 1500-1540, x 300-780 |
| `panggung` | Panggung studio | Explainer, pamer produk, pembuka dan penutup | 400-680 | podium 1548 | tabung 1270, x 150 dan 1180, x 938 |
| `kulit` | Lapisan kulit | Explainer: cara kerja skincare, lapisan kulit, folikel | tokoh kecil s .4-.6 | - | permukaan kulit 620; epidermis sampai 880, dermis sampai 1430 |
| `kuman` | Dunia kuman | Mikroskop: kuman di spons, kain, talenan, bantal | tokoh kecil s .4-.6 di x 330-780 | - | spons 1450 |
| `mimpi` | Ruang khayalan | Isi kepala, mimpi, angan-angan, ide | 300-780 | anak tangga ke-i: x 180+122i, y 1322-104i | - |

## Benda (107) · lembar `benda-<kategori>.jpg`

### skincare

| Kunci | Benda | Tinggi | Opsi | Bagian bergerak |
| --- | --- | --- | --- | --- |
| `facewash` | Sabun muka | 186 | warna |  |
| `toner` | Toner | 214 | warna (cairan), isi 0..1 |  |
| `serum` | Serum pipet | 218 | warna (botol) | pipet (geser ke atas untuk membuka) |
| `pelembap` | Pelembap | 122 | warna, terbuka | tutup (geser ke atas) |
| `sunscreen` | Sunscreen | 202 | warna, label |  |
| `maskerwajah` | Sheet mask | 196 | warna |  |
| `kapas` | Kapas | 178 |  |  |
| `lipbalm` | Lip balm | 182 | warna | batang (geser naik turun) |
| `micellar` | Air micellar | 204 | warna, isi 0..1 |  |
| `spotgel` | Gel jerawat | 225 | warna |  |
| `bedak` | Bedak padat | 204 | warna |  |
| `cermin` | Cermin tangan | 276 | warna |  |
| `roller` | Face roller | 262 | warna (batu) | batu (roller besar di atas) |

### mandi

| Kunci | Benda | Tinggi | Opsi | Bagian bergerak |
| --- | --- | --- | --- | --- |
| `sabun` | Sabun batang | 143 | warna |  |
| `sabuncair` | Sabun cair | 226 | warna, isi 0..1 | pompa (geser ke bawah 14 saat ditekan) |
| `sampo` | Sampo | 200 | warna |  |
| `sikatgigi` | Sikat gigi | 238 | warna, pasta |  |
| `pastagigi` | Pasta gigi | 214 | warna |  |
| `handuk` | Handuk lipat | 104 | warna |  |
| `gayung` | Gayung | 147 | warna, isi (air) |  |
| `spons` | Spons | 104 | warna, busa |  |
| `deodoran` | Deodoran | 173 | warna, tertutup | bola |
| `sisir` | Sisir | 264 | warna |  |
| `parfum` | Parfum | 176 | warna, isi 0..1 | semprot (kepala, geser ke bawah 8) |
| `obatkumur` | Obat kumur | 214 | warna, isi 0..1 |  |
| `cukur` | Pisau cukur | 228 | warna |  |

### kebersihan

| Kunci | Benda | Tinggi | Opsi | Bagian bergerak |
| --- | --- | --- | --- | --- |
| `ember` | Ember | 289 | warna, isi (air), busa | gagang (rotasi, pusat 0,84) |
| `sapu` | Sapu | 645 | warna (gagang) |  |
| `pel` | Pel | 644 | warna (gagang), kotor | kain (rotasi, pusat 0,240) |
| `kemoceng` | Kemoceng | 376 | warna | bulu (rotasi, pusat 0,-60) |
| `semprotan` | Botol semprot | 293 | warna, isi 0..1, semprot | tuas (rotasi, pusat -20,-46) |
| `sikatwc` | Sikat WC | 330 | warna |  |
| `tempatsampah` | Tempat sampah | 334 | warna, penuh, terbuka | tutup (rotasi, pusat 96,-92) |
| `kantongsampah` | Kantong sampah | 275 | warna, bau |  |
| `deterjen` | Deterjen | 221 | warna |  |
| `lap` | Lap | 180 | warna, kotor | kain (rotasi, pusat 0,0) |
| `sarungtangan` | Sarung tangan karet | 244 | warna |  |
| `tisu` | Tisu | 193 | warna | lembar (geser ke atas untuk ditarik) |
| `kapurbarus` | Kapur barus | 192 |  |  |

### kos

| Kunci | Benda | Tinggi | Opsi | Bagian bergerak |
| --- | --- | --- | --- | --- |
| `galon` | Galon | 315 | isi 0..1, terbalik |  |
| `dispenser` | Dispenser | 698 | warna, isi 0..1, tanpaGalon |  |
| `ricecooker` | Rice cooker | 274 | warna, terbuka | tutup (rotasi, pusat 96,-50), asap |
| `kipas` | Kipas angin | 434 | warna | baling (rotasi, pusat 0,-60) |
| `setrika` | Setrika | 185 | warna, uap | asap |
| `hanger` | Hanger | 181 | warna, baju (warna kaus yang digantung) | gantungan (rotasi, pusat 0,-40) |
| `colokan` | Terminal colokan | 109 | warna, penuh (semua terisi, bertumpuk) |  |
| `lampubelajar` | Lampu belajar | 325 | warna, nyala | kepala dan cahaya (rotasi bersama, pusat 40,-120) |
| `kasurlipat` | Kasur lipat | 220 | warna |  |
| `bantal` | Bantal | 196 | warna |  |
| `selimut` | Selimut | 169 | warna |  |
| `rakserbaguna` | Rak serbaguna | 603 | warna. Papan rak pada y = -262, -62, 138 (dari titik 0,0) |  |
| `keranjangcucian` | Keranjang cucian | 327 | warna, kosong |  |
| `jemuran` | Jemuran | 426 | kosong | baju1, baju2, baju3 (rotasi pelan, pusat -130,-150 / 0,-150 / 130,-150) |
| `kursi` | Kursi | 482 | warna |  |
| `bangkuplastik` | Bangku plastik | 276 | warna. Dudukan pada y = -110 |  |
| `meja` | Meja | 390 | warna. Permukaan pada y = -190 |  |
| `koper` | Koper | 377 | warna |  |

### makan

| Kunci | Benda | Tinggi | Opsi | Bagian bergerak |
| --- | --- | --- | --- | --- |
| `mie` | Mangkuk mi | 239 | warna, kosong, asap: false untuk mi dingin | asap |
| `esteh` | Es teh | 237 | warna, isi 0..1 |  |
| `kopi` | Kopi | 143 | warna, asap: false | asap |
| `gorengan` | Gorengan | 155 |  |  |
| `nasibungkus` | Nasi bungkus | 146 | terbuka |  |
| `piring` | Piring | 117 | warna, isi (nasi dan lauk), kotor |  |
| `sendok` | Sendok | 240 | garpu |  |
| `botolminum` | Botol minum | 264 | warna | tutup |
| `buah` | Buah | 169 | jenis: "apel" / "pisang" / "jeruk" (tanpa jenis: ketiganya) |  |

### harian

| Kunci | Benda | Tinggi | Opsi | Bagian bergerak |
| --- | --- | --- | --- | --- |
| `hp` | HP | 170 | warna, app: "chat" / "belanja" / "video" / "kosong", layar: SVG bebas dalam kotak x -34..34, y -108..24 (68x132) |  |
| `laptop` | Laptop | 233 | warna, layar: SVG bebas dalam kotak x -116..116, y -168..-24 (232x144) |  |
| `buku` | Buku | 181 | warna, terbuka, judul |  |
| `tas` | Tas ransel | 277 | warna |  |
| `totebag` | Tote bag | 279 | warna, isi (belanjaan) |  |
| `dompet` | Dompet | 113 | warna, isi (uang), kosong (lalat terbang) |  |
| `uang` | Uang kertas | 151 | warna, nilai (tulisan) |  |
| `koin` | Koin | 128 | tumpuk (satu tumpukan) |  |
| `payung` | Payung | 315 | warna, terbuka (tingginya jadi 713, lebar 511) |  |
| `jam` | Jam dinding | 222 | warna, pukul (jam desimal, 7.5 = setengah delapan) | jarumjam, jarummenit (rotasi, pusat 0,0) |
| `weker` | Jam weker | 194 | warna, pukul, bunyi | jarumjam, jarummenit (rotasi, pusat 0,0 di koordinat jarumnya sendiri) |
| `kunci` | Kunci | 284 | warna (gantungan) | gantungan (rotasi, pusat 0,14) |
| `kardus` | Kardus | 235 | terbuka, label |  |
| `paket` | Paket | 192 | warna |  |
| `struk` | Struk | 201 | total (tulisan), panjang (menambah panjang ke atas, mis. 120) |  |
| `kalender` | Kalender | 193 | bulan, tanggal (angka besar) |  |
| `surat` | Surat | 140 | warna, terbuka |  |
| `foto` | Foto | 202 | isi: SVG bebas dalam kotak x -56..56, y -134..-26 (112x108), tulisan |  |
| `masker` | Masker | 137 | warna |  |
| `helm` | Helm | 250 | warna | kaca (rotasi, pusat 0,-60) |
| `obat` | Obat | 195 | jenis: "botol" / "strip" |  |
| `termometer` | Termometer | 245 | suhu (tulisan), panas |  |
| `bunga` | Buket bunga | 257 | warna (kertas) |  |
| `kado` | Kado | 193 | warna, pita (warna) | tutup (geser ke atas) |
| `headset` | Headset | 173 | warna |  |

### makhluk

| Kunci | Benda | Tinggi | Opsi | Bagian bergerak |
| --- | --- | --- | --- | --- |
| `kucing` | Kucing | 308 | warna, muka: senyum / jahil / kaget / sedih | ekor (rotasi, pusat 66,110), kepala (rotasi, pusat 0,-10), mata |
| `nyamuk` | Nyamuk | 200 | muka | sayapkiri (pusat -10,-24), sayapkanan (pusat 14,-24): rotasi cepat |
| `kecoa` | Kecoa | 251 | muka | antena (rotasi, pusat 0,-70) |
| `kuman` | Kuman | 195 | jenis 0..3, warna, muka: jahil / senyum / kaget / sedih | mata |
| `minyak` | Minyak / sebum | 169 | muka: senyum / jahil / kaget / sedih | mata |
| `jamur` | Jamur | 209 | warna, muka | mata |

### sains

| Kunci | Benda | Tinggi | Opsi | Bagian bergerak |
| --- | --- | --- | --- | --- |
| `kacapembesar` | Kaca pembesar | 297 | warna, isi: SVG bebas dalam lingkaran pusat 0,-128 jari-jari 66 |  |
| `tabungreaksi` | Tabung reaksi | 216 | warna, isi 0..1 | gelembung |
| `tetes` | Tetes bahan aktif | 225 | warna, label (sampai 4 huruf besar, lebih panjang mengecil), muka |  |
| `perisai` | Perisai | 238 | warna, rusak |  |
| `matahari` | Matahari | 312 | uv (galak, tulisan UV), muka | sinar (rotasi, pusat 0,0) |
| `molekul` | Molekul | 220 | warna |  |
| `target` | Target | 273 | tanpaPanah | panah (geser dari kanan atas) |
| `timer` | Timer | 231 | warna, sisa 0..1 (irisan waktu), angka | jarum (rotasi, pusat 0,-30) |
| `lampuide` | Lampu ide | 259 | mati | sinar |
| `gembok` | Gembok | 194 | warna, terbuka | gagang (geser ke atas atau rotasi, pusat 38,-60) |

## Efek (49) · lembar `efek-<kategori>.jpg`

### cuaca

| Kunci | Efek | Opsi |
| --- | --- | --- |
| `hujan` | Hujan | deras 0..1 (.6) |
| `petir` | Petir | x (700), menyambar di awal dan lagi di 55% durasi |
| `angin` | Angin, daun melayang | warna daun (hijau) |
| `debu` | Debu cahaya lembut | warna (#fff6dc), n (24) |
| `kunangkunang` | Kunang-kunang | n (14) |
| `gelembung` | Gelembung sabun | n (13) |
| `sinar` | Berkas cahaya | x (900) asal cahaya di atas, warna (#fff3c4) |
| `kelopak` | Kelopak kamboja jatuh | n (14) |
| `uap` | Uap hangat | x,y titik asal (540,1100), s, warna (putih) |
| `asap` | Asap bergumpal | x,y titik asal (540,1100), s, warna (abu) |

### kejutan

| Kunci | Efek | Opsi |
| --- | --- | --- |
| `kilat` | Kilat putih | warna (#fff6dc), kuat (.9); selalu habis dalam .35 detik |
| `garisfokus` | Garis cepat memusat | x,y pusat (540,860), warna (#fff6dc) |
| `garislari` | Garis gerak menyamping | arah 'kiri'/'kanan' arah lari (kanan), warna (putih) |
| `pecah` | Ledakan komik | teks ("HAH?!"), x,y (540,370), s, warna (merah) |

### transisi

| Kunci | Efek | Opsi |
| --- | --- | --- |
| `sapu` | Sapuan warna berlapis | arah 'kanan'/'kiri' (kanan) |
| `iris` | Lingkaran menutup lalu membuka | x,y titik fokus (540,860), warna (plum) |
| `kamboja` | Bunga kamboja menutup layar | x,y pusat (540,900) |
| `busa` | Busa sabun naik | - |
| `halaman` | Halaman kertas dibalik | - |

### penekanan

| Kunci | Efek | Opsi |
| --- | --- | --- |
| `panah` | Panah melengkung | x,y ke x2,y2; lengkung (.28, minus = sisi lain), warna (kuning) |
| `lingkari` | Lingkaran tangan | x,y pusat (540,860), rx (230), ry (150), warna (merah) |
| `centang` | Centang | x,y (780,420), s |
| `silang` | Silang | x,y (780,420), s |
| `kilau` | Bintang kilau | x,y (540,860), r jarak (240), s, warna |
| `sorot` | Cahaya berputar (taruh di belakang benda) | x,y (540,760), r (620), warna (#fff0b8) |
| `hati` | Hati naik | x,y asal (540,700), s, n (8) |
| `konfeti` | Konfeti | x,y asal (540,900), n (46) |
| `tandatanya` | Tanda tanya | x,y (770,420), s, warna |
| `tandaseru` | Tanda seru | x,y (770,420), s, warna |

### percakapan

| Kunci | Efek | Opsi |
| --- | --- | --- |
| `balon` | Balon bicara | teks, x,y = ujung ekor di dekat mulut (540,600), s, arah 'kiri'/'kanan' letak tokoh terhadap balon, lebar (640) |
| `pikiran` | Balon pikiran | teks, atau isi = SVG berpusat di 0,0 (kira-kira 300x240); x,y = titik di dekat kepala (620,600), s, arah kiri/kanan |
| `chat` | Layar chat | pesan [['aku','..'],['dia','..']], nama (Sekar), x,y pusat (540,740), s; semua pesan muncul dalam 70% durasi |
| `notif` | Notifikasi | judul, teks, ikon = SVG berpusat di 0,0 (sekitar 90x90), x,y pusat (540,300), s |

### explainer

| Kunci | Efek | Opsi |
| --- | --- | --- |
| `judul` | Kartu judul | teks dengan satu <b>kata kunci</b>, x,y pusat (540,380), s |
| `langkah` | Langkah bernomor | no, teks, x,y pusat (540,360), s |
| `daftar` | Daftar centang | isi = array teks (2-6), judul opsional, silang: true untuk daftar larangan, x,y pusat (540,720), s; semua baris muncul dalam 60% durasi |
| `versus` | Bandingkan dua hal | kiri/kanan {judul, isi}; isi = teks atau SVG berpusat di 0,0 (muat 300x430); x,y pusat (540,740), s |
| `mitosfakta` | Cap mitos atau fakta | jenis 'mitos'/'fakta', teks, x,y pusat (540,420), s; cap jatuh di detik ke-.55 |
| `angka` | Angka menghitung naik | nilai, satuan ('%', ' jam', atau 'Rp' di depan), teks, x,y pusat (540,400), s; selesai di 45% durasi |
| `batang` | Grafik batang | data [['nama', nilai]] (2-5), judul opsional, satuan, x,y pusat (540,720), s; nilai terbesar berwarna kuning |
| `kaca` | Kaca pembesar | isi = SVG berpusat di 0,0 (lingkaran jari-jari 210), latar warna lensa, x,y pusat (540,560), s |
| `label` | Label penunjuk | teks, x,y titik yang ditunjuk, x2,y2 letak label (default di atas kanan) |
| `prosesmenit` | Timer berjalan | menit, satuan ('menit'), teks opsional, x,y pusat (540,480), s; penuh di 85% durasi |

### produk

| Kunci | Efek | Opsi |
| --- | --- | --- |
| `fotoproduk` | Bingkai foto produk asli | src = png/jpg lokal (kosong = penanda tempat), w (520), h (600) ruang foto, x,y pusat (540,700), s, latar warna di belakang foto (putih) |
| `harga` | Label harga | harga ('Rp25.000' atau angka), coret harga lama opsional, x,y pusat (540,1080), s |
| `keranjang` | Ajakan ke keranjang kiri bawah | teks ('Cek keranjang <b>kuning</b>'), x,y sudut kiri atas kartu (70,1010), s |
| `manfaat` | Pil manfaat di sekitar produk | isi = 2-4 teks pendek, x,y pusat produk (540,720), rx (270), ry (330) jarak dari pusat |
| `bandingharga` | Bandingkan harga | kiri/kanan {judul, harga}; yang kanan ditonjolkan, x,y pusat (540,700), s, catatan opsional di bawah |
| `sebelumsesudah` | Sebelum dan sesudah | kiri (sebelum) dan kanan (sesudah) = SVG berpusat di 0,0 (muat 760x760), x,y pusat (540,740), s; garis menyapu ke kiri lalu berhenti di tengah |

## Suara (27) · berkas `kit/sfx/`, aturan di `referensi/suara.md`

| Kunci | Bunyi | Kapan | Lama (dtk) |
| --- | --- | --- | --- |
| `glitch` | Gangguan digital | hook detik 0 yang mengagetkan | 1.3 |
| `sharppop` | Pop tajam | kata kunci kuning (otomatis) | 0.5 |
| `softpop` | Pop lembut | pesan terkirim, balon bicara (otomatis), benda kecil muncul | 0.16 |
| `multipop` | Pop pendek | banyak benda muncul beruntun, satu bunyi per benda | 0.22 |
| `plop` | Plop | tetesan, benda jatuh kecil, tanda tanya atau seru (otomatis) | 0.32 |
| `bloop` | Bloop marimba | ide, kejutan lucu, balon pikiran, HAH?! (otomatis) | 1.2 |
| `whoosh` | Whoosh | pindah adegan (otomatis, bergantian dengan swoosh) | 0.5 |
| `swoosh` | Swoosh | pindah adegan, kartu masuk (otomatis) | 0.8 |
| `swish` | Swish ganda | tokoh berlari, benda dilempar | 0.75 |
| `velocity` | Meluncur | benda bergerak atau terangkat, dorongan kamera besar | 1.3 |
| `balik` | Membalik kertas | transisi halaman (otomatis), buku, kartu | 0.5 |
| `bubbles` | Gelembung | busa, air, masuk ke pori atau dunia kuman | 2.3 |
| `error` | Salah | gagal, tanda silang (otomatis), kebiasaan keliru | 0.75 |
| `tap` | Ketuk | centang, langkah, label, sorotan (otomatis) | 0.55 |
| `ticking` | Detak timer | menunggu, hitungan waktu (otomatis di prosesmenit) | 2.3 |
| `pluck` | Petikan | angka selesai dihitung, bintang, hati (otomatis) | 1.4 |
| `success` | Berhasil | produk masuk (otomatis), masalah selesai | 2.2 |
| `shine` | Kilau | penutup, keranjang dan kilau (otomatis) | 2.6 |
| `pesan` | Pesan masuk | chat dari orang lain dan notifikasi (otomatis) | 0.9 |
| `ketik` | Mengetik di HP | tokoh mengetik di HP | 1.5 |
| `tegang` | Dengung mencekam | latar adegan tegang (otomatis lewat F.mencekam) | 8 |
| `jangkrik` | Jangkrik malam | latar malam yang sepi | 10 |
| `jantung` | Detak jantung | tokoh takut, menunggu sesuatu | 4 |
| `ketukpintu` | Ketukan pintu | tiga ketukan di detik 0; 0,42; 0,84 | 1.5 |
| `derit` | Pintu berderit | pintu dibuka pelan, sebelum kejutan | 2 |
| `naik` | Nada naik | mulai 1,8 detik sebelum kejutan | 1.8 |
| `kejut` | Hentakan kaget | tepat saat kejutan seram, sekali per video | 2 |
