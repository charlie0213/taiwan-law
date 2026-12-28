'use strict';
/* 小六法隨身查：所有法條與裁判文字都來自 data/*.json（由 build.py 從原始資料原樣搬運） */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],main=$('#main');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const K='xlf-v1';let P={};try{P=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}};
let I,FM=new Map,LAW={},DEC={},seq=0,pend='';
const jar={};
const get=f=>jar[f]||(jar[f]=fetch('data/'+f+'.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(e=>{delete jar[f];throw e}));
/* 字形：繁簡、全形半形都視為同字，長度不變，找到的位置才對得回原文 */
const fold=s=>{let o='';for(let i=0;i<s.length;i++){let c=s[i];const n=c.charCodeAt(0);if(n>=0xFF01&&n<=0xFF5E)c=String.fromCharCode(n-0xFEE0);c=FM.get(c)||c;const l=c.toLowerCase();o+=l.length===1?l:c}return o};
const tw=d=>d?`${+d.slice(0,4)-1911}.${+d.slice(4,6)}.${+d.slice(6,8)}`:'',twl=d=>d?`民國 ${+d.slice(0,4)-1911} 年 ${+d.slice(4,6)} 月 ${+d.slice(6,8)} 日`:'';
const cnn=s=>{s=s.replace(/[○〇Ｏ]/g,'0').replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xFEE0));if(/^\d+$/.test(s))return+s;const D={'零':0,'一':1,'二':2,'两':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9};
 if(!/[十百千]/.test(s)){let r='';for(const c of s){const v=/\d/.test(c)?+c:D[c];if(v===undefined)return NaN;r+=v}return+r}
 let t=0,u=0;for(const c of s){if(c==='千'){t+=(u||1)*1000;u=0}else if(c==='百'){t+=(u||1)*100;u=0}else if(c==='十'){t+=(u||1)*10;u=0}else{const v=/\d/.test(c)?+c:D[c];if(v===undefined)return NaN;u=v}}return t+u};
const lname=s=>s.replace(/（[^）]*制定）$/,'');
const artCite=n=>'第'+n.split('-')[0]+'條'+n.split('-').slice(1).map(x=>'之'+x).join(''),artShow=n=>'第 '+n+' 條';
const dname=i=>i[0]==='j'?`釋字第 ${i.slice(1)} 號`:`${i.slice(1).split('-')[0]} 年憲判字第 ${i.split('-')[1]} 號`;
const dhash=i=>i[0]==='j'?'j-'+i.slice(1):'p-'+i.slice(1);
/* 把文字依多組範圍切開上色；rs=[起,迄,class|href] */
function paint(t,rs){if(!rs.length)return esc(t);const cut=[...new Set([0,t.length,...rs.flatMap(r=>[r[0],r[1]])])].filter(x=>x>=0&&x<=t.length).sort((a,b)=>a-b);let o='';
 for(let i=0;i<cut.length-1;i++){const a=cut[i],b=cut[i+1],on=rs.filter(r=>r[0]<=a&&r[1]>=b);let h=esc(t.slice(a,b));const c=on.filter(r=>r[2][0]!=='#').map(r=>r[2]);const l=on.find(r=>r[2][0]==='#');if(l)h=`<a href="${l[2]}">${h}</a>`;if(c.length)h=`<mark class="${[...new Set(c)].join(' ')}">${h}</mark>`;o+=h}return o}
const find=(f,ts)=>{const r=[];for(const t of ts){let i=-1;while((i=f.indexOf(t,i+1))>=0)r.push([i,i+t.length,'f'])}return r};
const terms=q=>fold(q).split(/[\s\u3000,，、]+/).filter(Boolean);
/* ---------- 讀懂輸入 ---------- */
function names(q){const f=fold(q).replace(/\s/g,'');if(!f)return[];const out=[];
 for(const l of I.laws){const n=l[8]||(l[8]=fold(l[1])),al=l[9]||(l[9]=(I.alias[l[0]]||[]).map(fold));let s=0;
  if(n===f||al.includes(f)||n==='中华民国'+f)s=100;else if(n.startsWith(f)||n.startsWith('中华民国'+f))s=80;else if(n.includes(f))s=60;else if(al.some(a=>a.startsWith(f)))s=50;
  else if(f.length>1&&f.length<9){let k=0;for(const c of n)if(c===f[k])k++;if(k===f.length&&f[f.length-1]===n[n.length-1])s=30}
  if(s)out.push([s-(/施行|细则|规则|办法/.test(n)&&s<100?8:0)-n.length/50,l])}
 return out.sort((a,b)=>b[0]-a[0])}
const N='(?:\\d+|[零一二两三四五六七八九十百千]+)';
function parse(q){const f=fold(q.trim()).replace(/\s+/g,''),r={dec:[],art:null,laws:[]};let m;
 if(m=f.match(/^[a-z]\d{7}$/)){const l=I.laws.find(l=>l[0].toLowerCase()===f);if(l)r.laws=[l];return r}
 if(m=f.match(new RegExp(`^(?:司法院|大法官)*(?:释字?|解释)第?(${N})号?(?:解释)?$`))){const i='j'+cnn(m[1]);if(I.di[i])r.dec.push(i)}
 else if(m=f.match(new RegExp(`^(?:宪法法庭)?(${N})年?度?宪判字?第?(${N})号?(?:判决)?$`))||f.match(/^宪判字?第?(\d{3})[-年](\d+)号?$/)){const i=`p${cnn(m[1])}-${cnn(m[2])}`;if(I.di[i])r.dec.push(i)}
 else if(m=f.match(new RegExp(`^(.*?[^\\d零一二两三四五六七八九十百千第])第?(${N})(?:[-之](${N}))?条?(?:之(${N}))?(?:第?(${N})项)?(?:第?(${N})款)?$`))){
  const no=cnn(m[2])+(m[3]||m[4]?'-'+cnn(m[3]||m[4]):'');const ls=names(m[1]);if(no&&ls.length&&!/NaN/.test(no)){r.art=[no,m[5]?cnn(m[5]):0,m[6]?cnn(m[6]):0];r.laws=ls.slice(0,3).map(x=>x[1]);return r}}
 if(!r.dec.length&&/^\d{1,3}$/.test(f)&&I.di['j'+ +f])r.dec.push('j'+ +f);
 r.laws=names(q).slice(0,12).map(x=>x[1]);return r}
