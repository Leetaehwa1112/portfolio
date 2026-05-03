/* ─── Contact form validation + submit feedback ──────── */
export function initContactForm() {
  const form    = document.getElementById('contact-form');
  const formMsg = document.getElementById('form-msg');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name    = form.querySelector('#name').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();

    if (!name || !email || !message) {
      showMsg('Please fill in all fields.', false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMsg('Please enter a valid email address.', false);
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    /* Simulate async send — replace with real fetch() when backend is ready */
    setTimeout(() => {
      form.reset();
      btn.textContent = 'Send Message';
      btn.disabled = false;
      showMsg("Message sent! I'll get back to you soon.", true);
    }, 1200);
  });

  function showMsg(text, success) {
    formMsg.textContent = text;
    formMsg.classList.remove('hidden', 'text-green-400', 'text-red-400');
    formMsg.classList.add(success ? 'text-green-400' : 'text-red-400');
    setTimeout(() => formMsg.classList.add('hidden'), 4000);
  }
}
