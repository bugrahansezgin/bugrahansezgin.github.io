(()=>{
/* Proje detay sayfalarında: üstteki kapak hariç görsel ve videolara (.shot) tıklayınca büyütülmüş overlay açılır. */
const shots=[...document.querySelectorAll('article .shot')];
if(!shots.length)return;

const root=document.documentElement;
const overlay=document.createElement('div');
overlay.className='lightbox';
overlay.hidden=true;
overlay.setAttribute('role','dialog');
overlay.setAttribute('aria-modal','true');
overlay.setAttribute('aria-label','Görsel önizleme');
overlay.innerHTML='<div class="lightbox__panel"><div class="lightbox__media"></div>'+
  '<button type="button" class="lightbox__close" aria-label="Kapat"><svg viewBox="0 0 256 256" aria-hidden="true" focusable="false"><path fill="currentColor" d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg></button></div>';
document.body.appendChild(overlay);
const media=overlay.querySelector('.lightbox__media');
const closeBtn=overlay.querySelector('.lightbox__close');
let opener=null,hideTimer=0;

/* büyüme noktası: tıklanan görselin merkezi (mekânsal süreklilik) */
const panel=overlay.querySelector('.lightbox__panel');
function setOrigin(el){
  const r=el.getBoundingClientRect(); /* panelin kendi (ölçeksiz) koordinatında */
  panel.style.transformOrigin=(r.left+r.width/2-panel.offsetLeft)+'px '+(r.top+r.height/2-panel.offsetTop)+'px';
}
function open(el){
  clearTimeout(hideTimer);
  opener=el;
  media.textContent='';
  let big;
  if(el.tagName==='VIDEO'){
    big=document.createElement('video');
    big.src=el.currentSrc||el.src;
    if(el.poster)big.poster=el.poster;
    big.muted=true;big.loop=true;big.autoplay=true;big.playsInline=true;big.controls=true;
    el.pause();
  }else{
    big=document.createElement('img');
    big.src=el.currentSrc||el.src;
    big.alt=el.alt||'';
  }
  media.appendChild(big);
  overlay.hidden=false;
  setOrigin(el);
  root.classList.add('lightbox-open');
  requestAnimationFrame(()=>overlay.classList.add('is-open'));
  closeBtn.focus({preventScroll:true});
}
function close(){
  if(overlay.hidden)return;
  if(opener)setOrigin(opener);
  overlay.classList.remove('is-open');
  root.classList.remove('lightbox-open');
  const done=()=>{overlay.hidden=true;media.textContent=''};
  /* kapanış animasyonu bitince gizle (animasyon kapalıysa hemen) */
  hideTimer=setTimeout(done,260);
  if(opener){opener.focus({preventScroll:true});opener=null}
}

for(const el of shots){
  el.classList.add('is-zoomable');
  el.tabIndex=0;
  el.setAttribute('role','button');
  el.setAttribute('aria-label',(el.getAttribute('alt')||el.getAttribute('aria-label')||'Görsel')+' — büyüt');
  el.addEventListener('click',()=>open(el));
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(el)}});
}
closeBtn.addEventListener('click',close);
overlay.addEventListener('click',e=>{if(e.target===overlay||e.target===media.parentNode)close()});
document.addEventListener('keydown',e=>{
  if(overlay.hidden)return;
  if(e.key==='Escape')close();
  if(e.key==='Tab'){e.preventDefault();closeBtn.focus()} /* odak overlay içinde kalsın */
});
})();