const lawHash=(p,no,x,k)=>`#law-${p}${no?'-'+no:''}${x?'-p'+x:''}${k?'-k'+k:''}`;
/* ---------- 首頁 ---------- */
const lawRow=l=>`<a href="#law-${l[0]}"><span>${esc(l[1])}</span><small>${l[4]?tw(l[4]):'公約'}</small></a>`;
function home(){title('');nav('home');
 main.innerHTML=`<div class="chips" aria-label="依類別跳到">${I.cats.map((c,i)=>`<a href="#cat-${i}">${esc(c)}</a>`).join('')}</div><p class="note">點法規名稱，就會看到每一條、每一項、每一款。右邊的日期是最後修正日（民國）。</p><p class="offh"><a href="#about" id="offh"></a></p>${I.cats.map((c,i)=>{const ls=I.laws.filter(l=>l[2]===c);return`<section class="cat" id="cat-${i}"><h2>${esc(c)}<small>${ls.length} 部</small></h2><div class="laws">${ls.map(lawRow).join('')}</div></section>`}).join('')}<p class="note" style="padding-top:26px">法規資料日期：${twl(I.date)}。正式內容以<a href="https://law.moj.gov.tw/" target="_blank" rel="noopener">全國法規資料庫</a>為準。<a href="#about">收錄範圍和資料來源</a></p>`;offNote()}
/* ---------- 法規頁 ---------- */
const LV={P:0,N:0,L:1,K:1,M:2,S:3},LT={P:'項',K:'款',M:'目',L:'類'};
function lines(a){const T=a.t.split('\n'),M=a.m.split(' '),o=[];let lv=0,cur={},off=0;const multi=M.includes('P2'),inL=M.some(x=>x[0]==='L');
 T.forEach((t,i)=>{const m=M[i],c=m[0],n=m.slice(1);
  if(c==='c'&&o.length){o[o.length-1].t+=t.trim();return}
  if(c==='E')return;
  let lab='',id='';
  if(c in LT){lv=LV[c];if(c==='K'&&cur.L)lv=2;if(c==='M'&&cur.L)lv=3;
   if(c==='P')cur={P:n};if(c==='L'){cur={P:cur.P,L:n}}if(c==='K'){delete cur.M;cur.K=n}if(c==='M'){delete cur.S;cur.M=n}
   if(!cur.P&&c!=='P'&&!a.conv)cur.P='1';
   lab=c==='P'?(multi||a.conv?`第${n}項`:''):`第${n}${LT[c]}`}
  else if(c==='S'){lv=3;cur.S=n;lab='之'+n}else if(c==='X')lv=Math.min(3,(cur.K||cur.M?2:1));else if(c==='N')lv=0;
  if(lab||c==='P')id=(cur.P&&(multi||a.conv)?'-p'+cur.P:'')+(cur.L?'-l'+cur.L:'')+(cur.K&&c!=='P'&&c!=='L'?'-k'+cur.K:'')+(cur.M&&'MS'.includes(c)?'-m'+cur.M:'')+(c==='S'?'-s'+n:'');
  const cite=(multi||a.conv)&&cur.P?`第${cur.P}項`:'';
  const cc=lab?cite+(c==='P'?'':(cur.L?`第${cur.L}類`:'')+('KMS'.includes(c)?`第${cur.K}款`:'')+('MS'.includes(c)?`第${cur.M}目`:'')+(c==='S'?'之'+n:'')):'';
  o.push({t:'CX'.includes(c)?t.trim():t,c,lv,lab,id,cc})});return o}
const G={};
function artHTML(o,a,hs){const base='law-'+o.p+'-'+a.n,back=(o.j||{})[a.n]||[];
 if(o.lv==='公約')a.conv=1;
 let b;if(a.m==='T')b=`<div class="tab">${esc(a.t)}</div>`;
 else{const L=lines(a),any=L.some(x=>x.lab);b=`<div class="${any?'':'plain'}">${L.map(x=>`<div class="ln l${x.lv} "${x.id?` id="${base+x.id}"`:''}>${any?(x.lab?`<button type="button" class="lab ${x.c}" data-c="${esc(x.cc)}" title="複製這一${LT[x.c]||'段'}">${x.lab}</button>`:'<i></i>'):''}<p>${paint(x.t,hs?find(fold(x.t),hs):[])}</p></div>`).join('')}</div>`}
 return`<article class="art" id="${base}" data-n="${a.n}"><header><h3><a href="#${base}">${artShow(a.n)}</a></h3>${a.c?`<span class="cap">${esc(a.c)}</span>`:''}<div class="tl">${back.length?`<button type="button" class="jn" data-j="${a.n}" aria-expanded="false">相關裁判 ${back.length}</button>`:''}<button type="button" data-cp="${a.n}" aria-label="複製${artShow(a.n)}全文"><svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg><span class="t">複製</span></button></div></header>${b}</article>`}
async function lawPage(p,no,rest){const li=I.laws.find(l=>l[0]===p);if(!li)return lost('找不到這部法規。');const my=seq;nav('home');title(li[1]);
 if(!(G.p===p&&$('.pg',main)&&!G.flt)){main.innerHTML='<p class="load">載入中…</p>';const o=(await get(li[5]))[p];if(my!==seq)return;drawLaw(o,li)}
 const h='law-'+p+(no?'-'+no:'')+(rest||'');
 if(pend&&no){const el=$('#'+CSS.escape('law-'+p+'-'+no));if(el){const a=G.o.a.find(a=>a.n===no);el.outerHTML=artHTML(G.o,a,terms(pend))}}pend='';
 if(no)jump(h,'law-'+p+'-'+no);else scrollTo(0,0)}
function jump(h,art){const a=$('#'+CSS.escape(art));if(!a){toast('這部法規沒有這一條');return}
 $$('.art.on,.ln.on').forEach(x=>x.classList.remove('on'));a.classList.add('on');const el=h!==art&&$('#'+CSS.escape(h))||a;if(el!==a)el.classList.add('on');
 let n=0;const go=()=>{el.scrollIntoView({block:'start'});if(++n<4)requestAnimationFrame(go)};go();
 /* 字型或上方條文晚一點排好時會推動版面：對準到穩定為止，使用者一動就停 */
 const my=++J,t0=Date.now(),hold=()=>{if(my!==J||!el.isConnected||Date.now()-t0>3000)return;el.scrollIntoView({block:'start'});setTimeout(hold,120)};setTimeout(hold,120)}
