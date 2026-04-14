/* ═══════════════════════════════════════════════════════
   THE FAME PIGEON | ANIMATION SYSTEM
   GSAP & ScrollTrigger Configuration | v1.0
   ═══════════════════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger);

// ── 1. CUSTOM CURSOR ─────────────────────────────────
const cursor = document.getElementById('cursor');
const hasHover = window.matchMedia('(hover: hover)').matches;

if (hasHover && cursor) {
  document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: 'power2.out'
    });
  });

  // Cursor expand on hover
  const interactives = document.querySelectorAll('a, button, .service-card, .work-item');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });
}

// Update cursor CSS dynamically
const cursorStyles = document.createElement('style');
cursorStyles.innerHTML = `
  #cursor {
    position: fixed;
    width: 20px;
    height: 20px;
    background: var(--crimson);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    mix-blend-mode: difference;
    transform: translate(-50%, -50%);
    opacity: 0;
    transition: opacity 0.3s, transform 0.3s;
  }
  body:hover #cursor { opacity: 1; }
  #cursor.active { transform: translate(-50%, -50%) scale(3); }
`;
document.head.appendChild(cursorStyles);

// ── 2. NAVBAR SCROLL ───────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ── 3. HERO REVEAL ──────────────────────────────────
function initHero() {
  const tl = gsap.timeline();

  tl.from('.hero-bg img', {
    scale: 1.2,
    duration: 2.5,
    ease: 'power2.out'
  })
  .from('.hero-tagline', {
    opacity: 0,
    y: 20,
    duration: 1
  }, '-=1.5')
  .from('.hero-title', {
    opacity: 0,
    y: 50,
    duration: 1.2,
    stagger: 0.2
  }, '-=1')
  .from('.hero-sub', {
    opacity: 0,
    y: 20,
    duration: 1
  }, '-=0.8')
  .from('.hero-btns', {
    opacity: 0,
    y: 20,
    duration: 1
  }, '-=0.8');
}

// ── 4. SCROLL TRIGGERS ──────────────────────────────
function initScrollAnimations() {
  // Identity Section Reveal
  gsap.from('.identity-text', {
    scrollTrigger: {
      trigger: '.identity',
      start: 'top 80%',
    },
    opacity: 0,
    x: -50,
    duration: 1.5,
    ease: 'power3.out'
  });

  gsap.from('.identity-visual', {
    scrollTrigger: {
      trigger: '.identity',
      start: 'top 80%',
    },
    opacity: 0,
    x: 50,
    duration: 1.5,
    ease: 'power3.out'
  });

  // Service Cards Stagger
  gsap.from('.service-card', {
    scrollTrigger: {
      trigger: '.services',
      start: 'top 70%',
    },
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2,
    ease: 'power3.out'
  });

  // Work Items Grid
  gsap.from('.work-item', {
    scrollTrigger: {
      trigger: '.work-grid',
      start: 'top 80%',
    },
    opacity: 0,
    scale: 0.9,
    duration: 1,
    stagger: 0.2,
    ease: 'power2.out'
  });

  // Contact Animation
  gsap.from('.contact-big', {
    scrollTrigger: {
      trigger: '.contact',
      start: 'top 70%',
    },
    opacity: 0,
    y: 100,
    duration: 1.5,
    ease: 'expo.out'
  });
}

// ── 5. SMOOTH PARALLAX ──────────────────────────────
function initParallax() {
  gsap.to('.hero-bg img', {
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    },
    y: 200,
    ease: 'none'
  });
}

// Initialize everything on load
window.addEventListener('load', () => {
  document.body.classList.remove('loading');
  initHero();
  initScrollAnimations();
  initParallax();
});
