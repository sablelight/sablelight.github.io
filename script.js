// Portfolio — progressive enhancement only. The page works without this file.

document.getElementById('year').textContent = new Date().getFullYear();

// Highlight the nav link for whichever section is currently in view.
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.topbar nav a[href^="#"]');

if ('IntersectionObserver' in window && sections.length) {
  const visible = new Set();

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          visible.add(entry.target.id);
        } else {
          visible.delete(entry.target.id);
        }
      }

      const current = [...visible][0];
      for (const link of navLinks) {
        const isActive = link.getAttribute('href') === `#${current}`;
        link.style.color = isActive ? 'var(--text)' : '';
      }
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
}
