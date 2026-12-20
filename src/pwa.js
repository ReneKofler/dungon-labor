(() => {
  let installPrompt = null;
  const buttons = [...document.querySelectorAll('[data-install-app]')];
  const setInstallable = (available) => {
    buttons.forEach(button => { button.hidden = !available; button.disabled = false; });
  };
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    setInstallable(true);
  });
  buttons.forEach(button => button.addEventListener('click', async () => {
    if (!installPrompt) return;
    const prompt = installPrompt;
    installPrompt = null;
    buttons.forEach(b => b.disabled = true);
    try { await prompt.prompt(); }
    catch (error) { console.warn('Installation konnte nicht gestartet werden.', error); }
    finally { setInstallable(false); }
  }));
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    setInstallable(false);
  });
  if ('serviceWorker' in navigator && window.isSecureContext && window.top === window.self) {
    navigator.serviceWorker.register('./sw.js', {scope:'./'}).catch(error => {
      console.warn('Service Worker konnte nicht registriert werden.', error);
    });
  }
})();
