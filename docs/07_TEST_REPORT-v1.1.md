# 07 TEST REPORT｜v1.1 本機檢查紀錄

- Project ID：CI-2026-001
- 測試版本：分支 `cursor/v1.1-root-entry-collab-f18b`（基於 `main` `b901af8e`）
- 日期：2026-11-30（Asia/Hong_Kong）
- 測試環境：倉庫根目錄 `python3 -m http.server 8765`（模擬目前 Pages 從分支發佈整個倉庫）。瀏覽器為 Google Chrome 157.0.8103.50（headless，1280×800 與 360×740），經 `playwright-core` 1.65.1 驅動。
- 腳本：`tests/local-check.mjs`
- 本次沒有重跑 2026-11-21 的原 43 項 Playwright 套件，也沒有對外發布或改 Pages 設定。

> 只記錄實際執行過的檢查。未做的項目標示「未測試」。

## 1. 結果摘要

`tests/local-check.mjs` 36 項全部 PASS（0 失敗）。瀏覽器 Console 錯誤 0。腳本記錄到的站外請求為 0（`NET-01 seen=0`）。

另以 `http://127.0.0.1:8766/ip-medarb-gateway/` 模擬專案站子路徑，根網址帶 `#4` 會進入 `/site/#4`，`/gateway.html` 會進入通道示範。這 2 項不在上面的 36 項裡，結果見第 5 節。

## 2. 檢查清單

| 編號 | 步驟 | 預期 | 實際 | 結果 |
|---|---|---|---|---|
| HTTP-01 | GET `/` | 200 | 200 | PASS |
| HTTP-02 | 根頁內容 | 導向 `site/`，並有「概念原型／模擬資料」 | 符合 | PASS |
| HTTP-03 | 根頁不是 Jekyll README | 無 Jekyll SEO／markdown-body | 符合 | PASS |
| HTTP-04 | GET `/gateway.html` | 200（不是 404） | 200 | PASS |
| HTTP-05 | 根路徑 gateway 內容 | 導向 `site/gateway.html` | 符合 | PASS |
| HTTP-06 | `site/index.html` 投影片數 | 15（14 頁＋來源） | 15 | PASS |
| HTTP-07 | 簡報固定標示 | 有 `.proto-banner` 與指定用語 | 符合 | PASS |
| HTTP-08 | 封面品牌 | 維持 Creative Institute | 仍在 | PASS |
| HTTP-09 | 數據界線 | 1.2% 為類型佔比；3%／5.4%／8% 為假設；24 宗不得寫成現況 | 既有警示句仍在 | PASS |
| HTTP-10 | 通道頁標示 | 有「概念原型／模擬資料」 | 符合 | PASS |
| HTTP-11 | 示範編號 | 無「HKIAC 示範編號 arb-0000」；改為 DEMO-ARB-0000 | 符合 | PASS |
| HTTP-12 | 協作空間程式 | 有 `viewCollab` 與「安全協作空間」 | 符合 | PASS |
| NAV-01 | 瀏覽器開根網址 | 到達 `/site/`，可見橫幅 | 導向 `.../site/`，橫幅 1 | PASS |
| NAV-02 | 簡報頁數 | 15 | 15 | PASS |
| NAV-03 | 瀏覽器開 `/gateway.html` | 到達 `/site/gateway.html` | 符合 | PASS |
| NAV-04 | 通道橫幅可見 | 可見指定用語 | 符合 | PASS |
| GW-A-* | 模式 A：單方不可進、雙方同意、協作空間、無檔案／電郵欄、示範會議切換、成功和解 | 如左 | 全部符合 | PASS |
| GW-B | 模式 B 對方不同意 | 「繼續原程序」 | 符合 | PASS |
| GW-C-* | 模式 C 走完協作空間後失敗恢復仲裁 | 如左 | 全部符合 | PASS |
| RWD-01 | 360px 寬度 | 橫幅可見 | 符合 | PASS |
| PRINT-01 | 列印媒體下封面標示 | 文字為「概念原型／模擬資料」，顏色 `rgb(139, 41, 66)` | 符合；封面底色為白色 | PASS |
| PRINT-02 | 列印媒體下通道頁標示 | `.gw-body::before` 含指定用語 | 符合 | PASS |
| CONSOLE-01 | 無頁面／Console 錯誤 | 0 | 0 | PASS |
| NET-01 | 無站外資源請求（來源連結除外） | 0 筆非預期外連 | seen=0 | PASS |

