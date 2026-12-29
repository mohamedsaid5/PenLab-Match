// Use the original local file in a separate viewport. The list thumbnail is never enlarged.
let previousFocus;
function photoButton(x) {
  if(x.photo==null)return picture(x);
  return `<button class="zoom" data-act="zoom" data-id="${x.id}" aria-label="${t('تكبير صورة','Enlarge photo of')} ${esc(x.name)}">${picture(x)}${icon('find',14)}</button>`;
}
function enlarge(x,photo=x.photo){
  if(!x||x.photo==null||$('#viewer'))return;
  const overlay=document.createElement('div');
  overlay.id='viewer';overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label',x.name);
  const button=(name,text)=>`<button class="round" data-view="${name}" aria-label="${text}">${name==='close'?icon('clear'):name==='minus'?'−':name==='plus'?'+':name==='rotate'?'↻':text}</button>`;
  overlay.innerHTML=`<div class="viewer-head">
    ${button('close',t('إغلاق','Close'))}
    <div><small dir="ltr">${esc(x.brand)}${x.code&&x.code!==x.name?' · '+esc(x.code):''}</small>
    <strong dir="ltr">${esc(x.name)}</strong></div></div>
    <div class="viewport"><img draggable="false" src="${IMAGES[photo]}" alt="${esc(x.name)}"></div>
    <div class="viewer-bar" dir="ltr">${button('minus',t('تصغير','Zoom out'))}${button('reset','100%')}${button('plus',t('تكبير','Zoom in'))}${button('rotate',t('تدوير','Rotate'))}</div>
    <div class="viewer-tip">${t('كبّر بإصبعين أو بدوستين واسحب الصورة للتفاصيل','Pinch or double-tap to zoom. Drag to see details.')}</div>`;
  previousFocus=document.activeElement;
  document.body.appendChild(overlay);
  $('#shell').setAttribute('inert','');
  document.body.style.overflow='hidden';
  const area=overlay.querySelector('.viewport'),img=area.querySelector('img');
  const keys=overlay.querySelector('.viewer-bar'),pct=keys.querySelector('[data-view=reset]');
  const pointers=new Map();
  let zoom=1,dx=0,dy=0,turn=0,baseW=0,baseH=0,previousTap=null,start=null,origin=null,dragged=false;
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  function paint(){
    const xBound=Math.max(0,(baseW*zoom-area.clientWidth)/2);
    const yBound=Math.max(0,(baseH*zoom-area.clientHeight)/2);
    dx=clamp(dx,-xBound,xBound);dy=clamp(dy,-yBound,yBound);
    img.style.transform=`translate3d(${dx}px,${dy}px,0) rotate(${turn*90}deg) scale(${zoom})`;
    pct.textContent=Math.round(zoom*100)+'%';
    keys.querySelector('[data-view=minus]').disabled=zoom===1;
    keys.querySelector('[data-view=plus]').disabled=zoom===5;
  }
  function fit(auto=false){
    if(!img.naturalWidth||!area.clientWidth||!area.clientHeight)return;
    const w=img.naturalWidth,h=img.naturalHeight;
    const portrait=area.clientHeight>area.clientWidth;
    if(auto&&x.type==='pen'&&(w>h*2||photo===308||photo===309||photo===1931||photo===1901)&&portrait)turn=1;
    // Frame the actual pen, ignoring the known white margins of these source photos.
    // The original image is retained at every zoom level.
    let fw=1,fh=1;
    if(x.type==='pen'){
      const id=photo;
      if(id>=300&&id<=319&&id!==308&&id!==309)fw=id>=317 ? .7 : .54;
      if(id>=400&&id<=413)fw=.42;
      if(id===500||id===501)fw=.67;
      if(id===1950||id===1556)fw=.38;
      if(id===1961||id===1951)fw=.6;
      if(id===502)fw=.35;
      if(id>=600&&id<=603){fw=.42;fh=.55}
    }
    const factor=Math.min(area.clientWidth/(turn%2?h*fh:w*fw),area.clientHeight/(turn%2?w*fw:h*fh));
    baseW=factor*(turn%2?h:w);baseH=factor*(turn%2?w:h);
    img.style.width=w*factor+'px';img.style.height=h*factor+'px';
    img.style.marginLeft=-w*factor/2+'px';img.style.marginTop=-h*factor/2+'px';
    zoom=1;dx=dy=0;paint();
  }
  function change(z,x=0,y=0){
    z=clamp(z,1,5);
    dx=x-(x-dx)*z/zoom;dy=y-(y-dy)*z/zoom;zoom=z;paint();
  }
  function point(e){
    const rect=area.getBoundingClientRect();
    return {x:e.clientX-rect.left-rect.width/2,y:e.clientY-rect.top-rect.height/2};
  }
  function measure(){
    const [a,b]=[...pointers.values()];
    if(!a)return null;
    const mid=b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2}:a;
    return {x:mid.x,y:mid.y,d:b?Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)):1,zoom,dx,dy};
  }
  area.onpointerdown=e=>{
    if(e.button!==0)return;
    area.setPointerCapture(e.pointerId);
    origin=point(e);pointers.set(e.pointerId,origin);
    start=measure();dragged=pointers.size>1;
    if(dragged)previousTap=null;
  };
  area.onpointermove=e=>{
    if(!pointers.has(e.pointerId)||!start)return;
    const p=point(e);pointers.set(e.pointerId,p);
    if(Math.hypot(p.x-origin.x,p.y-origin.y)>6)dragged=true;
    const m=measure();
    zoom=clamp(start.zoom*m.d/start.d,1,5);
    dx=m.x-(start.x-start.dx)*zoom/start.zoom;
    dy=m.y-(start.y-start.dy)*zoom/start.zoom;
    paint();
  };
  area.onpointerup=area.onpointercancel=e=>{
    if(!pointers.delete(e.pointerId))return;
    if(e.type==='pointerup'&&!dragged&&!pointers.size){
      const p=point(e);
      if(previousTap&&e.timeStamp-previousTap.time<330&&Math.hypot(previousTap.x-p.x,previousTap.y-p.y)<36){
        change(zoom>1?1:2.5,p.x,p.y);previousTap=null;
      }else previousTap={x:p.x,y:p.y,time:e.timeStamp};
    }
    start=measure();
  };
  area.addEventListener('wheel',e=>{e.preventDefault();const p=point(e);change(zoom*(e.deltaY<0?1.25:.8),p.x,p.y)},{passive:false});
  function control(b){
    if(!b||b.disabled)return;
    switch(b.dataset.view){
      case 'close':window.matchBack();break;
      case 'rotate':turn=(turn+1)%4;fit();break;
      case 'minus':change(zoom/1.5);break;
      case 'plus':change(zoom*1.5);break;
      case 'reset':change(1);break;
    }
  }
  // Chromium can suppress the first synthetic click after a fast drag.
  // Handle a tap on the same control on touchend. Cancel its compatibility click.
  let pressed=null;
  overlay.addEventListener('touchstart',e=>{
    pressed=e.touches.length===1?e.target.closest('[data-view]'):null;
  },{passive:true});
  overlay.addEventListener('touchcancel',()=>{pressed=null});
  overlay.addEventListener('touchend',e=>{
    const b=pressed;
    pressed=null;
    if(!b||!e.cancelable||e.touches.length)return;
    const pt=e.changedTouches[0];
    e.preventDefault();
    if(b.contains(document.elementFromPoint(pt.clientX,pt.clientY)))control(b);
  },{passive:false});
  overlay.onclick=e=>control(e.target.closest('[data-view]'));
  if(img.complete)fit(true);else img.onload=()=>fit(true);
  const resize=()=>fit();
  window.addEventListener('resize',resize);
  overlay.cleanup=()=>window.removeEventListener('resize',resize);
  overlay.querySelector('button').focus({preventScroll:true});
}
