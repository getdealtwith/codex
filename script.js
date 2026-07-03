// ===================== NAV SCROLL STATE =====================
const nav = document.getElementById('nav');
const scrollProgress = document.getElementById('scrollProgress');

function onScroll(){
  nav.classList.toggle('scrolled', window.scrollY > 40);
  const docH = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
  scrollProgress.style.width = pct + '%';
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===================== MOBILE NAV TOGGLE =====================
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.cssText += 'flex-direction:column;position:absolute;top:100%;left:0;right:0;background:rgba(7,12,23,.97);padding:20px 24px;gap:18px;';
  });
}

// ===================== SCROLL REVEAL =====================
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('in-view'), (i % 6) * 70);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// ===================== ANIMATED COUNTERS =====================
const statEls = document.querySelectorAll('.stat-num');
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 1600;
  const start = performance.now();
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = prefix + value + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
statEls.forEach(el => statObserver.observe(el));

// ===================== TESTIMONIAL CAROUSEL =====================
const track = document.getElementById('carTrack');
const cards = track ? Array.from(track.children) : [];
const dotsWrap = document.getElementById('carDots');
let carIndex = 0;
let carTimer;

function renderDots() {
  dotsWrap.innerHTML = '';
  cards.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'car-dot' + (i === carIndex ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
}

function showSlide(i) {
  cards.forEach((c, idx) => c.classList.toggle('active', idx === i));
  Array.from(dotsWrap.children).forEach((d, idx) => d.classList.toggle('active', idx === i));
}

function goToSlide(i) {
  carIndex = (i + cards.length) % cards.length;
  showSlide(carIndex);
  resetAutoplay();
}

function resetAutoplay() {
  clearInterval(carTimer);
  carTimer = setInterval(() => goToSlide(carIndex + 1), 6000);
}

if (cards.length) {
  showSlide(0);
  renderDots();
  resetAutoplay();
  document.getElementById('carNext').addEventListener('click', () => goToSlide(carIndex + 1));
  document.getElementById('carPrev').addEventListener('click', () => goToSlide(carIndex - 1));
}

// ===================== FAQ ACCORDION =====================
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(other => {
      if (other !== item) {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      }
    });
    item.classList.toggle('open', !isOpen);
    a.style.maxHeight = !isOpen ? a.scrollHeight + 'px' : null;
  });
});

// ===================== MULTI-STEP OFFER FORM =====================
const form = document.getElementById('offerForm');
if (form) {
  const panels = Array.from(form.querySelectorAll('.form-panel'));
  const fsLabels = Array.from(form.querySelectorAll('.fs-label'));
  const fpBar = document.getElementById('fpBar');
  const successPanel = document.getElementById('formSuccess');
  let step = 1;

  function updateStep() {
    panels.forEach(p => p.classList.toggle('active', parseInt(p.dataset.panel, 10) === step));
    fsLabels.forEach(l => l.classList.toggle('active', parseInt(l.dataset.step, 10) <= step));
    fpBar.style.width = (step / panels.length) * 100 + '%';
  }

  form.querySelectorAll('.next-step').forEach(btn => {
    btn.addEventListener('click', () => {
      const currentPanel = panels[step - 1];
      const requiredFields = currentPanel.querySelectorAll('[required]');
      let valid = true;
      requiredFields.forEach(f => { if (!f.value.trim()) valid = false; });
      if (!valid) {
        currentPanel.style.animation = 'shake .35s ease';
        setTimeout(() => currentPanel.style.animation = '', 350);
        requiredFields.forEach(f => { if (!f.value.trim()) f.style.borderColor = '#e05252'; });
        return;
      }
      step = Math.min(step + 1, panels.length);
      updateStep();
    });
  });

  form.querySelectorAll('.back-step').forEach(btn => {
    btn.addEventListener('click', () => {
      step = Math.max(step - 1, 1);
      updateStep();
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // NOTE: Wire this up to your CRM/webhook (e.g. Zapier, HubSpot, a serverless endpoint).
    // Example: fetch('/api/leads', { method:'POST', body: new FormData(form) });
    panels.forEach(p => p.classList.remove('active'));
    document.querySelector('.form-steps').style.display = 'none';
    document.querySelector('.form-progress').style.display = 'none';
    successPanel.classList.add('active');
  });

  updateStep();
}

// ===================== SHAKE KEYFRAME (INJECTED) =====================
const styleTag = document.createElement('style');
styleTag.textContent = `@keyframes shake{10%,90%{transform:translateX(-1px)}20%,80%{transform:translateX(2px)}30%,50%,70%{transform:translateX(-4px)}40%,60%{transform:translateX(4px)}}`;
document.head.appendChild(styleTag);
