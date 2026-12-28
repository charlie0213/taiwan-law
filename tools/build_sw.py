"""改過網站任何檔案或 data/ 之後執行：python3 tools/build_sw.py
更新 index.html 裡的 ?v= 版本，並重新產生 sw.js 的離線檔案清單。"""
import hashlib, json, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
index = root / 'index.html'
html = index.read_text(encoding='utf-8')
for name in ('app.js', 'style.css'):
    v = hashlib.md5((root / name).read_bytes()).hexdigest()[:8]
    html = re.sub(re.escape(name) + r'\?v=\w+', f'{name}?v={v}', html)
index.write_text(html, encoding='utf-8')

files = ['index.html', 'app.js', 'style.css', 'icon.svg', 'manifest.webmanifest']
files += sorted(f'data/{p.name}' for p in (root / 'data').glob('*.json'))
table = {f: hashlib.sha256((root / f).read_bytes()).hexdigest()[:16] for f in files}
template = (root / 'tools/sw.template.js').read_text(encoding='utf-8')
(root / 'sw.js').write_text(template.replace('/*FILES*/{}', json.dumps(table, separators=(',', ':'))), encoding='utf-8')
print(f'sw.js：{len(files)} 個檔案')
