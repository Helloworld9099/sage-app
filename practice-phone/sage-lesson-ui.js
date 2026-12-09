/* Shared SAGE lesson endings (V3): the completion celebration and the
   real-phone guide. Used by the focused-lesson player, the iPhone simulator
   lessons and the Android lessons, so every lesson ends the same way.
   Completion says what was practiced, never that SAGE checked a real phone.
   The celebration never blocks: the next action is visible at once, and a
   tap on the artwork settles it immediately. */
(() => {
  'use strict';
  const I = window.SageIcons;
  if (!I) return;
  const M = window.SageMascot, A = window.SageArt, FX = window.SageMotion;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const reduced = () => document.documentElement.classList.contains('pp-reduce-motion') || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const firstSentence = text => { const t = String(text || '').trim(); const m = /^(.+?[.!?])(\s|$)/.exec(t); return m ? m[1] : t; };
  const hash = v => [...String(v ?? '')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

  /* Five celebrations, chosen per lesson so consecutive lessons feel different. */
  const VARIANTS = ['leaves', 'stars', 'confetti', 'bubbles', 'fireworks'];
  const COLORS = {leaves: ['#58BE42', '#8ED673', '#3E9F2C', '#FFC83D'], stars: ['#FFC83D', '#FFD978', '#F5A623'], confetti: ['#58BE42', '#FFC83D', '#27A9E5', '#FF8A65', '#E2557A'], bubbles: ['#27A9E5', '#7CCBF0', '#8ED673'], fireworks: ['#FFC83D', '#FF8A65', '#27A9E5', '#58BE42']};
  function celebration(variant) {
    if (reduced()) return '';
    const cols = COLORS[variant];
    let html = '<div class="sg-cel sg-cel-' + variant + '" aria-hidden="true">';
    const n = variant === 'fireworks' ? 3 : 18;
    for (let i = 0; i < n; i += 1) {
      const c = cols[i % cols.length];
      if (variant === 'fireworks') {
        const x = [22, 78, 50][i], y = [30, 26, 12][i];
        html += '<span class="sg-cel-fw" style="left:' + x + '%;top:' + y + '%;--c:' + c + ';animation-delay:' + (i * 260) + 'ms">' + Array.from({length: 10}, (_, k) => '<i style="--a:' + (k * 36) + 'deg"></i>').join('') + '</span>';
        continue;
      }
      const left = 6 + (i * 37 % 88), delay = (i % 6) * 80 + (i > 8 ? 160 : 0), dx = ((i * 53) % 120) - 60, rot = 120 + (i * 47) % 300, size = 10 + (i * 7) % 9;
      const inner = variant === 'leaves' ? '<svg viewBox="0 0 20 20"><path d="M3 17C3 9 8 3 17 3c0 9-6 14-14 14z" fill="' + c + '"/></svg>'
        : variant === 'stars' ? '<svg viewBox="0 0 20 20"><path d="M10 0q1.6 8.4 10 10-8.4 1.6-10 10-1.6-8.4-10-10 8.4-1.6 10-10z" fill="' + c + '"/></svg>' : '';
      html += '<i class="sg-cel-p" style="left:' + left + '%;width:' + size + 'px;height:' + (variant === 'confetti' ? size * 1.6 : size) + 'px;--c:' + c + ';animation-delay:' + delay + 'ms;--dx:' + dx + 'px;--rot:' + rot + 'deg">' + inner + '</i>';
    }
    return html + '</div>';
  }
  const RAYS = '<svg class="sg-rays" viewBox="0 0 200 200" aria-hidden="true">' + Array.from({length: 12}, (_, i) => '<path d="M100 100L' + (100 + Math.cos((i * 30 - 6) * Math.PI / 180) * 100).toFixed(1) + ' ' + (100 + Math.sin((i * 30 - 6) * Math.PI / 180) * 100).toFixed(1) + 'L' + (100 + Math.cos((i * 30 + 6) * Math.PI / 180) * 100).toFixed(1) + ' ' + (100 + Math.sin((i * 30 + 6) * Math.PI / 180) * 100).toFixed(1) + 'Z"/>').join('') + '</svg>';

  function actionHtml(action, index) {
    const cls = 'sg-btn ' + (action.kind === 'secondary' ? 'sg-btn-secondary' : action.kind === 'ghost' ? 'sg-btn-ghost' : action.kind === 'blue' ? 'sg-btn-blue' : '') + (action.block ? ' sg-btn-block' : '');
    const inner = (action.icon ? I.icon(action.icon) : '') + '<span>' + esc(action.label) + '</span>';
    if (action.href) return '<a class="' + cls + '" href="' + esc(action.href) + '" data-sg-complete="' + index + '">' + inner + '</a>';
    return '<button type="button" class="' + cls + '" data-sg-complete="' + index + '">' + inner + '</button>';
  }
  function bindActions(container, actions) {
    container.onclick = event => {
      const el = event.target.closest('[data-sg-complete]');
      if (!el) {
        if (event.target.closest('.sg-complete-stage')) settle(container);
        return;
      }
      const action = actions[Number(el.dataset.sgComplete)];
      if (action?.onClick) { event.preventDefault(); action.onClick(event); }
      else if (action?.before) action.before(event);
    };
  }
  function settle(container) {
    container.querySelector('.sg-complete')?.classList.add('is-settled');
    M?.set(container.querySelector('.sg-complete-art'), 'idle');
  }

  /* A short celebration, the skill, one idea to remember, and what to do next. */
  function complete(container, opts) {
    const actions = opts.actions || [];
    const main = actions.filter(a => a.kind !== 'ghost'), rest = actions.filter(a => a.kind === 'ghost');
    const takeaway = firstSentence(opts.takeaway);
    const variant = VARIANTS[hash(opts.lessonId ?? opts.lesson) % VARIANTS.length];
    const u = opts.unit;
    const unitStrip = u && u.total ? '<div class="sg-complete-unit" style="' + (A && u.style ? A.unitVars(u.style) : '') + '"><span class="sg-complete-unit-name">' + esc(u.title) + '</span>' +
      '<span class="sg-bar" aria-hidden="true" style="--sg-bar-color:var(--u, #58BE42)"><span style="--sg-value:' + Math.round(Math.max(0, u.done - 1) / u.total * 100) + '%" data-to="' + Math.round(u.done / u.total * 100) + '%"></span></span>' +
      '<span class="sg-complete-unit-count" aria-label="' + u.done + ' of ' + u.total + ' lessons in this unit done">' + u.done + '/' + u.total + '</span></div>' : '';
    container.innerHTML = '<section class="sg-complete sg-complete-' + variant + '" aria-labelledby="sgCompleteTitle">' +
      '<div class="sg-complete-stage">' + celebration(variant) + RAYS + '<div class="sg-complete-art">' + (M ? M.svg({mood: 'celebrate', size: 132}) : I.sprout({size: 120, mood: 'cheer'})) + '</div></div>' +
      '<h2 id="sgCompleteTitle" tabindex="-1">' + esc(opts.heading || 'You did it!') + '</h2>' +
      '<p class="sg-complete-skill">' + esc(opts.lesson) + '</p>' +
      (opts.badge ? '<span class="sg-complete-badge">' + I.icon('leaf') + esc(opts.badge) + '</span>' : '') + unitStrip +
      (takeaway ? '<p class="sg-complete-takeaway">' + esc(takeaway) + '</p>' : '') +
      '<div class="sg-complete-actions">' + main.map(a => actionHtml(a, actions.indexOf(a))).join('') +
      (rest.length ? '<div class="sg-complete-more">' + rest.map(a => actionHtml(a, actions.indexOf(a))).join('') + '</div>' : '') + '</div>' +
      '<p class="sg-complete-honest">Practice only. Your real phone hasn’t changed.</p></section>';
    container.hidden = false;
    bindActions(container, actions);
    container.querySelector('#sgCompleteTitle')?.focus({preventScroll: true});
    // The unit bar fills to its new length a moment after the celebration starts.
    const fill = container.querySelector('.sg-complete-unit .sg-bar > span');
    if (fill) setTimeout(() => { fill.style.setProperty('--sg-value', fill.dataset.to); FX?.sheen(fill); }, reduced() ? 0 : 700);
    if (!reduced()) setTimeout(() => { if (container.isConnected) M?.set(container.querySelector('.sg-complete-art'), 'encourage', {after: 1600, then: 'idle'}); }, 3000);
    return container;
  }

  /* Real-phone guide: short real-world steps as a list, or one at a time. */
  const store = window.sessionStorage;
  const get = key => { try { return store.getItem('sage-ui-v1:' + key); } catch { return null; } };
  const put = (key, value) => { try { store.setItem('sage-ui-v1:' + key, value); } catch { /* optional */ } };
  function stepArt(step) {
    if (step.app && window.SageSceneKit?.APPS?.[step.app]) return '<span class="sg-step-art">' + window.SageSceneKit.appIcon(step.app) + '</span>';
    return '<span class="sg-step-art">' + I.icon(step.app ? 'step' : 'hand') + '</span>';
  }
  function guideSteps(opts) {
    if (opts.steps?.length) return opts.steps;
    const structured = window.SageRealSteps?.steps(opts.device, opts.lessonId) || [];
    if (structured.length) return structured;
    return String(opts.real || '').split(/(?<=[.!?])\s+/).filter(Boolean).map(text => ({app: '', text}));
  }
  function guide(container, opts) {
    const device = opts.device === 'android' ? 'Android phone' : 'iPhone';
    const steps = guideSteps(opts);
    const key = 'guide:' + (opts.device || 'iphone') + ':' + opts.lessonId;
    let mode = get('guide-mode') === 'one' ? 'one' : 'all';
    let at = Math.min(Math.max(0, Number(get(key)) || 0), Math.max(0, steps.length - 1));
    const actions = opts.actions || [];
    const draw = (dir = 0) => {
      const body = mode === 'one' && steps.length ? '<section class="sg-one-step" aria-live="polite"><p class="sg-one-count">Step ' + (at + 1) + ' of ' + steps.length + '</p>' +
        '<div class="sg-one-card' + (dir ? ' is-from-' + (dir > 0 ? 'right' : 'left') : '') + '">' + stepArt(steps[at]) + '<p class="sg-one-text">' + esc(steps[at].text) + '</p></div>' +
        '<div class="sg-one-nav"><button type="button" class="sg-btn sg-btn-secondary" data-guide="prev"' + (at === 0 ? ' disabled' : '') + '>' + I.icon('back') + '<span>Back</span></button>' +
        '<button type="button" class="sg-btn" data-guide="next"' + (at === steps.length - 1 ? ' disabled' : '') + '><span>Next step</span>' + I.icon('next') + '</button></div></section>'
        : '<ol class="sg-steps">' + steps.map(s => '<li class="sg-step">' + stepArt(s) + '<span class="sg-step-text">' + esc(s.text) + '</span></li>').join('') + '</ol>';
      container.innerHTML = '<article class="sg-guide" aria-labelledby="sgGuideTitle"><header class="sg-guide-head"><div class="sg-guide-mascot" aria-hidden="true">' + (M ? M.svg({mood: 'demo', size: 64}) : '') + '</div><div><p class="sg-guide-kicker">' + I.icon(opts.device === 'android' ? 'android' : 'iphone') + 'On your real ' + esc(device) + '</p>' +
        '<h1 id="sgGuideTitle" tabindex="-1">' + esc(opts.title) + '</h1></div></header>' +
        (steps.length > 1 ? '<div class="sg-segment sg-guide-modes" role="group" aria-label="Show steps"><button type="button" data-guide="all" aria-pressed="' + (mode === 'all') + '">All steps</button><button type="button" data-guide="one" aria-pressed="' + (mode === 'one') + '">One at a time</button></div>' : '') +
        body + (opts.takeaway ? '<p class="sg-guide-remember">' + I.icon('leaf') + '<span>' + esc(firstSentence(opts.takeaway)) + '</span></p>' : '') +
        '<p class="sg-guide-note">Button names can differ a little on your phone. SAGE can’t see your phone.</p>' +
        '<div class="sg-btn-row">' + actions.map((a, i) => actionHtml(a, i)).join('') + '</div></article>';
    };
    draw();
    container.hidden = false;
    container.onclick = event => {
      const g = event.target.closest('[data-guide]');
      if (g) {
        const v = g.dataset.guide;
        if (v === 'all' || v === 'one') { mode = v; put('guide-mode', v); }
        if (v === 'next') at = Math.min(steps.length - 1, at + 1);
        if (v === 'prev') at = Math.max(0, at - 1);
        put(key, String(at));
        draw(v === 'next' ? 1 : v === 'prev' ? -1 : 0);
        container.querySelector(v === 'next' || v === 'prev' ? '[data-guide="' + v + '"]:not([disabled]), [data-guide="' + (v === 'next' ? 'prev' : 'next') + '"]' : '[data-guide="' + v + '"]')?.focus({preventScroll: true});
        return;
      }
      const el = event.target.closest('[data-sg-complete]');
      if (!el) return;
      const action = actions[Number(el.dataset.sgComplete)];
      if (action?.onClick) { event.preventDefault(); action.onClick(event); }
    };
    return container;
  }

  window.SageLessonUI = {complete, guide, esc, firstSentence};
})();
