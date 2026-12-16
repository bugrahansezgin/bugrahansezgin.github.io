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

/* 2. Proje kartları üst üste biner */
(()=>{
  const cards=$$('#works .work');if(!cards.length)return;
  let paintFrame=0;
  const head=$('#works .section-head'),bar=document.getElementById('site-header');
  const section=$('#works');
  function layout(){
    const mobile=innerWidth<810;
    /* Başlık üst barın altında sabit kalır; kutular başlığın 40px altında yığılır */
    const barH=bar?bar.offsetHeight:(mobile?80:84), offset=16, step=mobile?5:10;
    /* Mobilde başlık kaydırdıkça küçülür, alt başlık kaybolur: yığılma için küçük halinin yüksekliği esas alınır */
    const h2=head&&head.querySelector('h2');
    const headH=head?(mobile&&h2?Math.round(h2.offsetHeight*.62):head.offsetHeight):0, gap=mobile?24:40;
    const maxH=Math.max(...cards.map(c=>c.offsetHeight));
    const stagger=Math.min(cards.length-1,3)*step;
    /* Ekran kutuya yetmiyorsa (küçük telefon) kutu alttan kesilmesin:
       full = başlık + yığılma, nohead = başlık sabit kalmaz, flow = yığılma yok, normal kaydırma */
    let mode='full';
    if(barH+offset+headH+gap+stagger+maxH>innerHeight)mode=(barH+offset+stagger+maxH<=innerHeight)?'nohead':'flow';
    if(section){section.classList.toggle('works--compact',mobile&&mode==='full');section.classList.toggle('works--nohead',mode==='nohead');section.classList.toggle('works--flow',mode==='flow')}
    layout.mode=mode;
    document.documentElement.style.setProperty('--header-h',barH+'px');
    const base=mode==='full'?barH+offset+headH+gap:barH+offset;
    cards.forEach((c,i)=>{
      c.style.setProperty('--card-order',i+1);
      c.style.setProperty('--card-top',(base+Math.min(i,3)*step)+'px');
    });
    queue();
  }
  if(window.ResizeObserver){const ro=new ResizeObserver(()=>layout());if(head)ro.observe(head);if(bar)ro.observe(bar);cards.forEach(c=>ro.observe(c))}
  if(document.fonts)document.fonts.ready.then(layout);
  function paint(){
    paintFrame=0;
    if(noMotion.matches){if(head){head.style.transform='';head.dataset.ty='0'}cards.forEach(c=>{c.style.setProperty('--stack-scale','1');c.style.setProperty('--stack-opacity','1');c.style.setProperty('--stack-filter','none')});return}
    const tops=cards.map(c=>c.getBoundingClientRect().top);
    if(head&&layout.mode==='full'){
      /* Son kutu yerinden çıkınca başlık, kutuyla aynı mesafeyi koruyarak onunla birlikte çıkar */
      const lastIdx=cards.length-1,stuck=parseFloat(cards[lastIdx].style.getPropertyValue('--card-top'))||0;
      const stuckHead=(parseFloat(document.documentElement.style.getPropertyValue('--header-h'))||0)+16;
      const cur=parseFloat(head.dataset.ty||'0'),native=head.getBoundingClientRect().top-cur;
      let ty=0;
      if(stuck-tops[lastIdx]>0)ty=Math.min(0,(tops[lastIdx]-(stuck-stuckHead))-native);
      head.dataset.ty=String(ty);head.style.transform=ty?'translateY('+ty+'px)':'';
    }
    if(head&&layout.mode!=='full'){head.style.transform='';head.dataset.ty='0'}
    if(head){
      /* küçülme ilerlemesi: başlık sabitlendikten sonraki ilk ~60px kaydırmada 0 → 1 */
      let hp=0;
      if(section&&section.classList.contains('works--compact')){
        const stuckHead=(parseFloat(document.documentElement.style.getPropertyValue('--header-h'))||0)+16;
        hp=Math.min(1,Math.max(0,(stuckHead-section.getBoundingClientRect().top)/60));
      }
      head.style.setProperty('--head-p',hp.toFixed(3));
    }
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
