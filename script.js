// ============ Starfield background ============
(function starfield(){
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize(){
    canvas.width = window.innerWidth;
    canvas.height = document.body.scrollHeight;
  }
  function makeStars(){
    const count = Math.floor((canvas.width * canvas.height) / 9000);
    stars = Array.from({length: count}, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.2,
      a: Math.random() * 0.6 + 0.2
    }));
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = '#fff';
    stars.forEach(s => {
      ctx.globalAlpha = s.a;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
  function init(){ resize(); makeStars(); draw(); }
  window.addEventListener('resize', init);
  window.addEventListener('load', init);
  init();
})();

// ============ Scroll reveal ============
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ============ Count-up stats ============
const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      animateCount(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
counters.forEach(c => counterObserver.observe(c));

function animateCount(el){
  const target = parseInt(el.dataset.count, 10);
  const prefix = el.dataset.prefix || '';
  const duration = 1400;
  const start = performance.now();

  function tick(now){
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(eased * target);
    el.textContent = prefix + value.toLocaleString('en-US') + (progress === 1 && !prefix ? '+' : '');
    if(progress < 1){ requestAnimationFrame(tick); }
    else { el.textContent = prefix + target.toLocaleString('en-US') + (prefix ? '+' : '+'); }
  }
  requestAnimationFrame(tick);
}

// ============ FAQ accordion ============
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  q.addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if(!wasOpen){ item.classList.add('open'); }
  });
});

// ============ Testimonial carousel ============
const track = document.getElementById('storiesTrack');
if(track){
  const cardWidth = () => track.querySelector('.story-card').offsetWidth + 22;
  document.querySelector('.carousel-arrow.next')?.addEventListener('click', () => {
    track.scrollBy({ left: cardWidth(), behavior: 'smooth' });
  });
  document.querySelector('.carousel-arrow.prev')?.addEventListener('click', () => {
    track.scrollBy({ left: -cardWidth(), behavior: 'smooth' });
  });
}

// ============ Video modal ============
const modal = document.getElementById('videoModal');
document.querySelectorAll('.play-btn, #watchDemoBtn').forEach(btn => {
  btn.addEventListener('click', () => modal.classList.add('open'));
});
document.getElementById('closeModal')?.addEventListener('click', () => modal.classList.remove('open'));
modal?.addEventListener('click', (e) => { if(e.target === modal) modal.classList.remove('open'); });

// ============ Mobile nav toggle ============
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  mainNav.style.display = expanded ? 'none' : 'flex';
  if(!expanded){
    mainNav.style.cssText += 'position:absolute;top:64px;left:24px;right:24px;flex-direction:column;background:#0f0913;border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:16px 20px;gap:14px;';
  }
});

// ============ Footer signup form ============
document.getElementById('signupForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const original = btn.textContent;
  btn.textContent = 'Signed Up ✓';
  setTimeout(() => { btn.textContent = original; e.target.reset(); }, 2000);
});
