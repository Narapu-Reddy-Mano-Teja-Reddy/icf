/* ==========================================
   IMBU SHANKAR CHITS — main.js
   ========================================== */

// ── AOS Init ──────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 750, easing: 'ease-out-cubic', once: true, offset: 50 });
  }

  initCounters();
  initAccordion();
  initPlanTabs();
  initBackToTop();
  initStickyHeader();
  markActiveNav();
});

// ── Mobile Drawer ─────────────────────────
function openDrawer() {
  document.getElementById('nav-drawer')?.classList.add('open');
  document.getElementById('nav-overlay')?.classList.add('show');
  document.getElementById('ham-btn')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  document.getElementById('nav-drawer')?.classList.remove('open');
  document.getElementById('nav-overlay')?.classList.remove('show');
  document.getElementById('ham-btn')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ── Active Nav Link ───────────────────────
function markActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .drawer-link').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
}

// ── Counter Animation ─────────────────────
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

// ── Testimonials Slider ───────────────────
let slideIndex = 0;

function getTrack() { return document.getElementById('test-track'); }
function getDots() { return document.querySelectorAll('.slider-dot'); }
function getCards() { return document.querySelectorAll('.testimonial-card'); }

function updateSlider() {
  const track = getTrack();
  const cards = getCards();
  if (!track || !cards.length) return;

  const isMobile = window.innerWidth <= 680;
  const visibleCount = isMobile ? 1 : 3;
  const maxIndex = Math.max(0, cards.length - visibleCount);
  slideIndex = Math.max(0, Math.min(slideIndex, maxIndex));

  const cardWidth = cards[0].getBoundingClientRect().width + 24; // gap = 1.5rem ≈ 24px
  track.style.transform = `translateX(-${slideIndex * cardWidth}px)`;

  getDots().forEach((d, i) => d.classList.toggle('active', i === slideIndex));
}

function nextSlide() { slideIndex++; updateSlider(); }
function prevSlide() { slideIndex--; updateSlider(); }
function goToSlide(i) { slideIndex = i; updateSlider(); }

// Auto-advance
setInterval(nextSlide, 5000);
window.addEventListener('resize', updateSlider);

// ── Plan Tabs ─────────────────────────────
function initPlanTabs() {
  const tabBtns = document.querySelectorAll('.plan-tab-btn');
  const planCards = document.querySelectorAll('.plan-card[data-term]');
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const term = btn.dataset.term;
      planCards.forEach(card => {
        if (term === 'all' || card.dataset.term === term) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ── Accordion ─────────────────────────────
function initAccordion() {
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.accordion-item.open').forEach(i => i.classList.remove('open'));
      // Open clicked if it was closed
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ── Back to Top ───────────────────────────
function initBackToTop() {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) btn.classList.add('show');
    else btn.classList.remove('show');
  });
}

// ── Sticky Header Shadow ──────────────────
function initStickyHeader() {
  const hdr = document.getElementById('header');
  if (!hdr) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) hdr.classList.add('scrolled');
    else hdr.classList.remove('scrolled');
  });
}
