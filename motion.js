(()=>{
const noMotion=matchMedia('(prefers-reduced-motion:reduce)');
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

/* 1. Sayfa açılırken sırayla belirme */
if(!noMotion.matches){
  const items=[
    ['.avail',.04],['h1',.16],['.intro p',.28],['#works .section-head h2',.4],['#works .section-head p',.5],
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
  const head=$('#works .section-head'),bar=document.getElementById('site-header');
  function layout(){
    const mobile=innerWidth<810;
    /* Başlık üst barın altında sabit kalır; kutular başlığın 40px altında yığılır */
    const barH=bar?bar.offsetHeight:(mobile?80:84), headH=head?head.offsetHeight:0, gap=40, offset=16;
    document.documentElement.style.setProperty('--header-h',barH+'px');
    cards.forEach((c,i)=>{
      c.style.setProperty('--card-order',i+1);
      c.style.setProperty('--card-top',(barH+offset+headH+gap+Math.min(i,3)*(mobile?5:10))+'px');
    });
    queue();
  }
  if(window.ResizeObserver){const ro=new ResizeObserver(()=>layout());if(head)ro.observe(head);if(bar)ro.observe(bar)}
  if(document.fonts)document.fonts.ready.then(layout);
  function paint(){
    paintFrame=0;
    if(noMotion.matches){if(head){head.style.transform='';head.dataset.ty='0'}cards.forEach(c=>{c.style.setProperty('--stack-scale','1');c.style.setProperty('--stack-opacity','1');c.style.setProperty('--stack-filter','none')});return}
    const tops=cards.map(c=>c.getBoundingClientRect().top);
    if(head){
      /* Son kutu yerinden çıkınca başlık, kutuyla aynı mesafeyi koruyarak onunla birlikte çıkar */
      const lastIdx=cards.length-1,stuck=parseFloat(cards[lastIdx].style.getPropertyValue('--card-top'))||0;
      const stuckHead=(parseFloat(document.documentElement.style.getPropertyValue('--header-h'))||0)+16;
      const cur=parseFloat(head.dataset.ty||'0'),native=head.getBoundingClientRect().top-cur;
      let ty=0;
      if(stuck-tops[lastIdx]>0)ty=Math.min(0,(tops[lastIdx]-(stuck-stuckHead))-native);
      head.dataset.ty=String(ty);head.style.transform=ty?'translateY('+ty+'px)':'';
    }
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
})();
