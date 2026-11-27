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
const dialog = document.createElement('dialog');
dialog.className = 'booking-dialog';
dialog.setAttribute('aria-labelledby', 'submission-title');
dialog.innerHTML = `<div class="booking-spinner" aria-hidden="true"></div><h2 id="submission-title" tabindex="-1">Sending your request</h2><p id="submission-message" role="status" aria-live="polite"></p><div class="booking-dialog-actions"><a class="button" href="https://www.facebook.com/sulokdetailstudio/" target="_blank" rel="noopener noreferrer" hidden>Book through Facebook</a><button type="button" class="button secondary">Close</button></div>`;
document.body.append(dialog);
const heading = dialog.querySelector('h2');
const message = dialog.querySelector('#submission-message');
const fallback = dialog.querySelector('a');
const closeButton = dialog.querySelector('button');
let controller = null;
let inFlight = false;
let uncertain = false;
let completed = false;
function present(title, detail, busy = false) {
  heading.textContent = title;
  message.textContent = detail;
  dialog.classList.toggle('is-sending', busy);
  fallback.hidden = busy;
  closeButton.textContent = busy ? 'Stop waiting' : 'Back to the form';
  if (!dialog.open) dialog.showModal();
  heading.focus();
}
function closeSubmission() {
  if (inFlight) {
    controller.abort();
    return;
  }
  dialog.close();
  sendButton.focus();
}
closeButton.addEventListener('click', closeSubmission);
dialog.addEventListener('cancel', event => { event.preventDefault(); closeSubmission(); });
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (inFlight || !form.reportValidity()) return;
  if (completed) {
    present('Request already submitted', 'The email service accepted this request. Please wait for the studio to confirm your appointment.');
    return;
  }
  if (uncertain) {
    present('Please check with the studio', 'We could not confirm the previous attempt. It may still have reached the studio. Please contact us on Facebook before sending it again.');
    return;
  }
  inFlight = true;
  sendButton.disabled = true;
  form.setAttribute('aria-busy', 'true');
  sendButton.textContent = 'Sending your request…';
  status.textContent = 'Sending your booking request. Your appointment is not confirmed yet.';
  present('Sending your request', 'Please wait while we contact the studio’s email service. Your appointment is not confirmed yet.', true);
  controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => { timedOut = true; controller.abort(); }, 15000);
  const slowTimer = setTimeout(() => { message.textContent = 'The email service is taking longer than usual. We will show an update shortly. Please do not submit again.'; }, 6000);
  try {
    const payload = Object.fromEntries(new FormData(form));
    delete payload._next;
    payload._url = new URL('index.html', location.href).href;
    const endpoint = new URL(form.action);
    if (endpoint.hostname !== 'formsubmit.co') throw new Error('Unsupported email provider');
    endpoint.pathname = '/ajax/' + endpoint.pathname.replace(/^\//, '');
    const response = await fetch(endpoint, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload), signal: controller.signal
    });
    const result = await response.json();
    const accepted = response.ok && (result.success === true || result.success === 'true');
    if (!accepted) {
      const reason = String(result.message || '');
      status.textContent = 'Email submission was not confirmed. Please use Facebook to arrange your appointment.';
      if (/activat|confirm.*email/i.test(reason)) {
        present('Email booking is temporarily unavailable', 'Please book through Facebook while the studio fixes email delivery. Your appointment has not been confirmed. Your details are still in the form.');
      } else {
        present('Your request was not confirmed', 'The email service could not confirm your request. Please book through Facebook. Your details are still in the form.');
      }
      return;
    }
    completed = true;
    status.textContent = 'Request accepted by the email service. The studio must still confirm your appointment.';
    present('Request submitted', 'The email service accepted your request. Please wait for the studio to reply and confirm your time and price. This does not reserve a slot automatically.');
  } catch (error) {
    uncertain = true;
    status.textContent = 'Delivery could not be confirmed. Contact the studio before trying again.';
    present(timedOut ? 'The email service is taking too long' : 'Delivery could not be confirmed', 'Your request may still have reached the studio. Please contact us on Facebook before trying again to avoid a duplicate booking. Your details are still in the form.');
  } finally {
    clearTimeout(timer); clearTimeout(slowTimer);
    inFlight = false; controller = null;
    sendButton.disabled = false;
    form.removeAttribute('aria-busy');
    sendButton.textContent = completed ? 'View request status' : uncertain ? 'Check request status' : 'Send booking request';
  }
});
