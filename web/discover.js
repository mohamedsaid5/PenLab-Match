// The same exact-pair lookup powers both the checker and the comparison table.
// Absence of evidence is different from a published exclusion.
function verdict(device,pen){
  const link=device.links.find(l=>l.item===pen);
  if(link)return {kind:link.ref.seller?'seller':'listed',ref:link.ref};
  const ref=GUIDE.negative.find(r=>r.brand===device.brand&&pen.brand===device.brand&&r.device===device.name&&r.pen===pen.name);
  return {kind:ref?'no':'unknown',ref};
}
const titleOf=x=>`<bdi dir="ltr">${esc(x.brand+' '+x.name)}</bdi>`;
function statusLabel(kind,short=false){
  switch(kind){
    case 'listed':return short?t('مسجّل','Listed'):t('متوافق حسب الشركة','Listed by the manufacturer');
    case 'seller':return short?t('راجع الموزّع','Check seller'):t('مذكور عند الموزّع','Retailer listing');
    case 'no':return t('غير متوافق','Incompatible');
    default:return t('غير معروف','Unknown');
  }
}
function checkLink(x){
  return `<button class="compareButton secondary" data-act="verify" data-id="${x.id}">${icon('check',18)}${x.type==='device'?t('جرّب قلم مع الجهاز ده','Check a pen with this tablet'):t('جرّب القلم مع جهازك','Check this pen with a tablet')}</button>`;
}
function newCheck(x){
  const choice={device:'',pen:''};
  if(x)choice[x.type]=x.id;
  push({view:'check',...choice,q:'',offset:0,limit:18,brand:'',choosing:!choice.device?'device':'pen'});
}
function selection(type){
  const current=byId.get(state[type]);
  const hot=type===state.choosing;
  const label=type==='device'?t('الجهاز','Tablet'):t('القلم','Pen');
  return `<section class="selectedProduct ${hot?'choosing':''}">
    ${current?photoButton(current):`<div class="chooseIcon">${icon(type,24)}</div>`}
    <button data-act="editcheck" data-id="${type}"><span>${label}<strong>${current?titleOf(current):hot?t('اختار من تحت','Choose below'):t('اضغط للاختيار','Tap to select')}</strong></span>
    ${current?`<small>${t('تغيير','Change')}</small>`:icon('next',17)}</button></section>`;
}
function checker(){
  const target=state.choosing;
  const info=target==='device'?t('اختار جهازك','Choose a tablet'):t('اختار القلم','Choose a pen');
  return topBar(t('فحص التوافق','Check compatibility'))+
    `<div class="checkList">${selection('device')}${selection('pen')}</div>`+
    (target?`<div class="heading"><h2>${info}</h2>${state.device&&state.pen?`<button class="link" data-act="back">${t('إلغاء','Cancel')}</button>`:''}</div>
    <div class="finder">${brandSelect(state.brand,'checkBrand',brandNames)}${searchBox(t('الاسم أو الكود','Name or code'))}</div>
    <div id="results"></div>`:verdictCard());
}
function checkerResults(){
  const target=state.choosing,other=byId.get(state[opposite(target)]);
  let matches=search(target,state.q,state.brand,false);
  const priority=x=>!other?0:other.links.some(l=>l.item===x)?2:other.brand===x.brand?1:0;
  if(!state.q.trim())matches.sort((a,b)=>priority(b)-priority(a));
  if(!matches.length)return empty('find',t('مفيش نتائج بالاسم ده','No results'),t('جرّب كود مختلف أو غيّر الشركة.','Check your spelling or brand.'),'clearCheck',t('عرض الكل','Show all'));
  return `<p class="fine">${other&&!state.q.trim()?t('رتّبنا الموديلات المسجّلة مع اختيارك الأول في البداية. تقدر تختار أي موديل.','Known matches appear first. You can check any model.'):t('اضغط على الاسم للاختيار، أو على الصورة لتكبيرها.','Tap a name to select it or a photo to zoom.')}</p>
   <div class="rows">${matches.slice(0,state.limit).map(x=>`<div class="row checkOption">${photoButton(x)}
     <button class="item" data-act="choose" data-id="${x.id}"><span class="identity"><span class="brand" dir="ltr">${esc(x.brand)} ${dim(x)!==x.name?' · '+esc(dim(x)):''}</span><bdi dir="ltr" class="name">${esc(x.name)}</bdi></span>${icon('next',18)}</button></div>`).join('')}</div>
   ${matches.length>state.limit?`<button class="soft more" data-act="more">${t('عرض المزيد','Show more')}</button>`:''}`;
}
function verdictCard(){
  const device=byId.get(state.device),pen=byId.get(state.pen);
  const {kind,ref}=verdict(device,pen);
  const detail={
    listed:t('الموديل والقلم موجودين مع بعض في مرجع الشركة. طابق الإصدار قبل الشراء.','The manufacturer lists this pairing. Verify the exact revision before buying.'),
    seller:t('الموزّع ذكر القلم مع الجهاز. أكّد كود النسخة والقلم الأصلي قبل الشراء.','A retailer lists this combination. Confirm the revision and original pen code before ordering.'),
    no:t('مرجع الشركة بيحدّد إن القلم ده مش مناسب للإصدار المختار. راجع البدائل تحت.','The manufacturer rules out this combination. Check the alternatives below.'),
    unknown:t('مفيش توثيق كفاية للتركيبة دي. ده مش حكم بعدم التوافق. راجع الكود على العلبة أو اسأل الشركة.','There is no confirmed record for this pair. It may still work. Check the label or ask the manufacturer.')
  }[kind];
  const others=device.links.filter(l=>l.item!==pen);
  return `<section class="verdict ${kind}" role="status"><h2>${icon(kind==='listed'?'check':kind==='no'?'clear':'info',23)}${statusLabel(kind)}</h2><p>${detail}</p>
    ${ref&&noteOf(ref)?hint(noteOf(ref)):''}
    ${ref?sourceButton(ref.source,kind==='seller'?t('مصدر الموزّع','Retailer source'):t('مصدر الشركة','Official source')):''}</section>
    <button class="compareButton" data-act="fresh">${t('فحص جديد','Check another pair')}</button>
    ${others.length?`<h2 class="subhead">${t('أقلام تانية مسجّلة للجهاز','Other pens listed for this tablet')}</h2><div class="rows">${others.map(l=>`<button class="optionLine" data-act="alternative" data-id="${l.item.id}">${titleOf(l.item)}<small>${statusLabel(l.ref.seller?'seller':'listed',true)}</small>${icon('next',15)}</button>`).join('')}</div>`:''}
    <button class="compareButton secondary" data-act="open" data-id="${device.id}">${t('كل التفاصيل والمصادر','All tablet details and sources')}</button>`;
}

