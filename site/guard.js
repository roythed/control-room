// Narrows the page's network permission to the one server that was configured, or to none.
{
// The app's own site, for updates. A copy that is opened from that site updates by itself
window.REMOTE = 'https://roythed.github.io/control-room/downloads/';
window.HOSTED = /^https?:$/.test(location.protocol) && !window.HB && !window.NATIVE && !/\.invalid$/.test(location.hostname);
const c = window.CONFIG || {}, host = u => { try { const x = new URL(u); return x.protocol === 'https:' ? x.origin : ''; } catch { return ''; } };
// Claude's server is reachable only after the reader turned that option on, with their own key
const ai = () => { try { const a = JSON.parse(localStorage.getItem('kav.ai') || '{}'); return a.on === true && !!a.key; } catch { return false; } };
const m = document.createElement('meta'); m.httpEquiv = 'Content-Security-Policy'; m.content = "connect-src 'self' " + [host(c.supabaseUrl), host(c.updateUrl), window.HOSTED ? '' : host(window.REMOTE), ai() ? 'https://api.anthropic.com' : ''].filter(Boolean).join(' '); document.head.append(m);
}