let J=0;for(const t of['wheel','touchstart','pointerdown','keydown'])addEventListener(t,()=>{J++},{passive:true,capture:true});
function drawLaw(o,li){G.p=o.p;G.o=o;G.flt='';let s='',toc='',n=0;const A=o.a;
 A.forEach((a,i)=>{if(a.h){let f='';for(let j=i+1;j<A.length;j++)if(A[j].n){f=A[j].n;break}const t=esc(chT(a.h));s+=`<h2 class="ch v${a.v}" id="ch-${n}">${t}</h2>`;toc+=`<a class="v${a.v}" href="#law-${o.p}-${f}" data-ch="${n}">${t} <small>${f}</small></a>`;n++}else s+=artHTML(o,a)});
 const off=o.u,conv=o.lv==='公約';
 main.innerHTML=`<div class="pg${toc?'':' one'}">${toc?`<nav class="toc" id="toc" aria-label="章節"><h2>章節<button type="button" class="ib" data-x="toc" aria-label="關閉章節">✕</button></h2>${toc}</nav>`:''}<div class="col"><header class="hd"><h1>${esc(o.n)}</h1><div class="meta"><span>${esc(o.lv)}</span>${o.d?`<span>最後修正 ${twl(o.d)}</span>`:''}<span>${A.filter(a=>a.n).length} 條</span><a href="${esc(off)}" target="_blank" rel="noopener">${conv?'來源':'官方頁面'} ↗</a></div></header>
 ${conv?`<p class="note" style="padding-bottom:10px">中文條文來源：${esc(o.src)}。${o.lab?'項、款的稱呼依公約本文或憲法法庭裁判的用法標示，其餘照原編號。':'公約本文沒有說各段怎麼稱呼，所以只照原編號，不另標項、款。'}</p>`:''}
 ${o.eff?`<div class="eff"><b>生效狀態</b>${o.eff.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:''}${o.hist?`<details><summary>修正沿革</summary><div><ul>${o.hist.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></details>`:''}${o.att?`<details><summary>附件 ${o.att.length} 個</summary><div><ul>${o.att.map(x=>`<li><a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a></li>`).join('')}</ul></div></details>`:''}
 <div class="sub">${toc?'<button type="button" class="btn tb" data-toc>章節</button>':''}<button type="button" class="pb" id="pb" aria-haspopup="dialog"><span>選條號，或找字</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></button></div>
 <div id="arts">${o.pre?`<p class="pre">${esc(o.pre)}</p>`:''}${s}</div></div></div>`;
 G.html=null;pbText();spy()}
function lawFind(v){const o=G.o,q=v.trim(),box=$('#arts');if(!q){if(G.flt){G.p='';go('law-'+o.p)}return}
 const f=fold(q).replace(/\s/g,''),m=f.match(new RegExp(`^第?(${N})(?:[-之](${N}))?条?(?:之(${N}))?(?:第?(${N})项)?(?:第?(${N})款)?$`));
 if(m){const no=cnn(m[1])+(m[2]||m[3]?'-'+cnn(m[2]||m[3]):'');if(o.a.some(a=>a.n===no)){if(G.flt)G.p='';return go(`law-${o.p}-${no}${m[4]?'-p'+cnn(m[4]):''}${m[5]?'-k'+cnn(m[5]):''}`)}toast(`沒有第 ${no} 條`);return}
 const ts=terms(q),hit=o.a.filter(a=>a.n&&(x=>ts.every(t=>x.includes(t)))(fold(a.t+(a.c||''))));G.flt=q;
 box.innerHTML=`<p class="note" style="padding:14px 0">「${esc(q)}」在這部法規出現在 ${hit.length} 條。<button type="button" class="more" data-clr>回到全部條文</button></p>${hit.map(a=>artHTML(o,a,ts)).join('')}`;pbText();$('.sub').scrollIntoView({block:'start'})}
let spyT;function spy(){const on=()=>{spyT=0;const t=$('#toc');if(!t||innerWidth<1040)return;let c=-1;for(const h of $$('.ch')){if(h.getBoundingClientRect().top<170)c=+h.id.slice(3);else break}$$('a.on',t).forEach(x=>x.classList.remove('on'));const a=$(`[data-ch="${c}"]`,t);if(a){a.classList.add('on');const r=a.getBoundingClientRect(),q=t.getBoundingClientRect();if(r.top<q.top+40||r.bottom>q.bottom-40)t.scrollTop+=r.top-q.top-q.height/3}};
 G.spy=on;on()}
addEventListener('scroll',()=>{if(!spyT&&G.spy)spyT=setTimeout(G.spy,140)},{passive:true});
/* ---------- 條文清單：點搜尋框就打開，用滑的選 ---------- */
const pk=$('#pk'),pkl=$('#pkl'),rail=$('#rail'),bub=$('#bub'),Q={};
const touch=()=>matchMedia('(pointer:coarse)').matches;
const chT=h=>h.replace(/^(第)\s*(.+?)\s*([編部章節款目])(?=\s|之|$)/,(m,x,y,z)=>x+y.replace(/\s/g,'')+z);
const pbText=()=>{const b=$('#pb');if(b){const s=$('span',b);s.textContent=G.flt||'選條號，或找字';s.classList.toggle('has',!!G.flt)}};
function curArt(){const A=$$('#arts .art');if(!A.length)return'';const y=$('.sub').getBoundingClientRect().bottom+8;let a=0,b=A.length-1;while(a<b){const m=(a+b)>>1;if(A[m].getBoundingClientRect().bottom>y)b=m;else a=m+1}return A[a].dataset.n}
function pkRows(v){const o=G.o,f=fold(v).replace(/\s/g,'');let A=o.a,ts=[];
 if(f){const m=f.match(new RegExp(`^第?(${N})(?:([-之])(${N})?)?条?(?:(之)(${N})?)?(?:第.*)?$`));
  if(m){const b=String(cnn(m[1])),x=m[2]||m[4]?b+'-'+(m[3]||m[5]?cnn(m[3]||m[5]):''):b,r=n=>n===x?0:n.startsWith(x+'-')?1:n.startsWith(x)?2:9;A=A.filter(a=>a.n&&r(a.n)<9).map((a,i)=>[r(a.n),i,a]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]).map(x=>x[2])}
  else{ts=terms(v);if(!Q.f||Q.fp!==o.p){Q.fp=o.p;Q.f=new Map(o.a.filter(a=>a.n).map(a=>[a,fold((a.c?a.c+' ':'')+a.t)]))}A=A.filter(a=>a.n&&ts.every(t=>Q.f.get(a).includes(t)))}}
 const fs=P.fs||17;Q.rh=Math.max(48,Math.round(fs*2.7));Q.hh=Math.max(34,Math.round(fs*2));pk.style.setProperty('--rh',Q.rh+'px');pk.style.setProperty('--hh',Q.hh+'px');
 let y=0;Q.y=[];Q.n=[];
 pkl.innerHTML=A.map(a=>{if(a.h){y+=Q.hh;return`<h3>${esc(chT(a.h))}</h3>`}
  Q.y.push(y);Q.n.push(a.n);y+=Q.rh;let t=((a.c?a.c+' ':'')+a.t).replace(/\n/g,' ');
  if(ts.length){const g=fold(t),i=Math.min(...ts.map(x=>g.indexOf(x)).filter(i=>i>=0)),s=Math.max(0,i-4);t=t.slice(s,s+70);t=(s?'…':'')+paint(t,find(fold(t),ts))}else t=esc(t.trimStart().slice(0,60));
  return`<a href="#law-${o.p}-${a.n}" tabindex="-1" data-n="${a.n}"${a.n===Q.cur?' aria-current="location"':''}><b>${artShow(a.n)}</b><span>${t}</span></a>`}).join('')||'<p class="load">沒有符合的條文</p>';
 Q.h=y;$('#pkn').textContent=f&&Q.n.length?`符合 ${Q.n.length} 條`:'';
 const k=Math.max(0,f?0:Q.n.indexOf(Q.cur)),r=pkRow(k);if(r)r.tabIndex=0;pkl.scrollTop=k?Math.max(0,Q.y[k]-Q.hh-Q.rh):0;
 pkRail(!f&&Q.n.length>40);return r}
const pkRow=i=>$$('a',pkl)[i];
const pkAt=y=>{let a=0,b=Q.y.length-1;while(a<b){const m=(a+b)>>1;if(Q.y[m]+Q.rh>y)b=m;else a=m+1}return a};
function pkRail(on){rail.hidden=!on;if(!on)return;const H=rail.clientHeight||400,k=Math.max(4,Math.min(18,Math.floor(H/34))),mx=Math.max(0,Q.h-pkl.clientHeight);let o='',l='';for(let i=0;i<k;i++){const n=i===k-1?Q.n[Q.n.length-1]:Q.n[pkAt(mx*i/(k-1)+Q.hh)],t=n.split('-')[0];o+=`<span>${t===l?'·':t}</span>`;l=t}rail.innerHTML='<i></i>'+o;pkSync()}
const pkSync=()=>{const i=$('i',rail),mx=pkl.scrollHeight-pkl.clientHeight;if(i&&!rail.hidden)i.style.top=(mx>0?pkl.scrollTop/mx:0)*100+'%'};
function pkPlace(){const s=pk.style;if(innerWidth<760){s.left=s.top=s.width=s.height='';return}
 const r=$('#pb').getBoundingClientRect(),h=Math.min(640,innerHeight-24),t=Math.max(12,Math.min(r.top-54,innerHeight-h-12));s.left=r.left+'px';s.width=Math.max(380,r.width)+'px';s.top=t+'px';s.height=h+'px'}
function pkOpen(){if(!G.o||pk.open)return;Q.cur=curArt();$('#pkt').textContent=lname(G.o.n);$('#li').value='';pk.classList.remove('ty');pkPlace();
 if(pk.showModal)pk.showModal();else pk.setAttribute('open','');document.documentElement.classList.add('lock');
 const r=pkRows('');if(touch())r&&r.focus({preventScroll:true});else $('#li').focus()}
function pkClose(){if(!pk.hasAttribute('open'))return;if(pk.close)pk.close();else pk.removeAttribute('open');pkOff()}
const pkOff=()=>{document.documentElement.classList.remove('lock');bub.hidden=true};
pk.addEventListener('close',pkOff);
pk.addEventListener('click',e=>{if(e.target===pk)pkClose()});
let pkT;$('#li').addEventListener('input',()=>{clearTimeout(pkT);pkT=setTimeout(()=>pk.hasAttribute('open')&&pkRows($('#li').value),90)});
$('#li').addEventListener('focus',()=>pk.classList.toggle('ty',touch()));$('#li').addEventListener('blur',()=>pk.classList.remove('ty'));
pkl.addEventListener('touchmove',()=>{if(document.activeElement===$('#li'))$('#li').blur()},{passive:true});
pkl.addEventListener('scroll',pkSync,{passive:true});
const railGo=e=>{const r=rail.getBoundingClientRect(),p=Math.max(0,Math.min(1,(e.clientY-r.top-12)/Math.max(1,r.height-24))),y=p*(pkl.scrollHeight-pkl.clientHeight);pkl.scrollTop=y;bub.textContent=artShow(p>.995?Q.n[Q.n.length-1]:Q.n[pkAt(y+Q.hh)]);bub.hidden=false;bub.style.top=p*100+'%'};
rail.addEventListener('pointerdown',e=>{e.preventDefault();Q.dr=1;try{rail.setPointerCapture(e.pointerId)}catch(x){}if(document.activeElement===$('#li')&&touch())$('#li').blur();railGo(e)});
rail.addEventListener('pointermove',e=>{if(Q.dr)railGo(e)});
for(const t of['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(t,()=>{Q.dr=0;bub.hidden=true});
pk.addEventListener('keydown',e=>{const L=$$('a',pkl);if(!L.length)return;const i=L.indexOf(document.activeElement),inp=document.activeElement===$('#li');let k=-1;
 if(e.key==='ArrowDown')k=inp?Math.max(0,L.findIndex(a=>a.tabIndex===0)):i<0?-1:Math.min(L.length-1,i+1);
 else if(i>=0){if(e.key==='ArrowUp')k=i-1;else if(e.key==='Home')k=0;else if(e.key==='End')k=L.length-1;else if(e.key==='PageDown')k=Math.min(L.length-1,i+8);else if(e.key==='PageUp')k=Math.max(0,i-8);if(e.key==='ArrowUp'&&!i){e.preventDefault();$('#li').focus();return}}
 if(k<0)return;e.preventDefault();L.forEach(a=>{if(a.tabIndex===0)a.tabIndex=-1});L[k].tabIndex=0;L[k].focus({preventScroll:true});const y=Q.y[k],h=pkl.clientHeight;if(y<pkl.scrollTop+Q.hh)pkl.scrollTop=y-Q.hh;else if(y+Q.rh>pkl.scrollTop+h)pkl.scrollTop=y+Q.rh-h});
addEventListener('resize',()=>{if(pk.hasAttribute('open')&&$('#pb')){pkPlace();if(!rail.hidden)pkRail(true)}});
/* ---------- 裁判 ---------- */
function cases(){title('釋字・憲判字');nav('cases');const f=P.cf||'p',ds=I.dec,g=[['p','憲判字',d=>d[0][0]==='p'],...[[600,813],[400,599],[200,399],[1,199]].map(([a,b])=>['j'+a,`釋字 ${a}–${b}`,d=>d[0][0]==='j'&&+d[0].slice(1)>=a&&+d[0].slice(1)<=b])],c=g.find(x=>x[0]===f)||g[0];
 main.innerHTML=`<div class="hd"><h1>釋字・憲判字</h1><p class="note">釋字第 1 號到第 813 號，憲判字 60 件。上面的搜尋框可以直接打號碼，例如 748 或 111憲判4。</p></div><div class="chips">${g.map(x=>`<button type="button" data-cf="${x[0]}" aria-pressed="${x===c}">${x[1]}</button>`).join('')}</div><div class="jt">${ds.filter(c[2]).reverse().map(d=>`<a href="#${dhash(d[0])}"><b>${dname(d[0]).replace('第 ','<wbr>').replace(' 號','').replace(' 年','年').replace('釋字','釋字 ').replace('憲判字','憲判字 ')}<small>${tw(d[1])}</small></b><span>${d[2]?`<b>${esc(d[2])}</b>`:''}${esc((d[4]||'').slice(0,110))}${(d[4]||'').length>110?'…':''}</span></a>`).join('')}</div>`;scrollTo(0,0)}
const RX=/釋字第\s*([\d○〇Ｏ０-９零一二三四五六七八九十百]+(?:[、及]第?[\d○〇Ｏ０-９零一二三四五六七八九十百]+(?=[、及號]))*)\s*號((?:[、及與]第?[\d○〇Ｏ０-９零一二三四五六七八九十百]+號)*)/g;
function links(t,self){const r=[];for(const m of t.matchAll(RX)){const s=m[0];for(const x of s.matchAll(/[\d○〇Ｏ０-９零一二三四五六七八九十百]+/g)){const n=cnn(x[0]);if(n>=1&&n<=813&&'j'+n!==self)r.push([m.index+x.index,m.index+x.index+x[0].length,'#j-'+n])}}return r}
async function decPage(i){const d=I.di[i];if(!d)return lost('找不到這件裁判。');const my=seq;nav('cases');title(dname(i));main.innerHTML='<p class="load">載入中…</p>';const o=(await get(d[3]))[i];if(my!==seq)return;
 const ts=pend?terms(pend):[];pend='';const p=o.i[0]==='p',k=I.dec.indexOf(d),pv=I.dec[k-1],nx=I.dec[k+1];
 const par=(L,H,c1,c2,num)=>L.map((t,j)=>`<p>${num?`<span class="pn">【${j+1}】</span>`:''}${paint(t,[...H.filter(h=>h[0]===j).map(h=>[h[1],h[2],h[3]==='A'?c1:c2]),...links(t,i),...find(fold(t),ts)])}</p>`).join('');
 main.innerHTML=`<article class="col${P.nh?' nohl':''}" id="dec"><header class="hd"><h1>${esc(o.n)}${o.t&&!o.t.includes('憲判字')?`<br><span style="font-size:.72em">${esc(o.t)}</span>`:''}</h1><div class="meta"><span>${twl(o.d)}</span><a href="${esc(o.u)}" target="_blank" rel="noopener">官方頁面 ↗</a></div></header>
 <div class="lg"><mark class="ha">結論</mark><mark class="hb">理由、標準</mark><button type="button" class="btn" data-nh aria-pressed="${!P.nh}">${P.nh?'顯示重點顏色':'關掉重點顏色'}</button></div><p class="note">顏色是本站挑選後加上的，不是${p?'憲法法庭':'大法官'}標的，文字都是原文。${o.g.length?'理由書裡顏色較淡的句子，是程式依相同字句自動對出來的。':''}</p>
 ${o.q.length?`<section class="sec"><h2>${p?'案由':'爭點'}</h2>${o.q.map(x=>`<p>${paint(x,find(fold(x),ts))}</p>`).join('')}</section>`:''}
 <section class="sec"><h2>${p?'主文':'解釋文'}</h2>${par(o.m,o.h,'ha','hb')}</section>
 ${o.r.length?`<section class="sec"><h2>${p?'理由':'理由書'}</h2>${par(o.r,o.g,'ga','gb',o.seg)}</section>`:'<p class="note" style="padding-top:18px">來源沒有理由書。</p>'}
 ${o.f.length?`<section class="sec"><h2>相關法令</h2><p class="note">${o.fa?'這件還查不到官方的相關法令清單，下面是裁判本文裡提到的法條。':'照官方清單列出。'}條號是裁判當時的，後來可能改過。</p><ul>${o.f.map(x=>`<li>${x[1]?`<a href="${lawHash(x[1],x[2][0])}">${esc(x[0])}</a>`:esc(x[0])}</li>`).join('')}</ul></section>`:''}
 <div class="pn2">${pv?`<a class="btn" href="#${dhash(pv[0])}">← ${dname(pv[0])}</a>`:'<i></i>'}${nx?`<a class="btn" href="#${dhash(nx[0])}">${dname(nx[0])} →</a>`:''}</div></article>`;
 const f=ts.length&&$('.f',main);if(f)f.scrollIntoView({block:'center'});else scrollTo(0,0)}
/* ---------- 搜尋 ---------- */
const snip=(t,f,ts,w=64)=>{let i=Infinity;for(const x of ts){const k=f.indexOf(x);if(k>=0&&k<i)i=k}if(i===Infinity)i=0;const a=Math.max(0,i-22),b=Math.min(t.length,a+w*2),s=t.slice(a,b).replace(/\n/g,' ');return(a?'…':'')+paint(s,find(fold(s),ts))+(b<t.length?'…':'')};
async function search(q){const my=seq;title('搜尋 '+q);nav('');$('#q').value=q;const ts=terms(q),r=parse(q),sc=S.sc;
 let top='';for(const l of r.art&&S.na!==q?r.laws:[])top+=`<a class="go" href="${lawHash(l[0],...r.art)}"><span>${esc(l[1])} ${artCite(r.art[0])}${r.art[1]?`第${r.art[1]}項`:''}${r.art[2]?`第${r.art[2]}款`:''}</span><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></a>`;
 for(const i of r.dec)top+=`<a class="go" href="#${dhash(i)}"><span>${dname(i)}<small>${esc(I.di[i][2]||(I.di[i][4]||'').slice(0,40))}</small></span><svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></a>`;
 main.innerHTML=`<div class="res">${top}${!r.art&&r.laws.length?`<h2>法規名稱</h2><div class="laws">${r.laws.map(lawRow).join('')}</div>`:''}<div class="chips" style="padding-top:20px">${[['','全部'],['l','法條'],['d','釋字・憲判字']].map(x=>`<button type="button" data-sc="${x[0]}" aria-pressed="${sc===x[0]}">${x[1]}</button>`).join('')}</div><p class="note" id="st" role="status">搜尋全文中…</p><div id="rl"></div><div id="rd"></div></div>`;scrollTo(0,0);
 const ps=I.packs.map(p=>p[0]).filter(p=>!sc||p[0]===sc),L=[],D=[];let done=0,fail=0,na=0;
 const paintR=fin=>{if(my!==seq)return;L.sort((a,b)=>a.k-b.k);D.sort((a,b)=>b.s-a.s||b.k-a.k);na=L.reduce((s,x)=>s+x.h.length,0);
  $('#st').textContent=fin?(na||D.length?`找到法條 ${na} 條、釋字和憲判字 ${D.length} 件。`:'全文裡沒有找到這些字。換個寫法，或少打幾個字試試。')+(fail?'有一部分資料沒有載入，結果可能不完整，請重新搜尋。':''):`搜尋全文中… ${done}／${ps.length}`;
  const one=x=>x.h.slice(0,x.all?999:3).map(a=>`<a class="hit" data-s href="${lawHash(x.l[0],a.n)}"><b>${artCite(a.n)}</b><span>${snip(a.t,fold(a.t),ts)}</span></a>`).join('')+(x.h.length>3&&!x.all?`<button type="button" class="more" data-all="${x.l[0]}">再看 ${x.h.length-3} 條</button>`:'');
  const nl=S.ml?L.length:25,nd=S.md?D.length:20;
  $('#rl').innerHTML=L.length?`<h2>法條</h2>${L.slice(0,nl).map(x=>`<h3><a href="#law-${x.l[0]}">${esc(x.l[1])}</a> <small>${x.h.length} 條</small></h3>${one(x)}`).join('')}${L.length>nl?`<button type="button" class="more" data-ml>再看其他 ${L.length-nl} 部法規</button>`:''}`:'';
  $('#rd').innerHTML=D.length?`<h2 style="margin-top:30px">釋字・憲判字</h2>${D.slice(0,nd).map(x=>`<a class="hit" data-s href="#${dhash(x.i)}"><b>${dname(x.i)}</b>${esc(I.di[x.i][2]&&x.i[0]==='j'?I.di[x.i][2]:'')}<br><span>${x.w}</span></a>`).join('')}${D.length>nd?`<button type="button" class="more" data-md>再看 ${D.length-nd} 件</button>`:''}`:''};
 S.L=L;S.paint=()=>paintR(true);
 const run=async p=>{try{const o=await get(p);if(my!==seq)return;const T=S.f[p]||(S.f[p]=p[0]==='l'?Object.values(o).map(l=>({l,a:l.a.filter(a=>a.n).map(a=>[a,fold(a.t+(a.c?'\n'+a.c:''))])})):Object.values(o).map(d=>[d,[fold(d.q.join('\n')+'\n'+d.t),d.m.map(fold),d.r.map(fold)]]));
   if(p[0]==='l')for(const {l,a} of T){const h=a.filter(x=>ts.every(t=>x[1].includes(t))).map(x=>x[0]);if(h.length)L.push({l:I.laws.find(x=>x[0]===l.p),h,k:I.laws.findIndex(x=>x[0]===l.p)})}
   else for(const [d,[qf,mf,rf]] of T){const all=qf+'\n'+mf.join('\n')+'\n'+rf.join('\n');if(!ts.every(t=>all.includes(t)))continue;let w='',s=0,j=mf.findIndex(x=>ts.every(t=>x.includes(t)));if(j>=0){s=3;w=snip(d.m[j],mf[j],ts)}else if(ts.every(t=>qf.includes(t))){s=2;const x=d.q.join(' ')||d.t;w=snip(x,fold(x),ts)}else{j=rf.findIndex(x=>ts.every(t=>x.includes(t)));if(j<0)j=rf.findIndex(x=>ts.some(t=>x.includes(t)));if(j>=0)w=snip(d.r[j],rf[j],ts);else{j=mf.findIndex(x=>ts.some(t=>x.includes(t)));w=j>=0?snip(d.m[j],mf[j],ts):''}}D.push({i:d.i,s,w,k:I.dec.indexOf(I.di[d.i])})}
  }catch(e){fail++}done++;const t=Date.now();if(done===ps.length||t-(S.t||0)>350){S.t=t;paintR(done===ps.length)}};
 if(!ts.length){$('#st').textContent='請輸入要找的字。';return}
 const qv=[...ps];await Promise.all(Array.from({length:6},async()=>{while(qv.length&&my===seq){await run(qv.shift());await new Promise(r=>setTimeout(r))}}));paintR(true)}
const S={sc:'',f:{},ml:0,md:0,L:[]};
/* ---------- 說明 ---------- */
/* 沒收錄的法規：官方全文頁 */
const OFF={'土地法第三十四條之一執行要點':'https://glrs.moi.gov.tw/LawContent.aspx?id=FL003068','辦理民事訴訟事件應行注意事項':'https://legal.judicial.gov.tw/FLAW/dat02.aspx?lsid=FL001384','辦理強制執行事件應行注意事項':'https://legal.judicial.gov.tw/FLAW/dat02.aspx?lsid=FL001393','法官倫理規範':'https://legal.judicial.gov.tw/FLAW/dat02.aspx?lsid=FL063897','律師倫理規範':'https://www.twba.org.tw/regulation/morale/65bfe5e5-1a32-47db-b2b2-3783369c8e60','檢察官倫理規範':'https://mojlaw.moj.gov.tw/LawContent.aspx?LSID=FL063886'};
function about(){title('說明');nav('about');const n=I.laws.reduce((s,l)=>s+l[6],0),cv=I.laws.filter(l=>l[3]==='公約');
 main.innerHTML=`<div class="about col"><div class="hd"><h1>說明</h1></div>
 <h2>收錄範圍</h2><p>三本市面上的小六法目錄合起來有 ${I.laws.length+I.missing.length} 種法規，這裡收錄 ${I.laws.length} 種的全文，共 ${n.toLocaleString()} 條；另有釋字第 1 號到第 813 號，以及憲判字 60 件（111 年憲判字第 1 號到 115 年憲判字第 8 號）。</p><ul>${Object.values(I.books).map(b=>`<li>${esc(b)}</li>`).join('')}</ul>
 <p>下面 ${I.missing.length} 種在小六法目錄裡，但這次的資料來源沒有全文，所以沒有收錄。有連結的可以點到官方網站看：</p><ul>${I.missing.map(m=>`<li>${OFF[m[0]]?`<a href="${OFF[m[0]]}" target="_blank" rel="noopener">${esc(m[0])}</a>`:esc(m[0])+'（還沒找到官方全文頁）'}</li>`).join('')}</ul>
 <h2>離線使用</h2><p id="off" role="status"></p><p>第一次打開時會把全部法規和裁判存進裝置，大約下載 4 MB。官方網站的連結和附件還是要有網路。</p>
 <h2>資料來源和日期</h2><ul><li>法規：法務部「全國法規資料庫」開放資料（政府資料開放授權條款第 1 版），資料日期 ${twl(I.date)}，經 GitHub 上的 <a href="https://github.com/kong0107/mojLawSplitJSON" target="_blank" rel="noopener">mojLawSplitJSON</a> 取得。</li><li>釋字：司法院大法官解釋，經 <a href="https://github.com/kong0107/jyi" target="_blank" rel="noopener">jyi</a> 取得，解釋文另外和 <a href="https://github.com/lawchat-oss/mcp-taiwan-legal-db" target="_blank" rel="noopener">mcp-taiwan-legal-db</a> 全部比對過。</li><li>憲判字：憲法法庭判決，經 <a href="https://github.com/kong0107/cons.judicial" target="_blank" rel="noopener">cons.judicial</a> 取得，主文以同樣方式比對過 58 件。</li><li>公約 ${cv.length} 部：中文本經 <a href="https://github.com/lawchat-oss/open-treaties" target="_blank" rel="noopener">open-treaties</a> 取得，各部的原始出處寫在該頁。</li></ul><p>法規修正後，這裡要重新整理資料才會更新。正式內容以<a href="https://law.moj.gov.tw/" target="_blank" rel="noopener">全國法規資料庫</a>和<a href="https://cons.judicial.gov.tw/" target="_blank" rel="noopener">憲法法庭</a>公布的為準。</p>
 <h2>項、款、目怎麼標</h2><p>法規文字完全照原文，前面的「第1項」「第2款」「第3目」是依原文的分段和編號加上的標示，分法照<a href="#law-A0030133-8">中央法規標準法第 8 條</a>。只有一項的條文，引用時不寫第 1 項，所以不標「第1項」，底下的款和目照樣標。含表格的條文不標。</p><p>點標示可以複製那一項或那一款，連同出處。</p>
 <h2>重點顏色怎麼來</h2><p>解釋文和主文裡的 <mark class="ha">結論</mark> 和 <mark class="hb">理由、標準</mark>，是由 AI 逐件讀過原文後挑出來的，只加顏色，沒有改字，也不是法院標的。理由書裡 <mark class="ga">較淡的顏色</mark>，是程式把含有相同字句的句子對出來的，沒有逐句讀過。考試或引用時請看全文。</p>
 <h2>相關裁判怎麼來</h2><p>依官方網站每件裁判的「相關法令」清單，反過來列在法條下面。清單上的條號是裁判當時的條號，法規後來改過時，可能對不上現在的條文。</p></div>`;scrollTo(0,0);offNote()}
/* ---------- 路由 ---------- */
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h},title=t=>{document.title=t?t+'｜小六法隨身查':'小六法隨身查'},nav=t=>$$('.tabs a').forEach(a=>a.dataset.t===t?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
const lost=t=>{main.innerHTML=`<p class="load">${t}<br><a href="#home">回到法規清單</a></p>`};
function toc(on){const t=$('#toc');if(!t)return;t.classList.toggle('open',on);$('.scrim')?.remove();if(on){const s=document.createElement('div');s.className='scrim';s.dataset.x='toc';document.body.append(s);$('.ib',t).focus()}}
async function route(){let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(e){}seq++;toc(false);pkClose();$('#pop').hidden=true;let m;
 if(h!=='search'&&!h.startsWith('search')){$('#q').value=h==='home'||!h?$('#q').value:''}
 try{if(m=h.match(/^law-([A-Z]\d{7})(?:-(\d+(?:-\d+)*))?((?:-[plkms]\d+)*)$/))await lawPage(m[1],m[2],m[3]);
  else if(m=h.match(/^([jp])-(\d+(?:-\d+)?)$/)){G.p='';await decPage(m[1]+m[2])}
  else if(h==='cases'){G.p='';cases()}else if(h==='about'){G.p='';about()}
  else if(h==='search'&&S.q){G.p='';await search(S.q)}
  else if(m=h.match(/^cat-(\d+)$/)){if(!$('#cat-0')){G.p='';home()}$('#cat-'+m[1])?.scrollIntoView({block:'start'})}
  else{G.p='';home();$('#q').value='';scrollTo(0,0)}
 }catch(e){console.error(e);main.innerHTML='<p class="load">資料沒有載入成功。<button type="button" class="more" data-re>再試一次</button></p>'}}
let tt;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2200)};
async function copy(t,msg){let ok=0;try{await navigator.clipboard.writeText(t);ok=1}catch(e){const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch(e){}a.remove()}toast(ok?msg:'這個瀏覽器不讓網頁複製，請長按文字選取。')}
$('#qf').addEventListener('submit',e=>{e.preventDefault();const q=$('#q').value.trim();if(!q||!I)return;$('#q').blur();const r=parse(q);S.q=q;S.ml=S.md=0;
 if(r.art&&r.laws.length){const l=r.laws[0],n=names(q.replace(/[\d第條条].*$/,''));if(n[0]&&(n[0][0]>45||n.length===1)){get(l[5]).then(o=>{if(o[l[0]].a.some(a=>a.n===r.art[0]))go(lawHash(l[0],...r.art).slice(1));else{S.na=q;toast(`${l[1]}沒有${artCite(r.art[0])}`);go('search')}}).catch(()=>go('search'));return}}
 if(/^[a-z]\d{7}$/i.test(q)&&r.laws.length)return go('law-'+r.laws[0][0]);
 if(r.dec.length===1&&!/^\d+$/.test(q))return go(dhash(r.dec[0]));
 go('search')});
document.addEventListener('submit',e=>{if(e.target.id==='lf'){e.preventDefault();const v=$('#li').value;$('#li').blur();pkClose();lawFind(v)}});
document.addEventListener('click',e=>{const t=e.target,c=s=>t.closest(s);let b;
 if(!c('.pop')&&!c('#aa'))$('#pop').hidden=true;
 if(b=c('.lab')){const ln=b.closest('.ln'),a=b.closest('.art'),o=G.o||{};const L=[ln];let n=ln.nextElementSibling;const lv=+ln.className.match(/l(\d)/)[1];while(n&&(+n.className.match(/l(\d)/)[1]>lv||!$('.lab',n)&&!n.id)){L.push(n);n=n.nextElementSibling}
  const cite=lname(o.n)+artCite(a.dataset.n)+b.dataset.c;copy(cite+'\n'+L.map(x=>$('p',x).textContent).join('\n'),'已複製 '+cite)}
 else if(b=c('[data-cp]')){const a=G.o.a.find(a=>a.n===b.dataset.cp);copy(lname(G.o.n)+artCite(a.n)+'\n'+a.t,'已複製 '+lname(G.o.n)+artCite(a.n))}
 else if(b=c('[data-j]')){const a=b.closest('.art'),x=$('.jl',a);if(x){x.remove();b.setAttribute('aria-expanded','false');return}b.setAttribute('aria-expanded','true');a.insertAdjacentHTML('beforeend',`<div class="jl">${G.o.j[b.dataset.j].slice().reverse().map(i=>`<a href="#${dhash(i)}">${dname(i)}</a>`).join('')}<p>依官方的相關法令清單列出，條號以裁判當時為準。</p></div>`)}
 else if(c('#pb'))pkOpen();else if(c('[data-x="pk"]'))pkClose();
 else if(c('[data-toc]'))toc(true);else if(c('[data-x="toc"]'))toc(false);
 else if(c('[data-clr]')){const p=G.p;G.p='';go('law-'+p)}
 else if(b=c('[data-cf]')){P.cf=b.dataset.cf;save();cases()}
 else if(b=c('[data-sc]')){S.sc=b.dataset.sc;seq++;search(S.q)}
 else if(b=c('[data-all]')){S.L.find(x=>x.l[0]===b.dataset.all).all=1;S.paint()}
 else if(c('[data-ml]')){S.ml=1;S.paint()}else if(c('[data-md]')){S.md=1;S.paint()}
 else if(b=c('[data-nh]')){P.nh=P.nh?0:1;save();$('#dec').classList.toggle('nohl',!!P.nh);b.textContent=P.nh?'顯示重點顏色':'關掉重點顏色';b.setAttribute('aria-pressed',!P.nh)}
 else if(c('[data-re]'))start();
 else if(b=c('#aa')){const p=$('#pop');p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden);setPop()}
 else if(b=c('[data-fs]')){P.fs=Math.max(14,Math.min(26,(P.fs||17)+ +b.dataset.fs));document.documentElement.style.setProperty('--fs',P.fs+'px');save();setPop()}
 else if(b=c('[data-th]')){P.theme=b.dataset.th;if(P.theme)document.documentElement.dataset.reader=P.theme;else delete document.documentElement.dataset.reader;barColor(P.theme);save();setPop()}
 else if(b=c('a[href^="#"]')){if(b.closest('#pk'))pkClose();if(b.hasAttribute('data-s'))pend=S.q;if(b.id==='skip'){e.preventDefault();main.focus();return}if(b.getAttribute('href')===location.hash){e.preventDefault();route()}if(b.closest('#toc'))toc(false)}});
const setPop=()=>{$('#fsv').textContent=P.fs||17;$$('[data-th]').forEach(b=>b.setAttribute('aria-pressed',(P.theme||'')===b.dataset.th))};
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!pk.showModal)pkClose();toc(false);$('#pop').hidden=true}if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$('#q').focus()}});
addEventListener('hashchange',route);
async function start(){try{I=await get('index');[...I.fold[0]].forEach((c,i)=>FM.set(c,I.fold[1][i]));I.di={};I.dec.forEach(d=>I.di[d[0]]=d);route()}catch(e){main.innerHTML='<p class="load">資料沒有載入成功。<button type="button" class="more" data-re>再試一次</button></p>'}}
start();
/* ---------- 離線 ---------- */
const SW=navigator.serviceWorker;let offP='',offBad=0;
const offNote=()=>{const e=$('#off'),h=$('#offh'),ok=SW&&SW.controller;
 if(e)e.textContent=!SW?'這個瀏覽器不支援離線使用。':ok?'離線資料已存在這台裝置上，沒有網路也能查。':offBad?'離線資料沒有存好。請確認有網路，關掉後重新打開。':'離線資料還沒存好。請保持連線，讓這個網站開著一下。';
 if(h){h.textContent=!SW?'這個瀏覽器不支援離線':ok?'✓ 可離線使用':offBad?'離線資料沒存好，請重新打開':'離線資料下載中'+offP;h.classList.toggle('ok',!!ok)}};
if(SW)addEventListener('load',async()=>{const first=!SW.controller;let swap=false;
 SW.addEventListener('controllerchange',()=>{if(swap){location.reload();return}offNote();if(first)toast('離線資料已存好，沒有網路也能查')});
 SW.addEventListener('message',e=>{if(e.data&&e.data.all){offP=` ${e.data.n}/${e.data.all}`;offNote()}});SW.startMessages();
 try{const r=await SW.register('sw.js');
  const w=r.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='redundant'&&!SW.controller){offBad=1;offNote()}});
  /* 上次抓好的新版，在剛打開時換上；使用途中不換 */
  if(r.waiting&&r.active){swap=true;r.waiting.postMessage('skip')}
  /* 使用途中抓好新版：只提示，由使用者決定何時換 */
  const up=$('#up'),show=()=>{if(r.waiting&&r.active&&!swap)up.hidden=false},watch=w=>{if(w)w.addEventListener('statechange',()=>{if(w.state==='installed')show()})};
  watch(r.installing);r.addEventListener('updatefound',()=>watch(r.installing));
  $('#upgo').addEventListener('click',()=>{if(!r.waiting){location.reload();return}swap=true;$('#upgo').textContent='更新中…';r.waiting.postMessage('skip')});
  $('#upx').addEventListener('click',()=>{up.hidden=true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})});
  if(matchMedia('(display-mode:standalone)').matches)navigator.storage?.persist?.().catch(()=>{});
 }catch(e){console.warn(e);offBad=1;offNote()}});
