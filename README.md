# 智財仲調結合——一鍵轉換數位通道

專案 ID：CI-2026-001。把 14 頁論述做成可離線演示的靜態網頁簡報，並附上「一鍵仲調轉換」互動示範（沒有真實後端）。

網站放在 `site/`（對應交付包裡的 `prototype/`）。產品文件放在 `docs/`。倉庫根目錄的 `index.html` 與 `gateway.html` 會導向 `site/`，讓目前 GitHub Pages（從分支以 Jekyll 發佈整個倉庫）的根網址能進入簡報，且 `/gateway.html` 不再是 404。本倉庫不改 Pages 或倉庫設定。

## 這是什麼

- `index.html`、`gateway.html`（倉庫根目錄）：導向 `site/` 與 `site/gateway.html`。
- `site/index.html`：14 頁繁體中文簡報，最後另有資料來源附錄。
- `site/gateway.html`：一鍵轉換數位通道的互動示範（含安全協作空間介面示意）。
- 圖表使用已內嵌的 Chart.js（`site/vendor/chart.umd.min.js`），不連外站 CDN，可離線開啟。
- 介面全程標示「概念原型／模擬資料」。**通道裡的姓名、公司、案件編號、檔案與專家全部是虛構示範資料。** 不會收集或送出資料，也不是真實申請入口，亦非法院、大會或任何官方機構的系統。
- 簡報裡 2026–2030 的增長路徑，以及 3%／5.4%／8% 的 IP 情境，都標成 **非官方推算**（頁面上的徽章是「推算情境（非官方）」）。這些不是 HKIAC 的官方預測。已公布數據與推算分開標示；入庫時沒有改動簡報上的數字。

## 本機開啟

在倉庫根目錄執行：

```bash
python3 -m http.server 8080
```

然後開啟（模擬目前公開站的路徑）：

- 根入口（會導向簡報）：http://127.0.0.1:8080/
- 根路徑通道入口（會導向示範）：http://127.0.0.1:8080/gateway.html
- 簡報直接路徑：http://127.0.0.1:8080/site/
- 通道示範直接路徑：http://127.0.0.1:8080/site/gateway.html

也可以直接用瀏覽器開啟 `site/index.html`（`file://`）。樣式、腳本與圖表都是本地檔。

若要模擬 GitHub Pages 專案站的子路徑 `/ip-medarb-gateway/`，把本倉庫根目錄掛在該路徑下再伺服。根目錄導向頁與 `site/` 內的相對路徑在這個子路徑下可以解析。

簡報操作：鍵盤 ← →、空白鍵、Home／End；底部按鈕；觸控滑動。瀏覽器可列印或另存 PDF。

## 部署到 GitHub Pages

公開網址：https://shirosakuraegs.github.io/ip-medarb-gateway/

現況是從分支以 GitHub Pages／Jekyll 3.10 發佈整個倉庫（不是把 `site/` 當作站台根目錄）。根目錄的 `index.html` 與 `gateway.html` 沒有 YAML front matter，Jekyll 會當靜態檔原樣複製；目錄裡已經有 `index.html` 時，不會再把 README 編成首頁。合併後根網址應進入簡報，`/gateway.html` 應進入通道示範。`/site/` 與 `/site/gateway.html` 仍然可用。

沒有加 `.nojekyll`。現有 Jekyll 建置已原樣發佈 `site/`（包含 `site/vendor/chart.umd.min.js`），也會把 `docs/` 的 Markdown 編成 HTML。這份靜態簡報不需要關掉 Jekyll；加上 `.nojekyll` 會讓 `/docs/*.html` 消失。

倉庫內仍保留 `.github/workflows/deploy-pages.yml`（設計為只上傳 `site/`）。若日後要把 Pages Source 改為 GitHub Actions，須由創辦人自行變更設定；**本文件對應的變更不會改 Pages 或倉庫設定，也不會自行合併。**

## 文件

| 檔案 | 內容 |
|---|---|
| `docs/01_PRD.md` | 產品需求 |
| `docs/02_SPEC.md` | 技術規格 |
| `docs/03_UX_FLOW.md` | 操作流程 |
| `docs/04_ARCHITECTURE.md` | 架構說明（原文以 `prototype/` 為推送單位；本倉庫對應目錄是 `site/`） |
| `docs/05_TASKS.md` | 任務與里程碑 |
| `docs/06_TEST_REPORT.md` | 交付前本機測試報告（43 項通過） |
| `docs/07_TEST_REPORT-v1.1.md` | v1.1 根入口、標示與協作空間的本機檢查 |
| `docs/FACTCHECK.md` | 數據核對 |
| `docs/PROJECT_CARD.md` | 專案卡 |
| `tests/local-check.mjs` | v1.1 本機檢查腳本 |
| `docs/test-results.json` | 自動化結果 |
| `docs/screenshots/` | 代表性截圖：封面、第 4 頁已公布數據、第 5 頁非官方推算、通道成功路徑、手機封面 |

`docs/screenshots/` 只保留上面五張，方便審閱。測試報告提到的其餘截圖是當時本機測試的產出，沒有全部放進倉庫。

## 資料界線

- 已公布數據（HKIAC、WIPO、立法會、政府新聞稿）維持簡報原文的數字與出處。
- 推算一律視為 **非官方推算**，不要說成官方預測，也不要說成香港每年實際的國際 IP 仲裁宗數。
- 通道示範資料全部虛構。
