(() => {
  'use strict';
  const config = window.SageAccountConfig;
  const q = id => document.getElementById(id);
  const emailForm = q('account-email-form'), codeForm = q('account-code-form'), signedIn = q('account-signed-in');
  const emailInput = q('account-email'), codeInput = q('account-code'), title = q('account-title');
  const status = msg => { q('account-status').textContent = msg; };
  if (new URLSearchParams(location.search).get('device') === 'android') q('go-back').href = './android.html#settings';
  if (!config) { status('Accounts are not available yet. You can keep using SAGE without one.'); return; }

  let client, email = '', mode = 'signup', busy = false, resendAt = 0, timer;
  const switchScreen = (screen, label, moveFocus = true) => {
    emailForm.hidden = screen !== 'email';
    codeForm.hidden = screen !== 'code';
    signedIn.hidden = screen !== 'signed';
    q('delete-confirmation').hidden = true;
    title.textContent = label;
    if (moveFocus) (screen === 'email' ? emailInput : screen === 'code' ? codeInput : title).focus();
  };
  function showEmail(moveFocus = true) {
    clearTimeout(timer);
    codeInput.value = '';
    q('change-mode').textContent = mode === 'signup' ? 'I already have an account' : 'Create an account instead';
    switchScreen('email', mode === 'signup' ? 'Create a SAGE account' : 'Sign in to SAGE', moveFocus);
  }
  function redrawResend() {
    clearTimeout(timer);
    const seconds = Math.max(0, Math.ceil((resendAt - Date.now()) / 1000));
    const button = q('resend-code');
    button.disabled = busy || seconds > 0;
    button.textContent = seconds ? 'Send a new code in ' + seconds + 's' : 'Send a new code';
    if (seconds && !codeForm.hidden) timer = setTimeout(redrawResend, 1000);
  }
  function showSession(session, moveFocus = true) {
    if (!session?.user?.email) { showEmail(moveFocus); return; }
    q('account-identity').textContent = session.user.email;
    codeInput.value = '';
    clearTimeout(timer);
    switchScreen('signed', 'Your SAGE account', moveFocus);
  }
  const actions = [...document.querySelectorAll('form button, #sign-out, #delete-account, #cancel-delete, #confirm-delete')];
  async function run(task) {
    if (busy) return;
    busy = true;
    actions.forEach(button => { button.disabled = true; });
    status('One moment…');
    try { await task(); }
    catch { status('Something went wrong. Check your connection and try again.'); }
    finally {
      busy = false;
      actions.forEach(button => { button.disabled = false; });
      if (!codeForm.hidden) redrawResend();
    }
  }
  async function sendCode() {
    const {error} = await client.auth.signInWithOtp({email, options: {shouldCreateUser: mode === 'signup'}});
    if (error && !['otp_disabled','signup_disabled','user_not_found','email_not_found'].includes(error.code)) {
      status('We couldn’t send a code right now. Please wait a moment and try again.');
      return;
    }
    resendAt = Date.now() + 60000;
    switchScreen('code', 'Check your email');
    status('If this email can be used, a code will arrive shortly.');
  }
  function wire() {
    q('account-google').innerHTML = window.SageWebAuth.googleIcon + '<span>Continue with Google</span>';
    q('account-google').addEventListener('click', () => run(async () => {
      status('Opening Google…');
      const result = await window.SageWebAuth.google({where:'account',device:new URLSearchParams(location.search).get('device')});
      if (!result.ok && !result.cancelled) status(result.unavailable ? 'Google sign-in is not available yet. Use email instead.' : 'Couldn’t open Google. Try again or use email.');
    }));
    emailForm.addEventListener('submit', event => {
      event.preventDefault();
      if (busy || !emailForm.reportValidity()) return;
      email = emailInput.value.trim();
      run(sendCode);
    });
    codeForm.addEventListener('submit', event => {
      event.preventDefault();
      if (busy || !codeForm.reportValidity()) return;
      const token = codeInput.value;
      run(async () => {
        const {data, error} = await client.auth.verifyOtp({email, token, type: 'email'});
        if (error || !data?.session) { status('That code was not accepted. Check the code or request a new one.'); return; }
        status('You’re signed in.');
        showSession(data.session);
      });
    });
    q('change-mode').addEventListener('click', () => { mode = mode === 'signup' ? 'signin' : 'signup'; status(''); showEmail(); });
    q('change-email').addEventListener('click', () => { status(''); showEmail(); });
    q('resend-code').addEventListener('click', () => { if (Date.now() >= resendAt) run(sendCode); });
    q('delete-account').addEventListener('click', () => { if(busy || signedIn.hidden)return; q('delete-confirmation').hidden=false; q('cancel-delete').focus(); });
    q('cancel-delete').addEventListener('click', () => { q('delete-confirmation').hidden=true; q('delete-account').focus(); });
    q('confirm-delete').addEventListener('click', () => {
      if(busy || signedIn.hidden || q('delete-confirmation').hidden)return;
      run(async () => {
        const {data: sessionData, error: sessionError}=await client.auth.getSession();
        if(sessionError || !sessionData?.session){status('Sign in again before deleting your account.');return;}
        const {error}=await client.rpc('delete_my_account');
        if(error){status('Account deletion could not be confirmed. Try again or contact support.');return;}
        try {await client.auth.signOut({scope:'local'});}catch {/* server confirmed account removal */}
        q('account-identity').textContent=''; email='';emailInput.value='';mode='signin';showEmail();
        status('Your SAGE account was deleted. Local practice progress remains on this device.');
      });
    });
    q('sign-out').addEventListener('click', () => run(async () => {
      const {error} = await client.auth.signOut({scope: 'local'});
      if (error) { status('We couldn’t sign you out. Check your connection and try again.'); return; }
      q('account-identity').textContent = '';
      email = ''; emailInput.value = ''; mode = 'signin';
      status('You’re signed out.');
      showEmail();
    }));
  }

  status('Loading accounts…');
  window.SageWebAuth.client().then(async connection => {
    client = connection;
    const callback = await window.SageWebAuth.completeGoogle(client);
    if (callback?.redirected) return;
    if (callback?.device === 'android') q('go-back').href = './android.html#settings';
    wire();
    const {data} = await client.auth.getSession();
    status(callback?.notice || '');
    showSession(callback?.session || data?.session, false);
    client.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' && !signedIn.hidden && !busy) {
        q('account-identity').textContent = '';
        status('Your session ended. You can sign in again.');
        showEmail(false);
      } else if (event === 'SIGNED_IN' && session && !busy && signedIn.hidden) {
        status('You’re signed in.');
        showSession(session, false);
      }
    });
  }).catch(() => status('Accounts couldn’t load. You can keep practicing without an account.'));

})();
