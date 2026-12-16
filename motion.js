(()=>{
const noMotion=matchMedia('(prefers-reduced-motion:reduce)');
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* 1. Sayfa açılırken sırayla belirme */
if(!noMotion.matches){
  /* Tek koreografi: yalnızca hero açılışı ve proje kutuları belirir; diğer bölümler sabit */
  const items=[['h1',.05],['.intro p',.15]];
  const els=[];
  for(const [sel,d] of items){const el=$(sel);if(el)els.push([el,d])}
  $$('#works .work').forEach((el,i)=>els.push([el,i===0?.3:0]));
  const io=new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}},{threshold:.08});
  for(const [el,d] of els){el.classList.add('reveal');el.style.setProperty('--d',d+'s');io.observe(el)}
  /* kaydırırken görünenlerde gecikme olmasın */
  setTimeout(()=>els.forEach(([el])=>el.style.setProperty('--d','0s')),1200);
}

/* 2. Proje kartları üst üste biner: kartlar üst barın 48px altında yığılır (başlık sabit kalmaz) */
(()=>{
  const cards=$$('#works .work');if(!cards.length)return;
  let paintFrame=0;
  const bar=document.getElementById('site-header'),section=$('#works');
  function layout(){
    const mobile=innerWidth<810;
    const barH=bar?bar.offsetHeight:(mobile?80:84), offset=mobile?24:48, step=mobile?5:10;
    const maxH=Math.max(...cards.map(c=>c.offsetHeight));
    const stagger=Math.min(cards.length-1,3)*step;
    /* Ekran kutuya yetmiyorsa (küçük telefon) kutu alttan kesilmesin: yığılma kapanır, normal kaydırma */
    const mode=barH+offset+stagger+maxH>innerHeight?'flow':'full';
    if(section)section.classList.toggle('works--flow',mode==='flow');
    layout.mode=mode;
    document.documentElement.style.setProperty('--header-h',barH+'px');
    cards.forEach((c,i)=>{
      c.style.setProperty('--card-order',i+1);
      c.style.setProperty('--card-top',(barH+offset+Math.min(i,3)*step)+'px');
    });
    queue();
  }
  if(window.ResizeObserver){const ro=new ResizeObserver(()=>layout());if(bar)ro.observe(bar);cards.forEach(c=>ro.observe(c))}
  if(document.fonts)document.fonts.ready.then(layout);
  function paint(){
    paintFrame=0;
    if(noMotion.matches){cards.forEach(c=>{c.style.setProperty('--stack-scale','1');c.style.setProperty('--stack-opacity','1');c.style.setProperty('--stack-filter','none')});return}
    const tops=cards.map(c=>c.getBoundingClientRect().top);
    cards.forEach((c,i)=>{
      const h=c.offsetHeight;
      const p=i+1<cards.length&&layout.mode!=='flow'?Math.min(1,Math.max(0,1-(tops[i+1]-tops[i])/h)):0;
      c.style.setProperty('--stack-scale',String(1-.06*p));
      c.style.setProperty('--stack-opacity',String(1-.45*p));
      c.style.setProperty('--stack-filter',p>0?'blur('+(.5+3.5*p).toFixed(2)+'px)':'none');
    });
  }
  function queue(){if(!paintFrame)paintFrame=requestAnimationFrame(paint)}
  addEventListener('scroll',queue,{passive:true});
  addEventListener('resize',layout,{passive:true});
  noMotion.addEventListener('change',queue);
  layout();
})();
/* Hero: ışık ve nokta ızgarası imleci izler (hareketi azalt açıksa sabit kalır) */
(()=>{
  const hero=$('.intro');if(!hero||noMotion.matches)return;
  let raf=0,x=0,y=0;
  hero.addEventListener('pointermove',e=>{
    const r=hero.getBoundingClientRect();x=e.clientX-r.left;y=e.clientY-r.top;
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;hero.style.setProperty('--x',x+'px');hero.style.setProperty('--y',y+'px')});
  },{passive:true});
})();
})();
