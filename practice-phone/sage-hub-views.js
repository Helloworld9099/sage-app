/* SAGE hub views (V3): Progress, Settings, and the Android real-phone guide.
   Loaded before sage-app.js, which passes in its shared helpers. Progress
   reports only what is stored: lessons finished and in progress. It never
   claims a skill was mastered or that a real phone was checked. */
(() => {
  'use strict';
  const HISTORY = 'sage-progress-history-v1';
  function readHistory() {
    try { const v = JSON.parse(localStorage.getItem(HISTORY) || '[]'); return Array.isArray(v) ? v.filter(h => h && typeof h.at === 'number' && (h.d === 'iphone' || h.d === 'android')) : []; } catch { return []; }
  }
  function when(at) {
    const d = new Date(at), today = new Date();
    const days = Math.round((new Date(today.toDateString()) - new Date(d.toDateString())) / 864e5);
    return days <= 0 ? 'Today' : days === 1 ? 'Yesterday' : d.toLocaleDateString(undefined, {month: 'long', day: 'numeric'});
  }

  window.SageHubViews = env => {
    const {device, deviceName, lessons, units, unitItems, icon, esc, I, A, C, h1, topbar, back, bar, uVars, styleOf, row, control, stateOf, storageWorks, readAccess, reducedQuery, getStreak} = env;

    function storageNote() {
      const where = window.Capacitor ? 'app' : 'browser';
      return storageWorks
        ? '<p class="sg-fine">' + icon('info') + 'Progress is saved in this ' + where + ' on this device only.</p>'
        : '<p class="sg-fine is-warn">' + icon('info') + 'This ' + where + ' can’t save progress right now. Your place is kept until you close SAGE.</p>';
    }

    function progressView(snap) {
      const {summary, status} = snap;
      const done = lessons.filter(l => status.done.has(l.id));
      const ms = C.milestones(summary, device);
      const earned = ms.filter(m => m.earned), next = ms.find(m => !m.earned);
      const streak = getStreak(), badges = C.streakMilestones(streak);
      const earnedStreak = badges.filter(m => m.earned), nextStreak = badges.find(m => !m.earned);
      const recent = readHistory().filter(h => h.d === device).map(h => ({h, l: lessons.find(l => String(l.id) === String(h.id))})).filter(x => x.l).slice(0, 3);
      // Only lessons with an on-your-own round (full-phone and Android lessons) count as done independently.
      const solo = lessons.filter(l => (l.kind === 'sim' || l.kind === 'android') && status.done.has(l.id)).length;
      const gardenUnits = units.filter(u => u.n >= 0).map(u => { const items = unitItems(u); return {done: items.filter(l => stateOf(l, status) === 'done').length, total: items.length}; });
      const facts = [
        summary.started ? '<span><b>' + summary.started + '</b> in progress</span>' : '',
        '<span><b>' + summary.topicsDone + '</b> of ' + summary.byTopic.length + ' units finished</span>',
        solo ? '<span><b>' + solo + '</b> done on your own</span>' : ''
      ].join('');
      const medalIcon = m => m.icon === 'leaf' ? 'leaf' : m.icon === 'flag' ? 'flag' : m.icon === 'medal' ? 'medal' : 'star';
      const medal = (m, isNext, unit = '') => '<li class="sg-medal-item' + (isNext ? ' is-next' : '') + '">' + (A ? A.medal({icon: medalIcon(m), earned: !isNext, color: '#43A830', deep: '#2E7D24'}) : '') +
        '<span>' + esc(m.title) + '</span>' + (isNext ? '<small>' + (m.need ? m.need + unit + ' to go' : 'Next') + '</small>' : '') + '<span class="sg-sr">' + (isNext ? 'Not yet earned.' : 'Earned.') + '</span></li>';
      return topbar(snap) + '<header class="sg-page-head">' + h1('My progress') + '</header>' +
        '<section class="sg-prog-hero" aria-label="Summary">' + (A ? A.garden(gardenUnits, {width: 360}) : '') +
        '<p class="sg-prog-big"><strong>' + summary.done + '</strong><span>of ' + summary.total + ' lessons done</span></p>' +
        '<p class="sg-prog-facts">' + facts + '</p></section>' +
        '<section class="sg-section" aria-labelledby="sgUnitsTitle"><h2 id="sgUnitsTitle" class="sg-sub">Units</h2><ul class="sg-rows sg-unit-rows">' + units.filter(u => unitItems(u).length).map(u => {
          const items = unitItems(u), d = items.filter(l => stateOf(l, status) === 'done').length, st = styleOf(u.n);
          return '<li><a class="sg-row" href="#' + (u.n === -1 ? 'basics' : 'topic-' + (u.n + 1)) + '" data-sg-focus="unit:' + u.n + '" style="' + uVars(u.n) + '">' + (A ? A.unit(st.art, 58) : '') +
            '<span class="sg-row-text"><strong>' + esc(u.title) + '</strong>' + bar(items.length ? d / items.length : 0, d === items.length ? 'var(--sg-gold)' : st.face, true) + '</span>' +
            '<span class="sg-row-state">' + d + '/' + items.length + '</span></a></li>';
        }).join('') + '</ul></section>' +
        '<section class="sg-section" aria-labelledby="sgMilestones"><h2 id="sgMilestones" class="sg-sub">Achievements</h2><ul class="sg-medals">' +
          earned.map(m => medal(m, false)).join('') + (next ? medal(next, true) : '') + '</ul>' +
          '<h3 class="sg-sub">Daily streaks</h3><p class="sg-muted">Open SAGE each day to build your streak.</p>' +
          '<p class="sg-prog-facts"><span><b>' + streak.current + '</b> days in a row</span><span><b>' + streak.best + '</b> best streak</span></p>' +
          '<ul class="sg-medals" aria-label="Daily streak badges">' + earnedStreak.map(m => medal(m, false)).join('') +
          (nextStreak ? medal(nextStreak, true, nextStreak.need === 1 ? ' day' : ' days') : '') + '</ul></section>' +
        (recent.length ? '<section class="sg-section" aria-labelledby="sgRecent"><h2 id="sgRecent" class="sg-sub">Recently finished</h2><ul class="sg-rows">' + recent.map(({h, l}) => '<li>' + row(l, status, {sub: when(h.at)}) + '</li>').join('') + '</ul></section>' : '') +
        '<section class="sg-section" aria-labelledby="sgDone"><h2 id="sgDone" class="sg-sub">Finished lessons</h2>' + (done.length
          ? '<details class="sg-done-list"><summary data-sg-focus="done:toggle">' + icon('next') + 'Show ' + done.length + (done.length === 1 ? ' lesson' : ' lessons') + '</summary><ul class="sg-rows">' + done.map(l =>
            '<li class="sg-done-row"><span class="sg-row-text"><strong>' + esc(l.title) + '</strong></span><span class="sg-done-actions">' +
            '<a class="sg-btn sg-btn-secondary sg-btn-sm" href="' + esc(C.guideHref(l)) + '" data-sg-lesson data-sg-focus="guide:' + esc(l.key) + '" aria-label="On my phone: ' + esc(l.title) + '">' + icon(device) + 'On my phone</a>' +
            control(l, status, 'sg-btn sg-btn-ghost sg-btn-sm', icon('again') + 'Again', 'Practice again: ' + l.title) + '</span></li>').join('') + '</ul></details>'
          : '<div class="sg-empty sg-empty-small"><p class="sg-muted">Lessons you finish will be here.</p><a class="sg-btn" href="#learn" data-sg-focus="progress:learn">Start learning</a></div>') + '</section>' +
        storageNote();
    }

    function settingsView(snap) {
      const prefs = readAccess(), osReduced = Boolean(reducedQuery?.matches);
      const faq = [
        ['Is this my real phone?', 'No. It’s a practice phone with made-up people and messages. Nothing you do here calls, sends or changes anything.'],
        ['How do I leave a lesson?', 'Tap the X at the top. Your place is saved.'],
        ['What if I get stuck?', 'Tap Hint. Still stuck? Tap Show me to see where to go. Mistakes never cost anything.'],
        ['Can I use buttons instead of swipes?', device === 'android' ? 'Yes. On the practice Android phone, tap the Back and Recent apps buttons instead of swiping.' : 'Yes. Every lesson has “Use buttons instead”. On the full practice iPhone, use Access options.'],
        ['Will SAGE send me reminders?', 'Not yet. Open SAGE whenever you want to practice.']
      ];
      return topbar(snap, {showSettings: false}) + '<header class="sg-page-head">' + h1('Settings') + '</header>' +
        '<section class="sg-set-group" aria-labelledby="sgSetPhone"><h2 id="sgSetPhone" class="sg-sub">Practice phone</h2><div class="sg-set-list">' +
        '<button type="button" class="sg-set-row" data-device-choice-open data-sg-focus="settings:device" aria-haspopup="dialog" aria-label="Phone type: ' + deviceName + '. Change">' + I.phoneArt(device) +
        '<span class="sg-row-text"><strong>Phone type</strong></span><span class="sg-set-value">' + deviceName + icon('next') + '</span></button></div></section>' +
        '<section class="sg-set-group" aria-labelledby="sgSetRead"><h2 id="sgSetRead" class="sg-sub">Reading and motion</h2><div class="sg-set-list">' +
        '<label class="sg-switch sg-set-row"><span class="sg-switch-text"><strong>Larger text</strong></span><input type="checkbox" data-sg-pref="large" data-sg-focus="pref:large"' + (prefs.large ? ' checked' : '') + '><span class="sg-switch-track" aria-hidden="true"></span></label>' +
        '<label class="sg-switch sg-set-row"><span class="sg-switch-text"><strong>Reduce motion</strong>' + (osReduced ? '<span class="sg-muted sg-small">On in your device settings</span>' : '') + '</span><input type="checkbox" data-sg-pref="motion" data-sg-focus="pref:motion"' + (prefs.motion || osReduced ? ' checked' : '') + (osReduced ? ' disabled' : '') + '><span class="sg-switch-track" aria-hidden="true"></span></label>' +
        '</div></section>' +
        '<section class="sg-set-group" aria-labelledby="sgSetIntro"><h2 id="sgSetIntro" class="sg-sub">Introduction</h2><div class="sg-set-list">' +
        '<button type="button" class="sg-set-row" data-sg-action="meet-sage" data-sg-focus="settings:meet-sage"><span class="sg-row-text"><strong>Replay Meet Sage</strong></span><span class="sg-set-value">' + icon('next') + '</span></button></div></section>' +
        '<section class="sg-set-group" aria-labelledby="sgSetLegal"><h2 id="sgSetLegal" class="sg-sub">Legal and support</h2><div class="sg-set-list"><a class="sg-set-row" href="./privacy.html">Privacy policy <span class="sg-set-value">Draft</span></a><a class="sg-set-row" href="./terms.html">Terms of service <span class="sg-set-value">Draft</span></a><a class="sg-set-row" href="./support.html">Support</a><a class="sg-set-row" href="./data-rights.html">Data and account deletion</a></div></section>' +
        '<section class="sg-set-group" aria-labelledby="sgSetHelp"><h2 id="sgSetHelp" class="sg-sub">FAQ</h2><div class="sg-set-list sg-faq">' + faq.map(([q, a], i) =>
          '<div class="sg-faq-item"><button type="button" class="sg-faq-toggle" data-sg-focus="faq:' + i + '" aria-expanded="false" aria-controls="sgFaqAnswer' + i + '">' +
          '<span>' + esc(q) + '</span>' + icon('next') + '</button><div class="sg-faq-answer" id="sgFaqAnswer' + i + '" aria-hidden="true"><div><p>' + esc(a) + '</p></div></div></div>').join('') + '</div></section>' +
        (window.SageAccountConfig ? '<section class="sg-set-group" aria-labelledby="sgSetAccount"><h2 id="sgSetAccount" class="sg-sub">Account</h2><div class="sg-set-list"><a class="sg-set-row" href="./account.html?device=' + device + '">Create account or sign in<span class="sg-set-value">' + icon('next') + '</span></a></div></section>' : '') +
        (storageWorks ? '' : storageNote());
    }

    /* Android real-phone guide: rendered by the shared SageLessonUI.guide. */
    function guideView(snap, id) {
      const l = lessons.find(x => String(x.id) === id);
      if (!l) return progressView(snap);
      return topbar(snap) + back('#progress', 'My progress') + '<div id="sgGuideMount" data-guide-id="' + esc(l.id) + '"></div>';
    }
    function mountGuide(view, snap, id) { // eslint-disable-line no-unused-vars
      const mount = view.querySelector('#sgGuideMount'), l = lessons.find(x => String(x.id) === id);
      if (!mount || !l || !window.SageLessonUI) return;
      window.SageLessonUI.guide(mount, {title: l.title, lessonId: l.id, device: 'android', real: l.realPractice, actions: [
        {label: 'Practice again', icon: 'again', kind: 'secondary', href: '#start-' + encodeURIComponent(l.id)},
        {label: 'Learning path', icon: 'learn', kind: 'ghost', href: '#learn'}
      ]});
    }

    return {progressView, settingsView, guideView, mountGuide, readHistory};
  };
})();
