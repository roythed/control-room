// Writes site/en: every script with English texts, a mirrored stylesheet, and the hidden question bank
const L = require('./lib'), fs = require('fs'), path = require('path'), rtlcss = require('rtlcss'), postcss = require('postcss'), OUT = L.SITE + 'en/', D = L.load(), miss = new Map();
fs.mkdirSync(OUT, {recursive: true}); for (const f of fs.readdirSync(OUT)) if (f !== 'manual.pdf') fs.rmSync(OUT + f); const no = (k, f) => miss.set(k, f), cap = s => s && s[0].toUpperCase() + s.slice(1);
D['app::חדר בקרה'] = 'Control Room';
for (const f of L.FILES) {
  let o = L.transform(fs.readFileSync(L.SITE + f + '.js', 'utf8'), D, f, no).replace(/dir="rtl"/g, 'dir="ltr"').replace(/direction="rtl"/g, 'direction="ltr"').replaceAll("'he-IL'", "'en-GB'");
  const must = (a, b) => { if (!o.includes(a)) throw Error(f + ': ' + a); o = o.replaceAll(a, b); };
  if (f === 'app') { must('href="manual.pdf"', 'href="en/manual.pdf"'); o = o.replace(/Arrow(Left|Right)/g, (m, d) => 'Arrow' + (d === 'Left' ? 'Right' : 'Left')); must("'p' + r[0] + r[1]", "'p' + r[0] + (r[0] === '8080' ? 'HTTP \\u05d7\\u05dc\\u05d5\\u05e4\\u05d9' : r[1])"); must('> 0 ? -60 : 60', '> 0 ? 60 : -60'); must('> 0 ? -4 : 4}deg', '> 0 ? 4 : -4}deg'); }
  if (f === 'art') { // processes run from left to right in English
    must("cab('M322 100H38') + fl('M322 100H38'", "cab('M38 100H322') + fl('M38 100H322'"); must('322 - i * 71', '38 + i * 71'); must("'M312 62H60Q26 62 26 120T60 178H312'", "'M48 62H300Q334 62 334 120T300 178H48'"); must('304 - i * 116 : 72 + (i - 3) * 116', '56 + i * 116 : 288 - (i - 3) * 116');
    must("'M318 52H52Q20 52 20 90T52 130H310Q342 130 342 168T310 206H60'", "'M42 52H308Q340 52 340 90T308 130H50Q18 130 18 168T50 206H300'"); for (const [a, x, b] of [['1 Recon', 308, 52], ['3 Delivery', 60, 300], ['4 Exploit', 90, 270], ['5 Install', 250, 110], ['6 C2', 280, 80], ['7 Objectives', 100, 260]]) must(`'${a}', ${x},`, `'${a}', ${b},`);
    must("cab('M320 190H40') + fl('M320 190H40'", "cab('M40 190H320') + fl('M40 190H320'"); must('312 - i * 84', '48 + i * 84'); must("tx(250, 26, 'The cost", "tx(110, 26, 'The cost"); must('-Math.PI / 2 - i * Math.PI / 3', '-Math.PI / 2 + i * Math.PI / 3'); must("'M180 42A128 86 0 1 0 180 214A128 86 0 1 0 180 42'", "'M180 42A128 86 0 1 1 180 214A128 86 0 1 1 180 42'"); must("'Internal', 12.500", "'Internal', 14");
    must('R(200, 130, 120, 24', 'R(20, 130, 120, 24'); must('tx(260, 147', 'tx(80, 147'); must('tx(196, 174', 'tx(164, 174'); must("tx(180, 116, 'Urgent! Your account closes in an hour', 16", "tx(170, 116, 'Urgent! Your account closes in an hour', 14.500"); }
  if (f === 'motion') { must('translateX(${dir * -34}px)', 'translateX(${dir * 34}px)'); must('translateX(${-(i * 26)}px)', 'translateX(${i * 26}px)'); }
  if (f === 'terms') { const w = {}; new Function('window', fs.readFileSync(L.SITE + 'terms.js', 'utf8'))(w); o += '\n// Hebrew names, so a search in Hebrew works in English too\nwindow.ALT = ' + JSON.stringify([...w.PROF.filter(p => p[2].length).map(p => [p[0], ...p[2]]), ...w.GLOSS.map(g => [g[1].split(',')[0], g[0]])]) + ';\n'; }
  if (f === 'data' && fs.existsSync(__dirname + '/secs.json')) o += '\n// Which part of the chapter explains each question\nwindow.SECS = ' + fs.readFileSync(__dirname + '/secs.json', 'utf8') + ';\nwindow.ORDS = ' + fs.readFileSync(__dirname + '/orders.json', 'utf8') + ';\n';
  new (require('vm').Script)(o); fs.writeFileSync(OUT + f + '.js', o);
}
{ const b = L.bank(), one = v => cap((D[v] ?? D[v.trim()] ?? (L.HEB.test(v) ? (no(v, 'bank'), v) : v)).split('|')[0]), j = b.j.map(x => { const y = L.deep(x, one); if (x.g) y.g = x.g.map(g => [one(g[0]), [...new Set(g[1].flatMap(w => (D[w] ?? w).toLowerCase().split('|')))]]); return y; });
  const z = L.zlib.deflateSync(Buffer.from(JSON.stringify(j)), {level: 9}).toString('base64'); fs.writeFileSync(OUT + 'bank.js', b.t.replace(b.b, z)); }
// The stylesheet is mirrored, except for parts that are left to right in both languages
const KEEP = /(^|[\s,>])(pre|\.g9code|\.stage|\.msg|\.lanes|\.acts|\.sw\b|\.sw |\.ss\b|\.mp\b|\.mR|\.mL|\.mn\b|\.mn2|\.mll|\.nw\b|\.tg\b|\.swf|\.hs\b|\.tm\b|\.cmdx|\.film svg|\.art svg|\.tb9|\.to9|\.ti9|\.sg9|\.cx9 pre|\.sh9|\.way9|\.spot|\.unl|\.hole|\.gls|\.cab|\.vh|\.tcard|#fx|\.room|\.tip2)/;
const css = postcss.parse(fs.readFileSync(L.SITE + 'style.css', 'utf8')), flip = postcss([rtlcss]);
css.walkRules(r => { if (r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return; if (KEEP.test(r.selector) && !/\.cmdx span|\.mb2|\.pfx>summary small|\.pf9 header p/.test(r.selector)) return;
  const dir = r.nodes.filter(d => d.prop === 'direction').map(d => d.value), x = flip.process(`a{${r.nodes.map(String).join(';')}}`, {from: undefined}).root.first; x.nodes.filter(d => d.prop === 'direction').forEach((d, i) => d.value = dir[i]); r.removeAll(); x.nodes.forEach(n => r.append(n.clone())); });
fs.writeFileSync(OUT + 'style.css', css.toString().replace(/url\((["']?)vendor\//g, 'url($1../vendor/').replace(/dir=rtl/g, 'dir=ltr'));
console.log('missing', miss.size); for (const [k, f] of [...miss].slice(0, 40)) console.log(f, '|', k.slice(0, 160));
let heb = 0; for (const f of fs.readdirSync(OUT)) if (/js$|css$/.test(f)) { const t = fs.readFileSync(OUT + f, 'utf8'); (t.match(/.{0,40}[\u05d0-\u05ea]+.{0,40}/g) || []).forEach(x => { if (f !== 'terms.js') { heb++; if (heb < 30) console.log('HEB', f, x); } }); }
