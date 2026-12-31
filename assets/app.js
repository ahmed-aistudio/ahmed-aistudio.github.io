{
const R=document.documentElement,L=R.lang==="en"?"en":"ar",BASE=R.dataset.base||"";
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const U={
 ar:{ads:"إعلانات بالذكاء الاصطناعي",brand:"هوية بصرية",edit:"مونتاج",real:"مشروع حقيقي",product:"منتج حقيقي",concept:"مشروع تصوري",before:"قبل",after:"بعد",
  all:n=>"شاهد كل الصور ("+n+")",want:"أريد مثل هذا لمنتجي",link:"نسخ رابط المشروع",copied:"نُسخ رابط المشروع، أرسله لمن تريد.",
  pairs:n=>n+" مقارنات أخرى قبل وبعد",pairsH:"اسحب الخط في كل صورة لترى الفرق",soundOn:"تشغيل الصوت",soundOff:"كتم الصوت",film:"الفيلم الإعلاني",open:"عرض بالحجم الكامل",
  stA:"صورة جوال عادية",stAs:"بدون استوديو، وبدون إضاءة، وبدون مصوّر.",stB:"نفس المنتج.\nعالم آخر.",stBs:"لم يُصوَّر من جديد. هذه صورة الجوال نفسها بعد أن عملت عليها.",hold:"اضغط مطولاً لترى الأصل",go:"انزل وشاهد ما يحدث",stL1:"صورة الجوال الأصلية",stL2:"بعد العمل عليها",
  srcT:"كل شيء بدأ بهذه الصور",srcS:"صور جوال عادية، في يد عادية. أرسل لي مثلها لمنتجك، وأريك ما الذي يمكن أن يصير إليه.",srcB:"أرسل صور منتجي",filmT:"ثم جعلتها تتحرك",adsT:"ثم صارت حملة كاملة",
  forming:"يتكوّن الآن",done:"اكتمل",phone:"صورة الجوال الأصلية",empty:"تُضاف الأعمال قريباً.",prevR:"السابق",nextR:"التالي",
  msg:{general:"السلام عليكم أحمد، شفت موقعك وعندي سؤال.",ad:"السلام عليكم أحمد، عندي منتج وأريد له صوراً وإعلاناً بالذكاء الاصطناعي.",brand:"السلام عليكم أحمد، أريد هوية بصرية وشعاراً لعلامتي.",edit:"السلام عليكم أحمد، عندي فيديو وأريد له مونتاج.",
   work:t=>"السلام عليكم أحمد، شفت مشروع «"+t+"» في موقعك، وأريد عملاً بنفس المستوى لمنتجي.",
   name:n=>"السلام عليكم أحمد، اسم علامتي «"+n+"». جرّبته في موقعك، وأريد صوراً وإعلانات احترافية لمنتجاتي.",
   tag:n=>" (اسم علامتي: «"+n+"»)"}},
 en:{ads:"AI ads",brand:"Brand identity",edit:"Editing",real:"Real project",product:"Real product",concept:"Concept project",before:"Before",after:"After",
  all:n=>"See all "+n+" pictures",want:"I want this for my product",link:"Copy project link",copied:"Project link copied. Send it to anyone.",
  pairs:n=>n+" more before & after",pairsH:"Drag the line on each picture to see the difference",soundOn:"Turn sound on",soundOff:"Mute",film:"Ad film",open:"View full size",
  stA:"An ordinary phone photo",stAs:"No studio. No lighting. No photographer.",stB:"Same product.\nAnother world.",stBs:"It was never photographed again. This is the same phone photo after I worked on it.",hold:"Press and hold to see the original",go:"Scroll and watch what happens",stL1:"Original phone photo",stL2:"After my work",
  srcT:"It all started with these photos",srcS:"Ordinary phone photos, in an ordinary hand. Send me yours, and I will show you what your product can become.",srcB:"Send my product photos",filmT:"Then I made it move",adsT:"Then it became a campaign",
  forming:"Forming now",done:"Complete",phone:"Original phone photo",empty:"Work is being added soon.",prevR:"Previous",nextR:"Next",
  msg:{general:"Hi Ahmed, I saw your website and have a question.",ad:"Hi Ahmed, I have a product and would like AI photos and an ad for it.",brand:"Hi Ahmed, I would like a brand identity and logo.",edit:"Hi Ahmed, I have a video that needs editing.",
   work:t=>"Hi Ahmed, I saw your “"+t+"” project on your website and want work at the same level for my product.",
   name:n=>"Hi Ahmed, my brand is called “"+n+"”. I tried it on your website and would like professional photos and ads for my products.",
   tag:n=>" (my brand: “"+n+"”)"}}
}[L];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=s=>!s?"":/^https:\/\//.test(s)?s:BASE+String(s).replace(/^\/+/,"");
const txt=(o,k)=>o[k+"_"+L]||o[k+"_ar"]||o[k+"_en"]||"";
const nm=w=>(L==="en"&&w.title_en)||w.title||"";
const slug=w=>"w-"+String(w.slug||w.title_en||w.title||"").trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-+|-+$/g,"");
const cats=w=>[].concat(w.category||[]).filter(c=>U[c]);
const $=id=>document.getElementById(id);
const ICON={snd:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path class="w1" d="M15.5 8.5a5 5 0 0 1 0 7"/><path class="w2" d="M18.5 5.5a9 9 0 0 1 0 13"/><path class="x" d="m16 9 6 6m0-6-6 6"/></svg>',
 exp:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',
 lnk:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
 play:'<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'};
