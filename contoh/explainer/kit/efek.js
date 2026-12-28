// Efek dan kartu. draw(o) menggambar, gerak(tl, el, t, dur, o) menggerakkan.
// Tiap bagian yang bergerak = L(x, y, s, isi, kelas): g luar menyimpan posisi, g.m untuk masuk/keluar, g.i untuk melayang. Porosnya 0,0.
(() => {
  const { id, rnd, LN, W, st, line, blob, star, kamboja, R, P, glow } = Kit.H;
  const q = (el, s) => [...el.querySelectorAll(s)];
  const luar = el => [...el.children].flatMap(g => [...g.children].filter(c => c.classList.contains('m'))); // g.m terluar; BloodMotion tidak mengenal :scope
  const L = (x, y, s, isi, cls = '') => `<g transform="translate(${x},${y}) scale(${s})"><g class="m ${cls}"><g class="i">${isi}</g></g></g>`;
  const deret = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const sebar = (i, b) => { let f = 1, r = 0; for (i++; i; i = Math.floor(i / b)) r += (f /= b) * (i % b); return r; }; // Halton: tersebar rata tanpa pola garis
  const jepit = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ---------- teks: diukur dengan lebar huruf Poppins ExtraBold, dikecilkan atau dibagi baris sampai muat ---------- */
  const LEBAR = [19, 42, 45, 92, 66, 90, 81, 24, 47, 47, 55, 59, 31, 58, 30, 43, 66, 39, 57, 61, 69, 66, 64, 52, 65, 61, 30, 37, 52, 66, 52, 54, 110, 76, 67, 76, 74, 55, 56, 76, 74, 31, 58, 73, 49, 94, 76, 79, 64, 79, 66, 62, 60, 71, 75, 108, 74, 70, 61, 52, 84, 52, 73, 77, 31, 68, 68, 61, 68, 62, 37, 68, 69, 31, 31, 65, 31, 107, 69, 64, 68, 68, 45, 57, 42, 69, 65, 88, 63, 66, 51, 49, 28, 49, 67];
  const lebar = s => [...s].reduce((a, c) => a + (LEBAR[c.codePointAt(0) - 32] ?? (c > '\u2100' ? 120 : 70)), 0) / 100;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  /* <b>kata</b> menjadi kotak kuning. Hasil: u = ukuran huruf, baris, w, h */
  function muat(teks, maxW, besar, maks = 2, maxH = 1e9) {
    const kata = [];
    String(teks ?? '').split(/(<b>.*?<\/b>)/).forEach(p => {
      const b = /^<b>/.test(p); if (b) p = p.slice(3, -4);
      const sp = /^\s/.test(p) || /\s$/.test(kata.akhir || ' '); kata.akhir = p || kata.akhir;
      (b ? [p.trim()] : p.split(/\s+/)).filter(Boolean).forEach((s, i) => kata.push({ s, b, sp: i > 0 || sp, w: lebar(s) + (b ? .6 : 0) }));
    });
    if (!kata.length) return { u: besar, baris: [], w: 0, h: 0 };
    const jalin = b => b.reduce((a, k, i) => a + k.w + (i && k.sp ? .27 : 0), 0);
    const pecah = lim => { const out = [[]]; kata.forEach((k, i) => { const b = out.at(-1); if (b.length && k.sp) { let n = [k]; for (let j = i + 1; kata[j] && !kata[j].sp; j++) n.push(kata[j]); if (jalin([...b, ...n]) > lim) return out.push([k]); } b.push(k); }); return out; };
    let best;
    for (let n = 1; n <= maks; n++) {
      let lim = Math.max(...kata.map(k => k.w)), b; while ((b = pecah(lim)).length > n) lim *= 1.03;
      const w = Math.max(...b.map(jalin)), u = Math.min(besar, maxW / w, maxH / (b.length * 1.24));
      if (!best || u > best.u * 1.12) best = { u, baris: b, w: w * u, h: b.length * 1.24 * u, jalin };
    }
    return best;
  }
  /* f = hasil muat; y = tengah teks; garis = tebal garis plum untuk tulisan putih */
  function tulis(x, y, f, { warna = LN, garis = 0, rata = 'tengah' } = {}) {
    const { u } = f, T = (s, x, y, c, g) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="Poppins" font-weight="800" font-size="${u.toFixed(1)}" xml:space="preserve" fill="${c}" ${g ? `stroke="${LN}" stroke-width="${g}" stroke-linejoin="round" paint-order="stroke"` : ''}>${esc(s)}</text>`;
    return f.baris.map((b, i) => {
      let cx = rata === 'tengah' ? x - f.jalin(b) * u / 2 : x, s = ''; const cy = y + (i - (f.baris.length - 1) / 2) * 1.24 * u, by = cy + .35 * u;
      b.forEach((k, j) => {
        if (j && k.sp) cx += .27 * u;
        const w = k.w * u;
        if (k.b) s += `<g transform="rotate(-2 ${cx + w / 2} ${cy})">${R(cx, cy - .6 * u, w, 1.2 * u, W.kuning, .28 * u, garis ? st(garis * .5) : '')}${T(k.s, cx + .3 * u, by, LN)}</g>`;
        else s += (garis ? T(k.s, cx, by + .09 * u, LN, garis) : '') + T(k.s, cx, by, warna, garis);
        cx += w;
      });
      return `<g class="baris">${s}</g>`;
    }).join('');
  }
  const huruf = (s, x, y, u, c = LN, e = '') => `<text x="${x}" y="${y + u * .35}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="${u}" fill="${c}" ${e}>${esc(s)}</text>`;
  const besarGaris = w => `stroke="${LN}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke"`;

  /* ---------- bentuk bersama ---------- */
  const kartu = (w, h, f = W.krem, r = 44, x = 0, y = 0) => R(x - w / 2, y - h / 2 + 14, w, h, LN, r, st(11)) + R(x - w / 2, y - h / 2, w, h, f, r, st(11)) + line(`M${x - w / 2 + 24},${y - h / 2 + r + 26}V${y - h / 2 + r}Q${x - w / 2 + 24},${y - h / 2 + 24} ${x - w / 2 + r},${y - h / 2 + 24}h40`, '#fff', 9, .75);
  const jejak = 'pathLength="1" stroke-dasharray="1 1.2" stroke-dashoffset="0"'; // garis yang bisa tergambar sendiri
  const goresan = (d, c, w, cls = 'gores') => `<path class="${cls}" ${jejak} d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dobel = (d, c, w) => goresan(d, LN, w + 20) + goresan(d, c, w);
  const CENTANG = 'M-34,4L-10,30L38,-28', SILANG = ['M-28,-28L28,28', 'M28,-28L-28,28'];
  const cap = (ok, s = 1) => `<g transform="scale(${s})"><circle cy="7" r="66" fill="${LN}" ${st(11)}/><circle r="66" fill="${ok ? W.toska : W.merah}" ${st(11)}/><path d="M-44,-14A46,46 0 0 1 -14,-44" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>${ok ? goresan(CENTANG, '#fff', 19) : SILANG.map(d => goresan(d, '#fff', 19)).join('')}</g>`;
  const bintang = (f = '#fff6dc', w = 7) => `<path d="M0,-44Q7,-7 44,0Q7,7 0,44Q-7,7-44,0Q-7,-7 0,-44Z" fill="${f}" ${st(w)}/>`;
  const HATI = 'M0,34C-62,-4-46,-54-18,-48Q-4,-46 0,-28Q4,-46 18,-48C46,-54 62,-4 0,34Z';
  const isian = (v, w, besar, maks, h) => /^\s*</.test(v || '') && !/^\s*<b>/.test(v) ? v : tulis(0, 0, muat(v, w, besar, maks, h)); // SVG atau teks

  /* ---------- gerak bersama ---------- */
  const poros = els => els.length && gsap.set(els, { svgOrigin: '0 0' });
  /* tampil: el hanya terlihat di t..t+dur; g.m terluar mengecil saat keluar */
  function tampil(tl, el, t, dur, { masuk = 0, keluar = .18, susut = true } = {}) {
    poros(q(el, '.m, .i')); gsap.set(el, { opacity: 0 }); tl.set(el, { opacity: 0 }, 0);
    masuk ? tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: masuk, ease: 'none', immediateRender: false }, t) : tl.set(el, { opacity: 1 }, t);
    if (keluar) {
      const s = susut ? luar(el) : [];
      if (s.length) tl.to(s, { scale: .82, duration: keluar, ease: 'power2.in' }, t + dur - keluar);
      tl.to(el, { opacity: 0, duration: keluar, ease: 'power2.in' }, t + dur - keluar);
    }
    tl.set(el, { opacity: 0 }, t + dur);
  }
  const netral = v => Object.fromEntries(Object.keys(v).map(k => [k, /scale|opacity/.test(k) ? 1 : 0]));
  const masuk = (tl, els, t, dari = { scale: .01 }, d = .45, jeda = .09, ease = 'back.out(1.7)') => els.forEach((e, i) => { gsap.set(e, { ...dari, opacity: 0 }); if (!('opacity' in dari)) tl.set(e, { opacity: 1 }, t + i * jeda); tl.fromTo(e, dari, { ...netral(dari), duration: d, ease, immediateRender: false }, t + i * jeda); });
  /* ayunan bolak-balik yang selalu habis tepat di t+dur */
  const ayun = (tl, els, t, dur, v, h0 = 1.1) => els.forEach((e, i) => {
    const n = Math.max(1, Math.round(dur / (h0 * (1 + i % 3 * .14)))), b = i % 2 ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, /scale|opacity/.test(k) ? x : -x])) : v;
    tl.fromTo(e, netral(v), { ...b, duration: dur / n, repeat: n - 1, yoyo: true, ease: 'sine.inOut', immediateRender: false }, t);
  });
  const LAYANG = { y: -9, rotation: .9 };
  /* arus: gerak a->b berulang tiap d detik, mulai dari fase f, jadi layar sudah penuh sejak awal */
  function arus(tl, e, t, dur, d, f, a, b) {
    const c = {}, s = d * (1 - f), v = { ease: 'none', immediateRender: false }; for (const k in a) c[k] = a[k] + (b[k] - a[k]) * f;
    tl.fromTo(e, c, { ...b, ...v, duration: s }, t);
    if (dur > s) tl.fromTo(e, a, { ...b, ...v, duration: d, repeat: Math.ceil((dur - s) / d) - 1 }, t + s);
  }
  const gambar = (tl, els, t, d, jeda = 0, ease = 'power2.out') => els.forEach((e, i) => { gsap.set(e, { opacity: 0 }); tl.set(e, { opacity: 1 }, t + i * jeda); tl.fromTo(e, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, duration: d, ease, immediateRender: false }, t + i * jeda); });
  const angkaId = (v, des = 0) => v.toLocaleString('id-ID', { minimumFractionDigits: des, maximumFractionDigits: des });
  const desimal = v => (String(v).split('.')[1] || '').length;
  const satuan = (v, s = '', des) => /^Rp/i.test(s) ? s + angkaId(v, des) : angkaId(v, des) + s;
  /* setter, bukan onUpdate: seek() menekan callback, setter tetap dipanggil */
  function hitung(tl, node, t, d, dari, ke, tulisan, ease = 'power2.out') {
    let v = dari; const h = { get v() { return v; }, set v(x) { v = x; node.textContent = tulisan(x); } }; h.v = dari;
    tl.fromTo(h, { v: dari }, { v: ke, duration: d, ease, immediateRender: false }, t);
  }

  /* ================= cuaca dan suasana ================= */
  const cuaca = {
    hujan: { name: 'Hujan', kategori: 'cuaca', opsi: 'deras 0..1 (.6)', contoh: { deras: .7 },
      draw({ deras = .6 }) {
        const r = rnd(11), lapis = (n, len, w, o) => { const s = deret(n, () => { const x = -900 + r() * 1800, y = r() * 2400; return `M${x.toFixed()},${y.toFixed()}v${(len * (.7 + r() * .6)).toFixed()}`; }); return `<g class="tetes">${[-2400, 0].map(y => `<g transform="translate(0,${y})">${line(s, LN, w + 7, o * .45)}${line(s, W.biruMuda, w, o)}</g>`).join('')}</g>`; };
        const k = .3 + deras;
        return `${R(-80, -80, 1240, 2080, W.gelap, 0, `opacity="${.08 + deras * .16}"`)}<g transform="translate(540,-240) rotate(9)">${lapis(70 * k | 0, 60, 4, .6)}${lapis(46 * k | 0, 100, 7, .8)}${lapis(20 * k | 0, 150, 10, .95)}</g>${deret(16 * k | 0, i => L(40 + sebar(i, 2) * 1000, 1500 + sebar(i, 3) * 380, 1, `<ellipse rx="46" ry="13" fill="none" stroke="${W.biruMuda}" stroke-width="7"/>${line('M-16,-14l-10,-24M14,-16l12,-20', W.biruMuda, 7)}`, 'ciprat'))}`;
      },
      gerak(tl, el, t, dur, { deras = .6 }) {
        tampil(tl, el, t, dur, { masuk: .25, keluar: .3, susut: false });
        q(el, '.tetes').forEach((g, i) => arus(tl, g, t, dur, [2.3, 1.6, 1.15][i] * (1.3 - deras * .4), 0, { y: 0 }, { y: 2400 }));
        q(el, '.ciprat').forEach((c, i) => { const d = .5 + i % 4 * .08; arus(tl, c, t, dur, d, i * .37 % 1, { scale: .15, opacity: 1 }, { scale: 1.1, opacity: 0 }); });
      } },
    petir: { name: 'Petir', kategori: 'cuaca', opsi: 'x (700), menyambar di awal dan lagi di 55% durasi', contoh: { x: 760 },
      draw({ x = 700 }) {
        const b = (s, c) => L(x, -40, s, `<path d="M-30,0L-130,420L-20,400L-110,800L150,300L30,320L120,0Z" fill="${W.kuning}" ${st(13)}/><path d="M0,30L-80,360L30,342" fill="none" stroke="#fff6dc" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`, c);
        return `${R(-80, -80, 1240, 2080, W.gelap, 0, 'class="gelap" opacity=".4"')}${R(-80, -80, 1240, 2080, '#fff6dc', 0, 'class="putih"')}<g>${b(1, 'k1')}</g><g transform="translate(${x > 540 ? -460 : 460},0)">${b(.7, 'k2')}</g>`;
      },
      gerak(tl, el, t, dur) {
        tampil(tl, el, t, dur, { susut: false }); const p = q(el, '.putih');
        gsap.set(p, { opacity: 0 });
        [['.k1', t], ['.k2', t + dur * .55]].forEach(([k, a]) => {
          const e = q(el, k), d = Math.min(.55, dur * .4); gsap.set(e, { opacity: 0 });
          tl.set(e, { opacity: 1 }, a).fromTo(e, { scaleY: .05 }, { scaleY: 1, duration: .1, ease: 'power3.in', immediateRender: false }, a).fromTo(e, { x: -7 }, { x: 7, duration: .05, repeat: 7, yoyo: true, immediateRender: false }, a + .1).to(e, { opacity: 0, duration: .18 }, a + d);
          tl.fromTo(p, { opacity: .85 }, { opacity: .1, duration: .1, immediateRender: false }, a + .08).fromTo(p, { opacity: .6 }, { opacity: 0, duration: .28, ease: 'power2.out', immediateRender: false }, a + .2);
        });
      } },
    angin: { name: 'Angin, daun melayang', kategori: 'cuaca', opsi: 'warna daun (hijau)', contoh: {},
      draw({ warna = W.hijau }) {
        const daun = i => `<path d="M-44,0C-24,-34 24,-32 48,0C22,30-22,30-44,0Z" fill="${[warna, W.kuning, W.oranye][i % 3]}" ${st(7)}/>${line('M-60,2L26,0', LN, 6)}`;
        const s = d => goresan(d, '#fff', 11, 'hembus');
        return `${s('M-60,520C260,440 420,600 640,520C840,440 860,300 740,300C650,300 650,410 740,420')}${s('M60,900C360,840 560,960 1160,860')}${s('M-60,1260C240,1180 420,1330 700,1240C860,1180 880,1070 780,1070C710,1070 710,1150 780,1160')}${deret(11, i => `<g class="daun">${L(0, 240 + sebar(i, 3) * 1400, 1 + i % 3 * .25, daun(i * 7 % 11), 'd')}</g>`)}`;
      },
      gerak(tl, el, t, dur) {
        tampil(tl, el, t, dur, { masuk: .2, keluar: .25, susut: false });
        q(el, '.hembus').forEach((e, i) => { gsap.set(e, { opacity: 0 }); for (let a = t + i * .3; a < t + dur - .3; a += 1.5) tl.set(e, { opacity: .85 }, a).fromTo(e, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': -1 }, duration: 1.2, ease: 'sine.inOut', immediateRender: false }, a).set(e, { opacity: 0 }, a + 1.2); });
        q(el, '.daun').forEach((g, i) => arus(tl, g, t, dur, 1.7 + i % 4 * .3, sebar(i, 2), { x: -140, y: -60 }, { x: 1240, y: 90 }));
        ayun(tl, q(el, '.d'), t, dur, { y: 60, rotation: 70 }, .55);
        ayun(tl, q(el, '.d .i'), t, dur, { scaleY: .35 }, .38);
      } },
    debu: { name: 'Debu cahaya lembut', kategori: 'cuaca', opsi: 'warna (#fff6dc), n (24)', contoh: {},
      draw({ warna = '#fff6dc', n = 24 }) { return deret(n, i => L(sebar(i, 2) * 1080, 160 + sebar(i, 3) * 1700, 1, `${i % 3 ? '' : glow(0, 0, 50, warna, .7)}<circle r="${8 + i % 4 * 3}" fill="${warna}" opacity="${.6 + i % 3 * .2}"/>`)); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, { masuk: .3, keluar: .3, susut: false }); q(el, '.m').forEach((m, i) => tl.fromTo(m, { x: 0, y: 0 }, { x: i % 2 ? 46 : -40, y: -50 * dur * (.6 + i % 3 * .35), duration: dur, ease: 'none', immediateRender: false }, t)); ayun(tl, q(el, '.i'), t, dur, { x: 14, opacity: .35 }, .8); } },
    kunangkunang: { name: 'Kunang-kunang', kategori: 'cuaca', opsi: 'n (14)', contoh: {},
      draw({ n = 14 }) { return deret(n, i => L(70 + sebar(i, 2) * 940, 240 + sebar(i, 3) * 1350, .8 + i % 3 * .25, `${glow(0, 0, 78, '#ffe98a', .85)}<circle r="12" fill="#fff9d8" stroke="${W.kuning}" stroke-width="6"/>`)); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, { masuk: .4, keluar: .3, susut: false }); ayun(tl, q(el, '.m'), t, dur, { x: 80 }, 1.7); q(el, '.i').forEach((e, i) => { const n = Math.max(1, Math.round(dur / (.55 + i % 4 * .12))); tl.fromTo(e, { y: 0, opacity: i % 2 ? 1 : .2 }, { y: -46, opacity: i % 2 ? .2 : 1, duration: dur / n, repeat: n - 1, yoyo: true, ease: 'sine.inOut', immediateRender: false }, t); }); } },
    gelembung: { name: 'Gelembung sabun', kategori: 'cuaca', opsi: 'n (13)', contoh: {},
      draw({ n = 13 }) { return deret(n, i => `<g class="naik">${L(70 + sebar(i, 3) * 940, 0, 1, (r => `<circle r="${r}" fill="${W.kaca}" fill-opacity=".45" ${st(7)}/><path d="M${-r * .62},${-r * .1}A${r * .64},${r * .64} 0 0 1 ${-r * .1},${-r * .62}" fill="none" stroke="#fff" stroke-width="${r * .17}" stroke-linecap="round"/><circle cx="${r * .42}" cy="${r * .4}" r="${r * .1}" fill="#fff"/>`)(30 + (i * 29) % 58))}</g>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, { masuk: .2, keluar: .25, susut: false }); q(el, '.naik').forEach((g, i) => arus(tl, g, t, dur, 3.6 + i % 4 * .7, sebar(i, 2), { y: 2040 }, { y: -140 })); ayun(tl, q(el, '.m'), t, dur, { x: 34 }, .9); ayun(tl, q(el, '.i'), t, dur, { scaleX: 1.07, scaleY: .94 }, .42); } },
    sinar: { name: 'Berkas cahaya', kategori: 'cuaca', opsi: 'x (900) asal cahaya di atas, warna (#fff3c4)', contoh: {},
      draw({ x = 900, warna = '#fff3c4' }) { const g = id('sn'), a = x > 540 ? 1 : -1; return `<linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1900"><stop stop-color="${warna}" stop-opacity=".75"/><stop offset="1" stop-color="${warna}" stop-opacity="0"/></linearGradient>${[[4, 60, 190], [17, 40, 120], [29, 70, 230], [43, 44, 150]].map(([d, w, W2]) => `<g transform="translate(${x},-120) rotate(${d * a})"><g class="m"><g class="i"><path d="M${-w},0H${w}L${W2},2000H${-W2}Z" fill="url(#${g})"/></g></g></g>`).join('')}`; },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, { masuk: .5, keluar: .3, susut: false }); ayun(tl, q(el, '.m'), t, dur, { rotation: 2.5 }, 1.6); ayun(tl, q(el, '.i'), t, dur, { opacity: .45 }, .95); } },
    kelopak: { name: 'Kelopak kamboja jatuh', kategori: 'cuaca', opsi: 'n (14)', contoh: {},
      draw({ n = 14 }) { return deret(n, i => `<g class="jatuh">${L(50 + sebar(i, 3) * 980, 0, .85 + i % 3 * .2, i % 4 === 3 ? kamboja(0, 0, .62, 6) : `<path d="M0,50C-44,24-46,-34-6,-50C38,-50 42,14 0,50Z" fill="#fff" ${st(7)}/><path d="M0,46C-20,28-20,2-2,-6C16,2 16,28 0,46Z" fill="${W.kuning}"/>`)}</g>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, { masuk: .25, keluar: .3, susut: false }); q(el, '.jatuh').forEach((g, i) => arus(tl, g, t, dur, 4 + i % 4 * .7, sebar(i, 2), { y: -120 }, { y: 2040 })); ayun(tl, q(el, '.m'), t, dur, { x: 70, rotation: 46 }, .95); ayun(tl, q(el, '.i'), t, dur, { scaleX: .55 }, .7); } },
    uap: { name: 'Uap hangat', kategori: 'cuaca', opsi: 'x,y titik asal (540,1100), s, warna (putih)', contoh: { x: 540, y: 420 },
      draw({ x = 540, y = 1100, s = 1, warna = '#fff' }) { return `<g transform="translate(${x},${y}) scale(${s})">${[-74, 0, 74].map((a, i) => `<g transform="translate(${a},${i % 2 ? -20 : 0})"><g class="m"><g class="i">${line('M0,0C-46,-50 46,-90 0,-140C-40,-184 30,-214 6,-250', LN, 30, .28)}${line('M0,0C-46,-50 46,-90 0,-140C-40,-184 30,-214 6,-250', warna, 17, .95)}</g></g></g>`).join('')}</g>`; },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, { masuk: .25, susut: false }); q(el, '.m').forEach((m, i) => { const d = 1.5, n = Math.ceil(dur / d) + 1; for (let k = 0; k < n; k++) { const a = t + k * d + i * .2; if (a > t + dur) break; tl.fromTo(m, { y: 50, scaleY: .4, opacity: 0 }, { y: -10, scaleY: 1, opacity: 1, duration: d * .5, ease: 'sine.out', immediateRender: false }, a).to(m, { y: -90, scaleY: 1.12, opacity: 0, duration: d * .5, ease: 'sine.in' }, a + d * .5); } gsap.set(m, { opacity: 0 }); }); ayun(tl, q(el, '.i'), t, dur, { x: 14, rotation: 4 }, .6); } },
    asap: { name: 'Asap bergumpal', kategori: 'cuaca', opsi: 'x,y titik asal (540,1100), s, warna (abu)', contoh: { x: 540, y: 460 },
      draw({ x = 540, y = 1100, s = 1, warna = W.abu }) { return `<g transform="translate(${x},${y}) scale(${s})">${deret(6, i => `<g class="m"><g class="i">${blob([[-34, 8, 34], [30, 12, 38], [0, -22, 42]], warna, 9)}<path d="M-24,-34A30,30 0 0 1 4,-50" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/></g></g>`)}</g>`; },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, { masuk: .2, susut: false }); q(el, '.m').forEach((m, i) => arus(tl, m, t, dur, 1.8, i / 6, { x: 0, y: 0, scale: .3, opacity: 1.3 }, { x: i % 2 ? 90 : -70, y: -330, scale: 1.5, opacity: 0 })); ayun(tl, q(el, '.i'), t, dur, { rotation: 14 }, .7); } },
  };

  /* ================= kejutan ================= */
  const kejutan = {
    kilat: { name: 'Kilat putih', kategori: 'kejutan', opsi: 'warna (#fff6dc), kuat (.9); selalu habis dalam .35 detik', denganTokoh: false, contoh: {},
      draw({ warna = '#fff6dc' }) { return R(-80, -80, 1240, 2080, warna); },
      gerak(tl, el, t, dur, { kuat = .9 }) { gsap.set(el, { opacity: 0 }); tl.set(el, { opacity: 0 }, 0).fromTo(el, { opacity: kuat }, { opacity: 0, duration: Math.min(.35, dur), ease: 'power2.out', immediateRender: false }, t); } },
    garisfokus: { name: 'Garis cepat memusat', kategori: 'kejutan', opsi: 'x,y pusat (540,860), warna (#fff6dc)', contoh: { x: 540, y: 760 },
      draw({ x = 540, y = 860, warna = '#fff6dc' }) { const r = rnd(5); return [0, 1].map(k => `<g transform="translate(${x},${y})"><g class="m">${deret(38, i => { const a = (i + k * .5) / 38 * Math.PI * 2 + r() * .08, d = 400 + r() * 200, w = .012 + r() * .024, c = (R, b) => `${(R * Math.cos(b)).toFixed()},${(R * 1.5 * Math.sin(b)).toFixed()}`; return `<polygon points="${c(d, a)} ${c(1900, a - w)} ${c(1900, a + w)}" fill="${i % 6 ? warna : LN}"/>`; })}</g></g>`).join(''); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, { susut: false }); const [a, b] = q(el, '.m'), n = Math.max(1, Math.round(dur / .16)); tl.fromTo([a, b], { scale: 1.7 }, { scale: 1, duration: .2, ease: 'power3.out', immediateRender: false }, t).to([a, b], { scale: 1.07, duration: Math.max(.1, dur - .2), ease: 'none' }, t + .2); for (let i = 0; i < n; i++) tl.set(a, { opacity: +!(i % 2), rotation: i * 1.7 }, t + i * dur / n).set(b, { opacity: i % 2, rotation: -i * 1.7 }, t + i * dur / n); } },
    garislari: { name: 'Garis gerak menyamping', kategori: 'kejutan', opsi: "arah 'kiri'/'kanan' arah lari (kanan), warna (putih)", contoh: {},
      draw({ warna = '#fff' }) { return deret(20, i => `<g class="g">${R(0, 230 + sebar(i, 2) * 1450, 240 + (i * 97) % 340, 10 + i % 3 * 6, i % 5 ? warna : W.kuning, 11, `stroke="${LN}" stroke-width="4"`)}</g>`); },
      gerak(tl, el, t, dur, { arah = 'kanan' }) { tampil(tl, el, t, dur, { masuk: .08, keluar: .12, susut: false }); q(el, '.g').forEach((g, i) => { const a = { x: 1200 }, b = { x: -700 }; arus(tl, g, t, dur, .34 + i % 5 * .07, sebar(i, 3), arah === 'kanan' ? a : b, arah === 'kanan' ? b : a); }); } },
    pecah: { name: 'Ledakan komik', kategori: 'kejutan', opsi: 'teks ("HAH?!"), x,y (540,370), s, warna (merah)', contoh: { teks: 'HAH?!' },
      draw({ x = 540, y = 370, s = 1, teks = 'HAH?!', warna = W.merah }) {
        const duri = (n, a, b, f, w) => { const r = rnd(9); return `<polygon points="${deret(n * 2, i => { const k = i % 2 ? b : a * (.86 + r() * .28), g = i * Math.PI / n - .1; return `${(k * 1.45 * Math.cos(g)).toFixed()},${(k * Math.sin(g)).toFixed()} `; })}" fill="${f}" ${st(w)}/>`; };
        return L(x, y, s, `<g class="m b1">${duri(14, 262, 188, warna, 13)}</g><g class="m b2">${duri(12, 206, 158, W.kuning, 9)}</g><g class="m b3"><g transform="rotate(-5)">${tulis(0, 0, muat(teks, 400, 150, 2, 220), { warna: '#fff', garis: 26 })}</g></g>`);
      },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.b1,.b2,.b3'), t, { scale: .01, rotation: -24 }, .75, .05, 'elastic.out(1,.55)'); tl.fromTo(luar(el), { x: -9 }, { x: 9, duration: .05, repeat: 9, yoyo: true, immediateRender: false }, t + .08).to(luar(el), { x: 0, duration: .1 }, t + .6); ayun(tl, luar(el).map(m => m.children[0]), t, dur, { scale: 1.045, rotation: 1.6 }, .38); } },
  };

  /* ================= transisi: tertutup penuh dari 45% sampai 55% dur ================= */
  const lewat = (tl, e, t, dur, k, a, m, b, e1 = 'sine.inOut', e2 = 'sine.inOut') => { tl.fromTo(e, a, { ...m, duration: dur * .45 - k, ease: e1, immediateRender: false }, t + k); tl.fromTo(e, m, { ...b, duration: dur * .45 - k, ease: e2, immediateRender: false }, t + dur * .55 + k); };
  const TUTUP = { keluar: 0, susut: false };
  const transisi = {
    sapu: { name: 'Sapuan warna berlapis', kategori: 'transisi', opsi: "arah 'kanan'/'kiri' (kanan)", denganTokoh: false, contoh: {},
      draw({ arah = 'kanan' }) { return `<g ${arah === 'kiri' ? 'transform="translate(1080,0) scale(-1,1)"' : ''}>${[W.kuning, W.merah, W.toska, W.krem].map((c, i) => `<g class="l"><path d="M-90,-60H1500Q1320,240 1440,520T1320,1060T1300,1560T1180,1980H-420Q-250,1700-370,1380T-250,860T-210,380T-90,-60Z" fill="${c}" ${st(13)}/>${i === 3 ? L(540, 900, 2.6, kamboja(0, 0, 1, 11), 'bunga') : ''}</g>`).join('')}</g>`; },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, TUTUP); q(el, '.l').forEach((g, i) => { const a = i * dur * .045, b = (3 - i) * dur * .045; tl.fromTo(g, { x: -2000 }, { x: 0, duration: dur * .45 - a, ease: 'sine.inOut', immediateRender: false }, t + a).fromTo(g, { x: 0 }, { x: 2000, duration: dur * .45 - b, ease: 'sine.inOut', immediateRender: false }, t + dur * .55 + b); gsap.set(g, { x: -2000 }); }); tl.fromTo(q(el, '.bunga'), { rotation: -120 }, { rotation: 120, duration: dur, ease: 'none', immediateRender: false }, t); } },
    iris: { name: 'Lingkaran menutup lalu membuka', kategori: 'transisi', opsi: 'x,y titik fokus (540,860), warna (plum)', denganTokoh: false, contoh: { x: 540, y: 800 },
      draw({ x = 540, y = 860, warna = LN }) { return `<circle class="c2" cx="${x}" cy="${y}" fill="none" stroke="${W.kuning}" stroke-width="44"/><circle class="c1" cx="${x}" cy="${y}" fill="none" stroke="${warna}" stroke-width="2500"/>${R(-80, -80, 1240, 2080, warna, 0, 'class="penuh"')}`; },
      gerak(tl, el, t, dur, { x = 540, y = 860 }) {
        tampil(tl, el, t, dur, TUTUP); const penuh = q(el, '.penuh'); gsap.set(penuh, { opacity: 0 }); tl.set(penuh, { opacity: 1 }, t + dur * .44).set(penuh, { opacity: 0 }, t + dur * .56); const J = Math.hypot(Math.max(x, 1080 - x), Math.max(y, 1920 - y)) + 60;
        [['.c1', 1250], ['.c2', 6]].forEach(([k, o]) => { const c = q(el, k), a = r => ({ attr: { r: Math.max(0, r + o) } }), f = (r0, r1, s, d, ease) => tl.fromTo(c, a(r0), { ...a(r1), duration: dur * d, ease, immediateRender: false }, t + dur * s); gsap.set(c, a(J)); f(J, 150, 0, .28, 'power2.out'); f(150, 175, .28, .08, 'sine.inOut'); f(175, k === '.c1' ? -12 : -30, .36, .08, 'power2.in'); f(k === '.c1' ? -12 : -30, J, .56, .44, 'power2.in'); });
      } },
    kamboja: { name: 'Bunga kamboja menutup layar', kategori: 'transisi', opsi: 'x,y pusat (540,900)', denganTokoh: false, contoh: {},
      draw({ x = 540, y = 900 }) {
        const f = deret(240, i => { const a = i * Math.PI / 120, r = 52 + 44 * Math.sqrt(Math.abs(Math.cos(2.5 * a))); return `${i ? 'L' : 'M'}${(r * Math.sin(a)).toFixed(1)},${(-r * Math.cos(a)).toFixed(1)}`; }) + 'Z';
        return `<g transform="translate(${x},${y})"><g class="lubang"><path fill-rule="evenodd" d="M-300000,-300000H300000V300000H-300000Z${f}" fill="${W.kuning}"/><path d="${f}" fill="none" stroke="${LN}" stroke-width="3" stroke-linejoin="round"/></g><g class="bunga">${kamboja(0, 0, 1, 1.6)}</g><circle class="inti" fill="${W.kuning}" stroke="${W.oranye}" stroke-width="40"/></g>`;
      },
      gerak(tl, el, t, dur) {
        tampil(tl, el, t, dur, TUTUP); const [b] = q(el, '.bunga'), [c] = q(el, '.inti'), [l] = q(el, '.lubang'), v = { immediateRender: false }; poros([b, l]); gsap.set(b, { scale: .01 }); gsap.set([l, c], { opacity: 0 });
        tl.set(b, { opacity: 1 }, t).fromTo(b, { scale: .01, rotation: -150 }, { scale: 15, rotation: 20, duration: dur * .42, ease: 'power2.in', ...v }, t);
        tl.set(c, { opacity: 1 }, t + dur * .22).fromTo(c, { attr: { r: 0 } }, { attr: { r: 1500 }, duration: dur * .22, ease: 'power2.in', ...v }, t + dur * .22);
        tl.set(b, { opacity: 0 }, t + dur * .43).set(l, { opacity: 1 }, t + dur * .47).set(c, { opacity: 0 }, t + dur * .53).fromTo(l, { scale: .008, rotation: 0 }, { scale: 26, rotation: 80, duration: dur * .45, ease: 'power3.in', ...v }, t + dur * .55);
      } },
    busa: { name: 'Busa sabun naik', kategori: 'transisi', opsi: '-', denganTokoh: false, contoh: {},
      draw() { const r = rnd(4), tepi = y => blob(Array.from({ length: 9 }, (_, i) => [-60 + i * 150, y + (i % 2 ? -1 : 1) * (y ? -50 : 50) + (r() - .5) * 50, (i % 2 ? 150 : 105) + r() * 30]), '#fff', 12); return `<g class="busa">${tepi(0)}${tepi(2560)}${R(-120, 0, 1320, 2560, '#fff')}${deret(34, i => L(20 + (i * 397) % 1060, 90 + (i * 683) % 2400, 1, (R0 => `<circle r="${R0}" fill="${[W.kaca, W.biruMuda, '#ffe3ea'][i % 3]}" opacity=".75"/><path d="M${-R0 * .6},${-R0 * .1}A${R0 * .62},${R0 * .62} 0 0 1 ${-R0 * .1},${-R0 * .6}" fill="none" stroke="#fff" stroke-width="${R0 * .18}" stroke-linecap="round"/>`)(28 + (i * 31) % 74)))}</g>`; },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, TUTUP); const [b] = q(el, '.busa'); gsap.set(b, { y: 2160 }); lewat(tl, b, t, dur, 0, { y: 2160 }, { y: -300 }, { y: -2900 }); tl.fromTo(b, { y: -300 }, { y: -300, duration: dur * .1, immediateRender: false }, t + dur * .45); ayun(tl, q(el, '.i'), t, dur, { scale: 1.16, x: 14 }, .4); } },
    halaman: { name: 'Halaman kertas dibalik', kategori: 'transisi', opsi: '-', denganTokoh: false, contoh: {},
      draw() { const gulung = x => `${R(x - 62, -260, 124, 2440, W.kremTua, 62, st(12))}${R(x - 40, -260, 30, 2440, '#fff', 15, 'opacity=".8"')}`; return `<g class="hal"><g transform="rotate(3 540 960)">${R(-340, -260, 1760, 2440, W.krem, 0)}${line(deret(19, i => `M-300,${20 + i * 104}H1380`), W.biruMuda, 7)}${line('M80,-260V2180', W.merah, 7, .7)}${kamboja(840, 1500, 1.5, 9)}${star(300, 500, 80, W.kuning, 9)}${gulung(-340)}${gulung(1420)}</g></g>`; },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, TUTUP); const [h] = q(el, '.hal'); gsap.set(h, { x: 1700 }); lewat(tl, h, t, dur, 0, { x: 1700, rotation: 7 }, { x: 0, rotation: 0 }, { x: -1720, rotation: -7 }); } },
  };

  /* ================= penekanan ================= */
  const titik = (o, x, y) => [o.x ?? x, o.y ?? y, o.s ?? 1];
  const badge = ok => ({ name: ok ? 'Centang' : 'Silang', kategori: 'penekanan', opsi: 'x,y (780,420), s', contoh: { x: 780, y: 420, s: 1.4 },
    draw(o) { return L(...titik(o, 780, 420), cap(ok)); },
    gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.m'), t, { scale: .01, rotation: -30 }, .5, 0, 'back.out(2)'); gambar(tl, q(el, '.gores'), t + .2, .25, .14); ayun(tl, q(el, '.i'), t, dur, { scale: 1.06, rotation: ok ? 3 : -4 }, .6); } });
  const tanda = (h, name, warna) => ({ name, kategori: 'penekanan', opsi: 'x,y (770,420), s, warna', contoh: { x: 760, y: 420 },
    draw(o) { return (h === '?' ? [[-150, 60, .55, -14], [0, 0, 1, 6], [140, 50, .62, 18]] : [[-66, 20, .8, -10], [66, 0, 1, 10]]).map(([a, b, k, r]) => { const [x, y, s] = titik(o, 770, 420); return L(x + a * s, y + b * s, s * k, `<g transform="rotate(${r})">${huruf(h, 0, 12, 250, LN, besarGaris(36))}${huruf(h, 0, 0, 250, o.warna || warna, besarGaris(34))}</g>`); }).join(''); },
    gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.m'), t, { scale: .01, y: 90, rotation: -25 }, .5, .1, 'back.out(2)'); ayun(tl, q(el, '.i'), t, dur, { y: -16, rotation: 6 }, .55); } });
  const penekanan = {
    panah: { name: 'Panah melengkung', kategori: 'penekanan', opsi: 'x,y ke x2,y2; lengkung (.28, minus = sisi lain), warna (kuning)', contoh: { x: 200, y: 360, x2: 480, y2: 800 },
      draw({ x = 200, y = 360, x2 = 480, y2 = 800, lengkung = .28, warna = W.kuning }) {
        const dx = x2 - x, dy = y2 - y, cx = (x + x2) / 2 - dy * lengkung, cy = (y + y2) / 2 + dx * lengkung, a = Math.atan2(y2 - cy, x2 - cx), bx = x2 - 50 * Math.cos(a), by = y2 - 50 * Math.sin(a);
        return `<g class="dorong">${dobel(`M${x},${y}Q${cx},${cy} ${bx},${by}`, warna, 20)}<g transform="translate(${x2},${y2}) rotate(${a * 180 / Math.PI})"><g class="m"><path d="M0,0L-84,-56Q-66,0-84,56Z" fill="${warna}" ${st(11)}/></g></g></g>`;
      },
      gerak(tl, el, t, dur, { x = 200, y = 360, x2 = 480, y2 = 800 }) { tampil(tl, el, t, dur, { susut: false }); gambar(tl, q(el, '.gores'), t, .42); masuk(tl, q(el, '.m'), t + .32, { scale: .01 }, .35, 0, 'back.out(2.4)'); const d = Math.hypot(x2 - x, y2 - y) || 1; ayun(tl, q(el, '.dorong'), t + .7, Math.max(.3, dur - .7), { x: (x - x2) / d * 20, y: (y - y2) / d * 20 }, .4); } },
    lingkari: { name: 'Lingkaran tangan', kategori: 'penekanan', opsi: 'x,y pusat (540,860), rx (230), ry (150), warna (merah)', contoh: { x: 540, y: 900, rx: 260, ry: 210 },
      draw({ x = 540, y = 860, rx = 230, ry = 150, warna = W.merah }) { const d = deret(49, i => { const a = -2.2 + i / 48 * Math.PI * 2.28, k = .95 + i / 48 * .13 + Math.sin(a * 2) * .015; return `${i ? 'L' : 'M'}${(rx * k * Math.cos(a)).toFixed(1)},${(ry * k * Math.sin(a)).toFixed(1)}`; }); return L(x, y, 1, `<g transform="rotate(-4)">${dobel(d, warna, 15)}</g>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); gambar(tl, q(el, '.gores'), t, .5, 0, 'power1.inOut'); ayun(tl, q(el, '.i'), t, dur, { scale: 1.035, rotation: 1.5 }, .45); } },
    centang: badge(true), silang: badge(false),
    kilau: { name: 'Bintang kilau', kategori: 'penekanan', opsi: 'x,y (540,860), r jarak (240), s, warna', contoh: { x: 540, y: 860, r: 300 },
      draw(o) { const [x, y, s] = titik(o, 540, 860), r = o.r ?? 240; return [[-150, 1, 1.3], [-52, .95, 1], [14, 1.05, .8], [62, .98, 1.4], [160, 1.04, .85], [-98, 1.18, .7]].map(([a, k, z]) => L(x + r * k * Math.cos(a * Math.PI / 180), y + r * k * Math.sin(a * Math.PI / 180), s * z, bintang(o.warna))).join(''); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); q(el, '.m').forEach((m, i) => masuk(tl, [m], t + i * .08, { scale: .01, rotation: -90 }, .4, 0, 'back.out(2.4)')); q(el, '.i').forEach((e, i) => ayun(tl, [e], t + .3 + i * .1, Math.max(.3, dur - .3 - i * .1), { scale: .25, rotation: 40 }, .42 + i % 3 * .08)); } },
    sorot: { name: 'Cahaya berputar (taruh di belakang benda)', kategori: 'penekanan', opsi: 'x,y (540,760), r (620), warna (#fff0b8)', contoh: { x: 540, y: 760 },
      draw({ x = 540, y = 760, r = 620, warna = '#fff0b8' }) { return L(x, y, 1, `${glow(0, 0, r * 1.05, warna, .75)}<g class="putar">${deret(12, i => `<path transform="rotate(${i * 30})" d="M-14,-60L${-r * .13},${-r}Q0,${-r * 1.07} ${r * .13},${-r}L14,-60Z" fill="${warna}" opacity="${i % 2 ? .5 : .8}"/>`)}</g>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.m'), t, { scale: .2, opacity: 0 }, .5, 0, 'back.out(1.3)'); const p = q(el, '.putar'); poros(p); tl.fromTo(p, { rotation: 0 }, { rotation: 16 * dur, duration: dur, ease: 'none', immediateRender: false }, t); ayun(tl, q(el, '.i'), t, dur, { scale: 1.05 }, .8); } },
    hati: { name: 'Hati naik', kategori: 'penekanan', opsi: 'x,y asal (540,700), s, n (8)', contoh: { x: 740, y: 760 },
      draw(o) { const [x, y, s] = titik(o, 540, 700); return `<g transform="translate(${x},${y}) scale(${s})">${deret(o.n ?? 8, i => `<g class="naik">${L(((i * 53) % 150) - 75, 0, .7 + (i * 37 % 60) / 80, `<path d="${HATI}" fill="${[W.merah, W.kuning, W.merahTua][i % 3]}" ${st(9)}/><path d="M-30,-18Q-30,-34-20,-36" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`)}</g>`)}</g>`; },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, { susut: false }); const N = q(el, '.naik'); N.forEach((g, i) => { const d = 1.7, m = q(g, '.m'); gsap.set(m, { scale: .01 }); for (let a = t + i * d / N.length; a < t + dur; a += d) tl.fromTo(g, { y: 0 }, { y: -430, duration: d, ease: 'sine.out', immediateRender: false }, a).fromTo(m, { scale: .01 }, { scale: 1, duration: .35, ease: 'back.out(2)', immediateRender: false }, a).to(m, { scale: .01, duration: .3, ease: 'power2.in' }, a + d - .32); }); ayun(tl, q(el, '.i'), t, dur, { x: 24, rotation: 14 }, .5); } },
    konfeti: { name: 'Konfeti', kategori: 'penekanan', opsi: 'x,y asal (540,900), n (46)', contoh: { x: 540, y: 900 },
      draw({ x = 540, y = 900, n = 46 }) { return `<g transform="translate(${x},${y})">${deret(n, i => `<g class="k"><g class="m"><g class="i">${i % 9 === 8 ? kamboja(0, 0, .48, 6) : i % 3 === 0 ? `<circle r="22" fill="${W.kuning}" ${st(7)}/>` : R(-20, -30, 40, 60, [W.merah, W.toska, W.kuning, W.biru, W.ungu][i % 5], 7, st(6))}</g></g></g>`)}</g>`; },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur, { susut: false }); const r = rnd(21), v = { immediateRender: false }; q(el, '.k').forEach(g => { const m = q(g, '.m'), i = q(g, '.i'), d = r() * .12, x = (r() - .5) * 1100, h = -300 - r() * 620, u = .5 + r() * .25, j = 1.5 + r() * .9; gsap.set(m, { opacity: 0 }); tl.set(m, { opacity: 1 }, t + d).fromTo(g, { x: 0 }, { x, duration: u + j, ease: 'power4.out', ...v }, t + d).fromTo(m, { y: 0, rotation: 0 }, { y: h, rotation: 200 * (r() - .5), duration: u, ease: 'power2.out', ...v }, t + d).to(m, { y: 1250, rotation: 700 * (r() - .5), duration: j, ease: 'sine.in' }, t + d + u); const n = Math.ceil((u + j) / .22); tl.fromTo(i, { scaleX: 1 }, { scaleX: -.9, duration: .22, repeat: n, yoyo: true, ease: 'sine.inOut', ...v }, t + d); }); } },
    tandatanya: tanda('?', 'Tanda tanya', W.kuning), tandaseru: tanda('!', 'Tanda seru', W.merah),
  };

  /* ================= percakapan ================= */
  const percakapan = {
    balon: { name: 'Balon bicara', kategori: 'percakapan', opsi: "teks, x,y = ujung ekor di dekat mulut (540,600), s, arah 'kiri'/'kanan' letak tokoh terhadap balon, lebar (640)", contoh: { teks: 'Eh, kamu udah ganti <b>spons</b> cuci piring belum bulan ini?', x: 640, y: 640, arah: 'kiri' },
      draw(o) {
        const [x, y, s] = titik(o, 540, 600), f = muat(o.teks, (o.lebar ?? 640) - 100, 62, 6, 430), w = Math.max(210, f.w + 100), h = Math.max(130, f.h + 76), k = o.arah === 'kanan' ? -1 : 1;
        const cx = (jepit(x + k * (w / 2 - 110) * s, 50 + w / 2 * s, 1030 - w / 2 * s) - x) / s, a = cx - w / 2, b = cx + w / 2, B = -72, T = B - h, r = Math.min(64, h / 2), e = jepit(k * 26, a + r + 4, b - r - 70);
        const d = `M${a + r},${T}H${b - r}Q${b},${T} ${b},${T + r}V${B - r}Q${b},${B} ${b - r},${B}H${e + 66}Q${e + 40},${B + 44} 0,0Q${e - 6},${B + 34} ${e},${B}H${a + r}Q${a},${B} ${a},${B - r}V${T + r}Q${a},${T} ${a + r},${T}Z`;
        return L(x, y, s, `<path transform="translate(0,12)" d="${d}" fill="${LN}" ${st(11)}/><path d="${d}" fill="#fff" ${st(11)}/>${tulis(cx, B - h / 2, f)}`);
      },
      gerak(tl, el, t, dur, o) { tampil(tl, el, t, dur); masuk(tl, q(el, '.m'), t, { scale: .01, rotation: o.arah === 'kanan' ? 14 : -14 }, .45); masuk(tl, q(el, '.baris'), t + .16, { opacity: 0, y: 24 }, .3, .07, 'power2.out'); ayun(tl, q(el, '.i'), t, dur, { rotation: 1.1, scale: 1.015 }, .9); } },
    pikiran: { name: 'Balon pikiran', kategori: 'percakapan', opsi: 'teks, atau isi = SVG berpusat di 0,0 (kira-kira 300x240); x,y = titik di dekat kepala (620,600), s, arah kiri/kanan', contoh: { teks: 'Kok handukku bau apek terus ya', x: 640, y: 640 },
      draw(o) {
        const [x, y, s] = titik(o, 620, 600), f = o.isi ? { w: 300, h: 240 } : muat(o.teks, 430, 58, 6, 340), w = Math.max(280, f.w + 130), h = Math.max(190, f.h + 110), k = o.arah === 'kanan' ? -1 : 1, W2 = w / 2 + 50;
        const cx = (jepit(x + k * w * .3 * s, 50 + W2 * s, 1030 - W2 * s) - x) / s, cy = -150 - h / 2, n = Math.round((w + h) / 78);
        const c = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [cx + Math.cos(a) * w * .42, cy + Math.sin(a) * h * .4, h * .13 + 44 + i % 2 * 12]; });
        return `${[[0, 0, 15], [k * 26, -44, 24]].map(([a, b, r]) => L(x + a * s, y + b * s, s, blob([[0, 0, r]], '#fff', 10), 'tp')).join('')}${L(x, y, s, `<g transform="translate(0,12)">${c.map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r + 5}" fill="${LN}"/>`).join('')}</g>${blob(c, '#fff')}<ellipse cx="${cx}" cy="${cy}" rx="${w * .46}" ry="${h * .46}" fill="#fff"/><g transform="translate(${cx},${cy})">${o.isi || tulis(0, 0, f)}</g>`, 'aw')}`;
      },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.tp'), t, { scale: .01 }, .3, .12); masuk(tl, q(el, '.aw'), t + .24, { scale: .01 }, .5); masuk(tl, q(el, '.baris'), t + .42, { opacity: 0, y: 20 }, .3, .08, 'power2.out'); ayun(tl, q(el, '.i'), t, dur, { y: -10, scale: 1.02 }, .9); } },
    chat: { name: 'Layar chat', kategori: 'percakapan', opsi: "pesan [['aku','..'],['dia','..']], nama (Sekar), x,y pusat (540,740), s; semua pesan muncul dalam 70% durasi", contoh: { nama: 'Raka', pesan: [['dia', 'Kar, sprei kamu dicuci tiap berapa lama?'], ['aku', 'Hmm... <b>sebulan</b> sekali?'], ['dia', 'HAH'], ['aku', 'Emangnya kenapa sih? Kan masih kelihatan bersih banget']] },
      draw(o) {
        let y = 0; const isi = (o.pesan || []).map(([siapa, p]) => { const f = muat(p, 500, 46, 8), w = Math.max(120, f.w + 76), h = f.h + 48, me = siapa === 'aku', c = y + h / 2; y += h + 30; return { f, w, h, me, c }; });
        const H = Math.max(420, y + 56), z = Math.min(1, 830 / H), hh = H * z, B = 150, T = -(hh + B) / 2, w = 800;
        return L(...titik(o, 540, 740), `${kartu(w, hh + B, W.krem, 60)}<path d="M${-w / 2 + 6},${T + B}V${T + 60}Q${-w / 2 + 6},${T + 6} ${-w / 2 + 60},${T + 6}H${w / 2 - 60}Q${w / 2 - 6},${T + 6} ${w / 2 - 6},${T + 60}V${T + B}Z" fill="${W.toska}"/>${line(`M${-w / 2 + 6},${T + B}H${w / 2 - 6}`, LN, 9)}<circle cx="-306" cy="${T + 78}" r="48" fill="#fff" ${st(8)}/>${kamboja(-306, T + 78, .42, 5)}${tulis(-232, T + 62, muat(o.nama || 'Sekar', 480, 48, 1), { warna: '#fff', rata: 'kiri', garis: 12 })}<circle cx="-222" cy="${T + 113}" r="9" fill="${W.hijau}" ${st(5)}/>${tulis(-202, T + 113, muat('online', 200, 28, 1), { warna: '#fff', rata: 'kiri' })}
          <g transform="translate(0,${T + B + 38}) scale(${z})">${isi.map(b => { const e = b.me ? 1 : -1, x = e * (365 / z - (z < 1 ? 30 : 20)), bub = (w, h, isi) => `<path d="M0,${h / 2}H${-e * (w - 34)}q${-e * 34},0 ${-e * 34},-34V${-h / 2 + 34}q0,-34 ${e * 34},-34H${-e * 34}q${e * 34},0 ${e * 34},34V${h / 2 - 20}Q${e * 2},${h / 2 - 4} ${e * 16},${h / 2}Z" fill="${b.me ? W.biruMuda : '#fff'}" ${st(8)}/>${isi}`;
            return `<g transform="translate(${x},${b.c})"><g class="ketik" data-aku="${+b.me}">${bub(150, 78, [0, 1, 2].map(i => `<circle class="tt" cx="${-e * (43 + i * 32)}" cy="0" r="10" fill="${LN}"/>`).join(''))}</g><g class="m pesan">${bub(b.w, b.h, tulis(-e * b.w / 2, 0, b.f))}</g></g>`; }).join('')}</g>`);
      },
      gerak(tl, el, t, dur) {
        tampil(tl, el, t, dur); masuk(tl, luar(el), t, { y: 160, scale: .7, opacity: 0 }, .45, 0, 'back.out(1.4)');
        const P0 = q(el, '.pesan'), K = q(el, '.ketik'), d = Math.max(.05, (dur * .7 - .25) / P0.length); poros(K);
        P0.forEach((p, i) => { const a = t + .25 + i * d, tik = K[i].dataset.aku === '0' ? d * .6 : 0; gsap.set(K[i], { opacity: 0 });
          if (tik) { tl.set(K[i], { opacity: 1 }, a).fromTo(K[i], { scale: .3 }, { scale: 1, duration: Math.min(.2, tik / 2), ease: 'back.out(2)', immediateRender: false }, a).set(K[i], { opacity: 0 }, a + tik); q(K[i], '.tt').forEach((c, j) => tl.fromTo(c, { y: 6 }, { y: -9, duration: .16, repeat: Math.ceil(tik / .16), yoyo: true, ease: 'sine.inOut', immediateRender: false }, a + j * .05)); }
          masuk(tl, [p], a + tik, { scale: .01 }, Math.min(.35, d)); });
        ayun(tl, luar(el).map(m => m.children[0]), t, dur, { y: -7, rotation: .5 }, 1.1);
      } },
    notif: { name: 'Notifikasi', kategori: 'percakapan', opsi: 'judul, teks, ikon = SVG berpusat di 0,0 (sekitar 90x90), x,y pusat (540,300), s', contoh: { judul: 'Paket kamu sampai', teks: 'Kurir sudah di depan kos, tolong diambil ya' },
      draw(o) { const f = muat(o.judul, 600, 50, 1), g = muat(o.teks, 600, 40, 3, 130), h = Math.max(170, f.h + g.h + 60), a = -h / 2 + 32; return L(...titik(o, 540, 300), `${kartu(850, h, W.krem, 52)}<g transform="translate(-330,0)"><g class="ikon">${R(-58, -58, 116, 116, o.ikon ? '#fff' : W.merah, 32, st(9))}${o.ikon || kamboja(0, 2, .5, 6)}</g></g>${tulis(-240, a + f.h / 2, f, { rata: 'kiri' })}${tulis(-240, a + f.h + 4 + g.h / 2, g, { rata: 'kiri', warna: W.abuTua })}`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.m'), t, { y: -560 }, .55, 0, 'back.out(1.3)'); const k = q(el, '.ikon'); poros(k); tl.fromTo(k, { rotation: -13 }, { rotation: 13, duration: .08, repeat: 7, yoyo: true, ease: 'sine.inOut', immediateRender: false }, t + .4).to(k, { rotation: 0, duration: .2 }, t + 1.04); ayun(tl, q(el, '.i'), t, dur, { y: -8 }, .9); } },
  };

  /* ================= explainer ================= */
  const penjelas = {
    judul: { name: 'Kartu judul', kategori: 'explainer', opsi: 'teks dengan satu <b>kata kunci</b>, x,y pusat (540,380), s', contoh: { teks: 'Kenapa handuk bikin <b>jerawatan?</b>' },
      draw(o) { const f = muat(o.teks, 740, 112, 3, 330), w = Math.max(420, f.w + 120), h = f.h + 90; return L(...titik(o, 540, 380), `${kartu(w, h, W.krem, 56)}${tulis(0, 0, f)}<g transform="translate(${-w / 2 + 14},${h / 2 - 8})"><g class="hias">${kamboja(0, 0, .72, 8)}</g></g><g transform="translate(${w / 2 - 20},${-h / 2 + 10})"><g class="hias">${kamboja(0, 0, .55, 8)}</g></g>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.m'), t, { scale: .3, rotation: -8, opacity: 0 }, .5, 0, 'back.out(1.8)'); masuk(tl, q(el, '.baris'), t + .14, { opacity: 0, y: 40 }, .38, .1); const h = q(el, '.hias'); poros(h); masuk(tl, h, t + .35, { scale: .01 }, .5, .12); tl.fromTo(h, { rotation: -60 }, { rotation: -60 + 40 * dur, duration: dur, ease: 'none', immediateRender: false }, t); ayun(tl, q(el, '.i'), t, dur, LAYANG); } },
    langkah: { name: 'Langkah bernomor', kategori: 'explainer', opsi: 'no, teks, x,y pusat (540,360), s', contoh: { no: 1, teks: 'Basahi muka pakai air <b>suhu ruang</b>' },
      draw(o) { const f = muat(o.teks, 580, 72, 5, 310), w = f.w + 230, h = Math.max(180, f.h + 80); return L(...titik(o, 540, 360), `${kartu(w, h, W.krem, 52)}${tulis(70, 0, f)}<g transform="translate(${-w / 2 + 40},0)"><g class="m no"><circle cy="12" r="96" fill="${LN}" ${st(11)}/><circle r="96" fill="${W.kuning}" ${st(11)}/><path d="M-66,-22A70,70 0 0 1 -24,-66" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".8"/>${huruf(o.no ?? 1, 0, 0, String(o.no ?? 1).length > 1 ? 104 : 132)}</g></g>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, luar(el), t, { x: -760, opacity: 0 }, .5, 0, 'back.out(1.2)'); masuk(tl, q(el, '.no'), t + .22, { scale: .01, rotation: -160 }, .55, 0, 'back.out(1.8)'); masuk(tl, q(el, '.baris'), t + .3, { opacity: 0, y: 30 }, .3, .09, 'power2.out'); ayun(tl, q(el, '.i'), t, dur, LAYANG); } },
    daftar: { name: 'Daftar centang', kategori: 'explainer', opsi: 'isi = array teks (2-6), judul opsional, silang: true untuk daftar larangan, x,y pusat (540,720), s; semua baris muncul dalam 60% durasi', contoh: { judul: 'Isi tas mandi', isi: ['Sabun cair', 'Handuk kecil khusus muka', 'Sikat gigi & odol', 'Sandal anti licin supaya tidak kepeleset'] },
      draw(o) {
        const J = o.judul ? muat(o.judul, 640, 72, 1) : { h: 0 }, r = (o.isi || []).map(x => muat(x, 570, 58, 4, 170)), a = J.h ? J.h + 56 : 16; let y = a; const c = r.map(f => { const h = Math.max(112, f.h + 34), k = y + h / 2; y += h; return k; });
        const H = y + 50, [px, py, ps] = titik(o, 540, 720), z = Math.min(1, 960 / H);
        return L(px, py, ps * z, `${kartu(800, H, W.krem, 60)}<g transform="translate(0,${-H / 2 + 24})">${J.h ? `${tulis(0, J.h / 2 + 14, J)}${line(`M-320,${J.h + 32}H320`, W.kremTua, 9)}` : ''}${r.map((f, i) => `<g transform="translate(0,${c[i]})"><g class="m baru"><g transform="translate(-305,0)"><g class="m bulat">${cap(!o.silang, .62)}</g></g>${tulis(-230, 0, f, { rata: 'kiri' })}</g></g>`).join('')}</g>`);
      },
      gerak(tl, el, t, dur, o) { tampil(tl, el, t, dur); masuk(tl, luar(el), t, { scale: .6, y: 90, opacity: 0 }, .45, 0, 'back.out(1.5)'); const B = q(el, '.baru'), d = Math.max(.08, (dur * .6 - .25) / Math.max(1, B.length)); B.forEach((b, i) => { const a = t + .25 + i * d; masuk(tl, [b], a, { x: -70, opacity: 0 }, .32, 0, 'power3.out'); masuk(tl, q(b, '.bulat'), a + .06, { scale: .01 }, .4, 0, 'back.out(2.2)'); gambar(tl, q(b, '.gores'), a + .2, .22, .1); }); ayun(tl, q(el, '.i'), t, dur, { y: -8, rotation: .5 }); } },
    versus: { name: 'Bandingkan dua hal', kategori: 'explainer', opsi: 'kiri/kanan {judul, isi}; isi = teks atau SVG berpusat di 0,0 (muat 300x430); x,y pusat (540,740), s', contoh: { kiri: { judul: 'Spons lama', isi: 'Bau, lembek, dan jadi sarang kuman' }, kanan: { judul: 'Spons baru', isi: kamboja(0, 0, 1.6, 9) } },
      draw(o) { const s = (v = {}, x, c, k) => `<g transform="translate(${x},0)"><g class="m ${k}">${kartu(396, 820, W.krem, 52)}<path d="M-192,-246V-358Q-192,-404-146,-404H146Q192,-404 192,-358V-246Z" fill="${c}"/>${line('M-192,-246H192', LN, 9)}${tulis(0, -325, muat(v.judul, 330, 60, 2, 126), { warna: '#fff', garis: 14 })}<g transform="translate(0,125)"><g class="i">${isian(v.isi, 300, 60, 6, 430)}</g></g></g></g>`; return L(...titik(o, 540, 740), `${s(o.kiri, -213, W.merah, 'kr')}${s(o.kanan, 213, W.toska, 'kn')}<g transform="translate(0,-165)"><g class="m vs">${star(0, 10, 104, LN, 12)}${star(0, 0, 104, W.kuning, 11)}${huruf('VS', 0, 5, 60)}</g></g>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.kr'), t, { x: -700, rotation: -9 }, .55, 0, 'back.out(1.2)'); masuk(tl, q(el, '.kn'), t + .08, { x: 700, rotation: 9 }, .55, 0, 'back.out(1.2)'); masuk(tl, q(el, '.vs'), t + .42, { scale: .01, rotation: -140 }, .55, 0, 'back.out(2)'); ayun(tl, q(el, '.m .i'), t, dur, { y: -9, rotation: 1 }); } },
    mitosfakta: { name: 'Cap mitos atau fakta', kategori: 'explainer', opsi: "jenis 'mitos'/'fakta', teks, x,y pusat (540,420), s; cap jatuh di detik ke-.55", contoh: { jenis: 'mitos', teks: 'Cuci muka makin sering makin bersih' },
      draw(o) { const ok = o.jenis === 'fakta', f = muat(o.teks, 700, 76, 5, 300), h = f.h + 210, c = ok ? W.toska : W.merah; return L(...titik(o, 540, 420), `${kartu(840, h, W.krem, 56)}${tulis(0, -56, f)}<g transform="translate(190,${h / 2 - 22}) rotate(-7)"><g class="m cap">${R(-240, -72, 480, 144, LN, 34, `transform="translate(0,12)" ${st(12)}`)}${R(-240, -72, 480, 144, c, 34, st(12))}${R(-222, -54, 444, 108, 'none', 22, 'stroke="#fff" stroke-width="6"')}<g transform="translate(-160,0)">${ok ? goresan(CENTANG, '#fff', 19) : SILANG.map(d => goresan(d, '#fff', 19)).join('')}</g>${tulis(38, 0, muat(ok ? 'FAKTA' : 'MITOS', 290, 88, 1), { warna: '#fff', garis: 16 })}</g></g>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); const [m] = luar(el), a = t + Math.min(.55, dur * .4); masuk(tl, [m], t, { scale: .3, opacity: 0 }, .42); masuk(tl, q(el, '.baris'), t + .12, { opacity: 0, y: 30 }, .3, .08, 'power2.out'); masuk(tl, q(el, '.cap'), a, { scale: 3, opacity: 0, rotation: 16 }, .2, 0, 'power3.in'); gambar(tl, q(el, '.gores'), a + .2, .2, .1); tl.fromTo(m, { y: 16 }, { y: 0, duration: .5, ease: 'elastic.out(1.2,.35)', immediateRender: false }, a + .2); ayun(tl, q(el, '.i'), t, dur, LAYANG); } },
    angka: { name: 'Angka menghitung naik', kategori: 'explainer', opsi: "nilai, satuan ('%', ' jam', atau 'Rp' di depan), teks, x,y pusat (540,400), s; selesai di 45% durasi", contoh: { nilai: 70, satuan: '%', teks: 'orang lupa ganti sikat gigi' },
      draw(o) { const v = +o.nilai || 0, s = satuan(v, o.satuan, desimal(o.nilai ?? 0)), n = muat(s, 660, 230, 1), f = muat(o.teks, 660, 60, 2), h = n.u * 1.1 + f.h + (f.h ? 116 : 90); return L(...titik(o, 540, 400), `${kartu(Math.max(460, n.w + 130, f.w + 130), h, W.krem, 60)}<g transform="translate(0,${-h / 2 + 44 + n.u * .55})"><g class="m nilai">${huruf(s, 0, n.u * .045, n.u, LN, besarGaris(n.u * .11))}${huruf(s, 0, 0, n.u, W.kuning, besarGaris(n.u * .105))}</g></g>${tulis(0, h / 2 - 40 - f.h / 2, f)}`); },
      gerak(tl, el, t, dur, o) { tampil(tl, el, t, dur); masuk(tl, luar(el), t, { scale: .3, opacity: 0 }, .45); const des = desimal(o.nilai ?? 0), d = Math.max(.2, dur * .45 - .1), v = q(el, '.nilai'); q(el, '.nilai text').forEach(n => hitung(tl, n, t + .1, d, 0, +o.nilai || 0, x => satuan(x, o.satuan, des))); masuk(tl, q(el, '.baris'), t + .25, { opacity: 0, y: 30 }, .3, .1, 'power2.out'); tl.fromTo(v, { scale: 1.18 }, { scale: 1, duration: .5, ease: 'elastic.out(1.1,.4)', immediateRender: false }, t + .1 + d); ayun(tl, q(el, '.i'), t, dur, LAYANG); } },
    batang: { name: 'Grafik batang', kategori: 'explainer', opsi: "data [['nama', nilai]] (2-5), judul opsional, satuan, x,y pusat (540,720), s; nilai terbesar berwarna kuning", contoh: { judul: 'Kuman per benda', satuan: ' rb', data: [['Spons dapur', 320], ['HP', 140], ['Dudukan toilet', 45]] },
      draw(o) {
        const D = o.data || [], mx = Math.max(...D.map(d => +d[1]), 1e-9), J = o.judul ? muat(o.judul, 660, 68, 1) : { h: 0 }, a = J.h ? J.h + 50 : 24, H = a + D.length * 160 + 40, [x, y, s] = titik(o, 540, 720), z = Math.min(1, 960 / H), lb = Math.max(...D.map(d => lebar(satuan(+d[1], o.satuan, desimal(d[1]))))) * 50, P0 = 690 - Math.min(300, lb) - 20;
        return L(x, y, s * z, `${kartu(800, H, W.krem, 60)}<g transform="translate(0,${-H / 2 + 24})">${J.h ? tulis(0, J.h / 2 + 12, J) : ''}${D.map(([n, v], i) => { const w = Math.max(56, P0 * v / mx), t = satuan(+v, o.satuan, desimal(v)); return `<g transform="translate(-345,${a + i * 160})"><g class="m bar">${tulis(4, 32, muat(n, 680, 46, 1), { rata: 'kiri' })}${R(0, 66, P0, 64, W.kremTua, 32)}<rect class="isi" data-w="${w}" y="66" width="${w}" height="64" rx="32" fill="${+v === mx ? W.kuning : [W.toska, W.merah, W.biru, W.hijau][i % 4]}" ${st(9)}/>${line(`M30,84H${Math.max(31, w - 40)}`, '#fff', 8, .6)}<g transform="translate(${P0 + 24},98)"><g class="m nil">${tulis(0, 0, muat(t, 300, 50, 1), { rata: 'kiri' })}</g></g></g></g>`; }).join('')}</g>`);
      },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, luar(el), t, { scale: .5, opacity: 0 }, .45, 0, 'back.out(1.5)'); q(el, '.bar').forEach((b, i) => { const a = t + .25 + i * .14, [r] = q(b, '.isi'), k = q(b, 'path'), w = +r.dataset.w, d = Math.min(.7, dur * .35); masuk(tl, [b], a, { opacity: 0, x: -40 }, .25, 0, 'power2.out'); gsap.set(r, { attr: { width: 56 } }); gsap.set(k, { opacity: 0 }); tl.fromTo(r, { attr: { width: 56 } }, { attr: { width: w }, duration: d, ease: 'back.out(1.1)', immediateRender: false }, a + .1).to(k, { opacity: .6, duration: .15 }, a + d); masuk(tl, q(b, '.nil'), a + d * .7, { scale: .01 }, .35); }); ayun(tl, q(el, '.i'), t, dur, { y: -8, rotation: .5 }); } },
    kaca: { name: 'Kaca pembesar', kategori: 'explainer', opsi: 'isi = SVG berpusat di 0,0 (lingkaran jari-jari 210), latar warna lensa, x,y pusat (540,560), s', contoh: { isi: `${R(-340, -340, 680, 680, '#ebb488')}${blob([[-70, -40, 46], [80, 50, 60]], W.hijau, 10)}${star(60, -100, 44, W.kuning)}` },
      draw(o) { const c = id('kc'); return L(...titik(o, 540, 560), `<path d="M165,165L330,330" stroke="${LN}" stroke-width="84" stroke-linecap="round"/><path d="M165,165L330,330" stroke="${W.merah}" stroke-width="60" stroke-linecap="round"/><path d="M205,190L320,305" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".5"/><circle cy="12" r="232" fill="${LN}"/><clipPath id="${c}"><circle r="212"/></clipPath><circle r="214" fill="${o.latar || W.kaca}"/><g clip-path="url(#${c})"><g class="dalam">${o.isi || ''}</g></g><circle r="222" fill="none" stroke="${LN}" stroke-width="42"/><circle r="222" fill="none" stroke="${W.kuning}" stroke-width="20"/><path d="M-168,-50A176,176 0 0 1 -50,-168" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".85"/><path d="M-176,2v6" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" opacity=".85"/>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.m'), t, { x: 500, y: 700, rotation: 50, scale: .5 }, .6, 0, 'back.out(1.2)'); const d = q(el, '.dalam'); poros(d); tl.fromTo(d, { scale: .75 }, { scale: 1, duration: .7, ease: 'back.out(1.5)', immediateRender: false }, t + .3).to(d, { scale: 1.08, duration: Math.max(.1, dur - 1), ease: 'none' }, t + 1); ayun(tl, q(el, '.i'), t, dur, { x: 12, y: -12, rotation: 1.6 }, .85); } },
    label: { name: 'Label penunjuk', kategori: 'explainer', opsi: 'teks, x,y titik yang ditunjuk, x2,y2 letak label (default di atas kanan)', contoh: { teks: 'Tahi lalat Sekar', x: 480, y: 920, x2: 300, y2: 560 },
      draw(o) { const x = o.x ?? 540, y = o.y ?? 860, f = muat(o.teks, 400, 54, 2), w = f.w + 72, h = f.h + 40, X = jepit(o.x2 ?? x + 200, 45 + w / 2, 1035 - w / 2), Y = o.y2 ?? y - 240; return `${dobel(`M${x},${y}L${X},${Y}`, '#fff', 9)}${L(x, y, 1, `<circle r="24" fill="#fff" ${st(9)}/><circle r="10" fill="${W.merah}"/>`, 'ttk')}${L(X, Y, 1, `${kartu(w, h, '#fff', 34)}${tulis(0, 0, f)}`, 'lb')}`; },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.ttk'), t, { scale: .01 }, .3, 0, 'back.out(2.5)'); gambar(tl, q(el, '.gores'), t + .14, .28); masuk(tl, q(el, '.lb'), t + .34, { scale: .01 }, .42); ayun(tl, q(el, '.ttk .i'), t, dur, { scale: 1.3 }, .4); ayun(tl, q(el, '.lb .i'), t, dur, { rotation: 1.4, scale: 1.02 }, .8); } },
    prosesmenit: { name: 'Timer berjalan', kategori: 'explainer', opsi: "menit, satuan ('menit'), teks opsional, x,y pusat (540,480), s; penuh di 85% durasi", contoh: { menit: 15, teks: 'Diamkan dulu' },
      draw(o) { const n = o.menit ?? 5, f = o.teks ? muat(o.teks, 560, 60, 1) : null; return L(...titik(o, 540, 480), `${R(-34, -300, 68, 60, W.merah, 14, st(11))}${R(-62, -326, 124, 44, W.merah, 20, st(11))}<circle cy="14" r="250" fill="${LN}" ${st(11)}/><circle r="250" fill="${W.krem}" ${st(11)}/><circle r="196" fill="none" stroke="${W.kremTua}" stroke-width="44"/><path class="putar" ${jejak} d="M0,-196A196,196 0 1 1 -.1,-196" fill="none" stroke="${W.toska}" stroke-width="44"/>${deret(12, i => `<g transform="rotate(${i * 30})">${line('M0,-212V-196', LN, i % 3 ? 5 : 9, .55)}</g>`)}<g class="jarum"><circle cy="-196" r="31" fill="${W.kuning}" ${st(10)}/></g><g class="nilai">${huruf(n, 0, -22, String(n).length > 2 ? 120 : 160)}</g>${huruf(o.satuan || 'menit', 0, 84, 48, W.abuTua)}${f ? `<g transform="translate(0,350)">${kartu(f.w + 90, 112, W.kuning, 46)}${tulis(0, 0, f)}</g>` : ''}`); },
      gerak(tl, el, t, dur, o) { tampil(tl, el, t, dur); masuk(tl, q(el, '.m'), t, { scale: .01, rotation: -20 }, .5); const d = Math.max(.2, dur * .85 - .3), a = t + .3, j = q(el, '.jarum'), v = { duration: d, ease: 'power1.inOut', immediateRender: false }, p = q(el, '.putar'); poros(j); gsap.set(p, { attr: { 'stroke-dashoffset': 1 } }); tl.fromTo(p, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, ...v }, a).fromTo(j, { rotation: 0 }, { rotation: 360, ...v }, a); hitung(tl, q(el, '.nilai text')[0], a, d, 0, o.menit ?? 5, x => String(Math.round(x)), 'power1.inOut'); ayun(tl, q(el, '.i'), t, dur, { rotation: 2, y: -8 }, .7); tl.fromTo(q(el, '.m'), { rotation: -5 }, { rotation: 5, duration: .05, repeat: Math.max(1, Math.round(dur * .1 / .05)), yoyo: true, immediateRender: false }, a + d); } },
  };

  /* ================= produk ================= */
  const produk = {
    fotoproduk: { name: 'Bingkai foto produk asli', kategori: 'produk', opsi: 'src = png/jpg lokal (kosong = penanda tempat), w (520), h (600) ruang foto, x,y pusat (540,700), s, latar warna di belakang foto (putih)', contoh: {},
      draw(o) { const w = o.w ?? 520, h = o.h ?? 600; return L(...titik(o, 540, 700), `<g transform="translate(0,${h / 2 + 35})"><g class="jatuh"><g transform="translate(0,${-h / 2 - 35})">${kartu(w + 70, h + 70, W.krem, 56)}${R(-w / 2, -h / 2, w, h, o.latar || '#fff', 32, st(8))}${o.src ? `<image href="${esc(o.src)}" x="${-w / 2 + 14}" y="${-h / 2 + 14}" width="${w - 28}" height="${h - 28}" preserveAspectRatio="xMidYMid meet"/>` : `${R(-w / 2 + 34, -h / 2 + 34, w - 68, h - 68, '#fff', 26, `stroke="${W.abu}" stroke-width="8" stroke-dasharray="4 24" stroke-linecap="round"`)}<g transform="translate(0,${-h * .22})">${R(-74, -44, 148, 104, W.kuning, 24, st(10))}${R(-30, -66, 60, 34, W.kuning, 12, st(10))}<circle cy="8" r="32" fill="#fff" ${st(10)}/></g>${tulis(0, h * .16, muat('FOTO PRODUK ASLI', w - 130, 74, 3))}`}</g></g></g>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); const m = q(el, '.m'), j = q(el, '.jatuh'); poros(j); gsap.set(m, { y: -1500, rotation: -12 }); tl.fromTo(m, { y: -1500, rotation: -12 }, { y: 0, rotation: 0, duration: .42, ease: 'power2.in', immediateRender: false }, t).fromTo(j, { scaleX: 1, scaleY: 1 }, { scaleX: 1.08, scaleY: .88, duration: .08, ease: 'power2.out', immediateRender: false }, t + .42).to(j, { scaleX: 1, scaleY: 1, duration: .7, ease: 'elastic.out(1,.42)' }, t + .5); if (dur > 1) ayun(tl, q(el, '.i'), t + .8, dur - .8, { y: -16, rotation: 1.4 }, .9); } },
    harga: { name: 'Label harga', kategori: 'produk', opsi: "harga ('Rp25.000' atau angka), coret harga lama opsional, x,y pusat (540,1080), s", contoh: { harga: 'Rp24.900', coret: 'Rp45.000', y: 360 },
      draw(o) { const rp = v => typeof v === 'number' ? 'Rp' + angkaId(v) : v, f = muat(rp(o.harga ?? 'Rp0'), 520, 118, 1), c = o.coret ? muat(rp(o.coret), 360, 58, 1) : null, w = Math.max(f.w, c ? c.w : 0) + 90, h = c ? 250 : 180, a = -w / 2 + 40, b = a + w, d = `M${a},${-h / 2}H${b - 40}Q${b},${-h / 2} ${b},${-h / 2 + 40}V${h / 2 - 40}Q${b},${h / 2} ${b - 40},${h / 2}H${a}Q${a - 18},${h / 2} ${a - 30},${h / 2 - 16}L${a - 98},22Q${a - 114},0 ${a - 98},-22L${a - 30},${-h / 2 + 16}Q${a - 18},${-h / 2} ${a},${-h / 2}Z`, cy = c ? 34 : 0, x0 = (a + b) / 2 - 16;
        return L(...titik(o, 540, 1080), `<g transform="rotate(-4)"><path transform="translate(0,14)" d="${d}" fill="${LN}" ${st(12)}/><path d="${d}" fill="${W.kuning}" ${st(12)}/>${line(`M${a + 6},${-h / 2 + 24}H${a + 90}`, '#fff', 9, .8)}<circle cx="${a - 54}" r="17" fill="${W.krem}" ${st(9)}/>${c ? `${tulis(x0, -72, c, { warna: W.abuTua })}${goresan(`M${x0 - c.w / 2 - 14},-64L${x0 + c.w / 2 + 14},-82`, W.merahTua, 12)}` : ''}<g transform="translate(${x0},${cy})"><g class="m hg">${tulis(0, 0, f)}</g></g></g>`); },
      gerak(tl, el, t, dur, o) { tampil(tl, el, t, dur); masuk(tl, luar(el), t, { scale: .01, rotation: 35 }, .55, 0, 'back.out(1.9)'); gambar(tl, q(el, '.gores'), t + .45, .22); masuk(tl, q(el, '.hg'), t + (o.coret ? .62 : .2), { scale: .01 }, .5, 0, 'back.out(2)'); ayun(tl, q(el, '.i'), t, dur, { rotation: 2.4, scale: 1.03 }, .5); } },
    keranjang: { name: 'Ajakan ke keranjang kiri bawah', kategori: 'produk', opsi: "teks ('Cek keranjang <b>kuning</b>'), x,y sudut kiri atas kartu (70,1010), s", contoh: { teks: 'Cek <b>keranjang</b> di kiri bawah ya' },
      draw(o) { const f = muat(o.teks ?? 'Cek keranjang <b>kuning</b>', 520, 60, 2, 128), w = f.w + 230, h = 158, [x, y, s] = titik(o, 70, 1010); return `${L(x + w / 2 * s, y + h / 2 * s, s, `${kartu(w, h, W.krem, 52)}${tulis(70, 0, f)}<g transform="translate(${-w / 2 + 92},4)"><g class="krj"><path d="M-62,-40H-44L-24,24H38L54,-22H-36" fill="${W.kuning}" ${st(11)}/><circle cx="-14" cy="48" r="10" fill="${LN}"/><circle cx="30" cy="48" r="10" fill="${LN}"/></g></g>`)}${L(x + 92 * s, y + (h + 34) * s, s, `<path d="M-22,0H22V46H56L0,108L-56,46H-22Z" fill="${W.merah}" ${st(11)}/>`, 'tunjuk')}`; },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); const [m, a] = luar(el); masuk(tl, [m], t, { x: -900 }, .55, 0, 'back.out(1.2)'); masuk(tl, [a], t + .35, { scale: .01 }, .35); const k = q(el, '.krj'); poros(k); ayun(tl, k, t + .4, Math.max(.3, dur - .4), { rotation: -9, y: -5 }, .3); ayun(tl, [m.children[0]], t, dur, { y: -6 }, .8); ayun(tl, q(a, '.i'), t + .4, Math.max(.3, dur - .4), { y: 26 }, .32); } },
    manfaat: { name: 'Pil manfaat di sekitar produk', kategori: 'produk', opsi: 'isi = 2-4 teks pendek, x,y pusat produk (540,720), rx (270), ry (330) jarak dari pusat', contoh: { isi: ['Tanpa pewangi', 'Lembut di kulit', 'Isi 400 ml'] },
      draw(o) { const [x, y, s] = titik(o, 540, 720), rx = o.rx ?? 270, ry = o.ry ?? 330; return (o.isi || []).slice(0, 4).map((v, i) => { const f = muat(v, 330, 48, 4, 170), w = f.w + 140, h = Math.max(100, f.h + 40), [a, b] = [[-1, -.8], [1, -.12], [-1, .5], [1, 1]][i]; return L(jepit(x + a * rx, 45 + w / 2 * s, 1000 - w / 2 * s), y + b * ry, s, `${kartu(w, h, '#fff', h / 2 > 60 ? 48 : 50)}<g transform="translate(${-w / 2 + 58},0)">${cap(true, .5)}</g>${tulis(-w / 2 + 104, 0, f, { rata: 'kiri' })}`); }).join(''); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); q(el, '.m').forEach((m, i) => { const a = t + i * Math.min(.35, dur * .15); masuk(tl, [m], a, { scale: .01, x: i % 2 ? -160 : 160 }, .5); gambar(tl, q(m, '.gores'), a + .28, .22); }); ayun(tl, q(el, '.i'), t, dur, { y: -13, rotation: 1.2 }, .75); } },
    bandingharga: { name: 'Bandingkan harga', kategori: 'produk', opsi: 'kiri/kanan {judul, harga}; yang kanan ditonjolkan, x,y pusat (540,700), s, catatan opsional di bawah', contoh: { kiri: { judul: 'Beli satuan', harga: 'Rp15.000' }, kanan: { judul: 'Paket isi 3', harga: 'Rp33.000' }, catatan: 'Hemat <b>Rp12.000</b>' },
      draw(o) { const s = (v = {}, x, y, h, c, k, l) => { const hg = typeof v.harga === 'number' ? 'Rp' + angkaId(v.harga) : v.harga; return `<g transform="translate(${x},${y})"><g class="m ${k}">${kartu(400, h, c, 52)}${tulis(0, -h / 2 + 100, muat(v.judul, 330, 56, 2, 130))}${R(-172, h / 2 - 190, 344, 150, l ? W.kuning : W.kremTua, 38, st(9))}<g transform="translate(0,${h / 2 - 115})"><g class="m hg">${tulis(0, 0, muat(hg, 296, 80, 1))}</g></g></g></g>`; }; const f = o.catatan ? muat(o.catatan, 700, 68, 1) : null; return L(...titik(o, 540, 700), `${s(o.kiri, -212, 30, 400, W.abu, 'kr')}${s(o.kanan, 212, -10, 480, '#fff', 'kn', 1)}<g transform="translate(400,-240)"><g class="m bt">${star(0, 0, 66, W.merah, 10)}</g></g>${f ? `<g transform="translate(0,350)"><g class="m ct">${kartu(f.w + 90, 126, W.krem, 48)}${tulis(0, 0, f)}</g></g>` : ''}`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.kr'), t, { y: 700, rotation: -8, opacity: 0 }, .5, 0, 'back.out(1.2)'); masuk(tl, q(el, '.kn'), t + .16, { y: 700, rotation: 8, opacity: 0 }, .55, 0, 'back.out(1.5)'); masuk(tl, q(el, '.hg'), t + .42, { scale: .01 }, .4, .18, 'back.out(2)'); masuk(tl, q(el, '.bt'), t + .7, { scale: .01, rotation: -160 }, .5); masuk(tl, q(el, '.ct'), t + .85, { scale: .01 }, .45); ayun(tl, q(el, '.i'), t, dur, { y: -9, rotation: .6 }); } },
    sebelumsesudah: { name: 'Sebelum dan sesudah', kategori: 'produk', opsi: 'kiri (sebelum) dan kanan (sesudah) = SVG berpusat di 0,0 (muat 760x760), x,y pusat (540,740), s; garis menyapu ke kiri lalu berhenti di tengah', contoh: { kiri: `<circle r="250" fill="${W.krem}" ${st(12)}/><circle r="160" fill="none" stroke="${W.kremTua}" stroke-width="12"/>${blob([[-90, -60, 50], [70, 40, 64], [-30, 110, 40]], W.coklat, 9)}`, kanan: `<circle r="250" fill="#fff" ${st(12)}/><circle r="160" fill="none" stroke="${W.biruMuda}" stroke-width="12"/><g transform="translate(120,-110) scale(1.6)">${bintang(W.kuning)}</g>` },
      draw(o) { const c = id('ss'), w = 800, h = 800, lb = (x, s, f) => { const t = muat(s, 300, 44, 1); return `<g transform="translate(${x},${h / 2 - 66})">${R(-t.w / 2 - 28, -38, t.w + 56, 76, f, 30, st(8))}${tulis(0, 0, t)}</g>`; };
        return L(...titik(o, 540, 740), `${kartu(w + 44, h + 44, W.krem, 60)}<clipPath id="${c}p"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="40"/></clipPath><clipPath id="${c}"><rect class="batas" x="0" y="${-h / 2}" width="${w / 2}" height="${h}"/></clipPath><g clip-path="url(#${c}p)">${R(-w / 2, -h / 2, w, h, W.kremTua)}${o.kiri || ''}${lb(-230, 'SEBELUM', W.abu)}<g clip-path="url(#${c})">${R(-w / 2, -h / 2, w, h, W.kaca)}${o.kanan || ''}${lb(230, 'SESUDAH', W.kuning)}</g></g>${R(-w / 2, -h / 2, w, h, 'none', 40, st(9))}<g class="garis"><path d="M0,${-h / 2}V${h / 2}" stroke="${LN}" stroke-width="28"/><path d="M0,${-h / 2}V${h / 2}" stroke="#fff" stroke-width="11"/><circle r="52" fill="${W.kuning}" ${st(11)}/>${line('M-14,-18L-32,0L-14,18M14,-18L32,0L14,18', LN, 10)}</g>`); },
      gerak(tl, el, t, dur) { tampil(tl, el, t, dur); masuk(tl, q(el, '.m'), t, { scale: .6, y: 80, opacity: 0 }, .45, 0, 'back.out(1.5)'); const b = q(el, '.batas'), g = q(el, '.garis'), f = (x0, x1, a, d, ease) => { tl.fromTo(g, { x: x0 }, { x: x1, duration: d, ease, immediateRender: false }, a).fromTo(b, { attr: { x: x0, width: 400 - x0 } }, { attr: { x: x1, width: 400 - x1 }, duration: d, ease, immediateRender: false }, a); }, k = dur - .45; gsap.set(g, { x: 340 }); gsap.set(b, { attr: { x: 340, width: 60 } }); f(340, -330, t + .45, k * .42, 'power2.inOut'); f(-330, 0, t + .45 + k * .42, k * .25, 'back.out(1.3)'); f(0, 22, t + .45 + k * .67, k * .16, 'sine.inOut'); f(22, 0, t + .45 + k * .83, k * .17, 'sine.inOut'); ayun(tl, q(el, '.i'), t, dur, { y: -7 }); } },
  };

  Object.assign(Kit.EFEK, cuaca, kejutan, transisi, penekanan, percakapan, penjelas, produk);
})();
