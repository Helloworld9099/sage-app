/* The screens of meeting Sage (window.SageOnboardingScreens).
   Each screen is one composition with one question or statement and one
   obvious action. Answers are illustrated choices, not cards of text. A
   screen gives: html(), optional mount(screen, {shared, dir, sageFrom}),
   action(name, el), leave(), back() (true when it handled Back itself).
   Copy stays short; the few sentences that inform consent stay visible. */
(() => {
  'use strict';
  window.SageOnboardingScreens = ctx => {
    const {P, M, FX, ART, I, esc, reduced, later, fly, rectOf, bar, sage, EASE} = ctx;
    const device = () => P.profile().device || ctx.pageDevice;
    const name = d => d === 'android' ? 'Android' : 'iPhone';
    const sageOf = screen => screen.querySelector('[data-sage-slot] .sg-m');
    const slotPart = (screen, box) => {
      const slot = screen.querySelector('[data-sage-slot]');
      const r = slot?.getBoundingClientRect();
      return r && r.width ? {left: r.left + r.width * box[0] / 120, top: r.top + r.height * box[1] / 140, width: r.width * box[2] / 120, height: r.height * box[3] / 140} : null;
    };
    let quick = false, unsure = false, pickTimer = 0;
    const ask = (mood, text, extra = '', prop) => '<header class="ob-ask"><div class="ob-sage ob-sage-sm" data-sage-slot>' + sage(mood, 96, prop ? {prop} : {}) + '</div>' +
      '<div class="ob-bubble" data-in="0"><h1 id="obTitle" data-say>' + esc(text) + '</h1>' + extra + '</div></header>';
    const check = '<span class="ob-check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
    const providers = where => ctx.account()?.buttons?.({where, device: device()}) || '';

    /* Pick one answer: acknowledge it (the choice itself animates, Sage nods), then move on. */
    function pick(el, apply, then) {
      const group = el.closest('[role="group"]');
      clearTimeout(pickTimer);
      for (const b of group.querySelectorAll('[aria-pressed]')) { b.setAttribute('aria-pressed', String(b === el)); b.classList.toggle('is-picked', b === el); b.classList.toggle('is-other', b !== el); }
      group.classList.add('has-pick');
      apply();
      const s = sageOf(el.closest('.ob-screen'));
      if (s) M.set(s, 'nod', {after: 700, then: s.dataset.prop && el.closest('.ob-comfort') ? 'hold' : 'listen'});
      if (FX && !reduced()) FX.burst(el.querySelector('.ob-option-art, .ob-phone-art, .ob-tile-art') || el, 'choice');
      pickTimer = later(then, 760);
    }

    /* ---------- 1. Meet Sage ---------- */
    function entrance(screen) {
      const pit = screen.querySelector('.ob-pit'), wrap = screen.querySelector('.ob-sage'), s = sageOf(screen);
      const words = [...screen.querySelectorAll('.ob-word')];
      if (reduced() || !s) { M.set(s, 'welcome'); return; }
      pit.classList.add('is-rising');
      screen.querySelector('.ob-hill')?.animate([{transform: 'scale(.3, .2)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 620, easing: EASE.spring, fill: 'backwards'});
      screen.querySelector('.ob-sun')?.animate([{transform: 'scale(.2) rotate(-40deg)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 900, delay: 300, easing: EASE.out, fill: 'backwards'});
      // Peek from behind the hill, crouch, spring up with a stretch, land with a squash.
      wrap.animate([
        {transform: 'translateY(84%)'}, {transform: 'translateY(66%)', offset: .26}, {transform: 'translateY(70%)', offset: .38},
        {transform: 'translateY(74%) scale(1.08, .9)', offset: .48}, {transform: 'translateY(-16%) scale(.92, 1.1)', offset: .7},
        {transform: 'translateY(0) scale(1.1, .88)', offset: .84}, {transform: 'scale(.98, 1.02)', offset: .93}, {transform: 'none'}
      ], {duration: 1500, delay: 120, easing: 'cubic-bezier(.33, 0, .2, 1)', fill: 'backwards'}).finished.then(() => pit.classList.remove('is-rising'), () => pit.classList.remove('is-rising'));
      const look = (x, y) => { s.style.setProperty('--lx', x); s.style.setProperty('--ly', y); };
      later(() => look(-3.2, -.8), 500);                        // peeking: who's there?
      later(() => look(3.2, -.4), 900);
      later(() => look(0, .6), 1550);                           // landed
      later(() => { s.classList.add('is-noticing'); look(0, 1.4); }, 1750); // notices you
      later(() => { s.classList.remove('is-noticing'); s.style.removeProperty('--lx'); s.style.removeProperty('--ly'); M.set(s, 'welcome', {after: 2400, then: 'idle'}); }, 2050);
      words.forEach((w, i) => w.animate([{transform: 'translateY(14px)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 420, delay: 1100 + i * 110, easing: EASE.spring, fill: 'backwards'}));
      if (M.follow) { const off = M.follow(screen, () => sageOf(screen)); screen.addEventListener('ob-leave', off, {once: true}); }
    }
    const words = text => text.split(' ').map(w => '<span class="ob-word">' + esc(w) + '</span>').join(' ');
    const welcome = {
      html: () => '<section class="ob-screen ob-welcome" aria-labelledby="obTitle">' +
        '<div class="ob-stage ob-hero"><span class="ob-sun" aria-hidden="true">' + ART.rays() + '</span>' +
        '<div class="ob-pit"><div class="ob-sage ob-sage-lg" data-sage-slot>' + sage('idle', 210) + '</div></div><div class="ob-hill" aria-hidden="true"></div>' +
        '<h1 id="obTitle" class="ob-title ob-title-xl" data-say="Hi! I’m Sage.">' + words('Hi! I’m Sage.') + '</h1></div>' +
        '<div class="ob-actions"><button type="button" class="sg-btn sg-btn-block ob-go" data-ob="start" data-in="1">Let’s get started</button>' +
        '<button type="button" class="ob-quiet" data-ob="returning" data-in="2">I’ve used SAGE before</button></div></section>',
      mount: (screen, {sageFrom}) => { quick = false; if (!sageFrom) entrance(screen); else M.set(sageOf(screen), 'welcome', {after: 1400, then: 'idle'}); },
      leave: old => old?.dispatchEvent(new Event('ob-leave')),
      action: a => { if (a === 'start') ctx.next(); if (a === 'returning') ctx.go('returning'); }
    };

    /* ---------- Returning learners ---------- */
    const returning = {
      html: () => {
        const acc = ctx.account()?.available();
        return '<section class="ob-screen ob-returning" aria-labelledby="obTitle">' + bar({}) +
          '<div class="ob-stage ob-hero ob-hero-sm"><div class="ob-sage ob-sage-md" data-sage-slot>' + sage('welcome', 150) + '</div><div class="ob-hill" aria-hidden="true"></div></div>' +
          '<h1 id="obTitle" class="ob-title" data-say>Welcome back!</h1>' +
          (acc ? '<p class="ob-lede" data-say data-in="1">Sign in to bring back your lessons.</p><div class="ob-providers" data-in="2">' + providers('returning') + '</div>' +
            '<p class="ob-status" role="status"></p><div class="ob-actions"><button type="button" class="ob-quiet" data-ob="new" data-in="3">Start as a new learner</button></div>'
            : '<p class="ob-lede" data-say data-in="1">Your lessons stay on the phone or computer you used before.</p>' +
            '<div class="ob-actions"><button type="button" class="sg-btn sg-btn-block" data-ob="continue" data-in="2">Continue</button></div>') + '</section>';
      },
      mount: screen => { ctx.account()?.redirectResult?.('returning').then(r => r && restored(screen, report(screen, r))); },
      action: (a, el) => {
        const screen = el.closest('.ob-screen');
        if (a === 'new') ctx.go(ctx.flow()[1], {replace: true});
        if (a === 'continue') { quick = true; if (ctx.flow().includes('device')) ctx.go('device'); else ctx.finish({from: el}); }
        if (a === 'provider') signIn(screen, el, 'returning').then(r => r && restored(screen, r));
      }
    };
    function restored(screen, r) {
      if (!r.ok) return;
      const s = sageOf(screen);
      M.set(s, 'celebrate');
      status(screen, r.synced ? 'Your lessons are back.' : 'You’re signed in. Your lessons will come back when you’re online.', 'ok');
      later(() => { if (P.profile().comfort) ctx.finish({from: screen.querySelector('h1')}); else { quick = false; ctx.go(ctx.flow()[1], {replace: true}); } }, 1500);
    }

    /* ---------- 2. Which phone? ---------- */
    const phoneBtn = d => '<button type="button" class="ob-phone" data-ob="pick" data-device="' + d + '" aria-pressed="' + (P.profile().deviceSource === 'chosen' && P.profile().device === d) + '" data-in="' + (d === 'iphone' ? 1 : 2) + '" data-in-kind="sprout">' +
      '<span class="ob-phone-art" data-ob-share="phone-' + d + '">' + ART.phone(d) + '</span><span class="ob-label">' + name(d) + '</span>' + check + '</button>';
    const backBtn = (d, label) => '<button type="button" class="ob-phone ob-back-btn" data-ob="pick" data-device="' + d + '" data-helped="1" aria-pressed="false" data-in="' + (d === 'iphone' ? 1 : 2) + '" data-in-kind="sprout">' +
      '<span class="ob-phone-art" data-ob-share="phone-' + d + '">' + ART.back(d) + '</span><span class="ob-label">' + label + '</span>' + check + '</button>';
    const phones = () => '<div class="ob-phones" role="group" aria-labelledby="obTitle">' + phoneBtn('iphone') + phoneBtn('android') + '</div>' +
      '<div class="ob-actions ob-actions-tight"><button type="button" class="ob-quiet" data-ob="unsure" data-in="3">I’m not sure</button></div>';
    const helper = () => '<div class="ob-phones ob-backs" role="group" aria-labelledby="obTitle">' + backBtn('iphone', 'An apple') + backBtn('android', 'Something else') + '</div>' +
      '<p class="ob-fine" data-in="3">You can change this any time.</p>';
    const deviceScreen = {
      html: () => '<section class="ob-screen ob-device" aria-labelledby="obTitle">' + bar({step: 'device'}) +
        ask('listen', unsure ? 'What’s on the back of your phone?' : 'Which phone do you use?') + '<div class="ob-device-body">' + (unsure ? helper() : phones()) + '</div></section>',
      mount: () => {},
      action: (a, el) => {
        const screen = el.closest('.ob-screen');
        if (a === 'unsure') {
          unsure = true;
          screen.querySelector('h1').textContent = 'What’s on the back of your phone?';
          const body = screen.querySelector('.ob-device-body');
          body.innerHTML = helper();
          if (!reduced()) for (const b of body.querySelectorAll('[data-in]')) b.animate([{transform: 'translateY(30px) scale(.85)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 520, delay: Number(b.dataset.in) * 70, easing: EASE.spring, fill: 'backwards'});
          M.set(sageOf(screen), 'think', {after: 1400, then: 'listen'});
          screen.querySelector('h1').focus();
        }
        if (a === 'pick') pick(el, () => { ctx.forceDevice(false); ctx.save({device: el.dataset.device, deviceSource: el.dataset.helped ? 'helped' : 'chosen'}); M.prop(sageOf(screen), el.dataset.device); },
          () => { unsure = false; if (quick) ctx.finish({from: el}); else ctx.next(); });
      },
      back: () => {
        if (!unsure) return false;
        unsure = false;
        const screen = document.querySelector('.ob-device');
        if (!screen) return false;
        screen.querySelector('h1').textContent = 'Which phone do you use?';
        screen.querySelector('.ob-device-body').innerHTML = phones();
        screen.querySelector('h1').focus();
        return true;
      }
    };

    /* ---------- 3. How do you use it? ---------- */
    const COMFORT = [['calls', 'Mostly calls and texts'], ['apps', 'Photos, apps and the internet'], ['comfortable', 'I’m comfortable, but want to learn more']];
    const comfort = {
      html: () => {
        const p = P.profile(), d = device();
        const chip = p.deviceSource === 'detected' ? '<button type="button" class="ob-chip" data-ob="change-phone" data-in="1">' + I.icon(d) + '<span>' + name(d) + '</span><span class="ob-chip-link">Change</span></button>' : '';
        return '<section class="ob-screen ob-comfort" aria-labelledby="obTitle">' + bar({step: 'comfort'}) + ask('hold', 'How do you usually use your phone?', chip, d) +
          '<div class="ob-list" role="group" aria-labelledby="obTitle">' + COMFORT.map(([k, label], i) =>
            '<button type="button" class="ob-option" data-ob="pick" data-value="' + k + '" aria-pressed="' + (p.comfort === k) + '" data-in="' + (i + 1) + '">' +
            '<span class="ob-option-art">' + ART.comfort(k) + '</span><span class="ob-label" data-say>' + esc(label) + '</span>' + check + '</button>').join('') + '</div></section>';
      },
      mount: (screen, {shared}) => {
        const d = device(), s = sageOf(screen), from = shared['phone-' + d];
        if (!from || !s || reduced()) return;
        s.classList.add('is-receiving');
        fly(from.html, from.rect, slotPart(screen, [96, 42, 18, 30]), {duration: 640, lift: 30, shrink: 1, fadeOut: false}).then(() => s.classList.remove('is-receiving'));
      },
      action: (a, el) => {
        if (a === 'change-phone') { ctx.forceDevice(true); ctx.go('device'); }
        if (a === 'pick') pick(el, () => ctx.save({comfort: el.dataset.value}), () => ctx.next());
      }
    };

    /* ---------- 4. What would you like to learn? ---------- */
    const INTEREST = [['everyday', 'Everyday phone skills'], ['photos', 'Photos and family'], ['safety', 'Staying safe online'], ['everything', 'A little of everything']];
    const interest = {
      html: () => '<section class="ob-screen ob-interest" aria-labelledby="obTitle">' + bar({step: 'interest', skip: 'Skip'}) + ask('listen', 'What would you like to learn?') +
        '<div class="ob-grid" role="group" aria-labelledby="obTitle">' + INTEREST.map(([k, label], i) =>
          '<button type="button" class="ob-tile" data-ob="pick" data-value="' + k + '" aria-pressed="' + (P.profile().interest === k) + '" data-in="' + (i + 1) + '" data-in-kind="pop">' +
          '<span class="ob-tile-art">' + ART.interest(k) + '</span><span class="ob-label" data-say>' + esc(label) + '</span>' + check + '</button>').join('') + '</div></section>',
      action: (a, el) => {
        if (a === 'skip') { ctx.save({interest: null}); ctx.next(); }
        if (a === 'pick') pick(el, () => ctx.save({interest: el.dataset.value}), () => ctx.next());
      }
    };

    /* ---------- 5. Safe practice, then the first lesson ---------- */
    const intro = {
      html: () => '<section class="ob-screen ob-intro" aria-labelledby="obTitle">' + bar({step: 'intro'}) +
        '<div class="ob-stage ob-practice-stage"><div class="ob-sage ob-sage-md" data-sage-slot>' + sage('point', 130) + '</div>' +
        '<div class="ob-practice" data-in="1" data-in-kind="sprout"><span class="ob-practice-art" data-ob-share="practice">' + ART.phone(device()) + '</span>' +
        '<span class="ob-ribbon">' + I.icon('leaf') + 'Practice</span></div><div class="ob-ground" aria-hidden="true"></div></div>' +
        '<h1 id="obTitle" class="ob-title" data-say>Nothing here changes your real phone.</h1>' +
        '<div class="ob-actions"><button type="button" class="sg-btn sg-btn-block" data-ob="begin" data-in="2">Let’s begin</button></div></section>',
      action: a => { if (a === 'begin') ctx.next(); }
    };
    const lesson = {
      html: () => window.SageWarmup.html({device: device(), kind: P.WARMUPS[P.profile().comfort || 'calls'], bar: bar({step: 'lesson'}), sage}),
      mount: (screen, {shared}) => window.SageWarmup.mount(screen, {device: device(), kind: P.WARMUPS[P.profile().comfort || 'calls'], shared, ctx,
        done: kind => ctx.save({warmup: {id: kind, doneAt: Date.now()}})}),
      leave: old => window.SageWarmup.leave?.(old),
      action: (a, el) => { if (a === 'lesson-continue') ctx.next(); else window.SageWarmup.action?.(a, el); }
    };

    /* ---------- 6. You did it! ---------- */
    const SAID = {textsize: 'You made the words bigger.', flashlight: 'You turned on the flashlight.', scam: 'You spotted a fake message.'};
    const celebrate = {
      html: () => '<section class="ob-screen ob-celebrate" aria-labelledby="obTitle">' +
        '<div class="ob-stage ob-hero"><div class="ob-burst"><span class="ob-rays-wrap" aria-hidden="true">' + ART.rays() + '</span>' +
        '<div class="ob-sage ob-sage-lg" data-sage-slot>' + sage('celebrate', 190) + '</div>' +
        '<span class="ob-trophy" data-ob-share="leaf" aria-hidden="true">' + ART.goldLeaf() + '</span></div>' +
        '<h1 id="obTitle" class="ob-title ob-title-xl" data-say>You did it!</h1>' +
        '<p class="ob-lede" data-say data-in="2">' + esc(SAID[P.profile().warmup?.id] || SAID.textsize) + '</p></div>' +
        '<div class="ob-actions"><button type="button" class="sg-btn sg-btn-block" data-ob="continue" data-in="3">Continue</button></div></section>',
      mount: (screen, {shared}) => {
        const trophy = screen.querySelector('.ob-trophy');
        document.getElementById('obLive').textContent = 'You did it! ' + (SAID[P.profile().warmup?.id] || '');
        if (reduced()) return;
        screen.querySelector('.ob-rays-wrap')?.animate([{transform: 'scale(.2) rotate(-60deg)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 900, easing: EASE.out, fill: 'backwards'});
        trophy.animate([{transform: 'translateY(30px) scale(0) rotate(-30deg)'}, {transform: 'translateY(-8px) scale(1.15) rotate(6deg)', offset: .7}, {transform: 'none'}], {duration: 760, delay: 420, easing: EASE.out, fill: 'backwards'});
        if (shared.result) fly(shared.result.html, shared.result.rect, rectOf(trophy), {duration: 560, lift: 40, shrink: .6});
        later(() => FX?.burst(trophy, 'big'), 900);
      },
      action: (a, el) => { if (a === 'continue') ctx.next({from: el}); }
    };

    /* ---------- 7. Keep your progress safe (only when accounts are set up) ---------- */
    function status(screen, text, kind = '') {
      const el = screen.querySelector('.ob-status');
      if (!el) return;
      el.textContent = text;
      el.className = 'ob-status' + (kind ? ' is-' + kind : '');
    }
    async function signIn(screen, el, where) {
      const acc = ctx.account();
      const btns = [...screen.querySelectorAll('[data-ob="provider"]')];
      btns.forEach(b => { b.disabled = true; });
      el.classList.add('is-busy');
      status(screen, 'Opening ' + (el.dataset.provider === 'apple' ? 'Apple' : 'Google') + '…');
      const r = await acc.signIn(el.dataset.provider, {where});
      btns.forEach(b => { b.disabled = false; });
      el.classList.remove('is-busy');
      if (r.redirecting) return null;
      return report(screen, r);
    }
    /* What happened, in plain words. Progress on this phone is never touched by a failure. */
    function report(screen, r) {
      if (!r) return r;
      if (r.cancelled) status(screen, 'No problem. You can do this later in Settings.');
      else if (r.offline) status(screen, 'You’re offline. Your lessons are safe on this phone — try again when you’re connected.', 'warn');
      else if (!r.ok) status(screen, 'That didn’t work. Your progress is still safe on this phone.', 'warn');
      return r;
    }
    function sealed(screen, r) {
      if (!r?.ok) return;
      const s = sageOf(screen);
      if (r.synced) {
        s.classList.remove('is-open-jar');
        s.classList.add('is-sealed');
        if (FX && !reduced()) later(() => FX.burst(screen.querySelector('[data-sage-slot]'), 'big'), 300);
        status(screen, 'Saved. Your progress is safe.', 'ok');
      } else status(screen, 'You’re signed in. We’ll save your lessons when you’re back online.');
      screen.querySelectorAll('[data-ob="provider"], [data-ob="later"]').forEach(b => { b.hidden = true; });
      later(() => ctx.finish({from: screen.querySelector('h1')}), r.synced ? 1700 : 2600);
    }
    const backup = {
      html: () => '<section class="ob-screen ob-backup" aria-labelledby="obTitle">' + bar({back: false}) +
        '<div class="ob-stage ob-hero ob-hero-sm"><div class="ob-sage ob-sage-md" data-sage-slot>' + sage('keep', 160) + '</div><div class="ob-hill" aria-hidden="true"></div></div>' +
        '<h1 id="obTitle" class="ob-title" data-say>Keep your progress safe.</h1>' +
        '<p class="ob-lede" data-say data-in="1">Save your learning, even if you get a new phone.</p>' +
        '<div class="ob-providers" data-in="2">' + providers('onboarding') + '</div>' +
        '<p class="ob-status" role="status"></p>' +
        '<p class="ob-fine" data-in="3">You’ll use your own Apple or Google account. SAGE saves only your lessons and answers. ' +
        '<button type="button" class="ob-inline-link" data-ob="what">What’s saved?</button></p>' +
        '<p class="ob-fine ob-what" hidden>Saved: lessons you finished or started, which phone you practise on, and your answers here. Never saved: your passwords, contacts, photos, messages or location. You can delete your backup any time in Settings.</p>' +
        '<div class="ob-actions ob-actions-tight"><button type="button" class="ob-quiet" data-ob="later" data-in="4">Maybe later</button></div></section>',
      mount: (screen, {shared}) => {
        const s = sageOf(screen);
        s.classList.add('is-open-jar');
        if (shared.leaf && !reduced()) {
          s.classList.add('is-receiving-leaf');
          fly(shared.leaf.html, shared.leaf.rect, slotPart(screen, [54, 110, 12, 13]), {duration: 760, lift: 70, shrink: 1, fadeOut: false}).then(() => s.classList.remove('is-receiving-leaf'));
        }
        ctx.account()?.redirectResult?.('onboarding').then(r => sealed(screen, report(screen, r)));
      },
      action: (a, el) => {
        const screen = el.closest('.ob-screen');
        if (a === 'provider') signIn(screen, el, 'onboarding').then(r => sealed(screen, r));
        if (a === 'later') { ctx.account()?.snooze?.('onboarding'); ctx.finish({from: el}); }
        if (a === 'what') { const w = screen.querySelector('.ob-what'); w.hidden = !w.hidden; el.setAttribute('aria-expanded', String(!w.hidden)); }
      }
    };

    return {welcome, returning, device: deviceScreen, comfort, interest, intro, lesson, celebrate, backup};
  };
})();
