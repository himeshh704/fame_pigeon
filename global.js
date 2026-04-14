/* ═══════════════════════════════════════════════════════
   THE FAME PIGEON | GLOBAL INTERACTIVITY (v3)
   GSAP Transitions & Custom Interactions
   ═══════════════════════════════════════════════════════ */

// ── 1. CUSTOM CURSOR ─────────────────────────────────
function initCursor() {
    const cursorMain = document.getElementById('cursor-main');
    const cursorOutline = document.getElementById('cursor-outline');
    
    if (!cursorMain || window.matchMedia('(hover: none)').matches) return;

    window.addEventListener('mousemove', (e) => {
        gsap.to(cursorMain, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1,
            ease: "power2.out"
        });
        gsap.to(cursorOutline, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.4,
            ease: "power2.out"
        });
    });

    const hoverItems = document.querySelectorAll('a, button, .interactive-item');
    hoverItems.forEach(item => {
        item.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        item.addEventListener('mouseleave', () => {
            document.body.classList.remove('cursor-hover');
            gsap.to(item, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
        });

        // Magnetic Effect
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            gsap.to(item, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.4,
                ease: "power2.out"
            });
        });
    });
}

// ── 2. PAGE TRANSITIONS ──────────────────────────────
function initPageTransitions() {
    const links = document.querySelectorAll('a[href$=".html"]');
    const overlay = document.querySelector('.transition-overlay');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.href;

            gsap.to(overlay, {
                y: "0%",
                duration: 0.8,
                ease: "power4.inOut",
                onComplete: () => {
                    window.location.href = target;
                }
            });
        });
    });

    // On entry
    gsap.to(overlay, {
        y: "-100%",
        duration: 0.8,
        ease: "power4.inOut"
    });
}

// ── 3. TEXT REVEAL EFFECTS ───────────────────────────
function initTextReveals() {
    const reveals = document.querySelectorAll('.text-reveal');
    reveals.forEach(el => {
        gsap.from(el, {
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
            },
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
        });
    });
}

// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links-global');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Simple toggle animation for hamburger
    const spans = navToggle.querySelectorAll('span');
    spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(5px, 6px)' : 'none';
    spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(5px, -6px)' : 'none';
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });
}

// Initialize on Load
window.addEventListener('DOMContentLoaded', () => {
    initCursor();
    initPageTransitions();
    initTextReveals();
});
