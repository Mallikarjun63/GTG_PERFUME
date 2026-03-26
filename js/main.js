/* ===================================
   GTG Perfumes - Main JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHamburgerMenu();
  initGallery();
  initSubscriptionToggle();
  initAddToCartLink();
  initAccordion();
  initStatsCounter();
  initLazyLoading();
});

/* ---------- Hamburger Menu ---------- */
function initHamburgerMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  
  // Create overlay
  const overlay = document.createElement('div');
  overlay.classList.add('nav-overlay');
  document.body.appendChild(overlay);

  function toggleMenu() {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
  }

  toggle.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', toggleMenu);

  // Close on link click
  menu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      if (menu.classList.contains('active')) toggleMenu();
    });
  });
}

/* ---------- Product Gallery ---------- */
function initGallery() {
  const mainImage = document.getElementById('mainImage');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  const dotsContainer = document.getElementById('galleryDots');
  const dots = dotsContainer.querySelectorAll('.product__dot');
  const allThumbs = document.querySelectorAll('.product__thumb');

  const images = [
    'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80',
    'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&q=80',
    'https://images.unsplash.com/photo-1592914610354-fd354ea45e48?w=800&q=80',
    'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800&q=80',
    'https://images.unsplash.com/photo-1594035910387-fbd1a485b12e?w=800&q=80',
    'https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&q=80',
    'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&q=80',
    'https://images.unsplash.com/photo-1608528577891-eb055944f2e7?w=800&q=80'
  ];

  let currentIndex = 0;

  function updateGallery(index) {
    currentIndex = index;
    
    // Smooth transition
    mainImage.style.opacity = '0';
    setTimeout(() => {
      mainImage.src = images[index];
      mainImage.style.opacity = '1';
    }, 200);

    // Update dots (only first 4 visible as dots)
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === (index % 4));
    });

    // Update thumbnails
    allThumbs.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === index);
    });
  }

  // Arrow navigation
  prevBtn.addEventListener('click', () => {
    const newIndex = (currentIndex - 1 + images.length) % images.length;
    updateGallery(newIndex);
  });

  nextBtn.addEventListener('click', () => {
    const newIndex = (currentIndex + 1) % images.length;
    updateGallery(newIndex);
  });

  // Dot navigation
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const dotIndex = parseInt(dot.dataset.index);
      updateGallery(dotIndex);
    });
  });

  // Thumbnail navigation
  allThumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const thumbIndex = parseInt(thumb.dataset.index);
      updateGallery(thumbIndex);
    });
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      prevBtn.click();
    } else if (e.key === 'ArrowRight') {
      nextBtn.click();
    }
  });
}

/* ---------- Subscription Toggle ---------- */
function initSubscriptionToggle() {
  const singleRadio = document.querySelector('input[value="single"][name="subscription"]');
  const doubleRadio = document.querySelector('input[value="double"][name="subscription"]');
  const singleBody = document.getElementById('singleSubBody');
  const doubleBody = document.getElementById('doubleSubBody');
  const singleSub = document.getElementById('singleSub');
  const doubleSub = document.getElementById('doubleSub');

  function toggleSubscription() {
    if (singleRadio.checked) {
      singleBody.style.display = 'block';
      doubleBody.style.display = 'none';
      singleSub.classList.remove('subscription-option--collapsed');
      doubleSub.classList.add('subscription-option--collapsed');
    } else {
      singleBody.style.display = 'none';
      doubleBody.style.display = 'block';
      singleSub.classList.add('subscription-option--collapsed');
      doubleSub.classList.remove('subscription-option--collapsed');
    }
    updateCartLink();
  }

  singleRadio.addEventListener('change', toggleSubscription);
  doubleRadio.addEventListener('change', toggleSubscription);

  // Also allow clicking the header to toggle
  const headers = document.querySelectorAll('.subscription-option__header');
  headers.forEach(header => {
    header.addEventListener('click', (e) => {
      if (e.target.closest('.subscription-option__label')) return; // Let radio handle it
      const radio = header.querySelector('.subscription-option__radio');
      radio.checked = true;
      radio.dispatchEvent(new Event('change'));
    });
  });
}

