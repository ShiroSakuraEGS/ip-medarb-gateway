# 本機檢查

在倉庫根目錄啟動靜態伺服（模擬目前 GitHub Pages 從分支發佈整個倉庫的路徑），再跑檢查腳本。腳本是 ES module，要能從倉庫根目錄解析 `playwright-core`（`NODE_PATH` 對 `import` 無效），並使用本機 Chrome。不要把 `node_modules` 提交到倉庫。

```bash
python3 -m http.server 8765
# 另一個終端，於倉庫根目錄
npm install --no-save --no-package-lock playwright-core
CHROME_PATH=/usr/bin/google-chrome node tests/local-check.mjs http://127.0.0.1:8765
```

只記錄實際執行的檢查。不要把示範資料寫成真實案件或官方數據。
