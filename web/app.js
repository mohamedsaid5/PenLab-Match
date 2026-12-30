'use strict';
const $ = sel => document.querySelector(sel);
const esc = str => String(str).replace(/[&<>"']/g, x => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const glyphs = {
  compare:'<path d="M12 3v18M8 6H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h4M16 6h4a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-4"/>',
  device:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M6 5v14m4-4 7-7m-2 7 3-3"/>',
  pen:'<path d="m3 21 5-1L21 7q1-1 0-2l-2-2q-1-1-2 0L4 16l-1 5ZM14 6l4 4M4 16l4 4"/>',
  save:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.6L5 21V4a1 1 0 0 1 1-1Z"/>',
  find:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  history:'<path d="M3 4v6h6M3.3 10a9 9 0 1 1 1.2 7M12 7v5l3 2"/>',
  settings:'<circle cx="12" cy="12" r="3.1"/><path d="M10 2h4l.6 2.3 2.5 1.5 2.4-.6 2 3.4-1.8 1.9v3l1.8 1.9-2 3.4-2.4-.6-2.5 1.5L14 22h-4l-.6-2.3-2.5-1.5-2.4.6-2-3.4 1.8-1.9v-3L2.5 8.6l2-3.4 2.4.6 2.5-1.5Z"/>',
  next:'<path d="m14.5 6-6 6 6 6"/>',
  back:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  clear:'<path d="M6 6l12 12M6 18 18 6"/>',
  link:'<path d="M14 3h7v7m0-7L10 14m0-9H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
  check:'<path d="m5 12 4 4 10-10"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.25"/>',
  sort:'<path d="M4 5h16M4 12h11M4 19h6"/>',
  moon:'<path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
  trash:'<path d="M3 6h18m-12 0V3h6v3M5 6l1 14h12l1-14m-9 4v6m4-6v6"/>'
};
const icon=(type,size=21)=>`<svg class="i i-${type}" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8" fill="none">${glyphs[type]}</svg>`;
const logo=`<svg width="34" height="34" viewBox="0 0 66 66" aria-hidden="true"><rect width="66" height="66" rx="16" fill="#777cff"/><g transform="translate(-21 -21)"><path fill="white" d="M33 73 39 46 53 40 68 55 62 69 35 75 47 63A5.2 5.2 0 1 0 44 60Z"/><path fill="#acefe1" d="M56 37 62 31Q64 29 66 31L77 42Q79 44 77 46L71 52Z"/></g></svg>`;
const art='<svg class="art" aria-hidden="true" viewBox="0 0 174 136"><use href="#art"/></svg>';
const brandNames=['BOSTO','XPPen','Huion','DigiDraw','Wacom','VEIKK','UGEE','Xencelabs','GAOMON','TCL'];
const variants=[
 [/بوستو|بوستوا|بوسطو|بستو/g,'bosto'],[/جاومون|جاومن|غاومون|جومون/g,'gaomon'],[/تي\s*سي\s*ال/g,'tcl'],[/دبليو/g,'w'],
 [/اكس\s*بي\s*بن|اكس\s*بي\s*بين|اكس\s*بن/g,'xppen'],[/هيون|هويون|هيويون|هويان|هايون/g,'huion'],
 [/ديجي\s*درو|ديجي\s*دراو/g,'digidraw'],[/واكوم|واكم|واكُم/g,'wacom'],[/فيك|فايك/g,'veikk'],[/يوجي/g,'ugee'],[/زينسيلابس|زينس\s*لابس/g,'xencelabs'],
 [/ارتست|ارتيست/g,'artist'],[/ديكو/g,'deco'],[/تورينج|تورنج/g,'turing'],[/كامفاس|كامفس|كامڤاس/g,'kamvas'],[/انسبيروي|انسبروي/g,'inspiroy'],
 [/سينتيك|سنتيك/g,'cintiq'],[/انتوس|انتيوس/g,'intuos'],[/ماجيك/g,'magic'],[/برو/g,'pro'],[/ستار/g,'star'],[/ميني/g,'mini'],[/بلس|\+/g,'plus'],[/الجيل/g,'gen'],[/سمارت/g,'smart'],[/لايت/g,'lite'],[/بيسيك/g,'basic'],[/سليم/g,'slim'],[/رولر/g,'roller'],[/قلم|جهاز|تابلت/g,' ']
];
function norm(value) {
  let str=String(value).toLowerCase().replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/[۰-۹]/g,x=>x.charCodeAt(0)-1776).replace(/[أإآ]/g,'ا').replace(/[\u064b-\u0652ـ]/g,'');
  for (const [r,s] of variants) str=str.replace(r,s);
  return str.replace(/[^a-z0-9\u0600-\u06ff]/g,'');
}
// Each match is represented once. Both directions retain its source and notes.
const byId=new Map(), directory={device:[],pen:[]};
function indexItem(type,brand,name,code='',aliases=[],photo=null) {
  const id=type[0]+'-'+brand+'-'+norm(name);
  if (!byId.has(id)) {
    const keys=[name,code,...aliases].filter(Boolean).map(norm);
    if(type==='device'&&name.startsWith('Star '))keys.push(norm(name.slice(5)));
    const item={id,type,brand,name,code,photo,altCode:type==='pen'?aliases.join(' / '):'',keys,lookup:keys.concat(keys.map(k=>norm(brand)+k),norm(brand)),links:[]};
    byId.set(id,item);
    directory[type].push(item);
  }
  const item=byId.get(id);
  if(item.name!==name) throw Error('Ambiguous catalog id '+id);
  return item;
}
for (const r of DB) {
  const d=indexItem('device',r.brand,r.device,r.code,r.aliases,r.photo);
  const p=indexItem('pen',r.brand,r.pen,r.penCode,r.penAliases,r.penPhoto);
  d.links.push({item:p,ref:r});
  p.links.push({item:d,ref:r});
}
const first=['XPPen Artist Pro 19 (Gen 2)','BOSTO T1060K','BOSTO W11','Huion Kamvas 13 (Gen 3)','XPPen Star G960S Plus','DigiDraw Turing Smart M','Wacom Intuos Small','XPPen Deco Fun XS','Huion Inspiroy HS610','XPPen Magic Note Pad','VEIKK VK1060','UGEE M908','Xencelabs Pen Tablet Medium','XPPen X3 Pro Slim','Huion PW600','XPPen PH2','DigiDraw M3','Wacom Pro Pen 2','XPPen PH3','Huion PW517','VEIKK P05','UGEE PH23','Xencelabs Thin Pen'];
const priority=x=>{const n=first.indexOf(x.brand+' '+x.name);return n<0?1000:n};
const compare=(a,b)=>a.brand.localeCompare(b.brand,'en')||a.name.localeCompare(b.name,'en',{numeric:true});
for(const items of [directory.device,directory.pen]) items.sort((a,b)=>priority(a)-priority(b)||Number(b.photo!=null)-Number(a.photo!=null)||compare(a,b));
function score(x,query) {
  if(!query.trim())return 0;
  const q=norm(query);
  if(!q)return -1;
  if(norm(x.name)===q||norm(x.code)===q)return 105;
  if(x.keys.includes(q))return 100;
  if(x.lookup.includes(q))return 95;
  if(x.keys.some(k=>k.endsWith(q))&&q.length>=4)return 88;
  if(x.keys.some(k=>k.startsWith(q)))return 85;
  if(x.lookup.some(k=>k.includes(q)))return 75;
  const tokens=query.trim().split(/\s+/).map(norm).filter(Boolean);
  if(tokens.length>1&&tokens.every(q=>x.lookup.some(k=>k.includes(q))))return 60+Number(x.keys.some(k=>tokens.includes(k)));
  return -1;
}
function search(type,q,brand,alpha) {
  return directory[type].filter(x=>!brand||x.brand===brand)
    .map(x=>({x,rank:score(x,q)})).filter(r=>r.rank>=0)
    .sort((a,b)=>b.rank-a.rank||(alpha?compare(a.x,b.x):0)).map(r=>r.x);
}
const storageKey='penlab-match-v1';
let prefs={ar:true,light:false,saved:[],recent:[]};
try {
  const v=JSON.parse(localStorage.getItem(storageKey));
  if(v) {
    prefs.ar=v.ar!==false; prefs.light=v.light===true;
    for(const k of ['saved','recent']) if(Array.isArray(v[k]))prefs[k]=v[k].map(id=>id==='p-UGEE-stylusfors640s1060'?'p-UGEE-p01d':id==='d-UGEE-m708'?'d-UGEE-m708v3':id).filter(id=>byId.has(id));
  }
} catch (_) {}
const t=(ar,en)=>prefs.ar?ar:en;
function persist(){
  try{localStorage.setItem(storageKey,JSON.stringify(prefs));return true}
  catch(_){toast(t('الحفظ متاح للجلسة دي بس','Storage is only available for this session'));return false}
}
let state={view:'find',type:'device',q:'',brand:'',alpha:false,offset:0,strip:0,limit:24};
const stack=[];
let hideMessage;
function toast(message){
  clearTimeout(hideMessage);
  $('#toast').textContent=message;
  $('#toast').classList.add('visible');
  hideMessage=setTimeout(()=>$('#toast').classList.remove('visible'),1900);
}
const opposite=type=>type==='device'?'pen':'device';
const modeName=type=>type==='device'?t('معايا جهاز','I have a tablet'):t('معايا قلم','I have a pen');
const groupName=type=>type==='device'?t('الأجهزة','Tablets'):t('الأقلام','Pens');
function countLabel(type,n) {
  if(!prefs.ar)return n+' compatible '+(type==='pen'?'pen':'device')+(n===1?'':'s');
  if(type==='pen')return n===1?'قلم واحد متوافق':n===2?'قلمين متوافقين':n<=10?n+' أقلام متوافقة':n+' قلم متوافق';
  return n===1?'جهاز واحد متوافق':n===2?'جهازين متوافقين':n<=10?n+' أجهزة متوافقة':n+' جهاز متوافق';
}
function saveBtn(item){
  const saved=prefs.saved.includes(item.id);
  const title=saved?t('إزالة من المحفوظات','Remove bookmark'):t('حفظ','Bookmark');
  return `<button class="round bookmark" data-act="save" data-id="${item.id}" aria-label="${title} ${esc(item.name)}" aria-pressed="${saved}">${icon('save',20)}</button>`;
}
function picture(x) {
  if(x.photo!=null)return `<span class="tile photo ${x.type==='pen'?'pen-photo '+(((x.photo>=416&&x.photo<=420)||x.photo===604||x.photo===605)?'horizontal':x.photo>=400&&x.photo<=413?'upright':''):''}"><img loading="lazy" decoding="async" data-photo="${x.photo}" alt=""></span>`;
  if(x.type==='device')return `<span class="tile generic">${icon('device',33)}</span>`;
  return `<span class="tile stylus"><svg viewBox="0 0 76 76" aria-hidden="true"><g transform="translate(10 66) rotate(-45)"><path d="M1 0 14 -5V5Z" fill="#7e87bc"/><path d="M0 0 6 -2V2Z" fill="#464972"/><path d="M13 -5H72A5 5 0 0 1 72 5H13Z" fill="url(#barrel)" stroke="#7579ad" stroke-width=".8"/><path d="M22 -2H35" stroke="#535280" stroke-width="3.4" stroke-linecap="round"/><path d="M56-5V5" stroke="#7064d8" stroke-width="2.6"/></g></svg></span>`;
}
function listCount(x){
  if(!x.links.some(l=>l.ref.seller))return countLabel(opposite(x.type),x.links.length);
  if(x.links.length===1)return t('راجع توثيق الموزّع','Check retailer listing');
  return t(x.links.length+' نتائج · راجع الإصدار',x.links.length+' results · check revision');
}
function row(x,detail=false){
  return `<div class="row">
    ${photoButton(x)}
    <button data-act="open" data-id="${x.id}" class="item">
    <span class="identity">
      <span class="brand" dir="ltr">${esc(x.brand)}${dim(x)!==x.name?' <span>·</span> '+esc(dim(x)):''}</span>
      <bdi class="name" dir="ltr">${esc(x.name)}</bdi>
      ${detail?'':`<span class="meta">${icon(opposite(x.type),14)} ${listCount(x)}</span>`}
    </span></button>${saveBtn(x)}
    <button class="arrow" tabindex="-1" data-act="open" data-id="${x.id}" aria-label="${t('تفاصيل','Details')} ${esc(x.name)}">${icon('next',17)}</button>
  </div>`;
}
function topBar(title){
  return `<header>${title?`<button class="round" data-act="back" aria-label="${t('رجوع','Back')}">${icon('back')}</button><h1>${title}</h1>`:`<div class="logo">${logo}<strong dir="ltr">PenLab <span>Match</span></strong></div>`}
  ${state.view==='settings'?'':`<button class="round gear" data-act="settings" aria-label="${t('الإعدادات','Settings')}">${icon('settings',21)}</button>`}</header>`;
}
function searchBox(placeholder){
 return `<div class="search">${icon('find',21)}<input id="query" type="text" inputmode="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" value="${esc(state.q)}" placeholder="${placeholder}" aria-label="${placeholder}"><button data-act="clear" class="round" aria-label="${t('مسح البحث','Clear search')}" ${state.q?'':'hidden'}>${icon('clear',19)}</button></div>`;
}
function home(){
 return topBar()+`<section class="hero"><div><h1>${t('اختار اللي معاك','Find your match')}</h1><p>${state.type==='device'?t('ابحث بالموديل أو اتأكد من توافق القلم مع جهازك','Find a pen or verify a pair.'):t('شوف الأجهزة اللي بتشتغل مع قلمك','See which tablets work with your pen.')}</p></div>${art}</section>
  <div class="chooser four">${['device','pen'].map(type=>`<button data-act="mode" data-id="${type}" aria-pressed="${state.type===type}">${icon(type,19)}${modeName(type)}</button>`).join('')}
    <button data-act="wizard">${icon('find',19)}${t('مش عارف القلم','Identify a pen')}</button>
    <button data-act="verify">${icon('check',19)}${t('معايا الاتنين','Check a pair')}</button></div>
  <div class="tools">${searchBox(state.type==='device'?t('اسم الجهاز أو كود الموديل','Tablet name or model number'):t('اسم القلم أو الكود','Pen name or code'))}
   <div class="brand-line">${brandSelect(state.brand,'allBrands',brandNames)}<div class="brands">${['',...brandNames].map(b=>`<button data-act="brand" data-id="${b}" aria-pressed="${state.brand===b}">${b||t('الكل','All')}</button>`).join('')}</div>
  </div></div><div id="results"></div>`;
}
function empty(symbol,title,tip,action='reset',cta=t('عرض الكل','Show all')){
  return `<div class="empty"><span>${icon(symbol,29)}</span><h2>${title}</h2><p>${tip}</p>${action?`<button class="soft" data-act="${action}">${cta}</button>`:''}</div>`;
}
function savedView(){
  const saved=state.view==='saved';
  const list=prefs[state.view].map(id=>byId.get(id));
  return topBar(saved?t('المحفوظات','Saved'):t('السجل','History'))+(list.length?
    `<div class="heading"><h2>${saved?t('موديلاتك المحفوظة','Your bookmarks'):t('آخر ما فتحته','Recently viewed')} <em>${list.length}</em></h2>${saved?'':`<button class="link" data-act="erase">${icon('trash',16)} ${t('مسح السجل','Clear')}</button>`}</div><div class="rows">${list.map(x=>row(x)).join('')}</div>`:
    empty(saved?'save':'history',saved?t('لسه ما حفظتش حاجة','No bookmarks yet'):t('السجل فاضي','No history yet'),saved?t('اضغط على علامة الحفظ جنب أي جهاز أو قلم عشان ترجعلُه بسرعة.','Tap the bookmark next to any tablet or pen to find it here.'):t('أي جهاز أو قلم تفتحه هيظهر هنا.','Open a pen or tablet to see it here.'),'find',t('ابحث عن موديل','Search models')));
}
function homeResults(){
  const {type,q,brand,alpha,limit}=state;
  const items=search(type,q,brand,alpha);
  const other=opposite(type);
  const alt=q.trim()?search(other,q,brand,alpha):[];
  const elsewhere=!items.length&&brand?search(type,q,'',alpha):[];
  const suggest=alt.length&&(!items.length||score(alt[0],q)>score(items[0],q));
  const alternate=suggest?`<button class="suggest" data-act="alternate">${icon(other,21)} <span>${t(other==='pen'?'بتدور على قلم؟':'بتدور على جهاز؟',other==='pen'?'Looking for a pen?':'Looking for a tablet?')} <bdi dir="ltr">${esc(alt[0].name)}</bdi></span> ${icon('next',18)}</button>`:'';
  const heading=`<div class="heading"><h2>${q.trim()?t('نتائج البحث','Search results'):groupName(type)} <em aria-live="polite">${items.length}</em></h2>
    ${items.length>1?`<button class="link" data-act="sort" aria-pressed="${alpha}">${icon('sort',18)}${alpha?t('أبجدي','A – Z'):t('الترتيب','Sort')}</button>`:''}</div>`;
  const none=elsewhere.length?empty('find',t('مفيش نتيجة في الشركة دي','No match for this brand'),t('الموديل موجود تحت شركة تانية في الدليل.','Other brands have matching models.'),'allBrands',t('البحث في كل الشركات','Search all brands')):
    empty('find',t('مفيش نتيجة مطابقة','No exact match'),t('جرّب كود الموديل أو جزء من الاسم. غياب الموديل من الدليل مش معناه إنه غير متوافق.','Try the model code or part of the name. Missing results do not imply incompatibility.'));
  const help=type==='pen'&&!q?`<button class="suggest" data-act="identify">${icon('compare')}<span>${t('مش عارف اسم القلم؟ ميّزه من شكله','Identify an unknown pen by its features')}</span>${icon('next',16)}</button>`:'';
  return help+alternate+heading+(items.length?`<div class="rows">${items.slice(0,limit).map(x=>row(x)).join('')}</div>${items.length>limit?`<button class="soft more" data-act="more">${t('عرض المزيد','Show more')}</button>`:''}`:none);
}

