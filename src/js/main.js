/* ============================================================================
   STUDIO AURA — MAIN JAVASCRIPT
   Interactivity, Animations & Form Handling
   ============================================================================ */

/* Utility: Intersection Observer for Lazy Loading & Scroll Animations */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '50px',
};

const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target;
      if (img.dataset.src) {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      }
      imageObserver.unobserve(img);
    }
  });
}, observerOptions);

/* ============================================================================
   1. INITIALIZATION ON DOM READY
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initializeNavigation();
  initializeScrollAnimations();
  initializeForm();
  initializeLazyImages();
  initializeParallax();
  initializePortfolioHover();
});

/* ============================================================================
   2. NAVIGATION: Active Links & Scroll Spy
   ============================================================================ */

function initializeNavigation() {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = document.querySelectorAll('[id]');

  window.addEventListener('scroll', () => {
    updateActiveNavLink(navLinks, sections);
  });

  // Smooth scroll on nav link click
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

function updateActiveNavLink(links, sections) {
  let currentSectionId = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.scrollY >= sectionTop - 100) {
      currentSectionId = section.getAttribute('id');
    }
  });

  links.forEach((link) => {
    const href = link.getAttribute('href').substring(1);
    link.classList.remove('active');

    if (href === currentSectionId) {
      link.classList.add('active');
    }
  });
}

/* ============================================================================
   3. SCROLL ANIMATIONS: Fade-in on scroll
   ============================================================================ */

function initializeScrollAnimations() {
  const elementsToAnimate = document.querySelectorAll(
    '.stage-card, .testimonial-card, .portfolio-item'
  );

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
        scrollObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });

  elementsToAnimate.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.animationDelay = `${index * 0.1}s`;
    scrollObserver.observe(el);
  });
}

/* ============================================================================
   4. LAZY LOADING FOR IMAGES
   ============================================================================ */

function initializeLazyImages() {
  const images = document.querySelectorAll('img[data-src]');
  images.forEach((img) => {
    imageObserver.observe(img);
  });
}

/* ============================================================================
   5. PARALLAX EFFECT ON HERO VIDEO
   ============================================================================ */

function initializeParallax() {
  const hero = document.querySelector('.hero');
  const heroVideo = document.querySelector('.hero-video');

  if (!hero || !heroVideo) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = hero.offsetHeight;

    if (scrollY < heroHeight) {
      const parallaxOffset = scrollY * 0.5;
      heroVideo.style.transform = `translateY(${parallaxOffset}px)`;
    }
  });
}

/* ============================================================================
   6. PORTFOLIO HOVER INTERACTIONS
   ============================================================================ */

function initializePortfolioHover() {
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  portfolioItems.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      // Optional: Add subtle scale effect
      item.style.transform = 'scale(1.02)';
      item.style.zIndex = '10';
    });

    item.addEventListener('mouseleave', () => {
      item.style.transform = 'scale(1)';
      item.style.zIndex = 'auto';
    });
  });
}

/* ============================================================================
   7. FORM SUBMISSION HANDLING
   ============================================================================ */

function initializeForm() {
  const form = document.getElementById('contactForm');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    // Let Netlify handle the form submission
    // But we can add custom validation or analytics here

    const button = form.querySelector('.form-button');
    const originalText = button.textContent;

    button.textContent = 'Enviando...';
    button.disabled = true;

    // Reset after a moment for demo purposes
    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, 3000);
  });

  // Add input focus effects
  const inputs = form.querySelectorAll('.form-input, .form-textarea');

  inputs.forEach((input) => {
    input.addEventListener('focus', () => {
      input.style.backgroundColor = 'rgba(242, 202, 80, 0.05)';
    });

    input.addEventListener('blur', () => {
      input.style.backgroundColor = 'transparent';
    });
  });
}

/* ============================================================================
   8. VIDEO AUTOPLAY OPTIMIZATION
   ============================================================================ */

function optimizeVideos() {
  const videos = document.querySelectorAll('video');

  videos.forEach((video) => {
    // Ensure videos can autoplay on mobile
    video.muted = true;
    video.playsInline = true;

    // Optional: Pause video when not in viewport
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {
              // Autoplay failed, likely due to browser policy
            });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    videoObserver.observe(video);
  });
}

optimizeVideos();

/* ============================================================================
   9. NAVIGATION SCROLL EFFECT
   ============================================================================ */

