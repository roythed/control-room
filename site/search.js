// Search over everything that is taught. Hidden quiz questions are never part of the index.
window.SEARCH = (() => {
  const FIN = {'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ'}, HEB = /^[\u05d0-\u05ea]+$/;
  const fold = s => String(s).toLowerCase().normalize('NFC').replace(/[\u0591-\u05c7"'\u05f3\u05f4\u2019`]/g, '').replace(/[\u05da\u05dd\u05df\u05e3\u05e5]/g, c => FIN[c]);
  // Words with their place in the original text. Dots, slashes and hyphens stay inside a word only between letters and digits
  const words = s => [...String(s).matchAll(/[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}"'\u05f3\u05f4\u2019]|[.:_\/](?=[\p{L}\p{N}]))*/gu)].map(m => ({w: fold(m[0]), at: m.index, n: m[0].length}));
  const flat = v => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(flat) : v && typeof v === 'object' ? Object.values(v).flatMap(flat) : [];
  const STOP = new Set('מה זה זאת הוא היא איך למה של את עם על או גם כמו יש the a an is are of to in on for and or what how why does do'.split(' ').map(fold));
  // Words of a question that carry no subject
  const STOP2 = new Set([...STOP, ...'האם מתי איפה מי כמה איזה איזו אילו אותו אותה אותם אני אתה אנחנו הם הן שלי שלך שלו לי לך לנו להם אין כן לא רק כל כי אם אז אבל עוד כבר יותר פחות מאוד צריך צריכים אפשר יכול יכולה רוצה עושים עושה לעשות קורה קרה יודעים לדעת מהו מהי הכוונה תסביר הסבר הבדל בין לבין מול לעומת סיבה פתאום בכלל ממש משהו מישהו אצל אצלי עכשיו היה הייתה זאת אומר אומרת אומרים פקודה פקודות איזשהו i my me you your we our they it this that these those can could should would will do did does done have has had be been am was were not no yes if then but so at by from with about when where who which there here some any much many more less very get gets got need want happens happened mean means explain difference between versus vs compare tell know command use used using please thanks hello hi בבקשה תודה שלום היי just im its dont doesnt cant wont'.split(' ').map(fold)]);
  let IX = null, GR = null, AX = null;
  const groups = () => { if (GR) return GR; GR = new Map(); const add = l => { const g = [...new Set(l.filter(Boolean).map(x => words(x).map(z => z.w).join(' ')).filter(x => x.length > 1))]; if (g.length > 1) for (const x of g) GR.set(x, [...new Set([...(GR.get(x) || []), ...g])]); };
    for (const p of window.PROF) add([p[0], p[1], ...p[2]]); for (const g of window.GLOSS) add([g[0], ...g[1].split(',')]); for (const a of window.ALT || []) add(a); return GR; };
  function build(D, X, M, ART, chap, simch, txt) {
    IX = []; AX = null; const add = (k, t, sub, h, parts, l, top = 0) => IX.push({k, t, sub, h, l, top, tw: words(t), p: parts.filter(Boolean).map(x => ({x, w: words(x)}))});
    const where = c => txt.ch.replace('#', c.n).replace('@', c.t);
    for (const c of Object.values(chap)) { add('learn', c.t, txt.whole, 'learn-' + c.id, (window.STORY.ch[c.id] || []).slice(0, 3).flatMap(flat), c.l.id, 1);
      c.s.forEach((s, i) => { if (s.b[0]?.[0] === 'prof' || s.b[0]?.[0] === 'ops') return; add('learn', s.t, where(c), 'learn-' + c.id + '-' + (i + 1), [s.n, ...(s.w || []).map(x => x[0] + ', ' + x[1] + ' – ' + x[2])].concat(s.b.flatMap(b => b[0] === 'env' ? b[1].map(k => CLI.ENV[k].slice(0, 4).join(' ')) : b[0] === 'table' ? b[1].map(r => r.join(' – ')) : b[0] === 'voc' || b[0] === 'cmd' ? b[1].map(r => r.join(' – ')) : b[0] === 'd' ? [b[1] + ' – ' + b[2]] : b[0] === 'calc' ? [b[2]] : flat(b.slice(1)))), c.l.id); }); }
    window.PROF.forEach((p, i) => add('term', p[0] + (p[2][0] && fold(p[2][0]) !== fold(p[0]) ? ', ' + p[2][0] : ''), p[1], 'prof:' + i, [...p.slice(4, 9), p[2].join(', ')], '', 3));
    const seen = new Set(window.PROF.map(p => fold(p[0])));
    for (const g of window.GLOSS) if (!seen.has(fold(g[1]))) { seen.add(fold(g[1])); add('term', fold(g[0]) === fold(g[1]) ? g[1] : g[1] + ', ' + g[0], '', 'gloss:' + g[1], [g[2]], '', 2); }
    for (const t of D.terms) if (!seen.has(fold(t[1]))) { seen.add(fold(t[1])); add('term', t[1], chap[t[3]] ? where(chap[t[3]]) : '', 'learn-' + t[3] + '-' + (t[4] + 1), [t[2]], t[0], 2); }
    for (const c of window.CMDS) add('cmd', c[0], c[2], 'cmds:' + c[0], [c[3], c[4], ...flat(c[5])], 'noc', 2);
    for (const s of window.SYS) add('sys', s.n, s.w, 'system-' + s.id, [...s.m.map(m => m.join(' – ')), ...s.d, s.q.join(' ')], s.l, 1);
    for (const id in window.OPS) { const o = window.OPS[id]; if (chap[id]) add('ops', o.t, where(chap[id]), 'ops-' + id, [o.w, ...o.s.map(s => [s[0], Array.isArray(s[1]) ? s[1][1] : s[1], s[2], s[3]].filter(Boolean).map(x => String(x).replace(/[.\s]+$/, '')).join('. ') + '.'), o.a], chap[id].l.id, 1); }
    for (const s of window.SHELL.scen) add('ops', s.t, txt.shell, 'shell-' + s.id, [s.w], '');
    for (const x of window.LABS) add('lab', x.t, txt.lab, 'lab-' + x.id, [x.b], x.l);
    for (const x of X.sims) add('see', x.t, txt.sim, 'sim-' + x.id, [x.d, ...x.s.map(s => s[2] + ' – ' + s[3])], x.l);
    for (const x of M.flows) add('see', x.t, txt.flow, 'flow-' + x.id, [x.d, ...x.n.map(n => flat(n).join('. '))], x.l);
    for (const x of ART) add('see', x.t, txt.art, 'art-' + x.id, flat(x.h), x.l);
    for (const x of [...X.scen, ...(M.cases || []).filter(c => !X.scen.includes(c))]) add('lab', x.t, txt.scen, 'case-' + x.id, [x.i], x.l);
    for (const x of window.STORY.inv) add('lab', x.t, txt.inv, 'inv-' + x.id, [x.i], x.l);
    for (const x of window.STORY.talk) add('lab', x.t, txt.talk, 'talk-' + x.id, [x.i], x.l);
    for (const e of IX) { const m = /^learn-(\w+)(?:-(\d+))?$/.exec(e.h); if (m && chap[m[1]]) { if (!m[2]) e.whole = 1; else if (e.k === 'learn' && chap[m[1]].s[m[2] - 1]?.b[0][0] === 'voc') e.rev = 1; } }
    for (const d of txt.kb || []) add(d.kind || 'kb', d.t, d.s, d.h, d.p, '', 2);
    const url = new Set(); IX = IX.filter(e => { const k = e.h + '|' + e.t; return !url.has(k) && url.add(k); });
  }
  const near = (a, b) => { const d = Math.abs(a.length - b.length), m = a.length > 7 ? 2 : 1; if (d > m || a[0] !== b[0]) return false; let p = [...Array(b.length + 1).keys()], pp = p; for (let i = 1; i <= a.length; i++) { const r = [i]; for (let j = 1; j <= b.length; j++) { r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) r[j] = Math.min(r[j], pp[j - 2] + 1); } pp = p; p = r; } return p[b.length] <= m; };
  const stem = q => HEB.test(q) && q.length > 4 ? q.replace(/(ימ|ות|יות|ית|ה|ת)$/, '') : !HEB.test(q) && q.length > 4 ? q.replace(/(?<=[a-z]{3})(es|s|ing|ed)$/, '') : q;
  // How well one word matches a searched word: 3 exact, 2.4 with a prefix letter, 2 start of word, 1 inside
  const one = (w, q, fz) => { if (w === q) return 3; if (HEB.test(w) && HEB.test(q)) { const m = /^[והבכלמש]{1,3}/.exec(w)?.[0].length || 0; for (let k = 1; k <= m; k++) { const r = w.slice(k); if (r === q && /^ו?(כש|מש|ש|מ|ב|ל|כ)?ה?$/.test(w.slice(0, k)) && !(r.length < 3 && /כ$/.test(w.slice(0, k)))) return 2.4; if (q.length > 2 && r.startsWith(q)) return 1.7; } } const s = stem(q); if (q.length > 1 && w.startsWith(q)) return 2; if (s !== q && s.length > 2 && w.replace(HEB.test(w) ? /^[והבכלמש](?=.{3})/ : /^$/, '').startsWith(s)) return 1.5; if (q.length > 3 && w.includes(q)) return 1; return fz && q.length > 3 && near(q, w) ? .8 : 0; };
  // A unit is one searched word or a known name, with its other names; returns the score and the matched places
  const hit = (ws, u, fz) => { let best = 0, at = []; u.forEach((ph, pi) => { for (let i = 0; i + ph.length <= ws.length; i++) { let s = 0, ok = true; for (let j = 0; j < ph.length && ok; j++) { const v = one(ws[i + j].w, ph[j], fz && !pi); if (!v || (pi && v < 2)) ok = false; s += v; } if (!ok) continue; s = s / ph.length * (pi ? .8 : 1) + (ph.length > 1 ? .5 : 0); if (s > best) best = s; at.push([ws[i].at, ws[i + ph.length - 1].at + ws[i + ph.length - 1].n]); } }); return [best, at]; };
  const units = q => { const all = words(q).map(x => x.w), keep = all.filter(x => !STOP.has(x)), t = keep.length ? keep : all, G = groups(), o = []; for (let i = 0; i < t.length;) { let n = Math.min(5, t.length - i), g; for (; n > 0; n--) if ((g = G.get(t.slice(i, i + n).join(' ')))) break; if (g) { const own = t.slice(i, i + n).join(' '); o.push([own, ...g.filter(x => x !== own)].map(x => x.split(' '))); i += n; } else o.push([[t[i++]]]); } return o; };
  const run = (U, fz, any) => { const R = []; for (const e of IX) { let sc = 0, got = 0; const B = e.p.map(() => 0); const th = U.map(u => hit(e.tw, u, fz)); U.forEach((u, k) => { let b = th[k][0] * 4; e.p.forEach((p, i) => { const v = hit(p.w, u, fz)[0]; if (v) B[i] += v + 2; if (v > b) b = v; }); if (!b && any === 0 && e.sub && hit(words(e.sub), u, fz)[0]) b = 1; if (b) got++; sc += b; }); if (!got || (!any && got < U.length)) continue; const full = th.every(x => x[0] >= 2.4) && U.reduce((a, u) => a + u[0].length, 0) >= e.tw.length - 1; const n = B.filter(Boolean).length, bi = n && !(e.k === 'term' && th.every(x => x[0] >= 2)) ? B.indexOf(Math.max(...B)) : 0; R.push({e, s: sc * (got / U.length) + (th.some(x => x[0]) ? e.top : 0) + (full ? 6 : 0) + Math.min(n, 6) * .25, bi, n}); } return R.sort((a, b) => b.s - a.s); };
  const S = {
    build, words, units, kit: {fold, words, one: (a, b, c) => one(a, b, c), STOP2}, ask: (q, ctx) => (AX ||= window.ASKX(S)).ask(q, IX, groups(), ctx), find1: h => IX.find(e => e.h === h), ready: () => !!IX, size: () => IX?.length || 0,
    find(q) { const U = units(q); if (!U.length || U.every(u => u[0].join('').length < 2)) return {U, r: [], mode: 'short'}; let r = run(U, 0, 0), mode = 'all'; if (!r.length && U.length > 1) { r = run(U, 0, 1); mode = 'some'; } if (!r.length) { r = run(U, 1, 0); mode = 'near'; if (!r.length && U.length > 1) r = run(U, 1, 1); } return {U, r, mode}; },
    // Places to mark in any text, joined when they touch
    marks(text, U, fz) { const ws = words(text), a = U.flatMap(u => hit(ws, u, fz)[1]).sort((x, y) => x[0] - y[0]), o = []; for (const [s, e] of a) { const l = o[o.length - 1]; if (l && s <= l[1]) l[1] = Math.max(l[1], e); else o.push([s, e]); } return o; },
    // A short part of the text around the first match
    snip(text, U, fz, n = 150) { if (text.length <= n) return text; const m = S.marks(text, U, fz)[0]?.[0] || 0; let a = Math.max(0, m - 50); if (a) { a = text.indexOf(' ', a) + 1; if (a > m) a = m; } let b = Math.min(text.length, a + n); if (b < text.length) { const c = text.lastIndexOf(' ', b); if (c > m) b = c; } return (a ? '… ' : '') + text.slice(a, b) + (b < text.length ? ' …' : ''); }
  };
  return S;
})();
