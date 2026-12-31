/*
 * install.js — keeps the app in the phone and puts it on the home screen.
 *
 * What it does: starts service-worker.js (which saves every file, so the app opens
 * without internet) and knows how to install the app on each kind of phone.
 * How to use it: install.start(onInstalled) once; install.isPossible() says whether
 * to show the button; install.ask() opens the question of the browser.
 * Depends on: service-worker.js. Loaded before the screens.
 */
NewlywedLine.install = (function () {
  // Android and Chrome give this event when the app can be installed with one tap.
  let browserQuestion = null;

  // True when the app was opened from its icon. "standalone" is the iPhone version.
  const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

  // New iPads say they are a Mac; the number of fingers they accept gives them away.
  const isApplePhone = () => /iPhone|iPad/.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  // A file opened with a double click, or a page inside another page, cannot be installed.
  const hasOwnAddress = () => location.protocol.startsWith('http') && window.top === window;

  const isPossible = () => hasOwnAddress() && !isInstalled();

  function start(onInstalled) {
    if (!hasOwnAddress()) return;
    addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault(); // the app asks with its own button, not the browser by itself
      browserQuestion = event;
    });
    addEventListener('appinstalled', onInstalled);
    // It is one folder up because it serves both apps.
    // If the files cannot be saved, the app still works with internet.
    navigator.serviceWorker?.register('../service-worker.js').catch(() => {});
  }

  // Returns false when the browser has no question of its own: then the screen
  // must explain the steps. Each question can be used only once.
  function ask() {
    if (!browserQuestion) return false;
    browserQuestion.prompt();
    browserQuestion = null;
    return true;
  }

  return { start, ask, isPossible, isApplePhone };
})();
