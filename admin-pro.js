/* Extra admin tools: discounts, announcement, QR codes, stats, filters, undo/redo, health check, change review, CSV */
(function(){
"use strict";
var D=document,$=function(s,r){return(r||D).querySelector(s)};
function el(t,c,h){var e=D.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function F(n){return typeof fa==="function"?fa(String(n)):String(n)}
function X(s){return typeof esc==="function"?esc(s):String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var NS="argacafe-werya1992w";
function nh(s){var h=5381;s=String(s);for(var k=0;k<s.length;k++)h=((h<<5)+h+s.charCodeAt(k))>>>0;return h.toString(36)}

/* ---------- modal ---------- */
function modal(title,html,foot){
  var o=el("div");o.style.cssText="position:fixed;inset:0;z-index:10000;background:#000a;display:flex;align-items:flex-end;justify-content:center";
  var c=el("div","card");c.style.cssText="width:100%;max-width:560px;max-height:86vh;overflow:auto;margin:0;border-radius:18px 18px 0 0;padding:16px";
  c.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">'+X(title)+'</h2><button type="button" class="btn sec sm" data-x>بستن</button></div><div data-b>'+html+'</div>'+(foot||"");
  o.appendChild(c);D.body.appendChild(o);
  function close(){o.remove()}
  c.querySelector("[data-x]").onclick=close;o.addEventListener("click",function(e){if(e.target===o)close()});
  return {box:c.querySelector("[data-b]"),root:c,close:close};
}

/* ---------- defaults ---------- */
function dsc(){var d=SITE.disc=SITE.disc||{};if(d.on==null)d.on=1;if(d.pct==null)d.pct=2;d.hh=d.hh||{on:0,from:"15:00",to:"17:00",pct:10};return d}
function asc(){var a=SITE.asc=SITE.asc||{};if(a.mus==null)a.mus=1;if(!Array.isArray(a.tracks))a.tracks=["midnight","rain","espresso","dusk"];if(!a.def)a.def="midnight";if(a.vol==null)a.vol=55;return a}
var TRN={midnight:"نیمه‌شب کافه",rain:"باران پشت پنجره",espresso:"اسپرسوی گرم",dusk:"غروب جاز"};
function ann(){var a=SITE.ann=SITE.ann||{};if(a.on==null)a.on=0;["fa","en","ku","from","to"].forEach(function(k){if(a[k]==null)a[k]=""});return a}

/* ---------- ترتیب و گروه‌بندی کارت‌های تنظیمات ---------- */
var MG=["اعلان بالای سایت","آمار","ابزارهای مدیریت","دسترسی مدیران (ورود با گوگل)","تخفیف‌ها","سفارش و QR میزها","نسخه‌های قبلی منو","#devCard"];
var ORG=[["لوگو",["لوگو"]],["قالب‌ها و ظاهر",["#tplCard"]],["بازی‌ها و سرگرمی",["بازی‌ها و سرگرمی","قفل راست‌کلیک"]],["اطلاعات و ویژگی‌ها",["ویژگی‌های ویژه","اطلاعات تماس"]],["دانلود و چاپ",["#dlCard","نسخه‌های قبلی منو"]],["مدیریت و ابزارها",["#mgmtCard"]]];
function cardKey(c){var h=c.firstElementChild;return c.id==="devCard"?"#devCard":(c.id==="tplCard"||c.id==="mgmtCard"||c.id==="dlCard"?"#"+c.id:(h&&h.tagName==="H2"?h.textContent.trim():""))}
var OPENK="arga_admin_open";
function openSet(){try{return JSON.parse(localStorage.getItem(OPENK)||"[]")}catch(e){return[]}}
function saveOpen(){try{var v=$("#infoView"),k=[];[].forEach.call(v.querySelectorAll(".fold:not(.shut)"),function(c){var t=cardKey(c);if(t)k.push(t)});[].forEach.call(v.querySelectorAll("details.tsec[open]"),function(d){k.push("tsec:"+d.firstElementChild.textContent.trim())});localStorage.setItem(OPENK,JSON.stringify(k))}catch(e){}}
function foldCard(c){if(c.dataset.fold)return;c.dataset.fold=1;c.classList.add("fold");if(openSet().indexOf(cardKey(c))<0)c.classList.add("shut");var t=c.firstElementChild;if(!t)return;t.setAttribute("role","button");t.tabIndex=0;
  var f=function(){c.classList.toggle("shut");saveOpen();updateChips()};t.addEventListener("click",f);t.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}})}
function sect(title){var d=el("details");d.className="trd tsec";if(openSet().indexOf("tsec:"+title)>=0)d.open=true;var s=el("summary");s.textContent=title;d.appendChild(s);return d}
function buildTpl(v){
  if($("#tplCard")||!$("#tpR")||!$("#tbPv"))return;
  var tb=$("#tbPv").closest(".card"),pro=$("#tpR").closest(".card"),ap=null;
  [].forEach.call(v.querySelectorAll(".card"),function(c){if(c.firstElementChild&&c.firstElementChild.textContent.trim()==="ظاهر سایت")ap=c});
  var card=el("div","card");card.id="tplCard";var h=el("h2");h.textContent="قالب‌ها و ظاهر";card.appendChild(h);
  var ds=[].filter.call(pro.children,function(x){return x.tagName==="DETAILS"});
  var s0=sect("قالب اولیه برای بازدیدکننده‌ها"),s1=sect("ظاهر کلی سایت (فونت و رنگ)"),s2=sect("قالب میز"),s3=sect("قالب ASCII Art");
  if(ds[0]){[].slice.call(ds[0].children,1).forEach(function(x){s0.appendChild(x)})}
  if(ap){[].slice.call(ap.children,1).forEach(function(x){s1.appendChild(x)})}
  [].slice.call(tb.children,1).forEach(function(x){s2.appendChild(x)});
  ds.slice(1).forEach(function(d){var t=d.firstElementChild,w=el("details");w.className="trd";var sm=el("summary");sm.innerHTML=t.innerHTML.replace(/^ASCII Art:\s*/,"");w.appendChild(sm);[].slice.call(d.children,1).forEach(function(x){w.appendChild(x)});s3.appendChild(w)});
  [s0,s1,s2,s3].forEach(function(x){card.appendChild(x)});
  v.appendChild(card);
  [tb,pro,ap].forEach(function(x){if(x&&x.parentNode)x.parentNode.removeChild(x)});
}
var MGG=[["فروش و ارتباط با مشتری",["اعلان بالای سایت","تخفیف‌ها","سفارش و QR میزها"]],["آمار و ابزارها",["آمار","ابزارهای مدیریت"]],["مدیران",["دسترسی مدیران (ورود با گوگل)"]],["منطقه‌ی خطر: برگرداندن و گزینه‌های پیشرفته",["#devCard"]]];
function buildMg(v){
  var m=$("#mgmtCard");if(!m){m=el("div","card");m.id="mgmtCard";var h=el("h2");h.textContent="مدیریت و ابزارها";m.appendChild(h);v.appendChild(m)}
  var by={};[].forEach.call(v.querySelectorAll(".card"),function(c){if(c!==m){var k=cardKey(c);if(k&&!by[k])by[k]=c}});
  MGG.forEach(function(g,gi){var cs=g[1].map(function(k){return by[k]}).filter(Boolean);var lb=m.querySelector('.mgl[data-g="'+gi+'"]');
    if(!cs.length){if(lb)lb.style.display="none";return}
    if(!lb){lb=el("div");lb.className="mgl"+(gi===3?" dz":"");lb.dataset.g=gi;lb.textContent=g[0]}
    lb.style.display="";m.appendChild(lb);
    cs.forEach(function(c){c.classList.add("mgsec");m.appendChild(c);foldCard(c)})});
}
function chipText(k){
  try{
    if(k==="اعلان بالای سایت")return ann().on?"فعال":"خاموش";
    if(k==="تخفیف‌ها"){var d=dsc();return "گوگل "+(d.on?d.pct+"٪":"خاموش")+" · ساعت خوش "+(d.hh&&d.hh.on?d.hh.pct+"٪":"خاموش")}
    if(k==="سفارش و QR میزها")return "واتساپ "+(SITE.wo!==0?"روشن":"خاموش");
  }catch(e){}
  return "";
}
function updateChips(){
  var m=$("#mgmtCard");if(!m)return;
  [].forEach.call(m.querySelectorAll(".mgsec"),function(c){var h=c.firstElementChild,k=cardKey(c),t=chipText(k);if(!h||!t)return;
    var ch=h.querySelector(".chip");if(!ch){ch=el("span");ch.className="chip";h.appendChild(ch)}ch.textContent=t})
}
function setupSearch(v){
  if($("#setSearch"))return;
  var q=el("input");q.id="setSearch";q.type="search";q.placeholder="جستجوی تنظیمات (مثلاً تخفیف، QR، قالب، بازی)";q.className="setq";v.insertBefore(q,v.firstChild);
  q.addEventListener("input",function(){
    var t=q.value.trim().toLowerCase(),tops=[].filter.call(v.children,function(c){return c.classList&&(c.classList.contains("card")||c.classList.contains("gh2"))});
    var subs=[].slice.call(v.querySelectorAll("#mgmtCard>.mgsec,#tplCard>.tsec"));
    if(!t){tops.concat(subs).forEach(function(c){c.style.display=""});[].forEach.call(v.querySelectorAll(".mgl"),function(l){l.style.display=""});buildMg(v);return}
    var anyCard=false;
    tops.forEach(function(c){if(c.classList.contains("gh2")){c.style.display="none";return}
      var hit=c.textContent.toLowerCase().indexOf(t)>=0;c.style.display=hit?"":"none";if(hit){anyCard=true;c.classList.remove("shut")}});
    subs.forEach(function(c){var hit=c.textContent.toLowerCase().indexOf(t)>=0;c.style.display=hit?"":"none";if(hit){c.classList.remove("shut");if(c.tagName==="DETAILS")c.open=true}});
    [].forEach.call(v.querySelectorAll(".mgl"),function(l){l.style.display="none"});
  })
}
function organize(){
  var v=$("#infoView");if(!v)return;
  try{buildTpl(v)}catch(e){}buildMg(v);
  [].forEach.call(v.querySelectorAll(".gh2"),function(n){n.remove()});
  var all=[].filter.call(v.querySelectorAll(".card"),function(c){return !c.parentNode.closest(".card")}),by={};
  all.forEach(function(c){var k=cardKey(c);if(k&&!by[k])by[k]=c});
  var used=[];
  ORG.forEach(function(g){var cs=g[1].map(function(k){return by[k]}).filter(Boolean);if(!cs.length)return;
    if(cs.length>1){var h=el("div");h.className="gh2";h.textContent=g[0];v.appendChild(h)}
    cs.forEach(function(c){v.appendChild(c);used.push(c)})});
  all.forEach(function(c){if(used.indexOf(c)<0)v.appendChild(c)});
  var pc=$("#proCards");if(pc)v.appendChild(pc);
  ["بازی‌ها و سرگرمی","قفل راست‌کلیک","ویژگی‌های ویژه","اطلاعات تماس"].forEach(function(k){if(by[k])foldCard(by[k])});
  var m=$("#mgmtCard");if(m)foldCard(m);var t=$("#tplCard");if(t)foldCard(t);
  [].forEach.call(v.querySelectorAll("p.mut"),function(p){if(p.dataset.q||p.id==="tbCap"||p.id==="dgWMsg"||p.textContent.trim().length<45)return;p.dataset.q=1;
    var b=el("button");b.type="button";b.className="qb";b.textContent="؟";b.setAttribute("aria-label","راهنما");p.style.display="none";
    b.onclick=function(e){e.preventDefault();e.stopPropagation();var o=p.style.display==="none";p.style.display=o?"":"none";b.classList.toggle("on",o)};
    var pv=p.previousElementSibling;if(pv&&pv.classList&&pv.classList.contains("lbl"))pv.appendChild(b);else p.parentNode.insertBefore(b,p)});
  setupSearch(v);updateChips();
  if(!v.dataset.ob){v.dataset.ob=1;v.addEventListener("toggle",function(e){if(e.target.classList&&e.target.classList.contains("tsec"))saveOpen()},true);v.addEventListener("change",function(){updateChips()},true)}
}
/* ---------- settings cards ---------- */
var cardsBuilt=false;
function buildCards(){
  if(cardsBuilt||!$("#infoView"))return;cardsBuilt=true;
  var wrap=el("div");wrap.id="proCards";
  wrap.innerHTML=
  '<div class="card"><h2>قالب‌های سایت</h2>'+
   '<details class="trd"><summary>قالب اولیه برای بازدیدکننده‌ها</summary>'+
   '<div id="tpR" style="display:flex;flex-direction:column;gap:6px;margin-bottom:6px">'+
    '<label class="tg2"><span>قالب پیش‌فرض</span><input type="radio" name="tpl" value="default"></label>'+
    '<label class="tg2"><span>قالب میز</span><input type="radio" name="tpl" value="table"></label>'+
    '<label class="tg2"><span>ASCII Art</span><input type="radio" name="tpl" value="ascii"></label></div>'+
   '<p class="mut" style="margin:0 0 12px;font-size:12px">هر بازدیدکننده می‌تونه از منوی کنار اسم بالای سایت قالب دلخواهش رو انتخاب کنه. این‌جا فقط مشخص می‌شه کسایی که هنوز انتخاب نکردن، سایت رو با کدوم قالب ببینن. تغییر قالب هیچ اطلاعاتی رو پاک نمی‌کنه.</p>'+
   '</details><details class="trd"><summary>ASCII Art: دکمه‌ی موسیقی (روشن / خاموش)</summary>'+
   '<label class="tg2"><span>نمایش دکمه‌ی موسیقی</span><input type="checkbox" id="amOn"></label>'+
   '</details><details class="trd"><summary>ASCII Art: موسیقی‌ها و میزان صدا (Lo-fi Jazz)</summary>'+
   '<div id="amT" style="display:flex;flex-direction:column;gap:6px;margin:6px 0"></div>'+
   '<div class="lbl">موسیقی پیش‌فرض</div><select id="amDef"></select>'+
   '<div class="lbl" style="margin-top:8px">میزان صدای اولیه <span id="amVV" class="mut"></span></div><input id="amVol" type="range" min="0" max="100" step="5" style="width:100%">'+
   '<p class="mut" style="margin:6px 0 0;font-size:12px">موسیقی‌ها اورجینال و بدون کلام هستن و با کد ساخته می‌شن، پس مشکل حق نشر ندارن. موسیقی به‌صورت پیش‌فرض خاموشه و فقط با زدن دکمه‌ی پخش شروع می‌شه. با ▶ می‌تونی همین‌جا گوش بدی.</p></details></div>'+
  '<div class="card"><h2>تخفیف‌ها</h2>'+
   '<label class="tg2"><span>تخفیف ورود با گوگل</span><input type="checkbox" id="pdOn"></label>'+
   '<div class="lbl">درصد تخفیف ورود با گوگل</div><input id="pdPct" type="number" min="1" max="60" inputmode="numeric" dir="ltr" style="margin-bottom:10px">'+
   '<label class="tg2"><span>ساعت خوش (برای همه‌ی بازدیدکننده‌ها)</span><input type="checkbox" id="hhOn"></label>'+
   '<div class="g2"><div><div class="lbl">از ساعت</div><input id="hhFrom" type="time" dir="ltr"></div><div><div class="lbl">تا ساعت</div><input id="hhTo" type="time" dir="ltr"></div></div>'+
   '<div class="lbl" style="margin-top:8px">درصد تخفیف ساعت خوش</div><input id="hhPct" type="number" min="1" max="60" inputmode="numeric" dir="ltr">'+
   '<p class="mut" style="margin:8px 0 0;font-size:12px">ساعت‌ها به وقت تهران است. اگه ساعت خوش فعال باشه و مشتری هم با گوگل وارد شده باشه، تخفیف بزرگ‌تر اعمال می‌شه، نه جمع هر دو. توی ساعت خوش یه نوار اعلان هم بالای سایت دیده می‌شه.</p></div>'+
  '<div class="card"><h2>اعلان بالای سایت</h2>'+
   '<label class="tg2"><span>نمایش اعلان</span><input type="checkbox" id="anOn"></label>'+
   '<div class="lbl">متن فارسی</div><input id="anFa" maxlength="120">'+
   '<div class="lbl" style="margin-top:6px">متن انگلیسی (اختیاری)</div><input id="anEn" maxlength="120" dir="ltr">'+
   '<div class="lbl" style="margin-top:6px">متن کوردی (اختیاری)</div><input id="anKu" maxlength="120">'+
   '<div class="g2" style="margin-top:6px"><div><div class="lbl">از تاریخ (اختیاری)</div><input id="anFrom" type="date" dir="ltr"></div><div><div class="lbl">تا تاریخ (اختیاری)</div><input id="anTo" type="date" dir="ltr"></div></div>'+
   '<p class="mut" style="margin:8px 0 0;font-size:12px">مثلاً «فردا تعطیلیم» یا «منوی جدید اضافه شد». اگه تاریخ نذاری، تا وقتی روشنه نشون داده می‌شه. مشتری می‌تونه با ✕ ببندتش.</p></div>'+
  '<div class="card"><h2>سفارش و QR میزها</h2>'+
   '<label class="tg2"><span>دکمه‌ی ارسال سفارش به واتساپ (توی قالب میز)</span><input type="checkbox" id="woOn"></label>'+
   '<p class="mut" id="woHint" style="margin:0 0 10px;font-size:12px"></p>'+
   '<div class="g2"><div><div class="lbl">تعداد میزها</div><input id="qrN" type="number" min="1" max="80" value="10" inputmode="numeric" dir="ltr"></div><div><div class="lbl">آدرس سایت</div><input id="qrU" dir="ltr"></div></div>'+
   '<div style="margin-top:10px"><button type="button" class="btn sec sm" id="qrGo">ساخت QR میزها برای چاپ</button></div>'+
   '<p class="mut" style="margin:8px 0 0;font-size:12px">هر QR به سایت با شماره‌ی میز می‌ره و شماره‌ی میز توی پیام سفارش واتساپ نوشته می‌شه.</p></div>'+
  '<div class="card"><h2>آمار</h2><div id="stOut" class="mut">برای دیدن آمار بزن.</div><div style="margin-top:10px"><button type="button" class="btn sec sm" id="stGo">دریافت آمار</button></div></div>'+
  '<div class="card"><h2>ابزارهای مدیریت</h2><div style="display:flex;flex-wrap:wrap;gap:8px">'+
   '<button type="button" class="btn sec sm" id="tlDiff">مرور تغییرات ذخیره‌نشده</button>'+
   '<button type="button" class="btn sec sm" id="tlHealth">بررسی سلامت منو</button>'+
   '<button type="button" class="btn sec sm" id="tlCsvOut">خروجی CSV</button>'+
   '<button type="button" class="btn sec sm" id="tlCsvIn">ورودی CSV</button><input type="file" id="tlCsvFile" accept=".csv,text/csv" class="hide"></div>'+
   '<p class="mut" style="margin:8px 0 0;font-size:12px">خروجی CSV رو با اکسل باز کن، قیمت یا اسم‌ها رو عوض کن و دوباره با «ورودی CSV» بخون. قبل از اعمال، خلاصه‌ی تغییرات رو می‌بینی.</p></div>';
  var anchor=$("#tbPv")&&$("#tbPv").closest(".card");
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(wrap,anchor.nextSibling);else $("#infoView").appendChild(wrap);
  bind();
}
function bind(){
  var i=function(id){return D.getElementById(id)};
  D.querySelectorAll('input[name="tpl"]').forEach(function(r){r.onchange=function(e){if(e.target.checked){SITE.tpl=e.target.value;bar()}}});
  i("amOn").onchange=function(e){asc().mus=e.target.checked?1:0;bar()};
  i("amDef").onchange=function(e){asc().def=e.target.value;bar()};
  i("amVol").oninput=function(e){asc().vol=+e.target.value;i("amVV").textContent="("+F(e.target.value)+"٪)";bar()};
  i("pdOn").onchange=function(e){dsc().on=e.target.checked?1:0;bar()};
  i("pdPct").oninput=function(e){dsc().pct=Math.min(60,Math.max(0,+e.target.value||0));bar()};
  i("hhOn").onchange=function(e){dsc().hh.on=e.target.checked?1:0;bar()};
  i("hhFrom").oninput=function(e){dsc().hh.from=e.target.value;bar()};
  i("hhTo").oninput=function(e){dsc().hh.to=e.target.value;bar()};
  i("hhPct").oninput=function(e){dsc().hh.pct=Math.min(60,Math.max(0,+e.target.value||0));bar()};
  i("anOn").onchange=function(e){ann().on=e.target.checked?1:0;bar()};
  [["anFa","fa"],["anEn","en"],["anKu","ku"],["anFrom","from"],["anTo","to"]].forEach(function(p){i(p[0]).oninput=function(e){ann()[p[1]]=e.target.value.trim();bar()}});
  i("woOn").onchange=function(e){SITE.wo=e.target.checked?1:0;bar()};
  i("qrGo").onclick=qrPrint;i("stGo").onclick=stats;
  i("tlDiff").onclick=showDiff;i("tlHealth").onclick=health;i("tlCsvOut").onclick=csvOut;
  i("tlCsvIn").onclick=function(){i("tlCsvFile").click()};
  i("tlCsvFile").addEventListener("change",function(e){var f=e.target.files[0];e.target.value="";if(f)csvIn(f)});
}
function fillCards(){
  if(!cardsBuilt)return;var i=function(id){return D.getElementById(id)},d=dsc(),a=ann();
  var tv=SITE.tpl||"default";D.querySelectorAll('input[name="tpl"]').forEach(function(r){r.checked=r.value===tv});
  var ac=asc();i("amOn").checked=ac.mus!==0;i("amVol").value=ac.vol;i("amVV").textContent="("+F(ac.vol)+"٪)";
  i("amT").innerHTML=Object.keys(TRN).map(function(k){return'<div style="display:flex;align-items:center;gap:8px"><label class="tg2" style="flex:1;margin:0"><span>'+TRN[k]+'</span><input type="checkbox" data-trk="'+k+'"'+(ac.tracks.indexOf(k)>-1?" checked":"")+'></label><button type="button" class="btn sec sm" data-pv="'+k+'">▶</button></div>'}).join("");
  var sel=i("amDef");sel.innerHTML=Object.keys(TRN).map(function(k){return'<option value="'+k+'"'+(ac.def===k?" selected":"")+'>'+TRN[k]+'</option>'}).join("");
  i("pdOn").checked=d.on!==0;i("pdPct").value=d.pct;i("hhOn").checked=!!d.hh.on;i("hhFrom").value=d.hh.from;i("hhTo").value=d.hh.to;i("hhPct").value=d.hh.pct;
  i("anOn").checked=!!a.on;i("anFa").value=a.fa;i("anEn").value=a.en;i("anKu").value=a.ku;i("anFrom").value=a.from;i("anTo").value=a.to;
  i("woOn").checked=SITE.wo!==0;
  var w=String(INFO.wa||INFO.phone||"").replace(/\D/g,"");
  i("woHint").textContent=w.length>=8?"شماره‌ی واتساپ ثبت شده، پس دکمه کار می‌کنه.":"اول شماره‌ی واتساپ رو توی اطلاعات تماس بنویس، وگرنه دکمه نمایش داده نمی‌شه.";
  if(!i("qrU").value)i("qrU").value=location.origin+location.pathname.replace(/[^\/]*$/,"");
}

/* template card: track list + preview */
var PV=null,PVID="";
D.addEventListener("change",function(e){
  var t=e.target;if(!t.matches||!t.matches("[data-trk]"))return;
  var a=asc(),k=t.dataset.trk,i=a.tracks.indexOf(k);
  if(t.checked&&i<0)a.tracks.push(k);if(!t.checked&&i>-1)a.tracks.splice(i,1);
  if(!a.tracks.length){a.tracks.push(k);t.checked=true;toast("حداقل یه موسیقی باید فعال بمونه.")}
  if(a.tracks.indexOf(a.def)<0){a.def=a.tracks[0];var s=D.getElementById("amDef");if(s)s.value=a.def}
  bar();
});
D.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-pv]");if(!b)return;
  var id=b.dataset.pv;
  (async function(){
    if(!window.argaLofi){await new Promise(function(ok,no){var s=el("script");s.src="lofi.js?v=1";s.onload=ok;s.onerror=no;D.head.appendChild(s)})}
    if(!PV)PV=new argaLofi.Player();
    D.querySelectorAll("[data-pv]").forEach(function(x){x.textContent="▶"});
    if(PV.state()==="playing"&&PVID===id){PV.stop();PVID="";return}
    PV.volume(asc().vol/100);await PV.start(id);PVID=id;b.textContent="■";
  })().catch(function(){toast("پخش موسیقی ممکن نشد.","err")});
});

