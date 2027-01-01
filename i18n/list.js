// node list.js            totals of what is missing per file
// node list.js data 120   the next 120 missing texts of one file, numbered; the numbers are kept in cur.json
const L = require('./lib'), fs = require('fs'), D = L.load(), [f, n] = process.argv.slice(2), todo = {};
const seen = new Set(), miss = (k, x) => { if (!seen.has(k)) { seen.add(k); (todo[x] ||= []).push(k); } };
for (const x of L.FILES) L.transform(fs.readFileSync(L.SITE + x + '.js', 'utf8'), D, x, miss);
L.deep(L.bank().j, v => { if (D[v.trim()] === undefined) miss(v, 'bank'); return v; });
if (!f) { let t = 0, c = 0; for (const k in todo) { const s = todo[k].join('').length; console.log(k, todo[k].length, s); t += todo[k].length; c += s; } console.log('total', t, c); }
else { const a = (todo[f] || []).slice(0, +n || 100); fs.writeFileSync(__dirname + '/cur.json', JSON.stringify(a)); a.forEach((x, i) => console.log(i + 1 + '|' + x.replace(/\n/g, '\\n'))); }
