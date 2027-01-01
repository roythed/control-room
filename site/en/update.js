// Updates: a pack is a JSON file with every app file, its version and a checksum per file.
// Progress (data/) and server settings (config.js) are never part of a pack and never replaced.
window.Update = (() => {
  const U = {}, L = window.Local, own = (window.CONFIG || {}).updateUrl || '', url = own || window.REMOTE + 'update.json', net = {cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer'};
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  // Publisher's public key (ECDSA P-256). The matching private key is held only by the publisher and never shipped.
  // Every update is signed with the private key; the app verifies that signature here before trusting a pack.
  const PUBKEY = {kty: 'EC', crv: 'P-256', x: '5JuuPwIyf0nf8Z1ousHAH2UCfPkKTQHSrs_YdZ1jdGk', y: 'cxknioboNO8LGyhcdeOh3eQWl3ZLsRNPxjdnwMx8MmE'};
  // What the signature covers: app id, version, and the SHA-256 of every file. Binds the signature to the exact code.
  const signed = p => p.app + '\n' + p.version + '\n' + Object.keys(p.files).sort().map(n => n + ':' + p.files[n].sha256).join('\n');
  const b64bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  U.verifySig = async p => { if (!PUBKEY) return true; if (typeof p.sig !== 'string' || !p.sig) return false; try { const key = await crypto.subtle.importKey('jwk', PUBKEY, {name: 'ECDSA', namedCurve: 'P-256'}, false, ['verify']); return await crypto.subtle.verify({name: 'ECDSA', hash: 'SHA-256'}, key, b64bytes(p.sig), new TextEncoder().encode(signed(p))); } catch { return false; } };
  U.auto = !window.HOSTED && /^https:\/\//.test(url); U.latest = null;
  // The daily check can be turned off in the settings. It downloads one small file with the newest version number and sends nothing
  U.daily = on => { try { if (on !== undefined) localStorage.setItem('kav.net', on ? 'on' : 'off'); return localStorage.getItem('kav.net') !== 'off'; } catch { return false; } };
  U.info = async () => { if (own) return null; const r = await fetch((window.HOSTED ? 'downloads/' : window.REMOTE) + 'version.json', net); if (!r.ok) throw Error('We could not check whether there is an update.'); const p = await r.json(); if (!Number.isInteger(p.version)) throw Error('We could not check whether there is an update.'); try { if (/^\d{5,12},\d{5,12}$/.test(p.form)) localStorage.setItem('kav.form', p.form); } catch {} const n = window.LANG === 'en' ? p.notesEn : p.notes; return {version: p.version, date: String(p.date || ''), notes: (Array.isArray(n) ? n : []).map(String)}; };
  U.read = async text => {
    let p; try { p = JSON.parse(text); } catch { throw Error('This is not a valid update file.'); }
    if (p.app !== 'heder-bakara' || !Number.isInteger(p.version) || !p.files || !p.files['index.html'] || !p.files['app.js']) throw Error('This is not an update file for this app.');
    if (!(await U.verifySig(p))) throw Error('The update is not signed by the trusted source, so it was blocked. Install only a file downloaded from the app\'s own site.');
    const files = [];
    for (const [name, f] of Object.entries(p.files)) {
      if (!/^[\w-][\w.-]*(\/[\w-][\w.-]*)?$/.test(name) || name === 'config.js' || name.startsWith('data/')) throw Error('The file contains a path that is not allowed, and was not installed.');
      const bytes = Uint8Array.from(atob(f.data), c => c.charCodeAt(0));
      if (hex(await crypto.subtle.digest('SHA-256', bytes)) !== f.sha256) throw Error('The file is damaged or was not fully downloaded. Download it again.');
      files.push([name, bytes]);
    }
    const f = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))).slice(0, 16).toUpperCase();
    return {print: f.match(/.{4}/g).join('-'), version: p.version, date: String(p.date || ''), notes: [window.LANG === 'en' && Array.isArray(p.notesEn) ? p.notesEn : Array.isArray(p.notes) ? p.notes : []].flat().map(String), files};
  };
  U.canInstall = () => L.canFolder;
  U.install = async pack => {
    if (!L.dir) await L.connect(); else if (!(await L.reconnect())) throw Error('Permission to write to the folder was not given.');
    // index.html goes last, so an interrupted update can simply be run again
    for (const [name, bytes] of [...pack.files].sort((a, b) => (a[0] === 'index.html') - (b[0] === 'index.html'))) {
      const parts = name.split('/'); let d = L.dir; if (parts[1]) d = await d.getDirectoryHandle(parts[0], {create: true});
      const w = await (await d.getFileHandle(parts[parts.length - 1], {create: true})).createWritable(); await w.write(bytes); await w.close();
    }
  };
  U.check = async () => { const r = await fetch(url, net); if (!r.ok) throw Error('We could not check whether there is an update.'); U.latest = await U.read(await r.text()); return U.latest; };
  return U;
})();
