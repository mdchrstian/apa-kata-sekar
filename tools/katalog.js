// node tools/katalog.js : menulis ulang referensi/katalog.md dari isi kit
const fs = require('fs'), path = require('path'), vm = require('vm'), D = path.join(__dirname, '..');
const c = vm.createContext({}); for (const f of ['core', 'karakter', 'latar', 'benda', 'efek', 'suara']) vm.runInContext(fs.readFileSync(`${D}/kit/${f}.js`, 'utf8'), c, { filename: f });
const Kit = vm.runInContext('Kit', c), E = Object.entries, n = o => Object.keys(o).length, sel = s => String(s ?? '').replace(/\|/g, '/');
if (process.argv[2] === '--kategori') { console.log([...new Set(Object.values(Kit[process.argv[3].toUpperCase()]).map(v => v.kategori))].join(' ')); process.exit(); }
// tiap gambar dicoba sekali; id unik membuat yang rusak langsung ketahuan di sini
for (const [k, b] of E(Kit.BENDA)) { if (!b.name || !b.kategori || !(b.tinggi > 0) || typeof b.dasar !== 'number' || /NaN|undefined/.test(Kit.benda(k))) throw Error('benda rusak: ' + k); }
for (const [k, e] of E(Kit.EFEK)) if (!e.name || typeof e.gerak !== 'function' || /NaN|undefined/.test(e.draw(e.contoh || {}))) throw Error('efek rusak: ' + k);
for (const k in Kit.PL) for (const p in Kit.PAL) if (/NaN|undefined/.test(Kit.frame(k, p))) throw Error('latar rusak: ' + k);
for (const k in Kit.CH) for (const e in Kit.EMOSI) if (/NaN|undefined/.test(Kit.character(k, { emosi: e }))) throw Error(`tokoh rusak: ${k} ${e}`);
for (const [k, f] of E(Kit.BUNYI)) { if (!Kit.EFEK[k]) throw Error('bunyi tanpa efek: ' + k); for (const [s, t] of f(2, Kit.EFEK[k].contoh || {})) if (!Kit.SUARA[s] || !(t >= 0)) throw Error(`bunyi rusak: ${k} ${s}`); }
for (const k in Kit.SUARA) if (!fs.existsSync(`${D}/kit/sfx/${k}.mp3`)) throw Error('berkas suara tidak ada: ' + k);
const kel = reg => { const g = {}; for (const [k, v] of E(reg)) (g[v.kategori] ||= []).push([k, v]); return E(g); };
const LEN = { rest: 'di samping', hip: 'berkacak pinggang', belakang: 'di balik punggung', hold: 'menggenggam di depan perut', cheek: 'di pipi', wave: 'melambai', up: 'memegang sisi kepala', tunjuk: 'menunjuk ke samping', atas: 'telunjuk ke atas (tips)', jempol: 'jempol', pikir: 'telunjuk di dagu', mulut: 'menutup mulut, makan, minum, sikat gigi', muka: 'telapak menutup muka', kepala: 'memegang kepala (pusing, panik)', garuk: 'menggaruk kepala', dada: 'telapak di dada', silang: 'melintang di perut', tawar: 'telapak terbuka rendah', bahu: 'angkat bahu', pegang: 'memegang benda setinggi dada', pamer: 'mengangkat benda di samping wajah', sorak: 'tangan ke atas', layar: 'memegang HP di depan dada', tarik: 'terentang' };
const KAK = { berdiri: 'berdiri', duduk: 'duduk di kursi', sila: 'duduk bersila di lantai', jongkok: 'jongkok', lebar: 'kaki terbuka', angkat: 'berjinjit' };
const daftar = o => E(o).map(([k, v]) => `\`${k}\` ${v}`).join(' · ');
const md = `# Katalog kit

Dibuat otomatis oleh \`tools/katalog.js\`. Gambarnya ada di \`referensi/lembar/\`.

## Tokoh (${n(Kit.CH)}) · lembar \`tokoh.jpg\`

| Kunci | Nama | Peran |
| --- | --- | --- |
${E(Kit.CH).map(([k, v]) => `| \`${k}\` | ${v.name} | ${v.peran} |`).join('\n')}

\`tetes\` dan \`kuman\` adalah maskot: tidak punya pose kaki, kondisi kulit, atau tampak belakang.

## Emosi (${n(Kit.EMOSI)}) · lembar \`emosi.jpg\`

${Object.keys(Kit.EMOSI).map(k => `\`${k}\``).join(' ')}

## Pose · lembar \`pose.jpg\`

**Lengan (${n(Kit.POSE)})**, untuk \`armL\`/\`armR\` dan \`pose(t, {L, R})\`: ${daftar(Object.fromEntries(Object.keys(Kit.POSE).map(k => [k, LEN[k] || ''])))}

**Kaki (${n(Kit.KAKI)})**, untuk \`kaki\`: ${daftar(Object.fromEntries(Object.keys(Kit.KAKI).map(k => [k, KAK[k] || ''])))}

## Kondisi (${n(Kit.KONDISI)}) · lembar \`kondisi.jpg\`

${E(Kit.KONDISI).map(([k, v]) => `\`${k}\` ${v.name}`).join(' · ')}

## Latar (${n(Kit.PL)}) · lembar \`latar-pagi.jpg\`, \`latar-sore.jpg\`, \`latar-malam.jpg\`

Palet: ${E(Kit.PAL).map(([k, v]) => `\`${k}\` (${v.name})`).join(', ')}.

| Kunci | Tempat | Kegunaan | Ruang tokoh (x tengah) | Dudukan (y) | Permukaan benda (y) |
| --- | --- | --- | --- | --- | --- |
${E(Kit.PL).map(([k, v]) => `| \`${k}\` | ${v.name} | ${sel(v.note)} | ${v.ruang} | ${v.dudukan} | ${v.permukaan} |`).join('\n')}

## Benda (${n(Kit.BENDA)}) · lembar \`benda-<kategori>.jpg\`

${kel(Kit.BENDA).map(([g, l]) => `### ${g}\n\n| Kunci | Benda | Tinggi | Opsi | Bagian bergerak |\n| --- | --- | --- | --- | --- |\n${l.map(([k, v]) => `| \`${k}\` | ${v.name} | ${Math.round(v.tinggi)} | ${sel(v.opsi)} | ${sel(v.bagian)} |`).join('\n')}`).join('\n\n')}

## Efek (${n(Kit.EFEK)}) · lembar \`efek-<kategori>.jpg\`

${kel(Kit.EFEK).map(([g, l]) => `### ${g}\n\n| Kunci | Efek | Opsi |\n| --- | --- | --- |\n${l.map(([k, v]) => `| \`${k}\` | ${sel(v.name)} | ${sel(v.opsi)} |`).join('\n')}`).join('\n\n')}

## Suara (${n(Kit.SUARA)}) · berkas \`kit/sfx/\`, aturan di \`referensi/suara.md\`

| Kunci | Bunyi | Kapan | Lama (dtk) |
| --- | --- | --- | --- |
${E(Kit.SUARA).map(([k, v]) => `| \`${k}\` | ${v.name} | ${v.kapan} | ${v.dur} |`).join('\n')}
`;
fs.writeFileSync(`${D}/referensi/katalog.md`, md); console.log(`tokoh ${n(Kit.CH)}, emosi ${n(Kit.EMOSI)}, lengan ${n(Kit.POSE)}, kondisi ${n(Kit.KONDISI)}, latar ${n(Kit.PL)}, benda ${n(Kit.BENDA)}, efek ${n(Kit.EFEK)}, suara ${n(Kit.SUARA)}`);
