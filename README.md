# Typefold

Typefold 是一款完全離線運行的 Chrome 擴充功能（Manifest V3），專為重視網頁閱讀與字型排版體驗的使用者設計。它能讓你自訂正文與程式碼字體設定檔，並覆蓋全域或指定網站，同時具備智慧排除機制，完整保留網頁 SVG、圖示字型（Icon Fonts）、私有區字元與各類圖標 Class，絕不破壞原站 UI。

---

## ✨ 主要特色

- 🎨 **自訂字體設定檔（Font Profiles）**：正文（Body）與程式碼（Monospace）各自獨立設定 fallback 順序，可建立多組設定檔並快速切換。
- 🛡️ **智慧保護圖示與符號**：自動排除 `svg`、`canvas`、`i`、`[role="img"]` 以及常見圖示庫（FontAwesome、Material Icons、Bootstrap Icons、Lucide 等），確保圖示不破圖、不變方塊。
- 📦 **內建高品質離線字體**：
  - **HarmonyOS Sans TC**（繁體中文：400 Regular、500 Medium、700 Bold）
  - **HarmonyOS Sans SC**（簡體中文：400 Regular、500 Medium、700 Bold）
  - **Inter Variable**（高品質西文無襯線可變字型：100–900）
  - **JetBrains Mono Variable**（程式碼等寬可變字型：100–800）
  - 支援 **MiSans VF**（可變字型，因授權限制需手動放入）
- 💻 **本機系統字體直接引用**：一鍵讀取系統已安裝字型（如蘋方、微軟正黑、思源黑體等），即選即用且不增加擴充體積。
- 📥 **自訂字體匯入**：支援由本機匯入 WOFF2、WOFF、TTF、OTF 字體檔（單檔上限 25 MB），透過 IndexedDB 離線安全保存。
- 🌐 **網站例外與黑名單管理**：可在彈出選單（Popup）快速切換當前網站是否套用，亦可在設定頁管理暫停清單。
- ⚡ **即時動態生效**：在 Popup 切換設定或於選項頁調整後，開啟中的所有分頁皆能即時響應並更新字體，無需手動重新整理網頁。
- 🔒 **100% 離線與隱私保障**：不發送任何外部網路請求、無遙測追蹤、不收集使用者任何瀏覽數據。

---

## 🚀 安裝方式

### 方法一：載入未封裝項目（開發者模式）

1. Clone 或下載本專案原始碼到本機。
2. 打開 Chrome 瀏覽器，前往 `chrome://extensions`。
3. 開啟右上角的**「開發人員模式」**。
4. 點擊**「載入未封裝項目」**，選擇包含 `manifest.json` 的專案資料夾。

### 方法二：使用打包 Zip 檔案

1. 執行打包命令或取得 `dist/typefold.zip`（或 `dist/typefold-v0.1.7.zip`）。
2. 解壓縮該 zip 檔案至任意資料夾。
3. 在 `chrome://extensions` 點擊「載入未封裝項目」並選取解壓後的資料夾。

---

## 🛠️ 打包與建置 (Build)

本專案提供零依賴的打包腳本，可自動驗證並將擴充套件打包為發行用 Zip 檔案：

```bash
# 使用 npm 指令
npm run build

# 或直接使用 Node 執行
node scripts/build.js
```

打包完成後會於 `dist/` 目錄產生：
- `dist/typefold-v<version>.zip`（包含版本號）
- `dist/typefold.zip`（最新版捷徑）

---

## ⚙️ 字體配置與管理

### 啟用 MiSans
由於小米官方授權規範限制再散佈字體二進位檔案，本專案 Git 倉庫未直接收錄 `misans-vf.ttf`。
若欲啟用內建的 MiSans 設定檔：
1. 前往 [小米 HyperOS 字體官網](https://hyperos.mi.com/font/en/download/) 下載 MiSans。
2. 將字型檔案重新命名為 `misans-vf.ttf`，放置於專案的 `fonts/` 目錄中。
3. 重新載入擴充套件即可使用。

### 新增內置字體至專案
1. 將字體檔案放入 `fonts/` 資料夾。
2. 在 `src/shared.js` 的 `FONT_CATALOG` 陣列中登記字體名稱、檔案路徑、格式與字重。
3. 重新載入擴充套件即可於設定頁選取。

### 透過設定頁面直接匯入
- 開啟 Typefold「選項」頁面 -> 切換至「字體庫」分頁。
- 在「匯入字體」區塊選取本機字型檔（支援 `.woff2`、`.woff`、`.ttf`、`.otf`），填寫顯示名稱與字重後點擊匯入即可。

---

## 📂 專案結構

```
typefold/
├── assets/             # 圖標資源 (16x16, 32x32, 48x48, 128x128)
├── fonts/              # 內建離線字體檔案 (HarmonyOS, Inter, JetBrains Mono)
├── licenses/           # 第三方字體開源授權文件
├── scripts/
│   └── build.js        # 零依賴擴充打包腳本
├── src/
│   ├── background.js   # Service Worker (初始化預設設定)
│   ├── content.js      # 樣式動態注入與即時訊息監聽
│   ├── options.js      # 設定頁面邏輯 (設定檔、字體庫、例外網站管理)
│   ├── popup.js        # 彈出視窗介面控制
│   ├── shared.js       # 共用字體清單、預設值與 IndexedDB 工具
│   └── ui.css          # 設定與彈出選單介面樣式
├── manifest.json       # Chrome Extension Manifest V3 設定
├── options.html        # 設定頁面 HTML
├── popup.html          # 工具列彈出視窗 HTML
├── package.json        # 專案資訊與建置腳本
└── LICENSE             # MIT 授權條款
```

---

## 📄 授權條款 (Licenses)

- **Typefold** 程式碼本體採用 [MIT License](LICENSE) 授權。
- 第三方字型各自依其原始授權提供：
  - **HarmonyOS Sans**：遵循 HarmonyOS Sans Fonts License Agreement（見 `licenses/HarmonyOS-Sans-LICENSE.txt`）。
  - **Inter**：SIL Open Font License 1.1。
  - **JetBrains Mono**：SIL Open Font License 1.1。
  - **MiSans**：由小米公司提供免費商用授權，字型二進位檔案依其官方授權規範不隨本專案散佈。
- 詳細第三方授權說明請參閱 [licenses/README.md](licenses/README.md)。
