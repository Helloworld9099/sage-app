(() => {
  'use strict';
  // Capacitor's native Android bridge is injected into the WebView at launch.
  // Browser demos must not intercept ordinary browser back navigation.
  const capacitor = window.Capacitor;
  if (capacitor?.getPlatform?.() !== 'android') return;
  const app = capacitor.Plugins?.App || capacitor.registerPlugin?.('App');
  if (!app?.addListener) {
    console.error('SAGE: native App back listener is unavailable');
    return;
  }

  function onBack({canGoBack} = {}) {
    // The simulators use JavaScript state, not browser history.
    if (window.SagePracticeNativeBack?.() === true) return;

    const dialog = document.querySelector('dialog[open]');
    if (dialog) {
      if (typeof dialog.close === 'function') dialog.close();
      else dialog.removeAttribute('open');
      return;
    }

    // The separate skills library uses hash routes for its lesson screens.
    if (window.location.pathname.endsWith('/lessons.html')) {
      if (window.location.hash && window.location.hash !== '#progress') {
        window.location.hash = '';
      } else {
        window.location.assign('./index.html?device=iphone');
      }
      return;
    }

    // Only navigate real WebView history if no simulator is active.
    if (canGoBack && window.history.length > 1) window.history.back();
    // At the app's root, do not unexpectedly close the activity.
  }

  try {
    Promise.resolve(app.addListener('backButton', onBack)).catch(error => {
      console.error('SAGE: unable to register Android back navigation', error);
    });
  } catch (error) {
    console.error('SAGE: unable to register Android back navigation', error);
  }
})();
