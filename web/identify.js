// Visual cues narrow the search. They never create or certify compatibility.
const clues=new Map();
for (const c of GUIDE.cues) clues.set(c.brand+'|'+c.pen,c);
const clue=x=>clues.get(x.brand+'|'+x.name);
const cueText=x=>clue(x)?t(clue(x).ar,clue(x).en):t('مفيش علامة شكل مؤكدة. راجع الكود والعلبة الأصلية.','No confirmed visual cue. Check the code and original box.');
const dim=x=>x.code||x.altCode||x.name;
function sourceButton(url,label){
  return `<a class="source-link" href="${esc(url)}" rel="noopener noreferrer">${label} ${icon('link',14)}</a>`;
}
function cueBox(x){
  const c=clue(x);
  return `<div class="cueBox"><b>${t('إزاي تميّزه؟','How to recognize it')}</b><p>${esc(cueText(x))}</p>
    ${c?sourceButton(c.source,c.seller?t('صورة الموزّع','Retailer photo'):t('مرجع العلامات','Identification source')):''}
    ${c&&c.extraSource?sourceButton(c.extraSource,t('مرجع إضافي','Extra reference')):''}
    ${c&&c.extra?sourceButton(c.extra,t('نوع السن','Nib reference')):''}
    ${galleryStrip(x)}</div>`;
}
function compareButton(x){
  if(x.type==='device'&&x.links.length<2)return '';
  return `<button class="compareButton" data-act="compare" data-id="${x.id}">${icon('compare',19)}${x.type==='device'?t('قارن الأقلام جنب بعض','Compare listed pens'):t('قارنه بقلم تاني','Compare with another pen')}${icon('next',16)}</button>`;
}
function brandSelect(brand,id,available){
  return `<select id="${id}" aria-label="${t('كل الشركات','All brands')}"><option value="">${t('كل الشركات','All brands')}</option>${available.map(b=>`<option value="${b}" ${b===brand?'selected':''}>${b}</option>`).join('')}</select>`;
}
function startCompare(x){
  if(x.type==='device'){
    const choices=x.links.map(l=>l.item.id);
    push({view:'compare',device:x.id,pens:choices.slice(0,2),q:'',offset:0});return;
  }
  const related=(GUIDE.pairs[x.brand]||[]).find(pair=>pair.includes(x.name));
  const other=related&&directory.pen.find(y=>y.brand===x.brand&&y!==x&&related.includes(y.name));
  if(other)push({view:'compare',pens:[x.id,other.id],offset:0,q:''});
  else push({view:'identify',first:x.id,brand:x.brand,traits:[],q:'',offset:0});
}
const flags=()=>[
 ['one',t('زر واحد','1 button')],['eraser',t('أستيكة خلفية','Tail eraser')],['plain',t('بدون أستيكة','No eraser')],
 ['two',t('زرّين','2 buttons')],['three',t('٣ أزرار','3 buttons')],
 ['wheel',t('بكرة','Roller')],['thin',t('رفيع','Slim')],
 ['red',t('حلقة حمرا','Red ring')],['hole',t('فتحة خلفية','Tail opening')],
 ['gold',t('ذهبي أو أصفر','Gold or yellow')],['silver',t('فضي','Silver')],['charge',t('قابل للشحن','Rechargeable')],['cell',t('بطارية AAA','AAA battery')],['ink',t('سن حبر','Ink refill')]
];
function identify(){
  const first=byId.get(state.first);
  const title=state.pens?t('اختار قلم للمقارنة','Choose a comparison pen'):first?t('اختار القلم التاني','Choose the other pen'):t('تمييز القلم','Identify a pen');
  return topBar(title)+
  (first?`<section class="picked">${photoButton(first)}<div class="identity"><small>${state.pens?t('المقارنة الحالية','Current selection'):t('القلم الأول','First pen')}</small><strong dir="ltr">${esc(first.brand+' '+first.name)}</strong></div>
    <button data-act="deselect" class="round" aria-label="${t('إلغاء الاختيار','Clear selection')}">${icon('clear')}</button></section>`:
   `<div class="question"><strong>${t('إيه العلامة اللي شايفها؟','What can you see?')}</strong><p>${t('اختار الشركة أو علامة على القلم. اضغط على أي صورة لتكبيرها، أو اختار قلمين للمقارنة.','Choose a brand or a visible feature. Tap a photo to zoom or choose two pens to compare.')}</p><button data-act="wizard" class="startQuiz">${icon('find',17)}${t('ساعدني خطوة بخطوة','Guide me step by step')} ${icon('next',16)}</button></div>`)+
  `<div class="finder">${brandSelect(state.brand,'penBrand',brandNames)}${searchBox(t('الاسم أو الكود','Name or code'))}</div><div id="results"></div>`;
}
function identifyResults(){
  const items=search('pen',state.q,state.brand,false).filter(x=>x.id!==state.first);
  const selected=state.traits;
  const has=(x,key)=>clue(x)&&clue(x).traits.includes(key);
  const filtered=items.filter(x=>selected.every(k=>has(x,k))&&!state.pens?.includes(x.id));
  const available=flags().filter(([key])=>selected.includes(key)||filtered.some(x=>has(x,key)));
  const filters=available.length?`<div class="flags">${available.map(([key,label])=>`<button data-act="trait" data-id="${key}" aria-pressed="${selected.includes(key)}">${label}</button>`).join('')}</div>`:'';
  const subtitle=selected.length?t('بنعرِض الأقلام اللي فيها كل العلامات المختارة حسب المعلومات المتاحة. اضغط على العلامة تاني لإلغائها.','Results require all selected cues to be documented. Tap a selected feature to remove it.'):t('الشكل بيساعدك تضيق الاختيارات. اتأكد من الكود قبل الشراء.','Use appearance as a clue. Confirm the model code before buying.');
  const cards=filtered.map(x=>`<div class="candidate">${photoButton(x)}
   <div class="identity"><span class="brand" dir="ltr">${esc(x.brand)}${dim(x)!==x.name?' · '+esc(dim(x)):''}</span>
    <button class="name" dir="ltr" data-act="open" data-id="${x.id}">${esc(x.name)} ${icon('next',14)}</button>
    <p>${esc(cueText(x))}</p>
    <button class="link" data-act="pick" data-id="${x.id}">${icon('compare',16)}${state.pens?t('إضافة للمقارنة','Add to comparison'):state.first?t('قارن مع الأول','Compare with first'):t('اختار للمقارنة','Select to compare')}</button>
   </div></div>`).join('');
  return filters+`<p class="fine">${subtitle}</p><div class="heading"><h2>${t('الأقلام','Pens')} <em>${filtered.length}</em></h2></div>`+
    (cards||empty('find',t('مفيش نتائج هنا','No results here'),t('جرّب شركة تانية أو امسح الكود.','Try another brand or clear the code.'),'relax'));
}
function choice(x){
  return `<section class="side">
    <div class="brand" dir="ltr">${esc(x.brand)}</div>
    <button class="name" dir="ltr" data-act="open" data-id="${x.id}">${esc(x.name)} ${icon('next',16)}</button>
    ${photoButton(x)}
    ${galleryStrip(x)}${x.photo==null?`<small>${t('صورة غير متاحة','Photo unavailable')}</small>`:''}
    <span class="part-number" dir="ltr">${esc(dim(x))}</span>
    <p>${esc(cueText(x))}</p>
    ${clue(x)?sourceButton(clue(x).source,clue(x).seller?t('مرجع الموزّع','Retailer'):t('المصدر','Reference')):''}
    ${state.pens.length>2?`<button class="link removePen" data-act="dropPen" data-id="${x.id}">${t('إزالة','Remove')}</button>`:''}
    <button class="swap" data-act="swap" data-id="${x.id}">${t('تغيير القلم','Change pen')}</button>
   </section>`;
}
function comparison(){
  const pens=state.pens.map(id=>byId.get(id));
  const device=byId.get(state.device);
  const bosto=pens.some(x=>x.brand==='BOSTO');
  const note=bosto?t('ألوان صور بوستو ممكن تختلف بين الدفعات. راجع كود القلم وإصدار الجهاز ومستويات الضغط.','BOSTO colors may vary by batch. Check the pen code, tablet revision and pressure levels.'):
    t('الصور بمقاسات عرض مختلفة. لو الشكل متشابه راجع الكود على العلبة أو الفاتورة، خصوصًا لو السن اتغيّر.','Photos are not to scale. Check the package or invoice, especially if the nib was replaced.');
  return topBar(t('مقارنة الأقلام','Compare pens'))+
    (device?`<div class="context"><bdi dir="ltr">${esc(device.brand+' '+device.name)}</bdi></div>`:'')+
    (device&&device.links.length>2&&pens.length===2?`<div class="pen-selectors">${pens.map((pen,i)=>`<label>${i?t('القلم التاني','Second pen'):t('القلم الأول','First pen')}
      <select data-slot="${i}" dir="ltr">${device.links.map(({item})=>`<option value="${item.id}" ${item===pen?'selected':pens.includes(item)?'disabled':''}>${esc(item.name)}</option>`).join('')}</select></label>`).join('')}</div>`:'')+`
${compareBar(pens)}<div class="compareSides">${pens.map(choice).join('')}</div>
    ${compareTools(pens)}
    ${hint(note)}
    <h2 class="subhead">${t('جرّب كود جهازك','Check your tablet model')}</h2>
    ${searchBox(t('اكتب اسم الجهاز أو كوده','Type a model name or code'))}
    <div id="results"></div>`;
}
function compareResults(){
  const pens=state.pens.map(id=>byId.get(id));
  const models=[...new Set(pens.flatMap(x=>x.links.map(l=>l.item)))];
  const exact=byId.get(state.device);
  const list=models.filter(d=>score(d,state.q)>=0).sort((a,b)=>score(b,state.q)-score(a,state.q)||Number(b===exact)-Number(a===exact));
  return `<p class="fine">${t('«غير معروف» معناها مفيش دليل كفاية على التوافق. اضغط على الجهاز لمراجعة مصدره.','Unknown means compatibility is unknown. Tap a device to review its source.')}</p>`+
    (list.map(d=>`<button class="joint" data-act="open" data-id="${d.id}"><bdi dir="ltr">${esc(d.brand+' '+d.name)}</bdi>
    <span>${pens.map(x=>{
      const {kind}=verdict(d,x);
      return `<span class="${kind==='listed'?'yes':kind==='seller'?'maybe':kind}"><bdi dir="ltr">${esc(x.name)}</bdi>${statusLabel(kind,true)}</span>`;
    }).join('')}</span></button>`).join('')||empty('find',t('الجهاز مش مسجّل مع القلمين','No match in these two lists'),t('راجع الكود أو ابحث عنه من الصفحة الرئيسية.','Verify the code or look up the device on the main page.'),'clear'));
}
function identifyClick(action,id){
  const x=byId.get(id);
  switch(action){
    case 'identify':push({view:'identify',brand:state.brand||'',first:null,traits:[],q:'',offset:0});break;
    case 'compare':startCompare(x);break;
    case 'trait':
      state.traits=state.traits.includes(id)?state.traits.filter(k=>k!==id):[...state.traits,id];
      redrawList();break;
    case 'pick':
      if(state.pens){
        const ids=state.pens.slice();
        if(state.slot!=null)ids[state.slot]=id;
        else if(ids.length<4)ids.push(id);
        push({view:'compare',pens:ids,q:'',offset:0});
      }
      else if(state.first&&state.first!==id)push({view:'compare',pens:[state.first,id],q:'',offset:0});
      else push({view:'identify',first:id,brand:x.brand,traits:[],q:'',offset:0});
      break;
    case 'swap':
    case 'addPen':
      push({view:'identify',pens:state.pens,slot:x?state.pens.indexOf(id):null,first:state.pens.find(k=>k!==id),brand:x?x.brand:byId.get(state.pens[0]).brand,traits:[],q:'',offset:0});break;
    case 'dropPen':if(state.pens.length>2){state.pens=state.pens.filter(k=>k!==id);state.offset=0;render()}break;
    case 'syncZoom':compareZoom();break;

    case 'deselect':if(state.pens){window.matchBack();break}state.first=null;state.brand='';state.q='';state.traits=[];render();break;
    case 'relax':state.brand='';state.q='';state.traits=[];render();break;
  }
}
document.addEventListener('change',e=>{
  if(e.target.matches('select[data-slot]')){
    const id=e.target.value;
    if(!state.pens.includes(id)){
      state.pens[Number(e.target.dataset.slot)]=id;
      state.q='';state.offset=0;render();
    }
    return;
  }
  if(e.target.id==='penBrand'||e.target.id==='allBrands'){
    state.brand=e.target.value;state.limit=24;state.traits=[];state.strip=0;state.offset=0;render();
  }
});
