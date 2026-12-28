改過 `index.html`、`app.js`、`style.css`、`icon.svg`、`manifest.webmanifest`、`data/` 或 `tools/sw.template.js` 之後，提交前一定要執行 `python3 tools/build_sw.py`，否則已存離線資料的裝置會一直看到舊版。`sw.js` 是產生的檔案，不要直接改。
