// BOTi — Site Interactions

document.addEventListener('DOMContentLoaded', function() {

  // ---- Mobile Nav Toggle ----
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  if (toggle && links) {
    toggle.addEventListener('click', function() {
      links.classList.toggle('open');
    });

    // Close nav on link click
    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function() {
        links.classList.remove('open');
      });
    });
  }

  // ---- Sticky Nav Shadow on Scroll ----
  const nav = document.querySelector('.nav');
  let lastScroll = 0;

  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 80) {
      nav.style.boxShadow = '0 2px 16px rgba(0,0,0,0.08)';
      nav.style.background = 'rgba(255,255,255,0.98)';
    } else {
      nav.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)';
      nav.style.background = 'rgba(255,255,255,0.97)';
    }
    lastScroll = currentScroll;
  });

  // ---- Lazy load images with data-src ----
  const lazyImages = document.querySelectorAll('img.lazy');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.classList.remove('lazy');
          }
          observer.unobserve(img);
        }
      });
    });
    lazyImages.forEach(img => observer.observe(img));
  }

  // ---- Contact Form Handler ----
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // Redirect to their mailto as a fallback since this is a static demo
      setTimeout(function() {
        window.location.href = 'mailto:info@boti.co.za?subject=Training%20Enquiry%20from%20Website';
        btn.textContent = originalText;
        btn.disabled = false;
      }, 800);
    });
  }

  // ---- Smooth counter animation for stat numbers ----
  const statNumbers = document.querySelectorAll('.hero-stat-num');
  if (statNumbers.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
      stat.style.opacity = '0';
      stat.style.transform = 'translateY(12px)';
      stat.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(stat);
    });
  }

  // ---- Animate course cards on scroll ----
  const animateCards = document.querySelectorAll('.course-card, .why-card, .testimonial-card');
  if (animateCards.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    animateCards.forEach((card, i) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(24px)';
      card.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
      observer.observe(card);
    });
  }

});
