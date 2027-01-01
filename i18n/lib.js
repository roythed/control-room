// Finds every Hebrew text in the scripts, and writes an English copy of each script with the same code
const acorn = require('acorn'), fs = require('fs'), path = require('path'), zlib = require('zlib'), SITE = path.join(__dirname, '../site/');
const HEB = /[\u05d0-\u05ea]/, FILES = ['data', 'extra', 'more', 'kit', 'art', 'calc', 'film', 'terms', 'ops', 'shell', 'gen', 'story', 'play', 'labs', 'crew', 'account', 'local', 'update', 'sound', 'motion', 'app'];
const M0 = '\ue000', M1 = '\ue001', MARK = /\ue000(\d+)\ue001/g;
// A text is cut at tags, so each piece is one phrase. Values inside it are shown as {0}, {1} and can change order
function pieces(s, whole) {
  if (whole || !/<\/?[a-z]|>/i.test(s)) return [[0, s.length]];
  const out = []; let at = 0, m; const re = /<\/?[a-zA-Z][^<>]*>?|^[^<]*?>/g;
  while ((m = re.exec(s))) { out.push([at, m.index]); for (const a of m[0].matchAll(/([\w-]+)="([^"]*)"?/g)) if (HEB.test(a[2])) { const i = m.index + a.index + a[1].length + 2; out.push([i, i + a[2].length]); } at = re.lastIndex; if (!m[0].length) re.lastIndex++; }
  out.push([at, s.length]); return out.sort((a, b) => a[0] - b[0]);
}
const show = s => s.replace(MARK, '{$1}');
function trans(s, dict, f, miss, whole) {
  if (!HEB.test(s)) return s; let o = '', at = 0;
  for (const [a, b] of pieces(s, whole || (f === 'film' && /^\d[?>+~]/.test(s)))) { const t = s.slice(a, b); if (!HEB.test(t)) continue;
    const parts = f === 'film' ? t.split(/(;\s*)/) : [t]; let r = '';
    for (const p of parts) { if (!HEB.test(p)) { r += p; continue; } let pre = /^\s*/.exec(p)[0], post = /\s*$/.exec(p)[0], core = p.slice(pre.length, p.length - post.length); if (f === 'film') { const k = core.search(/["\u05d0-\u05ea]/); const j = core.slice(0, k).lastIndexOf(' ') + 1; pre += core.slice(0, j); core = core.slice(j); }
      const key = show(core); let e = dict[f + '::' + key] ?? dict[key]; if (e === undefined) { miss(key, f); e = key; } r += pre + e.replace(/\{(\d+)\}/g, (x, n) => core.includes(M0 + n + M1) ? M0 + n + M1 : x) + post; }
    o += s.slice(at, a) + r; at = b; }
  return o + s.slice(at);
}
function transform(code, dict, f, miss) {
  const ast = acorn.parse(code, {ecmaVersion: 'latest', sourceType: 'script'});
  const q1 = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n').replace(/\u2028/g, '\\u2028') + "'", tq = s => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
  const src = n => { const K = kids(n); let o = '', at = n.start; for (const k of K) { o += code.slice(at, k.start) + gen(k); at = k.end; } return o + code.slice(at, n.end); };
  const kids = n => { const a = []; for (const k in n) { const v = n[k]; if (k === 'start' || k === 'end' || k === 'type') continue; if (Array.isArray(v)) v.forEach(x => x?.type && a.push(x)); else if (v?.type) a.push(v); } const s = a.sort((x, y) => x.start - y.start || y.end - x.end), o = []; let e = -1; for (const x of s) if (x.start >= e) { o.push(x); e = x.end; } return o; };
  const str = n => n.type === 'TemplateLiteral' || (n.type === 'Literal' && typeof n.value === 'string') || (n.type === 'BinaryExpression' && n.operator === '+' && (str(n.left) || str(n.right)));
  const chain = n => n.type === 'BinaryExpression' && n.operator === '+' && str(n) ? (str(n.left) ? [...chain(n.left), n.right] : [n.left, n.right]) : [n];
  function gen(n) {
    const t = code.slice(n.start, n.end); if (!HEB.test(t)) return t.includes("'he-IL'") ? t.replaceAll("'he-IL'", "'en-GB'") : t;
    if (n.type === 'Property' && !n.computed && !n.shorthand && !HEB.test(code.slice(n.value.start, n.value.end))) return t;
    if (n.type === 'Literal') return typeof n.value === 'string' ? q1(trans(n.value, dict, f, miss)) : t;
    if (n.type === 'TemplateLiteral') { let s = ''; n.quasis.forEach((q, i) => { s += q.value.cooked; if (i < n.expressions.length) s += M0 + i + M1; }); const o = trans(s, dict, f, miss); return '`' + o.split(MARK).map((x, i) => i % 2 ? '${' + gen(n.expressions[x]) + '}' : tq(x)).join('') + '`'; }
    if (n.type === 'BinaryExpression' && n.operator === '+' && str(n)) {
      const c = chain(n); let s = '', E = []; c.forEach(x => { if (x.type === 'Literal' && typeof x.value === 'string') s += x.value; else { s += M0 + E.length + M1; E.push(x); } });
      if (c.some(x => x.type === 'Literal' && typeof x.value === 'string' && HEB.test(x.value))) { const o = trans(s, dict, f, miss).split(MARK), P = o.map((x, i) => i % 2 ? (/^(Literal|Identifier|MemberExpression|CallExpression|TemplateLiteral|ParenthesizedExpression)$/.test(E[x].type) ? gen(E[x]) : '(' + gen(E[x]) + ')') : x ? q1(x) : '').filter(Boolean); return (/^['`]/.test(P[0]) ? '' : "'' + ") + P.join(' + '); }
    }
    return src(n);
  }
  return src(ast);
}
const bank = () => { global.window = {}; const t = fs.readFileSync(SITE + 'bank.js', 'utf8'), b = /BANK\s*=\s*["'`]([^"'`]+)/.exec(t)[1], raw = Buffer.from(b, 'base64'); let j; try { j = zlib.inflateSync(raw); } catch { j = zlib.inflateRawSync(raw); } return {t, b, j: JSON.parse(j.toString())}; };
const deep = (v, fn, k) => typeof v === 'string' ? (HEB.test(v) ? fn(v, k) : v) : Array.isArray(v) ? v.map(x => deep(x, fn, k)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([a, x]) => [a, deep(x, fn, a)])) : v;
const load = () => fs.existsSync(__dirname + '/en.json') ? JSON.parse(fs.readFileSync(__dirname + '/en.json', 'utf8')) : {};
module.exports = {FILES, SITE, HEB, transform, trans, bank, deep, load, zlib};
