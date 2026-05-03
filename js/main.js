/* ─── Entry point ─────────────────────────────────────
   Imports and boots all feature modules.
─────────────────────────────────────────────────────── */
import { initNavbar }      from './navbar.js';
import { initScroll }      from './scroll.js';
import { initCounter }     from './counter.js';
import { initContactForm } from './contact-form.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScroll();
  initCounter();
  initContactForm();
});
