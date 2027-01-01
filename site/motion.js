// Motion for the whole app. Everything uses transform and opacity, and one switch turns all of it off.
window.FX = (() => {
  const F = {}, root = document.documentElement, sys = matchMedia('(prefers-reduced-motion:reduce)'), OUT = 'cubic-bezier(.2,.8,.2,1)', BACK = 'cubic-bezier(.3,1.5,.5,1)';
  let pref = {m: 'auto'}; try { pref = {...pref, ...JSON.parse(localStorage.getItem('kav.fx') || '{}')}; } catch {}
  F.get = () => ({...pref}); F.on = () => pref.m === 'full' || (pref.m === 'auto' && !sys.matches);
  const apply = () => root.classList.toggle('nomo', !F.on()); apply(); sys.addEventListener?.('change', apply);
  F.set = p => { pref = {...pref, ...p}; try { localStorage.setItem('kav.fx', JSON.stringify(pref)); } catch {} apply(); };
  const an = (e, k, o) => e && F.on() && e.animate ? e.animate(k, {duration: 340, easing: OUT, fill: 'backwards', ...o}) : null; F.an = an;

  F.snd = (k, a) => window.SND?.play(k, a);

  /* pages: the next part arrives from the left, the previous one from the right, everything else rises */
  F.enter = (main, dir) => {
    if (!F.on()) return; const w = main.querySelector('.wrap'), list = [...(main.querySelector('.band') ? main.querySelector('.band').children : []), ...(w ? w.children : [])].filter(e => e.getBoundingClientRect().top < innerHeight).slice(0, 12);
    list.forEach((e, i) => { const n = e.className?.baseVal ?? e.className; if (/pb|seg|row sp/.test(n) && dir) return; an(e, [{opacity: 0, transform: dir ? `translateX(${dir * -34}px)` : 'translateY(16px)'}, {opacity: 1, transform: 'none'}], {delay: Math.min(i, 7) * 38, duration: dir ? 300 : 380}); });
  };
  /* lists that are further down appear when they are reached */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { let k = 0; for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); const t = e.target; t.classList.remove('rv'); an(t, [{opacity: 0, transform: 'translateY(18px)'}, {opacity: 1, transform: 'none'}], {delay: k++ * 45, duration: 420}); } }, {rootMargin: '0px 0px -4% 0px'}) : null;
  F.reveal = main => { if (!F.on() || !io) return; main.querySelectorAll('.body>*>div,.body .steps>li,.body tbody tr,.voc>div,.cards>*,.dgrid>*,.notes>li,.pers>div,.list>li,.cup').forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('rv'); io.observe(e); } }); };

  /* bars continue from where they were instead of jumping */
  const seen = {}; F.bar = (e, id) => { if (!e) return; const to = e.style.width || '0%', from = seen[id]; seen[id] = to; if (from !== undefined && from !== to) an(e, [{width: from}, {width: to}], {duration: 600}); else if (from === undefined) an(e, [{width: '0%'}, {width: to}], {duration: 700}); };
  F.count = e => { const m = /^(\d+)(.*)$/.exec(e.textContent.trim()); if (!m || !F.on() || +m[1] < 2) return; const n = +m[1], t0 = performance.now(), f = t => { const p = Math.min((t - t0) / 800, 1); e.textContent = Math.round(n * (1 - (1 - p) ** 3)) + m[2]; if (p < 1 && e.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); };

  /* folded parts open and close smoothly */
  document.addEventListener('click', ev => {
    const s = ev.target.closest?.('summary'), d = s?.parentElement; if (!d || !F.on() || d.dataset.busy) { if (d?.dataset.busy) ev.preventDefault(); return; }
    ev.preventDefault(); const h0 = d.offsetHeight, was = d.open, st = d.style, end = () => { st.overflow = ''; delete d.dataset.busy; }; d.dataset.busy = 1; if (!was) d.open = true;
    const cs = getComputedStyle(d), h1 = was ? s.offsetHeight + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth) : d.offsetHeight; st.overflow = 'hidden'; if (was) d.classList.add('cls');
    const a = d.animate([{height: h0 + 'px'}, {height: h1 + 'px'}], {duration: Math.min(180 + Math.abs(h1 - h0) * .35, 420), easing: OUT}); a.onfinish = a.oncancel = () => { if (was) d.open = false; d.classList.remove('cls'); end(); };
    if (!was) [...d.children].slice(1).forEach((c, i) => an(c, [{opacity: 0, transform: 'translateY(-8px)'}, {opacity: 1, transform: 'none'}], {delay: 60 + i * 40, duration: 260}));
  });

  /* answers */
  const layer = () => { let l = document.getElementById('fx'); if (!l) { l = document.createElement('div'); l.id = 'fx'; l.setAttribute('aria-hidden', 'true'); document.body.append(l); } return l; };
  F.bits = (e, txt) => {
    if (!F.on() || !e) return; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 30), l = layer();
    for (let i = 0; i < 14; i++) { const b = document.createElement('i'), a = Math.PI * (1 + (i + .5) / 14) + (Math.random() - .5) * .3, v = 60 + Math.random() * 70, dx = Math.cos(a) * v * 1.5, dy = Math.sin(a) * v; b.textContent = Math.random() < .5 ? '0' : '1'; b.style.cssText = `left:${x}px;top:${y}px`; l.append(b); b.animate([{transform: 'translate(-50%,-50%) scale(.4)', opacity: 1}, {transform: `translate(${dx}px,${dy}px) rotate(${dx}deg)`, opacity: 1, offset: .45, easing: 'ease-in'}, {transform: `translate(${dx * 1.35}px,${dy + 130}px) rotate(${dx * 2}deg)`, opacity: 0}], {duration: 900 + Math.random() * 300, easing: 'cubic-bezier(.1,.7,.4,1)'}).onfinish = () => b.remove(); }
    if (txt) { const b = document.createElement('b'); b.textContent = txt; b.style.cssText = `left:${x}px;top:${y}px`; l.append(b); b.animate([{transform: 'translate(-50%,-40%) scale(.6)', opacity: 0}, {transform: 'translate(-50%,-130%) scale(1.1)', opacity: 1, offset: .25}, {transform: 'translate(-50%,-190%) scale(1)', opacity: 1, offset: .7}, {transform: 'translate(-50%,-240%)', opacity: 0}], {duration: 1300, easing: 'ease-out'}).onfinish = () => b.remove(); }
  };
  F.right = (e, txt, n) => { F.snd('ok', n); if (!e) return; an(e, [{transform: 'scale(1)'}, {transform: 'scale(1.03)', offset: .35}, {transform: 'scale(1)'}], {duration: 380}); F.bits(e, txt); };
  F.wrong = (e, good) => { F.snd('no'); an(e, [0, -9, 8, -6, 4, -2, 0].map(x => ({transform: `translateX(${x}px)`})), {duration: 420, easing: 'ease-out'}); an(good, [{transform: 'scale(1)'}, {transform: 'scale(1.025)'}, {transform: 'scale(1)'}], {delay: 380, duration: 460, easing: 'ease-in-out'}); };
  // An element that moved to a new place in the page travels there
  F.fly = (e, r0) => { F.snd('fly'); const r = e.getBoundingClientRect(); an(e, [{transform: `translate(${r0.left + r0.width / 2 - r.left - r.width / 2}px,${r0.top + r0.height / 2 - r.top - r.height / 2}px) scale(1.15)`}, {transform: 'none'}], {duration: 380}); };
  F.confetti = () => {
    F.snd('pop'); if (!F.on()) return; const c = document.createElement('canvas'), k = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight, g = c.getContext('2d'); c.width = W * k; c.height = H * k; layer().append(c); g.scale(k, k);
    const col = ['#ffd23f', '#d3272f', '#1b63c4', '#08a060', '#8a3fa8', '#8fd9d6'], p = Array.from({length: 110}, (_, i) => { const s = i % 2 ? 1 : -1; return {x: s > 0 ? -8 : W + 8, y: H * (.55 + Math.random() * .2), vx: s * (180 + Math.random() * W * .75), vy: -(380 + Math.random() * 460), a: Math.random() * 6, va: (Math.random() - .5) * 12, w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, c: col[i % 6]}; }); let t0 = 0, T = 0;
    const f = t => { const d = Math.min((t - (t0 || t)) / 1000, .04); t0 = t; T += d; g.clearRect(0, 0, W, H); g.globalAlpha = Math.max(0, Math.min(1, (3 - T) / .8)); for (const q of p) { q.vx *= 1 - 1.5 * d; q.vy += 900 * d; if (q.vy > 210) q.vy = 210; q.x += q.vx * d; q.y += q.vy * d; q.a += q.va * d; g.save(); g.translate(q.x, q.y); g.rotate(q.a); g.scale(1, Math.cos(q.a * 1.7)); g.fillStyle = q.c; g.fillRect(-q.w / 2, -q.h / 2, q.w, q.h); g.restore(); } T < 3 ? requestAnimationFrame(f) : c.remove(); }; requestAnimationFrame(f);
  };

  /* illustrations: something travels along every connection, in the direction of the arrow */
  const NS = 'http://www.w3.org/2000/svg', live = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const s = e.target; if (e.isIntersecting) s.unpauseAnimations?.(); else s.pauseAnimations?.(); })) : null;
  F.wires = main => {
    if (!F.on()) return; main.querySelectorAll('.art:not(.mini) svg').forEach(svg => {
      if (svg.dataset.fx) return; svg.dataset.fx = 1; let n = 0; const loose = [];
      svg.querySelectorAll('path.ln:not(.c1):not(.gap)').forEach(p => { const d = p.getAttribute('d'), sub = d.match(/M[^M]+/g) || [], arrow = sub.length === 2 && (sub[1].match(/L/g) || []).length === 2; (arrow ? sub.slice(0, 1) : sub).forEach(s => { if (!/^M[\d.\s-]+[LHVlhv]/.test(s) || n > 7) return; const m = document.createElementNS(NS, 'path'); m.setAttribute('d', s); const L = m.getTotalLength(); if (L < 24) return; const c = document.createElementNS(NS, 'circle'), a = document.createElementNS(NS, 'animateMotion'), o = document.createElementNS(NS, 'animate'), du = (1.1 + L / 110).toFixed(2) + 's', be = (n * .45).toFixed(2) + 's'; c.setAttribute('r', 4.5); c.setAttribute('class', 'pk'); c.setAttribute('opacity', 0); for (const [e, v] of [[a, {path: s, dur: du, begin: be, repeatCount: 'indefinite', calcMode: 'spline', keyTimes: '0;1', keySplines: '.4 0 .3 1', ...(arrow || n % 2 === 0 ? {} : {keyPoints: '1;0'})}], [o, {attributeName: 'opacity', values: '0;1;1;0', keyTimes: '0;.12;.85;1', dur: du, begin: be, repeatCount: 'indefinite'}]]) { for (const k in v) e.setAttribute(k, v[k]); c.append(e); } p.after(c); n++; }); });
      live?.observe(svg);
    });
  };

  /* graphs draw themselves, and a finger or a mouse reads any point */
  F.charts = main => main.querySelectorAll('.ev svg').forEach(svg => {
    if (svg.dataset.fx) return; svg.dataset.fx = 1; const g = svg.querySelector('.gr'), dots = [...svg.querySelectorAll('.dot')]; if (!g || !dots.length) return;
    const lim = svg.querySelector('.thr'), ly = lim ? +/M\S+ ([\d.]+)/.exec(lim.getAttribute('d'))[1] : -1; dots.forEach(d => { if (!d.getAttribute('role') && lim) { const up = +d.getAttribute('cy') < ly + .1; if (svg.dataset.lo) d.classList.add(up ? 'good' : 'over'); else if (up) d.classList.add('over'); } });
    if (F.on()) { const L = g.getTotalLength(), T0 = 900; g.animate([{strokeDasharray: `${L} ${L}`, strokeDashoffset: L}, {strokeDasharray: `${L} ${L}`, strokeDashoffset: 0}], {duration: T0, easing: 'ease-in-out'}); dots.forEach((d, i) => an(d, [{transform: 'scale(0)'}, {transform: 'scale(1)'}], {delay: T0 * (i + .5) / dots.length, duration: 260, easing: BACK})); }
    if (dots[0].getAttribute('role') || dots.length < 3) return; const v = dots.map(d => d.dataset.v);
    const tip = document.createElementNS(NS, 'g'); tip.setAttribute('class', 'scrub'); tip.innerHTML = '<path d="M0 8V132"/><circle r="8"/><g><rect x="-24" y="-13" width="48" height="24" rx="12"/><text y="5" text-anchor="middle" direction="ltr"></text></g>'; svg.append(tip); svg.style.touchAction = 'pan-y';
    const mv = e => { const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 340, i = dots.reduce((b, d, k) => Math.abs(d.getAttribute('cx') - x) < Math.abs(dots[b].getAttribute('cx') - x) ? k : b, 0), cx = dots[i].getAttribute('cx'), cy = +dots[i].getAttribute('cy'); if (tip.dataset.i !== String(i)) { tip.dataset.i = i; F.snd('scrub', 1 - cy / 124); } tip.classList.add('on'); tip.style.transform = `translateX(${cx}px)`; tip.children[1].setAttribute('cy', cy); tip.children[2].style.transform = `translateY(${(cy < 40 ? cy + 26 : cy - 24)}px)`; tip.querySelector('text').textContent = v[i]; }; svg.addEventListener('pointermove', mv); svg.addEventListener('pointerdown', mv); svg.addEventListener('pointerleave', () => tip.classList.remove('on'));
  });

  F.steps = main => main.querySelectorAll('.film').forEach(f => window.FILM.wire(f, F.snd));
  // Pieces of a command: touch one to single it out
  F.cmds = main => main.querySelectorAll('.cmdx').forEach(c => { if (c.dataset.fx) return; c.dataset.fx = 1; const k = [...c.children]; k.forEach((e, i) => { an(e, [{transform: `translateX(${-(i * 26)}px) scale(.9)`, opacity: 0}, {transform: 'none', opacity: 1}], {delay: 180 + i * 90, duration: 420, easing: BACK}); e.addEventListener('click', () => { const on = !e.classList.contains('pick'); k.forEach(x => x.classList.remove('pick')); if (on) e.classList.add('pick'); c.classList.toggle('one', on); }); }); });
  // Notes on the board can be picked up and moved
  F.notes = main => { let z = 1; main.querySelectorAll('.notes>li:not(.lk)').forEach(n => { let x = 0, y = 0, px, py, t = 0, vx = 0; const put = (r, s) => { n.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`; }; n.addEventListener('pointerdown', e => { if (e.button) return; px = e.clientX - x; py = e.clientY - y; t = 1; n.setPointerCapture(e.pointerId); n.classList.add('held'); F.snd('grab'); n.style.zIndex = ++z; put(-2, 1.07); }); n.addEventListener('pointermove', e => { if (!t) return; const nx = e.clientX - px; vx = vx * .7 + (nx - x) * .3; x = nx; y = e.clientY - py; put(Math.max(-14, Math.min(14, vx * 1.6)), 1.07); }); const up = () => { if (!t) return; t = 0; vx = 0; F.snd('drop'); n.classList.remove('held'); put(0, 1); }; n.addEventListener('pointerup', up); n.addEventListener('pointercancel', up); }); };
  F.page = (main, dir, fresh) => { if (fresh) F.enter(main, dir); F.reveal(main); F.live(main); }; F.live = main => { F.wires(main); F.charts(main); F.steps(main); F.cmds(main); F.notes(main); if (F.on()) main.querySelectorAll('.wk rect').forEach((r, i) => an(r, [{transform: 'scaleY(0)'}, {transform: 'scaleY(1)'}], {delay: i * 50, duration: 480, easing: BACK})); };
  return F;
})();