/* ---------- QR print ---------- */
function qrPrint(){
  if(typeof qrcode!=="function"){toast("کتابخانه‌ی QR بارگذاری نشده.","err");return}
  var n=Math.min(80,Math.max(1,+$("#qrN").value||1)),u=($("#qrU").value||"").trim();
  if(!/^https?:\/\//i.test(u)){toast("آدرس سایت باید با https:// شروع بشه.","err");return}
  var cells="";
  for(var k=1;k<=n;k++){
    var q=qrcode(0,"M");q.addData(u+(u.indexOf("?")>-1?"&":"?")+"t="+k);q.make();
    cells+='<div class="c">'+q.createSvgTag({cellSize:6,margin:2,scalable:true})+'<b>میز '+F(k)+'</b><small>'+X(INFO.name||"")+'</small></div>';
  }
  var w=window.open("","_blank");if(!w){toast("پنجره‌ی چاپ بلاک شد. اجازه‌ی پاپ‌آپ بده.","err");return}
  w.document.write('<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><title>QR میزها</title><style>@page{size:A4;margin:10mm}body{font-family:system-ui,sans-serif;margin:0}.g{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm}.c{border:1px dashed #999;border-radius:8px;padding:8px;text-align:center;break-inside:avoid}.c svg{width:100%;height:auto}.c b{display:block;font-size:20px;margin-top:4px}.c small{color:#555}.bar{padding:10px;background:#eee;text-align:center}@media print{.bar{display:none}}</style><div class="bar"><button onclick="print()">چاپ</button></div><div class="g">'+cells+'</div>');
  w.document.close();
}

/* ---------- stats ---------- */
async function getv(k){try{var r=await fetch("https://abacus.jasoncameron.dev/get/"+NS+"/"+k);if(!r.ok)return 0;var j=await r.json();return +j.value||0}catch(e){return 0}}
async function stats(){
  var out=$("#stOut");out.textContent="در حال دریافت...";
  var names=[];CATS.forEach(function(c){c.items.forEach(function(i){if(i.n)names.push(i.n)})});
  var base=await Promise.all([getv("visits"),getv("gl"),getv("ord")]),rows=[];
  for(var s=0;s<names.length;s+=8){
    var part=names.slice(s,s+8),vals=await Promise.all(part.map(function(n){return getv("pk-"+nh(n))}));
    part.forEach(function(n,k){if(vals[k]>0)rows.push([n,vals[k]])});
  }
  rows.sort(function(a,b){return b[1]-a[1]});
  out.innerHTML='<div class="g2"><div><b>'+F(base[0])+'</b><br><span class="mut">بازدید</span></div><div><b>'+F(base[1])+'</b><br><span class="mut">ورود با گوگل</span></div></div><div style="margin-top:8px"><b>'+F(base[2])+'</b> <span class="mut">سفارش ارسال‌شده به واتساپ</span></div>'+
   '<div class="lbl" style="margin-top:10px">پرانتخاب‌ترین آیتم‌ها در قالب میز</div>'+(rows.length?rows.slice(0,10).map(function(r,k){return'<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line,#eee)"><span>'+F(k+1)+'. '+X(r[0])+'</span><b>'+F(r[1])+'</b></div>'}).join(""):'<span class="mut">هنوز انتخابی ثبت نشده.</span>');
}

/* ---------- history (undo/redo) ---------- */
var H=[],HI=-1,lock=false,tmr=null,BASEL="";
function snap(){return JSON.stringify({C:CATS,G:GALLERY,I:INFO,S:SITE},function(k,v){return(k==="_open"||k==="_edit"||k==="_tr")?undefined:v})}
function upd(){var u=$("#pUndo"),r=$("#pRedo");if(u)u.disabled=HI<=0;if(r)r.disabled=HI>=H.length-1}
function push(){var s=snap();if(H[HI]===s)return;H=H.slice(0,HI+1);H.push(s);if(H.length>80)H.shift();HI=H.length-1;upd()}
function restore(s){var o=JSON.parse(s);lock=true;CATS=o.C;GALLERY=o.G;INFO=o.I;SITE=o.S;try{render()}catch(e){}try{renderInfo()}catch(e){}try{fillCards();renderTb()}catch(e){}bar();lock=false;upd()}
function undo(){if(HI>0){HI--;restore(H[HI])}}
function redo(){if(HI<H.length-1){HI++;restore(H[HI])}}

/* ---------- filters ---------- */
var PF={};
var FL=[["nophoto","بدون عکس"],["off","ناموجود"],["notr","بدون ترجمه"],["zero","بدون قیمت"],["sch","ساعت‌دار"]];
function match(i){
  if(PF.nophoto&&i.photo)return false;if(PF.off&&!i.off)return false;
  if(PF.notr&&!((SITE.en!==0&&!i.en)||(SITE.ku!==0&&!i.ku)))return false;
  if(PF.zero&&(+i.p>0))return false;if(PF.sch&&!i.sch)return false;return true;
}
function applyFilter(){
  var any=Object.keys(PF).some(function(k){return PF[k]});var cnt=0;
  D.querySelectorAll("#cats .cat").forEach(function(box){
    var vis=0;box.querySelectorAll(".it").forEach(function(row){
      var it=CATS[+row.dataset.c]&&CATS[+row.dataset.c].items[+row.dataset.i],ok=!any||(it&&match(it));row.style.display=ok?"":"none";if(ok)vis++;
    });
    box.style.display=(any&&!vis)?"none":"";if(any&&vis)box.open=true;cnt+=vis;
  });
  var c=$("#pfCnt");if(c)c.textContent=any?(F(cnt)+" مورد"):"";
}
function buildFilters(){
  var s=$("#search");if(!s||$("#pfRow"))return;
  var r=el("div");r.id="pfRow";r.style.cssText="display:flex;flex-wrap:wrap;gap:6px;margin:-4px 0 12px;align-items:center";
  r.innerHTML=FL.map(function(f){return'<button type="button" class="btn sec sm" data-pf="'+f[0]+'">'+f[1]+'</button>'}).join("")+'<span id="pfCnt" class="mut"></span>';
  s.parentNode.insertBefore(r,s.nextSibling);
  r.addEventListener("click",function(e){var b=e.target.closest("[data-pf]");if(!b)return;var k=b.dataset.pf;PF[k]=!PF[k];b.classList.toggle("on",!!PF[k]);b.style.outline=PF[k]?"2px solid var(--accent,#b87333)":"";applyFilter()});
}

/* ---------- diff ---------- */
function key(c,i){return c+"\u0001"+i}
function flat(o){var m={};o.C.forEach(function(c){c.items.forEach(function(i){m[key(c.t,i.n)]=i})});return m}
function diffs(){
  var A=JSON.parse(BASEL||snap()),B=JSON.parse(snap()),a=flat(A),b=flat(B),out={add:[],del:[],price:[],off:[],other:[],sets:[]};
  Object.keys(b).forEach(function(k){var n=k.split("\u0001")[1];if(!(k in a))out.add.push(n);else{var x=a[k],y=b[k];
    if(+x.p!==+y.p)out.price.push(n+": "+F(x.p)+" ← "+F(y.p));
    if(!!x.off!==!!y.off)out.off.push(n+": "+(y.off?"ناموجود شد":"موجود شد"));
    var ch=["d","e","tag","old","en","ed","ku","kd","sch","photo"].filter(function(f){return String(x[f]||"")!==String(y[f]||"")});if(ch.length)out.other.push(n+" ("+ch.length+" مورد)");}});
  Object.keys(a).forEach(function(k){if(!(k in b))out.del.push(k.split("\u0001")[1])});
  var names={name:"نام کافه",phone:"تلفن",wa:"واتساپ",address:"آدرس",hours:"ساعت کاری",map:"نقشه",instagram:"اینستاگرام"};
  ["I","S"].forEach(function(p){var x=A[p]||{},y=B[p]||{};Object.keys(Object.assign({},x,y)).forEach(function(k){if(JSON.stringify(x[k])!==JSON.stringify(y[k]))out.sets.push((p==="I"?(names[k]||"اطلاعات: "+k):"تنظیم: "+k))})});
  if(JSON.stringify(A.C.map(function(c){return c.t}))!==JSON.stringify(B.C.map(function(c){return c.t})))out.sets.push("دسته‌ها (نام یا ترتیب)");
  return out;
}
function showDiff(){
  var d=diffs(),sec=function(t,a){return a.length?'<div class="lbl" style="margin-top:10px">'+t+' ('+F(a.length)+')</div>'+a.slice(0,60).map(function(x){return'<div style="padding:3px 0">'+X(x)+'</div>'}).join("")+(a.length>60?'<div class="mut">و '+F(a.length-60)+' مورد دیگر</div>':""):""};
  var h=sec("آیتم‌های جدید",d.add)+sec("آیتم‌های حذف‌شده",d.del)+sec("تغییر قیمت",d.price)+sec("تغییر موجودی",d.off)+sec("تغییرات دیگر آیتم‌ها",d.other)+sec("اطلاعات و تنظیمات",d.sets);
  modal("مرور تغییرات",h||'<p class="mut">هیچ تغییر ذخیره‌نشده‌ای نیست.</p>');
}

/* ---------- health ---------- */
function health(){
  var photo=[],tr=[],zero=[],dup=[],long=[],sch=[],emp=[],seen={},names={};
  CATS.forEach(function(c){if(!c.items.length)emp.push(c.t);c.items.forEach(function(i){
    var n=i.n||"(بدون نام)",at=n+" ("+c.t+")";if(!i.photo)photo.push(at);
    if(i.n&&((SITE.en!==0&&!i.en)||(SITE.ku!==0&&!i.ku)))tr.push(at);
    if(!(+i.p>0))zero.push(at);if(i.n&&seen[i.n])dup.push(at);seen[i.n]=1;
    if(n.length>35)long.push(at);if(i.sch&&!/^\s*\d{1,2}:\d{2}\s*-\s*\d{1,2}:\d{2}\s*$/.test(i.sch))sch.push(at+": "+i.sch);
  })});
  var info=[];["phone","address","hours","map","instagram"].forEach(function(k){if(!INFO[k])info.push(k)});
  var sec=function(t,a,lv){return a.length?'<div class="lbl" style="margin-top:10px;color:var(--'+(lv==="bad"?"bad":"mut")+')">'+t+' ('+F(a.length)+')</div>'+a.slice(0,40).map(function(x){return'<div style="padding:3px 0">'+X(x)+'</div>'}).join("")+(a.length>40?'<div class="mut">و '+F(a.length-40)+' مورد دیگر</div>':""):""};
  var m=modal("بررسی سلامت منو",sec("آیتم بدون قیمت",zero,"bad")+sec("نام تکراری",dup,"bad")+sec("ساعت نمایش نامعتبر (مثل 08:00-12:00)",sch,"bad")+sec("دسته‌ی خالی",emp,"bad")+sec("نام خیلی بلند",long)+sec("بدون ترجمه",tr)+sec("بدون عکس",photo)+sec("اطلاعات تماس خالی",info)+'<div id="hbImg" class="mut" style="margin-top:10px">در حال بررسی خرابی عکس‌ها...</div>');
  var list=[];CATS.forEach(function(c){c.items.forEach(function(i){if(i.photo&&!PENDING[i.photo])list.push(i)})});
  var bad=[],left=list.length;if(!left){$("#hbImg",m.box).textContent="عکس‌ها سالمن.";return}
  list.forEach(function(i){var im=new Image();im.onload=function(){fin()};im.onerror=function(){bad.push(i.n+" ← "+i.photo);fin()};im.src=i.photo});
  function fin(){if(--left)return;var b=$("#hbImg",m.box);if(b)b.innerHTML=bad.length?'<div class="lbl" style="color:var(--bad)">عکس خراب ('+F(bad.length)+')</div>'+bad.map(function(x){return'<div>'+X(x)+'</div>'}).join(""):"همه‌ی عکس‌ها درست باز می‌شن."}
}

/* ---------- CSV ---------- */
var COLS=["category","name","price","description","available","tag","old_price","name_en","desc_en","name_ku","desc_ku","schedule"];
function cq(v){v=String(v==null?"":v);return/[",\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}
function csvOut(){
  var rows=[COLS.join(",")];
  CATS.forEach(function(c){c.items.forEach(function(i){rows.push([c.t,i.n,i.p,i.d,i.off?0:1,i.tag,i.old||"",i.en,i.ed,i.ku,i.kd,i.sch||""].map(cq).join(","))})});
  var b=new Blob(["\ufeff"+rows.join("\r\n")],{type:"text/csv;charset=utf-8"}),a=el("a");a.href=URL.createObjectURL(b);a.download="arga-menu-"+new Date().toISOString().slice(0,10)+".csv";D.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
}
function parseCsv(t){
  t=t.replace(/^\ufeff/,"");var rows=[],row=[],f="",q=false;
  for(var k=0;k<t.length;k++){var c=t[k];
    if(q){if(c==='"'){if(t[k+1]==='"'){f+='"';k++}else q=false}else f+=c}
    else if(c==='"')q=true;else if(c===","){row.push(f);f=""}
    else if(c==="\n"||c==="\r"){if(c==="\r"&&t[k+1]==="\n")k++;row.push(f);f="";if(row.length>1||row[0]!=="")rows.push(row);row=[]}
    else f+=c}
  if(f!==""||row.length){row.push(f);rows.push(row)}return rows;
}
async function csvIn(file){
  var rows=parseCsv(await file.text());if(rows.length<2){toast("فایل CSV خالی است.","err");return}
  var hd=rows[0].map(function(h){return h.trim().toLowerCase()}),ix={};COLS.forEach(function(c){ix[c]=hd.indexOf(c)});
  if(ix.name<0){toast("ستون name پیدا نشد. اول از «خروجی CSV» استفاده کن.","err");return}
  var plan=[],skip=0,upd=0,add=0;
  rows.slice(1).forEach(function(r){
    var g=function(c){return ix[c]>=0?(r[ix[c]]||"").trim():""},name=g("name");if(!name)return;
    var cat=CATS.find(function(c){return c.t===g("category")||(c.en&&c.en===g("category"))});
    var it=cat&&cat.items.find(function(i){return i.n===name})||(!g("category")&&CATS.reduce(function(a,c){return a||c.items.find(function(i){return i.n===name})},null));
    if(it){plan.push({it:it,g:g});upd++}else if(cat){plan.push({cat:cat,g:g,name:name});add++}else skip++;
  });
  if(!(await ask("آیتم‌های تغییرکرده: "+F(upd)+"، آیتم‌های جدید: "+F(add)+(skip?"، ردشده (دسته‌ی نامعلوم): "+F(skip):"")+". اعمال شود؟")))return;
  plan.forEach(function(p){
    var i=p.it||(function(){var n={n:p.name,p:"",d:"",e:"",photo:"",off:0,tag:"",old:0,en:"",ed:"",ku:"",kd:"",sch:""};p.cat.items.push(n);return n})(),g=p.g;
    var pr=parseFloat(enDigits(g("price")));if(!isNaN(pr))i.p=pr;
    if(g("description"))i.d=g("description");if(g("tag"))i.tag=g("tag").slice(0,20);
    var ol=parseFloat(enDigits(g("old_price")));if(!isNaN(ol)&&ol>=0)i.old=ol;
    if(g("available")!==""){i.off=(g("available")==="0"||/^(no|false)$/i.test(g("available")))?1:0}
    if(g("name_en"))i.en=g("name_en");if(g("desc_en"))i.ed=g("desc_en");if(g("name_ku"))i.ku=g("name_ku");if(g("desc_ku"))i.kd=g("desc_ku");
    if(g("schedule"))i.sch=g("schedule");
  });
  render();bar();toast("CSV اعمال شد. بعد از بررسی، ذخیره و انتشار رو بزن.");
}

/* ---------- wiring ---------- */
function topBar(){
  var b=$("#bar");if(!b||$("#pUndo"))return;
  var u=el("button","btn sec sm");u.id="pUndo";u.type="button";u.textContent="↶";u.title="برگشت (Ctrl+Z)";
  var r=el("button","btn sec sm");r.id="pRedo";r.type="button";r.textContent="↷";r.title="جلو (Ctrl+Shift+Z)";
  var d=el("button","btn sec sm");d.id="pDiff";d.type="button";d.textContent="تغییرات";
  b.insertBefore(d,b.firstChild.nextSibling);b.insertBefore(r,d);b.insertBefore(u,r);
  u.onclick=undo;r.onclick=redo;d.onclick=showDiff;upd();
}
D.addEventListener("keydown",function(e){
  var t=e.target&&e.target.tagName;if(t==="INPUT"||t==="TEXTAREA"||(e.target&&e.target.isContentEditable))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"){e.preventDefault();e.shiftKey?redo():undo()}
  else if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="y"){e.preventDefault();redo()}
});
var _bar=bar;bar=function(){_bar.apply(this,arguments);if(!lock){clearTimeout(tmr);tmr=setTimeout(function(){push();try{if(!dirty())BASEL=snap()}catch(e){}},300)}};
var _render=render;render=function(){_render.apply(this,arguments);applyFilter()};
var _ri=renderInfo;renderInfo=function(){_ri.apply(this,arguments);buildCards();fillCards();organize()};
var _load=load;load=async function(){var r=await _load.apply(this,arguments);BASEL=snap();H=[BASEL];HI=0;topBar();buildFilters();buildCards();fillCards();upd();return r};

/* ---------- Google login (Firebase Auth + Firestore REST) ---------- */
var FB={key:"AIzaSyB_5KbCWfAyHeT-MPXQsjuTPgUBf-bMAuI",proj:"arga-cafe",cid:"156854287334-9fthdufe3gv310h2mpeh0a64slacv4pa.apps.googleusercontent.com"};
var FS="https://firestore.googleapis.com/v1/projects/"+FB.proj+"/databases/(default)/documents/";
var ROLE="owner",BLOCK={editor:["info"],staff:["info","gal"]};
var ROLEN={owner:"مدیر کامل",editor:"ویراستار (منو و گالری)",staff:"کارمند (فقط قیمت و موجودی)"};
function gsiLoad(){return new Promise(function(res){if(window.google&&google.accounts&&google.accounts.oauth2)return res(true);var s=el("script");s.src="https://accounts.google.com/gsi/client";s.async=true;s.onload=function(){res(true)};s.onerror=function(){res(false)};D.head.appendChild(s)})}
async function googleAuth(){
  if(!(await gsiLoad()))throw new Error("اسکریپت گوگل بارگذاری نشد. اینترنت یا فیلتر رو چک کن.");
  var at=await new Promise(function(ok,no){google.accounts.oauth2.initTokenClient({client_id:FB.cid,scope:"openid email profile",callback:function(r){r&&r.access_token?ok(r.access_token):no(new Error("ورود انجام نشد."))},error_callback:function(){no(new Error("ورود لغو شد."))}}).requestAccessToken({prompt:"select_account"})});
  var r=await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key="+FB.key,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({postBody:"access_token="+at+"&providerId=google.com",requestUri:location.origin,returnSecureToken:true})});
  var j=await r.json().catch(function(){return{}});
  if(!r.ok||!j.idToken)throw new Error("ورود گوگل تأیید نشد"+(j.error&&j.error.message?" ("+j.error.message+")":"")+".");
  return {idToken:j.idToken,email:String(j.email||"").toLowerCase()};
}
function fsStr(v){return {stringValue:String(v)}}
function fsArr(a){return {arrayValue:{values:a.map(fsStr)}}}
function fsMap(o){var f={};Object.keys(o).forEach(function(k){f[k]=fsStr(o[k])});return {mapValue:{fields:f}}}
async function fsGet(path,idt){
  var r=await fetch(FS+path,{headers:{authorization:"Bearer "+idt}});
  if(r.status===404)return null;
  if(!r.ok){var e=new Error(r.status===403?"دسترسی به پایگاه داده رد شد. قوانین Firestore یا فهرست مدیرها درست تنظیم نشده.":"خطای پایگاه داده ("+r.status+")");e.status=r.status;throw e}
  return (await r.json()).fields||{};
}
async function fsPut(path,fields,idt){
  var r=await fetch(FS+path,{method:"PATCH",headers:{authorization:"Bearer "+idt,"content-type":"application/json"},body:JSON.stringify({fields:fields})});
  if(!r.ok){var t=await r.text();throw new Error(r.status===403?"اجازه‌ی نوشتن نداری. ایمیل مالک توی قوانین Firestore با ایمیل واردشده یکی نیست.":"ذخیره نشد ("+r.status+") "+t.slice(0,120))}
}
function applyRole(r){
  ROLE=r;D.body.classList.remove("r-editor","r-staff");if(r!=="owner")D.body.classList.add("r-"+r);
  var b=D.getElementById("roleBadge");if(!b){b=el("span","mut");b.id="roleBadge";b.style.cssText="font-size:12px;margin-inline:8px";var h=$("header .sp");if(h)h.parentNode.insertBefore(b,h)}
  b.textContent=r==="owner"?"":ROLEN[r]||r;
}
(function(){var s=el("style");s.textContent="body.r-editor #tabInfo,body.r-staff #tabInfo,body.r-staff #tabGal{display:none!important}body.r-staff [data-add],body.r-staff [data-del],body.r-staff [data-up],body.r-staff [data-down],body.r-staff [data-dup],body.r-staff [data-photo],body.r-staff [data-rmphoto],body.r-staff [data-cup],body.r-staff [data-cdown],body.r-staff [data-cdel],body.r-staff #addCat{display:none!important}";D.head.appendChild(s)})();
var _tab=tab;tab=function(k){if(BLOCK[ROLE]&&BLOCK[ROLE].indexOf(k)>-1)return;return _tab.apply(this,arguments)};
async function googleLogin(){
  var gE=$("#gErr"),btn=$("#goG");gE.textContent="";btn.disabled=true;btn.textContent="در حال ورود...";
  try{
    var a=await googleAuth(),u=await fsGet("admin/users",a.idToken);
    if(!u)throw new Error("هنوز دسترسی مدیران راه‌اندازی نشده. اول با لایسنس وارد شو و از تنظیمات، «دسترسی مدیران» رو ذخیره کن.");
    var list=((u.list&&u.list.arrayValue&&u.list.arrayValue.values)||[]).map(function(v){return String(v.stringValue||"").toLowerCase()});
    if(list.indexOf(a.email)<0)throw new Error("ایمیل "+a.email+" توی فهرست مدیرها نیست.");
    var rf=(u.roles&&u.roles.mapValue&&u.roles.mapValue.fields)||{},role=(rf[a.email]&&rf[a.email].stringValue)||"staff";if(!ROLEN[role])role="staff";
    var c=await fsGet("admin/config",a.idToken),tk=c&&c.token&&c.token.stringValue;
    if(!tk)throw new Error("توکن مخزن ذخیره نشده. مالک باید از تنظیمات ذخیره‌اش کنه.");
    TOKEN=tk;applyRole(role);
    try{await load()}catch(e){TOKEN="";applyRole("owner");throw new Error(e.status===401?"توکن ذخیره‌شده منقضی شده. مالک باید توکن جدید ذخیره کنه.":e.message)}
  }catch(e){gE.textContent=e.message||"ورود انجام نشد."}
  finally{btn.disabled=false;btn.textContent="ورود با گوگل"}
}
var gb=$("#goG");if(gb)gb.onclick=googleLogin;

/* owner setup card */
function rulesText(owner){return "rules_version = '2';\nservice cloud.firestore {\n  match /databases/{database}/documents {\n    match /admin/{doc} {\n      allow read: if request.auth != null\n        && request.auth.token.email_verified == true\n        && request.auth.token.email.lower() in get(/databases/$(database)/documents/admin/users).data.list;\n      allow write: if request.auth != null\n        && request.auth.token.email_verified == true\n        && request.auth.token.email.lower() == '"+owner+"';\n    }\n  }\n}\n"}
function buildGwCard(){
  if($("#gwCard")||!$("#proCards"))return;
  var c=el("div","card");c.id="gwCard";
  c.innerHTML='<h2>دسترسی مدیران (ورود با گوگل)</h2>'+
   '<p class="mut" style="margin:0 0 8px;font-size:12px">با این بخش، چند نفر می‌تونن بدون داشتن توکن گیت‌هاب، فقط با ایمیل گوگلشون وارد پنل بشن. توکن توی پایگاه داده‌ی Firebase ذخیره می‌شه و فقط ایمیل‌های توی فهرست می‌تونن بخوننش.</p>'+
   '<div class="lbl">ایمیل مالک (گوگل)</div><input id="gwOwner" type="email" dir="ltr" placeholder="you@gmail.com">'+
   '<div class="lbl" style="margin-top:8px">مدیرها، هر خط: ایمیل و نقش (owner، editor یا staff)</div><textarea id="gwList" rows="4" dir="ltr" placeholder="ali@gmail.com editor\nsara@gmail.com staff" style="width:100%"></textarea>'+
   '<p class="mut" style="margin:4px 0 8px;font-size:12px">owner: همه‌چیز · editor: منو و گالری · staff: فقط قیمت و موجودی. محدودیت نقش‌ها فقط توی ظاهر پنل اعمال می‌شه. چون همه با یک توکن مخزن کار می‌کنن، به کسی که واقعاً نمی‌خوای تغییر بده، دسترسی نده.</p>'+
   '<div style="display:flex;flex-wrap:wrap;gap:8px"><button type="button" class="btn sec sm" id="gwRules">قوانین Firestore و راهنما</button><button type="button" class="btn sm" id="gwSave">ذخیره‌ی دسترسی‌ها و توکن</button><button type="button" class="btn bad sm" id="gwDel">حذف توکن ذخیره‌شده</button></div><p id="gwMsg" class="mut" style="margin:8px 0 0;font-size:12px"></p>';
  $("#proCards").appendChild(c);try{organize()}catch(e){}
  var owner=function(){return($("#gwOwner").value||"").trim().toLowerCase()};
  $("#gwRules").onclick=function(){
    var o=owner();if(!/^[^@\s]+@[^@\s]+$/.test(o)){$("#gwMsg").textContent="اول ایمیل مالک رو بنویس.";return}
    var m=modal("راه‌اندازی Firestore",'<ol style="padding-inline-start:18px;line-height:1.9"><li>توی کنسول Firebase، پروژه‌ی <b>arga-cafe</b>، بخش <b>Firestore Database</b>، «Create database» (حالت production) رو بزن.</li><li>تب <b>Rules</b> رو باز کن، همه‌ی متن رو پاک کن، این قوانین رو بچسبون و <b>Publish</b> بزن.</li><li>برگرد اینجا و «ذخیره‌ی دسترسی‌ها و توکن» رو بزن (با همون ایمیل مالک وارد می‌شی).</li></ol><textarea readonly rows="14" dir="ltr" style="width:100%;font-family:monospace;font-size:12px" id="gwRT"></textarea><div style="margin-top:8px"><button type="button" class="btn sm" id="gwCopy">کپی قوانین</button></div>');
    m.box.querySelector("#gwRT").value=rulesText(o);m.box.querySelector("#gwCopy").onclick=function(){var t=m.box.querySelector("#gwRT");t.select();try{navigator.clipboard.writeText(t.value)}catch(e){D.execCommand("copy")}toast("کپی شد.")};
  };
  $("#gwSave").onclick=async function(){
    var o=owner(),msg=$("#gwMsg");if(!/^[^@\s]+@[^@\s]+$/.test(o)){msg.textContent="ایمیل مالک معتبر نیست.";return}
    var list=[o],roles={};roles[o]="owner";
    ($("#gwList").value||"").split("\n").forEach(function(l){var p=l.trim().split(/\s+/);if(p[0]&&/@/.test(p[0])){var e=p[0].toLowerCase(),r=(p[1]||"staff").toLowerCase();if(!ROLEN[r])r="staff";if(e!==o){list.push(e);roles[e]=r}}});
    if(!(await ask("توکن فعلی مخزن برای "+F(list.length)+" ایمیل قابل دسترس می‌شه. ادامه بدی؟")))return;
    msg.textContent="در حال ورود با گوگل...";
    try{
      var a=await googleAuth();if(a.email!==o)throw new Error("با ایمیل "+a.email+" وارد شدی ولی ایمیل مالک "+o+" نوشته شده.");
      await fsPut("admin/users",{list:fsArr(list),roles:fsMap(roles)},a.idToken);
      await fsPut("admin/config",{token:fsStr(TOKEN)},a.idToken);
      msg.textContent="ذخیره شد. حالا این ایمیل‌ها می‌تونن با «ورود با گوگل» وارد بشن.";toast("دسترسی مدیران ذخیره شد.","ok");
    }catch(e){msg.textContent=e.message}
  };
  $("#gwDel").onclick=async function(){
    var o=owner(),msg=$("#gwMsg");if(!/^[^@\s]+@[^@\s]+$/.test(o)){msg.textContent="ایمیل مالک رو بنویس.";return}
    if(!(await ask("توکن ذخیره‌شده پاک شود؟ از این به بعد ورود با گوگل کار نمی‌کنه.")))return;
    try{var a=await googleAuth();if(a.email!==o)throw new Error("ایمیل مالک اشتباهه.");var r=await fetch(FS+"admin/config",{method:"DELETE",headers:{authorization:"Bearer "+a.idToken}});msg.textContent=r.ok?"توکن ذخیره‌شده حذف شد.":"حذف نشد ("+r.status+")"}catch(e){msg.textContent=e.message}
  };
}
var _fc=fillCards;fillCards=function(){_fc.apply(this,arguments);if(ROLE==="owner")buildGwCard()};
window.argaPro={googleLogin:googleLogin,applyRole:applyRole,role:function(){return ROLE},rulesText:rulesText,diffs:diffs,snap:snap,undo:undo,redo:redo,push:push,hist:function(){return {n:H.length,i:HI}},health:health,showDiff:showDiff,csvOut:csvOut,parseCsv:parseCsv};
})();
