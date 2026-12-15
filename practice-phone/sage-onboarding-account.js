/* Passwordless account creation stays inside the existing onboarding scene. */
(() => {
  'use strict';
  const auth = window.SageWebAuth;
  const text = (element, value) => { element.textContent = value; };
  function html(mode = 'signup') {
    return '<div class="ob-account" data-ob-account>' +
      '<p class="ob-account-intro">Create or sign in to your account. No password needed.</p>' +
      '<form data-auth-email>' +
        '<button class="sg-btn sg-btn-secondary sg-btn-block sg-google-btn" data-auth-google type="button">' + auth.googleIcon + '<span>Continue with Google</span></button>' +
        '<p class="sg-auth-divider"><span>or use email</span></p>' +
        '<label class="sg-field">Email address<input data-auth-email-input type="email" autocomplete="email" maxlength="254" required></label>' +
        '<button class="sg-btn sg-btn-block" type="submit">Send me a code</button>' +
        '<button class="ob-quiet" data-auth-mode type="button">' + (mode === 'signup' ? 'I already have an account' : 'Create an account instead') + '</button>' +
      '</form>' +
      '<form data-auth-code hidden>' +
        '<p>Enter the verification code from your SAGE email.</p><p class="ob-account-address" data-auth-address></p>' +
        '<label class="sg-field">Email code<input data-auth-code-input type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" maxlength="10" required></label>' +
        '<button class="sg-btn sg-btn-block" type="submit">Verify code</button>' +
        '<button class="ob-quiet" data-auth-resend type="button">Send a new code</button>' +
        '<button class="ob-quiet" data-auth-change type="button">Use another email</button>' +
      '</form>' +
      '<div data-auth-signed hidden><p class="ob-account-success">You’re signed in as <strong data-auth-identity></strong>.</p>' +
        '<button class="sg-btn sg-btn-block" data-auth-continue type="button">Continue</button></div>' +
      '<p class="ob-status" data-auth-status role="status" aria-live="polite"></p>' +
      '<p class="ob-fine">Your learning progress stays on this device. An account is optional.</p>' +
      '<p class="ob-fine ob-account-links"><a href="./privacy.html" target="_blank" rel="noopener">Privacy policy</a> · <a href="./terms.html" target="_blank" rel="noopener">Terms of service</a></p>' +
      '<button class="ob-quiet ob-guest" data-auth-guest type="button">Continue without an account</button></div>';
  }
  function mount(root, {mode: initialMode = 'signup', onContinue, onGuest}) {
    const q = selector => root.querySelector(selector);
    const emailForm = q('[data-auth-email]'), codeForm = q('[data-auth-code]'), signed = q('[data-auth-signed]');
    const emailInput = q('[data-auth-email-input]'), codeInput = q('[data-auth-code-input]');
    const resend = q('[data-auth-resend]'), modeButton = q('[data-auth-mode]'), guest = q('[data-auth-guest]');
    const statusEl = q('[data-auth-status]');
    const controls = [...root.querySelectorAll('button, input')];
    let mode = initialMode, phase = 'email', email = '', busy = false, disposed = false, timer, resendAt = 0, touched = false;
    const active = () => !disposed && root.isConnected;
    function status(message, kind = '') {
      if (!active()) return;
      text(statusEl, message); statusEl.className = 'ob-status' + (kind ? ' is-' + kind : '');
    }
    function refresh() {
      clearTimeout(timer);
      if (!active()) return;
      controls.forEach(el => { el.disabled = busy; });
      const seconds = Math.max(0, Math.ceil((resendAt - Date.now()) / 1000));
      resend.disabled = busy || seconds > 0;
      text(resend, seconds ? 'Send a new code in ' + seconds + 's' : 'Send a new code');
      if (phase === 'code' && seconds > 0) timer = setTimeout(refresh, 1000);
    }
    function show(next, moveFocus = true) {
      if (!active()) return;
      phase = next;
      emailForm.hidden = phase !== 'email';
      codeForm.hidden = phase !== 'code';
      signed.hidden = phase !== 'signed';
      guest.hidden = phase === 'signed';
      if (phase === 'email') {
        codeInput.value = '';
        text(modeButton, mode === 'signup' ? 'I already have an account' : 'Create an account instead');
        text(root.querySelector('.ob-account-intro'), mode === 'signup' ? 'Create an account with Google or email. No password needed.' : 'Sign in with Google or email. No password needed.');
      }
      if (phase === 'signed') codeInput.value = '';
      if (moveFocus) (phase === 'email' ? emailInput : phase === 'code' ? codeInput : q('[data-auth-continue]')).focus();
      refresh();
    }
    function showSession(session, moveFocus = true) {
      if (!active() || !session?.user?.email) return false;
      text(q('[data-auth-identity]'), session.user.email);
      show('signed', moveFocus);
      status('Your account is ready.', 'ok');
      return true;
    }
    async function run(task) {
      if (busy || !active()) return;
      touched = true; busy = true; refresh(); status('One moment…');
      try { await task(); }
      catch { status('Couldn’t connect. Check your internet connection and try again.', 'warn'); }
      finally { busy = false; refresh(); }
    }
    async function send() {
      const client = await auth.client();
      if (!active()) return;
      const {error} = await client.auth.signInWithOtp({email, options: {shouldCreateUser: mode === 'signup'}});
      if (!active()) return;
      if (error && !['otp_disabled','signup_disabled','user_not_found','email_not_found'].includes(error.code)) {
        status('We couldn’t send a code right now. Please wait a moment and try again.', 'warn'); return;
      }
      resendAt = Date.now() + 60000;
      text(q('[data-auth-address]'), email);
      show('code');
      status('If this email can be used, a code will arrive shortly.');
    }
    q('[data-auth-google]').addEventListener('click', () => run(async () => {
      status('Opening Google…');
      const result = await auth.google({where:'onboarding',device:document.documentElement.dataset.practiceDevice,active});
      if (!active() || result.cancelled) return;
      if (!result.ok) status(result.unavailable ? 'Google sign-in is not available yet. You can use email instead.' : 'Couldn’t open Google. Try again or use email.', 'warn');
    }));
    emailForm.addEventListener('submit', event => {
      event.preventDefault();
      if (busy || !emailForm.reportValidity()) return;
      email = emailInput.value.trim();
      run(send);
    });
    codeForm.addEventListener('submit', event => {
      event.preventDefault();
      if (busy || !codeForm.reportValidity()) return;
      const token = codeInput.value.trim();
      run(async () => {
        const client = await auth.client();
        if (!active()) return;
        const {data, error} = await client.auth.verifyOtp({email, token, type:'email'});
        if (!active()) return;
        if (error || !showSession(data?.session)) status('That code was not accepted. Check the code or request a new one.', 'warn');
      });
    });
    modeButton.addEventListener('click', () => { if (busy) return; touched = true; mode = mode === 'signup' ? 'signin' : 'signup'; status(''); show('email'); });
    q('[data-auth-change]').addEventListener('click', () => { if (busy) return; touched = true; status(''); show('email'); });
    resend.addEventListener('click', () => { if (!busy && Date.now() >= resendAt) run(send); });
    q('[data-auth-continue]').addEventListener('click', () => { if (!busy && phase === 'signed') onContinue(); });
    guest.addEventListener('click', () => { if (!busy) onGuest(); });
    // Resume a stored session without making a network request for a new code.
    // A failed check must never prevent a learner from proceeding as a guest.
    show('email', false);
    const notice = auth.takeNotice();
    if (notice) { touched = true; status(notice, 'warn'); }
    auth.client().then(client => client.auth.getSession()).then(({data}) => {
      if (active() && !touched && !busy) showSession(data?.session, false);
    }).catch(() => {});
    return () => { disposed = true; clearTimeout(timer); };
  }
  window.SageOnboardingAccount = {html, mount};
})();
