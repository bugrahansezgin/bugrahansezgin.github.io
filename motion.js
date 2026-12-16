(()=>{
const noMotion=matchMedia('(prefers-reduced-motion:reduce)');
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* 1. Sayfa açılırken sırayla belirme */
if(!noMotion.matches){
  const items=[
    ['.avail',.04],['h1',.16],['.intro p',.28],['#works h2',.4],['#works > p',.5],
    ['#experience h3',0],['.about img',0]
  ];
  const els=[];
  for(const [sel,d] of items){const el=$(sel);if(el)els.push([el,d])}
  $$('#works .work').forEach((el,i)=>els.push([el,i===0?.7:0]));
  const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}},{threshold:.08});
  for(const [el,d] of els){el.classList.add('reveal');el.style.setProperty('--d',d+'s');io.observe(el)}
  /* kaydırırken görünenlerde gecikme olmasın */
  setTimeout(()=>els.forEach(([el])=>el.style.setProperty('--d','0s')),1500);
}

/* 2. Proje kartları üst üste biner */
(()=>{
  const cards=$$('#works .work');if(!cards.length)return;
  let paintFrame=0;
  function layout(){
    const mobile=innerWidth<810;
    cards.forEach((c,i)=>{
      c.style.setProperty('--card-order',i+1);
      c.style.setProperty('--card-top',((mobile?88:80)+Math.min(i,3)*(mobile?5:10))+'px');
    });
    queue();
  }
  function paint(){
    paintFrame=0;
    if(noMotion.matches){cards.forEach(c=>{c.style.setProperty('--stack-scale','1');c.style.setProperty('--stack-opacity','1');c.style.setProperty('--stack-filter','none')});return}
    const tops=cards.map(c=>c.getBoundingClientRect().top);
    cards.forEach((c,i)=>{
      const h=c.offsetHeight;
      const p=i+1<cards.length?Math.min(1,Math.max(0,1-(tops[i+1]-tops[i])/h)):0;
      c.style.setProperty('--stack-scale',String(1-.06*p));
      c.style.setProperty('--stack-opacity',String(1-.45*p));
      c.style.setProperty('--stack-filter',p>0?'blur('+(1+7*p).toFixed(2)+'px)':'none');
    });
  }
  function queue(){if(!paintFrame)paintFrame=requestAnimationFrame(paint)}
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',layout,{passive:true});
  noMotion.addEventListener('change',queue);
  layout();
})();

/* 4. Menüde kayan seçim işareti */
(()=>{
  const nav=$('header nav');if(!nav)return;
  const links=$$('a',nav);links.forEach(a=>a.setAttribute('data-t',a.textContent));
  const keys=['works','experience','about','contact'];
  let frame=0,pending='',timer;
  function render(){
    frame=0;
    const secs=keys.map(k=>[k,document.getElementById(k)]).filter(x=>x[1]).sort((a,b)=>a[1].getBoundingClientRect().top-b[1].getBoundingClientRect().top);
    let key='';
    for(const [k,el] of secs)if(el.getBoundingClientRect().top<=Math.max(90,innerHeight*.24))key=k;
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)key='contact';
    key=pending||key||'works';
    const active=links.find(a=>a.hash==='#'+key);if(!active)return;
    links.forEach(a=>{if(a===active)a.setAttribute('aria-current','location');else a.setAttribute('aria-current','false')});
    let m=$('[data-segment-indicator]',nav);
    if(!m){m=document.createElement('i');m.setAttribute('data-segment-indicator','');m.setAttribute('aria-hidden','true');nav.prepend(m)}
    const r=active.getBoundingClientRect(),n=nav.getBoundingClientRect();
    m.style.width=r.width+'px';m.style.height=r.height+'px';
    m.style.transform='translate('+(r.left-n.left)+'px,'+(r.top-n.top)+'px)';
    requestAnimationFrame(()=>m.classList.add('ready'));
  }
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(render)};
  document.addEventListener('click',e=>{
    const a=e.target.closest('header nav a');if(!a||!keys.includes(a.hash.slice(1)))return;
    pending=a.hash.slice(1);schedule();clearTimeout(timer);timer=setTimeout(()=>{pending='';schedule()},900);
  },true);
  for(const ev of ['scroll','resize','hashchange','pageshow'])addEventListener(ev,schedule,{passive:true});
  if(document.fonts)document.fonts.ready.then(schedule);
  schedule();
})();
})();
