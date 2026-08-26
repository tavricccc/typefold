const FONT_CATALOG = [
  { id: 'inter', name: 'Inter', family: 'FontSets Inter', source: 'bundled', file: 'fonts/inter-variable.ttf', format: 'truetype', weight: '100 900' },
  { id: 'harmony-tc', name: 'HarmonyOS Sans TC', family: 'FontSets Harmony TC', source: 'bundled', files: [{ file: 'fonts/harmony-tc-400.woff2', weight: 400 }, { file: 'fonts/harmony-tc-500.woff2', weight: 500 }, { file: 'fonts/harmony-tc-700.woff2', weight: 700 }], format: 'woff2' },
  { id: 'harmony-sc', name: 'HarmonyOS Sans SC', family: 'FontSets Harmony SC', source: 'bundled', files: [{ file: 'fonts/harmony-sc-400.woff2', weight: 400 }, { file: 'fonts/harmony-sc-500.woff2', weight: 500 }, { file: 'fonts/harmony-sc-700.woff2', weight: 700 }], format: 'woff2' },
  { id: 'jetbrains-mono', name: 'JetBrains Mono', family: 'FontSets JetBrains Mono', source: 'bundled', file: 'fonts/jetbrains-mono-variable.ttf', format: 'truetype', weight: '100 800' },
  { id: 'misans', name: 'MiSans VF', family: 'FontSets MiSans', source: 'bundled', file: 'fonts/misans-vf.ttf', format: 'truetype', weight: '100 900' }
];

const DEFAULT_SETTINGS = {
  enabled: true,
  activeSetId: 'harmony-default',
  profileDefaultsVersion: 2,
  disabledOrigins: [],
  fontSets: [{
    id: 'harmony-default', name: 'HarmonyOS 網頁',
    body: ['harmony-tc', 'harmony-sc'], mono: ['jetbrains-mono']
  }, {
    id: 'misans-default', name: 'MiSans 網頁',
    body: ['misans'], mono: ['jetbrains-mono']
  }],
  importedFonts: []
};

async function getSettings() {
  const stored = await chrome.storage.sync.get(DEFAULT_SETTINGS);
  const settings = { ...DEFAULT_SETTINGS, ...stored };
  if ((stored.profileDefaultsVersion || 1) < 2) {
    settings.fontSets = settings.fontSets.map(profile => {
      if (profile.id === 'harmony-default' && profile.body.join(',') === 'inter,harmony-tc,harmony-sc') return { ...profile, body: ['harmony-tc', 'harmony-sc'] };
      if (profile.id === 'misans-default' && profile.body.join(',') === 'inter,misans') return { ...profile, body: ['misans'] };
      return profile;
    });
    settings.profileDefaultsVersion = 2;
    await chrome.storage.sync.set({ fontSets: settings.fontSets, profileDefaultsVersion: 2 });
  }
  return settings;
}
async function saveSettings(settings) { await chrome.storage.sync.set(settings); }
function fontById(id, settings) { return [...FONT_CATALOG, ...(settings.importedFonts || [])].find(font => font.id === id); }
function escapeCss(value) { return String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'"); }
function fontFamily(font) { return font && (font.family || font.name); }
function makeId(prefix = 'font') { return `${prefix}-${crypto.randomUUID()}`; }

const fontDb = {
  async open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('font-sets-library', 1);
      request.onupgradeneeded = () => request.result.createObjectStore('files');
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },
  async put(id, blob) { const db = await this.open(); return new Promise((resolve, reject) => { const tx = db.transaction('files', 'readwrite'); tx.objectStore('files').put(blob, id); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); }); },
  async get(id) { const db = await this.open(); return new Promise((resolve, reject) => { const request = db.transaction('files').objectStore('files').get(id); request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); }); },
  async remove(id) { const db = await this.open(); return new Promise((resolve, reject) => { const tx = db.transaction('files', 'readwrite'); tx.objectStore('files').delete(id); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); }); }
};
