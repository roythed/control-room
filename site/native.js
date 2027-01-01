// Bridge for the dedicated Android app. In a browser this file does nothing.
if (window.HB && !window.NATIVE) {
  const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
  window.NATIVE = {kind: 'android', read: async p => window.HB.read(p) ?? null, write: async (p, bytes) => { if (!window.HB.write(p, b64(bytes))) throw Error('write'); }, saveText: (n, t) => window.HB.save(n, t)};
}
