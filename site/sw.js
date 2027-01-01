// Offline copy of the app's own files. Account requests always go to the network.
importScripts('version.js');
const V = 'kav-' + self.APP.version, FILES = [...['style.css', 'data.js', 'extra.js', 'more.js', 'kit.js', 'art.js', 'bank.js', 'calc.js', 'film.js', 'terms.js', 'ops.js', 'shell.js', 'gen.js', 'story.js', 'play.js', 'labs.js', 'crew.js', 'account.js', 'local.js', 'update.js', 'sound.js', 'motion.js', 'app.js'].map(f => 'en/' + f), './', 'style.css', 'config.js', 'data.js', 'extra.js', 'more.js', 'art.js', 'bank.js', 'calc.js', 'kit.js', 'film.js', 'terms.js', 'ops.js', 'shell.js', 'search.js', 'ask.js', 'cli.js', 'how.js', 'gen.js', 'story.js', 'play.js', 'labs.js', 'crew.js', 'guard.js', 'native.js', 'version.js', 'boot.js', 'local.js', 'update.js', 'account.js', 'motion.js', 'sound.js', 'kb.js', 'vulns.js', 'links.js', 'guides.js', 'app.js', 'manifest.webmanifest', 'manifest.en.webmanifest', 'vendor/supabase.js', 'vendor/rubik-hebrew-wght-normal.woff2', 'vendor/rubik-latin-wght-normal.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple.png'];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/downloads/')) return;
  // Pages with a query may carry a one-time sign-in code: never store them
  const page = e.request.mode === 'navigate';
  e.respondWith(fetch(e.request).then(r => { if (r.ok && !page && !u.search) { const c = r.clone(); e.waitUntil(caches.open(V).then(x => x.put(e.request, c))); } return r; }).catch(async () => (await caches.match(page ? './' : e.request)) || Response.error()));
});
