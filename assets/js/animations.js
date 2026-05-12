/**
 * animations.js — Sorria Goiás Inhumas
 * Intersection Observer + scroll behaviors + number counters
 * Sem dependências externas. Mobile-first. Respeita prefers-reduced-motion.
 */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ============ HERO ENTRANCE STAGGERED ============
  // .hero-anim já tem transition-delay inline; só ativamos .in no load.
  function activateHero() {
    const heroEls = document.querySelectorAll('.hero-anim');
    heroEls.forEach((el) => el.classList.add('in'));
  }

  // ============ FADE-UP ON SCROLL ============
  function setupRevealObserver() {
    if (prefersReducedMotion) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  }

  // ============ NUMBER COUNTER ============
  function animateCounter(el, target, duration = 1500) {
    if (prefersReducedMotion) {
      el.textContent = target;
      return;
    }
    const start = performance.now();
    function frame(now) {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased);
      if (t < 1) requestAnimationFrame(frame);
      else el.textContent = target;
    }
    requestAnimationFrame(frame);
  }

  function setupCounters() {
    const counters = document.querySelectorAll('.counter');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target') || '0', 10);
            animateCounter(el, target);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => io.observe(el));
  }

  // ============ STICKY CTA MOBILE ============
  function setupStickyMobileCTA() {
    const sticky = document.getElementById('sticky-cta-mobile');
    if (!sticky) return;

    const threshold = 400;
    let ticking = false;

    function update() {
      if (window.scrollY > threshold) {
        sticky.classList.add('show');
      } else {
        sticky.classList.remove('show');
      }
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    update();
  }

  // ============ INIT ============
  function init() {
    // Hero entra logo (não esperar IO — está acima da dobra)
    requestAnimationFrame(() => requestAnimationFrame(activateHero));
    setupRevealObserver();
    setupCounters();
    setupStickyMobileCTA();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