function initializeNavScrollEffect() {
  const nav = document.querySelector('.navigation');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.style.backgroundColor = 'rgba(19, 19, 19, 0.98)';
    } else {
      nav.style.backgroundColor = 'rgba(19, 19, 19, 0.95)';
    }
  });
}

initializeNavScrollEffect();

/* ============================================================================
   10. SMOOTH SCROLL FOR ALL ANCHOR LINKS
   ============================================================================ */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    if (href === '#') return;

    e.preventDefault();
    const target = document.querySelector(href);

    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  });
});

/* ============================================================================
   11. INTERSECTION OBSERVER FOR STAGGERED ANIMATIONS
   ============================================================================ */

function createStaggerAnimation() {
  const staggerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const children = entry.target.querySelectorAll(
            '.stage-card, .testimonial-card'
          );

          children.forEach((child, index) => {
            child.style.animation = `fadeInUp 0.6s ease ${index * 0.1}s forwards`;
            child.style.opacity = '0';
          });

          staggerObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  const staggerContainers = document.querySelectorAll(
    '.stages-grid, .testimonials-grid'
  );

  staggerContainers.forEach((container) => {
    staggerObserver.observe(container);
  });
}

createStaggerAnimation();

/* ============================================================================
   12. HANDLE MEDIA QUERIES FOR RESPONSIVE BEHAVIOR
   ============================================================================ */

function handleResponsive() {
  const isMobile = window.innerWidth <= 768;
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (isMobile) {
    portfolioItems.forEach((item) => {
      item.addEventListener('click', () => {
        const overlay = item.querySelector('.portfolio-overlay');
        if (overlay) {
          overlay.style.opacity = overlay.style.opacity === '1' ? '0' : '1';
        }
      });
    });
  }
}

window.addEventListener('resize', handleResponsive);
handleResponsive();

/* ============================================================================
   13. PERFORMANCE: Debounce scroll events
   ============================================================================ */

function debounce(func, wait) {
  let timeout;

  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };

    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

const debouncedScroll = debounce(() => {
  updateActiveNavLink(
    document.querySelectorAll('.nav-link[href^="#"]'),
    document.querySelectorAll('[id]')
  );
}, 100);

window.addEventListener('scroll', debouncedScroll);

/* ============================================================================
   14. ENHANCED FORM VALIDATION
   ============================================================================ */

function enhanceFormValidation() {
  const form = document.getElementById('contactForm');

  if (!form) return;

  const emailInput = form.querySelector('#email');

  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      const email = emailInput.value.trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!isValid && email) {
        emailInput.style.borderBottomColor = 'var(--color-error)';
        emailInput.style.backgroundColor = 'rgba(255, 180, 171, 0.05)';
      } else {
        emailInput.style.borderBottomColor = 'var(--color-outline)';
        emailInput.style.backgroundColor = 'transparent';
      }
    });
  }
}

enhanceFormValidation();

/* ============================================================================
   15. ADD ACTIVE STATE TO NAV LINKS ON CLICK
   ============================================================================ */

document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach((l) => l.classList.remove('active'));
    link.classList.add('active');
  });
});

/* ============================================================================
   16. MOBILE MENU TOGGLE (Optional - if you add a hamburger menu)
   ============================================================================ */

function initializeMobileMenu() {
  // This is a placeholder for mobile menu functionality
  // You can add a hamburger menu button and toggle nav-links display
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      hamburger.classList.toggle('active');
    });
  }
}

initializeMobileMenu();

/* ============================================================================
   17. ANALYTICS & TRACKING (Optional)
   ============================================================================ */

// Example: Track when users scroll to different sections
function trackSectionViews() {
  const sections = document.querySelectorAll('[id]');

  const trackingObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('id');
          console.log('Viewed section:', sectionId);
          // You can send this data to your analytics platform
        }
      });
    },
    { threshold: 0.25 }
  );

  sections.forEach((section) => {
    trackingObserver.observe(section);
  });
}

trackSectionViews();

/* ============================================================================
   18. CONSOLE MESSAGE (Optional - Remove in Production)
   ============================================================================ */

console.log(
  '%c Studio Aura', 
  'font-size: 24px; font-weight: bold; color: #f2ca50; text-shadow: 0 0 10px rgba(242, 202, 80, 0.3);'
);
console.log(
  '%cCurated Excellence. Discrete Luxury.',
  'font-size: 14px; color: #d0c5af;'
);
