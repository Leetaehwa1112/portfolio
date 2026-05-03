/* ─── Animated number counter ────────────────────────── */
export function initCounter() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  let started = false;

  function animateOne(el) {
    const target    = parseInt(el.dataset.target, 10);
    const duration  = 1800; // ms
    const interval  = 16;   // ~60fps
    const increment = target / (duration / interval);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, interval);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !started) {
          started = true;
          counters.forEach(animateOne);
          observer.disconnect();
        }
      });
    },
    { threshold: 0.3 }
  );

  const hero = document.getElementById('hero');
  if (hero) observer.observe(hero);
}
