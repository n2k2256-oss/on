/* No build tools required. Keep the Figma artboard proportions at every width. */
(() => {
  const design = document.getElementById('design');
  const viewport = document.querySelector('.viewport');
  function fitPage() {
    const scale = viewport.clientWidth / 1920;
    design.style.transform = `scale(${scale})`;
    viewport.style.height = `${19269.5 * scale}px`;
  }
  new ResizeObserver(fitPage).observe(viewport);
  fitPage();

  // Retain each supplied SVG's intrinsic dimensions and scale its image box
  // into the exact Figma slot, including the export's stroke overflow.
  document.querySelectorAll('img[data-svg]').forEach(img => {
    function fitSVG() {
      if (!img.naturalWidth || !img.naturalHeight) return;
      const slot = img.parentElement;
      img.style.transform = `scale(${slot.clientWidth / img.naturalWidth},${slot.clientHeight / img.naturalHeight})`;
    }
    img.addEventListener('load', fitSVG);
    new ResizeObserver(fitSVG).observe(img.parentElement);
    if (img.complete) fitSVG();
  });

  document.querySelector('[data-scroll-top]')?.addEventListener('click', () => {
    window.scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  });

  const slideshow = document.querySelector('[data-node-id="2841:602"]');
  if (slideshow) {
    const second = document.createElement('div');
    second.className = 'slide-second';
    second.setAttribute('aria-hidden', 'true');
    second.innerHTML = '<img src="assets/7ae6fde4c3d7d4df.png" alt="" style="width:346.72px;height:579.45px;object-fit:cover"><img src="assets/b3de8a77c50a9a5a.svg" alt="" style="position:absolute;left:23px;top:279.75px;width:36.54px;height:15.7px"><img src="assets/4955156a63234969.svg" alt="" style="position:absolute;left:242.53px;top:284px;width:81.2px;height:15.65px">';
    slideshow.append(second);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInterval(() => second.classList.toggle('active'), 3000);
    }
  }
  document.querySelectorAll('video').forEach(video => {
    const designSystem = video.dataset.nodeId === '2812:11701';
    video.muted = true;
    video.controls = !designSystem;
    if (designSystem) {
      video.autoplay = true;
      video.loop = true;
      video.playsInline = true;
      video.removeAttribute('controls');
      video.disablePictureInPicture = true;
    }
    if (!designSystem && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.autoplay = false;
      video.pause();
    } else video.play().catch(() => {});
  });
  document.querySelectorAll('video[data-reel]').forEach(video => {
    // Keep a keyboard alternative to the native playback controls.
    video.addEventListener('keydown', event => {
      if (event.code !== 'Space' || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });
  });
  // Resolve section links after the scaled artboard has its final dimensions.
  window.addEventListener('pageshow', () => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const id = decodeURIComponent(location.hash.slice(1));
      const section = id && document.getElementById(id);
      if (section) window.scrollTo({top: section.getBoundingClientRect().top + scrollY - 32, behavior: 'instant'});
    }));
  });
})();
