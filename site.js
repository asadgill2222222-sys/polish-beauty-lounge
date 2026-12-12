const header = document.querySelector('header');
const hero = document.querySelector('.hero');
const menu = document.querySelector('#menu');
const opener = header.querySelector('button.toggle');
const dismiss = menu.querySelector('button');
const floating = document.querySelector('.float');
const desktop = matchMedia('(min-width: 768px)');

opener.addEventListener('click', () => {
  menu.showModal();
  menu.scrollTop = 0;
  opener.setAttribute('aria-expanded', 'true');
  menu.querySelector('nav a').focus({preventScroll: true});
});
dismiss.addEventListener('click', () => menu.close());
menu.addEventListener('close', () => {
  opener.setAttribute('aria-expanded', 'false');
  opener.focus({preventScroll:true});
});
menu.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const last = menu.querySelector('.menu-bottom a:last-child');
  const [edge, back] = event.shiftKey ? [dismiss, last] : [last, dismiss];
  if (edge === document.activeElement) {
    event.preventDefault();
    back.focus();
  }
});
function screenChanged() {
  const photo = hero.querySelector('img[data-wide-alt]');
  if (photo) photo.alt = desktop.matches ? photo.dataset.wideAlt : photo.dataset.mobileAlt;
}
screenChanged();
desktop.addEventListener('change', screenChanged);

function updateHeader() {
  const past = hero.getBoundingClientRect().bottom <= 0;
  header.classList.toggle('past-hero', past);
  if (floating) {
    floating.hidden = !past;
    floating.inert = !past;
  }
}
updateHeader();
new IntersectionObserver(updateHeader, {threshold: [0, 0.001, 1]}).observe(hero);

// The filmstrip always works by touch and keyboard. Buttons mirror its snap points.
const strip = document.getElementById('studies');
if (strip) {
  const controls = document.querySelector('.controls');
  const [previous, next] = controls.querySelectorAll('button');
  function updateStrip() {
    const limit = strip.scrollWidth - strip.clientWidth;
    controls.hidden = limit < 2;
    previous.disabled = strip.scrollLeft < 2;
    next.disabled = strip.scrollLeft > limit - 2;
  }
  function turn(direction) {
    const limit = strip.scrollWidth - strip.clientWidth;
    const start = strip.firstElementChild.offsetLeft;
    const stops = Array.from(strip.children, photo => Math.min(limit, photo.offsetLeft - start));
    if (direction < 0) stops.reverse();
    const left = stops.find(x => (x - strip.scrollLeft) * direction > 2);
    if (left !== undefined) {
      strip.scrollTo({left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    }
  }
  previous.addEventListener('click', () => turn(-1));
  next.addEventListener('click', () => turn(1));
  strip.addEventListener('scroll', updateStrip, {passive:true});
  new ResizeObserver(updateStrip).observe(strip);
  updateStrip();
}
