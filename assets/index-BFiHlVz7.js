(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))o(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tt=([t,e,n])=>{const o=document.createElementNS("http://www.w3.org/2000/svg",t);return Object.keys(e).forEach(a=>{e[a]!=null&&o.setAttribute(a,String(e[a]))}),n!=null&&n.length&&n.forEach(a=>{const s=tt(a);o.appendChild(s)}),o},ht=(t,e={})=>{const o={...dt,...e};return tt(["svg",o,t])};/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ut=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=[["path",{d:"M10 2v7.751a.25.25 0 0 0 .407.195l2.28-1.834a.5.5 0 0 1 .627 0l2.28 1.834A.25.25 0 0 0 16 9.751V2"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ft=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=[["path",{d:"M12 12h.01"}],["path",{d:"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"}],["path",{d:"M22 13a18.15 18.15 0 0 1-20 0"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=[["path",{d:"m6 9 6 6 6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bt=[["path",{d:"m9 18 6-6-6-6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wt=[["path",{d:"m18 15-6-6-6 6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const et=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yt=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X=[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mt=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const at=[["path",{d:"m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381"}],["path",{d:"m16 16 6-6"}],["path",{d:"m21.5 10.5-8-8"}],["path",{d:"m8 8 6-6"}],["path",{d:"m8.5 7.5 8 8"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt=[["path",{d:"m9 11-6 6v3h9l3-3"}],["path",{d:"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lt=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const St=[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1"}],["path",{d:"M7 3v18"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jt=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Et=[["path",{d:"M12 3v18"}],["path",{d:"m19 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1"}],["path",{d:"m5 8 3 8a5 5 0 0 1-6 0zV7"}],["path",{d:"M7 21h10"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{d:"m9 12 2 2 4-4"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tt=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],Ht="modulepreload",xt=function(t,e){return new URL(t,e).href},Z={},It=function(e,n,o){let a=Promise.resolve();if(n&&n.length>0){let r=function(u){return Promise.all(u.map(v=>Promise.resolve(v).then(c=>({status:"fulfilled",value:c}),c=>({status:"rejected",reason:c}))))};const i=document.getElementsByTagName("link"),h=document.querySelector("meta[property=csp-nonce]"),g=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));a=r(n.map(u=>{if(u=xt(u,o),u in Z)return;Z[u]=!0;const v=u.endsWith(".css"),c=v?'[rel="stylesheet"]':"";if(!!o)for(let $=i.length-1;$>=0;$--){const y=i[$];if(y.href===u&&(!v||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${c}`))return;const l=document.createElement("link");if(l.rel=v?"stylesheet":Ht,v||(l.as="script"),l.crossOrigin="",l.href=u,g&&l.setAttribute("nonce",g),document.head.appendChild(l),v)return new Promise(($,y)=>{l.addEventListener("load",$),l.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(r){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=r,window.dispatchEvent(i),!i.defaultPrevented)throw r}return a.then(r=>{for(const i of r||[])i.status==="rejected"&&s(i.reason);return e().catch(s)})},Q=async t=>{const e=await fetch("./"+t+".json");if(!e.ok)throw new Error("無法載入資料");return e.json()};let C,R,N;async function F(t){var m;const[e,n]=t.split("?"),o=new URLSearchParams(n);if(e==="list")return N=await Q("list"),N;const a=o.get("id"),s=(m=N.find(l=>l.id===a))==null?void 0:m.type;if(e==="doc"&&!s)throw Error("找不到指定資料");const r=e==="doc"?s:o.get("t"),i=["law","shi","court"];C??(C=new Map);const h=await Promise.all(i.filter(l=>!r||l===r).map(l=>(C.has(l)||C.set(l,Q(l).catch($=>{throw C.delete(l),$})),C.get(l))));if(e==="doc")return h[0].find(l=>l.id===a);const{createSearch:g}=await It(async()=>{const{createSearch:l}=await import("./search-Dkhbthqo.js");return{createSearch:l}},[],import.meta.url);(!R||R.type!==r)&&(R={type:r,run:g(h.flat())});const{needle:u,hits:v}=R.run((o.get("q")||"").slice(0,100),r),c=Math.max(0,Number(o.get("start"))||0);return{needle:u,total:v.length,hits:v.slice(c,c+30)}}const d=t=>document.querySelector(t),q=d("main"),p=(t,e=20)=>ht(t,{width:e,height:e,"stroke-width":1.8,"aria-hidden":"true"}).outerHTML,b=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),f={getItem(t){return localStorage.getItem("twlaw:"+t)},setItem(t,e){localStorage.setItem("twlaw:"+t,e)}};for(const t of["marks","theme","font"])Object.defineProperty(f,t,{get(){return f.getItem(t)},set(e){f.setItem(t,e)}});const T=t=>JSON.parse(f.getItem(t)||"[]"),D=(t,e)=>f.setItem(t,JSON.stringify(e)),G=t=>t.slice(0,4)+"."+t.slice(4,6)+"."+t.slice(6),Rt=t=>t.name.replace(/^中華民國/,""),Pt={"":"全部類型",law:"小六法",shi:"大法官釋字",court:"憲法判決"},V={home:"首頁",law:"小六法",shi:"大法官釋字",court:"憲法判決"},Vt=[["中華民國憲法",Lt,"#256456"],["民法",Et,"#335879"],["中華民國刑法",at,"#914538"],["行政程序法",nt,"#95682e"],["民事訴訟法",Mt,"#406d77"],["刑事訴訟法",Ct,"#685676"],["公司法",gt,"#3b5360"],["勞動基準法",vt,"#677447"]],w=(t,e=-1)=>"doc/"+t+(e>=0?"/"+e:""),H=t=>`<button class="star ${T("fav").includes(t)?"on":""}" aria-label="收藏" title="切換收藏" data-save="${t}" aria-pressed="${T("fav").includes(t)}">${p(z,19)}</button>`;let S=[],j={},A,M,J=0,Y,P=30,k=f.marks!=="off";function L(t){const e=d("[role=status]");e.textContent=t,e.className="show",clearTimeout(Y),Y=setTimeout(()=>e.className="",2e3)}function ot(){document.documentElement.classList.toggle("dark",f.theme==="dark")}ot();function rt(){d("header").innerHTML=`<div class="wrap head"><a class="brand" href="#home"><img src="./logo.svg" alt="">法典通</a>
 <nav>${Object.entries(V).map(([t,e])=>`<a class="${A===t?"active":""}" href="#${t}">${e}</a>`).join("")}</nav>
 <div class="tools">${A!=="home"?'<a href="#search" aria-label="搜尋">'+p(W)+"</a>":""}<a href="#fav" aria-label="我的收藏" class="${A==="fav"?"active":""}">${p(z)}<span>我的收藏</span></a>
 <a title="瀏覽紀錄" aria-label="瀏覽紀錄" href="#past">${p(st,21)}</a><i></i>
 <button aria-label="切換深淺色" title="切換深淺色" id="theme">${p(f.theme==="dark"?At:jt,21)}</button>
 <button id="menu" aria-label="導覽選單">${p(U,24)}</button></div></div>`,d("#theme").onclick=()=>{f.theme=f.theme==="dark"?"light":"dark",ot(),rt()},d("#menu").onclick=()=>{let t=d("nav").classList.toggle("open");d("#menu").innerHTML=p(t?Tt:U,24)}}function B(t="",e=""){return`<form class="search" id="search"><div class="scope"><select aria-label="搜尋範圍" name="type">${Object.entries(Pt).map(([n,o])=>`<option value="${n}" ${e===n?"selected":""}>${o}</option>`).join("")}</select>${p($t,17)}</div>
 <input name="q" aria-label="搜尋內容" type="search" value="${b(t)}" maxlength="100" autocomplete="off" placeholder="${innerWidth<620?"法規、條號、關鍵字":"輸入法規名稱、條號、釋字或關鍵字"}">
 <button class="go" aria-label="送出搜尋">${p(W,22)}<span>搜尋</span></button></form>`}const x=(t,e,n="",o="查看全部")=>`<div class="sect"><h2>${p(t,24)}${e}</h2>${n?`<a href="#${n}">${o}${p(pt,17)}</a>`:""}</div>`,it=()=>S.filter(t=>t.type!=="shi").sort((t,e)=>e.date-t.date),ct=t=>`<span class="tag ${t.type}">${{law:"法規",shi:"釋字",court:"憲判字"}[t.type]}</span>`;function qt(){q.innerHTML=`<section class="hero"><div class="scape"></div><div class="center">
 <h1>臺灣法律查詢<span class="seal">六<br>法</span></h1>
 ${B()}
 <div class="hot"><span>熱門搜尋</span>${["勞基法","民法第184條","釋字748","詐欺"].map(t=>`<a href="#search//${t}">${t}</a>`).join("")}</div></div></section>
 <div class="wrap dashboard"><section>${x(ft,"常用法規","law","全部法規")}
 <div class="shelf">${Vt.map(([t,e,n],o)=>{const a=S.find(s=>s.name===t);return`<div class="tile" style="--color:${n};--i:${o}"><a href="#doc/${a.id}">
 <div class="book"><div class="pages"></div><div class="leather"><i></i><div>${p(e,31)}</div></div></div>
 <strong>${Rt(a)}</strong><small>共 ${a.count.toLocaleString("en-US")} 條</small></a>${H("doc/"+a.id)}</div>`}).join("")}</div></section>
 <section>${x(et,"最新動態","latest","更多")}<div class="news">${it().slice(0,5).map(t=>`<a href="#doc/${t.id}"><div>${ct(t)}<time>${G(t.date)}</time></div><b>${t.name}</b>${p(bt,17)}</a>`).join("")}</div></section></div>`}const O=t=>`<div class="empty">${p(mt,38)}<p>${t}</p><a href="#law">瀏覽小六法</a></div>`;function E(t,e){return e?b(t).split(b(e)).join("<mark>"+b(e)+"</mark>"):b(t)}function _(t,e={},n=""){const{r:o=-1,label:a,snippet:s,part:r,clause:i}=e,h=w(t.id,o),g=r||i?"?part="+(r||"")+"&clause="+(i||""):n&&o>=0&&e.rank===2?"?word="+encodeURIComponent(n):"";return`<div class="item"><a href="#${h}${g}"><div>${ct(t)}<time>${G(t.date)}</time>　${t.group||""}</div><h3>${E(t.name,n)} ${b(a)}</h3>
 ${s||t.sub?`<p>${E(s||t.sub,n)}</p>`:""}</a>${H(h)}</div>`}function I(t){q.innerHTML='<div class="wrap inner">'+t+"</div>"}function Bt(t,e){const n=S.filter(s=>s.type===t);let o=[...new Set(n.map(s=>s.group))],a=e?n.filter(s=>s.group===e):n;I(x(St,"小六法")+B("",t)+`<div class="filters">${["",...o].map(s=>`<a class="${e===s?"chosen":""}" href="#law/${s}">${s||"全部"} </a>`).join("")}</div>
 <p class="muted">收錄 ${a.length} 部法規</p><div class="grid">${a.map(s=>`<div class="item"><a href="#doc/${s.id}"><small>${s.group}　·　${s.count} 條</small><h3>${s.name}</h3></a>${H(w(s.id))}</div>`).join("")}</div>`)}function K(t){let e=t==="fav",n=t==="past",a=n||e?T(t).map(r=>r.split("/")).filter(([,r])=>j[r]):t==="latest"?it():S.filter(r=>r.type===t).sort((r,i)=>i.date-r.date);I(x({fav:z,past:st,latest:et,shi:nt,court:at}[t],V[t]||{fav:"我的收藏",past:"瀏覽紀錄",latest:"最新動態"}[t])+(V[t]?B("",t):"")+`<div class="bar"><span>共 ${a.length} 筆${e||n?" · 僅保存在這台裝置":""}</span>${n&&a.length?'<button id="clear">清除紀錄</button>':""}</div><section class="results"></section>`),d("#clear")&&(d("#clear").onclick=()=>{confirm("確定清除這台裝置的瀏覽紀錄？")&&(D("past",[]),K(t))});function s(){d(".results").innerHTML=a.length?a.slice(0,P).map(r=>{if(!Array.isArray(r))return _(r);let[,i,h]=r;return _(j[i],{r:h,label:h!=null?f.getItem(w(i,h)):""})}).join("")+(P<a.length?'<button class="more">顯示更多</button>':""):O(e?"點選書籤圖示，收藏法規、條文或判決。":"還沒有瀏覽紀錄"),d(".more")&&(d(".more").onclick=()=>{P+=30,s()})}s()}async function Ot(t,e,n){if(I(x(W,"搜尋")+B(e,t)+'<div class="bar"></div><section class="results"></section>'),!e){d("input").focus();return}let o=0;async function a(){var r;d(".bar").innerText="查詢中，首次下載法規資料可能需要幾秒…";const s=await F("search?"+new URLSearchParams({q:e,t,start:o}));n===J&&(d(".bar").innerText="共找到 "+s.total+" 筆結果",(r=d(".more"))==null||r.remove(),d(".results").insertAdjacentHTML("beforeend",s.total?s.hits.map(i=>_(j[i.id],i,s.needle)).join(""):O("找不到結果，請嘗試其他關鍵字或搜尋範圍。")),o+=s.hits.length,o<s.total&&(d(".results").insertAdjacentHTML("beforeend",'<button class="more">顯示更多</button>'),d(".more").onclick=async i=>{i.target.disabled=!0,await a()}))}await a()}function Nt(t,e,n,o){if(!o)return'<p class="full">'+E(t,e)+"</p>";let a=0;return(o.lines||t.split(`
`)).map((s,r)=>{const i=(o.labels||o)[r]||"",h=i.slice(1),g=i.startsWith("c"),u=i==="s";i.startsWith("p")&&(a=Number(h));const v=i.startsWith("p")?"第"+h+"項":g?"第"+h+"款":u?"目":"",c=n&&(n.get("part")||n.get("clause"))&&(!n.get("part")||a==n.get("part"))&&(n.get("clause")?g&&h===n.get("clause"):i.startsWith("p"));return`<div class="line ${u?"sub":g||!i?"clause":""} ${c?"target":""}">${v?"<span>"+v+"</span>":""}<p>${E(s,e)}</p></div>`}).join("")}const Ut=[/言論自由|人身自由|婚姻自由|居住自由|通訊自由|宗教自由|契約自由|平等權|人格權|工作權|訴訟權|財產權|生存權|隱私權|基本權利?|人性尊嚴|比例原則|正當法律程序|法律明確性原則|法律保留原則|權力分立(?:原則)?|平等原則|明確性原則|罪刑法定原則|信賴保護原則|憲法第[一二三四五六七八九十百〇零0-9]+條(?:第[一二三四五六七八九十0-9]+項)?/g,/(?:尚無|並無|並未|尚未|已|不)?(?:違反|違背|牴觸|相牴觸|違憲|違法|牴觸憲法)|不符憲法|有違憲法|尚無違背|應予廢棄|應予撤銷|發回[^，。；]{1,15}法院|不受理|應予駁回|應予變更|於此範圍內|應予補充|有違[^，。；]{1,12}意旨|尚屬相符|尚無不合|意旨有違/g,/自(?:本(?:解釋|判決))?[^；，。\n]{0,15}之日起|[一二三四五六七八九十百0-9]+(?:個月|年|日)內|(?:應|即|均|不再)?失其效力|停止適用|不再適用|失效|應依本(?:解釋|判決)意旨|應予修正|修正公布|溯及既往/g];function _t(t,e){return e&&t.includes(e)?E(t,e):b(t).replace(new RegExp(Ut.map(n=>"("+n.source+")").join("|"),"g"),(n,o,a)=>'<em class="c'+(o?0:a?1:2)+'">'+n+"</em>")}async function zt(t,e,n,o){let a=await F("doc?id="+encodeURIComponent(t));if(o!==J)return;M=a;const s=a.type==="law",r=w(t,e),i=n.get("word");(!Number.isInteger(e)||!a.rows[e])&&(e=-1),e>=0&&f.setItem(r,a.rows[e][0]),D("past",[r,...T("past").filter(c=>c!==r)].slice(0,80));const h=a.rows.map(([c,m],l)=>`<option value="${l}" ${l===e?"selected":""}>${b(c||m)}</option>`).join(""),g=(c,m,l)=>{var y;if(!c)return'<h3 id="r'+l+'" class="chapter">'+b(m)+"</h3>";let $=s&&c!=="前言"&&!/^（刪除）$/.test(m)?Nt(m,i,l===e?n:null,(y=a.layout)==null?void 0:y[c]):'<p class="full">'+(s?E(m,i):_t(m,i))+"</p>";return`<article id="r${l}" class="${e===l?"selected":""}"><div class="bar"><a href="#doc/${t}/${l}">${c}</a>${s&&c.endsWith("條")?`<a class="source" target="_blank" rel="noopener" title="全國法規資料庫原文" href="${a.url.replace("LawAll","LawSingle")}&amp;flno=${c.slice(1,-1)}">${p(X,16)}</a>`:""}<button data-copy="${l}" aria-label="複製${c}">${p(yt,18)}</button>${H(w(t,l))}</div>${$}</article>`};I(`<div class="bar crumb"><a href="#${a.type}">${p(ut,17)}${V[a.type]}</a><a target="_blank" rel="noopener" href="${b(a.url)}">官方原文 ${p(X,16)}</a></div>
 <div class="readerTitle"><h2>${a.name}</h2>${H(w(t))}</div>
 ${a.sub&&a.sub!==a.rows[0][1]?"<h3>"+b(a.sub)+"</h3>":""}
 <p class="muted">${s?"異動日期":a.type==="court"?"判決日期":"公布日期"}　${G(a.date)}　${s?"共 "+a.count+" 條":""}</p>
 ${a.note?"<details><summary>施行資訊</summary>"+b(a.note)+"</details>":""}
 <div class="readingtools">
 <select id="jump" aria-label="段落導覽"><option value="">${s?"條文目錄":"段落目錄"}</option>${h}</select>
 ${s?'<form id="quick"><input name="number" aria-label="條號" placeholder="輸入條號" required><button>跳至</button></form>':'<button id="mark">'+p(kt,17)+"重點標示</button>"}
 ${s?'<button id="raw" aria-pressed="false" title="切換原文與項款標示">原文</button>':""}<button id="font" title="調整字級">Aa</button><button id="up" aria-label="回到頂端">${p(wt)}</button></div>
 ${s?"":'<div class="legend"><em class="c0">權利與原則</em><em class="c1">裁判用語</em><em class="c2">效力與期限</em><small>顏色僅標示關鍵詞，並非官方註解。</small></div>'}
 <div class="reading">${a.rows.map(([c,m],l)=>g(c,m,l)).join("")}</div>`);const u=c=>{var m;location.hash==="#"+w(t,c)?(m=d("#r"+c))==null||m.scrollIntoView():location.hash=w(t,c)};d("#jump").onchange=c=>c.target.value!==""?u(+c.target.value):scrollTo(0,0),d("#up").onclick=()=>scrollTo({top:0,behavior:"smooth"});function v(){q.style.setProperty("--size",(Number(f.font)||18)+"px")}if(v(),d("#font").onclick=()=>{f.font={18:20,20:22,22:16,16:18}[f.font||18],v()},s&&(d("#raw").onclick=()=>{const c=[...document.querySelectorAll("article")].find($=>$.getBoundingClientRect().bottom>80),m=c==null?void 0:c.getBoundingClientRect().top,l=d(".reading").classList.toggle("raw");d("#raw").innerText=l?"項款":"原文",d("#raw").setAttribute("aria-pressed",l),c&&scrollBy(0,c.getBoundingClientRect().top-m)}),s)d("#quick").onsubmit=c=>{c.preventDefault();let m=c.target.number.value.normalize("NFKC").replace(/[第條\s]/g,"").replace("之","-"),l=a.rows.findIndex($=>$[0]==="第"+m+"條");l<0?L("找不到這個條號"):u(l)};else{const c=()=>{d(".inner").classList.toggle("plain",!k),d("#mark").classList.toggle("enabled",k),d("#mark").setAttribute("aria-pressed",k)};c(),d("#mark").onclick=()=>{k=!k,f.marks=k?"on":"off",c()}}if(e>=0){const c=d("#r"+e);(n.get("part")||n.get("clause"))&&!d(".target")&&L("找不到指定項款，已顯示該條全文"),requestAnimationFrame(()=>{c.isConnected&&(d(".target")||c.querySelector("mark")||c).scrollIntoView({block:d(".target")||c.querySelector("mark")?"center":"start"})})}}async function lt(){var r;const t=++J,[e,...n]=location.hash.slice(1).split("?");let[o="home",a="",...s]=e.split("/").map(i=>decodeURIComponent(i));A=o==="doc"?(r=j[a])==null?void 0:r.type:o||"home",P=30,rt(),window.scrollTo(0,0);try{o==="doc"?await zt(a,s.length?+s[0]:-1,new URLSearchParams(n.join("?")),t):o==="search"?await Ot(a,s.join("/"),t):o==="law"?Bt(o,a):["shi","court","past","fav","latest"].includes(o)?K(o):qt()}catch(i){console.error(i),I(O("無法載入資料，請稍後再試。"))}}document.addEventListener("submit",t=>{if(t.target.id!=="search")return;t.preventDefault();let e=new FormData(t.target),n=e.get("q").trim(),o=e.get("type");if(!n&&!o){d("input").focus(),L("請輸入搜尋內容");return}location.hash=n?"search/"+o+"/"+encodeURIComponent(n):o});document.addEventListener("click",async t=>{var a,s;const e=t.target.closest("button");if(t.target.closest("#menu")||((a=d("nav"))==null||a.classList.remove("open"),d("#menu")&&(d("#menu").innerHTML=p(U,24))),!e)return;const n=e.dataset.save,o=e.dataset.copy;if(n){const r=T("fav"),i=!r.includes(n);D("fav",i?[n,...r]:r.filter(u=>u!==n));let[,h,g]=n.split("/");g!=null&&i&&f.setItem(n,(M==null?void 0:M.id)===h?M.rows[g][0]:((s=e.parentElement.querySelector("h3"))==null?void 0:s.textContent.replace(j[h].name,"").trim())||""),e.classList.toggle("on",i),e.setAttribute("aria-pressed",i),L(i?"已加入我的收藏":"已移除收藏"),A==="fav"&&K("fav")}if(o!=null){const[r,i]=M.rows[o];try{await navigator.clipboard.writeText(M.name+" "+r+`
`+i),L("已複製原文")}catch{L("請長按原文並選取複製")}}});window.addEventListener("hashchange",lt);history.scrollRestoration="manual";F("list").then(t=>{S=t,j=Object.fromEntries(S.map(e=>[e.id,e])),d("footer").innerHTML=`<div class="wrap">資料來源　<a href="https://law.moj.gov.tw/" target="_blank" rel="noopener">全國法規資料庫</a>　·　<a href="https://cons.judicial.gov.tw/" target="_blank" rel="noopener">司法院憲法法庭</a><br>小六法選錄 ${t.filter(e=>e.type==="law").length} 部法規（2026.12.18） · 釋字 ${t.filter(e=>e.type==="shi").length} 則 · 憲法判決 ${t.filter(e=>e.type==="court").length} 則<br>項款依官方網頁結構及原文編號標示。法規施行狀態、附件與意見書請查閱官方原文。</div>`,lt()}).catch(()=>q.innerHTML=O("暫時無法讀取法規，請重新整理。"));
