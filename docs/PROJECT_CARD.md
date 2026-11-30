# 專案卡｜PROJECT CARD

> 專案：智財仲調結合——一鍵轉換數位通道（CI-2026-001）
> 更新時間：2026-11-30（Asia/Hong_Kong）　維護：依 SPEC v0.1 改進分支更新

| 欄位 | 內容 |
|---|---|
| Project ID | CI-2026-001 |
| Project Name | 智財仲調結合——一鍵轉換數位通道（One-Click IP Med-Arb Digital Gateway） |
| Project Objective（一句話目標） | 把創辦人的 14 頁論述做成可演示的靜態網頁簡報，並附上「一鍵仲調轉換」的互動式模擬原型（無真實後端），供審閱與討論。 |
| SPEC Version | v0.1（創辦人於 2026-11-30 在對話中親自批准；決定託管路徑 B：以 PR 修根入口、繼續用 GitHub Pages 且不改 Pages 設定；本輪補安全協作空間示意；品牌維持「Creative Institute」、不改） |
| GitHub Repository | https://github.com/ShiroSakuraEGS/ip-medarb-gateway （公開；預設分支 `main`；建立於 2026-11-21；PR #1 已合併，提交 `b901af8e`） |
| Development Status | REVIEW（v1.1 改進在分支 `cursor/v1.1-root-entry-collab-f18b` 開 PR，待創辦人合併；不自行合併、不改 Pages 設定） |
| Current Milestone | 根入口、全程標示、協作空間示意與專案卡更新；合併後須驗證公開網址 |
| Known Issues | 在本 PR 合併並由 Pages 發佈之前，公開根網址 https://shirosakuraegs.github.io/ip-medarb-gateway/ 仍是 Jekyll 產生的 README 說明頁，真正簡報在 `/site/`，根路徑 `/gateway.html` 為 404。見 `docs/07_TEST_REPORT-v1.1.md`。 |
| Deployment Status | 已部署 GitHub Pages（2026-11-21 起公開；目前為從分支發佈整個倉庫）。本 PR 不改 Pages 設定。 |
| Public URL | 根網址（本 PR 合併並發佈後，應導向簡報）：https://shirosakuraegs.github.io/ip-medarb-gateway/ ；簡報直接路徑：https://shirosakuraegs.github.io/ip-medarb-gateway/site/ ；通道直接路徑：https://shirosakuraegs.github.io/ip-medarb-gateway/site/gateway.html ；根路徑通道入口（合併並發佈後）：https://shirosakuraegs.github.io/ip-medarb-gateway/gateway.html |
| 創辦人批准紀錄 | SPEC v0.1：☑ 2026-11-30 書面批准（路徑 B、補協作空間、品牌維持現有寫法）　合併本 PR／發佈：☐ 待創辦人合併後驗證公開網址 |
| 負責人 | 技術實作依批准的 SPEC 進行／創辦人（合併與設定） |
| 建立日期 | 2026-11-21（Asia/Hong_Kong） |

## 狀態定義
IDEA / SPEC / APPROVAL / DEVELOPMENT / TESTING / REVIEW / DEPLOYED / BLOCKED

## 更新紀錄
| 日期 | 狀態變更 | 說明 |
|---|---|---|
| 2026-11-21 | SPEC | 完成事實核對與規格書 |
| 2026-11-21 | DEVELOPMENT → TESTING | 創辦人指示「根據簡報嘗試直接開發成 prototype」；完成本機原型與測試 |
| 2026-11-21 | DEPLOYED（部分） | 倉庫已建立並公開；PR #1 合併後 GitHub Pages 上線。惟自訂 Actions workflow 於 Setup Pages 失敗，內建分支發佈成功，根網址為 README、簡報在 `/site/`。當時專案卡未更新，曾誤寫「尚未建立／未部署」。 |
| 2026-11-30 | APPROVAL → REVIEW | 創辦人批准 SPEC v0.1（路徑 B）。本分支以無 front matter 的靜態 `index.html`、`gateway.html` 修根入口（沿用內建 Jekyll，不加 `.nojekyll`），並加上全程「概念原型／模擬資料」標示、中性示範編號、安全協作空間示意，更正本專案卡。待合併後驗證根網址。 |
