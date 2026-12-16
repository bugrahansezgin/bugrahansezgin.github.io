(()=>{
/* GIF'ler üzerine gelince (telefonda dokununca) oynar, yoksa ilk karede durur. */
for(const img of document.querySelectorAll('img[data-gif]')){
  const still=img.getAttribute('src'),gif=img.dataset.gif;
  let on=false;
  const play=()=>{if(on)return;on=true;img.src=gif};
  const stop=()=>{if(!on)return;on=false;img.src=still};
  const pre=()=>{const i=new Image();i.src=gif};
  (window.requestIdleCallback||setTimeout)(pre);
  img.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')play()});
  img.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')stop()});
  img.addEventListener('click',()=>{on?stop():play()});
  img.style.cursor='pointer';
}
})();
