import Lenis from '/vendor/lenis.mjs';

const motion = matchMedia('(prefers-reduced-motion: reduce)');
let scroll;

function syncMotion() {
  scroll?.destroy();
  scroll = motion.matches ? null : new Lenis({
    autoRaf: true,
    lerp: 0.075,
    wheelMultiplier: 0.85,
    syncTouch: false
  });
}

syncMotion();
motion.addEventListener('change', syncMotion);

// Keep fragment URLs and keyboard focus without a second native scroll.
document.addEventListener('click', event => {
  if (!scroll || event.defaultPrevented || event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (!link || link.target || link.hasAttribute('download')) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;

  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
  target.focus({preventScroll: true});
  scroll.scrollTo(target, {
    duration: 1.25,
    easing: t => 1 - (1 - t) ** 4
  });
});
