(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const slogan = document.querySelector('[data-slogan-motion]');
  const sloganPanel = document.getElementById('slogan');
  const symbolPanel = document.getElementById('symbol-logo');
  let playNumber = 0;

  function loadAnimatedImages(selector) {
    const token = ++playNumber;
    document.querySelectorAll(selector).forEach(img => {
      img.src = `${img.dataset.animatedSrc}?play=${token}`;
    });
  }
  function playSlogan() {
    slogan.classList.remove('is-playing');
    void sloganPanel.offsetWidth;
    loadAnimatedImages('[data-slogan-letter], [data-slogan-detail]');
    slogan.classList.add('is-playing');
  }
  function playSymbol() { loadAnimatedImages('[data-symbol-stroke]'); }
  function replayButton(panel, label, action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'motion-replay';
    button.textContent = '↻ 다시 재생';
    button.setAttribute('aria-label', `${label} 애니메이션 다시 재생`);
    button.addEventListener('click', action);
    panel.append(button);
  }
  replayButton(symbolPanel, 'Symbol Logo', playSymbol);

  const hero = document.getElementById('keyvisual');
  if (hero && !reduced.matches) {
    const strokes = [...hero.querySelectorAll('[data-hero-stroke]')];
    Promise.all(strokes.map(img => img.decode().catch(() => {}))).then(() => {
      hero.classList.add('is-playing');
    });
  }

  const motionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (entry.target === sloganPanel) {
        playSlogan();
        motionObserver.unobserve(sloganPanel);
      } else {
        playSymbol();
        motionObserver.unobserve(symbolPanel);
      }
    });
  }, {threshold: .22});
  if (reduced.matches) {
    // Use the final black letters and complete symbol without automatic motion.
    playSlogan();
    slogan.querySelectorAll('[data-node-id]').forEach(el => {
      el.style.setProperty('animation', 'none', 'important');
    });
    slogan.querySelectorAll('[data-slogan-letter]').forEach(img => {
      img.closest('[data-node-id]').style.opacity = '1';
    });
  } else {
    motionObserver.observe(sloganPanel);
    motionObserver.observe(symbolPanel);
  }

  const images = [...document.querySelectorAll('[data-gallery-label]')].sort((a, b) => {
    const first = a.getBoundingClientRect();
    const second = b.getBoundingClientRect();
    return Math.abs(first.top - second.top) > 2 ? first.top - second.top : first.left - second.left;
  });
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, {threshold: .12});

  const dialog = document.createElement('dialog');
  dialog.className = 'image-preview';
  dialog.setAttribute('aria-label', '캠페인 이미지 크게 보기');
  dialog.innerHTML = '<button class="preview-close" type="button" aria-label="닫기" autofocus>×</button><button class="preview-prev" type="button" aria-label="이전 이미지">‹</button><figure><img alt=""></figure><button class="preview-next" type="button" aria-label="다음 이미지">›</button><p class="preview-caption"><span class="preview-title"></span><span class="preview-count"></span></p>';
  document.body.append(dialog);
  const previewImage = dialog.querySelector('img');
  let current = 0;
  function showImage(index) {
    current = (index + images.length) % images.length;
    const frame = images[current];
    const source = frame.querySelector('img');
    previewImage.src = source.currentSrc || source.src;
    previewImage.alt = frame.dataset.galleryLabel;
    dialog.querySelector('.preview-title').textContent = frame.dataset.galleryLabel;
    dialog.querySelector('.preview-count').textContent = `${current + 1} / ${images.length}`;
  }
  function openPreview(index) {
    showImage(index);
    dialog.showModal();
    document.body.classList.add('preview-open');
  }
  images.forEach((frame, index) => {
    frame.setAttribute('role', 'button');
    frame.tabIndex = 0;
    frame.setAttribute('aria-label', `${frame.dataset.galleryLabel} 이미지 크게 보기`);
    frame.setAttribute('aria-haspopup', 'dialog');
    if (!reduced.matches) {
      frame.classList.add('reveal-ready');
      revealObserver.observe(frame);
    }
    frame.addEventListener('click', () => openPreview(index));
    frame.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.code !== 'Space') return;
      event.preventDefault();
      openPreview(index);
    });
  });
  dialog.querySelector('.preview-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.preview-prev').addEventListener('click', () => showImage(current - 1));
  dialog.querySelector('.preview-next').addEventListener('click', () => showImage(current + 1));
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => document.body.classList.remove('preview-open'));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showImage(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showImage(current + 1); }
  });

  const webFrame = document.querySelector('#web-mockups iframe');
  if (webFrame) {
    let active = false;
    function updateWebPreview() {
      webFrame.contentWindow?.postMessage({type: 'portfolio-web-preview', active}, location.origin === 'null' ? '*' : location.origin);
    }
    webFrame.addEventListener('load', updateWebPreview);
    const observer = new IntersectionObserver(entries => {
      active = entries[0].isIntersecting;
      updateWebPreview();
    }, {threshold: .12});
    observer.observe(document.getElementById('web-mockups'));
  }
})();
