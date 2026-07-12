/* ═══════════════════════════════════════════════════════════════
   BLINKY LANDING — script.js
   Pure vanilla JS. No dependencies.
   ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ─── Scroll-reveal ───────────────────────────────────────────── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  // Respect reduced motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  els.forEach(el => observer.observe(el));
})();


/* ─── Navbar: hamburger + active link highlight ───────────────── */
(function initNav() {
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('nav-mobile-menu');
  const navbar = document.getElementById('navbar');

  // Mobile toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });

    // Close menu when any link inside is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // Navbar background becomes more opaque on scroll
  if (navbar) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY > 20;
          navbar.style.borderBottomColor = scrolled
            ? 'rgba(255,255,255,0.10)'
            : 'rgba(255,255,255,0.07)';
          ticking = false;
        });
        ticking = true;
      }
    });
  }
})();


/* ─── Smooth scroll for anchor links ─────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navHeight = document.getElementById('navbar')?.offsetHeight || 60;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ─── Command panel tab switcher (hero demo) ──────────────────── */
(function initCmdTabs() {
  const tabButtons = document.querySelectorAll('.cmd-tab');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(t => t.classList.remove('cmd-tab-active'));
      btn.classList.add('cmd-tab-active');
    });
  });
})();


/* ─── Active nav link highlight based on scroll position ─────── */
(function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (!sections.length || !navLinks.length) return;

  const setActive = () => {
    const scrollY = window.scrollY + 80;
    let current = '';
    sections.forEach(section => {
      if (section.offsetTop <= scrollY) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      const isActive = href === `#${current}`;
      link.style.color = isActive ? 'var(--text)' : '';
    });
  };

  window.addEventListener('scroll', setActive, { passive: true });
  setActive();
})();


/* ─── Animated typing hint in hero command input ─────────────── */
(function initCommandHint() {
  const input = document.querySelector('.cmd-input');
  if (!input) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const commands = [
    'Star this repository',
    'Go to apps/desktop folder',
    'Open pull requests',
    'Search for README.md',
  ];
  let idx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let pauseFrames = 0;

  const PAUSE_AFTER_TYPE = 90;  // frames to pause before deleting
  const TYPE_SPEED = 4;         // frames per character while typing
  const DEL_SPEED  = 2;         // frames per character while deleting

  let frameCount = 0;

  function tick() {
    frameCount++;
    const target = commands[idx];

    if (isDeleting) {
      if (frameCount % DEL_SPEED === 0) {
        charIdx = Math.max(0, charIdx - 1);
        input.value = target.slice(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          idx = (idx + 1) % commands.length;
          pauseFrames = 20;
        }
      }
    } else if (pauseFrames > 0) {
      pauseFrames--;
    } else {
      if (frameCount % TYPE_SPEED === 0) {
        charIdx = Math.min(target.length, charIdx + 1);
        input.value = target.slice(0, charIdx);
        if (charIdx === target.length) {
          isDeleting = true;
          pauseFrames = PAUSE_AFTER_TYPE;
        }
      }
    }
    requestAnimationFrame(tick);
  }

  // Start after a short delay so hero animations settle
  setTimeout(() => requestAnimationFrame(tick), 2000);
})();


/* ─── Button hover glow on CTA ───────────────────────────────── */
(function initButtonEffects() {
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      btn.style.setProperty('--mx', `${x}px`);
      btn.style.setProperty('--my', `${y}px`);
    });
  });
})();


/* ─── Subtle parallax for hero section ───────────────────────── */
(function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const heroRight = document.querySelector('.hero-right');
  if (!heroRight) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
          heroRight.style.transform = `translateY(${scrolled * 0.04}px)`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();
