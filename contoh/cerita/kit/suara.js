// Efek suara. Tiap suara: nama, kapan dipakai, vol (0..1), dur (detik). Berkasnya kit/sfx/<kunci>.mp3, hening di awal sudah dipotong.
Kit.SUARA = {
  glitch: { name: 'Gangguan digital', kapan: 'hook detik 0 yang mengagetkan', vol: .45, dur: 1.3 },
  sharppop: { name: 'Pop tajam', kapan: 'kata kunci kuning (otomatis)', vol: .4, dur: .5 },
  softpop: { name: 'Pop lembut', kapan: 'pesan terkirim, balon bicara (otomatis), benda kecil muncul', vol: .8, dur: .16 },
  multipop: { name: 'Pop pendek', kapan: 'banyak benda muncul beruntun, satu bunyi per benda', vol: .3, dur: .22 },
  plop: { name: 'Plop', kapan: 'tetesan, benda jatuh kecil, tanda tanya atau seru (otomatis)', vol: .4, dur: .32 },
  bloop: { name: 'Bloop marimba', kapan: 'ide, kejutan lucu, balon pikiran, HAH?! (otomatis)', vol: .4, dur: 1.2 },
  whoosh: { name: 'Whoosh', kapan: 'pindah adegan (otomatis, bergantian dengan swoosh)', vol: .3, dur: .5 },
  swoosh: { name: 'Swoosh', kapan: 'pindah adegan, kartu masuk (otomatis)', vol: .3, dur: .8 },
  swish: { name: 'Swish ganda', kapan: 'tokoh berlari, benda dilempar', vol: .3, dur: .75 },
  velocity: { name: 'Meluncur', kapan: 'benda bergerak atau terangkat, dorongan kamera besar', vol: .35, dur: 1.3 },
  balik: { name: 'Membalik kertas', kapan: 'transisi halaman (otomatis), buku, kartu', vol: .6, dur: .5 },
  bubbles: { name: 'Gelembung', kapan: 'busa, air, masuk ke pori atau dunia kuman', vol: .35, dur: 2.3 },
  error: { name: 'Salah', kapan: 'gagal, tanda silang (otomatis), kebiasaan keliru', vol: .4, dur: .75 },
  tap: { name: 'Ketuk', kapan: 'centang, langkah, label, sorotan (otomatis)', vol: .45, dur: .55 },
  ticking: { name: 'Detak timer', kapan: 'menunggu, hitungan waktu (otomatis di prosesmenit)', vol: .3, dur: 2.3 },
  pluck: { name: 'Petikan', kapan: 'angka selesai dihitung, bintang, hati (otomatis)', vol: .5, dur: 1.4 },
  success: { name: 'Berhasil', kapan: 'produk masuk (otomatis), masalah selesai', vol: .45, dur: 2.2 },
  shine: { name: 'Kilau', kapan: 'penutup, keranjang dan kilau (otomatis)', vol: .35, dur: 2.6 },
  pesan: { name: 'Pesan masuk', kapan: 'chat dari orang lain dan notifikasi (otomatis)', vol: .45, dur: .9 },
  ketik: { name: 'Mengetik di HP', kapan: 'tokoh mengetik di HP', vol: .35, dur: 1.5 },
  // mencekam, dibuat dengan ElevenLabs Sound Effects; kerasnya sudah diatur, tegang dan jangkrik bisa sampai 30 detik, jantung 15 detik
  tegang: { name: 'Dengung mencekam', kapan: 'latar adegan tegang (otomatis lewat F.mencekam)', vol: .38, dur: 8 },
  jangkrik: { name: 'Jangkrik malam', kapan: 'latar malam yang sepi', vol: .5, dur: 10 },
  jantung: { name: 'Detak jantung', kapan: 'tokoh takut, menunggu sesuatu', vol: .6, dur: 4 },
  ketukpintu: { name: 'Ketukan pintu', kapan: 'tiga ketukan di detik 0; 0,42; 0,84', vol: .9, dur: 1.5 },
  derit: { name: 'Pintu berderit', kapan: 'pintu dibuka pelan, sebelum kejutan', vol: .6, dur: 2 },
  naik: { name: 'Nada naik', kapan: 'mulai 1,8 detik sebelum kejutan', vol: .5, dur: 1.8 },
  kejut: { name: 'Hentakan kaget', kapan: 'tepat saat kejutan seram, sekali per video', vol: .75, dur: 2 },
};
/* Bunyi otomatis tiap efek: (dur, opsi) => [[suara, detik sejak efek mulai, {vol, dur}], ...]. Waktunya mengikuti gerak di efek.js. */
Kit.BUNYI = (() => {
  const satu = (n, t = 0, o) => () => [[n, t, o]], urut = (n, m, jeda, a = 0) => Array.from({ length: m }, (_, i) => [n, a + i * jeda]);
  return {
    sapu: satu('swoosh'), iris: satu('whoosh'), kamboja: satu('whoosh'), busa: satu('bubbles', 0, { dur: 1 }), halaman: satu('balik'), // transisi: puncaknya disetel di gerak.js
    pecah: satu('bloop', .05), garisfokus: satu('velocity', 0, { vol: .25 }), garislari: satu('swish'),
    panah: satu('tap', .32), lingkari: satu('tap', .3), centang: satu('tap', .2), silang: satu('error', .1), kilau: satu('shine', .05, { vol: .25 }), hati: satu('pluck', .1), konfeti: () => urut('multipop', 5, .09),
    tandatanya: satu('plop', .05), tandaseru: satu('plop', .05), balon: satu('softpop'), pikiran: satu('bloop', .24, { vol: .3 }), notif: satu('pesan', .2),
    chat: (dur, o) => o.pesan.map(([dari], i) => { const d = Math.max(.05, (dur * .7 - .25) / o.pesan.length); return dari === 'aku' ? ['softpop', .25 + i * d] : ['pesan', .25 + i * d + d * .6]; }),
    judul: satu('bloop', .1, { vol: .3 }), langkah: () => [['swoosh', 0, { vol: .2 }], ['tap', .35]],
    daftar: (dur, o) => urut(o.silang ? 'error' : 'tap', o.isi.length, Math.max(.08, (dur * .6 - .25) / Math.max(1, o.isi.length)), .3).map(b => [b[0], b[1], { vol: .3 }]),
    versus: () => [['swoosh', 0], ['tap', .5]], mitosfakta: (dur, o) => [[o.jenis === 'fakta' ? 'success' : 'error', Math.min(.55, dur * .4) + .15]], angka: dur => [['pluck', .1 + Math.max(.2, dur * .45 - .1)]],
    batang: satu('velocity', .25, { vol: .25 }), kaca: satu('swoosh'), label: satu('tap', .34), prosesmenit: dur => [['ticking', .3, { dur: Math.max(.3, dur * .85 - .3) }]],
    fotoproduk: satu('success', .4), harga: () => [['tap', .2]], keranjang: satu('shine', .1), manfaat: (dur, o) => urut('multipop', o.isi.length, Math.min(.35, dur * .15), .05), bandingharga: () => [['swoosh', 0], ['tap', .45]], sebelumsesudah: satu('swoosh'),
  };
})();
