// Local profile: progress is encrypted with the person's password and kept in this browser
// and, once the folder is connected, in data/progress.css inside the app folder.
// That file is read as an inert style value, so nothing in it can ever run as code.
window.Local = (() => {
  const N = window.NATIVE, ROUNDS = 600000, FILE = location.protocol === 'file:' && !window.SINGLE && !N, KEY = 'kav.vaults';
  const L = {state: 'none', user: '', dir: null, native: N ? N.kind : '', canFolder: !!N || (FILE && !!window.showDirectoryPicker), isFolder: FILE || !!N, ok: !!(window.crypto && crypto.subtle), status: '', merge: a => a, change() {}};
  // In the dedicated app the folder is reached through the app shell, with the same interface as a browser folder
  const shell = p => ({queryPermission: async () => 'granted', requestPermission: async () => 'granted', getDirectoryHandle: async n => shell(p + n + '/'), getFileHandle: async n => ({getFile: async () => { const t = await N.read(p + n); if (t === null) throw {name: 'NotFoundError'}; return {text: async () => t}; }, createWritable: async () => { let b; return {write: async x => { b = x; }, close: () => N.write(p + n, typeof b === 'string' ? new TextEncoder().encode(b) : b)}; }})});
  let key = null, vault = null, folderVaults = [];
  const b64 = u => { let s = ''; for (const c of new Uint8Array(u)) s += String.fromCharCode(c); return btoa(s); }, un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const good = v => v && (v.v === undefined || v.v === 2) && typeof v.id === 'string' && typeof v.user === 'string' && [v.salt, v.iv, v.ct].every(x => typeof x === 'string') && v.rounds >= 100000 && v.rounds <= 5000000;
  const clean = a => (Array.isArray(a) ? a : []).filter(good);
  const inBrowser = () => { try { return clean(JSON.parse(localStorage.getItem(KEY))); } catch { return []; } };
  const put = v => { try { localStorage.setItem(KEY, JSON.stringify([...inBrowser().filter(x => x.id !== v.id), v])); return true; } catch { return false; } };
  const all = () => [...folderVaults, ...inBrowser()];
  L.has = () => all().length > 0;
  L.names = () => [...new Set(all().map(v => v.user))];

  const enc = s => new TextEncoder().encode(s), plain = c => (c || '').toUpperCase().replace(/[^A-Z2-7]/g, '');
  // The optional extra key is mixed into the password, so a copied file cannot be guessed without it
  const derive = async (pw, salt, rounds, extra) => crypto.subtle.deriveKey({name: 'PBKDF2', hash: 'SHA-256', salt: un(salt), iterations: rounds}, await crypto.subtle.importKey('raw', enc(pw.normalize('NFC') + (extra ? '\u0000' + extra : '')), 'PBKDF2', false, ['deriveKey']), {name: 'AES-GCM', length: 256}, false, ['encrypt', 'decrypt']);
  // Name, salt and settings are authenticated too: changing any of them makes the file unreadable
  const aad = v => enc(JSON.stringify([2, v.id, v.user, v.salt, v.rounds, v.k ? 1 : 0]));
  const open = async (k, v) => JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: un(v.iv), ...(v.v === 2 ? {additionalData: aad(v)} : {})}, k, un(v.ct))));
  const seal = async (base, data) => { const iv = crypto.getRandomValues(new Uint8Array(12)), h = {v: 2, id: base.id, user: base.user, salt: base.salt, rounds: base.rounds, k: base.k ? 1 : 0}; return {...h, iv: b64(iv), ct: b64(await crypto.subtle.encrypt({name: 'AES-GCM', iv, additionalData: aad(h)}, key, enc(JSON.stringify(data)))), at: Date.now()}; };

  // Small browser store for things that are not text: the folder permission and, if asked, the unlocked key
  const idb = (mode, f) => new Promise(res => { try { const q = indexedDB.open('kav', 1); q.onupgradeneeded = () => q.result.createObjectStore('s'); q.onerror = () => res(null); q.onsuccess = () => { let t, r; try { t = q.result.transaction('s', mode); r = f(t.objectStore('s')); } catch { q.result.close(); return res(null); } t.oncomplete = () => { q.result.close(); res(r && r.result); }; t.onerror = () => res(null); }; } catch { res(null); } });
  const keep = (k, v) => idb('readwrite', s => v === undefined ? s.delete(k) : s.put(v, k)), kept = k => idb('readonly', s => s.get(k));

  const decode = s => /^[A-Za-z0-9+/=]*$/.test(s) && s ? clean(JSON.parse(new TextDecoder().decode(un(s))).vaults) : [];
  const parse = t => { const m = /--kav:\s*"([A-Za-z0-9+/=]*)"/.exec(t); if (m) return decode(m[1]); const i = t.indexOf('{'), j = t.lastIndexOf('}'); return clean(JSON.parse(t.slice(i, j + 1)).vaults); };
  const readOne = async n => { try { return parse(await (await (await (await L.dir.getDirectoryHandle('data')).getFileHandle(n)).getFile()).text()); } catch (e) { if (e.name === 'NotFoundError') return null; throw e; } };
  const readFolder = async () => await readOne('progress.css') || await readOne('progress.js') || [];
  const allowed = async ask => { if (!L.dir) return false; const o = {mode: 'readwrite'}; try { return (await L.dir.queryPermission(o)) === 'granted' || (ask && (await L.dir.requestPermission(o)) === 'granted'); } catch { return false; } };
  L.allowed = () => allowed(false);
  let data = null, writing = false, again = false, timer;
  const toFolder = async () => {
    if (writing) { again = true; return; } writing = true;
    try {
      if (!(await allowed(false))) { L.status = 'browser'; return; }
      const there = await readFolder(), other = there.find(v => v.id === vault.id);
      if (other && other.iv !== vault.iv) { try { const more = L.merge(data, await open(key, other)); if (JSON.stringify(more) !== JSON.stringify(data)) { data = more; vault = await seal(vault, data); put(vault); L.loaded(data); } } catch {} }
const dd = await L.dir.getDirectoryHandle('data', {create: true}), put1 = async (n, s) => { const w = await (await dd.getFileHandle(n, {create: true})).createWritable(); await w.write(s); await w.close(); };
      await put1('progress.css', ':root{--kav:"' + b64(enc(JSON.stringify({vaults: [...there.filter(v => v.id !== vault.id), vault]}))) + '"}\n');
      if (await readOne('progress.js')) await put1('progress.js', '// moved to progress.css\n{"vaults":[]}\n'); L.status = 'folder';
    } catch { L.status = 'error'; } finally { writing = false; if (again) { again = false; toFolder(); } else L.tell(); }
  };
  L.current = () => data ? JSON.parse(JSON.stringify(data)) : {done: {}, cards: {}, exams: {}};
  L.tell = () => {}; L.loaded = () => {};
  let chain = Promise.resolve();
  L.save = d => { if (L.state !== 'in') return; data = d; const snap = JSON.parse(JSON.stringify(d)); chain = chain.then(async () => { if (!key) return; vault = await seal(vault, snap); if (!put(vault)) L.status = 'error'; clearTimeout(timer); timer = setTimeout(toFolder, 700); }).catch(() => { L.status = 'error'; L.tell(); }); return chain; };
  const enter = async (v, k, d, stay) => { key = k; vault = v; data = d; L.user = v.user; L.state = 'in'; L.status = 'browser'; if (stay !== null) await keep('key', stay ? {id: v.id, key: k} : undefined); return d; };

  L.weak = (pw, user) => { const p = pw.toLowerCase(); return pw.length < 12 ? 'The password is too short. At least 12 characters are needed.' : new Set(p).size < 6 ? 'Too many repeated characters in the password.' : user && user.trim().length > 2 && p.includes(user.trim().toLowerCase()) ? 'The password contains the username.' : /password|qwerty|123456|abcdef|סיסמה|letmein|admin/.test(p) ? 'The password contains a common word or sequence.' : ''; };
  let extra = '';
  L.create = async (user, pw, d, stay) => {
    const bad = L.weak(pw, user); if (bad) throw Error(bad); extra = '';
    const base = {id: crypto.randomUUID ? crypto.randomUUID() : b64(crypto.getRandomValues(new Uint8Array(16))), user: user.trim().normalize('NFC'), salt: b64(crypto.getRandomValues(new Uint8Array(16))), rounds: ROUNDS};
    if (all().some(v => v.user === base.user)) throw Error('exists');
    key = await derive(pw, base.salt, base.rounds); const v = await seal(base, d); put(v); await enter(v, key, d, stay); L.change();
  };
  // Tries every saved copy under this name; copies of the same profile are merged
  const unlock = async (list, user, pw, code) => {
    const found = [], shut = new Set(); let need = false; /* the newest copy of a profile decides its password */
    for (const v of list.filter(x => x.user === user.trim().normalize('NFC')).sort((a, b) => b.at - a.at)) {
      if (shut.has(v.id)) continue; const ex = v.k ? plain(code) || await kept('extra:' + v.id) || '' : ''; if (v.k && !ex) { need = true; shut.add(v.id); continue; }
      try { const same = found.find(f => f.v.id === v.id && f.v.salt === v.salt), k = same ? same.k : await derive(pw, v.salt, v.rounds, ex); found.push({v, k, ex, d: await open(k, v)}); } catch { if (!found.some(f => f.v.id === v.id)) shut.add(v.id); }
    }
    if (!found.length) throw Error(need ? 'code' : 'wrong'); const f = found[0]; extra = f.ex; if (f.ex) await keep('extra:' + f.v.id, f.ex); return {v: f.v, k: f.k, d: found.filter(x => x.v.id === f.v.id).reduce((a, x) => L.merge(a, x.d), f.d)};
  };
  L.signIn = async (user, pw, stay, code) => { await allowed(true); if (await allowed(false)) try { folderVaults = await readFolder(); } catch {} const f = await unlock(all(), user, pw, code); await enter(f.v, f.k, f.d, stay); L.change(); L.save(f.d); };
  L.connect = async () => {
    const d = await window.showDirectoryPicker({id: 'kav', mode: 'readwrite'});
    try { await d.getFileHandle('index.html'); await d.getFileHandle('app.js'); } catch { throw Error('folder'); }
    L.dir = d; await keep('dir', d); if (L.state !== 'in') { folderVaults = await readFolder(); L.state = L.has() ? 'locked' : 'none'; } if (L.state === 'in') { await chain; await toFolder(); }
  };
  L.reconnect = async () => { if (await allowed(true)) { if (L.state === 'in') await toFolder(); return true; } return false; };
  L.exportText = async () => { await chain; return JSON.stringify({app: 'heder-bakara', vaults: [vault]}); };
  L.importText = async (text, user, pw, code) => { const was = extra, f = await unlock(parse(text), user, pw, code); if (L.state === 'in') extra = was; if (L.state === 'in') return f.d; await enter(f.v, f.k, f.d, false); put(f.v); L.change(); L.save(f.d); return f.d; };
  const rekey = async (old, pw, ex) => {
    await open(await derive(old, vault.salt, vault.rounds, extra), vault).catch(() => { throw Error('wrong'); });
    vault = {...vault, salt: b64(crypto.getRandomValues(new Uint8Array(16))), rounds: ROUNDS, k: ex ? 1 : 0}; key = await derive(pw, vault.salt, ROUNDS, ex); extra = ex; await keep('extra:' + vault.id, ex || undefined);
    if (await kept('key')) await keep('key', {id: vault.id, key}); await L.save(data); clearTimeout(timer); await toFolder();
  };
  L.setPassword = async (old, pw) => { const bad = L.weak(pw, L.user); if (bad) throw Error(bad); await rekey(old, pw, extra); };
  L.check = pw => derive(pw, vault.salt, vault.rounds, extra).then(k => open(k, vault)).then(() => true, () => false);
  L.hasExtra = () => !!(vault && vault.k);
  L.newExtra = () => Array.from(crypto.getRandomValues(new Uint8Array(30)), x => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[x & 31]).join('').match(/.{5}/g).join('-');
  L.setExtra = (pw, code) => rekey(pw, pw, plain(code));
  L.signOut = async () => { await chain; clearTimeout(timer); if (vault && await allowed(false)) await toFolder(); await keep('key'); key = vault = data = null; extra = ''; L.state = L.has() ? 'locked' : 'none'; L.user = ''; L.change(); };
  L.ready = (async () => {
    if (FILE) { const l = document.createElement('link'); l.rel = 'stylesheet'; await new Promise(r => { l.onload = l.onerror = r; l.href = 'data/progress.css'; document.head.append(l); }); try { folderVaults = decode(getComputedStyle(document.documentElement).getPropertyValue('--kav').trim().replace(/"/g, '')); } catch {} l.remove(); }
    if (N) { L.dir = shell(''); try { folderVaults = await readFolder(); } catch {} }
    if (!L.ok) return; if (L.canFolder && !N) L.dir = await kept('dir') || null;
    const k = await kept('key'); if (k) { const c = all().filter(v => v.id === k.id).sort((a, b) => b.at - a.at); let first = null, d = null; for (const v of c) { try { const x = await open(k.key, v); d = d ? L.merge(d, x) : x; first = first || v; } catch {} } if (first) { await enter(first, k.key, d, null); if (await allowed(false)) L.save(d); return; } }
    L.state = L.has() ? 'locked' : 'none';
  })().catch(() => { L.state = L.has() ? 'locked' : 'none'; });
  // Without "stay signed in", half an hour without use locks the profile
  let used = Date.now(); for (const e of ['pointerdown', 'keydown', 'scroll']) addEventListener(e, () => { used = Date.now(); }, {passive: true, capture: true});
  L.IDLE = 30 * 60000; const idle = async () => { if (L.state === 'in' && Date.now() - used > L.IDLE && !(await kept('key'))) { await L.signOut(); L.idled(); } }; L.idled = () => {};
  setInterval(idle, 20000); document.addEventListener('visibilitychange', () => { if (!document.hidden) idle(); });
  return L;
})();
