async function activeTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}
async function refreshPages(allTabs = false) {
  const tabs = allTabs ? await chrome.tabs.query({}) : [await activeTab()];
  await Promise.all(tabs.filter(Boolean).map(tab => chrome.tabs.sendMessage(tab.id, { type: 'typefold:refresh' }).catch(() => undefined)));
}
async function updateSettings(nextSettings, allTabs = false) {
  await saveSettings(nextSettings);
  await refreshPages(allTabs);
}
async function render() {
  const settings = await getSettings(); const tab = await activeTab(); let origin = null;
  try { origin = new URL(tab.url).origin; } catch { /* 受保護頁面沒有網址 */ }
  const select = document.querySelector('#font-set');
  select.innerHTML = settings.fontSets.map(set => `<option value="${set.id}">${set.name}</option>`).join(''); select.value = settings.activeSetId;
  const globalEnabled = document.querySelector('#enabled'); globalEnabled.checked = settings.enabled;
  document.querySelector('#state').textContent = settings.enabled ? '全域套用：已啟用' : '全域套用：已暫停';
  document.querySelector('#site-name').textContent = origin ? new URL(origin).hostname : '此頁面無法套用';
  const siteEnabled = document.querySelector('#site-enabled'); siteEnabled.disabled = !origin; siteEnabled.checked = !!origin && !settings.disabledOrigins.includes(origin);
  select.onchange = async () => updateSettings({ ...settings, activeSetId: select.value }, true);
  globalEnabled.onchange = async event => updateSettings({ ...settings, enabled: event.target.checked }, true);
  siteEnabled.onchange = async event => {
    const disabledOrigins = settings.disabledOrigins.filter(item => item !== origin); if (!event.target.checked) disabledOrigins.push(origin);
    await updateSettings({ ...settings, disabledOrigins }); await render();
  };
}
document.querySelector('#open-options').onclick = () => chrome.runtime.openOptionsPage(); render();
