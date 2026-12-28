# Perintah gerak

Kanvas 1080x1920, 30 fps. Waktu di dalam adegan dihitung **dari awal adegan itu**. Hampir semua perintah bisa dirantai.

## Kerangka

```js
const F = Film();                                   // durasi dibaca dari data-duration di #root
const a = F.adegan(0, 5, 'kos', 'malam', {          // mulai, selesai (detik film), latar, palet
  sekar: { x: 560, armR: 'cheek', emosi: 'capek' }, // tokoh: kuncinya nama tokoh
  gelas: { benda: 'kopi', x: 200, y: 1010 },        // benda: y = permukaan tempatnya
});
F.selesai();                                        // wajib, paling akhir
```

- Urutan isi = urutan gambar (yang terakhir paling depan). `depan: true` menaruhnya di depan benda lapis dekat.
- Dua tokoh yang sama jenis: `{ kuman1: { tokoh: 'kuman', x: 300, s: .5 }, kuman2: { tokoh: 'kuman', x: 800, s: .4 } }`.
- Gambar bebas: `{ papan: { svg: '<g>...</g>', x: 540, y: 600 } }`.

Opsi tokoh: `x`, `y` (kosong = berdiri di lantai), `s` (ukuran, 1 = tinggi sekitar 1100), `armL`, `armR`, `kaki`, `emosi`, `kondisi: ['jerawat', 'minyak']`, `pegangL`, `pegangR` (`'hp'` atau `{ benda: 'hp', s: 1, rot: 10, app: 'chat' }`), `belakang: true` (tampak belakang), `shadow: false`.

L dan R = kiri dan kanan **gambar**, bukan kiri dan kanan tokohnya. Dua orang berdampingan muat dengan `s: .85` di x 330 dan 760.

Duduk di kursi/sofa: `kaki: 'duduk'` dengan `y = dudukan - 560 * s` (tinggi dudukan ada di katalog). `sila` dan `jongkok` tetap di lantai, `y` dikosongkan.

## Tokoh

| Perintah | Hasil |
| --- | --- |
| `emosi(t, 'kaget')` | Mata, alis, mulut, pipi, dan tanda berganti di balik kedipan. `kaget` dan `panik` ikut terlonjak; matikan dengan `{ loncat: false }` |
| `pose(t, { L: 'hip', R: 'atas', kaki: 'sila' }, d)` | Lengan dan kaki bergeser halus ke pose baru |
| `bicara(t0, t1)` atau `bicara([[t0, t1], ...])` | Mulut bicara; tulis **setelah** `emosi` yang berlaku saat itu |
| `lihat(t, 'kiri')` | Bola mata: `kiri kanan atas bawah depan` atau `x, y` |
| `hadap(t, 'kanan')` | Menoleh: `kiri depan kanan` atau -1 sampai 1 |
| `jalan(t, dur, x)` | Berjalan ke x, lalu menghadap depan. Nyaman: 250-350 px per detik |
| `pindah(t, { x, y, s }, d)` | Bergeser tanpa melangkah |
| `muncul(t, dari)` / `hilang(t, ke)` | `pop bawah atas kiri kanan` |
| `lompat(t, tinggi, kali)` `angguk(t, n)` `geleng(t, n)` | Reaksi badan |
| `condong(t, derajat)` `gemetar(t, dur, kuat)` | Mendekat atau miring; takut, dingin, marah |
| `aksi(t, dur, 'R', jenis)` | Lengan berulang: `lambai gosok ketuk sapu minum` |
| `pegang(t, 'R', 'serum', { s, rot })` / `lepas(t, 'R')` | Benda muncul di / hilang dari genggaman |
| `kondisi(t, 'jerawat', ada, d)` | Kondisi muncul (`true`) atau hilang (`false`) perlahan |
| `kedip(t)` | Kedipan tambahan; kedipan biasa sudah otomatis |

Napas, goyangan kepala, rambut, dan lengan sudah otomatis.

## Benda di adegan

`muncul(t, dari)`, `hilang(t)`, `pindah(t, { x, y, s, rot }, d)`, `ayun(t, dur, derajat)`, `loncat(t, tinggi)`, dan `bagian(t, '.kelas', { ...tween GSAP })` untuk bagian bergerak di katalog.

## Kamera

`a.kamera(t, dur, dari, ke, ease)`; `dari: null` = lanjut dari posisi terakhir. Sasaran: `'lebar'`, `'sedang:sekar'`, `'dekat:sekar'`, `'ekstrem:sekar'`, atau `[x, y, zoom, putar]`.

- `a.potong(t, 'dekat:raka')`: ganti shot seketika.
- `a.guncang(t, dur, kuat)`: getar.
- Sela di antara gerakan kamera otomatis diisi dorongan pelan, dan tepi latar dijaga supaya tidak terlihat.
- Dorongan kejutan: `a.kamera(t, .3, null, 'dekat:sekar', 'back.out(1.6)')`.

## Teks, efek, transisi

- `a.cap('Kok masih <b>kusam?</b>', t, lama)`.
- `a.efek('hujan', t, dur, { ...opsi })`: menempel di layar. Tambah `dunia: true` kalau harus ikut kamera (menunjuk benda atau wajah), atau `belakang: true` untuk menaruhnya di belakang tokoh (`sorot`, `sinar`, kartu besar di samping tokoh). Titik `x, y` memakai koordinat kanvas.
- `F.transisi('kamboja', 5, .8)`: layar tertutup tepat di detik film 5; ganti adegan di detik yang sama.
- `F.efek(...)`: di atas semua adegan, waktu film.

## Suara

- `a.suara('bubbles', 1.2)` atau `a.suara('error', 1.4, { vol: .3, dur: .6 })`: bunyi pada detik adegan. `F.suara(...)` memakai waktu film. Tanpa `vol` dan `dur`, nilai bawaan yang dipakai.
- Transisi, pindah adegan, kata kunci `<b>`, dan banyak efek sudah berbunyi sendiri. Matikan satu: `a.efek('chat', t, dur, { suara: false })` atau `a.cap(teks, t, lama, { suara: false })`. Matikan semua yang otomatis: `Film({ suara: false })`.
- `F.mencekam(t0, t1)`: dengung seram, sekaligus mematikan pop dan whoosh otomatis di rentang itu (waktu film). `masuk` dan `keluar` pada opsi suara mengatur muncul dan hilang pelan-pelan.
- Bunyi yang kamu tulis menggantikan bunyi otomatis yang jatuh di saat yang sama. Kapan memakai apa: `suara.md`.
