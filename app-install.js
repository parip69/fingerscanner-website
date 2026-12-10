(() => {
  const panel = document.getElementById('app-install');
  const button = document.getElementById('app-install-button');
  const help = document.getElementById('app-install-help');
  const instructions = document.getElementById('app-install-instructions');
  const appDisplayMode = matchMedia('(display-mode: standalone), (display-mode: fullscreen)');
  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/.test(navigator.userAgent);
  let installPrompt;
  let installed = false;

  if (appleMobile) {
    instructions.textContent = 'Öffne diese Seite in Safari. Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“.';
  } else if (android) {
    instructions.textContent = 'Öffne diese Seite in Chrome. Tippe im Menü ⋮ auf „App installieren“ oder „Zum Startbildschirm hinzufügen“ und wähle „Installieren“, falls Chrome danach fragt.';
  }

  function updateInstallControls() {
    const canOfferInstall = window.isSecureContext && !installed &&
      !appDisplayMode.matches && !navigator.standalone;
    button.hidden = !canOfferInstall || !installPrompt;
    help.hidden = !canOfferInstall || !!installPrompt || !(appleMobile || android);
    panel.hidden = button.hidden && help.hidden;
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    updateInstallControls();
  });

  button.addEventListener('click', async () => {
    if (!installPrompt) return;
    const prompt = installPrompt;
    installPrompt = undefined;
    button.disabled = true;

    try {
      const {outcome} = await prompt.prompt();
      if (outcome === 'accepted') installed = true;
    } catch (error) {
      console.warn('Der Installationsdialog konnte nicht geöffnet werden.', error);
    } finally {
      button.disabled = false;
      updateInstallControls();
    }
  });

  window.addEventListener('appinstalled', () => {
    installed = true;
    installPrompt = undefined;
    updateInstallControls();
  });

  appDisplayMode.addEventListener('change', updateInstallControls);
  updateInstallControls();
})();
