// Account layer: email + password, mandatory TOTP second factor, progress sync.
// The server enforces the second factor too (see supabase.sql), so skipping this screen gives no data.
window.Account = (() => {
  const C = window.CONFIG || {}, on = !!(C.supabaseUrl && C.supabaseKey && window.supabase);
  const sb = on ? window.supabase.createClient(C.supabaseUrl, C.supabaseKey, {auth: {flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true}}) : null;
  const A = {on, state: on ? 'loading' : 'off', user: null, factor: null, recovery: false, sync: '', change() {}};
  const ERR = {invalid_credentials: 'The email or password is wrong.', email_not_confirmed: 'The email has not been confirmed yet. Open the link that was sent to you.', weak_password: 'The password is too weak. Choose a longer one.', over_email_send_rate_limit: 'Too many emails were sent. Try again in an hour.', over_request_rate_limit: 'Too many attempts. Wait a few minutes.', mfa_verification_failed: 'The code is wrong. Check that your phone\'s clock is set automatically, and try the next code.', email_address_not_authorized: 'Sending email to this address has not been enabled on the server yet. See step 4 in the installation guide.', same_password: 'This is the current password. Choose a different one.'};
  const must = r => { if (r.error) throw r.error; return r.data; };
  A.message = e => ERR[e && e.code] || (navigator.onLine ? 'The action was not completed. Try again.' : 'There is no internet connection.');
  const last = v => { try { if (v === undefined) return localStorage.getItem('kav.last'); v ? localStorage.setItem('kav.last', v) : localStorage.removeItem('kav.last'); } catch {} };
  const here = () => location.origin + location.pathname;

  // in: signed in with both factors · enroll/challenge: second factor still needed
  A.refresh = async () => {
    if (!on) return;
    try {
      const {session} = must(await sb.auth.getSession());
      if (!session) { A.user = null; A.state = 'out'; }
      else {
        A.user = {id: session.user.id, email: session.user.email};
        const lvl = must(await sb.auth.mfa.getAuthenticatorAssuranceLevel());
        if (lvl.currentLevel === 'aal2') A.state = A.recovery ? 'newpass' : 'in';
        else {
          const f = must(await sb.auth.mfa.listFactors());
          A.factor = f.totp[0] || null; A.factors = f.totp;
          A.state = A.factor ? 'challenge' : 'enroll';
        }
      }
      if (A.state === 'in') last(A.user.id); else if (A.state === 'out') last('');
    } catch (e) { // no network: keep working on this device's copy
      const id = last(); if (A.state === 'loading') { if (id) A.user = {id}; A.state = id ? 'offline' : 'out'; }
    }
    A.change();
  };
  if (on) sb.auth.onAuthStateChange(ev => {
    if (ev === 'PASSWORD_RECOVERY') A.recovery = true;
    // Supabase must not be called from inside this callback
    if (ev !== 'TOKEN_REFRESHED') setTimeout(A.refresh, 0);
  });
  if (on) addEventListener('online', A.refresh);
  A.signUp = async (email, password) => must(await sb.auth.signUp({email, password, options: window.NATIVE ? {} : {emailRedirectTo: here()}}));
  A.signIn = async (email, password) => { must(await sb.auth.signInWithPassword({email, password})); await A.refresh(); };
  A.forgot = async email => must(await sb.auth.resetPasswordForEmail(email, {redirectTo: here()}));
  A.setPassword = async password => { must(await sb.auth.updateUser({password})); A.recovery = false; await A.refresh(); };
  A.enroll = async name => {
    const f = must(await sb.auth.mfa.listFactors());
    for (const x of f.all) if (x.status === 'unverified') await sb.auth.mfa.unenroll({factorId: x.id});
    return must(await sb.auth.mfa.enroll({factorType: 'totp', friendlyName: name, issuer: 'Control Room'}));
  };
  A.verify = async (factorId, code) => { must(await sb.auth.mfa.challengeAndVerify({factorId, code})); await A.refresh(); };
  A.challenge = async code => {
    let last; // a backup device is a second factor, so try each one
    for (const f of A.factors) { try { return await A.verify(f.id, code); } catch (e) { last = e; } }
    throw last;
  };
  A.signOut = async all => { must(await sb.auth.signOut({scope: all ? 'global' : 'local'})); last(''); A.user = null; A.state = 'out'; A.change(); };
  A.remove = async () => { must(await sb.rpc('delete_my_account')); await sb.auth.signOut({scope: 'local'}); last(''); A.user = null; A.state = 'out'; A.change(); };
  A.pull = async () => { const d = must(await sb.from('progress').select('data').eq('user_id', A.user.id).maybeSingle()); return d ? d.data : null; };
  A.push = async data => must(await sb.from('progress').upsert({user_id: A.user.id, data, updated_at: new Date().toISOString()}));
  return A;
})();
