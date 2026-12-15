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
              auth: {detectSessionInUrl: false, autoRefreshToken: true, persistSession: true},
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
  window.SageWebAuth = {available, client};
})();
