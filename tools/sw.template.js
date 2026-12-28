/* 由 tools/build_sw.py 產生，請改 tools/sw.template.js，不要直接改 sw.js */
'use strict';
const FILES=/*FILES*/{};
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
