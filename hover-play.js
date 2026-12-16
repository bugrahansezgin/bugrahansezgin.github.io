(()=>{
/* Videolar yalnızca üzerine gelince oynar; fare çıkınca durur (başa sarmaz), tekrar gelince kaldığı yerden devam eder. */
const hover=matchMedia('(hover:hover) and (pointer:fine)');
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
for(const v of document.querySelectorAll('video[data-hover-play]')){
  v.removeAttribute('autoplay');v.pause();
  const target=v.closest('.work')||v;
  const play=()=>{const p=v.play();if(p&&p.catch)p.catch(()=>{})};
  target.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')play()});
  target.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')v.pause()});
  if(!hover.matches){
    /* dokunmatik ekran: ekranda ortadayken oynar, kart dışında durur */
    if(!reduce.matches){
      new IntersectionObserver(es=>{for(const e of es){if(e.isIntersecting)play();else v.pause()}},{threshold:.6}).observe(v);
    }
    if(!v.closest('a')){v.addEventListener('click',()=>{v.paused?play():v.pause()})}
  }
  if(!v.closest('a'))v.style.cursor='pointer';
}
})();