function noteOf(r){return prefs.ar?r.note:r.noteEn}
function hint(text) {
  return text?`<p class="note">${icon('info',17)}<span>${esc(text)}</span></p>`:'';
}
function sharedNote(x){
  const note=noteOf(x.links[0].ref);
  return x.links.every(l=>noteOf(l.ref)===note)?note:'';
}
function details() {
  const x=byId.get(state.id), isTablet=x.type==='device';
  const matchLabel=x.links.some(l=>l.ref.seller)?(isTablet?t('الأقلام المذكورة','Listed pens'):t('الأجهزة المذكورة','Listed devices')):isTablet?t('الأقلام المتوافقة','Compatible pens'):t('الأجهزة المتوافقة','Compatible devices');
  return topBar(t('التوافق','Compatibility'))+`<section class="profile">
    <div class="profileLine">${photoButton(x)}<div class="identity"><span class="brand" dir="ltr">${esc(x.brand)}</span><h1 dir="ltr">${esc(x.name)}</h1>
    ${dim(x)!==x.name?`<button class="code" data-act="copy" aria-label="${t('نسخ الكود','Copy code')} ${esc(dim(x))}"><bdi>${esc(dim(x))}</bdi>${icon('copy',14)}</button>`:''}
    </div>${saveBtn(x)}</div>
    ${hint(sharedNote(x))}
   </section>
   ${isTablet?'':cueBox(x)}
   ${compareButton(x)}${checkLink(x)}
   <div class="heading"><h2>${matchLabel} <em>${x.links.length}</em></h2></div>
   ${x.links.length>5?searchBox(isTablet?t('ابحث في الأقلام المتوافقة','Filter pens'):t('ابحث في الأجهزة المتوافقة','Filter tablets')):''}
   <div id="results"></div>
   <p class="footnote">${t('طابق اسم الموديل وإصداره قبل الشراء. الدليل بيعرض التوافق الموثّق بس، وممكن تكون فيه موديلات تانية متوافقة.','Check the model and revision before buying. Only documented matches are shown. Other devices or pens may work.')}</p>`;
}
function detailResults(){
  const selected=byId.get(state.id);
  const common=sharedNote(selected);
  const filtered=selected.links.filter(l=>score(l.item,state.q)>=0);
  if(!filtered.length)return empty('find',t('مفيش نتيجة هنا','No results here'),t('البحث ده داخل قائمة التوافق بس.','This search is limited to the listed matches.'),'clear');
  return `<div class="rows matched">${filtered.map(({item,ref})=>`<article>
    ${row(item,true)}
    ${common?'':hint(noteOf(ref))}
    ${ref.seller?`<footer class="retailer"><span>${icon('info',15)} ${t('راجع الإصدار','Check revision')}</span>`:`<footer><span>${icon('check',15)} ${t('متوافق','Compatible')}</span>`}
    <a href="${esc(ref.source)}" rel="noreferrer noopener">${ref.seller?t('مصدر الموزّع','Retailer source'):t('مصدر الشركة','Official source')} ${icon('link',15)}</a></footer>
  </article>`).join('')}</div>`;
}
function settings(){
 return topBar(t('الإعدادات','Settings'))+
 `<section class="options">
   <button data-act="language">${icon('globe')}<b>${t('اللغة','Language')}</b><span>${t('English','العربية')}</span>${icon('next',17)}</button>
   <button data-act="theme" role="switch" aria-checked="${!prefs.light}">${icon('moon')}<b>${t('الوضع الداكن','Dark mode')}</b><i></i></button>
 </section>
 <section class="about">${logo}<h2 dir="ltr">PenLab Match <small>1.2.1</small></h2>
 <p>${t('دليل أقلام تابلت الرسم. اختار جهازك أو قلمك وابحث بالاسم أو بالكود المطبوع على الجهاز أو العلبة.','A drawing tablet and pen guide. Search using a product name or the model number on the device or box.')}</p>
 <div class="stats">${[[directory.device.length,t('موديل جهاز','Tablets')],[directory.pen.length,t('قلم','Pens')],[brandNames.length,t('شركات','Brands')]].map(([n,s])=>`<div><strong>${n}</strong> ${s}</div>`).join('')}</div>
 <p>${t('الدليل بيشتغل من غير نت. روابط الشركات والموزّعين بتفتح في المتصفح وبتحتاج اتصال بالإنترنت. المحفوظات والسجل على جهازك بس.','Search works offline. Manufacturer and seller links open in the browser and require internet. Bookmarks and history stay on your device.')}</p>
 <p>${t('الصور للتوضيح، والرمز البنفسجي رسم عام. الأسماء والصور والعلامات التجارية ملك لأصحابها.','Photos are illustrative and purple icons are generic. Product images, names and marks belong to their owners.')}</p>
 <a dir="ltr" class="credit" href="https://github.com/mohamedsaid5" rel="noreferrer noopener">Developed by Glitch ${icon('link',16)}</a>
 <details><summary>${t('تراخيص الخطوط','Font licenses')}</summary><pre dir="ltr">${esc(LICENSES)}</pre></details></section>`;
}
function redrawList(){
  const results=$('#results');
  if(!results)return;
  results.innerHTML=state.view==='find'?homeResults():state.view==='identify'?identifyResults():state.view==='compare'?compareResults():state.view==='check'?checkerResults():detailResults();
  const clear=$('.search [data-act=clear]');
  if(clear)clear.hidden=!state.q;
  showPictures();
}
function showPictures(){
  for(const img of document.querySelectorAll('img[data-photo]')){
    if(img.closest('.pen-photo'))img.onload=()=>{
      if(img.naturalWidth>2*img.naturalHeight)img.parentElement.classList.add('horizontal');
    };
    img.src=IMAGES[img.dataset.photo];
    img.removeAttribute('data-photo');
  }
}
function render(){
  const lang=document.documentElement;
  lang.lang=prefs.ar?'ar':'en'; lang.dir=prefs.ar?'rtl':'ltr';
  lang.classList.toggle('light',prefs.light);
  $('meta[name=theme-color]').content=prefs.light?'#f6f7fb':'#101119';
  const nav=$('#nav');
  nav.hidden=['settings','detail','compare','check','wizard'].includes(state.view);
  nav.innerHTML=[['find',t('البحث','Search')],['identify',t('تمييز القلم','Identify')],['saved',t('المحفوظات','Saved')],['recent',t('السجل','History')]].map(([v,title])=>
    `<button data-act="nav" data-id="${v}" aria-current="${state.view===v?'page':'false'}"><span>${icon(v==='saved'?'save':v==='recent'?'history':v==='identify'?'compare':'find',22)}</span>${title}</button>`).join('');
  $('#main').innerHTML=state.view==='find'?home():state.view==='settings'?settings():state.view==='detail'?details():state.view==='identify'?identify():state.view==='compare'?comparison():state.view==='check'?checker():state.view==='wizard'?wizard():savedView();
  if($('#results'))redrawList();else showPictures();
  if($('.brands'))$('.brands').scrollLeft=state.strip||0;
  window.scrollTo(0,state.offset||0);
}
function push(next){
  if($('.brands'))state.strip=$('.brands').scrollLeft;
  state.offset=window.scrollY;
  stack.push(state);
  if(stack.length>40)stack.splice(1,1);
  state=next;render();
}
window.matchBack=function(){
  if($('#viewer')){
    $('#viewer').cleanup();$('#viewer').remove();
    $('#shell').removeAttribute('inert');
    document.body.style.overflow='';
    if(previousFocus)previousFocus.focus({preventScroll:true});
    return true;
  }
  if(stack.length){state=stack.pop();render();return true}
  if(state.view!=='find'){state.view='find';state.offset=0;render();return true}
  if(state.q||state.brand){reset();return true}
  return false;
};
function reset(){
  Object.assign(state,{q:'',brand:'',strip:0,offset:0,limit:24});render();
}
function switchType(type,keep=false){
  if(state.type===type)return;
  state.type=type; state.offset=0;state.limit=24;
  if(!keep)state.q='';
  if($('.brands'))state.strip=$('.brands').scrollLeft;
  render();
}
function openModel(id){
  prefs.recent=[id,...prefs.recent.filter(v=>v!==id)].slice(0,40);
  persist();
  push({view:'detail',id,q:'',offset:0});
}
function bookmark(id){
  const on=!prefs.saved.includes(id);
  prefs.saved=on?[id,...prefs.saved]:prefs.saved.filter(v=>v!==id);
  if(persist())toast(on?t('اتحفظ في المحفوظات','Saved to bookmarks'):t('اتشال من المحفوظات','Bookmark removed'));
  if(state.view==='saved'){state.offset=window.scrollY;render();return}
  for(const button of document.querySelectorAll('.bookmark[data-id="'+id+'"]'))button.outerHTML=saveBtn(byId.get(id));
}
function filterChanged(){
  state.limit=24;
  redrawList();
  const bar=$('.tools')||$('.finder')||$('.search');
  if(bar&&bar.getBoundingClientRect().top<=1)window.scrollTo(0,bar.offsetTop);
}
async function copyCode(){
  const code=dim(byId.get(state.id));
  try{
    if(!navigator.clipboard)throw Error();
    await navigator.clipboard.writeText(code);
  } catch(_){
    const field=document.createElement('textarea');
    field.style.cssText='position:fixed;left:0;top:0;opacity:0';
    field.readOnly=true;field.value=code;document.body.appendChild(field);
    field.select();field.setSelectionRange(0,code.length);
    const ok=document.execCommand('copy');
    field.remove();
    if(!ok){toast(code);return}
  }
  toast(t('تم نسخ الكود','Code copied'));
}
document.addEventListener('input',e=>{
  if(e.target.id!=='query')return;
  state.q=e.target.value;filterChanged();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(document.activeElement.id==='query')document.activeElement.blur();else window.matchBack()}
  if(e.key==='Enter'&&e.target.id==='query'){
    e.target.blur();
    const target=$('#results');
    if(target)window.scrollTo(0,Math.max(0,target.offsetTop-($('.tools')||$('.search')).offsetHeight));
  }
});
document.addEventListener('click',event=>{
  const b=event.target.closest('button[data-act]');
  if(!b)return;
  const id=b.dataset.id;
  switch(b.dataset.act) {
    case 'angle':enlarge(byId.get(id),Number(b.dataset.angle));break;
    case 'zoom':enlarge(byId.get(id));break;
    case 'open':openModel(id);break;
    case 'back':window.matchBack();break;
    case 'settings':push({view:'settings'});break;
    case 'theme':prefs.light=!prefs.light;persist();render();break;
    case 'language':prefs.ar=!prefs.ar;persist();render();break;
    case 'mode':switchType(id);break;
    case 'alternate':switchType(opposite(state.type),true);break;
    case 'brand':
      state.brand=id;$('#allBrands').value=id;
      for(const chip of document.querySelectorAll('.brands button'))chip.setAttribute('aria-pressed',chip===b);
      b.scrollIntoView({block:'nearest',inline:'nearest'});
      filterChanged();break;
    case 'allBrands':state.brand='';state.strip=0;state.offset=0;render();break;
    case 'sort':state.alpha=!state.alpha;filterChanged();break;
    case 'more':state.limit+=32;redrawList();break;
    case 'reset':reset();break;
    case 'clear':state.q='';$('#query').value='';filterChanged();$('#query').focus();break;
    case 'save':bookmark(id);break;
    case 'find':
    case 'nav':
      if(id==='identify'){if(state.view!=='identify')push({view:'identify',brand:state.brand||'',traits:[],q:'',offset:0});break}
      while(!['find','recent','saved'].includes(state.view)&&stack.length)state=stack.pop();
      if($('.brands'))state.strip=$('.brands').scrollLeft;
      stack.length=0;state.view=id||'find';state.offset=0;render();break;
    case 'erase':
      b.dataset.act='confirmErase';b.textContent=t('تأكيد المسح','Confirm clear');break;
    case 'confirmErase':
      prefs.recent=[];persist();render();break;
    case 'copy':copyCode();break;
    default:discover(b.dataset.act,id);
  }
});
