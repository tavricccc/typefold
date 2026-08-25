importScripts('shared.js');

chrome.runtime.onInstalled.addListener(async () => {
  const current = await chrome.storage.sync.get();
  if (!Object.keys(current).length) await chrome.storage.sync.set(DEFAULT_SETTINGS);
});
