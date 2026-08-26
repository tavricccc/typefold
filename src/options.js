let settings;
const $ = (selector, root = document) => root.querySelector(selector);
const previewFontsLoaded = new Set();
async function loadPreviewFont(font) {
  if (font.source === 'system' || previewFontsLoaded.has(font.id)) return;
  try {
    const source = font.files
      ? `url('${chrome.runtime.getURL(font.files.find(item => item.weight === 400 || item.weight === 500 || item.weight === 700).file)}') format('${font.format}')`
      : font.source === 'imported'
        ? `url('${URL.createObjectURL(await fontDb.get(font.id))}') format('${font.format}')`
        : `url('${chrome.runtime.getURL(font.file)}') format('${font.format}')`;
    const face = new FontFace(font.family, source, { weight: font.files ? '400' : (font.weight || '400'), style: font.style || 'normal' });
    await face.load(); document.fonts.add(face); previewFontsLoaded.add(font.id);
  } catch (error) { console.warn(`無法載入 ${font.name} 的預覽字體`, error); }
}
function listNames(ids) { return ids.map(id => fontById(id, settings)?.name || id).join(', '); }
function idsFromNames(value) {
  const catalog = [...FONT_CATALOG, ...settings.importedFonts];
  return value.split(',').map(item => item.trim()).filter(Boolean).map(name => catalog.find(font => font.name.toLowerCase() === name.toLowerCase() || font.id === name)?.id).filter(Boolean);
}
async function persist() {
  await saveSettings(settings);
  const tabs = await chrome.tabs.query({});
  await Promise.all(tabs.map(tab => chrome.tabs.sendMessage(tab.id, { type: 'typefold:refresh' }).catch(() => undefined)));
  await render();
}
function renderSets() {
  $('#font-names').innerHTML = [...FONT_CATALOG, ...settings.importedFonts].map(font => `<option value="${font.name}"></option>`).join('');
  const list = $('#set-list'); list.innerHTML = '';
  for (const set of settings.fontSets) {
    const node = $('#set-template').content.firstElementChild.cloneNode(true);
    $('.set-name', node).value = set.name; $('.body-fonts', node).value = listNames(set.body); $('.mono-fonts', node).value = listNames(set.mono);
    $('.save-set', node).onclick = async () => { const body = idsFromNames($('.body-fonts', node).value); const mono = idsFromNames($('.mono-fonts', node).value); if (!body.length || !mono.length) return alert('請至少選擇一個正文與一個程式碼字體。請使用字體庫中的完整名稱。'); set.name = $('.set-name', node).value.trim() || '未命名設定檔'; set.body = body; set.mono = mono; await persist(); };
    $('.delete-set', node).onclick = async () => { if (settings.fontSets.length === 1) return alert('至少需保留一個設定檔。'); if (!confirm(`刪除「${set.name}」？`)) return; settings.fontSets = settings.fontSets.filter(item => item.id !== set.id); if (settings.activeSetId === set.id) settings.activeSetId = settings.fontSets[0].id; await persist(); };
    list.append(node);
  }
}
function fontCard(font, removable = false) {
  const article = document.createElement('article'); article.className = 'card';
  article.innerHTML = `<div class="card-title"><div><strong>${font.name}</strong><p class="muted">${font.source === 'bundled' ? '內置・離線可用' : font.source === 'system' ? '系統字體・此電腦可用' : '個人匯入・離線可用'}</p></div>${removable ? '<button class="danger">移除</button>' : ''}</div><p style="font-family:'${font.family || font.name}',sans-serif;font-size:18px">繁體中文・簡體中文・The quick brown fox</p>`;
  if (removable) article.querySelector('button').onclick = async () => { if (!confirm(`移除「${font.name}」？`)) return; settings.importedFonts = settings.importedFonts.filter(item => item.id !== font.id); settings.fontSets.forEach(set => { set.body = set.body.filter(id => id !== font.id); set.mono = set.mono.filter(id => id !== font.id); }); await fontDb.remove(font.id); await persist(); };
  return article;
}
async function renderFonts(systemFonts = []) {
  const list = $('#font-list'); list.innerHTML = '';
  FONT_CATALOG.forEach(font => list.append(fontCard(font)));
  settings.importedFonts.forEach(font => list.append(fontCard(font, true)));
  systemFonts.forEach(font => {
    const card = fontCard({ ...font, source: 'system' });
    const button = document.createElement('button'); button.className = 'secondary'; button.textContent = '加入字體庫';
    button.onclick = async () => { settings.importedFonts.push({ ...font, source: 'system' }); await persist(); };
    card.append(button); list.append(card);
  });
  await Promise.all([...FONT_CATALOG, ...settings.importedFonts].map(loadPreviewFont));
}
function renderSites() { const list = $('#site-list'); list.innerHTML = ''; if (!settings.disabledOrigins.length) { list.innerHTML = '<p class="muted">尚無暫停的網站。</p>'; return; } settings.disabledOrigins.forEach(origin => { const card = document.createElement('article'); card.className = 'card card-title'; card.innerHTML = `<strong>${origin}</strong><button class="secondary">恢復套用</button>`; card.querySelector('button').onclick = async () => { settings.disabledOrigins = settings.disabledOrigins.filter(item => item !== origin); await persist(); }; list.append(card); }); }
async function render() { renderSets(); await renderFonts(); renderSites(); }
async function importFont(event) {
  event.preventDefault(); const file = $('#font-file').files[0]; if (!file) return; if (file.size > 25 * 1024 * 1024) return alert('單一字體檔不可超過 25 MB。');
  const extension = file.name.split('.').pop().toLowerCase(); const formats = { woff2: 'woff2', woff: 'woff', ttf: 'truetype', otf: 'opentype' }; if (!formats[extension]) return alert('不支援的字體格式。');
  const id = makeId('imported'); const name = $('#font-name').value.trim(); const font = { id, name, family: `FontSets Imported ${id}`, source: 'imported', format: formats[extension], weight: $('#font-weight').value.trim() || '400', style: 'normal' };
  await fontDb.put(id, file); settings.importedFonts.push(font); await persist(); event.target.reset();
}
document.querySelectorAll('.tab').forEach(button => button.onclick = () => { document.querySelectorAll('.tab,.panel').forEach(node => node.classList.remove('active')); button.classList.add('active'); document.querySelector(`#${button.dataset.tab}`).classList.add('active'); });
$('#new-set').onclick = async () => { const id = makeId('profile'); settings.fontSets.push({ id, name: '新設定檔', body: ['harmony-tc', 'harmony-sc'], mono: ['jetbrains-mono'] }); await persist(); };
$('#import-form').onsubmit = importFont;
$('#load-system').onclick = async () => { try { const fonts = await chrome.fontSettings.getFontList(); const known = new Set([...FONT_CATALOG, ...settings.importedFonts].map(font => font.name)); const unique = fonts.filter(font => !known.has(font.displayName)).map(font => ({ id: `system:${font.fontId}`, name: font.displayName, family: font.fontId })); renderFonts(unique); } catch { alert('Chrome 無法讀取系統字體清單。'); } };
(async () => { settings = await getSettings(); await render(); })();
