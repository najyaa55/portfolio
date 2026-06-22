/* =====================
   PHOTO FALLBACK
   Shows initials if image fails to load
===================== */
function handlePhotoError(imgId, fallbackId) {
  const img = document.getElementById(imgId);
  const fallback = document.getElementById(fallbackId);
  if (!img || !fallback) return;
  img.addEventListener('error', () => {
    img.style.display = 'none';
    fallback.style.display = 'flex';
  });
}
handlePhotoError('profilePhoto', 'photoFallback');
handlePhotoError('aboutPhoto', 'aboutFallback');


/* =====================
   SCROLL REVEAL
===================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* =====================
   NAVBAR — SCROLL SHADOW
===================== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });


/* =====================
   HAMBURGER MENU
===================== */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});


/* =====================
   ACTIVE NAV HIGHLIGHT
===================== */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(a => a.classList.remove('active'));
      const match = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (match) match.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(sec => sectionObserver.observe(sec));


/* =====================
   SMOOTH SCROLL WITH NAVBAR OFFSET
===================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 20;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* =====================
   CONTACT FORM
   Opens email client with pre-filled message
===================== */
function handleSubmit(e) {
  e.preventDefault();
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim();
  const message = document.getElementById('fmessage').value.trim();
  const note    = document.getElementById('formNote');

  if (!name || !email || !subject || !message) {
    note.style.color = '#E24B4A';
    note.textContent = 'Please fill in all fields.';
    return;
  }

  const body = `Hi Najiya,\n\nMy name is ${name} (${email}).\n\n${message}`;
  const mailto = `mailto:najiyatp55@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;

  note.style.color = '#12B76A';
  note.textContent = '✓ Opening your email client…';
  document.getElementById('contactForm').reset();
  setTimeout(() => { note.textContent = ''; }, 4000);
}


/* =====================
   SKILL BAR ANIMATION
   Triggered on scroll reveal
===================== */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.bar-fill').forEach((bar, i) => {
        bar.style.transitionDelay = `${i * 0.1}s`;
        bar.style.transform = 'scaleX(1)';
      });
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-col').forEach(col => skillObserver.observe(col));


/* =====================
   MARQUEE — PAUSE ON HOVER
===================== */
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  marqueeTrack.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  marqueeTrack.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}