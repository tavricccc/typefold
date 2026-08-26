# Typefold

一個完全離線的 Manifest V3 Chrome 擴展：用可設定的正文與程式碼字體設定檔覆蓋一般網站，同時避開 SVG、圖示字型、私有區圖示字元與常見 icon class。

## 安裝

1. 取得本專案的完整資料夾（或 `dist/font-sets-extension.zip`）。
2. 在 Chrome 開啟 `chrome://extensions`，打開「開發人員模式」。
3. 點擊「載入未封裝項目」，選擇解壓後含有 `manifest.json` 的資料夾。

## 新增內置字體

將檔案放入 `fonts/`，然後在 `src/shared.js` 的 `FONT_CATALOG` 登記字體 family、格式與字重。重新載入擴展即可使用。設定頁也可直接匯入 WOFF2、WOFF、TTF、OTF 字體。

## 授權

完整第三方字體授權與 MiSans 取得方式，見 `licenses/README.md`。
