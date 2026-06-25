// nav scroll shadow
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('scrolled', window.scrollY > 10);
};
window.addEventListener('scroll', onScroll, { passive: true });

// mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const mobileNav = document.getElementById('nav-mobile');

toggle.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  toggle.classList.toggle('open', isOpen);
  toggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-mobile a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// close on outside click
document.addEventListener('click', e => {
  if (!nav.contains(e.target)) {
    mobileNav.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

// reveal animations
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

// stagger cards in grid
const staggerParents = ['.services-grid', '.projects-grid', '.stack-items', '.contact-links', '.cert-grid'];
staggerParents.forEach(selector => {
  document.querySelectorAll(selector).forEach(parent => {
    const children = parent.querySelectorAll('.reveal, .stack-item, .contact-link, .cert-card');
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.07}s`;
    });
  });
});

revealEls.forEach(el => {
  const parent = el.parentElement;
  const siblings = Array.from(parent.children).filter(c => c.classList.contains('reveal'));
  const idx = siblings.indexOf(el);
  if (idx > 0) {
    el.style.transitionDelay = `${idx * 0.1}s`;
  }
  revealObserver.observe(el);
});

// stack items fade in
document.querySelectorAll('.stack-item').forEach((item, i) => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(14px)';
  item.style.transition = `opacity 0.5s ease ${i * 0.04}s, transform 0.5s ease ${i * 0.04}s`;

  const itemObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      item.style.opacity = '1';
      item.style.transform = 'translateY(0)';
      itemObserver.unobserve(item);
    }
  }, { threshold: 0.1 });
  itemObserver.observe(item);
});

// contact links fade in
document.querySelectorAll('.contact-link').forEach((link, i) => {
  link.style.opacity = '0';
  link.style.transform = 'translateY(14px)';
  link.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s, border-color 0.2s ease, transform 0.2s ease`;

  const linkObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      link.style.opacity = '1';
      link.style.transform = 'translateY(0)';
      linkObserver.unobserve(link);
    }
  }, { threshold: 0.1 });
  linkObserver.observe(link);
});

// project filters
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !show);
    });
  });
});

// smooth scroll fallback
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// active nav link
const sections = document.querySelectorAll('section[id], div[id="home"]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${id}`
          ? 'var(--text)'
          : '';
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));
