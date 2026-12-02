/* Keep the first and last desktop panels within the remaining viewport space. */
(() => {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const footer = document.querySelector('.site-footer');
  const observer = new ResizeObserver(entries => {
    for (const { target } of entries) {
      const property = target === header ? '--site-header-height' : '--site-footer-height';
      root.style.setProperty(property, `${target.getBoundingClientRect().height}px`);
    }
  });
  observer.observe(header);
  observer.observe(footer);
})();
