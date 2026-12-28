// isi lembar contoh: membagi kanvas 1650x1500 menjadi kotak sebesar mungkin
const tl = gsap.timeline({ paused: true }), [JENIS, ISI, EXTRA] = ARG, svgns = 'xmlns="http://www.w3.org/2000/svg"';
function kisi(list, rasio) { // list: [judul, viewBox, isi]
  let best = [0]; for (let k = 1; k <= list.length; k++) { const b = Math.ceil(list.length / k), w = Math.min(1650 / k, (1500 / b - 34) * rasio); if (w > best[0]) best = [w, k]; }
  const [w, k] = best, h = w / rasio + 34;
  return list.map(([t, vb, isi], i) => `<svg x="${(i % k) * w + 4}" y="${Math.floor(i / k) * h + 4}" width="${w - 8}" height="${h - 38}" viewBox="${vb}">${isi}</svg><text x="${(i % k) * w + w / 2}" y="${Math.floor(i / k) * h + h - 10}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="20" fill="#3a1a35">${t}</text>`).join('');
}
const kunci = (reg, s) => s === 'semua' ? Object.keys(reg) : s.split(',').flatMap(k => reg[k] ? [k] : Object.keys(reg).filter(q => reg[q].kategori === k));
const sekar = Kit.character ? `<g transform="translate(540,${Kit.lantai - 690})">${Kit.character('sekar')}</g>` : '';
let isi = '';
if (JENIS === 'latar') isi = kisi(kunci(Kit.PL, ISI).flatMap(k => (EXTRA || 'pagi,sore,malam').split(',').map(p => [`${k} / ${p}`, '0 0 1080 1920', Kit.frame(k, p, Kit.PL[k].tanpaTokoh ? '' : sekar)])), 9 / 16);
// kepalan tangan di belakang benda = ukuran pembanding
if (JENIS === 'benda') isi = kisi(kunci(Kit.BENDA, ISI).map(k => { const b = Kit.BENDA[k], z = Math.max(150, b.tinggi * .62), cy = b.dasar - b.tinggi / 2; return [`${k} ${b.tinggi}`, `${-z} ${cy - z} ${2 * z} ${2 * z}`, `<circle r="31" fill="#ebb488" stroke="#3a1a35" stroke-width="11"/>${Kit.benda(k)}`]; }), 1);
// tokoh: kotak penuh badan, kecuali emosi dan kondisi yang cukup kepala dan bahu
if (JENIS === 'tokoh') {
  const badan = '-380 -440 760 1200', kepala = '-270 -400 540 680', T = (k, o) => Kit.character(k, o), dua = ['hip', 'belakang', 'hold', 'kepala', 'tawar', 'bahu', 'sorak', 'layar', 'tarik'];
  isi = {
    semua: () => kisi(Object.keys(Kit.CH).flatMap(k => [[k, badan, T(k)], ...(k === 'tetes' || k === 'kuman' ? [] : [[k + ' belakang', badan, T(k, { belakang: true })]])]), 760 / 1200),
    emosi: () => kisi(Object.keys(Kit.EMOSI).map(e => [e, kepala, T('sekar', { emosi: e })]), 540 / 680),
    pose: () => kisi([...Object.keys(Kit.POSE).map(p => [p, badan, T('sekar', { armL: p, armR: dua.includes(p) ? p : 'rest' })]), ...Object.keys(Kit.KAKI).map(p => ['kaki: ' + p, badan, T('sekar', { kaki: p })])], 760 / 1200),
    kondisi: () => kisi(Object.keys(Kit.KONDISI).map(q => [q, kepala, T('sekar', { kondisi: [q] })]), 540 / 680),
  }[ISI]();
}
if (JENIS === 'efek') isi = kisi(kunci(Kit.EFEK, ISI).map(k => [k, '0 0 1080 1920', `<rect width="1080" height="1920" fill="#e58a6c"/>${Kit.EFEK[k].denganTokoh === false ? '' : sekar}<g class="fx fx-${k}">${Kit.EFEK[k].draw(Kit.EFEK[k].contoh || {})}</g>`]), 9 / 16);
if (JENIS === 'js') isi = `<svg width="1650" height="1500" viewBox="${EXTRA || '0 0 1650 1500'}">${new Function(ISI.includes('return') ? ISI : 'return ' + ISI)()}</svg>`;
document.getElementById('A').innerHTML = `<svg ${svgns} viewBox="0 0 1650 1500">${isi}</svg>`;
// benda lebar (meja, laptop, selimut) diperkecil sampai muat
if (JENIS === 'benda') document.querySelectorAll('#A > svg > svg').forEach(v => { const b = v.getBBox(), z = Math.max(b.width, b.height, 260) / 2 + 14; v.setAttribute('viewBox', `${b.x + b.width / 2 - z} ${b.y + b.height / 2 - z} ${2 * z} ${2 * z}`); });
if (JENIS === 'efek') kunci(Kit.EFEK, ISI).forEach(k => Kit.EFEK[k].gerak(tl, document.querySelector('.fx-' + k), 0, 3, Kit.EFEK[k].contoh || {}));
tl.set({}, {}, 6); window.__timelines = { main: tl };
