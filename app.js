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
try{url=new URL(window.SULOK_BOOKING_URL);if(url.protocol!=='https:'||url.hostname!=='script.google.com'||!/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname))url=null;}catch(_){url=null;}
if(url){
 const frame=document.createElement('iframe');
 frame.title='SULOK appointment request form';frame.className='google-booking-frame';
 direct.href=url.href;direct.hidden=false;
 const timer=setTimeout(()=>{note.textContent='The form is taking longer to load. Use “Open booking form” below, or contact us on Facebook.';},12000);
 frame.addEventListener('load',()=>{clearTimeout(timer);note.textContent='If the form does not appear, open it directly using the link below.';});
 frame.src=url.href;host.append(frame);
}else{
 note.textContent='Online email booking is being set up. Please message us on Facebook to request your appointment.';
}
