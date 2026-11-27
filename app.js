const form = document.querySelector('#booking-form');
const dateField = form.elements.date;
dateField.min = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const sendButton = form.querySelector('button[type="submit"]');
const status = document.querySelector('#booking-status');
const priceLabel = document.querySelector('#selected-price');
const showPrice = () => {
  const service = form.elements.service.value;
  priceLabel.textContent = service.includes('₱350') ? '₱350 all-in.' : service.includes('₱140') ? 'From ₱140. Price varies by motorcycle size.' : service.includes('₱450') ? 'From ₱450. Price varies by motorcycle size.' : 'We will help you choose the right service for your motorcycle.';
};
form.elements.service.addEventListener('change', showPrice);
showPrice();
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => { form.elements.service.value = link.dataset.service; showPrice(); }));
// Resolve relative to this page so GitHub project paths and custom domains work.
const returnField = document.querySelector('#booking-return');
if (location.protocol === 'https:' || location.protocol === 'http:') {
  returnField.name = '_next';
  returnField.value = new URL('thank-you.html', location.href).href;
}
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
const closeMenu = () => { menuButton.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); };
menuButton.addEventListener('click', () => {
  const opening = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(opening));
  nav.classList.toggle('is-open', opening);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { closeMenu(); menuButton.focus(); } });
form.addEventListener('submit', event => {
  if (sendButton.disabled) { event.preventDefault(); return; }
  if (!form.reportValidity()) { event.preventDefault(); return; }
  sendButton.disabled = true;
  sendButton.textContent = 'Continue to secure submission…';
  status.textContent = 'Complete the next step to send your request. Your appointment is not yet confirmed.';
});
window.addEventListener('pageshow', () => {
  sendButton.disabled = false;
  sendButton.textContent = 'Send booking request';
  status.textContent = '';
  showPrice();
});
