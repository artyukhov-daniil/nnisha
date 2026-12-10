const longread = document.querySelector('.longread');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (longread && 'IntersectionObserver' in window && !motion.matches) {
  const grouped = 'figure, .author-reflection, .hare-blink, .seventh-paw, .ashtray, .motion-star';
  const selector = `p, h2.episode-time, .timestamp, img, ${grouped}, .episode-divider, .seventh-songs li`;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const passed = entry.boundingClientRect.bottom <= 0;
      if (entry.isIntersecting || passed) reveal(entry.target, entry.isIntersecting);
    }
  });

  function reveal(element: Element, animate: boolean) {
    observer.unobserve(element);
    element.removeAttribute('data-reveal-pending');
    if (animate) element.setAttribute('data-reveal-active', '');
  }

  for (const element of longread.querySelectorAll(selector)) {
    if (element.parentElement?.closest(grouped)) continue;
    if (element.getBoundingClientRect().top < window.innerHeight) continue;

    element.setAttribute('data-reveal-pending', '');
    observer.observe(element);
  }

  longread.addEventListener('focusin', (event) => {
    if (!(event.target instanceof Element)) return;
    const element = event.target.closest('[data-reveal-pending], [data-reveal-active]');
    if (!element) return;
    reveal(element, false);
    element.removeAttribute('data-reveal-active');
  });

  longread.addEventListener('animationend', (event) => {
    if (event.animationName === 'longread-reveal' && event.target instanceof Element) {
      event.target.removeAttribute('data-reveal-active');
    }
  });

  motion.addEventListener('change', ({ matches }) => {
    if (!matches) return;
    observer.disconnect();
    for (const element of longread.querySelectorAll('[data-reveal-pending], [data-reveal-active]')) {
      element.removeAttribute('data-reveal-pending');
      element.removeAttribute('data-reveal-active');
    }
  });
}
