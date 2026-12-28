/* 由 tools/build_sw.py 產生，請改 tools/sw.template.js，不要直接改 sw.js */
'use strict';
const FILES={"index.html":"76ec03e3c6c92791","app.js":"6b4b5027d2c98101","style.css":"8fa171bda7c42323","icon.svg":"bec3e20b34e5a078","manifest.webmanifest":"5eaed87c51e22471","data/d00.json":"f516c51d3edd8fc1","data/d01.json":"1a820b5b716b7aa3","data/d02.json":"316a90b1826dc8c6","data/d03.json":"57e54dfb72455bcc","data/d04.json":"b0f0c84877dd92ad","data/d05.json":"92d026408427a49c","data/d06.json":"68b32e4982a8b887","data/d07.json":"f7b9988d05f6d455","data/d08.json":"9fba5377c0942981","data/d09.json":"694b960a7ade6d79","data/d10.json":"ea4d2f5d8061c00c","data/d11.json":"eed17071c43e317c","data/d12.json":"f831c51f261724a7","data/d13.json":"705f64a75f0b21da","data/d14.json":"7d8812796c9d22bc","data/d15.json":"1cce59e0de4bd378","data/d16.json":"9325667e77566834","data/d17.json":"118e12f3d7ab9e78","data/d18.json":"d97b0d201cdf439c","data/d19.json":"ef8237959e1869c5","data/d20.json":"43a0923535684142","data/d21.json":"142e58f66c43d579","data/index.json":"3fff1451fb66fe5a","data/l00.json":"fdc9d6e70da95dc7","data/l01.json":"7427c3ab04f26cea","data/l02.json":"15f1d8b59c83d44f","data/l03.json":"5bac18d119532edf","data/l04.json":"b398452924c566a8","data/l05.json":"9f51da804906081f","data/l06.json":"0f4c90643fbf325d","data/l07.json":"3a35e2ee83e4cba1","data/l08.json":"d416666444bca447","data/l09.json":"cfc72d9988aca448","data/l10.json":"a62fe62787bc08b7","data/l11.json":"ca07ff0cc6acfbdd","data/l12.json":"5132be87c3aecded","data/l13.json":"8dd4c7dc8293c5e8","data/l14.json":"a7ccca1a9486d1ec","data/l15.json":"5b7d87cdaab6e624","data/l16.json":"ae70cc9083036892","data/l17.json":"ce2649a6dff97ea9","data/l18.json":"1a5742dac1b66d49","data/l19.json":"dcd07a1f3ac3c841","data/l20.json":"202bdc675ddb39ae","data/l21.json":"d85c1b70537253fe","data/l22.json":"6e18ad25c91e8787","data/l23.json":"04678e89d58729a8","data/l24.json":"d364e89fc3324762","data/l25.json":"1c438baabab9de9f","data/l26.json":"9a7a9d5fba90d2c3"};
const CACHE='xlf-files',FONTS='xlf-fonts',ROOT=new URL('./',self.location).href;
/* 用內容雜湊當鑰匙：新舊版可以並存，沒變的檔案不用重抓 */
const key=f=>`${ROOT}${f}?h=${FILES[f]}`;
const sha=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);
async function grab(c,f){if(await c.match(key(f)))return;
 const r=await fetch(key(f),{cache:'no-cache'});if(!r.ok)throw Error(f+' '+r.status);
 const b=await r.arrayBuffer();if(await sha(b)!==FILES[f])throw Error(f+' 內容不符');
 await c.put(key(f),new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||''}}))}
/* 全部存好才算安裝完成；中斷時已存的會留著，下次接著抓 */
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE),q=Object.keys(FILES),all=q.length;let n=0;
 const tell=async()=>{const m={n:++n,all};for(const w of await self.clients.matchAll({includeUncontrolled:true}))w.postMessage(m)};
 await Promise.all([1,2,3,4].map(async()=>{while(q.length){await grab(c,q.shift());await tell()}}))})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE),ok=new Set(Object.keys(FILES).map(key));
 for(const r of await c.keys())if(!ok.has(r.url))await c.delete(r);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
async function font(e){const c=await caches.open(FONTS),u=e.request.url,hit=await c.match(u);
 const net=()=>fetch(u,{mode:'cors',credentials:'omit'}).then(async r=>{if(r.ok)await c.put(u,r.clone());return r});
 if(!hit)return net();if(u.includes('googleapis'))e.waitUntil(net().catch(()=>{}));return hit}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com')return e.respondWith(font(e));
 if(!u.href.startsWith(ROOT))return;const f=(u.origin+u.pathname).slice(ROOT.length)||'index.html';
 if(!Object.hasOwn(FILES,f))return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(key(f))).then(h=>h||fetch(r)))});
