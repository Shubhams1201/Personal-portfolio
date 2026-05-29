// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.top = mouseY + 'px';
  cursor.style.left = mouseX + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.top = followerY + 'px';
  cursorFollower.style.left = followerX + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor scaling on hover
const hoverTargets = document.querySelectorAll('a, button, .btn, .project-card, .cert-card, .contact-item');
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2.5)';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    cursorFollower.style.borderColor = 'rgba(232,255,71,0.7)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
    cursorFollower.style.borderColor = 'rgba(232,255,71,0.4)';
  });
});

// ===== NAV SCROLL =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

menuToggle.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  const spans = menuToggle.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    const spans = menuToggle.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ===== INTERSECTION OBSERVER: REVEAL =====
const revealElements = document.querySelectorAll('.line-reveal, .reveal, .project-card, .cert-card, .skill-group, .bar-item, .contact-item, .edu-card, .timeline-item');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // For skill bars
      const bar = entry.target.querySelector?.('.bar-fill');
      if (bar) {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => observer.observe(el));

// Also observe bar items specifically
document.querySelectorAll('.bar-item').forEach(item => {
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.bar-fill');
        if (bar) {
          setTimeout(() => {
            bar.style.width = bar.getAttribute('data-width') + '%';
          }, 300);
        }
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  barObserver.observe(item);
});

// Add reveal class to section elements
document.querySelectorAll('.project-card, .cert-card, .contact-item, .edu-card').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.08}s`;
  el.classList.add('reveal');
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => sectionObserver.observe(s));

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const orig = btn.textContent;
  btn.textContent = 'Message Sent ✓';
  btn.style.background = '#4ade80';
  btn.style.borderColor = '#4ade80';
  btn.style.color = '#0a0a0f';
  setTimeout(() => {
    btn.textContent = orig;
    btn.style.background = '';
    btn.style.borderColor = '';
    btn.style.color = '';
    contactForm.reset();
  }, 3000);
});

// ===== SMOOTH ANCHOR SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== ACTIVE NAV STYLE =====
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: var(--accent) !important; } .nav-links a.active::after { width: 100% !important; }`;
document.head.appendChild(style);

// ===== HERO TITLE CHAR ANIMATION =====
// Add staggered letter animation to hero title
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  setTimeout(() => {
    heroTitle.style.opacity = '1';
  }, 100);
}

// ===== PARALLAX BLOBS =====
window.addEventListener('mousemove', (e) => {
  const blob1 = document.querySelector('.blob-1');
  const blob2 = document.querySelector('.blob-2');
  if (!blob1 || !blob2) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  blob1.style.transform = `translate(${x}px, ${y}px)`;
  blob2.style.transform = `translate(${-x}px, ${-y}px)`;
});