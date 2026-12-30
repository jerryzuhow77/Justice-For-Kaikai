(()=>{
  const dialog=document.getElementById('cinema-dialog');
  if(!dialog)return;
  const shell=dialog.querySelector('.cinema-shell'),stage=dialog.querySelector('.cinema-visual');
  const box=dialog.querySelector('#dialogue-box'),speaker=dialog.querySelector('#speaker');
  const lamp=document.createElement('div');
  lamp.className='kk-lantern'; lamp.setAttribute('aria-hidden','true');stage.append(lamp);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let effect;
  const reset=()=>{
    if(!dialog.open){effect?.kill();return}
    dialog.scrollTop=0;shell.scrollTop=0;
  };
  new MutationObserver(()=>{reset();requestAnimationFrame(reset)}).observe(dialog,{attributes:true,attributeFilter:['open']});
  if(dialog.open)reset();
  new MutationObserver(()=>{
    if(!dialog.open||motion.matches||!window.gsap)return;
    const tone=box.dataset.speakerTone;
    const offset=tone==='male'?9:tone==='female'?-9:0;
    effect?.kill();
    effect=gsap.timeline({defaults:{ease:'sine.inOut'}})
      .fromTo(lamp,{xPercent:offset,opacity:.08},{xPercent:offset/3,opacity:.65,duration:.84},0)
      .to(lamp,{opacity:0,duration:1.35},.84)
      .fromTo(speaker,{opacity:.75},{opacity:1,duration:.23},0);
  }).observe(dialog.querySelector('#dialogue-text'),{childList:true});
  for(const id of ['next-story','prev-story','complete-next-story']){
    document.getElementById(id)?.addEventListener('click',()=>requestAnimationFrame(reset));
  }
  document.getElementById('play-cinema')?.addEventListener('click',()=>{
    if(innerWidth<=760&&dialog.querySelector('.cinema-visual').getBoundingClientRect().bottom<25)reset();
  });
  dialog.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&dialog.open)effect?.kill();
  });
  motion.addEventListener('change',()=>{effect?.kill();lamp.style.opacity='0'});
})();