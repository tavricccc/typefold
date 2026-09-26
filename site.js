(() => {
  const sheet = document.querySelector('#specimen-sheet');
  const buttons = document.querySelectorAll('[data-preview-font]');
  const size = document.querySelector('#font-size');
  const sizeValue = document.querySelector('#font-size-value');
  const status = document.querySelector('#preview-status');

  if (!sheet || !size || !sizeValue || !status) return;

  const names = {
    harmony: 'HarmonyOS Sans',
    inter: 'Inter',
    jetbrains: 'JetBrains Mono'
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const font = button.dataset.previewFont;
      if (!Object.hasOwn(names, font)) return;
      sheet.dataset.font = font;
      for (const option of buttons) {
        const active = option === button;
        option.classList.toggle('is-active', active);
        option.setAttribute('aria-pressed', String(active));
      }
      status.textContent = `試排字體：${names[font]}`;
    });
  }

  size.addEventListener('input', () => {
    const pixels = Number(size.value);
    if (!Number.isFinite(pixels)) return;
    sheet.style.setProperty('--preview-size', `${pixels}px`);
    sizeValue.value = `${pixels} px`;
    status.textContent = `試排字級：${pixels} px`;
  });
})();
