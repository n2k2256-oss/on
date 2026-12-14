(() => {
  const design=document.getElementById('web-design');
  const viewport=document.querySelector('.web-viewport');
  let thumbnailContent;
  function fit(){const scale=innerWidth/1920;design.style.transform=`scale(${scale})`;viewport.style.height=`${7395*scale}px`;if(thumbnailContent)thumbnailContent.style.transform=`scale(${scale})`;}
  new ResizeObserver(fit).observe(viewport);fit();
  document.querySelectorAll('img[data-svg]').forEach(img=>{
    function size(){if(!img.naturalWidth)return;const p=img.parentElement;img.style.transform=`scale(${p.clientWidth/img.naturalWidth},${p.clientHeight/img.naturalHeight})`;}
    img.addEventListener('load',size);new ResizeObserver(size).observe(img.parentElement);if(img.complete)size();
  });
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  // Crossfade to an exact DOM copy of the selected main screen while the
  // scrolling page resets underneath. There is no reverse scroll.
  const thumbnail=document.createElement('div');
  thumbnail.className='web-thumbnail';
  thumbnail.setAttribute('aria-hidden','true');
  thumbnailContent=document.createElement('div');
  thumbnailContent.className='web-thumbnail-content';
  const main=document.querySelector('[data-node-id="2854:15923"]');
  if(main)thumbnailContent.append(main.cloneNode(true));
  thumbnail.append(thumbnailContent);
  document.body.append(thumbnail);
  fit();
  thumbnail.querySelectorAll('img[data-svg]').forEach(img=>{
    function size(){if(!img.naturalWidth)return;const p=img.parentElement;img.style.transform=`scale(${p.clientWidth/img.naturalWidth},${p.clientHeight/img.naturalHeight})`;}
    img.addEventListener('load',size);if(img.complete)size();
  });
  let active=parent===window,elapsed=0,last=0,request=0;
  const hold=2800,travel=24000,bottomHold=1800,fade=1200;
  const cycle=hold+travel+bottomHold+fade;
  function tick(now){
    request=0;if(!active||document.hidden||reduced.matches){last=0;return;}
    if(last)elapsed+=Math.min(now-last,100);last=now;
    const phase=elapsed%cycle;
    let progress=0,opacity=0,state='thumbnail';
    if(phase<hold)progress=0;
    else if(phase<hold+travel){progress=(phase-hold)/travel;state='scrolling';}
    else if(phase<hold+travel+bottomHold){progress=1;state='end';}
    else {progress=1;const t=(phase-hold-travel-bottomHold)/fade;opacity=t*t*(3-2*t);state='reset';}
    const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
    window.scrollTo(0,max*progress);
    thumbnail.style.opacity=String(opacity);
    document.body.dataset.previewPhase=state;
    request=requestAnimationFrame(tick);
  }
  function schedule(){if(active&&!request&&!reduced.matches&&!document.hidden)request=requestAnimationFrame(tick);}
  window.addEventListener('message',event=>{
    if(event.source!==parent||event.data?.type!=='portfolio-web-preview')return;
    active=Boolean(event.data.active);last=0;schedule();
  });
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',schedule);
  document.querySelector('[data-scroll-top]')?.addEventListener('click',()=>{elapsed=0;scrollTo(0,0);});
  schedule();
})();