模式 A 的申請頁欄位為唯讀示範值，案件編號是 `DEMO-CI-2026-001-017`。協作空間頁沒有 `<form>`、檔案欄或電郵欄；會議按鈕只切換本頁狀態。

## 3. 版面抽查

在 1280×800、800×700、360×740 量過橫幅與首段標題：橫幅沒有蓋住標題，文字沒有被裁切。390×844 的協作空間視窗截圖裡，固定橫幅在上方，七個步驟與示範文件室都看得到。

## 4. 未測試

- 未做完整螢幕閱讀器測試。
- 未把頁面另存成 PDF 做像素級比對。列印樣式只在瀏覽器的 print media 裡核對文字與顏色。
- 未在真實 GitHub Pages 上驗證（須等創辦人合併本 PR 之後，用繞過快取的方式檢查公開網址）。
- 未改、也未重跑自訂 `deploy-pages.yml`（不改 Pages 設定）。
- 本機沒有 Ruby，沒有跑 `jekyll build`。Jekyll 判斷見第 6 節，依據是目前公開站與 GitHub Pages 所用版本的設定。

## 5. 專案站子路徑

伺服目錄的上一層放了名為 `ip-medarb-gateway` 的連結，再用 `python3 -m http.server 8766`。

| 步驟 | 實際 | 結果 |
|---|---|---|
| 開啟 `/ip-medarb-gateway/#4` | 到達 `/ip-medarb-gateway/site/#4`，頁碼「4 / 14」，橫幅與 Creative Institute 都在，樣式有套上 | PASS |
| 開啟 `/ip-medarb-gateway/gateway.html` 並走到協作空間 | 到達 `/ip-medarb-gateway/site/gateway.html`，會議示意可切換，沒有表單或檔案／電郵欄 | PASS |
| 上述兩個頁面 | Console 錯誤 0，站外請求 0 | PASS |

## 6. 內建 Jekyll 是否吃掉頁面

合併前的公開站（Jekyll 3.10.0，頁首有 Jekyll SEO tag）已核對：

- `https://shirosakuraegs.github.io/ip-medarb-gateway/` 是 README 產生的說明頁。
- `https://shirosakuraegs.github.io/ip-medarb-gateway/gateway.html` 為 404。
- `https://shirosakuraegs.github.io/ip-medarb-gateway/site/` 的 HTML 與 `main`（`b901af8`）的 `site/index.html` 位元組數同為 25046，而且是原始簡報，不是佈景套版。
- `https://shirosakuraegs.github.io/ip-medarb-gateway/site/vendor/chart.umd.min.js` 為 200。
- `https://shirosakuraegs.github.io/ip-medarb-gateway/docs/PROJECT_CARD.html` 為 200（Markdown 有被編成 HTML）。

GitHub Pages 依賴版本（`pages.github.com/versions.json`）是 Jekyll 3.10.0、`jekyll-optional-front-matter` 0.3.2、`jekyll-default-layout` 0.1.5、`jekyll-readme-index` 0.3.0。前兩個只處理 Markdown。`jekyll-readme-index` 在同一目錄已有 `index.html` 時不會把 README 變成首頁。Jekyll 3.10 預設排除的是 `vendor/bundle/`、`vendor/cache/`、`vendor/gems/`、`vendor/ruby/`，不是 `site/vendor/`。

因此根目錄這兩個沒有 front matter 的 HTML 會被原樣發佈，`site/` 不會被吃掉。本 PR 不加 `.nojekyll`，避免 `/docs/*.html` 跟著消失。

## 7. 結論

- 本機根路徑入口、通道 404 修復、標示、中性示範編號、安全協作空間示意與列印標示，通過上述 36 項檢查。
- 專案站子路徑 `/ip-medarb-gateway/` 底下，相對導向也可以進入簡報與通道。
- 公開網址是否同樣生效，須在合併並待 Pages 發佈後再驗證。
