/* One lazy-loading Supabase client for the account page and web onboarding. */
(() => {
  'use strict';
  const config = window.SageAccountConfig;
  let pending;
  function available() { return Boolean(config?.url && config?.key); }
  function client() {
    if (!available()) return Promise.reject(new Error('Accounts are not configured'));
    if (!pending) {
      pending = new Promise((resolve, reject) => {
        let timer, sdk;
        const finish = (error) => {
          clearTimeout(timer);
          if (error) { sdk?.remove(); reject(error); return; }
          try {
            resolve(window.supabase.createClient(config.url, config.key, {
              auth: {flowType: 'pkce', detectSessionInUrl: false, autoRefreshToken: true, persistSession: true},
              global: {fetch: (input, init) => fetch(input, {...init, signal: AbortSignal.timeout(15000)})}
            }));
          } catch (err) { sdk?.remove(); reject(err); }
        };
        if (window.supabase?.createClient) { finish(); return; }
        sdk = document.createElement('script');
        sdk.src = './vendor/supabase-2.120.0.js';
        sdk.onload = () => finish();
        sdk.onerror = () => finish(new Error('Account service could not load'));
        timer = setTimeout(() => finish(new Error('Account service timed out')), 15000);
        document.head.append(sdk);
      }).catch(err => { pending = null; throw err; });
    }
    return pending;
  }
  const RETURN_KEY = 'sage-google-return-v1';
  const NOTICE_KEY = 'sage-google-notice-v1';
  const TTL = 15 * 60 * 1000;
  const validDevice = device => device === 'android' ? 'android' : 'iphone';
  const accountUrl = () => new URL('./account.html', location.href);
  function clearReturn() { try { sessionStorage.removeItem(RETURN_KEY); } catch {} }
  function readReturn() {
    try {
      const r = JSON.parse(sessionStorage.getItem(RETURN_KEY) || 'null');
      return r && ['onboarding','account'].includes(r.where) && ['iphone','android'].includes(r.device) &&
        Number.isFinite(r.at) && Date.now() - r.at >= 0 && Date.now() - r.at < TTL ? r : null;
    } catch { return null; }
  }
  async function google({where = 'account', device = 'iphone', active = () => true} = {}) {
    const connection = await client();
    if (!active()) return {cancelled:true};
    const {data, error} = await connection.auth.signInWithOAuth({
      provider: 'google', options: {redirectTo:accountUrl().href, skipBrowserRedirect:true, queryParams:{prompt:'select_account'}}
    });
    if (!active()) return {cancelled:true};
    if (error || !data?.url) return {ok:false, unavailable:error?.code === 'provider_disabled' || error?.code === 'validation_failed'};
    const url = new URL(data.url);
    if (url.origin !== new URL(config.url).origin || url.protocol !== 'https:') throw new Error('Unexpected OAuth destination');
    sessionStorage.setItem(RETURN_KEY, JSON.stringify({where:where === 'onboarding' ? 'onboarding' : 'account',device:validDevice(device),at:Date.now()}));
    try { location.assign(url.href); } catch (err) { clearReturn(); throw err; }
    return {ok:true};
  }
  // Single fixed callback for both surfaces. Only the SDK exchanges the code.
  // Local return destinations cannot be supplied by the callback URL.
  async function completeGoogle(connection) {
    const url = new URL(location.href);
    const fragment = new URLSearchParams(url.hash.slice(1));
    const code = url.searchParams.get('code');
    const denied = url.searchParams.has('error') || url.searchParams.has('error_code') || fragment.has('error') || fragment.has('error_code');
    if (!code && !denied) return null;
    const r = readReturn();
    clearReturn();
    let session = null, notice = '';
    try {
      if (denied) notice = 'Google sign-in was cancelled or could not finish. Try again or use email.';
      else if (!r) notice = 'Google sign-in expired. Please try again.';
      else {
        const {data, error} = await connection.auth.exchangeCodeForSession(code);
        if (error || !data?.session) notice = 'Google sign-in could not finish. Try again or use email.';
        else session = data.session;
      }
    } catch { notice = 'Google sign-in could not finish. Check your connection and try again.'; }
    const clean = accountUrl();
    if (r?.device === 'android') clean.searchParams.set('device','android');
    history.replaceState(null, '', clean.pathname + clean.search);
    if (r?.where === 'onboarding') {
      try { if (notice) sessionStorage.setItem(NOTICE_KEY,notice); else sessionStorage.removeItem(NOTICE_KEY); } catch {}
      location.replace(r.device === 'android' ? './android.html' : './index.html?device=iphone');
      return {redirected:true};
    }
    return {session, notice, device:r?.device};
  }
  function takeNotice() {
    try { const message = sessionStorage.getItem(NOTICE_KEY) || ''; sessionStorage.removeItem(NOTICE_KEY); return message; } catch { return ''; }
  }
  const googleIcon = "<svg width=\"20\" height=\"20\" viewBox=\"0 0 48 48\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"#4285F4\" d=\"M43.61 24.46c0-1.36-.12-2.66-.35-3.92H24v7.42h11.03a9.43 9.43 0 0 1-4.09 6.18v5.14h6.62c3.87-3.56 6.05-8.8 6.05-14.82z\"/><path fill=\"#34A853\" d=\"M24 44c5.51 0 10.13-1.83 13.56-4.72l-6.62-5.14c-1.83 1.23-4.18 1.96-6.94 1.96-5.33 0-9.84-3.6-11.45-8.44H5.72v5.3A20 20 0 0 0 24 44z\"/><path fill=\"#FBBC05\" d=\"M12.55 27.66a12.01 12.01 0 0 1 0-7.32v-5.3H5.72a20 20 0 0 0 0 17.92l6.83-5.3z\"/><path fill=\"#EA4335\" d=\"M24 11.9c3 0 5.69 1.03 7.81 3.05l5.86-5.86A19.26 19.26 0 0 0 24 4 20 20 0 0 0 5.72 15.04l6.83 5.3C14.16 15.5 18.67 11.9 24 11.9z\"/></svg>";
  window.SageWebAuth = {available, client, google, completeGoogle, takeNotice, googleIcon};
})();
