document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav-mobile');
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.hidden = !open;
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  const bar = document.getElementById('sticky-cta');
  const heroCta = document.querySelector('.hero-cta');
  const mobile = window.matchMedia('(max-width: 800px)');
  if (bar && heroCta) {
    const sync = (show) => {
      const visible = mobile.matches && show;
      bar.classList.toggle('is-visible', visible);
      document.body.classList.toggle('sticky-visible', visible);
    };
    const observer = new IntersectionObserver(([entry]) => {
      sync(!entry.isIntersecting);
    }, { threshold: 0.15 });
    const watch = () => {
      if (mobile.matches) observer.observe(heroCta);
      else {
        observer.unobserve(heroCta);
        sync(false);
      }
    };
    watch();
    mobile.addEventListener('change', watch);
  }
});
