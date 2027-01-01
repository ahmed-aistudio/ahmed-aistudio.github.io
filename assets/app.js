{
const R=document.documentElement,L=R.lang==="en"?"en":"ar",BASE=R.dataset.base||"";
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const U={
 ar:{ads:"إعلانات بالذكاء الاصطناعي",brand:"هوية بصرية",edit:"مونتاج",real:"مشروع حقيقي",product:"منتج حقيقي",concept:"مشروع تصوري",before:"قبل",after:"بعد",
  all:n=>"شاهد كل الصور ("+n+")",want:"أريد مثل هذا لمنتجي",link:"نسخ رابط المشروع",copied:"نُسخ رابط المشروع، أرسله لمن تريد.",
  pairs:n=>n+" مقارنات أخرى قبل وبعد",pairsH:"اسحب الخط في كل صورة لترى الفرق",soundOn:"تشغيل الصوت",soundOff:"كتم الصوت",film:"الفيلم الإعلاني",open:"عرض بالحجم الكامل",
  hkQ:["أيّهما تشتري؟","وأيّهما تشتهي؟","وأيّهما تلبس؟"],hkFast:t=>`قررت خلال <b>${t}</b> ثانية`,hkSlow:"أخذت وقتك، ومع ذلك اخترتها",hkPhone:"اخترت صورة الجوال!",
  hkWhy:["وعميلك يقرر بهذه السرعة أيضاً. المنتج نفسه في الصورتين، والصورة وحدها تغيّرت.","مرة ثانية: المنتج نفسه، والصورة هي التي أقنعتك."],hkPhoneS:"ذوقك مختلف! المنتج نفسه في الصورتين. جرّب المنتج التالي.",
  hkSame:"المنتج نفسه بصورة الجوال",hkWa:"أريد أن يختار العملاء منتجي",hkNext:"جرّب منتجاً آخر",hkAgain:"أعد التجربة",
  hkEnd:(n,a,f)=>f?`<b>${n}</b> من ${a}. الصورة الاحترافية كل مرة`:`<b>${n}</b> من ${a} للصورة الاحترافية`,hkEndS:t=>`متوسط قرارك ${t} ثانية، ولم تسأل عن السعر ولا الجودة. هكذا يختار عملاؤك كل يوم.`,hkEndM:"المنتجات نفسها في كل مرة. الصورة وحدها كانت تغيّر قرارك.",
  stA:"صورة جوال عادية",stAs:"بدون استوديو، وبدون إضاءة، وبدون مصوّر.",stB:"نفس المنتج.\nعالم آخر.",stBs:"لم يُصوَّر من جديد. هذه صورة الجوال نفسها بعد أن عملت عليها.",hold:"اضغط مطولاً لترى الأصل",go:"انزل وشاهد ما يحدث",stL1:"صورة الجوال الأصلية",stL2:"بعد العمل عليها",
  wlT:"زر واحد يغيّر المشروع كله",wlS:"كل هذه الصور التُقطت بالجوال. اضغط الزر، وشاهدها تتغير واحدة بعد الأخرى.",wlC:"اضغط أي منتج لتقارنه وحده، على راحتك",drag:"اسحب الخط يميناً ويساراً",snd1:"شغّل الموسيقى",snd0:"كتم",wl1:"صور الجوال",wl2:"بعد العمل عليها",
  wdT:"منتج واحد. وكل صورة تقول شيئاً آخر.",wdS:"المنتج لم يتغير، العالم حوله هو الذي تغيّر. اضغط الصورة، ولاحظ كيف يتغير إحساسك به.",wdN:"العالم التالي",wdC:"قارنها بصورة الجوال",pause:"إيقاف التبديل",resume:"تشغيل التبديل",
  scT:"والآن العكس: المكان ثابت، والمنتج يتبدل",scS:"المكان نفسه والضوء نفسه لكل قطعة، فيبدو المتجر كله علامة واحدة. اضغط الصورة لتبدّلها.",scN:"القطعة التالية",cpT:"ومن الصورة إلى الحملة",loT:"والشعار يُخاط أمامك",loB:"أريد شعاراً لعلامتي",loR:"أعد الخياطة",
  cdT:"قبل أن تسأل، الصورة تجيب",cdS:"كم حجمها؟ ما خامتها؟ صممت لكل حقيبة بطاقة تجيب عن أسئلة المشترية في نظرة واحدة. اضغط أي سؤال، وشاهد جوابه.",cdQ:["البطاقة كاملة","كم حجمها؟","ما خامتها؟","كيف سحابها؟","هل الحزام متين؟","لماذا هذه الحقيبة؟"],cdZ:"بطاقات المنتجات",
  ubA:"لا تُفتح إلا بيدك",ubAs:"أنت الآن تريد أن تعرف ماذا بداخلها. هذا الفضول هو نصف البيع.",ubB:"افتح العلبة",ubC:"هذه اللحظة هي ما يشتريه الناس",ubCs:"قبل الطعم وقبل السعر، هناك لحظة الفتح.",ubD:"افتحها مرة أخرى",ubE:"افتحها من زاوية أخرى",shT:"كل لقطة لها سبب",shS:"اضغط أي لقطة لتعرف سببها.",shA:"شغّل الفيلم كاملاً",idT:"وهذه بقية الهوية",hex:"نُسخ رمز اللون",
  wkB:"رجوع",wkD:"اسحب الصورة لتنظر حولك",wkN:(a,b)=>`زرت ${a} من ${b}`,wkE:"أكملت الجولة. لم يُبنَ شيء من هذا في الواقع.",wkC:"أريد علامة مثلها",
  srcT:"كل شيء بدأ بهذه الصور",srcS:"صور جوال عادية، في يد عادية. أرسل لي مثلها لمنتجك، وأريك ما الذي يمكن أن يصير إليه.",srcB:"أرسل صور منتجي",filmT:"ثم جعلتها تتحرك",adsT:"ثم صارت حملة كاملة",
  phone:"صورة الجوال الأصلية",empty:"تُضاف الأعمال قريباً.",prevR:"السابق",nextR:"التالي",
  msg:{hook:"السلام عليكم أحمد، جرّبت سؤال «أيّهما تشتري؟» في موقعك واخترت الصورة الاحترافية. أريد صوراً مثلها لمنتجي.",general:"السلام عليكم أحمد، شفت موقعك وعندي سؤال.",ad:"السلام عليكم أحمد، عندي منتج وأريد له صوراً وإعلاناً بالذكاء الاصطناعي.",brand:"السلام عليكم أحمد، أريد هوية بصرية وشعاراً لعلامتي.",edit:"السلام عليكم أحمد، عندي فيديو وأريد له مونتاج.",
   work:t=>"السلام عليكم أحمد، شفت مشروع «"+t+"» في موقعك، وأريد عملاً بنفس المستوى لمنتجي.",
   name:n=>"السلام عليكم أحمد، اسم علامتي «"+n+"». جرّبته في موقعك، وأريد صوراً وإعلانات احترافية لمنتجاتي.",
   tag:n=>" (اسم علامتي: «"+n+"»)"}},
 en:{ads:"AI ads",brand:"Brand identity",edit:"Editing",real:"Real project",product:"Real product",concept:"Concept project",before:"Before",after:"After",
  all:n=>"See all "+n+" pictures",want:"I want this for my product",link:"Copy project link",copied:"Project link copied. Send it to anyone.",
  pairs:n=>n+" more before & after",pairsH:"Drag the line on each picture to see the difference",soundOn:"Turn sound on",soundOff:"Mute",film:"Ad film",open:"View full size",
  hkQ:["Which one would you buy?","Which one would you eat?","Which one would you wear?"],hkFast:t=>`You decided in <b>${t}</b> seconds`,hkSlow:"You took your time, and still chose it",hkPhone:"You chose the phone photo!",
  hkWhy:["Your customers decide this fast too. It is the same product in both; only the picture changed.","Again: same product. The picture is what convinced you."],hkPhoneS:"You have a different eye! It is the same product in both. Try the next one.",
  hkSame:"The same product, phone photo",hkWa:"I want customers to choose mine",hkNext:"Try another product",hkAgain:"Play again",
  hkEnd:(n,a,f)=>f?`<b>${n}</b> out of ${a}. The professional photo every time`:`<b>${n}</b> out of ${a} for the professional photo`,hkEndS:t=>`${t} seconds on average, and you never asked about price or quality. This is how your customers choose every day.`,hkEndM:"The same products every time. Only the picture was changing your mind.",
  stA:"An ordinary phone photo",stAs:"No studio. No lighting. No photographer.",stB:"Same product.\nAnother world.",stBs:"It was never photographed again. This is the same phone photo after I worked on it.",hold:"Press and hold to see the original",go:"Scroll and watch what happens",stL1:"Original phone photo",stL2:"After my work",
  wlT:"One switch changes the whole project",wlS:"Every one of these was taken on a phone. Flip the switch and watch them change one by one.",wlC:"Tap any product to compare it on its own, at your own pace",drag:"Drag the line left and right",snd1:"Play the music",snd0:"Mute",wl1:"Phone photos",wl2:"After my work",
  wdT:"One product. Every picture says something else.",wdS:"The product never changed, only the world around it. Tap the picture and notice how your feeling about it changes.",wdN:"Next world",wdC:"Compare with the phone photo",pause:"Pause",resume:"Play",
  scT:"Now the other way round: the place stays, the product changes",scS:"The same place and the same light for every piece, so the whole shop looks like one brand. Tap the picture to swap it.",scN:"Next piece",cpT:"From a picture to a campaign",loT:"And the logo is stitched in front of you",loB:"I want a logo for my brand",loR:"Stitch it again",
  cdT:"The picture answers before they ask",cdS:"How big is it? What is it made of? I designed a card for every bag that answers the buyer at a glance. Tap a question and watch the answer.",cdQ:["The whole card","How big is it?","What is it made of?","How is the zip?","Is the strap strong?","Why this bag?"],cdZ:"Product cards",
  ubA:"It only opens with your hand",ubAs:"Right now you want to know what is inside. That curiosity is half the sale.",ubB:"Open the box",ubC:"This moment is what people buy",ubCs:"Before the taste and before the price, there is the moment it opens.",ubD:"Open it again",ubE:"Open it from another angle",shT:"Every shot has a reason",shS:"Tap any shot to see why it is there.",shA:"Play the whole film",idT:"And the rest of the identity",hex:"Colour code copied",
  wkB:"Back",wkD:"Drag the picture to look around",wkN:(a,b)=>`${a} of ${b} visited`,wkE:"Tour complete. None of this was ever built.",wkC:"I want a brand like this",
  srcT:"It all started with these photos",srcS:"Ordinary phone photos, in an ordinary hand. Send me yours, and I will show you what your product can become.",srcB:"Send my product photos",filmT:"Then I made it move",adsT:"Then it became a campaign",
  phone:"Original phone photo",empty:"Work is being added soon.",prevR:"Previous",nextR:"Next",
  msg:{hook:"Hi Ahmed, I tried “Which one would you buy?” on your website and chose the professional photo. I would like photos like that for my product.",general:"Hi Ahmed, I saw your website and have a question.",ad:"Hi Ahmed, I have a product and would like AI photos and an ad for it.",brand:"Hi Ahmed, I would like a brand identity and logo.",edit:"Hi Ahmed, I have a video that needs editing.",
   work:t=>"Hi Ahmed, I saw your “"+t+"” project on your website and want work at the same level for my product.",
   name:n=>"Hi Ahmed, my brand is called “"+n+"”. I tried it on your website and would like professional photos and ads for my products.",
   tag:n=>" (my brand: “"+n+"”)"}}
}[L];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=s=>!s?"":/^https:\/\//.test(s)?s:BASE+String(s).replace(/^\/+/,"");
/* light copies for tiles and for phones; uploads/s holds them and content/small.json lists them */
let SML=new Set();const PH=matchMedia("(max-width:760px)").matches;
const has=u=>SML.has(u.split("/").pop())&&u.includes("uploads/"),sm=u=>has(u)?u.replace("uploads/","uploads/s/").replace(/\.(jpe?g|png)$/i,".webp"):u;
const pic=u=>has(u)?`src="${esc(sm(u))}" srcset="${esc(sm(u))} 720w, ${esc(u)} 1600w" sizes="(max-width:760px) 230px, 44vw"`:`src="${esc(u)}"`;
const vid=u=>PH?sm(u):u;
const txt=(o,k)=>o[k+"_"+L]||o[k+"_ar"]||o[k+"_en"]||"";
const nm=w=>(L==="en"&&w.title_en)||w.title||"";
const slug=w=>"w-"+String(w.slug||w.title_en||w.title||"").trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"-").replace(/^-+|-+$/g,"");
const cats=w=>[].concat(w.category||[]).filter(c=>U[c]);
const $=id=>document.getElementById(id);
const ICON={snd:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path class="w1" d="M15.5 8.5a5 5 0 0 1 0 7"/><path class="w2" d="M18.5 5.5a9 9 0 0 1 0 13"/><path class="x" d="m16 9 6 6m0-6-6 6"/></svg>',
 exp:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>',
 lnk:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
 hand:'<svg viewBox="0 0 24 24" fill="#fff" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 13.2V4.6a1.6 1.6 0 0 1 3.2 0v5.6l5 .9c1.5.3 2.5 1.6 2.3 3.1l-.6 4.3a3.3 3.3 0 0 1-3.3 2.9h-3.4c-1.1 0-2.1-.5-2.8-1.4l-3.8-5a1.5 1.5 0 0 1 2.2-2z"/></svg>',
 cmp:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16M8.5 8.5 5 12l3.5 3.5M15.5 8.5 19 12l-3.5 3.5"/></svg>',
 pau:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="a" d="M7 5h4v14H7zM13 5h4v14h-4z"/><path class="b" d="M8 5v14l11-7z"/></svg>',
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

const pics=a=>(a||[]).filter(x=>x&&x.image);
/* slides: everything a project shows, in order */
function slides(w){
  const a=[];
  if(w.video)a.push({t:"video",src:P(w.video),poster:w.poster?P(w.poster):"",cap:U.film});
  const wd=pics(w.worlds);if(wd.length>1)wd.slice(1).forEach(x=>a.push({t:"img",src:P(x.image),before:P(wd[0].image),cap:txt(x,"name")||nm(w),in:1}));
  pics(w.scene).forEach(x=>a.push({t:"img",src:P(x.image),cap:txt(x,"name")||nm(w),before:"",in:2}));
  pics(w.cards).forEach(x=>a.push({t:"img",src:P(x.image),cap:U.cdZ+" · "+txt(x,"name"),before:"",in:5}));
  if(w.unbox&&w.unbox.video)a.push({t:"video",src:P(w.unbox.video),poster:P(w.unbox.poster),cap:txt(w.unbox,"title")||U.ubA,in:6});
  if(w.unbox&&w.unbox.video2)a.push({t:"video",src:P(w.unbox.video2),poster:P(w.unbox.poster2),cap:txt(w.unbox,"title")||U.ubA,in:6});
  if(w.shots&&w.shots.video)a.push({t:"video",src:P(w.shots.video),poster:P(w.shots.poster),cap:txt(w.shots,"title")||U.shT,in:7});
  pics(w.walk).forEach(x=>a.push({t:"img",src:P(x.image),cap:txt(x,"name")||nm(w),before:"",in:4}));
  if(w.cover)a.push({t:"img",src:P(w.cover),cap:txt(w,"cover_caption")||nm(w),before:w.before?P(w.before):""});
  (w.gallery||[]).forEach(g=>{if(g&&g.video)a.push({t:"video",src:P(g.video),poster:g.image?P(g.image):"",cap:txt(g,"caption")||U.film});else if(g&&g.image)a.push({t:"img",src:P(g.image),cap:txt(g,"caption")||nm(w),text:txt(g,"text"),before:g.before?P(g.before):""})});
  if(w.logo&&w.logo.card)a.push({t:"img",src:P(w.logo.card),cap:U.brand,before:"",in:3});
  const y=String(w.youtube||"").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  if(y)a.push({t:"yt",id:y[1],cap:U.film,src:"https://i.ytimg.com/vi/"+y[1]+"/hqdefault.jpg"});
  return a;
}
const cmpHTML=(s,alt,cls)=>`<div class="cmp ${cls||""}"><img src="${esc(s.before)}" alt="${esc(alt+" — "+U.before)}" loading="lazy"><img class="af" src="${esc(s.src)}" alt="${esc(alt+" — "+U.after)}" loading="lazy"><span class="bar"></span><span class="l1">${U.before}</span><span class="l2">${U.after}</span><input type="range" min="0" max="100" value="50" aria-label="${U.before} / ${U.after}"></div>`;
function mainHTML(s,w){
  const t=esc(nm(w));
  if(s.t==="video")return`<div class="mm vid"><video muted loop playsinline preload="none"${s.poster?` poster="${esc(s.poster)}"`:""} aria-label="${t} — ${U.film}"><source src="${esc(vid(s.src))}" type="video/mp4"></video><button class="ib3 snd" type="button" aria-pressed="false">${ICON.snd}<span>${U.snd1}</span></button><button class="ib3 exp" type="button" data-k="0" aria-label="${U.open}">${ICON.exp}</button></div>`;
  if(s.t==="img"&&s.before)return`<div class="mm">${cmpHTML(s,nm(w),"reveal")}<button class="ib3 exp" type="button" data-k="0" aria-label="${U.open}">${ICON.exp}</button></div>`;
  if(s.t==="yt")return`<button class="mm" type="button" data-k="0" aria-label="${t} — ${U.film}"><img src="${esc(s.src)}" alt="" loading="lazy"><span class="pl">${ICON.play}</span></button>`;
  return`<button class="mm" type="button" data-k="0" aria-label="${t} — ${esc(s.cap)}"><img src="${esc(s.src)}" alt="${t}" loading="lazy"></button>`;
}
function tileHTML(s,k,more){
  const inner=s.before?`<img ${pic(s.src)} alt="" loading="lazy"><img class="tb" ${pic(s.before)} alt="" loading="lazy"><span class="tl1">${U.before}</span><span class="tl2">${U.after}</span>`
   :`<img ${pic(s.t==="video"?s.poster:s.src)} alt="" loading="lazy">${s.t!=="img"?`<span class="pl">${ICON.play}</span>`:""}`;
  return`<button class="tl${s.before?" sp":""}" type="button" data-k="${k}" aria-label="${esc(s.cap)}">${inner}${more?`<span class="mo" dir="ltr">+${more}</span>`:""}</button>`;
}
/* wall: one switch flips every phone photo to the finished one */
function wallHTML(w,s){
  const p=s.filter(x=>x.before),o=s.filter(x=>!x.before&&x.t==="img"),t=esc(nm(w));
  return`<div class="wl"><div class="wl-h"><div><h4>${U.wlT}</h4><p>${U.wlS}</p></div><button class="wl-s" type="button" role="switch" aria-checked="false" aria-label="${U.wl1} / ${U.wl2}"><span>${U.wl1}</span><i aria-hidden="true"></i><span>${U.wl2}</span></button></div><p class="wl-c">${ICON.hand}${U.wlC}</p>
  <div class="wl-g">${p.map((x,n)=>`<button class="wt" type="button" data-k="${s.indexOf(x)}" style="--i:${n}" aria-label="${esc(x.cap)}"><span class="wf"><img ${pic(x.before)} alt="${t} — ${esc(x.cap)} — ${U.before}" loading="lazy"><img ${pic(x.src)} alt="${t} — ${esc(x.cap)} — ${U.after}" loading="lazy"></span><em>${esc(x.cap)}</em><u>${ICON.cmp}</u></button>`).join("")}<span class="wl-hd" aria-hidden="true">${ICON.hand}</span></div></div>
  ${o.map(x=>`<div class="mn"><button class="mn-i" type="button" data-k="${s.indexOf(x)}" aria-label="${esc(x.cap)}"><img src="${esc(x.src)}" alt="${t} — ${esc(x.cap)}" loading="lazy"></button><div><h4>${esc(x.cap)}</h4>${x.text?`<p>${esc(x.text)}</p>`:""}<a class="btn btn-blue" data-msg="work" data-arg="${t}" href="#contact">${U.want}</a></div></div>`).join("")}`;
}
function bindWall(el){
  const s=el.querySelector(".wl-s"),g=el.querySelector(".wl-g"),hd=el.querySelector(".wl-hd"),ts=[...el.querySelectorAll(".wt")];
  let used=false,seen=false,vis=false,calm=0,n=-1;
  const set=v=>{s.setAttribute("aria-checked",String(v));el.classList.toggle("on",v);calm=performance.now()+ts.length*200+1100;hd.classList.remove("on")};
  s.addEventListener("click",()=>{used=true;set(s.getAttribute("aria-checked")!=="true")});
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>{if(!used)set(true)},RM?0:2600)}},{threshold:innerWidth<700?.25:.6}).observe(el);
  /* a hand taps one product after another until the visitor tries it */
  g.addEventListener("click",()=>{seen=true;hd.classList.remove("on")});
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(!vis)hd.classList.remove("on")},{threshold:.15}).observe(g);
  if(RM)return;
  setInterval(()=>{
    if(seen||!vis||document.hidden||!calm||performance.now()<calm||lb.classList.contains("on"))return;
    const top=innerWidth<700?150:80,bot=innerHeight-(innerWidth<700?100:20),gr=g.getBoundingClientRect(),ok=ts.map((t,i)=>[t,i,t.getBoundingClientRect()]).filter(x=>x[2].top>top&&x[2].bottom<bot);
    if(!ok.length)return;const nx=ok.find(x=>x[1]>n)||ok[0];n=nx[1]>=ok[ok.length-1][1]?-1:nx[1];const [t,,r]=nx;
    hd.style.transform=`translate(${r.left-gr.left+r.width*.5}px,${r.top-gr.top+r.height*.52}px)`;hd.classList.add("on");
    setTimeout(()=>{if(seen||!vis)return;hd.classList.add("tap");setTimeout(()=>hd.classList.remove("tap"),720);
      const im=t.querySelectorAll(".wf img")[el.classList.contains("on")?0:1],pk=document.createElement("span");pk.className="pk";const c=new Image();c.src=im.currentSrc||im.src;c.alt="";pk.append(c);t.querySelector(".wf").after(pk);setTimeout(()=>pk.remove(),1900)},760);
  },3400);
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
  ${src.length?`<div class="so"><div class="so-i">${src.map(x=>`<img ${pic(P(x))} alt="${U.phone}" loading="lazy">`).join("")}</div><div class="so-t"><h4>${U.srcT}</h4><p>${U.srcS}</p><a class="btn btn-blue" data-msg="ad" href="#contact">${U.srcB}</a></div></div>`:""}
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
/* worlds: the product holds still, the world around it changes; then the place holds still and the product changes */
const swapHTML=(a,c,n,x)=>`<div class="sw ${c}"><span class="sw-r" aria-hidden="true"></span>${a.map((p,k)=>`<img src="${esc(P(p.image))}" alt="${esc(txt(p,"name"))}" loading="lazy"${k?"":' style="z-index:1"'}>`).join("")}<button class="sw-n" type="button" aria-label="${n}"></button>${x||""}<button class="ib3 sw-p" type="button" aria-pressed="false" aria-label="${U.pause}" title="${U.pause}">${ICON.pau}</button></div>`;
const thumb=(p,k)=>`<button type="button" data-w="${k}" aria-pressed="${!k}"><img src="${esc(sm(P(p.image)))}" alt="" loading="lazy"><span><b>${esc(txt(p,"name"))}</b>${txt(p,"note")?`<em>${esc(txt(p,"note"))}</em>`:""}</span></button>`;
/* product cards: a camera that moves to the answer */
const CDR=[[0,0,1,1],[.262,.09,.512,.625],[.014,.008,.252,.312],[.014,.346,.252,.622],[.014,.64,.252,.93],[.268,.735,.99,.965]],CDM=[[.51,.02,.99,.7],0,0,0,0,[.622,.735,.995,.965]];
function cardsHTML(w){
  const c=pics(w.cards);if(!c.length)return"";
  return`<section class="cd"><div class="sc-h"><h4>${U.cdT}</h4><p>${U.cdS}</p></div><div class="cd-s"><div class="cd-c">${c.map((x,k)=>`<img src="${esc(k?sm(P(x.image)):P(x.image))}" data-f="${esc(P(x.image))}" alt="${esc(U.cdZ+" · "+txt(x,"name"))}" loading="lazy"${k?"":' class="on"'}>`).join("")}</div></div>
  <div class="cd-q" role="group">${U.cdQ.map((q,k)=>`<button type="button" data-q="${k}" aria-pressed="${!k}">${q}</button>`).join("")}</div>
  <div class="cd-l" role="group">${c.map((x,k)=>`<button type="button" data-w="${k}" aria-pressed="${!k}" aria-label="${esc(txt(x,"name"))}"><span><img src="${esc(sm(P(x.image)))}" alt="" loading="lazy"></span><b>${esc(txt(x,"name"))}</b></button>`).join("")}</div></section>`;
}
function bindCards(el){
  const st=el.querySelector(".cd-s"),cv=el.querySelector(".cd-c"),im=[...cv.children],q=[...el.querySelectorAll("[data-q]")],b=[...el.querySelectorAll("[data-w]")];let cur=0,used=false,tm=0,t2=0;
  const view=r=>{const W=st.clientWidth,H=st.clientHeight,h=W*.7467,s=Math.min(W/((r[2]-r[0])*W),H/((r[3]-r[1])*h))*(r[2]-r[0]>.99?1:.95);const c=(m,L,t)=>t<=L?(L-t)/2:Math.min(0,Math.max(L-t,m));cv.style.transform=`translate(${c(W/2-(r[0]+r[2])/2*W*s,W,W*s)}px,${c(H/2-(r[1]+r[3])/2*h*s,H,h*s)}px) scale(${s})`};
  const go=k=>{cur=k;clearTimeout(t2);const m=st.clientWidth/st.clientHeight<1.1;view(m&&CDM[k]||CDR[k]);if(m&&k===5)t2=setTimeout(()=>view([.265,.735,.638,.965]),2600);q.forEach((x,i)=>x.setAttribute("aria-pressed",String(i===k)))};
  q.forEach((x,k)=>x.addEventListener("click",()=>{used=true;clearTimeout(tm);go(k)}));
  b.forEach((x,k)=>x.addEventListener("click",()=>{used=true;clearTimeout(tm);b.forEach((y,i)=>y.setAttribute("aria-pressed",String(i===k)));const y=im[k];if(y.getAttribute("src")!==y.dataset.f){const f=new Image();f.onload=()=>{y.src=y.dataset.f};f.src=y.dataset.f}im.forEach((y,i)=>y.classList.toggle("on",i===k))}));
  new ResizeObserver(()=>{cv.style.transition="none";go(cur);void cv.offsetWidth;cv.style.transition=""}).observe(st);
  if(!RM)new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();let k=0;const nx=()=>{if(used)return;k=(k+1)%5;go(k);if(k)tm=setTimeout(nx,2500)};tm=setTimeout(nx,1500)},{threshold:.6}).observe(st);
}
/* rows of pictures, every row the same height */
function rowsHTML(a,s,pal){
  const cell=x=>x.pal?`<div class="pal" dir="ltr">${x.pal.map(h=>`<button type="button" data-hex="${esc(h)}" style="background:${esc(h)}"><b>${esc(h)}</b></button>`).join("")}</div>`:tileHTML(x,s.indexOf(x),0);
  const l=a.slice();if(pal.length&&l.length)l.splice(1,0,{pal});const pt=[[7,5],[4,4,4],[6,6],[5,7],[4,4,4]];let h="",i=0;
  while(l.length){let p=pt[i++%pt.length];if(l.length<p.length||(p.length===2&&l.length===3))p=[[12],[6,6],[4,4,4]][Math.min(l.length,3)-1];h+=`<div class="bn r${p.length}" style="grid-template-columns:${p.map(x=>`minmax(0,${x}fr)`).join(" ")}">${l.splice(0,p.length).map(cell).join("")}</div>`}
  return h;
}
const hexes=w=>String(w.palette||"").match(/#[0-9a-f]{6}/gi)||[];
/* unboxing: the visitor's own tap opens it */
function unboxHTML(w,s){
  const u=w.unbox,t=esc(nm(w)),film=s.find(x=>x.t!=="img"&&!x.in),rest=s.filter(x=>x!==film&&!x.in),x=(k,d)=>esc(txt(u,k)||d);
  return`<section class="ub"><div class="ub-g"><div class="ub-v"><video playsinline preload="none" poster="${esc(P(u.poster))}" src="${esc(vid(P(u.video)))}" aria-label="${t}"></video>${u.video2?`<video class="ub-2" playsinline preload="none" poster="${esc(P(u.poster2))}" src="${esc(vid(P(u.video2)))}" aria-label="${t}"></video>`:""}<button class="ub-o" type="button" aria-label="${U.ubB}"><i aria-hidden="true"></i>${ICON.hand}</button><button class="ib3 snd" type="button" aria-pressed="true">${ICON.snd}<span>${U.snd0}</span></button></div>
  <div class="ub-t"><div class="ub-a"><h4>${x("title",U.ubA)}</h4><p>${x("text",U.ubAs)}</p></div><div class="ub-b"><h4>${x("after_title",U.ubC)}</h4><p>${x("after_text",U.ubCs)}</p></div><button class="btn ub-x" type="button">${U.ubB}</button></div></div></section>
  ${w.shots&&w.shots.video?shotsHTML(w,s):""}
  ${film?`<h4 class="sh">${esc(txt(w,"film_title")||U.filmT)}</h4><div class="sf">${mainHTML(film,w).replace(/data-k="0"/g,`data-k="${s.indexOf(film)}"`)}</div>`:""}
  ${rest.length?`<div class="sh2"><h4>${esc(txt(w,"identity_title")||U.idT)}</h4>${txt(w,"identity_text")?`<p>${esc(txt(w,"identity_text"))}</p>`:""}</div>${rowsHTML(rest,s,hexes(w))}`:""}`;
}
function bindUnbox(el,u){
  const vs=[...el.querySelectorAll("video")],g=el.querySelector(".ub-g"),b=el.querySelector(".ub-x"),at=[+u.open_at||1.8,+u.open_at2||1.8];let n=0;
  const load=v=>{if(v&&v.preload!=="auto"){v.preload="auto";v.load()}};
  const run=()=>{const v=vs[n];v.muted=el.querySelector(".snd").getAttribute("aria-pressed")!=="true";v.currentTime=0;g.classList.add("play");const p=v.play();if(p)p.catch(()=>g.classList.remove("play"));load(vs[1])};
  el.querySelector(".ub-o").addEventListener("click",run);b.addEventListener("click",run);
  vs.forEach((v,i)=>{
    v.addEventListener("timeupdate",()=>{if(v.currentTime>at[i]&&g.classList.contains("play"))g.classList.add("seen")});
    v.addEventListener("ended",()=>{g.classList.remove("play");n=(i+1)%vs.length;vs[n].currentTime=0;vs.forEach((x,j)=>x.classList.toggle("on",j===n&&j>0));b.textContent=vs.length>1?U.ubE:U.ubD});
  });
  new IntersectionObserver(e=>{if(e[0].isIntersecting)load(vs[0])},{rootMargin:"500px"}).observe(el);
  new IntersectionObserver(e=>{const v=vs[n];if(!e[0].isIntersecting&&!v.paused){v.pause();v.currentTime=0;g.classList.remove("play")}},{threshold:.15}).observe(el);
}
/* shots: one film, and the reason behind every shot in it */
function shotsHTML(w,s){
  const f=w.shots,k=s.findIndex(x=>x.in===7),l=pics(f.list);
  return`<div class="sh2"><h4>${esc(txt(f,"title")||U.shT)}</h4>${txt(f,"text")?`<p>${esc(txt(f,"text"))}</p>`:""}</div><div class="fs"><div class="sf">${mainHTML(s[k],w).replace(/data-k="0"/g,`data-k="${k}"`)}</div>
  ${l.length>1?`<div class="fs-l" role="group" aria-label="${esc(txt(f,"title")||U.shT)}">${l.map((x,i)=>`<button type="button" data-n="${i}" aria-pressed="false" aria-label="${esc(txt(x,"label"))}"><img src="${esc(P(x.image))}" alt="" loading="lazy" width="400" height="300"><i aria-hidden="true"></i><span aria-hidden="true"><b>${esc(txt(x,"label").replace(/\.$/,""))}</b>${esc(txt(x,"note"))}</span></button>`).join("")}</div><div class="fs-c" aria-live="polite"><p></p><button type="button" class="fs-a" hidden>${ICON.play}<span>${U.shA}</span></button></div>`:""}</div>`;
}
/* some servers cannot jump inside a film: keep it in memory first */
const whole=v=>v._w||(v._w=(()=>{const c=v.querySelector("source"),u=v.src||c&&c.src||"";if(!/\.mp4/.test(u))return Promise.resolve();
  return fetch(u).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{v.dataset.mem=1;if(c)c.remove();v.src=URL.createObjectURL(new Blob([b],{type:"video/mp4"}));v.load();return new Promise(k=>v.readyState>1?k():v.addEventListener("loadeddata",k,{once:true}))}).catch(()=>{v._w=0})})());
