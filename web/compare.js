// Alternate images have separate source records. The full-resolution viewer is shared.
function galleryStrip(x){
  const list=GUIDE.photos.filter(c=>c.brand===x.brand&&c.pen===x.name);
  return list.length?`<div class="angles">${list.map((v,i)=>`<button data-act="angle" data-id="${x.id}" data-angle="${v.id}" aria-label="${t('صورة إضافية','Alternate image')} ${i+1}"><img loading="lazy" data-photo="${v.id}" alt=""></button>`).join('')}</div>`:'';
}
function compareTools(pens){
  const names=features();
  const rows=[
    [t('الكود','Code'),x=>dim(x)],
    [t('الأزرار','Buttons'),['one','two','three']],
    [t('آخر القلم','Tail'),['eraser','hole','plain','switch']],
    [t('الطاقة','Power'),['charge','free','cell']],
    [t('اللون المميز','Trim'),['silver','gold','red','rose']],
    [t('علامة إضافية','Detail'),['wheel','thin','ink','cap','faceted']],
    [t('الطول','Length'),x=>clue(x)?.length&&clue(x).length+' mm'],
    [t('القطر','Width'),x=>clue(x)?.width&&clue(x).width+' mm'],
    [t('الوزن','Weight'),x=>clue(x)?.weight&&clue(x).weight+' g']
  ];
  const specs=rows.map(([label,attr])=>{
    const values=pens.map(x=>Array.isArray(attr)?names[attr.find(k=>clue(x)?.traits.includes(k))]:attr(x));
    const different=new Set(values.filter(Boolean)).size>1;
    if(!values.some(Boolean))return '';
    return `<tr class="${different?'diff':''}"><th scope="row">${label}</th>${values.map(v=>`<td><bdi>${v?esc(v):'—'}</bdi></td>`).join('')}</tr>`;
  }).join('');
  return `<h2 class="subhead">${t('الفروق بين الأقلام','Compare features')}</h2>
    <div class="scrollSpecs"><table><thead><tr><th>${t('العلامة','Feature')}</th>${pens.map(x=>`<th scope="col"><bdi dir="ltr">${esc(x.name)}</bdi></th>`).join('')}</tr></thead><tbody>${specs}</tbody></table></div>
    <p class="fine">${t('الصف الملوّن فيه فرق مسجّل. الشرطة معناها إن المعلومة مش متاحة.','Tinted rows have documented differences. A dash means no data.')}</p>`;
}
function compareBar(pens){
  const visible=pens.filter(x=>x.photo!=null);
  return `<div class="compareBar">
    ${visible.length>=2?`<button data-act="syncZoom">${icon('find',17)} ${t('كبّر الصور مع بعض','Zoom together')}</button>`:''}
    ${pens.length<4?`<button data-act="addPen">＋ ${t('أضف قلم','Add pen')} (${pens.length}/4)</button>`:''}
    </div>`;
}
// Coordinates are fractions of specific source images, not of the screen.
const callouts={
  308:[.971,.51,'أستيكة','Eraser'],309:[.952,.51,'فتحة','Opening'],
  500:[.426,.65,'إطار فضّي','Silver trim'],501:[.426,.65,'إطار ذهبي','Gold trim'],
  502:[.493,.572,'الأزرار','Buttons'],
  // UGEE P01D and P05D. The M708 revision still matters.
  1007:[.332,.49,'زر أسود بإطار غامق','Dark switch trim'],
  1008:[.5,.686,'إطار فضّي حول الزر','Silver switch trim'],
  // Wacom Pro Pen 2, Pro Pen Slim and Pro Pen 3D.
  1015:[.486,.282,'زرّين على الجنب','Two side buttons'],
  1017:[.454,.69,'إطار فضّي للزر','Silver switch trim'],
  1018:[.225,.5,'الزر التالت','Third button'],
  // These pens are pictured beside other items.
  1032:[.355,.236,'قلم الحبر بغطاء على الشمال','Capped ink pen on the left'],
  1040:[.807,.338,'طرف القلم المربوط','Tethered end of the pen'],
  // Huion PW600 and PW600S.
  1503:[.48,.586,'الزر التالت','Third button'],
  1504:[.416,.696,'زرّين على الجنب','Two side buttons'],
  // XPPen X3 Elite, Elite Plus, Pro Roller and Pro Slim.
  1571:[.862,.177,'طرف من غير أستيكة','No tail eraser'],
  1550:[.257,.899,'أستيكة في الطرف','Tail eraser'],
  1554:[.48,.522,'بكرة تمرير','Scroll wheel'],
  1556:[.5,.684,'زرّين تحت غطاء قابل للتغيير','Two buttons with a replaceable cover']
};
function compareZoom(){
  const group=state.pens.map(id=>byId.get(id)).filter(x=>x.photo!=null).map(x=>{
    // Use the documented matching side views of PH2/PH3 for the tail callouts.
    if(x.brand==='XPPen'&&['PH2','PH3'].includes(x.name))return {...x,photo:x.name==='PH2'?308:309};
    return x;
  });
  if(group.length<2||$('#viewer'))return;
  const overlay=document.createElement('div');
  overlay.id='viewer';overlay.className='linked';
  overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
  const labels=group.some(x=>callouts[x.photo]);
  overlay.innerHTML=`<div class="viewer-head"><button class="round" data-cmd="close" aria-label="${t('رجوع','Back')}">${icon('clear')}</button>
    <div><strong>${t('مقارنة الصور','Compare photos')}</strong><small>${t('اسحب صورة واحدة لتحريك الكل','Drag one photo to move them all')}</small></div></div>
    <div class="linkedGrid ${group.length>2?'many':''}">${group.map(x=>{
      const m=callouts[x.photo];
      return `<section><bdi dir="ltr">${esc(x.name)}</bdi><div class="syncFrame"><div class="syncInner"><img alt="${esc(x.name)}" draggable="false" src="${IMAGES[x.photo]}">${m?`<span class="marker" style="left:${m[0]*100}%;top:${m[1]*100}%"></span>`:''}</div></div><small>${m?t(m[2],m[3]):esc(dim(x))}</small></section>`;
    }).join('')}</div>
    <div class="viewer-bar" dir="ltr"><button class="round" data-cmd="minus" aria-label="${t('تصغير','Zoom out')}">−</button><button class="round" data-cmd="reset">100%</button><button class="round" data-cmd="plus" aria-label="${t('تكبير','Zoom in')}">+</button>${labels?`<button class="round" data-cmd="point" aria-pressed="true" aria-label="${t('تحديد الفروق','Highlight differences')}">◎</button>`:''}</div>
    <div class="viewer-tip">${t('كبّر بإصبعين أو بدوستين. الصور مش بنفس المقياس.','Pinch or double-tap. Photos are not to scale.')}</div>`;
  previousFocus=document.activeElement;
  document.body.append(overlay);document.body.style.overflow='hidden';$('#shell').setAttribute('inert','');
  const frames=[...overlay.querySelectorAll('.syncFrame')],contacts=new Map();
  let factor=1,x=0,y=0,base,tap=0,drag=false;
  const bound=(n,max)=>Math.min(max,Math.max(-max,n));
  const command=a=>overlay.querySelector('[data-cmd="'+a+'"]');
  function draw(){
    factor=Math.min(5,Math.max(1,factor));
    const extent=(factor-1)/2;
    x=bound(x,extent);y=bound(y,extent);
    frames.forEach(frame=>{
      const el=frame.firstElementChild;
      el.style.transform=`translate(${x*frame.clientWidth}px,${y*frame.clientHeight}px) scale(${factor})`;
      el.style.setProperty('--inv',1/factor);
    });
    command('reset').textContent=Math.round(factor*100)+'%';
    command('minus').disabled=factor<=1;
    command('plus').disabled=factor>=5;
  }
  function fit(){
    frames.forEach(f=>{
      const im=f.querySelector('img'),el=im.parentElement;
      if(!im.naturalWidth)return;
      const ratio=Math.min(f.clientWidth/im.naturalWidth,f.clientHeight/im.naturalHeight);
      el.style.width=im.naturalWidth*ratio+'px';el.style.height=im.naturalHeight*ratio+'px';
    });draw();
  }
  const grid=overlay.querySelector('.linkedGrid');
  const point=e=>({x:e.clientX,y:e.clientY});
  function start(){
    const [a,b]=contacts.values();
    if(!a)return;
    const delta=b?Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)):1;
    base={a,b,delta,factor,x,y};
  }
  grid.onpointerdown=e=>{
    if(e.button!==0)return;
    grid.setPointerCapture(e.pointerId);contacts.set(e.pointerId,point(e));
    drag=contacts.size>1;start();
  };
  grid.onpointermove=e=>{
    if(!contacts.has(e.pointerId))return;
    contacts.set(e.pointerId,point(e));
    const [a,b]=contacts.values();
    if(b){factor=base.factor*Math.hypot(a.x-b.x,a.y-b.y)/base.delta;drag=true}
    else{
      const dx=a.x-base.a.x,dy=a.y-base.a.y;
      if(Math.hypot(dx,dy)>6)drag=true;
      x=base.x+dx/frames[0].clientWidth;y=base.y+dy/frames[0].clientHeight;
    }
    draw();
  };
  grid.onpointercancel=grid.onpointerup=e=>{
    if(!contacts.delete(e.pointerId))return;
    if(contacts.size){start();return}
    if(!drag&&e.type==='pointerup'&&tap&&e.timeStamp-tap<330){factor=factor>1?1:2.5;tap=0;draw()}
    else tap=drag?0:e.timeStamp;
  };
  overlay.onclick=e=>{
    const b=e.target.closest('[data-cmd]');if(!b)return;
    switch(b.dataset.cmd){
      case 'close':window.matchBack();return;
      case 'plus':factor*=1.5;break;
      case 'minus':factor/=1.5;break;
      case 'reset':factor=1;break;
      case 'point':{
        const hidden=overlay.classList.toggle('noMarkers');
        b.setAttribute('aria-pressed',String(!hidden));break;
      }
    }draw();
  };
  overlay.querySelectorAll('img').forEach(im=>im.onload=fit);
  fit();window.addEventListener('resize',fit);overlay.cleanup=()=>window.removeEventListener('resize',fit);
  command('close').focus({preventScroll:true});
}
