/* ============================================
   PARAPHARMACIE HAY SALAMA - JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- 1. HEADER SCROLL EFFECT ----
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 30);
    });
  }

  // ---- 2. HAMBURGER MENU ----
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('open');
    });
    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      });
    });
    // Close on outside click
    document.addEventListener('click', e => {
      if (!header.contains(e.target)) {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('open');
      }
    });
  }

  // ---- 3. ACTIVE NAV LINK ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ---- 4. SCROLL ANIMATIONS (Intersection Observer) ----
  const animElems = document.querySelectorAll('.fade-in-up, .fade-in');
  if (animElems.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // stagger delay based on sibling index
          const siblings = entry.target.parentElement.querySelectorAll('.fade-in-up, .fade-in');
          let idx = 0;
          siblings.forEach((el, index) => { if (el === entry.target) idx = index; });
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, idx * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    animElems.forEach(el => observer.observe(el));
  }

  // ---- 5. SMOOTH SCROLL ----
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- 6. PRODUCTS FILTER (produits.html) ----
  const filterSelects = document.querySelectorAll('.filter-select');
  const filterSearch = document.querySelector('.filter-search');
  const productCards = document.querySelectorAll('.product-card[data-cat][data-brand]');

  function applyFilters() {
    const cat = document.querySelector('[data-filter="cat"]')?.value || 'all';
    const brand = document.querySelector('[data-filter="brand"]')?.value || 'all';
    const priceMax = document.querySelector('[data-filter="price"]')?.value || '9999';
    const search = filterSearch?.value.toLowerCase() || '';

    productCards.forEach(card => {
      const matchCat = cat === 'all' || card.dataset.cat === cat;
      const matchBrand = brand === 'all' || card.dataset.brand === brand;
      const cardPrice = parseFloat(card.dataset.price || 0);
      const matchPrice = cardPrice <= parseFloat(priceMax);
      const cardText = card.textContent.toLowerCase();
      const matchSearch = !search || cardText.includes(search);

      card.style.display = (matchCat && matchBrand && matchPrice && matchSearch) ? '' : 'none';
    });

    // Show no-results msg
    const visible = [...productCards].filter(c => c.style.display !== 'none').length;
    const noResults = document.querySelector('.no-results');
    if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';
  }

  filterSelects.forEach(s => s.addEventListener('change', applyFilters));
  if (filterSearch) filterSearch.addEventListener('input', applyFilters);

  // ---- 7. ALPHABET FILTER (marques.html) ----
  const alphaBtns = document.querySelectorAll('.alpha-btn');
  const brandItems = document.querySelectorAll('.brand-big-card[data-letter]');

  alphaBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      alphaBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const letter = btn.dataset.letter;
      brandItems.forEach(item => {
        item.style.display = (letter === 'all' || item.dataset.letter === letter) ? '' : 'none';
      });
    });
  });

  // ---- 8. CONTACT FORM ----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]')?.value;
      const msg = contactForm.querySelector('[name="message"]')?.value;
      const phone = '+212600000000'; // Replace with real number
      const text = encodeURIComponent(`Bonjour, je m'appelle ${name}. ${msg}`);
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
    });
  }

  // ---- 9. COUNTER ANIMATION ----
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + (el.dataset.suffix || '');
    }, 16);
  }

  const counters = document.querySelectorAll('[data-target]');
  if (counters.length) {
    const cObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          cObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cObs.observe(c));
  }

  // ---- 10. TOOLTIP WHATSAPP FLOAT ----
  const waFloat = document.querySelector('.whatsapp-float');
  // Already handled via CSS hover

});
