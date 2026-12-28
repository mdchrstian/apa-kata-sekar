// Kit ApaKataSekar, dasar: warna, garis, dan pembantu gambar. Semua fungsi mengembalikan teks SVG.
const Kit = (() => {
  let uid = 0;
  const id = (h = 'i') => h + (++uid); // id unik untuk clipPath dan gradasi
  const rnd = s => () => ((s = Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5 | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
  const LN = '#3a1a35'; // characters always keep this plum ink, never black

  const PAL = {
    pagi: { name: 'Embun pagi', ln: '#5b3a5e', sky1: '#a9dcf5', sky2: '#fff1d6', wall: '#ffd3c7', wallSh: '#f2aeae', wallHi: '#ffeadf', trim: '#7cc9ba', floor: '#f3dcc0', floorSh: '#d5ae9b', furn: '#fffaf2', furnSh: '#dccbe0', a: '#ff6f86', b: '#4fb7a8', c: '#ffc94d', light: '#fffbe0', dark: '#b0688c', far: '#c5cfec', dk: .42 },
    sore: { name: 'Sore jingga', ln: '#431c38', sky1: '#ff8a70', sky2: '#ffd98f', wall: '#e58a6c', wallSh: '#bd5c60', wallHi: '#ffb98a', trim: '#7d2f50', floor: '#9a4458', floorSh: '#642a4a', furn: '#f6cd92', furnSh: '#cc8a62', a: '#ee4c5e', b: '#2e958f', c: '#ffce5c', light: '#ffe9b0', dark: '#34122f', far: '#c9606c', dk: .8 },
    malam: { name: 'Malam neon', ln: '#17103a', sky1: '#1a1850', sky2: '#7a3f98', wall: '#35408a', wallSh: '#242a66', wallHi: '#4e60b4', trim: '#1f8791', floor: '#2b2762', floorSh: '#191646', furn: '#6670c8', furnSh: '#434a98', a: '#ff5d92', b: '#35d0ba', c: '#ffc857', light: '#ffdf9a', dark: '#0c0a28', far: '#33307c', dk: .9 },
  };

  const st = (w = 11) => `stroke="${LN}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const limb = (d, w, fill) => `<path d="${d}" fill="none" stroke="${LN}" stroke-width="${w + 20}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line = (d, c, w = 7, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
  const blob = (list, fill, w = 11) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + w / 2}" fill="${LN}"/>`).join('') + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - w / 2}" fill="${fill}"/>`).join('');
  const star = (x, y, r, f, w = 7) => { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .56 : r; p += `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)} `; } return `<polygon points="${p}" fill="${f}" ${st(w)}/>`; };

  const kamboja = (x, y, s, w = 7) => { const five = f => [0, 72, 144, 216, 288].map(a => `<g transform="rotate(${a})">${f}</g>`).join(''); return `<g transform="translate(${x},${y}) scale(${s})">${five(`<path d="M0,0C-40,-22-44,-80-6,-92C36,-92 40,-36 0,0Z" fill="#fff" ${st(w / s)}/>`)}${five('<path d="M0,0C-17,-14-18,-44-2,-52C15,-46 16,-14 0,0Z" fill="#ffd447"/>')}<circle r="9" fill="#f5a623"/></g>`; };

  /* pembantu untuk latar: p = palet */
  const R = (x, y, w, h, f, r = 0, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
  const P = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
  const ink = (p, w = 7) => `stroke="${p.ln}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const glow = (x, y, r, c, o = .6) => { const g = 'gl' + (++uid); return `<radialGradient id="${g}"><stop stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/>`; };
  const grad = (stops, box = [-80, -100, 1240, 2120], v = 1) => { const g = 'gr' + (++uid); return `<linearGradient id="${g}" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient><rect x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" fill="url(#${g})"/>`; };
  const bottle = (x, y, k, f, p, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">${[
    `${R(-15, -122, 30, 26, p.furn, 5, ink(p, 6))}${R(-30, -98, 60, 98, f, 12, ink(p, 6))}${R(-20, -66, 40, 36, p.furn, 4)}`,
    `${R(-38, -70, 76, 22, p.furn, 6, ink(p, 6))}${R(-34, -50, 68, 50, f, 10, ink(p, 6))}`,
    `${P('M-10,-142h34v14h-18v18h-16Z', p.furn, ink(p, 6))}${R(-32, -110, 64, 110, f, 16, ink(p, 6))}${P('M0,-74q18,22 0,36q-18,-14 0,-36', p.furn)}`,
    `${P('M-26,-116H26L20,-22H-20Z', f, ink(p, 6))}${R(-22, -24, 44, 24, p.furn, 4, ink(p, 6))}`][k % 4]}${line('M-19,-40v-22', '#fff', 6, .5)}</g>`;
  const plant = (x, y, p, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><g class="sway">${[[-60, -190, -20], [55, -210, 14], [-105, -110, -48], [105, -120, 48], [0, -245, 0]].map(([a, b]) => `<path d="M0,-40Q${a * 1.5 - 20},${b * .6} ${a},${b}Q${a * .4 + 40},${b * .6} 0,-40Z" fill="${p.b}" ${ink(p, 7)}/>${line(`M0,-50Q${a * .8},${b * .6} ${a * .9},${b * .9}`, p.ln, 4, .5)}`).join('')}</g><path d="M-62,-52H62L46,52H-46Z" fill="${p.a}" ${ink(p, 7)}/>${R(-70, -66, 140, 28, p.a, 8, ink(p, 7))}</g>`;
  const skyline = (y, f, w, seed, p) => { const r = rnd(seed); let s = '', x = -60; while (x < 1140) { const bw = 70 + r() * 90, h = 90 + r() * w; s += R(x, y - h, bw + 2, h + 1300, f); for (let i = 0; i < 5; i++) if (r() > .35) s += R(x + 14 + (r() * (bw - 40) | 0), y - h + 22 + i * 40, 15, 19, p.c, 2, 'opacity=".75"'); x += bw; } return s; };
  const cloud = (x, y, s, f) => `<path class="cloud" transform="translate(${x},${y}) scale(${s})" d="M-150,40C-200,40-200,-20-146,-20C-140,-70-70,-84-44,-44C-14,-96 78,-80 80,-24C140,-40 180,36 120,40Z" fill="${f}"/>`;

  /* warna tetap untuk benda yang dipegang tokoh: tidak ikut palet, sama seperti warna tokoh */
  const W = { ungu: '#a274e6', unguTua: '#7c4fc4', kuning: '#ffd447', oranye: '#f5a623', merah: '#ff6f86', merahTua: '#d9465f', toska: '#56ab98', toskaTua: '#2f7d74', biru: '#4f8be0', biruMuda: '#a9dcf5', hijau: '#8fd46a', krem: '#fffaf2', kremTua: '#e8d3c0', coklat: '#a8683f', coklatTua: '#6d3f2c', abu: '#c9c2d6', abuTua: '#75688c', gelap: '#2b2432', putih: '#ffffff', karton: '#dba470', kartonTua: '#b87d4c', kaca: '#d9f3fb' };

  /* daftar isi kit, diisi oleh berkas lain */
  const CH = {}, PL = {}, BENDA = {}, EFEK = {};
  const lantai = 1550; // telapak kaki tokoh yang berdiri

  function place(key, pal) {
    if (!PL[key]) throw Error(`latar "${key}" tidak ada`);
    const p = PAL[pal], [f, m, n] = PL[key].draw(p);
    return { far: `<g class="far">${f}</g>`, mid: `<g class="mid">${m}</g>`, near: `<g class="near">${n}</g>`,
      grade: grad([[0, p.dark, p.dk * .45], [.22, p.dark, 0], [.6, p.dark, 0], [1, p.dark, p.dk]]) + (PL[key].tanpaCahaya ? '' : glow(860, 300, 760, p.light, .22)) };
  }
  const frame = (pk, pal, chars = '') => { const s = place(pk, pal); return `${s.far}${s.mid}<g class="cast">${chars}</g>${s.near}${s.grade}`; };

  /* benda: titik 0,0 = titik pegang. taruh() menaruh dasarnya di y */
  function benda(key, o = {}) {
    const b = BENDA[key]; if (!b) throw Error(`benda "${key}" tidak ada`);
    return `<g class="benda b-${key} ${o.cls || ''}" transform="translate(${o.x || 0},${o.y || 0}) rotate(${o.rot || 0}) scale(${o.s || 1})"><g class="isi">${b.draw(o)}</g></g>`;
  }
  const taruh = (key, x, y, s = 1, o = {}) => benda(key, { ...o, x, y: y - BENDA[key].dasar * s, s });

  const H = { id, rnd, LN, W, PAL, st, limb, line, blob, star, kamboja, R, P, ink, glow, grad, bottle, plant, skyline, cloud };
  return { H, PAL, W, LN, CH, PL, BENDA, EFEK, lantai, place, frame, benda, taruh };
})();
