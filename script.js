function toggleMenu() {
  const nl = document.querySelector('.nav-links');
  if (!nl) return;
  const isOpen = nl.classList.toggle('mobile-open');
  if (window.innerWidth <= 600) {
    if (isOpen) {
      const nav = document.querySelector('nav');
      const top = nav ? Math.round(nav.getBoundingClientRect().height) : 70;
      nl.style.display = 'flex';
      nl.style.flexDirection = 'column';
      nl.style.position = 'fixed';
      nl.style.top = `${top}px`;
      nl.style.left = '0';
      nl.style.right = '0';
      nl.style.background = 'rgba(255,255,255,.98)';
      nl.style.padding = '2rem 5%';
      nl.style.gap = '1.5rem';
      nl.style.borderTop = '1px solid rgba(0,0,0,.12)';
      nl.style.zIndex = '999';
    } else {
      nl.removeAttribute('style');
    }
  }
}

function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: .12 });
  els.forEach((el) => {
    if (!el.classList.contains('visible')) io.observe(el);
  });
}

function markActiveNav() {
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((a) => {
    const href = a.getAttribute('href');
    if (href === current) a.classList.add('active');
  });
}

function initReviewsSlider() {
  const slider = document.querySelector('[data-reviews-slider]');
  const track = document.querySelector('[data-reviews-track]');
  if (!slider || !track) return;

  const cards = Array.from(track.children);
  if (!cards.length) return;

  let index = 0;
  let timer;

  const getVisibleCards = () => {
    if (window.innerWidth <= 700) return 1;
    if (window.innerWidth <= 1000) return 2;
    return 3;
  };

  const update = () => {
    const visible = getVisibleCards();
    const maxIndex = Math.max(0, cards.length - visible);
    if (index > maxIndex) index = 0;
    const step = cards[0].getBoundingClientRect().width + 16;
    track.style.transform = `translateX(${-index * step}px)`;
  };

  const start = () => {
    clearInterval(timer);
    timer = setInterval(() => {
      const visible = getVisibleCards();
      const maxIndex = Math.max(0, cards.length - visible);
      index = index >= maxIndex ? 0 : index + 1;
      update();
    }, 2800);
  };

  slider.addEventListener('mouseenter', () => clearInterval(timer));
  slider.addEventListener('mouseleave', start);
  window.addEventListener('resize', update);

  update();
  start();
}

function initNavbarEffects() {
  const nav = document.querySelector('nav');
  if (!nav) return;

  const updateNavState = () => {
    if (window.scrollY > 14) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  };

  updateNavState();
  window.addEventListener('scroll', updateNavState, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  markActiveNav();
  initReviewsSlider();
  initNavbarEffects();
});
