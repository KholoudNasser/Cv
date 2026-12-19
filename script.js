// Lightweight vanilla JS for Bandr Alhwail's Mechanical Engineer Portfolio

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic copyright year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile navigation menu toggle
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Gentle section reveal animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Active navigation link highlight while scrolling
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.primary-nav .nav-link');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // 5. Copy email button with friendly feedback
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const motionToggle = document.querySelector('#motionToggle');
  const pref = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync = (paused) => {
    document.documentElement.classList.toggle('motion-paused', paused);
    motionToggle.setAttribute('aria-pressed', String(paused));
    motionToggle.setAttribute('title', paused ? 'Resume animations' : 'Pause animations');
    motionToggle.innerHTML = paused ? '▶ <span class="motion-label">Resume animations</span>' : 'Ⅱ <span class="motion-label">Pause animations</span>';
  };
  if (motionToggle) {
    sync(pref.matches);
    motionToggle.addEventListener('click', () => sync(!document.documentElement.classList.contains('motion-paused')));
    pref.addEventListener('change', e => sync(e.matches));
  }
  if ('IntersectionObserver' in window) document.documentElement.classList.add('js');
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      document.querySelector('#primaryNav')?.classList.remove('open');
      document.querySelector('#navToggle')?.setAttribute('aria-expanded','false');
    }
  });
});
