document.addEventListener('DOMContentLoaded', () => {
  // Preloader
  setTimeout(()=>document.getElementById('preloader')?.classList.add('hide'), 400);
  // AOS
  AOS.init({ once:true, duration:700, easing:'ease-out-cubic' });
  // Back to top
  const btt = document.querySelector('.back-to-top');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY>300){ btt.style.display='block'; } else { btt.style.display='none'; }
  });
  btt?.addEventListener('click', (e)=>{ e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'}); });
  // Year
  const y = document.getElementById('year'); if(y) y.textContent = new Date().getFullYear();
  // Demo donation progress
  const raised = 13250; // demo number
  const goal = 50000;
  const pct = Math.min(100, Math.round(raised/goal*100));
  const bar = document.getElementById('donationProgress');
  const bar2= document.getElementById('donationProgressPage');
  const raisedEl = document.getElementById('donationRaised');
  const raisedEl2= document.getElementById('donationRaisedPage');
  [bar,bar2].forEach(b=>{ if(b){ b.style.width = pct+'%'; b.textContent = pct+'%'; }});
  if(raisedEl) raisedEl.textContent = '£'+raised.toLocaleString();
  if(raisedEl2) raisedEl2.textContent = '£'+raised.toLocaleString();

  // Animated counters
  document.querySelectorAll('[data-counter]').forEach(el=>{
    const target = +el.getAttribute('data-counter');
    let current=0; const step = Math.ceil(target/60);
    const int = setInterval(()=>{ current += step; if(current>=target){current=target; clearInterval(int);} el.textContent = current.toLocaleString(); }, 20);
  });

  // Donate page interactions
  document.querySelectorAll('.donate-amt').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.getElementById('customAmt').value = btn.dataset.amt;
      document.querySelectorAll('.donate-amt').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});

function fakeCheckout(){
  const amt = document.getElementById('customAmt').value || '10';
  alert('Demo only. You selected £'+amt+'. Integrate Stripe/PayPal to accept real donations.');
}

function joinFormSubmit(e){
  e.preventDefault();
  e.target.classList.add('was-validated');
  if(!e.target.checkValidity()) return false;
  alert('Thank you for joining the movement! (Demo)');
  e.target.reset();
  e.target.classList.remove('was-validated');
  return false;
}

function contactSubmit(e){
  e.preventDefault();
  e.target.classList.add('was-validated');
  if(!e.target.checkValidity()) return false;
  alert('Message sent! We will get back to you. (Demo)');
  e.target.reset();
  e.target.classList.remove('was-validated');
  return false;
}

function newsletterSubscribed(){
  alert('Thanks for subscribing! (Demo)');
}
