// Observe individual blocks so stacked mobile layouts follow the same rhythm.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => {
    const groups = new Map();
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (target.matches(':focus-within')) continue;

      // Give each card row its own sequence, independent of the section title.
      const cards = target.dataset.reveal === 'card';
      const group = cards ? target.parentElement : target.closest('section, footer');
      const index = groups.get(group) || 0;
      groups.set(group, index + 1);
      // Cap the stagger so later cards never have to wait for a whole row.
      const delay = cards
        ? 150 + Math.min(index, 4) * 125
        : 80 + Math.min(index, 3) * 105;
      target.style.setProperty('--reveal-delay', delay + 'ms');
      target.classList.add('is-revealing');
    }
  }, {rootMargin: "0px 0px 24px"});

  function finish(block) {
    block.classList.remove('is-revealing');
    block.style.removeProperty('--reveal-delay');
  }
  document.addEventListener('animationend', event => {
    if (event.target.matches('[data-reveal].is-revealing')) finish(event.target);
  });
  function finishOnInteraction(event) {
    const block = event.target.closest('.is-revealing');
    if (block) finish(block);
  }
  document.addEventListener('focusin', finishOnInteraction);
  document.addEventListener('pointerdown', finishOnInteraction);
  document.querySelectorAll('[data-reveal]').forEach(block => observer.observe(block));
  reducedMotion.addEventListener('change', () => {
    observer.disconnect();
    document.querySelectorAll('.is-revealing').forEach(finish);
  }, {once:true});
}
