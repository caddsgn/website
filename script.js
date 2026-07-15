// CAD Design, Inc. — site behavior

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Quote form: swap form for success panel on submit.
// NOTE: no backend is wired yet — see README.md for how to connect
// Formspree (or another form service) so submissions reach your inbox.
const form = document.getElementById('quote-form');
const success = document.getElementById('form-success');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  form.hidden = true;
  success.hidden = false;
});

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

// Close the mobile menu after tapping a link
navLinks.addEventListener('click', (e) => {
  if (e.target.matches('a')) {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});
