// Pacer — pacer.vercel.app
// Single tiny JS: sticky install pill visibility after hero scrolls off.

(() => {
  const pill = document.getElementById('stickyInstall');
  const hero = document.querySelector('.hero');
  if (!pill || !hero) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          pill.classList.remove('visible');
        } else {
          pill.classList.add('visible');
        }
      }
    },
    { threshold: 0, rootMargin: '-80px 0px 0px 0px' }
  );

  observer.observe(hero);
})();