// Diagrams are simplified examples. They are never used as product photos.
function sketch(key){
  const colors={gold:'#efb63a',silver:'#bdd0e8',red:'#f05d67',rose:'#d98f83'};
  const number={one:1,two:2,three:3}[key]||0;
  let extra='';
  if(number)for(let i=0;i<number;i++)extra+=`<rect x="${45+i*19}" y="16" width="15" height="10" rx="4" fill="#62eed2" stroke="#1e3552" stroke-width="1.6"/>`;
  if(key==='wheel')extra='<circle cx="51" cy="14" r="9" fill="#64edd0" stroke="#202c48" stroke-width="2"/><path d="m46 10 8 4m-9 0 9 4" stroke="#207b6d" stroke-width="2"/>';
  if(key==='eraser')extra='<rect x="135" y="13" width="14" height="16" rx="4" fill="#71efd8" stroke="#1e3552" stroke-width="2"/>';
  if(key==='hole')extra='<ellipse cx="128" cy="21" rx="6" ry="4.5" fill="#1c2139" stroke="#6be8db" stroke-width="2"/>';
  if(colors[key])extra=`<rect x="74" y="10" width="10" height="22" rx="2" fill="${colors[key]}"/>`;
  if(key==='cap')extra='<rect x="7" y="9" width="53" height="24" rx="8" fill="#a1adef" stroke="#3b4f91" stroke-width="2"/><path d="M18 9V6H52" fill="none" stroke="#66e5ce" stroke-width="4"/>';
  if(key==='faceted')extra='<path d="M27 17H137M27 25H137" stroke="#84edd9" stroke-width="1.5"/>';
  if(key==='switch')extra='<rect x="137" y="15" width="6" height="12" rx="3" fill="#68e0c0"/>';
  if(key==='ink')extra='<path d="M12 21H2M7 31l-3 4 12-2" stroke="#76c7ff" stroke-width="3"/>';
  if(['length','weight'].includes(key))extra='<path d="M8 35H143M8 30V40M143 30V40" stroke="#78eacd" stroke-width="2"/>';
  if(['free','cell','charge'].includes(key)){
    const battery='<rect x="48" y="8" width="51" height="26" rx="6" fill="none" stroke="#bac5f7" stroke-width="3"/><rect x="101" y="15" width="5" height="12" rx="2" fill="#bac5f7"/>';
    extra=key==='free'?'<path d="M52 37L96 4" stroke="#fc838c" stroke-width="4"/>':key==='charge'?'<path d="M79 10 65 23h9l-3 9 15-14h-9z" fill="#6ee1c3"/>':'<text x="58" y="27" font-size="16" fill="#6ee1c3">AAA</text>';
    return `<svg viewBox="0 0 155 42" aria-hidden="true">${battery}${extra}</svg>`;
  }
  return `<svg viewBox="0 0 155 42" aria-hidden="true"><g ${key==='thin'?'transform="translate(0 8) scale(1 .62)"':''}><path d="M7 21 27 11H130Q141 11 141 21T130 31H27Z" fill="#818bc9" stroke="#bac5f7" stroke-width="1.5"/><path d="M32 12V30M96 12V30" stroke="#536197" stroke-width="2"/><path d="M13 21H4" stroke="#c8cdf6" stroke-width="3" stroke-linecap="round"/></g>${extra}</svg>`;
}
const features=()=>Object.fromEntries([...flags(),['one',t('زر واحد','1 button')],['switch',t('مفتاح تشغيل','Power switch')],['cap',t('غطاء للسن','Nib cap')],['free',t('من غير شحن','Battery free')],['charge',t('بيتـشحن','Rechargeable')],['cell',t('بطارية AAA','AAA battery')],['faceted',t('جسم مضلّع','Faceted barrel')],['ink',t('سن حبر','Ink refill')],['rose',t('ذهبي وردي','Rose gold')]]);
const steps=()=>[
 ['buttons',t('كام زر على جنب القلم؟','How many side buttons?'),t('لو الزر طويل وبيتضغط من الناحيتين، احسبه زرّين.','If a rocker clicks at both ends, count two controls.'),['one','two','three']],
 ['tail',t('إيه اللي في آخر القلم؟','What does the tail look like?'),t('بص على الطرف العكسي للسن.','Look at the end opposite the nib.'),['eraser','plain','hole','switch']],
 ['body',t('فيه علامة مميزة في الجسم؟','Any distinctive detail?'),t('اختار أوضح علامة. لو مش متأكد، عدّي السؤال.','Pick the most obvious feature or skip.'),['wheel','thin','faceted','cap','ink']],
 ['trim',t('لون الحلقة أو إطار الزر إيه؟','What color is the trim?'),t('بص على الحلقة أو حول الزر. اللون ممكن يتغيّر مع الدفعة.','Look at the ring or switch trim. Finishes vary by batch.'),['red','silver','gold','rose']],
 ['power',t('القلم بياخد طاقة إزاي؟','How is it powered?'),t('لو مش عارف، عدّي السؤال من غير ما تفك القلم.','If unsure, skip without opening the pen.'),['free','charge','cell']],
 ['size',t('معاك مسطرة أو ميزان؟','Have a ruler or scale?'),t('قيس من السن لحد آخر القلم. اكتب أي قياس متاح أو عدّي.','Measure from nib to tail. Enter either value or skip.'),
 []]
];
function wizardStart(brand=''){
  push({view:'wizard',i:-1,brand,answers:{},offset:0});
}
function fitPens(){
  const answers=state.answers,asked=Object.keys(answers).length;
  const strong=new Set(['buttons','power']);
  const ranked=directory.pen.filter(x=>!state.brand||x.brand===state.brand).map(x=>{
    const c=clue(x)||{traits:[]};
    let hits=0,conflicts=0;
    for(const [k,v] of Object.entries(answers)){
      if(k==='length'||k==='weight'){
        if(c[k] && Math.abs(c[k]-v)<=(k==='length'?3:1.5))hits++;
        else if(c[k])conflicts++;
        continue;
      }
      if(c.traits.includes(v))hits++;
      else if(strong.has(k)&&steps().find(r=>r[0]===k)[3].some(a=>c.traits.includes(a)))conflicts++;
      else if(k==='tail'&&((v==='eraser'&&c.traits.includes('plain'))||(v!=='eraser'&&c.traits.includes('eraser'))))conflicts++;
    }
    return {x,hits,conflicts};
  }).filter(r=>!r.conflicts&&(!asked||r.hits)).sort((a,b)=>b.hits-a.hits||Number(!!clue(b.x))-Number(!!clue(a.x)));
  return {ranked,asked};
}
function advance(extra={},amount=1){
  push({...state,i:state.i+amount,answers:{...state.answers,...extra},offset:0});
}
function wizard(){
  const page=state.i,stepsList=steps(),names=features();
  const {ranked,asked}=fitPens();
  const head=topBar(t('اعرف قلمك','Identify my pen'));
  if(page<0)return head+`<div class="question"><strong>${t('تعرف شركة القلم؟','Do you know the brand?')}</strong><p>${t('اختار الشركة لو متأكد. هنقارن العلامات اللي شايفها بالصور والمواصفات.','Choose a brand if known. Compare your observations with documented features.')}</p></div>
    <div class="makerGrid">${brandNames.map(b=>`<button dir="ltr" data-act="maker" data-id="${b}" aria-pressed="${b===state.brand}">${b}</button>`).join('')}</div><button class="compareButton" data-act="maker">${t('مش عارف الشركة','I’m not sure')}</button>`;
  const summary=`<div class="answers">${[state.brand,...Object.entries(state.answers).map(([k,v])=>names[v]||v+(k==='length'?' mm':' g'))].filter(Boolean).map(v=>`<span>${esc(v)}</span>`).join('')}</div>`;
  if(page>=stepsList.length){
    const candidates=ranked.slice(0,state.limit||8);
    return head+`<div class="question"><strong>${!asked?t('مفيش علامات مختارة','No features selected'):!ranked.length?t('مفيش تطابق واضح','No clear match'):ranked[0].hits===asked?t('أقرب الأقلام لوصفك','Closest matches'):t('تطابق جزئي بس','Partial matches only')}</strong>${summary}
      <p>${t('النتايج مبنية على المعلومات المتاحة. الشكل لوحده مش كفاية، راجع الكود وجهازك.','Based on available data. Verify the code and tablet before buying.')}</p></div>
      <div class="heading"><button class="link" data-act="restart">${t('ابدأ من جديد','Start again')}</button>${candidates.length>1?`<button class="link" data-act="topTwo">${icon('compare',16)}${t('قارن أول قلمين','Compare top two')}</button>`:''}</div>
      ${candidates.map(({x,hits})=>`<section class="candidate">${photoButton(x)}<div class="identity"><span class="brand">${x.brand} ${asked?' · '+t('علامات مطابقة','Matched')+' '+hits+' / '+asked:''}</span>
      <button class="name" dir="ltr" data-act="open" data-id="${x.id}">${esc(x.name)} ${icon('next',14)}</button><p>${esc(cueText(x))}</p>
      <button class="link" data-act="verify" data-id="${x.id}">${icon('check',16)} ${t('جرّبه مع جهازك','Check with your tablet')}</button></div></section>`).join('')}
      ${ranked.length>candidates.length?`<button class="soft more" data-act="showRest">${t('عرض المزيد','Show more')}</button>`:''}
      <button class="compareButton secondary" data-act="identify">${t('كل الأقلام والفلاتر','Browse pens and filters')}</button>`;
  }
  const [key,title,help,options]=stepsList[page];
  return head+`<div class="stepCount"><b>${t('سؤال','Question')} ${page+1} / ${stepsList.length}</b><span dir="ltr">${state.brand||t('كل الشركات','All brands')}</span></div>
  <div class="meter">${stepsList.map((s,n)=>`<i class="${n<=page?'lit':''}"></i>`).join('')}</div>
  <div class="prompt"><h2>${title}</h2><p>${help}</p></div>
  ${options.length?`<div class="diagramGrid">${options.map(o=>`<button data-act="answer" data-id="${o}">${sketch(o)}<strong>${names[o]}</strong></button>`).join('')}</div>`:
   `<div class="measure">${sketch('length')}<label>${t('الطول بالمليمتر','Length in mm')}<input id="length" inputmode="decimal" dir="ltr" placeholder="158 mm"></label><label>${t('الوزن بالجرام','Weight in grams')}<input id="weight" inputmode="decimal" dir="ltr" placeholder="14 g"></label><p class="fine">${t('السماح في القياس ±3 مم و±1.5 جم. القياسات متوفرة لبعض الأقلام.','Tolerance ±3 mm and ±1.5 g. Measurements are available for selected pens.')}</p></div><button class="compareButton" data-act="measure">${t('اعرض النتيجة','See results')}</button>`}
  <button class="compareButton secondary" data-act="skip">${t('مش متأكد، عدّي السؤال','Not sure, skip')}</button>
  ${summary}${asked&&page<stepsList.length-1?`<button class="link seeNow" data-act="finish">${t('شوف النتايج دلوقتي','Show results now')} (${ranked.length}) ${icon('next',15)}</button>`:''}`;
}
function discover(action,id){
  const x=byId.get(id);
  switch(action){
    case 'verify':newCheck(x);break;
    case 'fresh':
      while(state.view==='check'&&stack.length)state=stack.pop();
      newCheck();break;
    case 'editcheck':if(id!==state.choosing)push({...state,choosing:id,q:'',brand:'',offset:0,limit:18});break;
    case 'choose':
    case 'alternative':{
      const s={...state,[x.type]:id,q:'',brand:'',limit:18,offset:0};
      s.choosing=!s.device?'device':!s.pen?'pen':'';
      push(s);break;
    }
    case 'clearCheck':state.brand='';state.q='';render();break;
    case 'wizard':wizardStart(state.brand||'');break;
    case 'maker':push({...state,i:0,brand:id||'',offset:0});break;
    case 'skip':advance();break;
    case 'answer':advance({[steps()[state.i][0]]:id});break;
    case 'measure':{
      const values={};
      for(const [key,max] of [['length',400],['weight',200]]){
        let n=$('#'+key).value.trim().replace(/[٠-٩]/g,v=>v.charCodeAt(0)-1632).replace(/[٫,]/g,'.');
        if(!n)continue;
        if(!/^\d+(\.\d+)?$/.test(n)||+n<=0||+n>max){toast(t('راجع الرقم والوحدة','Check the number and units'));return}
        values[key]=Number(n);
      }
      advance(values);break;
    }
    case 'finish':advance({},steps().length-state.i);break;
    case 'restart':while(state.view==='wizard'&&stack.length)state=stack.pop();wizardStart();break;
    case 'showRest':state.limit=(state.limit||8)+12;state.offset=window.scrollY;render();break;
    case 'topTwo':push({view:'compare',pens:fitPens().ranked.slice(0,2).map(v=>v.x.id),offset:0,q:''});break;
    default:identifyClick(action,id);
  }
}
document.addEventListener('change',e=>{
  if(e.target.id==='checkBrand'){state.brand=e.target.value;state.limit=18;redrawList()}
});
