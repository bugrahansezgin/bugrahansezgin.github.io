(()=>{
/* Figma tarzı özel imleç: renkli ok + isim etiketi. Yalnızca fareli cihazlarda çalışır. */
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
const root=document.documentElement;
const el=document.createElement('div');
el.className='cursor';el.setAttribute('aria-hidden','true');
el.innerHTML='<svg class="cursor__arrow" width="22" height="24" viewBox="0 0 22 24"><path d="M3 2.5v16.2l4.4-4 3 6.6 2.9-1.3-3-6.5h6.1z" fill="currentColor" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><span class="cursor__label">Bugrahan</span>';
document.body.appendChild(el);
const label=el.querySelector('.cursor__label');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
let x=-100,y=-100,lx=x,ly=y,raf=0,shown=false,text='Bugrahan';

/* imlecin üstündeki öğeye göre etiket */
function labelFor(t){
  if(!(t instanceof Element))return 'Bugrahan';
  if(t.closest('.lightbox__close'))return 'Close';
  if(t.closest('.lightbox__panel'))return 'Bugrahan';
  if(t.closest('.work,.next-card'))return 'View';
  if(t.closest('.shot'))return 'Zoom';
  return 'Bugrahan';
}
function frame(){
  raf=0;
  /* ok anında, etiket hafif gecikmeli (Figma'daki gibi) */
  const k=reduce.matches?1:.28;
  lx+=(x-lx)*k;ly+=(y-ly)*k;
  el.style.transform='translate3d('+(x-3)+'px,'+(y-2.5)+'px,0)';
  label.style.transform='translate3d('+(lx-x)+'px,'+(ly-y)+'px,0)';
  if(Math.abs(x-lx)>.1||Math.abs(y-ly)>.1)raf=requestAnimationFrame(frame);
}
addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return;
  x=e.clientX;y=e.clientY;
  if(!shown){shown=true;lx=x;ly=y;root.classList.add('has-cursor');el.classList.add('is-on')}
  const t=labelFor(e.target);
  if(t!==text){text=t;label.textContent=t}
  if(!raf)raf=requestAnimationFrame(frame);
},{passive:true});
document.addEventListener('pointerleave',()=>el.classList.remove('is-on'));
document.addEventListener('pointerenter',()=>{if(shown)el.classList.add('is-on')});
addEventListener('pointerdown',()=>el.classList.add('is-down'));
addEventListener('pointerup',()=>el.classList.remove('is-down'));
})();
