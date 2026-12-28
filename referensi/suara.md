# Suara: pengisi suara dan efek suara

## Pengisi suara tiap tokoh (ElevenLabs)

Model `eleven_v4`, bahasa Indonesia. Satu tokoh satu suara, jangan ditukar antar video.

| Tokoh | Suara | voice_id | Alasan | Tag yang cocok |
| --- | --- | --- | --- | --- |
| Sekar | Aiko, Warm Playful Conversational | `5l6xLjFwWxPqtJwR4gpT` | Muda, hangat, sedikit jenaka; enak untuk narasi panjang | `[curious]` `[sighs]` `[chuckles]` |
| Nala | Cahaya, Youthful Clear Engaging | `iWydkXKoiVtvdn4vLKp9` | Cerah dan semangat, beda jelas dari Sekar | `[excited]` `[giggles]` |
| Hana | Dian, Calm Friendly Warm | `pe7B9ARmuoCFCQQV4uGa` | Tenang dan lembut, cocok memberi saran | `[softly]` `[warmly]` |
| Raka | Rafandra, Young Storyteller | `QyA8e1kNBFg3cIlYmwLn` | Cowok santai seperti ngobrol, pas untuk cuek | tanpa tag, `[sarcastic]` |
| Ibu | Ningsih, Warm and Witty | `bJDJ2culDF5curzpPboT` | Tua, serak, hangat, jenaka; pas untuk omelan sayang | `[warmly]` `[sighs]` `[surprised]` |
| Bapak | Eyang, Deep Calm (juga tampil sebagai Arthur) | `tX4zpyB6s34no1FgD0Mm` | Pria tua, dalam, hangat | `[chuckles]` `[slowly]` |
| Mang Dadang | Djie, Happy Friendly Storyteller | `po3EWqr6IHNRYEGVsyEd` | Logat Sunda, ceria, ramah | `[mischievously]` `[laughs]` |
| Tetes | Lunetta | `uQyqjJGSy9EJK7ZcWe4B` | Suara seperti anak kecil, pas untuk maskot | `[excited]` `[curious]` |
| Kuman | Agus, Gruff and Scheming | `hTrWlhYMcFyGnJtLQRmv` | Serak dan licik, dibuat untuk tokoh kartun | `[mischievously]` `[laughs]` |

Cadangan kalau suara utama tidak pas: Sekar Nari `6nEhxjntlx1cOSMRPVrn`, Nala Andien `vCkrbWFlSA1y4pUVjfHb`, Hana Billa `qsoyEAvCftP32lmL6FJa`, Raka Afri `6jwMWfN6lKRW2Q3BIOsz`, Ibu Mama Mini `37ZTcFBU288KqDf2Y681`, Bapak Mazlan `GcHP6UfXX0zaHYu0b0ut`, Mang Dadang Rayen `WvUH9mZiUzvpR3QidU8m`, Tetes Bombolong `7VonTOJJIji4pYUhH8r1`, Kuman Wulan `A9rWSqUnJw8esvV1BNLx`.

Status 27 Desember 2026: semua suara utama sudah didengar dan disetujui pemilik akun. Ratih (Ibu) dan riiicil (Bapak) sudah ditolak karena terdengar terlalu muda, jangan dipakai lagi. Untuk tokoh tua, cari dengan saringan `age: old`; label `middle_aged` sering terdengar muda. Kalau pengguna mengganti suara, ubah tabel ini juga. Suara dari Voice Library bisa ditarik pemiliknya; kalau sebuah voice_id ditolak, pakai cadangan dan beri tahu pengguna.

## Membuat rekaman

