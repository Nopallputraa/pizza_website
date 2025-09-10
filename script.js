// Popup promo sederhana + smooth scroll & auto-collapse navbar
document.addEventListener("DOMContentLoaded", function() {
  // Promo popup
  setTimeout(() => {
    alert("Promo Spesial: Beli 1 Gratis 1 untuk Pizza Margherita!");
  }, 2000);

  // Smooth scrolling untuk tautan internal (#)
  const internalLinks = document.querySelectorAll('a[href^="#"]');
  internalLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }

      // Tutup navbar collapse pada mobile setelah klik link
      const navbarCollapse = document.querySelector('.navbar-collapse');
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        if (window.bootstrap && typeof window.bootstrap.Collapse === 'function') {
          const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: true });
        } else {
          navbarCollapse.classList.remove('show');
        }
      }
    });
  });

  // Bootstrap ScrollSpy init/refresh
  if (window.bootstrap && typeof window.bootstrap.ScrollSpy === 'function') {
    const scrollSpyInstance = bootstrap.ScrollSpy.getInstance(document.body) || new bootstrap.ScrollSpy(document.body, {
      target: '#navbarNav',
      offset: 80
    });
    // Refresh after potential dynamic layout changes/images load
    setTimeout(() => {
      if (scrollSpyInstance && typeof scrollSpyInstance.refresh === 'function') {
        scrollSpyInstance.refresh();
      }
    }, 500);
  }

  // Back To Top button behavior
  const backToTopBtn = document.getElementById('backToTop');
  const toggleBackToTop = () => {
    if (!backToTopBtn) return;
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  };
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});