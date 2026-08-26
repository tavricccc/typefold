(() => {
  const STYLE_ID = 'font-sets-style';
  const iconSelector = [
    'svg', 'svg *', 'canvas', 'canvas *', 'i', 'i *', '[role="img"]', '[role="img"] *', '[aria-hidden="true"]', '[aria-hidden="true"] *',
    '[class*="icon" i]', '[class*="icon" i] *', '[class*="glyph" i]', '[class*="glyph" i] *', '[class*="material" i]', '[class*="material" i] *', '[class*="fa-" i]', '[class*="fa-" i] *',
    '[class*="fontawesome" i]', '[class*="fontawesome" i] *', '[class*="bootstrap-icons" i]', '[class*="bootstrap-icons" i] *', '[class*="lucide" i]', '[class*="lucide" i] *',
    '[data-icon]', '[data-icon] *', '[data-testid*="icon" i]', '[data-testid*="icon" i] *'
  ].join(', ');

  async function dataUrl(font) {
    const blob = await fontDb.get(font.id);
    if (!blob) return null;
    return new Promise(resolve => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.readAsDataURL(blob); });
  }
  async function buildCss(settings, set) {
    const fonts = [...new Set([...set.body, ...set.mono])].map(id => fontById(id, settings)).filter(Boolean);
    const declarations = [];
    for (const font of fonts) {
      if (font.source === 'system') continue;
      if (font.files) for (const entry of font.files) declarations.push(`@font-face{font-family:'${escapeCss(font.family)}';src:url('${chrome.runtime.getURL(entry.file)}') format('${font.format}');font-style:normal;font-weight:${entry.weight};font-display:swap;}`);
      else {
        const url = font.source === 'imported' ? await dataUrl(font) : chrome.runtime.getURL(font.file);
        if (url) declarations.push(`@font-face{font-family:'${escapeCss(font.family)}';src:url('${url}') format('${font.format}');font-style:${font.style || 'normal'};font-weight:${font.weight || '400'};font-display:swap;}`);
      }
    }
    const family = ids => ids.map(id => fontFamily(fontById(id, settings))).filter(Boolean).map(name => `'${escapeCss(name)}'`).join(', ');
    const body = `${family(set.body)}, system-ui, sans-serif`;
    const mono = `${family(set.mono)}, ui-monospace, monospace`;
    return `${declarations.join('')}\n:root{--font-sets-body:${body};--font-sets-mono:${mono}}\nbody,body :where(*):not(${iconSelector}){font-family:var(--font-sets-body)!important}\nbody :where(code,pre,kbd,samp,[class*="mono" i],[class*="code" i]):not(${iconSelector}){font-family:var(--font-sets-mono)!important}`;
  }
  async function apply() {
    const settings = await getSettings();
    const old = document.getElementById(STYLE_ID);
    if (old) old.remove();
    if (!settings.enabled || settings.disabledOrigins.includes(location.origin)) return;
    const set = settings.fontSets.find(item => item.id === settings.activeSetId);
    if (!set) return;
    const style = document.createElement('style'); style.id = STYLE_ID; style.textContent = await buildCss(settings, set);
    (document.head || document.documentElement).append(style);
  }
  apply();
  chrome.storage.onChanged.addListener(() => apply());
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message?.type !== 'typefold:refresh') return;
    apply().then(() => sendResponse({ ok: true })).catch(error => sendResponse({ ok: false, error: String(error) }));
    return true;
  });
})();