1. Naskah harus sudah disetujui. Lewat konektor ElevenLabs, cek sisa kredit (`account_get_usage`) dan hitung biaya. Sebut biayanya, lalu **tunggu persetujuan** sebelum membuat.
2. Panggilan `estimate_only` pun membuat flow baru di akun. Jadi buat satu flow per video dulu (`creative_create_flow`) dan pakai `flow_id` itu untuk semua panggilan, termasuk perkiraan.
3. Satu panggilan per kalimat dengan `voice_id` tokohnya, `generations_count: 1`. Jangan mengulang panggilan karena merasa gagal; cek hasilnya dulu, setiap panggilan dibayar.
4. Tag ditulis dalam bahasa Inggris, di depan kata yang diwarnai, dan hanya saat nadanya berubah. Tag menjelaskan cara bicara, bukan gerakan. Jeda: `...` atau `[pause]`. Penekanan: satu kata KAPITAL. Angka ditulis biasa.
5. Simpan di folder film sebagai `suara/01-sekar.mp3`, `suara/02-tetes.mp3`, dan seterusnya sesuai urutan naskah.

Nama alat di atas milik konektor ElevenLabs di Claude. Di aplikasi lain (misalnya server MCP ElevenLabs di Antigravity) namanya bisa berbeda: pakai alat yang setara, dan aturan biaya serta persetujuan tetap berlaku.

Tanpa konektor: pengguna membuat rekamannya di elevenlabs.io dengan nama suara di tabel, lalu menaruh berkasnya di folder yang sama.

## Memasang rekaman ke film

Panjang tiap berkas: `ffprobe -v error -show_entries format=duration -of csv=p=0 suara/01-sekar.mp3`. Satu baris per kalimat di dalam `#root`:

```html
<audio src="suara/01-sekar.mp3" data-start="0.2" data-duration="3.1" data-track-index="90" data-volume="1"></audio>
<audio src="suara/02-tetes.mp3" data-start="3.5" data-duration="3.6" data-track-index="91" data-volume="1"></audio>
```

Rekaman yang menentukan waktu film, bukan sebaliknya. Pakai angka yang sama untuk `bicara(...)` (ingat: waktu adegan = waktu film dikurangi awal adegan), `cap`, dan pergantian adegan. Jeda antarkalimat 0,1-0,3 detik; lebih panjang hanya kalau diamnya lucu. Kalimat pertama mulai paling lambat detik 0,3.

Begitu ada `<audio>`, efek suara otomatis turun ke 70% dan `render.sh` menyamakan kerasnya ke -14 LUFS.

## Efek suara

Berkas di `kit/sfx/`, daftar dan kegunaannya ada di `referensi/katalog.md`. Yang sudah berbunyi **otomatis**:

- pindah adegan dan transisi: `whoosh` dan `swoosh` bergantian;
- kata kunci kuning `<b>` di `cap`: `sharppop`;
- sebagian besar efek (centang, silang, chat, notif, angka, fotoproduk, keranjang, dan lainnya) sesuai geraknya.

Tambahkan sendiri dengan `a.suara('bubbles', 1.2)` untuk kejadian yang tidak punya bunyi otomatis:

| Kejadian | Suara |
| --- | --- |
| Hook yang mengagetkan, detik 0 | `glitch`, hanya kalau adegannya memang kaget |
| Beberapa benda muncul beruntun | `multipop`, satu per benda |
| Benda terangkat, meluncur, kamera mendorong jauh | `velocity` |
| Tokoh lari, benda dilempar | `swish` |
| Busa, air, masuk ke pori atau dunia kuman | `bubbles` |
| Kebiasaan keliru, usaha gagal | `error` |
| Masalah selesai | `success` |
| Menunggu | `ticking` |
| Mengetik di HP | `ketik` |
| Adegan penutup | `shine` |

Aturan pakai:

