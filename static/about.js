/**
 * Fragrance Loft - About Us Interactive Scripts
 * Handles Lucide hydration, Mobile Drawer, Sticky Header, FAQ Accordions, and GSAP ScrollTrigger Animations.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Sticky Navbar Controller
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Drawer Menu Controller
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const iconMenu = mobileBtn.querySelector('.icon-menu');
  const iconClose = mobileBtn.querySelector('.icon-close');
  let isMenuOpen = false;

  mobileBtn.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
      mobileDrawer.classList.add('open');
      iconMenu.classList.add('hidden');
      iconClose.classList.remove('hidden');
      document.body.style.overflow = 'hidden'; // prevent page background scrolling
    } else {
      mobileDrawer.classList.remove('open');
      iconMenu.classList.remove('hidden');
      iconClose.classList.add('hidden');
      document.body.style.overflow = '';
    }
  });

  // Close drawer if item clicked
  const drawerLinks = document.querySelectorAll('.mobile-nav-links a');
  drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      iconMenu.classList.remove('hidden');
      iconClose.classList.add('hidden');
      document.body.style.overflow = '';
      isMenuOpen = false;
    });
  });

  // FAQ Accordion Controls
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    const answerDiv = item.querySelector('.faq-answer');
    
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other active accordions
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-answer').style.maxHeight = null;
        }
      });
      
      // Toggle current accordion
      if (isActive) {
        item.classList.remove('active');
        answerDiv.style.maxHeight = null;
      } else {
        item.classList.add('active');
        answerDiv.style.maxHeight = answerDiv.scrollHeight + "px";
      }
    });
  });

  // Newsletter Form Handler
  const newsletterForm = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('about-newsletter-email');
  const successMsg = document.getElementById('newsletter-success-msg');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      if (email) {
        // Hide form groups
        newsletterForm.querySelector('.form-group').classList.add('hidden');
        // Show success status
        successMsg.classList.remove('hidden');
        
        // Re-hydrate Lucide icons for success message check-circle
        if (typeof lucide !== 'undefined') {
          lucide.createIcons();
        }
      }
    });
  }

  // GSAP Premium Intro animations (Instant on Page Load - perfectly safe for iframe)
  if (typeof gsap !== 'undefined') {
    const heroTimeline = gsap.timeline();
    heroTimeline
      .from('.hero-tag', { opacity: 0, y: 15, duration: 0.8, ease: 'power2.out' })
      .from('.hero-title', { opacity: 0, y: 25, duration: 1, ease: 'power2.out' }, '-=0.5')
      .from('.hero-description', { opacity: 0, y: 20, duration: 1, ease: 'power2.out' }, '-=0.6')
      .from('.scroll-indicator', { opacity: 0, y: 10, duration: 0.8, ease: 'power2.out' }, '-=0.4');
  }

  // Robust, high-performance IntersectionObserver Scroll-Reveal animations (100% iframe and sandbox friendly)
  if ('IntersectionObserver' in window) {
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target); // only animate once
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -40px 0px' // triggers when elements enter the viewport slightly
    });

    revealElements.forEach(el => {
      observer.observe(el);
    });
  } else {
    // Immediate fallback: reveal everything if IntersectionObserver is not supported
    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
      el.classList.add('revealed');
    });
  }
});
