/* Learner display preferences shared by every SAGE page. Uses the original
   practice-phone-access-v1 record ({large, motion}) so existing choices carry
   over, and tells the iPhone simulator when they change. */
(() => {
  'use strict';
  const KEY = 'practice-phone-access-v1';
  const root = document.documentElement;
  function read() {
    try {
      const p = JSON.parse(localStorage.getItem(KEY) || '{}');
      return {large: p.large === true, motion: p.motion === true};
    } catch {
      return {large: root.classList.contains('pp-large-text'), motion: root.classList.contains('pp-reduce-motion')};
    }
  }
  function apply(prefs) {
    root.classList.toggle('pp-large-text', Boolean(prefs.large));
    root.classList.toggle('pp-reduce-motion', Boolean(prefs.motion));
  }
  function write(prefs) {
    const clean = {large: prefs.large === true, motion: prefs.motion === true};
    try { localStorage.setItem(KEY, JSON.stringify(clean)); } catch { /* applies for this visit */ }
    apply(clean);
    window.dispatchEvent(new CustomEvent('sage-access-change', {detail: clean}));
  }
  apply(read());
  window.addEventListener('sage-access-change', event => { if (event.detail) apply(event.detail); });
  window.addEventListener('storage', event => { if (event.key === KEY || event.key === null) apply(read()); });
  window.SageAccess = {read, apply, write, key: KEY};
})();
