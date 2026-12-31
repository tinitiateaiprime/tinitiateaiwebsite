// The slides at the top of the home page. They move by themselves, and the two arrows or a swipe move them too.
// They wait while someone is using the keyboard on a link, and do not move by themselves if the computer is set to "reduce motion".
// The two halves that slide in and meet are in style.css (.hero).
// startHero(section) runs them and returns a function that ends them.
window.startHero = el => {
  const STAY = 6000, AFTER_CLICK = 9000; // milliseconds on each slide
  const slides = [...el.querySelectorAll('.sl')], still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let at = 0, timer = 0, seen = true, over = false, x0 = null;
  const wait = stay => { clearTimeout(timer); if (!over && !still && seen && !document.hidden) timer = setTimeout(() => el.querySelector('.sl :focus-visible') ? wait() : show(at + 1), stay || STAY); };
  const mark = () => slides.forEach((x, i) => { x.inert = i != at; x.classList.toggle('on', i == at); });
  const show = (n, stay) => { n = (n + slides.length) % slides.length; if (n != at) { slides.forEach((x, i) => x.classList.toggle('old', i == at)); at = n; mark(); } wait(stay); };
  el.querySelector('.back').addEventListener('click', () => show(at - 1, AFTER_CLICK)); el.querySelector('.next').addEventListener('click', () => show(at + 1, AFTER_CLICK));
  el.addEventListener('touchstart', e => x0 = [e.touches[0].clientX, e.touches[0].clientY], { passive: true });
  el.addEventListener('touchend', e => { if (!x0) return; const dx = e.changedTouches[0].clientX - x0[0], dy = e.changedTouches[0].clientY - x0[1]; x0 = null; if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) show(at + (dx < 0 ? 1 : -1), AFTER_CLICK); }, { passive: true });
  const wake = () => wait(), eye = new IntersectionObserver(([x]) => { seen = x.intersectionRatio > .35; wait(); }, { threshold: [0, .35, .7] }); eye.observe(el); document.addEventListener('visibilitychange', wake);
  mark(); wait();
  return () => { over = true; clearTimeout(timer); eye.disconnect(); document.removeEventListener('visibilitychange', wake); };
};