let S={},W=[],BN="";
const chs=$("chs");

/* WhatsApp */
function wa(k,arg){
  const n=String(S.whatsapp||"").replace(/\D/g,"");if(!n)return"#contact";
  let m=typeof U.msg[k]==="function"?U.msg[k](arg):(U.msg[k]||U.msg.general);
  if(BN&&k!=="name"&&k!=="general")m+=U.msg.tag(BN);
  return"https://wa.me/"+n+"?text="+encodeURIComponent(m);
}
function wire(){
  document.querySelectorAll("[data-msg]").forEach(a=>{a.href=wa(a.dataset.msg,a.dataset.arg);if(S.whatsapp){a.target="_blank";a.rel="noopener"}});
  document.querySelectorAll("[data-soc]").forEach(a=>{const v=String(S[a.dataset.soc]||"");if(/^https:\/\//.test(v)){a.href=v;a.hidden=false;a.target="_blank";a.rel="noopener me"}else a.hidden=true});
  const m=$("mail");if(m){const e=String(S.email||"");if(/^[^@\s]+@[^@\s]+$/.test(e)){m.textContent=e;m.href="mailto:"+e;m.hidden=false}else m.hidden=true}
}

/* slides: everything a project shows, in order */
function slides(w){
  const a=[];
  if(w.video)a.push({t:"video",src:P(w.video),poster:w.poster?P(w.poster):"",cap:U.film});
  if(w.cover)a.push({t:"img",src:P(w.cover),cap:txt(w,"cover_caption")||nm(w),before:w.before?P(w.before):""});
  (w.gallery||[]).forEach(g=>{if(g&&g.video)a.push({t:"video",src:P(g.video),poster:g.image?P(g.image):"",cap:txt(g,"caption")||U.film});else if(g&&g.image)a.push({t:"img",src:P(g.image),cap:txt(g,"caption")||nm(w),before:g.before?P(g.before):""})});
  const y=String(w.youtube||"").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  if(y)a.push({t:"yt",id:y[1],cap:U.film,src:"https://i.ytimg.com/vi/"+y[1]+"/hqdefault.jpg"});
  return a;
}
const cmpHTML=(s,alt,cls)=>`<div class="cmp ${cls||""}"><img src="${esc(s.before)}" alt="${esc(alt+" — "+U.before)}" loading="lazy"><img class="af" src="${esc(s.src)}" alt="${esc(alt+" — "+U.after)}" loading="lazy"><span class="bar"></span><span class="l1">${U.before}</span><span class="l2">${U.after}</span><input type="range" min="0" max="100" value="50" aria-label="${U.before} / ${U.after}"></div>`;
function mainHTML(s,w){
  const t=esc(nm(w));
  if(s.t==="video")return`<div class="mm vid"><video muted loop playsinline preload="none"${s.poster?` poster="${esc(s.poster)}"`:""} aria-label="${t} — ${U.film}"><source src="${esc(s.src)}" type="video/mp4"></video><button class="ib3 snd" type="button" aria-pressed="false" aria-label="${U.soundOn}">${ICON.snd}</button><button class="ib3 exp" type="button" data-k="0" aria-label="${U.open}">${ICON.exp}</button></div>`;
  if(s.t==="img"&&s.before)return`<div class="mm">${cmpHTML(s,nm(w),"reveal")}<button class="ib3 exp" type="button" data-k="0" aria-label="${U.open}">${ICON.exp}</button></div>`;
  if(s.t==="yt")return`<button class="mm" type="button" data-k="0" aria-label="${t} — ${U.film}"><img src="${esc(s.src)}" alt="" loading="lazy"><span class="pl">${ICON.play}</span></button>`;
  return`<button class="mm" type="button" data-k="0" aria-label="${t} — ${esc(s.cap)}"><img src="${esc(s.src)}" alt="${t}" loading="lazy"></button>`;
}
function tileHTML(s,k,more){
  const inner=s.before?`<img src="${esc(s.src)}" alt="" loading="lazy"><img class="tb" src="${esc(s.before)}" alt="" loading="lazy"><span class="tl1">${U.before}</span><span class="tl2">${U.after}</span>`
   :`<img src="${esc(s.t==="video"?s.poster:s.src)}" alt="" loading="lazy">${s.t!=="img"?`<span class="pl">${ICON.play}</span>`:""}`;
  return`<button class="tl${s.before?" sp":""}" type="button" data-k="${k}" aria-label="${esc(s.cap)}">${inner}${more?`<span class="mo" dir="ltr">+${more}</span>`:""}</button>`;
}
/* story: phone photo -> studio, then the film, then the campaign */
function storyHTML(w,s){
  const g=w.stage,t=nm(w),tx=(k,d)=>esc(txt(g,k)||d),ln=(k,d)=>String(txt(g,k)||d).split("\n").map(x=>`<span>${esc(x)}</span>`).join(" "),src=(w.sources||[]).map(x=>x&&(x.image||x)).filter(Boolean),vid=s[0].t==="video"?s[0]:null;
  const tiles=s.filter(x=>x!==vid&&!x.before),im=tiles.filter(x=>x.t==="img"),mv=tiles.filter(x=>x.t!=="img");
  const top=mv.length&&im.length>1?im.slice(0,-1):im,bot=mv.length&&im.length>1?[...mv,im[im.length-1]]:mv;
  const cell=x=>tileHTML(x,s.indexOf(x),0);
  return`<section class="sx" style="--x:${+g.left||0}%;--w:${+g.width||100}%" data-w="${(+g.width||100)/100}">
  <div class="sx-p">
    <div class="sx-z"><div class="sx-cv"><img class="sx-ph" src="${esc(P(g.before))}" alt="${esc(t+" — "+U.stL1)}"></div></div>
    <div class="sx-w"><div class="sx-i"><div class="sx-cv"><img class="sx-af" src="${esc(P(g.after))}" alt="${esc(t+" — "+U.stL2)}"></div></div></div>
    <span class="sx-l" aria-hidden="true"></span>
    <p class="sx-s" aria-hidden="true"><span>${U.stL1}</span><span>${U.stL2}</span></p>
    <div class="sx-t a"><h4>${ln("before_title",U.stA)}</h4><p>${tx("before_text",U.stAs)}</p><span class="sx-g">${U.go}<i aria-hidden="true">↓</i></span></div>
    <div class="sx-t b"><h4>${ln("after_title",U.stB)}</h4><p>${tx("after_text",U.stBs)}</p><button class="btn sx-h" type="button">${U.hold}</button></div>
  </div></section>
  ${src.length?`<div class="so"><div class="so-i">${src.map(x=>`<img src="${esc(P(x))}" alt="${U.phone}" loading="lazy">`).join("")}</div><div class="so-t"><h4>${U.srcT}</h4><p>${U.srcS}</p><a class="btn btn-blue" data-msg="ad" href="#contact">${U.srcB}</a></div></div>`:""}
  ${vid?`<h4 class="sh">${U.filmT}</h4><div class="sf">${mainHTML(vid,w)}</div>`:""}
  ${tiles.length?`<h4 class="sh">${U.adsT}</h4><div class="sg n${Math.min(top.length,4)}">${top.map(cell).join("")}</div>${bot.length?`<div class="sg mix">${bot.map(cell).join("")}</div>`:""}`:""}`;
}
function bindStage(el){
  const q=c=>el.querySelector(c),pin=q(".sx-p"),z=q(".sx-z"),w=q(".sx-w"),inn=q(".sx-i"),ln=q(".sx-l"),af=q(".sx-af"),h=q(".sx-h"),rtl=R.dir==="rtl"?-1:1,pw=+el.dataset.w;
  let W0=0,H=0,s0=1,top=0,dy=0,on=false,due=false;
  const cl=v=>v<0?0:v>1?1:v;
  function size(){
    W0=pin.clientWidth;H=pin.clientHeight;top=parseFloat(getComputedStyle(pin).top)||0;
    const ar=af.naturalWidth?af.naturalWidth/af.naturalHeight:16/9,cw=Math.max(W0,H*ar),ch=cw/ar,nar=W0<1000;
    el.style.setProperty("--cw",cw+"px");el.style.setProperty("--ch",ch+"px");dy=nar?-H*.09:0;el.style.setProperty("--dy",dy+"px");
    s0=Math.min(1,(nar?.56:.82)*H/ch,(nar?.74:.4)*W0/(cw*pw));draw();
  }
  function draw(){
    due=false;const r=el.getBoundingClientRect(),p=RM?1:cl((top-r.top)/Math.max(1,r.height-H));
    const a=ez(cl(p/.3)),v=ez(cl((p-.3)/.42)),x=rtl*W0*(1-v);
    z.style.transform=`translate3d(0,${(1-a)*(W0<1000?-H*.11-dy:0)}px,0) scale(${s0+(1-s0)*a})`;
    w.style.transform=`translate3d(${x}px,0,0)`;inn.style.transform=`translate3d(${-x}px,0,0)`;
    ln.style.transform=`translate3d(${rtl>0?x:W0+x}px,0,0)`;ln.style.opacity=v>0&&v<1?1:0;
    pin.classList.toggle("go",p>.04);pin.classList.toggle("mid",v>.42);pin.classList.toggle("fin",v>.72);
  }
  const ask=()=>{if(on&&!due){due=true;requestAnimationFrame(draw)}};
  new IntersectionObserver(e=>{on=e[0].isIntersecting;ask()},{rootMargin:"20%"}).observe(el);
  addEventListener("scroll",ask,{passive:true});new ResizeObserver(size).observe(pin);
  if(!af.complete)af.addEventListener("load",size);size();
  const hold=v=>{pin.classList.toggle("hold",v);h.setAttribute("aria-pressed",String(v))};
  h.addEventListener("pointerdown",e=>{h.setPointerCapture(e.pointerId);hold(true)});
  ["pointerup","pointercancel","lostpointercapture","blur"].forEach(n=>h.addEventListener(n,()=>hold(false)));
  h.addEventListener("keydown",e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();hold(true)}});h.addEventListener("keyup",()=>hold(false));
  h.addEventListener("contextmenu",e=>e.preventDefault());
}
function chapter(w,i){
  const s=slides(w),id=slug(w),n=String(i+1).padStart(2,"0"),main=s[0];
  if(!main)return"";
  const tall=w.layout==="tall"||(w.layout!=="wide"&&main.t==="img"&&!!main.before);
  const cap=tall?8:5,rest=s.slice(1),tiles=rest.slice(0,cap),more=rest.length-tiles.length;
  const shown=new Set([main,...tiles]),rail=s.filter(x=>x.before&&!shown.has(x));
  const d=String(txt(w,"deliverables")).split(/[،,·|]/).map(x=>x.trim()).filter(Boolean);
  const k=cats(w).map(c=>`<span>${U[c]}</span>`).join("")+(w.kind==="concept"?`<span class="pill c">${U.concept}</span>`:w.kind==="real"||w.kind==="product"?`<span class="pill r">${U[w.kind]}</span>`:"");
  const nImg=s.filter(x=>x.t==="img").length;
  return`<article class="ch${tall?" tall":""}" id="${esc(id)}" data-i="${i}">
  <header class="ch-h">
    <span class="ch-n" dir="ltr" aria-hidden="true">${n}</span>
    <div class="ch-t"><p class="ch-k">${k}</p><h3>${esc(nm(w))}</h3><p class="ch-s">${esc(txt(w,"summary"))}</p>${d.length?`<ul class="ch-d">${d.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}</div>
    <div class="ch-a"><a class="btn btn-blue" data-msg="work" data-arg="${esc(nm(w))}" href="#contact">${U.want}</a><div class="ch-a2"><button class="btn btn-line" type="button" data-k="0">${U.all(nImg)}</button><button class="ib2 cp" type="button" aria-label="${U.link}" title="${U.link}">${ICON.lnk}</button></div></div>
  </header>
  ${w.stage&&w.stage.after&&w.stage.before?storyHTML(w,s)+"</article>":`<div class="mos m${Math.min(tiles.length,cap)}">${mainHTML(main,w)}${tiles.map((t,j)=>tileHTML(t,j+1,j===tiles.length-1?more:0)).join("")}</div>
  ${rail.length?`<div class="rail-h"><b>${U.pairs(rail.length)}</b><span>${U.pairsH}</span><span class="rn"><button class="ib2" type="button" data-r="-1" aria-label="${U.prevR}">‹</button><button class="ib2" type="button" data-r="1" aria-label="${U.nextR}">›</button></span></div><div class="rail">${rail.map(x=>`<figure class="rc">${cmpHTML(x,x.cap)}<figcaption><span>${esc(x.cap)}</span><button class="ib3" type="button" data-k="${s.indexOf(x)}" aria-label="${U.open}">${ICON.exp}</button></figcaption></figure>`).join("")}</div>`:""}
</article>`}`;
}
function bindCmp(c){
  const r=c.querySelector("input");const f=()=>c.style.setProperty("--p",r.value+"%");
  r.addEventListener("input",()=>{c.dataset.touched=1;f()});f();
}
function reveal(c){
  if(RM||c.dataset.touched)return;const r=c.querySelector("input"),t0=performance.now(),D=2600;
  const path=t=>t<.18?100:t<.62?100-92*ez((t-.18)/.44):8+42*ez((t-.62)/.38);
  (function fr(now){if(c.dataset.touched)return;const t=Math.min(1,(now-t0)/D),v=path(t);r.value=v;c.style.setProperty("--p",v+"%");if(t<1)requestAnimationFrame(fr)})(t0);
}
const ez=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){const p=v.play();if(p)p.catch(()=>{})}else v.pause()}),{threshold:.35});
const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){rio.unobserve(e.target);setTimeout(()=>reveal(e.target),250)}}),{threshold:.55});
function render(){
  if(!W.length){chs.innerHTML=`<p class="empty">${U.empty}</p>`;return}
  chs.innerHTML=W.map(chapter).join("");
  $("idx").innerHTML=W.map((w,i)=>`<a href="#${esc(slug(w))}"><b dir="ltr">${String(i+1).padStart(2,"0")}</b>${esc(nm(w))}</a>`).join("");
  chs.querySelectorAll(".sx").forEach(bindStage);
  chs.querySelectorAll(".cmp").forEach(bindCmp);
  chs.querySelectorAll(".cmp.reveal").forEach(c=>rio.observe(c));
  chs.querySelectorAll(".vid video").forEach(v=>{if(!RM)vio.observe(v)});
  wire();
}
chs.addEventListener("click",e=>{
  const ch=e.target.closest(".ch");if(!ch)return;const i=+ch.dataset.i;
  const k=e.target.closest("[data-k]");if(k){open(i,+k.dataset.k);return}
  const snd=e.target.closest(".snd");if(snd){const v=snd.parentNode.querySelector("video");v.muted=!v.muted;snd.setAttribute("aria-pressed",String(!v.muted));snd.setAttribute("aria-label",v.muted?U.soundOn:U.soundOff);if(!v.muted){const p=v.play();if(p)p.catch(()=>{})}return}
  if(e.target.closest(".vid video")){open(i,0);return}
  const cp=e.target.closest(".cp");if(cp){share(ch.id);return}
  const rn=e.target.closest("[data-r]");if(rn){const r=ch.querySelector(".rail"),dir=L==="ar"?-1:1;r.scrollBy({left:+rn.dataset.r*dir*r.clientWidth*.8,behavior:RM?"auto":"smooth"})}
});
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove("on"),2600)}
function share(id){
  const url=location.origin+location.pathname+"#"+id;
  if(navigator.share&&matchMedia("(pointer:coarse)").matches){navigator.share({url}).catch(()=>{});return}
  (navigator.clipboard?navigator.clipboard.writeText(url):Promise.reject()).then(()=>toast(U.copied),()=>{prompt("",url)});
}

/* lightbox */
const lb=$("lb"),stage=$("stage"),lbT=$("lbT"),lbC=$("lbC");
let cur=[],idx=0,title="",last=null;
function show(){
  const s=cur[idx];
  if(s.t==="img"&&s.before){stage.innerHTML=`<div class="lcmp"><img src="${esc(s.src)}" alt="${esc(title+" — "+U.after)}"><img class="bf" src="${esc(s.before)}" alt="${esc(title+" — "+U.before)}"><span class="bar"></span><span class="l1">${U.before}</span><span class="l2">${U.after}</span><input type="range" min="0" max="100" value="50" aria-label="${U.before} / ${U.after}"></div>`;const c=stage.querySelector(".lcmp"),r=c.querySelector("input"),im=c.querySelector("img");const f=()=>c.style.setProperty("--p",r.value+"%");r.addEventListener("input",f);f();const fit=()=>requestAnimationFrame(()=>fitCmp(c,im));if(im.complete)fit();else im.onload=fit}
  else if(s.t==="img")stage.innerHTML=`<img src="${esc(s.src)}" alt="${esc(title+" — "+s.cap)}">`;
  else if(s.t==="video")stage.innerHTML=`<video src="${esc(s.src)}"${s.poster?` poster="${esc(s.poster)}"`:""} controls autoplay playsinline preload="metadata"></video>`;
  else stage.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${esc(s.id)}?autoplay=1" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  lbT.textContent=title+(s.cap&&s.cap!==title?" · "+s.cap:"");lbC.textContent=(idx+1)+" / "+cur.length;
  $("lbP").hidden=$("lbN").hidden=cur.length<2;
}
function fitCmp(c,im){if(!im.naturalWidth)return;const w=stage.clientWidth,h=stage.clientHeight,k=Math.min(w/im.naturalWidth,h/im.naturalHeight);c.style.width=Math.round(im.naturalWidth*k)+"px";c.style.height=Math.round(im.naturalHeight*k)+"px"}
addEventListener("resize",()=>{const c=stage.querySelector(".lcmp");if(c)fitCmp(c,c.querySelector("img"))});
function open(i,k){const w=W[i];if(!w)return;cur=slides(w);if(!cur.length)return;title=nm(w);idx=Math.min(k||0,cur.length-1);last=document.activeElement;chs.querySelectorAll(".vid video").forEach(v=>v.pause());lb.classList.add("on");show();document.body.style.overflow="hidden";$("lbX").focus()}
function close(){lb.classList.remove("on");stage.innerHTML="";document.body.style.overflow="";if(last)last.focus()}
function step(n){if(cur.length<2)return;idx=(idx+n+cur.length)%cur.length;show()}
$("lbX").addEventListener("click",close);
$("lbP").addEventListener("click",()=>step(-1));
$("lbN").addEventListener("click",()=>step(1));
lb.addEventListener("click",e=>{if(e.target===lb||e.target===stage)close()});
document.addEventListener("keydown",e=>{if(!lb.classList.contains("on"))return;if(e.key==="Escape")close();const rtl=L==="ar";if(e.key==="ArrowLeft")step(rtl?1:-1);if(e.key==="ArrowRight")step(rtl?-1:1)});

/* hero: every work forms from noise, the way AI generates it */
const G={fig:$("gen"),c:$("genC"),still:document.querySelector(".gstill"),fr:[{src:document.querySelector(".gstill").getAttribute("src"),name:"DELMA",id:""}],i:0,ph:null,t0:0,run:true,cache:new Map(),nz:[],W:0,H:0};
G.x=G.c.getContext("2d",{alpha:false});G.buf=document.createElement("canvas");G.bx=G.buf.getContext("2d");
function gLoad(src){let e=G.cache.get(src);if(!e){e={img:new Image(),ok:false,sz:""};e.p=new Promise(r=>{e.img.onload=()=>{e.ok=true;r(e)};e.img.onerror=()=>r(e)});e.img.decoding="async";e.img.src=src;G.cache.set(src,e)}return e.p}
function gSharp(src){
  const e=G.cache.get(src);if(!e||!e.ok)return null;const key=G.W+"x"+G.H;
  if(e.sz!==key){e.cv=e.cv||document.createElement("canvas");e.cv.width=G.W;e.cv.height=G.H;const x=e.cv.getContext("2d"),im=e.img,k=Math.max(G.W/im.naturalWidth,G.H/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;x.drawImage(im,(G.W-w)/2,(G.H-h)/2,w,h);e.sz=key}
  return e.cv;
}
function gSize(){
  const r=G.fig.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.25);
  let w=Math.round(r.width*d),h=Math.round(r.height*d);const m=Math.max(w,h)/1000;if(m>1){w=Math.round(w/m);h=Math.round(h/m)}
  if(w<2||h<2||(w===G.W&&h===G.H))return;G.W=G.c.width=G.buf.width=w;G.H=G.c.height=G.buf.height=h;
  G.nz=[0,1,2].map(()=>{const c=document.createElement("canvas"),nw=Math.ceil(w/2),nh=Math.ceil(h/2);c.width=nw;c.height=nh;const x=c.getContext("2d"),d=x.createImageData(nw,nh),a=d.data;for(let j=0;j<a.length;j+=4){a[j]=Math.random()*255;a[j+1]=Math.random()*255;a[j+2]=Math.random()*255;a[j+3]=255}x.putImageData(d,0,0);return c});
}
function gDraw(src,t){
  const sh=gSharp(src);if(!sh||!G.W)return false;const x=G.x,e=Math.max(0,Math.min(1,t));
  const k=Math.min(1,.022+.978*Math.pow(e,2.4));
  if(k>.985)x.drawImage(sh,0,0);
  else{const bw=Math.max(2,Math.round(G.W*k)),bh=Math.max(2,Math.round(G.H*k));G.bx.imageSmoothingEnabled=true;G.bx.drawImage(sh,0,0,bw,bh);x.imageSmoothingEnabled=true;x.drawImage(G.buf,0,0,bw,bh,0,0,G.W,G.H)}
  const na=Math.pow(1-e,1.15);
  if(na>.004){x.globalAlpha=Math.min(1,na*1.02);x.imageSmoothingEnabled=false;x.drawImage(G.nz[(Math.random()*3)|0],-(Math.random()*6|0),-(Math.random()*6|0),G.W+8,G.H+8);x.globalAlpha=1;x.imageSmoothingEnabled=true}
  return true;
}
const PH={from:1700,up:650,form:2500,hold:2700};
function gPlan(f){return(f.from?["from","upf"]:[]).concat(["form","hold","up"])}
function gCap(state,f,step){
  $("genS").textContent=state;const n=$("genN");n.textContent=f.name;n.href="#"+(f.id||"work");
  $("genK").textContent=step==null?"":step+" / 30";
}
function gStart(fi,first){
  G.i=fi;const f=G.fr[fi];G.plan=gPlan(f);G.pi=0;G.t0=performance.now();
  if(first)G.plan=["hold","up"];
  gLoad(f.src);if(f.from)gLoad(f.from);const nx=G.fr[(fi+1)%G.fr.length];if(nx){gLoad(nx.src);if(nx.from)gLoad(nx.from)}
}
function gTick(now){
  requestAnimationFrame(gTick);if(!G.run||!G.plan)return;if(G.dirty){G.dirty=false;gSize();G.last=""}
  const f=G.fr[G.i],ph=G.plan[G.pi],dur=PH[ph==="upf"?"up":ph],t=(now-G.t0)/dur;
  const need=ph==="from"||ph==="upf"?f.from:f.src,e=G.cache.get(need);
  if(!e||!e.ok){G.t0=now;return}
  const still=ph==="from"||ph==="hold",key=G.i+ph;
  if(still){if(G.last!==key){gDraw(ph==="from"?f.from:f.src,1);gCap(ph==="from"?U.phone:U.done,f,ph==="from"?null:30);G.last=key}}
  else if(now-(G.lf||0)>=32){G.lf=now;G.last=key;
    if(ph==="upf"){gDraw(f.from,1-Math.min(1,t));gCap(U.forming,f,0)}
    else if(ph==="form"){const v=Math.min(1,t);gDraw(f.src,ez(v));gCap(U.forming,f,Math.round(v*30))}
    else if(ph==="up"){gDraw(f.src,1-Math.min(1,t));gCap(U.forming,f,null)}}
  const tot=G.plan.reduce((a,p)=>a+PH[p==="upf"?"up":p],0),done=G.plan.slice(0,G.pi).reduce((a,p)=>a+PH[p==="upf"?"up":p],0)+Math.min(1,t)*dur;
  if(!still||G.lb!==key){G.lb=still?key:"";$("genB").style.transform="scaleX("+(done/tot)+")"}
  G.c.classList.add("on");
  if(t>=1){
    if(ph==="hold"&&!gReady((G.i+1)%G.fr.length)){G.t0=now-dur*.6;return}
    G.pi++;G.t0=now;if(G.pi>=G.plan.length)gStart((G.i+1)%G.fr.length)}
}
function gReady(i){const n=G.fr[i],ok=s=>{const c=G.cache.get(s);return c&&c.ok};if(!n)return true;gLoad(n.src);if(n.from)gLoad(n.from);return ok(n.src)&&(!n.from||ok(n.from))}
function gFrames(){
  const fr=W.map(w=>{const src=w.hero?P(w.hero):w.cover?P(w.cover):"";return src?{src,from:!w.hero&&w.before?P(w.before):"",name:nm(w),id:slug(w)}:null}).filter(Boolean).slice(0,6);
  if(!fr.length)return;const keep=G.fr[0].src;G.fr=fr;if(!fr.some(f=>f.src===keep))fr.unshift({src:keep,name:fr[0].name,id:fr[0].id});
  const c=G.fr.findIndex(f=>f.src===keep);G.i=c<0?0:c;gReady((G.i+1)%G.fr.length);
}
if(RM){G.run=false;gCap(U.done,G.fr[0],null)}
else{
  new IntersectionObserver(es=>{G.run=es[0].isIntersecting;G.last=""},{threshold:.05}).observe(G.fig);
  G.dirty=true;new ResizeObserver(()=>{G.dirty=true}).observe(G.fig);
  gLoad(G.fr[0].src).then(()=>{gStart(0,true);requestAnimationFrame(gTick)});
  if(/[?&]gen=/.test(location.search))window.__gen={seek:(src,t)=>{G.run=false;gSize();return gLoad(src).then(()=>gDraw(src,t))},G};
}
G.fig.addEventListener("click",e=>{if(e.target.closest("a"))return;const f=G.fr[G.i];if(f&&f.id){const el=$(f.id);if(el)el.scrollIntoView({behavior:RM?"auto":"smooth"})}});

/* theme */
const tm=document.querySelector('meta[name="theme-color"]');
function paintTheme(){if(tm)tm.content=R.dataset.theme==="dark"?"#07080c":"#ffffff"}
$("theme").addEventListener("click",()=>{const t=R.dataset.theme==="dark"?"light":"dark";R.dataset.theme=t;try{localStorage.setItem("aas-theme",t)}catch(e){}paintTheme()});
paintTheme();

/* mobile dock */
const dock=$("dock");
new IntersectionObserver(es=>es.forEach(x=>dock.classList.toggle("on",!x.isIntersecting))).observe($("top"));

/* data */
const get=u=>fetch(P(u),{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return r.json()});
Promise.allSettled([get("content/works.json"),get("content/settings.json")]).then(([w,s])=>{
  if(w.status==="fulfilled")W=(w.value.works||[]).filter(x=>x&&x.title);
  if(s.status==="fulfilled")S=s.value||{};
  if(S.photo){const ph=document.querySelector(".ph");if(ph){const im=new Image();im.className="photo";im.alt=L==="ar"?"أحمد":"Ahmed";im.onload=()=>ph.classList.add("has");im.src=P(S.photo);ph.append(im)}}
  render();gFrames();
  const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith("w-")){const el=$(h);if(el)requestAnimationFrame(()=>el.scrollIntoView())}
});
wire();
}
