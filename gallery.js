(()=>{
 const photos=(pairs)=>pairs.map(([src,name])=>({name,src:photoSrc(src)}));
 const sets={portraits:photos(portraits),events:photos(eventPhotos),work:photos(workPhotos)};
 const viewer=$('#viewer'),body=viewer.querySelector('.view-body'), scroller=viewer.querySelector('.canvas-scroll'),image=viewer.querySelector('.view-img'),selector=$('#view-index'),zoom=$('#view-zoom'),previous=viewer.querySelector('.prev'),next=viewer.querySelector('.next');
 let entries=[],i=0,isPlan=false,kind='',before;
 const two=n=>String(n).padStart(2,'0');
 function scale(on){
  viewer.classList.toggle('zoomed',on);
  zoom.textContent=on?'还原':'放大';
  zoom.setAttribute('aria-label',on?'还原画面':'放大画面');
  zoom.setAttribute('aria-pressed',String(on));
  scroller.scrollTop=scroller.scrollLeft=0;
 }
 function render(n){
  if(n<0||n>=entries.length)return;
  i=n;
  const item=entries[i];
  scale(false);
  image.src=item.src;
  image.alt=item.name;
  selector.value=String(i);
  viewer.querySelector('.view-caption').textContent=isPlan?'':item.name;
  viewer.querySelector('.folio').textContent=two(i+1)+' / '+two(entries.length);
  body.querySelector('.page-copy').replaceChildren(...(item.reading||[]).map(t=>{
   const p=document.createElement('p');
   if(/^镜头 [0-9]{2}/.test(t))p.className='shot-meta';
   p.textContent=t;
   return p;
  }));
  body.querySelector('.page-refs').replaceChildren(...(item.refs||[]).map(ref=>{
   const a=document.createElement('a');a.href=ref.href;a.target='_blank';a.rel='noopener noreferrer';a.textContent=ref.label+' ↗';return a;
  }));
  previous.disabled=!i;next.disabled=i===entries.length-1;
  body.scrollTop=0;
  if(entries[i+1]){const prefetch=new Image();prefetch.src=entries[i+1].src}
 }
 function open(btn){
  before=btn;
  pauseClips();
  kind=btn.dataset.gallery;
  isPlan=kind==='plan';
  const book=isPlan?filmPlans[btn.dataset.film]:null;
  entries=isPlan?book.pages:sets[kind];
  const download=$('#download-plan');
  if(isPlan){
   download.href=book.pdf;
   download.download=book.filename;
  }else{
   download.removeAttribute('href');
   download.removeAttribute('download');
  }
  $('#view-title').textContent=isPlan?book.title+'策划案':kind==='events'?'电竞活动现场':kind==='work'?'电竞工作照':'胡晨宇 · 形象照';
  viewer.classList.toggle('book',isPlan);
  download.hidden=selector.hidden=!isPlan;
  viewer.querySelector('.view-caption').hidden=isPlan;
  selector.replaceChildren(...(isPlan?entries.map((item,k)=>new Option(two(k+1)+'   '+item.name,k)):[]));
  previous.setAttribute('aria-label',isPlan?'上一页':'上一张');
  next.setAttribute('aria-label',isPlan?'下一页':'下一张');
  viewer.showModal();
  render(Number(btn.dataset.start||0));
 }
 document.addEventListener('click',e=>{
  const pick=e.target.closest('[data-portrait]');
  if(pick){
   const n=Number(pick.dataset.portrait),[key,label]=portraits[n],hero=$('.portrait-hero');
   $$('.portrait-strip button').forEach(b=>b.setAttribute('aria-pressed',String(b===pick)));
   hero.dataset.start=n;hero.querySelector('img').src='assets/'+key+'.webp';
   hero.querySelector('img').alt=label;hero.setAttribute('aria-label','放大查看'+label);
  }
  const btn=e.target.closest('[data-gallery]');if(btn)open(btn);
 });
 viewer.addEventListener('close',()=>{image.removeAttribute('src');if(before?.isConnected)before.focus({preventScroll:true})});
 viewer.querySelector('.dismiss').onclick=()=>viewer.close();
 viewer.addEventListener('click',e=>{
  if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}
 });
 zoom.onclick=image.onclick=()=>scale(!viewer.classList.contains('zoomed'));
 previous.onclick=()=>render(i-1);next.onclick=()=>render(i+1);
 selector.onchange=()=>render(Number(selector.value));
 viewer.addEventListener('keydown',e=>{
  if(e.target===selector||e.ctrlKey||e.metaKey||e.altKey)return;
  if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
   e.preventDefault();
   render(e.key==='Home'?0:e.key==='End'?entries.length-1:i+(e.key==='ArrowRight'?1:-1));
  }
 });
 let start;
 scroller.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 scroller.addEventListener('touchend',e=>{
  if(!start||viewer.classList.contains('zoomed'))return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>52&&Math.abs(dx)>1.6*Math.abs(dy))render(i+(dx>0?-1:1));
  start=null;
 },{passive:true});
})();
