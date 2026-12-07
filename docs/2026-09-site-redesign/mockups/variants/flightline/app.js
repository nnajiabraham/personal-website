/* Small, dependency-free interactions. No ambient motion or page-load animation. */
(() => {
  const nav = document.querySelector('.nav');
  const markScroll = () => nav?.classList.toggle('is-scrolled', window.scrollY > 8);
  markScroll();
  window.addEventListener('scroll', markScroll, { passive: true });

  document.querySelectorAll('.codeblock').forEach(block => {
    const button = block.querySelector('.copy');
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(block.querySelector('pre').textContent);
        button.textContent = 'Copied';
        button.classList.add('is-done');
      } catch {
        button.textContent = 'Copy failed';
      }
      window.setTimeout(() => {
        button.textContent = 'Copy';
        button.classList.remove('is-done');
      }, 1200);
    });
  });

  // Players make no third-party requests until the visitor chooses to load one.
  document.querySelectorAll('[data-embed]').forEach(button => {
    button.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = button.dataset.embed;
      iframe.title = button.dataset.title || 'Embedded player';
      iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      iframe.setAttribute('allowfullscreen', '');
      const spotify = button.closest('.spotify');
      if (spotify) spotify.classList.add('is-loaded');
      iframe.tabIndex = 0;
      button.replaceWith(iframe);
      iframe.focus();
    }, { once: true });
  });

  const tocLinks = [...document.querySelectorAll('.toc a')];
  const headings = tocLinks.map(link => document.querySelector(link.hash)).filter(Boolean);
  const setActive = id => tocLinks.forEach(link => {
    const active = link.hash === '#' + id;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  if (headings.length) {
    const update = () => {
      const cutoff = parseFloat(getComputedStyle(nav).height) + 80;
      const passed = headings.filter(heading => heading.getBoundingClientRect().top <= cutoff);
      setActive((passed.at(-1) || headings[0]).id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }
})();
