const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('#main-nav');
const closeMenu=()=>{menuButton.setAttribute('aria-expanded','false');nav.classList.remove('is-open');};
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){closeMenu();menuButton.focus();}});

const host=document.querySelector('#google-booking');
const note=document.querySelector('#booking-load-status');
const direct=document.querySelector('#open-booking');
let url;
try {
  url=new URL(window.SULOK_BOOKING_URL);
  if(url.protocol!=='https:'||url.hostname!=='script.google.com'||!/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname))url=null;
} catch (_) {url=null;}
if(url){
  host.replaceChildren();
  const panel=document.createElement('div');
  panel.style.cssText='padding:26px;border:1px solid #35402b;border-radius:6px;background:#151815;margin-bottom:22px';
  const title=document.createElement('h3');
  title.textContent='Your next visit starts here.';
  title.style.cssText='font-size:26px;line-height:1.2;margin:0 0 16px;color:#f7f8f3';
  const detail=document.createElement('p');
  detail.textContent='Choose your service and preferred date in our booking form. You and the studio will receive the same five-digit reference when the request is processed successfully.';
  detail.style.cssText='color:#c5cdbd;font-size:16px;line-height:1.6;margin:0 0 16px';
  const reminder=document.createElement('p');
  reminder.textContent='Please wait for the studio to confirm your time and final price before visiting.';
  reminder.style.cssText='color:#aeb7a5;font-size:14px;line-height:1.5;margin:0';
  panel.append(title,detail,reminder);host.append(panel);
  note.textContent='The booking form opens in a new tab.';
  direct.href=url.href;direct.hidden=false;direct.className='button';
  direct.textContent='Book your appointment now!';
  direct.setAttribute('aria-label','Book your appointment now — opens in a new tab');
  direct.target='_blank';direct.rel='noopener noreferrer';
}else{
  note.textContent='Online booking is being set up. Please message us on Facebook to request your appointment.';
}
