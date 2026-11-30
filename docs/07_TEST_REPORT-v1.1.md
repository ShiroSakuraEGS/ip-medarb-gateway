# 07 TEST REPORT｜v1.1 本機檢查紀錄

- Project ID：CI-2026-001
- 測試版本：分支 `cursor/v1.1-root-entry-collab`（基於 `main` `b901af8e`）
- 日期：2026-11-30（Asia/Hong_Kong）
- 測試環境：本機 `python3 -m http.server 8765`，目錄為倉庫根目錄（模擬目前 Pages 從分支發佈整個倉庫）。瀏覽器為 Google Chrome（headless，1280×800 與 360×740），經 `playwright-core` 驅動。
- 腳本：`tests/local-check.mjs`
- 本次沒有重跑 2026-11-21 的原 43 項 Playwright 套件，也沒有對外發布或改 Pages 設定。

> 只記錄實際執行過的檢查。未做的項目標示「未測試」。

## 1. 結果摘要

自動化 34 項全部 PASS（0 失敗）。瀏覽器 Console 錯誤 0；沒有對站外腳本、字型或圖片的請求。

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
| CONSOLE-01 | 無頁面／Console 錯誤 | 0 | 0 | PASS |
| NET-01 | 無站外資源請求（來源連結除外） | 0 筆非預期外連 | seen=0 | PASS |

## 3. 未測試

- 未做完整螢幕閱讀器測試。
- 未產出實際 PDF 做像素級比對（列印樣式已為每頁加上「概念原型／模擬資料」文字，但未另存 PDF 抽查）。
- 未在真實 GitHub Pages 上驗證（須等創辦人合併本 PR 之後，用繞過快取的方式檢查公開網址）。
- 未改、也未重跑自訂 `deploy-pages.yml`（不改 Pages 設定）。

## 4. 結論

- 本機根路徑入口、通道 404 修復、標示、中性示範編號與安全協作空間示意，均通過上述 34 項檢查。
- 公開網址是否同樣生效，須在合併並待 Pages 發佈後再驗證。
