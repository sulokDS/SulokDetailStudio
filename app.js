'use strict';
const form=document.querySelector('#booking-form'),send=form.querySelector('button[type=submit]'),status=document.querySelector('#booking-status');
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('is-open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
const prices={maintenance:'Opening discount: from ₱95 (regularly from ₱140). Price varies by motorcycle size.',cvt:'₱350 all-in.',detail:'Opening discount: from ₱370 (regularly from ₱450). Price varies by motorcycle size.',help:'We will help you choose the right service.'};
const showPrice=()=>document.querySelector('#selected-price').textContent=prices[form.elements.service.value];form.elements.service.addEventListener('change',showPrice);showPrice();
document.querySelectorAll('[data-service]').forEach(a=>a.addEventListener('click',()=>{if(pending||busy)return;const v=a.dataset.service;form.elements.service.value=v.includes('Maintenance')?'maintenance':v.includes('CVT')?'cvt':'detail';showPrice();}));
form.elements.date.min=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
let endpoint;
try{endpoint=new URL(window.SULOK_BOOKING_URL);if(endpoint.protocol!=='https:'||endpoint.hostname!=='script.google.com'||!/^\/macros\/s\/[\w-]+\/exec$/.test(endpoint.pathname))endpoint=null;}catch(_){endpoint=null;}
let nonce='',busy=false,pending=null,completed=null,initializing=false;
const modal=document.createElement('dialog');modal.className='booking-dialog';modal.setAttribute('aria-labelledby','submission-title');
modal.innerHTML='<div class="booking-spinner" aria-hidden="true"></div><h2 id="submission-title" tabindex="-1"></h2><p id="submission-message" role="status" aria-live="polite"></p><div class="booking-dialog-actions"><a class="button" href="https://www.facebook.com/sulokdetailstudio/" target="_blank" rel="noopener noreferrer" hidden>Contact the studio</a><button type="button" class="button secondary">Close</button></div>';
document.body.append(modal);const title=modal.querySelector('h2'),message=modal.querySelector('p'),close=modal.querySelector('button'),facebook=modal.querySelector('a');
function show(titleText,text,loading=false){title.textContent=titleText;message.textContent=text;modal.classList.toggle('is-sending',loading);close.disabled=loading;facebook.hidden=loading;if(!modal.open)modal.showModal();title.focus();}
close.addEventListener('click',()=>{if(!busy){modal.close();send.focus();}});modal.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
function lockInputs(locked){form.querySelectorAll('input,select,textarea').forEach(el=>el.disabled=locked);}
async function initialize(){
 if(initializing||!endpoint)return;initializing=true;send.disabled=true;send.textContent='Loading booking service…';
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
 try{
  const u=new URL(endpoint);u.searchParams.set('api','init');u.searchParams.set('t',String(Date.now()));
  const response=await fetch(u,{credentials:'omit',redirect:'follow',signal:controller.signal});
  if(!response.ok)throw Error();const result=await response.json();
  if(!result.ok||result.version!=='inline-v1'||!/^[a-f0-9-]{36}$/i.test(result.nonce||''))throw Error();
  nonce=result.nonce;send.textContent='Send booking request';status.textContent='Email and mobile number are required.';
 }catch(_){nonce='';send.textContent='Retry loading booking service';status.textContent='The booking service could not load. Retry below, or message the studio. No request has been sent.';}
 finally{clearTimeout(timer);initializing=false;send.disabled=false;}
}
send.addEventListener('click',e=>{if(!nonce&&!pending){e.preventDefault();initialize();}});
form.addEventListener('submit',async e=>{
 e.preventDefault();if(busy)return;
 if(completed){show('Your request is saved','Your reference is '+completed.reference+'. Please wait for the studio to confirm your appointment.');return;}
 if(!pending){
  if(!nonce||!form.reportValidity())return;
  const phone=form.elements.phone.value.trim(),digits=phone.replace(/\D/g,'');
  if(!/^\+?[0-9 () .-]+$/.test(phone)||digits.length<7||digits.length>15){form.elements.phone.setCustomValidity('Enter a phone number with 7 to 15 digits.');form.elements.phone.reportValidity();return;}
  pending={...Object.fromEntries(new FormData(form)),requestId:crypto.randomUUID(),nonce,website:''};
 }
 busy=true;lockInputs(true);send.disabled=true;send.textContent='Sending your request…';
 show('Sending your request','Please wait while we record your request and send your booking reference. Your appointment is not confirmed yet.',true);
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000),slow=setTimeout(()=>{message.textContent='Google is taking longer than usual. Please keep this page open and do not start another booking.';},6000);
 try{
  const response=await fetch(endpoint.href,{method:'POST',credentials:'omit',redirect:'follow',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify(pending),signal:controller.signal});
  if(!response.ok)throw Error();const result=await response.json();
  if(result.ok===false){
   // Keep the same request ID on a server error: a write may already have happened.
   status.textContent=String(result.message||'The request was not confirmed. Contact the studio.');
   show('Request not confirmed',status.textContent+' You can check the same request again, or contact us on Facebook.');
   return;
  }
  if(!result.ok||!result.saved||!/^\d{5}$/.test(String(result.reference)))throw Error();
  completed=result;
  let text='Booking reference '+result.reference+'. Your request is saved. Please wait for the studio to confirm availability and price.';
  text+=result.customerEmailSent?' Google accepted your receipt email for delivery; check your inbox and Spam.':' Your receipt email could not be sent; keep this reference and contact the studio.';
  if(!result.studioEmailSent)text+=' The studio notification could not be sent. Please contact us on Facebook with your reference.';
  status.textContent=text;show('Request received — '+result.reference,text);
 }catch(_){
  status.textContent='The result could not be confirmed. The request may still be processing. Check the same request again below; do not reload and create a second booking.';
  show('Still waiting for confirmation',status.textContent);
 }finally{clearTimeout(timer);clearTimeout(slow);busy=false;send.disabled=false;send.textContent=completed?'View booking reference':'Check this request again';}
});
form.elements.phone.addEventListener('input',()=>form.elements.phone.setCustomValidity(''));
if(endpoint)initialize();else{status.textContent='Booking configuration is unavailable. Please message the studio on Facebook.';send.disabled=true;}
