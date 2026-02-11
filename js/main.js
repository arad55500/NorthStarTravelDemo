/* ============================================
   NORTHSTAR TRAVEL CO. — Main JavaScript
   Premium Edition
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ──────────────────────────────────────
  // 1. DARK MODE TOGGLE
  // ──────────────────────────────────────
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('ns-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('ns-theme', next);
    });
  }

  // ──────────────────────────────────────
  // 2. STICKY NAV + SCROLL EFFECTS
  // ──────────────────────────────────────
  const nav = document.querySelector('.nav');
  const backToTop = document.querySelector('.back-to-top');

  function handleScroll() {
    const scrolled = window.scrollY > 50;
    if (nav) nav.classList.toggle('scrolled', scrolled);
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 600);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ──────────────────────────────────────
  // 3. MOBILE HAMBURGER MENU
  // ──────────────────────────────────────
  const hamburger = document.querySelector('.nav__hamburger');
  const navLinks = document.querySelector('.nav__links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ──────────────────────────────────────
  // 4. HERO PARALLAX EFFECT
  // ──────────────────────────────────────
  const heroBg = document.querySelector('.hero__bg');

  if (heroBg) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrolled = window.scrollY;
          if (scrolled < window.innerHeight * 1.5) {
            heroBg.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 + scrolled * 0.0002})`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ──────────────────────────────────────
  // 5. SCROLL REVEAL (IntersectionObserver)
  // ──────────────────────────────────────
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger');

  if (revealElements.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ──────────────────────────────────────
  // 6. STAT COUNTER ANIMATION
  // ──────────────────────────────────────
  const statNumbers = document.querySelectorAll('.stat__number');

  if (statNumbers.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));
  }

  function animateCounter(el) {
    const text = el.textContent.trim();
    const suffix = text.replace(/[\d,.]/g, '');
    const numStr = text.replace(/[^\d.]/g, '');
    const target = parseFloat(numStr);
    if (isNaN(target)) return;

    const duration = 2000;
    const start = performance.now();
    const hasDecimal = numStr.includes('.');

    el.style.opacity = '1';

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      if (hasDecimal) {
        el.textContent = current.toFixed(1) + suffix;
      } else if (target >= 1000) {
        el.textContent = Math.floor(current).toLocaleString() + suffix;
      } else {
        el.textContent = Math.floor(current) + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = text;
      }
    }

    requestAnimationFrame(update);
  }

  // ──────────────────────────────────────
  // 7. TESTIMONIAL SLIDER
  // ──────────────────────────────────────
  const slider = document.querySelector('.testimonials__track');
  const dots = document.querySelectorAll('.testimonials__dot');
  const prevBtn = document.querySelector('.testimonials__nav--prev');
  const nextBtn = document.querySelector('.testimonials__nav--next');

  if (slider && dots.length > 0) {
    let currentSlide = 0;
    const totalSlides = dots.length;
    let autoplayTimer;

    function goToSlide(index) {
      currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;
      slider.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    function startAutoplay() {
      autoplayTimer = setInterval(nextSlide, 5500);
    }

    function stopAutoplay() {
      clearInterval(autoplayTimer);
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        stopAutoplay();
        goToSlide(i);
        startAutoplay();
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoplay(); prevSlide(); startAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoplay(); nextSlide(); startAutoplay(); });

    // Touch/swipe
    let touchStartX = 0;
    slider.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; stopAutoplay(); }, { passive: true });
    slider.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
      startAutoplay();
    }, { passive: true });

    startAutoplay();
  }

  // ──────────────────────────────────────
  // 8. TRIP FILTERING (trips.html)
  // ──────────────────────────────────────
  const filterForm = document.querySelector('.filter-bar');
  const tripCards = document.querySelectorAll('.trip-card');
  const noResults = document.querySelector('.no-results');

  if (filterForm && tripCards.length > 0) {
    const regionSelect = document.getElementById('filter-region');
    const budgetSelect = document.getElementById('filter-budget');
    const durationSelect = document.getElementById('filter-duration');
    const resetBtn = document.getElementById('filter-reset');

    function filterTrips() {
      const region = regionSelect ? regionSelect.value : 'all';
      const budget = budgetSelect ? budgetSelect.value : 'all';
      const duration = durationSelect ? durationSelect.value : 'all';

      let visibleCount = 0;
      let delay = 0;

      tripCards.forEach(card => {
        const cardRegion = card.dataset.region;
        const cardBudget = parseInt(card.dataset.budget);
        const cardDuration = parseInt(card.dataset.duration);

        let show = true;

        if (region !== 'all' && cardRegion !== region) show = false;

        if (budget !== 'all') {
          const [min, max] = budget.split('-').map(Number);
          if (max) {
            if (cardBudget < min || cardBudget > max) show = false;
          } else {
            if (cardBudget < min) show = false;
          }
        }

        if (duration !== 'all') {
          const [min, max] = duration.split('-').map(Number);
          if (max) {
            if (cardDuration < min || cardDuration > max) show = false;
          } else {
            if (cardDuration < min) show = false;
          }
        }

        if (show) {
          card.style.display = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          setTimeout(() => {
            card.style.transition = 'opacity .4s ease, transform .4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, delay);
          delay += 60;
          visibleCount++;
        } else {
          card.style.display = 'none';
        }
      });

      if (noResults) {
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    }

    if (regionSelect) regionSelect.addEventListener('change', filterTrips);
    if (budgetSelect) budgetSelect.addEventListener('change', filterTrips);
    if (durationSelect) durationSelect.addEventListener('change', filterTrips);

    if (resetBtn) {
      resetBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (regionSelect) regionSelect.value = 'all';
        if (budgetSelect) budgetSelect.value = 'all';
        if (durationSelect) durationSelect.value = 'all';
        filterTrips();
      });
    }
  }

  // ──────────────────────────────────────
  // 9. DESTINATIONS INTERACTIVE CARDS
  // ──────────────────────────────────────
  const destCards = document.querySelectorAll('.dest-card');
  const destDetail = document.querySelector('.dest-detail');
  const destDetailClose = document.querySelector('.dest-detail__close');

  if (destCards.length > 0 && destDetail) {
    const destTitle = destDetail.querySelector('.dest-detail__title');
    const destDesc = destDetail.querySelector('.dest-detail__desc');
    const destHighlights = destDetail.querySelector('.dest-detail__highlights');

    const destinationData = {
      europe: {
        title: 'Europe',
        desc: 'From the romantic streets of Paris to the rugged fjords of Norway, Europe offers an unmatched tapestry of culture, history, and natural beauty. Explore ancient ruins, savor world-class cuisine, and wander through charming villages.',
        highlights: ['48 curated itineraries', 'Cultural immersion tours', 'Wine & gastronomy trails', 'Alpine adventures']
      },
      asia: {
        title: 'Asia',
        desc: 'Experience the duality of ancient traditions and futuristic innovation. From the temples of Kyoto to the beaches of Thailand, Asia captivates with its diversity, spirituality, and bold flavors.',
        highlights: ['36 curated itineraries', 'Temple & heritage walks', 'Street food safaris', 'Island hopping routes']
      },
      africa: {
        title: 'Africa',
        desc: 'Witness the raw, untamed beauty of the African continent. Embark on unforgettable safaris, climb legendary peaks, and connect with vibrant local cultures and traditions.',
        highlights: ['24 curated itineraries', 'Big Five safaris', 'Desert expeditions', 'Cultural encounters']
      },
      americas: {
        title: 'The Americas',
        desc: 'From the towering peaks of Patagonia to the tropical rainforests of Costa Rica and the vibrant cities of North America — the Americas deliver endless adventure at every scale.',
        highlights: ['42 curated itineraries', 'National park tours', 'Rainforest treks', 'City & culture combos']
      },
      oceania: {
        title: 'Oceania',
        desc: 'Dive into crystal-clear waters, trek through ancient rainforests, and discover the indigenous cultures of Australia, New Zealand, and the Pacific Islands.',
        highlights: ['18 curated itineraries', 'Great Barrier Reef dives', 'Outback expeditions', 'Maori cultural tours']
      },
      arctic: {
        title: 'Arctic & Antarctic',
        desc: 'Journey to the ends of the earth. Witness the Northern Lights, explore glacial landscapes, and encounter extraordinary wildlife in the planet\'s most pristine wilderness.',
        highlights: ['8 curated itineraries', 'Northern Lights chases', 'Glacier expeditions', 'Wildlife encounters']
      }
    };

    function openDestination(card) {
      const region = card.dataset.region;
      const data = destinationData[region];
      if (!data) return;

      if (destTitle) destTitle.textContent = data.title;
      if (destDesc) destDesc.textContent = data.desc;

      if (destHighlights) {
        destHighlights.innerHTML = data.highlights.map(h => `
          <div class="dest-detail__highlight">
            <span style="color:var(--clr-accent);">✦</span>
            <span>${h}</span>
          </div>
        `).join('');
      }

      destDetail.classList.add('active');
      destDetail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      destCards.forEach(c => c.style.outline = '');
      card.style.outline = '3px solid var(--clr-accent)';
      card.style.outlineOffset = '3px';
    }

    destCards.forEach(card => {
      card.addEventListener('click', () => openDestination(card));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openDestination(card);
        }
      });
    });

    if (destDetailClose) {
      destDetailClose.addEventListener('click', () => {
        destDetail.classList.remove('active');
        destCards.forEach(c => { c.style.outline = ''; c.style.outlineOffset = ''; });
      });
    }
  }

  // ──────────────────────────────────────
  // 10. FAQ ACCORDION
  // ──────────────────────────────────────
  const accordionItems = document.querySelectorAll('.accordion__item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion__header');
    const body = item.querySelector('.accordion__body');

    if (header && body) {
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        accordionItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('open');
            const otherHeader = other.querySelector('.accordion__header');
            if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
            const otherBody = other.querySelector('.accordion__body');
            if (otherBody) otherBody.style.maxHeight = '0';
          }
        });

        item.classList.toggle('open', !isOpen);
        header.setAttribute('aria-expanded', !isOpen);
        body.style.maxHeight = isOpen ? '0' : body.scrollHeight + 'px';
      });
    }
  });

  // ──────────────────────────────────────
  // 11. CONTACT FORM VALIDATION
  // ──────────────────────────────────────
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      contactForm.querySelectorAll('.form-error').forEach(el => el.classList.remove('visible'));
      contactForm.querySelectorAll('.form-input, .form-textarea').forEach(el => el.classList.remove('error'));

      const name = contactForm.querySelector('#contact-name');
      if (name && name.value.trim().length < 2) {
        showFieldError(name, 'Please enter your full name');
        isValid = false;
      }

      const email = contactForm.querySelector('#contact-email');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email && !emailRegex.test(email.value.trim())) {
        showFieldError(email, 'Please enter a valid email address');
        isValid = false;
      }

      const subject = contactForm.querySelector('#contact-subject');
      if (subject && subject.value.trim().length < 3) {
        showFieldError(subject, 'Please enter a subject');
        isValid = false;
      }

      const message = contactForm.querySelector('#contact-message');
      if (message && message.value.trim().length < 10) {
        showFieldError(message, 'Message must be at least 10 characters');
        isValid = false;
      }

      if (isValid) {
        showToast('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
        contactForm.reset();
      }
    });
  }

  function showFieldError(field, message) {
    field.classList.add('error');
    const errorEl = field.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  }

  // ──────────────────────────────────────
  // 12. TOAST NOTIFICATION
  // ──────────────────────────────────────
  function showToast(message, type = 'success') {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    if (type !== 'success') toast.style.borderLeftColor = 'var(--clr-primary-light)';
    toast.innerHTML = `
      <span class="toast__icon">${type === 'success' ? '✓' : 'ℹ'}</span>
      <span>${message}</span>
      <button class="toast__close" aria-label="Close notification">&times;</button>
    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.classList.add('show');
      });
    });

    toast.querySelector('.toast__close').addEventListener('click', () => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 5000);
  }

  // ──────────────────────────────────────
  // 13. NEWSLETTER FORM
  // ──────────────────────────────────────
  const newsletterForm = document.querySelector('.newsletter__form');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('.newsletter__input');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (input && emailRegex.test(input.value.trim())) {
        showToast('Welcome aboard! Check your inbox for travel inspiration.', 'success');
        input.value = '';
      } else {
        showToast('Please enter a valid email address.', 'error');
      }
    });
  }

  // ──────────────────────────────────────
  // 14. HERO PARTICLES (Enhanced)
  // ──────────────────────────────────────
  const particlesContainer = document.querySelector('.hero__particles');

  if (particlesContainer) {
    const count = window.innerWidth < 768 ? 12 : 25;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'hero__particle';
      const size = Math.random() * 4 + 1.5;
      particle.style.cssText = `
        left: ${Math.random() * 100}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${Math.random() * 10 + 8}s;
        animation-delay: ${Math.random() * 10}s;
        opacity: ${Math.random() * 0.4 + 0.1};
      `;
      particlesContainer.appendChild(particle);
    }
  }

  // ──────────────────────────────────────
  // 15. SMOOTH ANCHOR SCROLL
  // ──────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ──────────────────────────────────────
  // 16. ACTIVE NAV STATE
  // ──────────────────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ──────────────────────────────────────
  // 17. CARD IMAGE ZOOM SETUP
  // ──────────────────────────────────────
  // Copy the background-image from parent to the ::before pseudo
  document.querySelectorAll('.card__img-placeholder[style*="background-image"]').forEach(el => {
    const bgImage = el.style.backgroundImage;
    if (bgImage) {
      el.style.setProperty('--card-bg', bgImage);
    }
  });

});