- Sekitar satu bunyi tiap 2-3 detik, di luar pop kata kunci. Lebih dari itu, matikan yang paling tidak penting: `{ suara: false }` di opsi `efek` atau argumen keempat `cap`.
- Satu kejadian satu bunyi. Bunyi jatuh tepat saat gerakannya terlihat, bukan sebelumnya.
- Bunyi yang sama jangan dipakai lebih dari dua kali beruntun, kecuali untuk benda yang muncul berurutan.
- Bunyi mengikuti suasana cerita, bukan sekadar menandai gerakan. Pop dan whoosh yang ceria merusak adegan takut atau sedih.
- Adegan sedih boleh sunyi. Adegan tegang memakai bagian di bawah ini.
- `lihat.sh` mencetak daftar bunyi film; tanda `*` berarti ditambahkan sendiri.

## Suasana mencekam

`F.mencekam(t0, t1)` memasang dengung seram dari `t0` sampai `t1` (waktu film, paling lama 30 detik) dan mematikan pop kata kunci serta whoosh otomatis di rentang itu. Contoh lengkapnya di `contoh/cerita`. Susunan yang dipakai di sana:

| Bagian | Bunyi |
| --- | --- |
| Dari awal | `F.mencekam(0, 7.6)` dan `F.suara('jangkrik', 0, { dur: 13, keluar: 1 })` |
| Kejadian janggal | Bunyi nyata dari benda di cerita, misalnya `ketukpintu`, `derit` |
| Tokoh mulai takut | `jantung`, masuk pelan: `{ dur: 4, masuk: .5 }` |
| Menuju puncak | `naik`, mulai 1,8 detik sebelum puncak |
| Puncak | `kejut`, tepat saat wajahnya berubah. Sekali per video |
| Belokan | Dengung **putus** saat jawabannya terlihat, tinggal jangkrik. Baru setelah itu bunyi hangat atau lucu |

Yang membuat seram adalah beda kerasnya: dengung pelan, ketukan dan hentakan jelas lebih keras. Jangan menambah `glitch`, `plop`, `success`, atau `sharppop` di bagian tegang. `masuk` dan `keluar` (detik) mengatur bunyi muncul dan hilang pelan-pelan, berlaku untuk semua suara.

## Kalau bunyinya tidak ada di kit

1. Cek dulu daftar di `katalog.md`. Sering kali bunyi yang ada cukup dengan `vol` atau `dur` lain.
2. Kalau tetap tidak ada, buat di **ElevenLabs Sound Effects** lewat konektor: `creative_generate_in_flow` dengan `node_type: 'sfx'`, `model_id: 'eleven_text_to_sound_v3'`, satu flow untuk semua bunyi, `generations_count: 1`. Biayanya kecil (27 Desember 2026: 4-17 kredit per bunyi), tetapi tetap sebutkan ke pengguna.
3. Tulis prompt dalam bahasa Inggris, pendek, **satu bunyi per prompt**: benda dan bahannya, sifat bunyinya, lalu ruangnya. Contoh: "Three slow heavy knocks on a hollow wooden door, close, deep thud, silent room at night". Hindari kata yang menggambarkan gambar.
4. Atur `duration_seconds` 2-3 untuk bunyi kejadian. Untuk latar pakai 10 dengan `loop: true`.
5. Periksa hasilnya sebelum dipakai: buang hening di awal, dan pastikan ada isi di atas 400 Hz. Dengung dan detak yang hanya bernada rendah tidak terdengar di speaker HP.
6. Bunyi khusus satu video: taruh di folder film dan pasang sebagai `<audio>` biasa. Bunyi yang akan terpakai lagi: simpan ke `$SKILL/kit/sfx/<nama>.mp3` (mono), daftarkan di `kit/suara.js`, lalu jalankan `node $SKILL/tools/katalog.js`.

Catatan: `<audio>` apa pun di `#root` dianggap rekaman suara, sehingga efek suara dari kit ikut mengecil ke 70%.

Asal bunyi: 20 bunyi pertama dari Kenyset Free SFX Pack; `tegang`, `jangkrik`, `jantung`, `ketukpintu`, `derit`, `naik`, dan `kejut` dibuat di ElevenLabs.
