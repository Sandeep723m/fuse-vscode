const card = document.querySelector('.integration-card');
const toggle = card.querySelector('.orbit-toggle');

// Opposite copies keep each tool on the visible half of its path.
for (const icon of card.querySelectorAll('.integration-ring span')) {
  const opposite = icon.cloneNode(true);
  opposite.style.setProperty('--opposite', '180deg');
  opposite.setAttribute('aria-hidden', 'true');
  icon.after(opposite);
}

toggle.hidden = false;
toggle.addEventListener('click', () => {
  const paused = card.classList.toggle('paused');
  toggle.setAttribute('aria-label', paused ? 'Play integration animation' : 'Pause integration animation');
});
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    card.classList.toggle('in-view', entry.isIntersecting);
  }).observe(card);
} else {
  card.classList.add('in-view');
}
