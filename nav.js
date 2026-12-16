/* Üst menü bileşeni: tüm sayfalarda aynı yapı. Her sayfada <header id="site-header"></header> + bu dosya. */
(()=>{
const host=document.getElementById('site-header');if(!host)return;
const items=[['works','Works'],['experience','Experience'],['about','About'],['contact','Contact']];
const RESUME='https://drive.google.com/file/d/1wqWCNmMszts0Q8gvFIQehOgBiRc5vrV6/view?usp=drive_link';
host.innerHTML=
 '<a class="logo" href="/">bugrahan sezgin</a>'+
 '<nav aria-label="Main">'+items.map(([k,t])=>'<a href="/#'+k+'" data-t="'+t+'">'+t+'</a>').join('')+'</nav>'+
 '<a class="resume" href="'+RESUME+'" target="_blank" rel="noopener">Resume ↗</a>'+
 '<button class="menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="menu-overlay"><i></i><i></i></button>';
const overlay=document.createElement('div');overlay.className='menu-overlay';overlay.id='menu-overlay';overlay.setAttribute('inert','');
overlay.innerHTML='<ul>'+items.map(([k,t])=>'<li><a href="/#'+k+'">'+t+'</a></li>').join('')+'</ul>';
host.after(overlay); /* header dışında: header'daki backdrop-filter fixed öğeyi hapsetmesin */

const nav=host.querySelector('nav'),btn=host.querySelector('.menu-btn');
const desktopLinks=[...nav.querySelectorAll('a')],overlayLinks=[...overlay.querySelectorAll('a')];
const keys=items.map(i=>i[0]);
const isHome=location.pathname==='/'||location.pathname.endsWith('/index.html')&&location.pathname.split('/').length<=2;
let frame=0,pending='',timer;

/* Aktif bölüm */
function currentKey(){
  if(host.dataset.active==='none')return '-';
  if(!isHome)return 'works';
  const secs=keys.map(k=>[k,document.getElementById(k)]).filter(x=>x[1]).sort((a,b)=>a[1].getBoundingClientRect().top-b[1].getBoundingClientRect().top);
  let key='';
  for(const [k,el] of secs)if(el.getBoundingClientRect().top<=Math.max(90,innerHeight*.24))key=k;
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-3&&secs.some(x=>x[0]==='contact'))key='contact';
  return pending||key||'works';
}
function render(){
  frame=0;const key=currentKey();
  for(const links of [desktopLinks,overlayLinks])for(const a of links){if(a.hash==='#'+key)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
  const active=desktopLinks.find(a=>a.hash==='#'+key);
  if(active&&nav.offsetWidth){
    let m=nav.querySelector('[data-segment-indicator]');
    if(!m){m=document.createElement('i');m.setAttribute('data-segment-indicator','');m.setAttribute('aria-hidden','true');nav.prepend(m)}
    const r=active.getBoundingClientRect(),n=nav.getBoundingClientRect();
    m.style.width=r.width+'px';m.style.height=r.height+'px';
    m.style.transform='translate('+(r.left-n.left)+'px,'+(r.top-n.top)+'px)';
    requestAnimationFrame(()=>m.classList.add('ready'));
  }
}
const schedule=()=>{if(!frame)frame=requestAnimationFrame(render)};

/* Mobil menü overlay */
function setOpen(open){
  host.classList.toggle('open',open);document.documentElement.classList.toggle('menu-open',open);
  btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Close menu':'Open menu');
  if(open)overlay.removeAttribute('inert');else overlay.setAttribute('inert','');
}
btn.addEventListener('click',()=>setOpen(!host.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&host.classList.contains('open')){setOpen(false);btn.focus()}});
matchMedia('(min-width:810px)').addEventListener('change',e=>{if(e.matches)setOpen(false)});

document.addEventListener('click',e=>{
  const a=e.target.closest('#site-header nav a, .menu-overlay a');if(!a)return;
  if(a.closest('.menu-overlay'))setOpen(false);
  if(isHome&&keys.includes(a.hash.slice(1))){pending=a.hash.slice(1);schedule();clearTimeout(timer);timer=setTimeout(()=>{pending='';schedule()},900)}
},true);
for(const ev of ['scroll','resize','hashchange','pageshow'])addEventListener(ev,schedule,{passive:true});
if(document.fonts)document.fonts.ready.then(schedule);
/* Sayfa en üstteyken üst bar saydam (hero ışığı kesilmesin); kaydırınca buzlu cam */
const stuck=()=>host.classList.toggle('is-stuck',scrollY>4);
addEventListener('scroll',stuck,{passive:true});stuck();
schedule();
})();

/* Contact: e-postayı panoya kopyala */
(()=>{
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-copy]');if(!b)return;
    const label=b.querySelector('span'),text=b.dataset.copy,orig=label.textContent;
    const done=()=>{label.textContent='Copied';clearTimeout(b._t);b._t=setTimeout(()=>{label.textContent=orig},1600)};
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,()=>{})}
  });
})();
