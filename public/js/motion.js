/* MOVA Motion Engine — Lenis Smooth Scroll + GSAP 3 + ScrollTrigger */

export function initMotionEngine() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    document.querySelectorAll('.gs-reveal').forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return { lenis: null };
  }

  let lenis = null;

  /* 1. Lenis Smooth Scroll */
  if (typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5
    });

    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  /* 2. GSAP Hero Entrance & ScrollTrigger Choreography */
  if (window.gsap) {
    const gsap = window.gsap;
    if (window.ScrollTrigger) {
      gsap.registerPlugin(window.ScrollTrigger);
    }

    // Masked entrance on Hero
    gsap.from('.hero-anim', {
      y: 36,
      opacity: 0,
      duration: 0.95,
      stagger: 0.09,
      ease: 'power4.out',
      clearProps: 'transform,opacity'
    });

    // Subtle parallax on active hero background image
    if (window.ScrollTrigger) {
      gsap.to('.hero-stage-media img', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-cinema',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      // Scroll-triggered section reveals
      gsap.utils.toArray('.gs-reveal').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              once: true
            }
          }
        );
      });
    }

    // Magnetic hover on primary hero CTAs (desktop pointer only)
    if (window.matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('.magnetic').forEach((el) => {
        el.addEventListener('mousemove', (e) => {
          const rect = el.getBoundingClientRect();
          const relX = (e.clientX - rect.left - rect.width / 2) * 0.16;
          const relY = (e.clientY - rect.top - rect.height / 2) * 0.16;
          gsap.to(el, { x: relX, y: relY, duration: 0.3, ease: 'power2.out' });
        });
        el.addEventListener('mouseleave', () => {
          gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
        });
      });
    }
  }

  return { lenis };
}

export function animateCartPulse() {
  const badge = document.querySelector('#cartCount');
  if (!badge) return;
  if (window.gsap) {
    window.gsap.fromTo(
      badge,
      { scale: 1.55 },
      { scale: 1, duration: 0.45, ease: 'back.out(2.2)' }
    );
  }
}
