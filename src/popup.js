async function currentOrigin() { const [tab] = await chrome.tabs.query({ active: true, currentWindow: true }); try { return new URL(tab.url).origin; } catch { return null; } }
async function render() {
  const settings = await getSettings(); const origin = await currentOrigin();
  const select = document.querySelector('#font-set');
  select.innerHTML = settings.fontSets.map(set => `<option value="${set.id}">${set.name}</option>`).join(''); select.value = settings.activeSetId;
  document.querySelector('#enabled').checked = settings.enabled;
  document.querySelector('#state').textContent = settings.enabled ? '正在套用至一般網站' : '目前已全域暫停';
  document.querySelector('#site-name').textContent = origin ? new URL(origin).hostname : '此頁面無法套用';
  const siteEnabled = document.querySelector('#site-enabled'); siteEnabled.disabled = !origin; siteEnabled.checked = !!origin && !settings.disabledOrigins.includes(origin);
  select.onchange = async () => saveSettings({ ...settings, activeSetId: select.value });
  document.querySelector('#enabled').onchange = async event => saveSettings({ ...settings, enabled: event.target.checked });
  siteEnabled.onchange = async event => { const disabledOrigins = settings.disabledOrigins.filter(item => item !== origin); if (!event.target.checked) disabledOrigins.push(origin); await saveSettings({ ...settings, disabledOrigins }); };
}
document.querySelector('#open-options').onclick = () => chrome.runtime.openOptionsPage(); render();
