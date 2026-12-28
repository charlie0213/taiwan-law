# 小六法隨身查

查小六法收錄的法規全文（每一項、每一款都有標示）、釋字第 1 號到第 813 號，以及憲判字 60 件。純靜態網站，直接打開 `index.html` 所在的網址就能用。

## 資料來源

- 法規：法務部「全國法規資料庫」開放資料（政府資料開放授權條款第 1 版），經 [mojLawSplitJSON](https://github.com/kong0107/mojLawSplitJSON) 取得，資料日期民國 115 年 12 月 11 日
- 釋字：司法院大法官解釋，經 [jyi](https://github.com/kong0107/jyi) 取得
- 憲判字：憲法法庭判決，經 [cons.judicial](https://github.com/kong0107/cons.judicial) 取得
- 相關法令清單：經 [mcp-taiwan-legal-db](https://github.com/lawchat-oss/mcp-taiwan-legal-db) 取得
- 公約中文本：經 [open-treaties](https://github.com/lawchat-oss/open-treaties) 取得

項、款的標示、重點顏色的由來和沒有收錄的法規，見網站的「說明」頁。正式內容以[全國法規資料庫](https://law.moj.gov.tw/)和[憲法法庭](https://cons.judicial.gov.tw/)公布的為準。

## 離線與更新

`sw.js` 會把整個網站存進裝置。改過 `index.html`、`app.js`、`style.css` 或 `data/` 之後，要先執行 `python3 tools/build_sw.py` 再提交，否則已經存過離線資料的裝置會一直看到舊版。
