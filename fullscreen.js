(() => {
  const page = document.documentElement;
  const button = document.getElementById('fullscreen-toggle');
  const status = document.getElementById('fullscreen-status');
  if (!document.fullscreenEnabled || typeof page.requestFullscreen !== 'function') return;

  document.addEventListener('fullscreenchange', () => {
    button.textContent = document.fullscreenElement ? 'Vollbild beenden' : 'Vollbild';
  });

  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await page.requestFullscreen();
      }
    } catch {
      status.textContent = 'Der Browser konnte den Vollbildmodus nicht umschalten.';
    }
  });

  button.hidden = false;
})();