/* ---------- Add to Cart Link Logic ---------- */
function initAddToCartLink() {
  const cartBtn = document.getElementById('addToCartBtn');
  
  // Cart URL mapping: 9 variations (3 fragrances × 3 purchase types)
  const cartLinks = {
    // Single Subscription
    'single-original-every-30': 'https://gtgperfumes.com/cart/single-original-monthly',
    'single-original-every-60': 'https://gtgperfumes.com/cart/single-original-bimonthly',
    'single-original-one-time': 'https://gtgperfumes.com/cart/single-original-onetime',
    'single-lily-every-30': 'https://gtgperfumes.com/cart/single-lily-monthly',
    'single-lily-every-60': 'https://gtgperfumes.com/cart/single-lily-bimonthly',
    'single-lily-one-time': 'https://gtgperfumes.com/cart/single-lily-onetime',
    'single-rose-every-30': 'https://gtgperfumes.com/cart/single-rose-monthly',
    'single-rose-every-60': 'https://gtgperfumes.com/cart/single-rose-bimonthly',
    'single-rose-one-time': 'https://gtgperfumes.com/cart/single-rose-onetime',
    // Double Subscription
    'double-original-every-30': 'https://gtgperfumes.com/cart/double-original-monthly',
    'double-original-every-60': 'https://gtgperfumes.com/cart/double-original-bimonthly',
    'double-original-one-time': 'https://gtgperfumes.com/cart/double-original-onetime',
    'double-lily-every-30': 'https://gtgperfumes.com/cart/double-lily-monthly',
    'double-lily-every-60': 'https://gtgperfumes.com/cart/double-lily-bimonthly',
    'double-lily-one-time': 'https://gtgperfumes.com/cart/double-lily-onetime',
    'double-rose-every-30': 'https://gtgperfumes.com/cart/double-rose-monthly',
    'double-rose-every-60': 'https://gtgperfumes.com/cart/double-rose-bimonthly',
    'double-rose-one-time': 'https://gtgperfumes.com/cart/double-rose-onetime',
  };

  // Listen to all radio changes
  document.querySelectorAll('.subscription-option input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', updateCartLink);
  });

  // Initial update
  updateCartLink();

  function getCartKey() {
    const subscription = document.querySelector('input[name="subscription"]:checked')?.value || 'single';
    let fragrance, purchase;

    if (subscription === 'single') {
      fragrance = document.querySelector('input[name="fragrance-single"]:checked')?.value || 'original';
      purchase = document.querySelector('input[name="purchase-single"]:checked')?.value || 'every-30';
    } else {
      fragrance = document.querySelector('input[name="fragrance-double-1"]:checked')?.value || 'original';
      purchase = document.querySelector('input[name="purchase-double"]:checked')?.value || 'every-30';
    }

    return `${subscription}-${fragrance}-${purchase}`;
  }

  // Make updateCartLink globally accessible
  window.updateCartLink = function() {
    const key = getCartKey();
    const link = cartLinks[key] || '#';
    cartBtn.href = link;
    cartBtn.setAttribute('data-cart-key', key);
  };
}

/* ---------- Accordion ---------- */
function initAccordion() {
  const items = document.querySelectorAll('.accordion-item');

  items.forEach(item => {
    const header = item.querySelector('.accordion-item__header');
    const icon = item.querySelector('.accordion-item__icon');

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all
      items.forEach(i => {
        i.classList.remove('active');
        i.querySelector('.accordion-item__icon').textContent = '+';
      });

      // Open clicked (if it was closed)
      if (!isActive) {
        item.classList.add('active');
        icon.textContent = '−';
      }
    });
  });
}

/* ---------- Stats Counter Animation ---------- */
function initStatsCounter() {
  const statsSection = document.getElementById('stats');
  const statNumbers = document.querySelectorAll('.stats__number');
  const statItems = document.querySelectorAll('.stats__item');
  let animated = false;

  // Add pre-animate class so items start hidden (progressive enhancement)
  statItems.forEach(item => {
    item.classList.add('pre-animate');
  });

  function animateCountUp(element, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      
      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  function handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;

        statItems.forEach((item, index) => {
          setTimeout(() => {
            item.classList.remove('pre-animate');
            item.classList.add('animated');
          }, index * 150);
        });

        statNumbers.forEach(num => {
          const target = parseInt(num.dataset.target);
          setTimeout(() => {
            animateCountUp(num, target);
          }, 300);
        });

        observer.unobserve(statsSection);
      }
    });
  }

  const observer = new IntersectionObserver(handleIntersection, {
    threshold: 0.15,
    rootMargin: '0px 0px 50px 0px'
  });

  observer.observe(statsSection);
}

/* ---------- Lazy Loading ---------- */
function initLazyLoading() {
  // Use native lazy loading with IntersectionObserver fallback
  if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    return;
  }

  // Fallback for older browsers
  const lazyImages = document.querySelectorAll('img[loading="lazy"]');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        imageObserver.unobserve(img);
      }
    });
  }, {
    rootMargin: '100px'
  });

  lazyImages.forEach(img => imageObserver.observe(img));
}

/* ---------- Smooth scroll for anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---------- Header scroll effect ---------- */
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.style.background = 'rgba(255,255,255,0.95)';
    header.style.backdropFilter = 'blur(10px)';
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
  } else {
    header.style.background = 'transparent';
    header.style.backdropFilter = 'none';
    header.style.boxShadow = 'none';
  }
  
  lastScroll = currentScroll;
});
