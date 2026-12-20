const seriesTitle = document.querySelector('#series-article-title');
if (seriesTitle) {
  const requestedPart = Number(new URLSearchParams(location.search).get('part') || 1);
  const part = Number.isInteger(requestedPart) && requestedPart >= 1 && requestedPart <= 8 ? requestedPart : 1;
  seriesTitle.textContent = `Theme series part ${part}`;
  document.title = `Theme series part ${part} — Dhemy prototype`;
  document.querySelector('#series-position').textContent = `Part ${part} of 8`;
  document.querySelector('#series-intro').textContent = `This is part ${part} of the example post series used to demonstrate linked series navigation.`;
  const date = document.querySelector('#series-date');
  date.dateTime = `2022-12-${22 + part}`;
  date.textContent = `${22 + part} December 2022`;
  document.querySelectorAll('.series-contents li a').forEach((link, index) => {
    link.removeAttribute('aria-current');
    if (index + 1 === part) link.setAttribute('aria-current', 'page');
  });
  const previous = document.querySelector('#series-previous');
  const next = document.querySelector('#series-next');
  previous.hidden = part === 1;
  next.hidden = part === 8;
  previous.href = `series-article.html?part=${part - 1}`;
  previous.replaceChildren(next.querySelector(`svg`).cloneNode(true), document.createTextNode(` Previous · Theme series part ${part - 1}`));
  previous.querySelector(`use`).setAttribute(`href`, `assets/ionicons/arrow-back-outline.svg#icon`);
  next.href = `series-article.html?part=${part + 1}`;
  next.firstChild.textContent = `Next · Theme series part ${part + 1} `;
}

document.querySelectorAll('.copy-code').forEach((button) => {
  button.hidden = false;
  button.addEventListener('click', async () => {
    const code = button.closest('.code-sample').querySelector('code').textContent;
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(code);
      status.textContent = 'Code copied.';
    } catch {
      status.textContent = 'Copy is unavailable. Select the code and copy it manually.';
    }
  });
});

const toc = document.querySelector('.reading-toc');
if (toc) {
  const wide = matchMedia('(min-width: 1000px)');
  const syncToc = () => { toc.open = wide.matches; };
  syncToc();
  wide.addEventListener('change', syncToc);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        toc.querySelectorAll('a').forEach((link) => {
          link.removeAttribute('aria-current');
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        });
      });
    }, { rootMargin: '-5% 0px -70% 0px' });
    document.querySelectorAll('.reading-body > section[id]').forEach((section) => observer.observe(section));
  }
}

const table = document.querySelector('.table-scroll');
if (table) {
  const syncOverflow = () => {
    document.querySelector('.overflow-hint').hidden = table.scrollWidth <= table.clientWidth;
  };
  syncOverflow();
  window.addEventListener('resize', syncOverflow);
}

const diagramOpener = document.querySelector('.expand-diagram');
if (diagramOpener) {
  const viewer = document.querySelector('.diagram-viewer');
  const canvas = viewer.querySelector('.viewer-canvas');
  const diagram = document.querySelector('.diagram-sample svg').cloneNode(true);
  canvas.append(diagram);
  let zoom = 1;
  let offsetX = 0;
  let offsetY = 0;
  let drag = null;
  const draw = () => {
    diagram.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${zoom})`;
    viewer.querySelector('.viewer-level').textContent = `${Math.round(zoom * 100)}%`;
  };
  const reset = () => { zoom = 1; offsetX = 0; offsetY = 0; draw(); };
  diagramOpener.hidden = false;
  diagramOpener.addEventListener('click', () => {
    viewer.showModal();
    reset();
    viewer.querySelector('.viewer-close').focus();
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => diagramOpener.focus());
  viewer.querySelectorAll('[data-diagram-action]').forEach((button) => {
    button.addEventListener('click', async () => {
      const action = button.dataset.diagramAction;
      if (action === 'zoom-in') zoom = Math.min(4, zoom + .25);
      if (action === 'zoom-out') zoom = Math.max(.5, zoom - .25);
      if (action === 'fit' || action === 'reset') reset();
      if (action === 'left') offsetX -= 40;
      if (action === 'right') offsetX += 40;
      if (action === 'up') offsetY -= 40;
      if (action === 'down') offsetY += 40;
      if (action === 'download') {
        try {
          const response = await fetch('assets/reading-flow.svg');
          if (!response.ok) throw new Error('Diagram source unavailable');
          const source = new DOMParser().parseFromString(await response.text(), 'image/svg+xml');
          if (source.querySelector('parsererror')) throw new Error('Invalid diagram source');
          const exported = source.documentElement;
          exported.removeAttribute('style');
          exported.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
          const style = getComputedStyle(document.documentElement);
          ['fill', 'stroke'].forEach((attribute) => {
            exported.querySelectorAll(`[${attribute}]`).forEach((node) => {
              const value = node.getAttribute(attribute);
              const match = value.match(/^var\((--[a-z-]+)\)$/);
              if (match) node.setAttribute(attribute, style.getPropertyValue(match[1]).trim());
            });
          });
          const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(exported)], { type: 'image/svg+xml' }));
          const link = document.createElement('a');
          link.href = url;
          link.download = 'prototype-review-flow.svg';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          viewer.querySelector('.viewer-status').textContent = 'SVG download requested.';
        } catch {
          viewer.querySelector('.viewer-status').textContent = 'Download is unavailable. The diagram description and source remain in the article.';
        }
      }
      draw();
    });
  });
  canvas.addEventListener('keydown', (event) => {
    const directions = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    viewer.querySelector(`[data-diagram-action="${direction}"]`).click();
  });
  canvas.addEventListener('pointerdown', (event) => {
    if (drag || !event.isPrimary) return;
    canvas.focus();
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    offsetX += event.clientX - drag.x;
    offsetY += event.clientY - drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;
    draw();
  });
  const endDrag = () => { drag = null; };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('lostpointercapture', endDrag);
}
