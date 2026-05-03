/* ─── Navbar: hamburger + scroll shadow + active link ── */
export function initNavbar() {
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const sections    = document.querySelectorAll('section[id]');
  const navLinks    = document.querySelectorAll('.nav-link');

  /* Hamburger toggle */
  hamburger.addEventListener('click', () => {
    const opening = mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', !opening);
    hamburger.classList.toggle('open', opening);
    hamburger.setAttribute('aria-label', opening ? '메뉴 닫기' : '메뉴 열기');
  });

  /* Close mobile menu when a link is clicked */
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      hamburger.classList.remove('open');
    });
  });

  /* Scroll: shadow + active section highlight */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 10);

    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - navbar.offsetHeight - 60;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}