function bindShots(el,f){
  const v=el.querySelector("video"),bt=[...el.querySelectorAll(".fs-l button")],l=pics(f.list),c=el.querySelector(".fs-c p"),a=el.querySelector(".fs-a");if(!bt.length)return;
  const from=l.map(x=>+x.at||0),to=l.map((x,i)=>+x.to||(i<l.length-1?from[i+1]-.06:1e9));let hold=-1,was=true,ask=0;
  const say=()=>{c.innerHTML=hold<0?esc(U.shS):`<b>${esc(txt(l[hold],"label"))}</b> ${esc(txt(l[hold],"note"))}`;a.hidden=hold<0;bt.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===hold)))};
  const play=()=>{const p=v.play();if(p)p.catch(()=>{})};
  (function fr(){if(!el.isConnected)return;if(!v.paused||hold>=0){const t=v.currentTime;if(hold>=0&&(t>=to[hold]||t<from[hold]-.12)&&!v.seeking)v.currentTime=from[hold]+.02;
    let n=hold;if(n<0)for(let i=0;i<l.length;i++)if(t>=from[i]&&t<to[i]+.3)n=i;
    bt.forEach((b,i)=>{b.classList.toggle("on",i===n);b.style.setProperty("--t",i===n?Math.min(1,Math.max(0,(t-from[i])/(Math.min(to[i],v.duration||9)-from[i]))):0)})}requestAnimationFrame(fr)})();
  bt.forEach((b,i)=>b.addEventListener("click",()=>{const m=++ask;if(hold<0)was=v.muted;hold=i;say();whole(v).then(()=>{if(m!==ask)return;v.muted=true;v.playbackRate=.5;v.currentTime=from[i]+.02;play()})}));
  a.addEventListener("click",()=>{ask++;hold=-1;v.playbackRate=1;v.muted=was;v.currentTime=0;say();play()});
  el.querySelector(".snd").addEventListener("click",()=>{if(hold>=0){hold=-1;v.playbackRate=1;say()}},true);
  say();
}
/* walk: a shop that was never built, and the visitor walks through it */
function walkHTML(w,s){
  const rest=s.filter(x=>!x.in),n=pics(w.walk).length;
  return`<section class="wk"><div class="wk-v" dir="ltr"></div><div class="wk-i" aria-live="polite"><h4></h4><p></p></div><button class="wk-b" type="button" hidden><span aria-hidden="true">${L==="ar"?"→":"←"}</span>${U.wkB}</button><button class="wk-e l" type="button" hidden dir="ltr"><i aria-hidden="true">‹</i><b dir="${R.dir}"></b></button><button class="wk-e r" type="button" hidden dir="ltr"><b dir="${R.dir}"></b><i aria-hidden="true">›</i></button><span class="wk-d">${ICON.hand}${U.wkD}</span><div class="wk-f"><span class="wk-n">${U.wkN(num(1),num(n))}</span><a class="btn btn-blue" data-msg="brand" href="#contact">${U.wkC}</a></div></section>
  ${rest.length?`<div class="sh2"><h4>${esc(txt(w,"identity_title")||U.idT)}</h4>${txt(w,"identity_text")?`<p>${esc(txt(w,"identity_text"))}</p>`:""}</div>${rowsHTML(rest,s,hexes(w))}`:""}`;
}
function bindWalk(el,w){
  const sc=pics(w.walk),v=el.querySelector(".wk-v"),info=el.querySelector(".wk-i"),bk=el.querySelector(".wk-b"),dr=el.querySelector(".wk-d"),cn=el.querySelector(".wk-n"),seen=new Set([0]),path=[];let cur=0,L0=null,busy=false,moved=false,ptr=false;const ed=[...el.querySelectorAll(".wk-e")];
  function layer(n){
    const d=sc[n],e=document.createElement("div");e.className="wk-s";e.innerHTML=`<div class="wk-c"><img src="${esc(P(d.image))}" alt="${esc(txt(d,"name"))}" draggable="false">${(d.spots||[]).map(p=>`<button class="wk-p" type="button" style="left:${+p.x}%;top:${+p.y}%" data-to="${+p.to}"><i aria-hidden="true"></i><b dir="${R.dir}">${esc(txt(p,"label"))}</b></button>`).join("")}</div>`;
    e.addEventListener("click",x=>{const p=x.target.closest(".wk-p");if(p)go(+p.dataset.to,p)});
    e.addEventListener("scroll",()=>{if(ptr){moved=true;dr.classList.remove("on")}if(e===L0&&!busy)edges()},{passive:true});e.addEventListener("pointerdown",()=>{ptr=true});e.addEventListener("wheel",()=>{ptr=true},{passive:true});
    return e;
  }
  function fit(e,n){
    const im=e.querySelector("img"),c=e.firstChild,W0=v.clientWidth,H=v.clientHeight,ar=im.naturalWidth?im.naturalWidth/im.naturalHeight:16/9,cw=Math.max(W0,H*ar),ch=cw/ar;
    c.style.width=cw+"px";c.style.height=ch+"px";c.style.marginTop=(H-ch)/2+"px";e.scrollLeft=(cw-W0)*0+cw*(sc[n].focus??50)/100-W0/2;return cw-W0;
  }
  /* names the places that are outside the frame on a phone, and turns towards them */
  function edges(){
    const W0=v.clientWidth,a=[...L0.querySelectorAll(".wk-p")].map(p=>[parseFloat(p.style.left)/100*L0.scrollWidth-L0.scrollLeft,p]),l=a.filter(x=>x[0]<20).sort((x,y)=>y[0]-x[0])[0],r=a.filter(x=>x[0]>W0-20).sort((x,y)=>x[0]-y[0])[0];
    [l,r].forEach((x,k)=>{ed[k].hidden=!x;if(x){ed[k].querySelector("b").textContent=x[1].querySelector("b").textContent;ed[k]._x=x[0]}});
  }
  ed.forEach(b=>b.addEventListener("click",()=>{moved=true;dr.classList.remove("on");L0.scrollBy({left:b._x-v.clientWidth/2,behavior:RM?"auto":"smooth"})}));
  function text(n){el.classList.toggle("leaf",!(sc[n].spots||[]).length);
    info.querySelector("h4").textContent=txt(sc[n],"name");info.querySelector("p").textContent=txt(sc[n],"note");bk.hidden=!path.length;cn.textContent=seen.size>=sc.length?U.wkE:U.wkN(num(seen.size),num(sc.length));
    (sc[n].spots||[]).forEach(p=>{const d=sc[+p.to];if(d)new Image().src=P(d.image)});
  }
  const at=p=>{const r=p.getBoundingClientRect(),o=v.getBoundingClientRect();return[(r.left+r.width/2-o.left),(r.top+r.height/2-o.top)]};
  function swap(n,ox,oy,back){
    busy=true;const a=L0,e=layer(n);v.prepend(e);const im=e.querySelector("img");
    const run=()=>{
      fit(e,n);L0=e;cur=n;seen.add(n);info.classList.add("off");dr.classList.remove("on");ed.forEach(x=>{x.hidden=true});ptr=false;
      const done=()=>{a.remove();busy=false;e.style.transform="";edges();if(!moved&&fit0(e))dr.classList.add("on")};
      setTimeout(()=>{text(n);info.classList.remove("off")},RM?0:620);
      if(RM||!a.animate){done();return}
      a.style.transformOrigin=`${ox}px ${oy}px`;e.style.transformOrigin=back?`${ox}px ${oy}px`:"50% 50%";
      if(back){a.animate([{opacity:1,transform:"none"},{opacity:0,transform:"scale(.82)"}],{duration:620,easing:"ease-in",fill:"forwards"});e.animate([{transform:"scale(1.5)"},{transform:"none"}],{duration:900,easing:"cubic-bezier(.2,.7,.2,1)"}).onfinish=done}
      else{a.animate([{transform:"none",opacity:1},{transform:"scale(2.6)",opacity:1,offset:.6},{transform:"scale(4)",opacity:0}],{duration:1000,easing:"cubic-bezier(.55,0,.75,.6)",fill:"forwards"});e.animate([{transform:"scale(1.2)"},{transform:"scale(1.2)",offset:.35},{transform:"none"}],{duration:1500,easing:"cubic-bezier(.3,.4,.2,1)"}).onfinish=done}
    };
    if(im.complete)run();else{im.onload=run;im.onerror=()=>{e.remove();busy=false}}
  }
  const fit0=e=>e.scrollWidth-e.clientWidth>e.clientWidth*.25;
  function go(n,p){if(busy||!sc[n])return;const[x,y]=at(p);path.push([cur,x,y]);swap(n,x,y,false)}
  bk.addEventListener("click",()=>{if(busy||!path.length)return;const[n,x,y]=path.pop();swap(n,x,y,true)});
  L0=layer(0);v.append(L0);const im=L0.querySelector("img");const first=()=>{fit(L0,0);text(0);edges()};if(im.complete)first();else im.onload=first;
  new ResizeObserver(()=>{if(!busy&&L0){fit(L0,cur);edges()}}).observe(v);
  /* on a phone the camera arrives from the side, so it is clear the picture can be dragged */
  new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();if(!fit0(L0))return;dr.classList.add("on");if(RM||moved)return;const to=L0.scrollLeft,t0=performance.now(),e0=L0;(function fr(t){if(moved||L0!==e0)return;const k=Math.min(1,(t-t0)/2200);e0.scrollLeft=to*(.12+.88*ez(k));if(k<1)requestAnimationFrame(fr)})(t0)},{threshold:.45}).observe(v);
}
function worldsHTML(w,s,i){
  const wd=pics(w.worlds),sc=pics(w.scene),t=nm(w),g=s.filter(x=>!x.in),pr=g.filter(x=>x.before),lead=g.filter(x=>!x.before),cell=x=>tileHTML(x,s.indexOf(x),0),lo=w.logo;
  const top=lead.slice(0,2),bot=[...pr,...lead.slice(2)];
  return`<section class="wd" style="--wc:${esc(wd[0].color||"#0b1220")}"><div class="wd-g">
    <div class="wd-t"><h4>${esc(txt(w,"worlds_title")||U.wdT)}</h4><p>${U.wdS}</p></div>
    ${swapHTML(wd,"iris",U.wdN,`<span class="wd-q" aria-live="polite"><b>${esc(txt(wd[0],"note"))}</b></span><button class="wd-c" type="button" data-k="0" hidden>${ICON.cmp}<span>${U.wdC}</span></button>`)}
    <div class="wd-l" role="group">${wd.map(thumb).join("")}</div></div></section>
  ${sc.length>1?`<section class="sc"><div class="sc-h"><h4>${U.scT}</h4><p>${U.scS}</p></div>${swapHTML(sc,"fade",U.scN)}<div class="sc-l" role="group">${sc.map(thumb).join("")}</div></section>`:""}
  ${cardsHTML(w)}
  ${g.length?`<h4 class="sh">${U.cpT}</h4>${top.length?`<div class="sg mix cp">${top.map(cell).join("")}</div>`:""}${bot.length?`<div class="sg n${Math.min(bot.length,4)} cp">${bot.map(cell).join("")}</div>`:""}`:""}
  ${lo&&lo.mark&&lo.frame?`<div class="lo"><button class="lo-c" type="button" aria-label="${U.loR}" title="${U.loR}"><svg viewBox="0 0 1500 1006" role="img" aria-label="${esc(t)}"><defs><mask id="lm${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="1500" height="1006"><path d="M742 21H1464V972H20V21H742" fill="none" stroke="#fff" stroke-width="44" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"><animate attributeName="stroke-dashoffset" from="100" to="0" dur="4.6s" begin="indefinite" fill="freeze"/></path></mask></defs><image href="${esc(P(lo.mark))}" width="1500" height="1006"/><g mask="url(#lm${i})"><image href="${esc(P(lo.frame))}" width="1500" height="1006"/></g><g class="lo-n"><path d="M74 0C40 6-20 9-64 7a7 7 0 0 1 0-14C-20-9 40-6 74 0Z" fill="#58391f"/><path d="M-60 0h26" stroke="#fff" stroke-width="5" stroke-linecap="round"/><animateMotion path="M742 21H1464V972H20V21H742" dur="4.6s" begin="indefinite" fill="freeze" rotate="auto"/></g></svg>${lo.card?`<img src="${esc(P(lo.card))}" alt="" loading="lazy">`:""}</button><div class="lo-t"><h4>${U.loT}</h4><p>${esc(txt(lo,"text"))}</p><a class="btn btn-blue" data-msg="brand" href="#contact">${U.loB}</a></div></div>`:""}`;
}
function bindSwap(st,list,data,ms){
  const im=[...st.querySelectorAll(":scope>img")],b=[...list.querySelectorAll("[data-w]")],ring=st.querySelector(".sw-r"),pb=st.querySelector(".sw-p"),q=st.querySelector(".wd-q b"),qs=st.querySelector(".wd-q"),cb=st.querySelector(".wd-c"),wd=st.closest(".wd"),iris=st.classList.contains("iris");
  let cur=0,z=1,vis=false,auto=!RM,tm=0;
  const mark=()=>{b.forEach((x,k)=>{x.setAttribute("aria-pressed",String(k===cur));x.classList.toggle("run",auto&&vis&&k===cur)})};
  const plan=()=>{clearTimeout(tm);mark();if(auto&&vis)tm=setTimeout(()=>{const n=(cur+1)%im.length;if(document.hidden||lb.classList.contains("on")||!im[n].complete)plan();else go(n)},ms)};
  function go(n,x,y){
    if(n===cur)return;cur=n;const m=im[n],at=` at ${x??53}% ${y??58}%`;z++;ring.style.zIndex=m.style.zIndex=z;
    if(RM||!m.animate){}
    else if(iris){const k=[{clipPath:"circle(0%"+at+")"},{clipPath:"circle(135%"+at+")"}],e="cubic-bezier(.55,0,.25,1)";ring.style.visibility="visible";ring.animate(k,{duration:1000,easing:e}).onfinish=()=>{ring.style.visibility="hidden"};m.animate(k,{duration:1000,easing:e,delay:28,fill:"backwards"})}
    else m.animate([{opacity:0},{opacity:1}],{duration:480,easing:"ease-in-out"});
    if(wd&&data[n].color)wd.style.setProperty("--wc",data[n].color);
    if(q){qs.classList.add("sw-o");setTimeout(()=>{q.textContent=txt(data[cur],"note");qs.classList.remove("sw-o")},RM?0:380)}
    if(cb){cb.hidden=!n;cb.dataset.k=Math.max(0,n-1)}
    plan();
  }
  const stop=v=>{auto=!v;pb.setAttribute("aria-pressed",String(v));pb.setAttribute("aria-label",v?U.resume:U.pause);pb.title=v?U.resume:U.pause;plan()};
  if(RM){auto=false;pb.hidden=true}
  st.querySelector(".sw-n").addEventListener("click",e=>{stop(true);const r=st.getBoundingClientRect(),k=e.detail>0;go((cur+1)%im.length,k?(e.clientX-r.left)/r.width*100:null,k?(e.clientY-r.top)/r.height*100:null)});
  b.forEach((x,k)=>x.addEventListener("click",()=>{stop(true);go(k)}));
  pb.addEventListener("click",()=>stop(auto));if(cb)cb.addEventListener("click",()=>stop(true));
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;plan()},{threshold:.5}).observe(st);
}
function bindLogo(el){
  const c=el.querySelector(".lo-c"),an=[...c.querySelectorAll("animate,animateMotion")];let h=0;
  const run=()=>{clearTimeout(h);c.classList.remove("done");c.classList.add("go");an.forEach(a=>a.beginElement());h=setTimeout(()=>c.classList.add("done"),4700)};
  if(RM||!an[0]||!an[0].beginElement){c.classList.add("done");return}
  c.addEventListener("click",run);new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();run()}},{threshold:.55}).observe(c);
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
  ${pics(w.worlds).length>1?worldsHTML(w,s,i)+"</article>":w.unbox&&w.unbox.video?unboxHTML(w,s)+"</article>":pics(w.walk).length>1?walkHTML(w,s)+"</article>":w.stage&&w.stage.after&&w.stage.before?storyHTML(w,s)+"</article>":w.layout==="wall"?wallHTML(w,s)+"</article>":`<div class="mos m${Math.min(tiles.length,cap)}">${mainHTML(main,w)}${tiles.map((t,j)=>tileHTML(t,j+1,j===tiles.length-1?more:0)).join("")}</div>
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
  chs.querySelectorAll(".sx").forEach(bindStage);chs.querySelectorAll(".wl").forEach(bindWall);
  chs.querySelectorAll(".wd").forEach(x=>{const w=W[+x.closest(".ch").dataset.i];bindSwap(x.querySelector(".sw"),x.querySelector(".wd-l"),pics(w.worlds),3000)});
  chs.querySelectorAll(".sc").forEach(x=>{const w=W[+x.closest(".ch").dataset.i];bindSwap(x.querySelector(".sw"),x.querySelector(".sc-l"),pics(w.scene),2200)});chs.querySelectorAll(".lo").forEach(bindLogo);chs.querySelectorAll(".cd").forEach(bindCards);
  chs.querySelectorAll(".ub").forEach(x=>bindUnbox(x,W[+x.closest(".ch").dataset.i].unbox));chs.querySelectorAll(".fs").forEach(x=>bindShots(x,W[+x.closest(".ch").dataset.i].shots));chs.querySelectorAll(".wk").forEach(x=>bindWalk(x,W[+x.closest(".ch").dataset.i]));
  chs.querySelectorAll(".cmp").forEach(bindCmp);
  chs.querySelectorAll(".cmp.reveal").forEach(c=>rio.observe(c));
  chs.querySelectorAll(".vid video").forEach(v=>{if(!RM)vio.observe(v)});
  wire();
}
chs.addEventListener("click",e=>{
  const ch=e.target.closest(".ch");if(!ch)return;const i=+ch.dataset.i;
  const k=e.target.closest("[data-k]");if(k){open(i,+k.dataset.k);return}
  const snd=e.target.closest(".snd");if(snd){const v=snd.parentNode.querySelector("video.on")||snd.parentNode.querySelector("video");v.muted=!v.muted;snd.setAttribute("aria-pressed",String(!v.muted));snd.querySelector("span").textContent=v.muted?U.snd1:U.snd0;if(!v.muted&&!snd.closest(".ub")){v.currentTime=0;const p=v.play();if(p)p.catch(()=>{})}return}
  const vv=e.target.closest(".vid");if(vv&&e.target.tagName==="VIDEO"){const x=vv.querySelector(".exp");open(i,x?+x.dataset.k:0);return}
  const hx=e.target.closest("[data-hex]");if(hx){if(navigator.clipboard)navigator.clipboard.writeText(hx.dataset.hex).then(()=>toast(U.hex),()=>{});return}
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
  if(s.t==="img"&&s.before){stage.innerHTML=`<div class="lcmp"><img src="${esc(s.src)}" alt="${esc(title+" — "+U.after)}"><img class="bf" src="${esc(s.before)}" alt="${esc(title+" — "+U.before)}"><span class="bar"></span><span class="l1">${U.before}</span><span class="l2">${U.after}</span><input type="range" min="0" max="100" value="50" aria-label="${U.before} / ${U.after}"><span class="tip">${U.drag}</span></div>`;const c=stage.querySelector(".lcmp"),r=c.querySelector("input"),im=c.querySelector("img");const f=()=>c.style.setProperty("--p",r.value+"%");r.addEventListener("input",()=>{c.classList.add("used");f()});f();demo(c,r,f);const fit=()=>requestAnimationFrame(()=>fitCmp(c,im));if(im.complete)fit();else im.onload=fit}
  else if(s.t==="img")stage.innerHTML=`<img src="${esc(s.src)}" alt="${esc(title+" — "+s.cap)}">`;
  else if(s.t==="video")stage.innerHTML=`<video src="${esc(vid(s.src))}"${s.poster?` poster="${esc(s.poster)}"`:""} controls autoplay playsinline preload="metadata"></video>`;
  else stage.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${esc(s.id)}?autoplay=1" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
  lbT.textContent=title+(s.cap&&s.cap!==title?" · "+s.cap:"");lbC.textContent=(idx+1)+" / "+cur.length;
  $("lbP").hidden=$("lbN").hidden=cur.length<2;
}
function demo(c,r,f){if(RM)return;const t0=performance.now()+350,D=2300;(function fr(n){if(!c.isConnected||c.classList.contains("used"))return;const t=Math.max(0,Math.min(1,(n-t0)/D));r.value=50+34*Math.sin(t*Math.PI*2)*(1-t*.35);f();if(t<1)requestAnimationFrame(fr)})(t0)}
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

/* hook: which one would you buy? the visitor answers, the site times the answer */
const HK={r:[{before:"uploads/hook-bag-before.webp",after:"uploads/hook-bag.webp",first:"before"}],i:0,t0:0,on:false,done:false,log:[]};
const hkC=$("hkC"),hkT=$("hkT"),hkR=$("hkR"),hkO=[...hkC.querySelectorAll(".hk-o")];
const num=(v,d)=>v.toLocaleString(L==="ar"?"ar-u-nu-arab":"en",{minimumFractionDigits:d||0,maximumFractionDigits:d||0});
function hkSet(i){
  HK.i=i;HK.done=false;HK.t0=0;const r=HK.r[i],o=r.first==="after"?[r.after,r.before]:[r.before,r.after];
  hkC.className="hk-c";hkR.innerHTML="";hkT.firstChild.textContent=num(0,1);
  const w=hkO.map((b,n)=>{const im=b.querySelector("img"),src=P(o[n]);b.disabled=false;b.dataset.pro=String(o[n]===r.after);if(im.getAttribute("src")!==src)im.src=src;return im.complete?0:new Promise(res=>{im.onload=im.onerror=res})});
  [...$("hkD").children].forEach((d,n)=>d.classList.toggle("on",n<=i));
  $("hkQ").textContent=txt(r,"question")||U.hkQ[i%U.hkQ.length];
  Promise.all(w).then(()=>{if(HK.i===i&&!HK.done&&HK.on)HK.t0=performance.now()});
  const nx=HK.r[i+1];if(nx)[nx.before,nx.after].forEach(s=>{new Image().src=P(s)});
}
function hkPick(b){
  if(HK.done)return;HK.done=true;const t=HK.t0?(performance.now()-HK.t0)/1000:0,pro=b.dataset.pro==="true",r=HK.r[HK.i];
  HK.log.push({t,pro});hkO.forEach(x=>{x.disabled=true});hkT.firstChild.textContent=num(t,1);
  const last=HK.i>=HK.r.length-1,n=HK.log.filter(x=>x.pro).length,all=HK.log.length,avg=HK.log.reduce((a,x)=>a+x.t,0)/all;
  const h=last&&all>1?U.hkEnd(num(n),num(all),n===all):pro?(t<=6?U.hkFast(num(t,1)):U.hkSlow):U.hkPhone;
  const s=last&&all>1?(n===all?U.hkEndS(num(avg,1)):U.hkEndM):pro?U.hkWhy[Math.min(HK.i,U.hkWhy.length-1)]:U.hkPhoneS;
  hkR.innerHTML=`<div class="hk-w"><img src="${esc(P(r.after))}" alt=""></div><div class="hk-p"><h2>${h}</h2><p>${esc(s)}</p><figure><img src="${esc(P(r.before))}" alt=""><figcaption>${U.hkSame}${txt(r,"note")?`<small>${esc(txt(r,"note"))}</small>`:""}</figcaption></figure><div class="hk-b"><a class="btn btn-blue" data-msg="hook" href="#contact">${U.hkWa}</a><button class="btn btn-line" type="button" data-n>${last?U.hkAgain:U.hkNext}</button></div></div>`;
  hkC.classList.add(hkO.indexOf(b)===(pro?0:1)?"s0":"s1");void hkR.offsetWidth;hkC.classList.add("res");wire();
}
hkO.forEach(b=>b.addEventListener("click",()=>hkPick(b)));
hkR.addEventListener("click",e=>{if(e.target.closest("[data-n]")){if(HK.i>=HK.r.length-1){HK.log=[];hkSet(0)}else hkSet(HK.i+1);hkO[0].focus({preventScroll:true})}});
setInterval(()=>{if(HK.t0&&!HK.done&&HK.on){const v=(performance.now()-HK.t0)/1000;if(v<100)hkT.firstChild.textContent=num(v,1)}},100);
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!HK.on&&!HK.done)HK.t0=performance.now();HK.on=v},{threshold:.4}).observe(hkC);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!HK.done&&HK.on)HK.t0=performance.now()});
hkSet(0);

/* theme */
const tm=document.querySelector('meta[name="theme-color"]');
function paintTheme(){if(tm)tm.content=R.dataset.theme==="dark"?"#07080c":"#ffffff"}
$("theme").addEventListener("click",()=>{const t=R.dataset.theme==="dark"?"light":"dark";R.dataset.theme=t;try{localStorage.setItem("aas-theme",t)}catch(e){}paintTheme()});
paintTheme();

/* mobile dock */
const dock=$("dock");
new IntersectionObserver(es=>es.forEach(x=>dock.classList.toggle("on",!x.isIntersecting))).observe($("top"));

/* data */
fetch(P("content/hook.json"),{cache:"no-cache"}).then(r=>r.ok?r.json():0).then(d=>{const r=d&&(d.rounds||[]).filter(x=>x&&x.before&&x.after);if(r&&r.length){HK.r=r;$("hkD").innerHTML=r.map(()=>"<i></i>").join("");if(!HK.done&&HK.i===0&&!HK.log.length)hkSet(0)}}).catch(()=>{});
const get=u=>fetch(P(u),{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return r.json()});
/* some servers send a film only as one piece and Safari refuses that: fetch it whole and play it from memory */
document.addEventListener("error",e=>{
  const t=e.target,v=t.tagName==="SOURCE"?t.parentNode:t.tagName==="VIDEO"?t:0;if(!v||v.tagName!=="VIDEO"||v.dataset.mem)return;const u=t.src;if(!/\.mp4/.test(u))return;v.dataset.mem=1;
  fetch(u).then(r=>r.ok?r.blob():0).then(b=>{if(!b)return;if(t!==v)t.remove();v.src=URL.createObjectURL(new Blob([b],{type:"video/mp4"}));v.load();const r=v.getBoundingClientRect();if(!v.closest(".ub")&&r.top<innerHeight&&r.bottom>0){const p=v.play();if(p)p.catch(()=>{})}}).catch(()=>{});
},true);
Promise.allSettled([get("content/works.json"),get("content/settings.json"),get("content/small.json")]).then(([w,s,m])=>{
  if(m.status==="fulfilled"&&Array.isArray(m.value))SML=new Set(m.value);
  if(w.status==="fulfilled")W=(w.value.works||[]).filter(x=>x&&x.title);
  if(s.status==="fulfilled")S=s.value||{};
  if(S.photo){const ph=document.querySelector(".ph");if(ph){const im=new Image();im.className="photo";im.alt=L==="ar"?"أحمد":"Ahmed";im.onload=()=>ph.classList.add("has");im.src=P(S.photo);ph.append(im)}}
  render();
  const h=decodeURIComponent(location.hash.slice(1));if(h.startsWith("w-")){const el=$(h);if(el)requestAnimationFrame(()=>el.scrollIntoView())}
});
wire();
}
