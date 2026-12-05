(() => {
  if (typeof IntersectionObserver !== 'function') return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (entry.boundingClientRect.top > 0) entry.target.classList.add('apple-section-arrival');
    }
  }, {threshold: 0, rootMargin: '0px 0px -12%'});

  document.querySelectorAll('.network-projects__intro, .apple-skills__heading, .campus-section__intro').forEach(element => observer.observe(element));
})();
