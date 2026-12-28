// Gerakan dan penyusun adegan (GSAP). Waktu di dalam adegan dihitung dari awal adegan itu, dalam detik.
const Film = (() => {
  const { LN, W } = Kit.H, { armGeo, legGeo, gaun, emosiPenuh, alisT, S } = Kit._rig, { KAKI, KONDISI, TANDA, CH, EFEK } = Kit;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)], NS = 'http://www.w3.org/2000/svg';
  const svg = isi => `<svg xmlns="${NS}" viewBox="0 0 1080 1920">${isi}</svg>`;
  const DALAM = { far: .82, mid: .92, cast: 1, near: 1.25 };
  const layar = (fx, fy, z, d) => { const k = 1 + (z - 1) * d; return { x: (540 - fx) * k * d, y: (860 - fy) * k * d, scale: k }; };

  // latar digambar 80 unit melewati tepi; titik pandang dijepit supaya tepinya tidak pernah terlihat
  const jepit = ([x, y, z, r]) => { const b = Math.min(...[.82, .92].map(d => (608 - 540 / (1 + (z - 1) * d)) / d)), k = 1 + (z - 1) * .82; return [Math.max(540 - b, Math.min(540 + b, x)), Math.min(860 + (1150 - 1060 / k) / .92, y), z, r]; };

  return function Film(set = {}) {
    gsap.config({ nullTargetWarn: false });
    const root = document.getElementById('root'), durasi = +root.dataset.duration, tl = gsap.timeline({ paused: true });
    let nomor = 0;
    // suara: dikumpulkan dulu, dipasang sebagai <audio> di selesai(). Otomatis mengalah pada yang ditulis tangan di dekatnya
    const bunyi = [], ganti = [], sunyi = [], suara = (nama, t, o = {}, auto = 0) => { const q = Kit.SUARA[nama]; if (!q) throw Error(`suara "${nama}" tidak ada`); if (!auto || set.suara !== false) bunyi.push({ nama, t: Math.max(0, t), vol: o.vol ?? q.vol, dur: o.dur ?? q.dur, masuk: o.masuk ?? 0, keluar: o.keluar ?? .12, auto }); };
    const bunyiEfek = (nama, t, dur, o) => { if (o.suara !== false) (Kit.BUNYI[nama]?.(dur, o) || []).forEach(([n, a, v]) => a < dur && suara(n, t + a, v, 2)); };
    const pasangSuara = () => {
      const adaVO = !!root.querySelector('audio'), pakai = [];
      bunyi.sort((a, b) => a.auto - b.auto || a.t - b.t).forEach(b => { if (b.t < durasi - .05 && !((b.auto === 1 || b.auto === 3) && sunyi.some(([a, z]) => b.t >= a - .3 && b.t < z)) && !(b.auto && pakai.some(p => (p.auto < b.auto || p.nama === b.nama) && Math.abs(p.t - b.t) < (p.nama === b.nama ? .07 : .15)))) pakai.push(b); });
      pakai.sort((a, b) => a.t - b.t).forEach((b, i) => { const el = document.createElement('audio'), dur = Math.min(b.dur, durasi - b.t); el.id = 'sfx' + i; el.src = `kit/sfx/${b.nama}.mp3`; Object.assign(el.dataset, { start: b.t.toFixed(3), duration: dur.toFixed(3), volume: (b.vol * (adaVO ? .7 : 1)).toFixed(3), fadeIn: Math.min(b.masuk, dur / 2).toFixed(3), fadeOut: Math.min(b.keluar, dur / 3).toFixed(3), trackIndex: 100 + i }); root.append(el); });
      window.__suara = pakai.map(b => `${b.t.toFixed(2)} ${b.nama}${b.auto ? '' : ' *'}`);
    };
    const klip = (t0, t1, lapis, isi = '') => { const d = document.createElement('div'); d.className = 'clip'; d.id = 'k' + (++nomor); Object.assign(d.dataset, { start: t0, duration: +(t1 - t0).toFixed(3), trackIndex: lapis }); d.style.zIndex = lapis; d.innerHTML = isi; root.append(d); return d; };
    const atas = klip(0, durasi, 50, svg('<g class="fxatas"></g>')), teks = klip(0, durasi, 60);
    const efekDi = (induk, nama, t, dur, o = {}) => { const e = EFEK[nama]; if (!e) throw Error(`efek "${nama}" tidak ada`); const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'fx fx-' + nama); g.innerHTML = e.draw(o); induk.append(g); e.gerak(tl, g, t, dur, o); if (e.kategori !== 'transisi') bunyiEfek(nama, t, dur, o); return g; };
    // teks bawah: <b>kata kunci</b> menjadi kotak kuning
    const cap = (html, t, d, o = {}) => { const c = document.createElement('div'); c.className = 'cap'; c.innerHTML = html; teks.append(c); const b = c.querySelector('b');
      tl.fromTo(c, { opacity: 0, scale: .82, y: 26 }, { opacity: 1, scale: 1, y: 0, duration: .24, ease: 'back.out(2.4)', immediateRender: false }, t);
      if (b) tl.fromTo(b, { scale: .6, rotation: -7 }, { scale: 1, rotation: -2, duration: .34, ease: 'back.out(3)', immediateRender: false }, t + .16); tl.set(c, { opacity: 0 }, t + d); if (b && o.suara !== false) suara('sharppop', t + .16, {}, 3); };

    /* ---------- tokoh ---------- */
    class Aktor {
      constructor(luar, o, t0, t1) { this.luar = luar; this.ch = luar.querySelector('.ch'); this.key = o.tokoh; this.c = CH[o.tokoh]; this.o = o; this.t0 = t0; this.t1 = t1; this.x = o.x; this.y = o.y; this.s = o.s; this.emosiNow = [[0, emosiPenuh(o.emosi, o)]]; this.poseNow = { L: o.armL || 'rest', R: o.armR || 'rest', kaki: o.kaki || 'berdiri' }; this.sibuk = []; this.hidup(); }
      q(s) { return $$(s, this.ch); }
      // tidak pernah diam: napas, kepala, rambut, lengan
      hidup() {
        const { t0 } = this, dur = this.t1 - t0, m = this.c.mascot, geser = (this.x * 7 % 10) / 14, k = this.o.hidup ?? 1; if (!k) return;
        const ulang = (sel, v, asal, sep, mulai = 0) => this.q(sel).forEach(el => { gsap.set(el, { svgOrigin: asal }); tl.to(el, { ...v, duration: sep, ease: 'sine.inOut', yoyo: true, repeat: Math.max(1, Math.ceil(dur / sep)) }, t0 + mulai); });
        ulang('.body', { scaleY: 1 + .014 * k }, m ? '0 466' : '0 690', 1.1 + geser * .2);
        this.q('.head').forEach(el => gsap.set(el, { svgOrigin: m ? '0 300' : '0 150', rotation: -1.5 * k })); this.q('.head').forEach(el => tl.to(el, { rotation: 1.7 * k, duration: 1.5 + geser * .3, ease: 'sine.inOut', yoyo: true, repeat: Math.ceil(dur / 1.5) }, t0));
        ulang('.hairback', { rotation: -1.6 }, '0 -60', 1.5, .22); ulang('.bun', { rotation: 4 }, '10 -210', 1.5, .2); ulang('.ears', { rotation: -4 }, '0 -200', 1.5, .18); ulang('.curls', { rotation: 1.4 }, '0 -60', 1.5, .2); ulang('.drape', { rotation: .8 }, '0 -100', 1.5, .2);
        const [bx, by] = this.c.bahu || [0, 0]; ulang('.armin', { rotation: 3 * k }, `${-112 + bx} ${205 + by}`, 1.3 + geser * .2, .1);
        ulang('.denyut', { scale: 1.16 }, '0 0', .3); ulang('.tanda', { y: -9 }, '0 0', .7);
      }
      // kedip otomatis; dilewati saat matanya sudah tertutup
      kedipOtomatis() { if (this.o.hidup === 0 || this.o.belakang) return; const r = Kit.H.rnd(this.x + this.t0 * 31 + 7), dur = this.t1 - this.t0; for (let t = 1 + r() * 1.2; t < dur - .2; t += 2.1 + r() * 1.7) { const e = this.saat(t); if (e.mata === 'buka' && !this.sibuk.some(b => Math.abs(b - t) < .35)) this.kedip(t); } }
      saat(t) { return this.emosiNow.filter(e => e[0] <= t + .001).sort((a, b) => a[0] - b[0]).pop()[1]; }
      kedip(...ts) { ts.forEach(t => tl.to(this.q('.eye'), { scaleY: .07, transformOrigin: '50% 60%', duration: .07, yoyo: true, repeat: 1, ease: 'power1.in' }, this.t0 + t)); return this; }
      emosi(t, nama, o = {}) {
        const T = this.t0 + t, e = emosiPenuh(nama, o), d = o.d ?? .2; this.emosiNow.push([t, e]); this.sibuk.push(t);
        tl.to(this.q('.eye'), { scaleY: .1, transformOrigin: '50% 60%', duration: .06, yoyo: true, repeat: 1, ease: 'none' }, T); // mata berganti di balik kedipan
        const tm = T + .06, tampil = (sel, a) => tl.set(this.q(sel), { opacity: a ? 1 : 0 }, tm);
        for (const s of ['L', 'R']) for (const k of ['buka', 'senang', 'tutup', 'erat', 'pusing', 'hati']) tampil(`.mata${s} .e-${k}`, e.mata === 'kedip' ? k === (s === 'L' ? 'buka' : 'senang') : k === e.mata);
        for (const k of ['lebar', 'binar', 'basah', 'kelopak']) tampil('.' + k, e[k]);
        tl.to(this.q('.pupil'), { x: e.pupil[0], y: e.pupil[1], scale: e.pupil[2] || 1, duration: d * .8, ease: 'power3.out' }, tm);
        ['L', 'R'].forEach((s, i) => tl.to(this.q('.alis' + s), { attr: { transform: alisT(i ? 1 : -1, e.alis[i]) }, duration: d, ease: 'back.out(2)' }, T));
        this.mulut(T, e.mulut); tl.to(this.q('.pipi'), { attr: { opacity: e.pipi }, duration: .3 }, T);
        gsap.set(this.q('.angguk'), { svgOrigin: this.c.mascot ? '0 300' : '0 150' }); tl.to(this.q('.angguk'), { rotation: e.kepala, duration: .35, ease: 'back.out(1.8)' }, T);
        Object.keys(TANDA).forEach(k => { const el = this.q('.td-' + k)[0], a = e.tanda.includes(k); if (!el) return; if (a && !el.innerHTML) el.innerHTML = TANDA[k](this.c); if (el.innerHTML) tl.to(el, { opacity: a ? 1 : 0, duration: a ? .16 : .1 }, T + (a ? .08 : 0)); });
        if (['kaget', 'panik'].includes(nama) && o.loncat !== false) this.lompat(t, 46);
        return this;
      }
      mulut(T, k) { tl.set(this.q('.m'), { opacity: 0 }, T).set(this.q('.m-' + k), { opacity: 1 }, T); }
      // t0 boleh berupa daftar [[mulai, selesai], ...], misalnya dari waktu tiap kalimat di rekaman suara
      bicara(t0, t1) {
        if (Array.isArray(t0)) { t0.forEach(p => this.bicara(...p)); return this; }
        const e = this.saat(t0), diam = this.c.mascot || !['grit', 'wail'].includes(e.mulut) ? 'flat' : e.mulut, urut = ['talk', 'oh', 'ee', diam, 'talk', 'ee', 'oh', diam]; let i = Math.round(t0 * 3);
        for (let t = t0; t < t1 - .05; t += .115) this.mulut(this.t0 + t, urut[i++ % 8]);
        this.mulut(this.t0 + t1, this.saat(t1).mulut);
        gsap.set(this.q('.condong'), { svgOrigin: this.c.mascot ? '0 466' : '0 690' });
        const n = Math.max(1, Math.round((t1 - t0) / .5)); tl.to(this.q('.condong'), { y: -7, duration: (t1 - t0) / n / 2, ease: 'sine.inOut', yoyo: true, repeat: n * 2 - 1 }, this.t0 + t0); return this;
      }
      lihat(t, x, y = 0, d = .18) { const A = { kiri: [-11, 0], kanan: [11, 0], atas: [0, -12], bawah: [0, 13], depan: [0, 0] }; if (typeof x === 'string') [x, y] = A[x]; tl.to(this.q('.pupil'), { x, y, duration: d, ease: 'power3.out' }, this.t0 + t); return this; }
      // arah -1 (kiri gambar) sampai 1 (kanan gambar)
      hadap(t, arah, d = .32) {
        const T = this.t0 + t, a = typeof arah === 'string' ? { kiri: -1, depan: 0, kanan: 1 }[arah] : arah, o = { duration: d, ease: 'power2.inOut' }, g = x => ({ attr: { transform: S('translate(', x, a ? 2 : 0, ')') }, ...o });
        tl.to(this.q('.geser-muka'), g(34 * a), T).to(this.q('.geser-rambut'), g(9 * a), T).to(this.q('.geser-belakang'), g(-13 * a), T).to(this.q('.motif'), { x: 15 * a, ...o }, T);
        ['L', 'R'].forEach((s, i) => { const jauh = (i ? 1 : -1) * a > 0; tl.to(this.q('.mata' + s), { attr: { transform: `translate( ${(i ? 78 : -78) - (jauh ? 8 * a : 0)} 14 ) scale( ${jauh ? 1 - .16 * Math.abs(a) : 1} 1 )` }, ...o }, T); });
        this.arah = a; return this;
      }
      // {L, R, kaki}: nama dari Kit.POSE dan Kit.KAKI
      pose(t, p, d = .34, ease = 'back.out(1.5)') {
        const T = this.t0 + t;
        for (const s of ['L', 'R']) if (p[s]) {
          const g = armGeo(p[s], this.c), dulu = armGeo(this.poseNow[s], this.c), A = `.arm${s}`, o = { duration: d, ease };
          tl.to(this.q(`${A} .lg`), { attr: { d: g.d }, ...o }, T).to(this.q(`${A} .ls`), { attr: { d: g.ds }, ...o }, T).to(this.q(`${A} .tg`), { attr: { transform: g.t }, ...o }, T);
          const ganti = T + d * (g.depan ? .12 : .55); tl.set(this.q(`${A}.depan`), { opacity: g.depan ? 1 : 0 }, ganti);
          if (g.penuh !== dulu.penuh) this.q(`${A}.depan .potong`).forEach(el => tl.set(el, { attr: { 'clip-path': g.penuh ? 'none' : `url(#${el.dataset.clip})` } }, ganti));
          tl.set(this.q(`${A} .tn`), { opacity: 0 }, T + d * .4).set(this.q(`${A} .tn-${g.tangan}`), { opacity: 1 }, T + d * .4);
          this.poseNow[s] = p[s];
        }
        if (p.kaki && !this.c.mascot) {
          const k = KAKI[p.kaki], o = { duration: d, ease: 'power2.inOut' };
          tl.to(this.q('.atas'), { attr: { transform: `translate( 0 ${k.dy} )` }, ...o }, T).to(this.q('.celana'), { attr: { transform: `translate( 0 ${410 - 410 * k.mid} ) scale( 1 ${k.mid} )` }, ...o }, T).to(this.q('.gaun'), { attr: { d: gaun(k.gaun) }, ...o }, T);
          [['L', 1], ['R', -1]].forEach(([s, n]) => { const g = legGeo(p.kaki, n); tl.to(this.q(`.kaki${s} .kg`), { attr: { d: g.d }, ...o }, T).to(this.q(`.kaki${s} .ks`), { attr: { d: g.ds }, ...o }, T).to(this.q(`.kaki${s} .sp`), { attr: { transform: g.t }, ...o }, T); });
          tl.set(this.q('.kaki.depan'), { opacity: k.depan && !this.c.gaun ? 1 : 0 }, T + d * .5).set(this.q('.sepatu'), { opacity: k.polos ? 0 : 1 }, T + d * .5); this.poseNow.kaki = p.kaki;
        }
        return this;
      }
      // benda di genggaman: pegang(t, 'R', 'hp', {s, rot, x, y, ...opsi benda}); lepas(t, 'R')
      pegang(t, sisi, nama, o = {}) { this.lepas(t, sisi); this.q(`.arm${sisi} .genggam`).forEach(g => { const e = document.createElementNS(NS, 'g'); e.setAttribute('class', 'pg'); e.innerHTML = Kit.benda(nama, o); g.append(e); gsap.set(e, { opacity: 0 }); tl.set(e, { opacity: 1 }, this.t0 + t).fromTo(e, { scale: .3 }, { scale: 1, duration: .3, ease: 'back.out(2)', immediateRender: false, svgOrigin: '0 0' }, this.t0 + t); }); return this; }
      lepas(t, sisi) { tl.set(this.q(`.arm${sisi} .genggam > *`), { opacity: 0 }, this.t0 + t); return this; }
      // gerak berulang pada lengan: 'lambai', 'gosok', 'ketuk', 'tuang'
      aksi(t, dur, sisi = 'R', jenis = 'gosok') { const J = { lambai: [13, .19], gosok: [6, .13], ketuk: [7, .16], sapu: [12, .42], minum: [5, .5] }[jenis], [bx, by] = this.c.bahu || [0, 0]; this.q(`.arm${sisi} .armaksi`).forEach(el => { gsap.set(el, { svgOrigin: `${-112 + bx} ${205 + by}` }); const n = Math.max(1, Math.round(dur / J[1] / 2)) * 2 - 1; tl.fromTo(el, { rotation: -J[0] * .5 }, { rotation: J[0] * .5, duration: J[1], ease: 'sine.inOut', yoyo: true, repeat: n, immediateRender: false }, this.t0 + t).to(el, { rotation: 0, duration: .12 }, this.t0 + t + J[1] * (n + 1)); }); return this; }
      kondisi(t, nama, ada = true, d = .4) { [].concat(nama).forEach(n => { if (!KONDISI[n]) throw Error(`kondisi "${n}" tidak ada`); this.q('.k-' + n).forEach(el => { if (!el.innerHTML) { const luar = !el.closest('[clip-path]') && KONDISI[n].di !== 'luar' && KONDISI[n].luar; el.innerHTML = (luar || KONDISI[n].draw)(this.c); } tl.to(el, { opacity: ada ? 1 : 0, duration: d, ease: 'power1.inOut' }, this.t0 + t); }); }); return this; }
      lompat(t, h = 110, n = 1) { const T = this.t0 + t, g = this.q('.gerak'), b = this.q('.bayang'), kaki = this.c.mascot ? 466 : 690, u = .17 + h / 1400; gsap.set(g, { svgOrigin: `0 ${kaki}` }); gsap.set(b, { transformOrigin: '50% 50%' });
        for (let i = 0; i < n; i++) { const w = T + i * (u * 2 + .2); tl.to(g, { scaleY: .92, scaleX: 1.05, duration: .07, ease: 'power2.out' }, w).to(g, { y: -h, scaleY: 1.04, scaleX: .97, duration: u, ease: 'power2.out' }, w + .07).to(g, { y: 0, duration: u, ease: 'power2.in' }, w + .07 + u).to(g, { scaleY: .93, scaleX: 1.05, duration: .06 }, w + .07 + u * 2).to(g, { scaleY: 1, scaleX: 1, duration: .2, ease: 'back.out(2.5)' }, w + .13 + u * 2); tl.to(b, { scale: .72, duration: u, yoyo: true, repeat: 1, ease: 'power2.out' }, w + .07); } return this; }
      angguk(t, n = 2) { gsap.set(this.q('.angguk'), { svgOrigin: this.c.mascot ? '0 300' : '0 150' }); tl.to(this.q('.angguk'), { y: 15, duration: .13, yoyo: true, repeat: n * 2 - 1, ease: 'sine.inOut' }, this.t0 + t); return this; }
      geleng(t, n = 2) { for (let i = 0; i < n * 2; i++) this.hadap(t + i * .16, i % 2 ? .75 : -.75, .16); return this.hadap(t + n * .32, 0, .16); }
      gemetar(t, dur, kuat = 6) { const n = Math.max(1, Math.round(dur / .09)) * 2 - 1; tl.fromTo(this.q('.condong'), { x: -kuat }, { x: kuat, duration: .045, ease: 'none', yoyo: true, repeat: n, immediateRender: false }, this.t0 + t).set(this.q('.condong'), { x: 0 }, this.t0 + t + .045 * (n + 1)); return this; }
      condong(t, derajat, d = .4) { gsap.set(this.q('.condong'), { svgOrigin: this.c.mascot ? '0 466' : '0 690' }); tl.to(this.q('.condong'), { rotation: derajat, duration: d, ease: 'back.out(1.6)' }, this.t0 + t); return this; }
      pindah(t, p, d = .6, ease = 'power2.inOut') { this.x = p.x ?? this.x; this.y = p.y ?? this.y; this.s = p.s ?? this.s; tl.to(this.luar, { attr: { transform: S('translate(', this.x, this.y, ') scale(', this.s, ')') }, duration: d, ease }, this.t0 + t); return this; }
      // berjalan ke x: badan menoleh, kaki melangkah, lalu menghadap depan lagi
      jalan(t, dur, x, o = {}) {
        const arah = Math.sign(x - this.x) || 1, n = Math.max(2, Math.round(dur / (o.langkah || .26))), l = dur / n, T = this.t0 + t; this.hadap(t, arah * .85, .18);
        if (this.c.mascot) { this.lompat(t, 26, Math.max(1, Math.round(dur / .58))); this.pindah(t, { x }, dur, 'none'); return o.menoleh === false ? this : this.hadap(t + dur, 0); }
        const k = KAKI.berdiri, titik = (s, maju, angkat) => { const hx = -52 * s, fx = -56 * s + maju * arah * 46, fy = 640 - angkat, r = angkat ? arah * 14 : 0; return { d: S('M', hx, 430, 'Q', (hx + fx) / 2 + arah * angkat * .5, 535, fx, fy), t: S('translate(', fx, fy, ') rotate(', r, ')') }; };
        const ke = (s, g, w, d) => tl.to(this.q(`.kaki${s > 0 ? 'L' : 'R'} .kg`), { attr: { d: g.d }, duration: d, ease: 'sine.inOut' }, w).to(this.q(`.kaki${s > 0 ? 'L' : 'R'} .sp`), { attr: { transform: g.t }, duration: d, ease: 'sine.inOut' }, w);
        for (let i = 0; i < n; i++) { const w = T + i * l, a = i % 2 ? 1 : -1; ke(a, titik(a, .2, 34), w, l / 2); ke(a, titik(a, 1, 0), w + l / 2, l / 2); ke(-a, titik(-a, -1, 0), w, l); }
        [1, -1].forEach(s => ke(s, { d: legGeo('berdiri', s).d, t: legGeo('berdiri', s).t }, T + dur, .16));
        gsap.set(this.q('.gerak'), { svgOrigin: '0 690' }); tl.to(this.q('.gerak'), { y: -15, duration: l / 2, ease: 'sine.out', yoyo: true, repeat: n * 2 - 1 }, T);
        ['L', 'R'].forEach((s, i) => { if (this.poseNow[s] === 'rest') this.q(`.arm${s} .armaksi`).forEach(el => { gsap.set(el, { svgOrigin: '-112 205' }); tl.fromTo(el, { rotation: i ? 14 : -6 }, { rotation: i ? -6 : 14, duration: l, ease: 'sine.inOut', yoyo: true, repeat: n - 1, immediateRender: false }, T).to(el, { rotation: 0, duration: .15 }, T + dur); }); });
        this.pindah(t, { x }, dur, 'none'); return o.menoleh === false ? this : this.hadap(t + dur, 0);
      }
      // dari: 'pop', 'bawah', 'kiri', 'kanan', 'atas'
      muncul(t, dari = 'pop', d = .45) { const g = this.q('.gerak'), T = this.t0 + t, A = { bawah: { y: 1500 }, atas: { y: -1700 }, kiri: { x: -1100 }, kanan: { x: 1100 }, pop: { scale: 0 } }[dari]; gsap.set(this.ch, { opacity: 0 }); gsap.set(g, { svgOrigin: this.c.mascot ? '0 466' : '0 690' }); tl.set(this.ch, { opacity: 1 }, T).fromTo(g, A, { x: 0, y: 0, scale: 1, duration: d, ease: dari === 'atas' ? 'bounce.out' : 'back.out(1.5)', immediateRender: false }, T); return this; }
      hilang(t, ke = 'pop', d = .3) { tl.to(this.q('.gerak'), { ...{ bawah: { y: 1500 }, atas: { y: -1700 }, kiri: { x: -1300 }, kanan: { x: 1300 }, pop: { scale: 0 } }[ke], duration: d, ease: 'back.in(1.4)' }, this.t0 + t).set(this.ch, { opacity: 0 }, this.t0 + t + d); return this; }
    }

    /* ---------- benda ---------- */
    class Barang {
      constructor(luar, o, t0) { this.luar = luar; this.isi = luar.querySelector('.gerakb'); this.t0 = t0; Object.assign(this, { x: o.x, y: o.y, s: o.s || 1 }); this.dasar = o.benda ? Kit.BENDA[o.benda].dasar : 0; gsap.set(this.isi, { svgOrigin: `0 ${this.dasar}` }); }
      muncul(t, dari = 'pop', d = .4) { const T = this.t0 + t, A = { bawah: { y: 1400 }, atas: { y: -1500 }, kiri: { x: -1100 }, kanan: { x: 1100 }, pop: { scale: 0 } }[dari]; gsap.set(this.isi, { opacity: 0 }); tl.set(this.isi, { opacity: 1 }, T).fromTo(this.isi, A, { x: 0, y: 0, scale: 1, duration: d, ease: dari === 'atas' ? 'bounce.out' : 'back.out(1.8)', immediateRender: false }, T); return this; }
      hilang(t, d = .25) { tl.to(this.isi, { scale: 0, duration: d, ease: 'back.in(1.6)' }, this.t0 + t).set(this.isi, { opacity: 0 }, this.t0 + t + d); return this; }
      pindah(t, p, d = .6, ease = 'power2.inOut') { this.x = p.x ?? this.x; this.y = p.y ?? this.y; this.s = p.s ?? this.s; tl.to(this.luar, { attr: { transform: S('translate(', this.x, this.y - this.dasar * this.s, ') rotate(', p.rot ?? 0, ') scale(', this.s, ')') }, duration: d, ease }, this.t0 + t); return this; }
      ayun(t, dur, derajat = 5, sep = .5) { tl.fromTo(this.isi, { rotation: -derajat }, { rotation: derajat, duration: sep, ease: 'sine.inOut', yoyo: true, repeat: Math.max(1, Math.round(dur / sep) - 1), immediateRender: false }, this.t0 + t); return this; }
      loncat(t, h = 50) { tl.to(this.isi, { y: -h, duration: .16, yoyo: true, repeat: 1, ease: 'power2.out' }, this.t0 + t); return this; }
      // bagian yang bisa bergerak, lihat katalog: bagian(t, '.baling', {rotation: 720, svgOrigin: '0 -120', duration: 3, ease: 'none'})
      bagian(t, sel, v) { tl.to($$(sel, this.isi), v, this.t0 + t); return this; }
    }

    /* ---------- adegan ----------
       isi: { sekar: {x, y, s, armL, armR, kaki, emosi, kondisi, pegangR, ...}, meja: {benda: 'meja', x, y, s}, papan: {svg: '...'} }
       nama kunci bebas; tokoh dikenali dari kuncinya atau dari `tokoh`. y tokoh kosong = berdiri di lantai; y benda = permukaan tempatnya. `depan: true` = di depan lapis dekat */
    function adegan(t0, t1, latar, pal, isi = {}) {
      const ent = Object.entries(isi).map(([nama, o]) => { o = { s: 1, x: 540, ...o }; if (!o.benda && !o.svg) { o.tokoh = o.tokoh || nama; if (!CH[o.tokoh]) throw Error(`tokoh "${o.tokoh}" tidak ada`); o.y = o.y ?? Kit.lantai - (CH[o.tokoh].mascot ? 466 : 690) * o.s; } else o.y = o.y ?? (o.benda ? Kit.lantai : 0); return [nama, o]; });
      const gambar = ([nama, o]) => `<g class="it it-${nama}" transform="${S('translate(', o.x, o.y - (o.benda ? Kit.BENDA[o.benda]?.dasar * o.s : 0), ')') + (o.tokoh ? '' : ` rotate( ${o.rot || 0} )`)} scale( ${o.s} )">${o.tokoh ? Kit.character(o.tokoh, o) : `<g class="gerakb">${o.svg || Kit.benda(o.benda, { ...o, x: 0, y: 0, s: 1, rot: 0 })}</g>`}</g>`;
      const p = Kit.place(latar, pal), lapis = d => ent.filter(e => !!e[1].depan === d).map(gambar).join('');
      const el = klip(t0, t1, 1 + nomor % 2, svg(`<g class="guncang"><g>${p.far}${p.mid}<g class="cast"><g class="fxbelakang"></g>${lapis(false)}<g class="fxdunia"></g></g>${p.near}<g class="cast">${lapis(true)}</g></g></g>${p.grade}<g class="fxlayar"></g>`));
      const a = { t0, t1, el, kam: [] }, dur = t1 - t0;
      // poros kamera dipasang sekali saat lapis masih diam
      Object.keys(DALAM).forEach(c => gsap.set($$(`.guncang > g > .${c}`, el), { svgOrigin: '540 860' }));
      $$('.sway, .sway2', el).forEach((w, i) => tl.fromTo(w, { rotation: -2.4, transformOrigin: '50% 0%' }, { rotation: 2.4, duration: 1.35 + i % 3 * .2, ease: 'sine.inOut', yoyo: true, repeat: Math.ceil(dur / 1.35), immediateRender: false }, t0));
      $$('.cloud', el).forEach((w, i) => tl.fromTo(w, { x: 0 }, { x: 30 + i * 14, duration: dur, ease: 'none', immediateRender: false }, t0));
      $$('.oil > g', el).forEach((w, i) => tl.fromTo(w, { scaleX: 1, scaleY: 1 }, { scaleX: 1.06, scaleY: .94, transformOrigin: '50% 100%', duration: .5 + i % 3 * .08, ease: 'sine.inOut', yoyo: true, repeat: Math.ceil(dur / .5), immediateRender: false }, t0));
      for (const [nama, o] of ent) { const w = el.querySelector('.it-' + nama); a[nama] = o.tokoh ? new Aktor(w, o, t0, t1) : new Barang(w, o, t0); }
      // kamera: [x, y, zoom, putar] atau 'ekstrem|dekat|sedang|lebar:nama'
      const sasaran = v => { if (typeof v !== 'string') return v; const [jarak, nama] = v.split(':'), k = nama && a[nama]; if (nama && !k) throw Error(`kamera: "${nama}" tidak ada di adegan`); if (!k || jarak === 'lebar') return [540, 900, 1.04, 0];
        const turun = k.c && !k.c.mascot ? KAKI[k.poseNow.kaki].dy * k.s : 0, z = { ekstrem: 2.5, dekat: 1.75, sedang: 1.32 }[jarak]; if (!z) throw Error(`kamera: jarak "${jarak}" tidak ada`); return [540 + (k.x - 540) * (jarak === 'sedang' ? .75 : 1), k.y + turun + { ekstrem: 10, dekat: 40, sedang: 130 }[jarak] * k.s, z, 0]; };
      a.kamera = (t, d, dari, ke, ease = 'sine.inOut') => { const A = dari && jepit(sasaran(dari)), B = jepit(sasaran(ke)); a.kam.push([t, d, B]); for (const [c, dl] of Object.entries(DALAM)) $$(`.guncang > g > .${c}`, el).forEach(w => { const b = { ...layar(B[0], B[1], B[2], dl), rotation: B[3] || 0, duration: Math.max(.001, d), ease }; A ? tl.fromTo(w, { ...layar(A[0], A[1], A[2], dl), rotation: A[3] || 0 }, { ...b, immediateRender: false }, t0 + t) : tl.to(w, b, t0 + t); }); return a; };
      a.potong = (t, ke) => a.kamera(t, .001, ke, ke); // ganti shot tanpa transisi
      a.guncang = (t, d = .4, kuat = 14) => { const g = $$('.guncang', el), n = Math.max(1, Math.round(d / .08)) * 2 - 1; tl.fromTo(g, { x: -kuat, y: kuat * .4 }, { x: kuat, y: -kuat * .4, duration: .04, ease: 'none', yoyo: true, repeat: n, immediateRender: false }, t0 + t).set(g, { x: 0, y: 0 }, t0 + t + .04 * (n + 1)); return a; };
      a.cap = (h, t, d, o) => (cap(h, t0 + t, d, o), a);
      a.suara = (nama, t, o) => (suara(nama, t0 + t, o), a);
      // dunia: true = ikut bergerak dengan kamera; belakang: true = ikut kamera, di belakang tokoh dan benda
      a.efek = (nama, t, d, o = {}) => (efekDi(el.querySelector(o.belakang ? '.fxbelakang' : o.dunia ? '.fxdunia' : '.fxlayar'), nama, t0 + t, d, o), a);
      a._tutup = () => { for (const [n] of ent) a[n].kedipOtomatis?.();
        // kamera tidak pernah berhenti: sela di antara gerakan diisi dorongan pelan
        if (!a.kam.length) return a.kamera(0, dur, [540, 900, 1.03, -.4], [540, 890, 1.12, .4], 'sine.inOut'); const k = a.kam.slice().sort((x, y) => x[0] - y[0]); if (k[0][0] > .05) k.unshift([0, 0, [540, 900, 1.04, 0]]);
        k.forEach(([t, d, B], i) => { const m = t + d, h = (k[i + 1]?.[0] ?? dur) - m; if (h > .3) a.kamera(m, h - .001, null, [B[0], B[1] - 4, B[2] * (1 + Math.min(.05, h * .016)), (B[3] || 0) + (i % 2 ? -.7 : .7)], 'none'); }); };
      daftar.push(a); return a;
    }
    const daftar = [];
    return { tl, durasi, adegan, cap,
      // transisi menutup layar di tengah durasinya; `t` = saat adegan berganti
      transisi: (nama, t, d = .8, o = {}) => { ganti.push(t); if (o.suara !== false) (Kit.BUNYI[nama]?.(d, o) || []).forEach(([n, , v]) => suara(n, t - .2, v, 1)); return efekDi(atas.querySelector('.fxatas'), nama, t - d / 2, d, o); },
      suara: (nama, t, o) => suara(nama, t, o),
      // suasana mencekam: dengung dari t0 sampai t1, dan pop serta whoosh otomatis di rentang itu dimatikan supaya tidak merusak tegangnya
      mencekam: (t0, t1, o = {}) => { sunyi.push([t0, t1]); suara('tegang', t0, { dur: t1 - t0, masuk: .6, keluar: .15, ...o }); },
      efek: (nama, t, d, o = {}) => efekDi(atas.querySelector('.fxatas'), nama, t, d, o),
      selesai() { daftar.forEach(a => a._tutup());
        // ganti adegan tanpa transisi tetap diberi whoosh, bergantian
        daftar.filter(a => a.t0 > 0 && !ganti.some(t => Math.abs(t - a.t0) < .5)).forEach((a, i) => suara(i % 2 ? 'swoosh' : 'whoosh', a.t0 - .1, {}, 1)); pasangSuara(); tl.set({}, {}, durasi); window.__timelines = { main: tl }; },
    };
  };
})();
