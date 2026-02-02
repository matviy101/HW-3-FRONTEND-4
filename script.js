const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;

      img.src = img.dataset.src;

      img.removeAttribute('data-src');

      img.style.opacity = 1;

      observer.unobserve(img);
    }
  });
});

lazyImages.forEach(img => imageObserver.observe(img));
