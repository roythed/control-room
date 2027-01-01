// Picks the language, then loads the scripts in order. Hebrew lives beside index.html, English in the folder en
(() => {
  const D = document, W = window, H = D.documentElement; let l = '';
  try { l = localStorage.getItem('kav.lang') || ''; } catch { l = (/^lang:(en|he)$/.exec(W.name) || [])[1] || ''; }
  // Nothing chosen yet: Hebrew on a Hebrew device or browser, English on every other
  if (l !== 'en' && l !== 'he') l = /^(he|iw)\b/i.test((navigator.languages || [])[0] || navigator.language || '') ? 'he' : 'en';
  const en = l === 'en'; W.LANG = en ? 'en' : 'he'; H.lang = W.LANG; H.dir = en ? 'ltr' : 'rtl'; W.NAMES = {he: '\u05d7\u05d3\u05e8 \u05d1\u05e7\u05e8\u05d4', en: 'Control Room'}; D.title = W.NAMES[W.LANG];
  if (en) { const m = D.querySelector('link[rel=manifest]'); if (m) m.href = 'manifest.en.webmanifest'; const c = D.getElementById('css'); if (c) c.href = 'en/style.css'; D.querySelector('.skip').textContent = 'Skip to content'; D.getElementById('nav').setAttribute('aria-label', 'Main navigation'); }
  W.setLang = v => { try { localStorage.setItem('kav.lang', v); } catch { W.name = 'lang:' + v; } setTimeout(() => location.reload(), 250); };
  const add = f => { const s = D.createElement('script'), t = W.SINGLE && D.querySelector('script[data-f="' + f + '"]'); if (t) s.textContent = t.textContent; else { s.src = f; s.async = false; } D.body.append(s); };
  if (W.SINGLE && en) { D.getElementById('css').remove(); D.querySelector('style[data-f="en"]').removeAttribute('media'); }
  const own = ['config', 'guard', 'search', 'ask', 'cli', 'how', 'kb', 'vulns', 'links', 'guides', 'native', 'vendor/supabase'];
  for (const f of ['config', 'guard', 'data', 'extra', 'more', 'kit', 'art', 'bank', 'calc', 'film', 'terms', 'ops', 'how', 'cli', 'vulns', 'links', 'guides', 'shell', 'search', 'ask', 'gen', 'story', 'play', 'labs', 'crew', 'vendor/supabase', 'account', 'native', 'local', 'update', 'sound', 'motion', 'kb', 'app']) if (!(W.SINGLE && f === 'vendor/supabase')) add((en && !own.includes(f) ? 'en/' : '') + f + '.js');
})();
