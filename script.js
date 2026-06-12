/* =============================================
   NAVBAR SCROLL BEHAVIOR
   ============================================= */
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
});

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

/* =============================================
   HAMBURGER MENU
   ============================================= */
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksContainer.classList.toggle('open');
});

navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksContainer.classList.remove('open');
  });
});

/* =============================================
   TYPED TEXT EFFECT
   ============================================= */
const texts = [
  'Full-Stack Developer',
  'AI & Machine Learning Enthusiast',
  'IT Support Specialist',
  'Data Analytics Explorer',
  'Computer Vision Engineer'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typedText');

function typeEffect() {
  const currentText = texts[textIndex];
  if (isDeleting) {
    typedEl.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 50 : 80;

  if (!isDeleting && charIndex === currentText.length) {
    delay = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    delay = 400;
  }

  setTimeout(typeEffect, delay);
}

typeEffect();

/* =============================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ============================================= */
const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -60px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* =============================================
   CONTACT FORM
   ============================================= */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    if (!name || !email || !message) return;

    const btn = document.getElementById('contactSubmitBtn');
    btn.innerHTML = '<span>Sending...</span>';
    btn.disabled = true;

    setTimeout(() => {
      contactForm.style.display = 'none';
      formSuccess.style.display = 'flex';
    }, 1200);
  });
}

/* =============================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* =============================================
   SKILL TAG HOVER PARTICLE EFFECT
   ============================================= */
document.querySelectorAll('.skill-tag').forEach(tag => {
  tag.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-3px) scale(1.03)';
  });
  tag.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});

/* =============================================
   PROJECT CARD TILT EFFECT
   ============================================= */
document.querySelectorAll('.project-card').forEach(card => {
  // Disable 3D tilt if card has a slider (rotation breaks click targeting)
  const hasSlider = !!card.querySelector('.project-slider');

  card.addEventListener('mousemove', (e) => {
    if (e.target.closest('.project-slider')) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    if (hasSlider) {
      // Only translate, no 3D rotation for slider cards
      card.style.transform = 'translateY(-8px)';
    } else {
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease, border-color 0.3s ease, box-shadow 0.3s ease';
  });
});

/* =============================================
   COUNTER ANIMATION FOR STATS
   ============================================= */
function animateCounter(el, target, suffix) {
  let current = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current + suffix;
  }, 40);
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(num => {
        const text = num.textContent;
        const value = parseInt(text);
        const suffix = text.replace(/[0-9]/g, '');
        animateCounter(num, value, suffix);
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) statObserver.observe(statsSection);

/* =============================================
   NATIVE SCROLL SLIDER
   ============================================= */
window.slideTo = function(sliderId, index) {
  const el = document.getElementById(sliderId);
  if (!el) return;
  const slides = el.querySelector('.project-slides');
  if (!slides) return;
  
  const w = el.offsetWidth;
  slides.scrollTo({ left: index * w, behavior: 'smooth' });
};

window.slideGo = function(sliderId, dir) {
  const el = document.getElementById(sliderId);
  if (!el) return;
  const slides = el.querySelector('.project-slides');
  if (!slides) return;
  
  const total = el.querySelectorAll('.slide').length;
  if (total === 0) return;
  
  const w = el.offsetWidth;
  let current = Math.round(slides.scrollLeft / w);
  let next = current + dir;
  
  if (next < 0) next = total - 1;
  else if (next >= total) next = 0;
  
  window.slideTo(sliderId, next);
};

// Update active dot on scroll and handle mouse drag
document.querySelectorAll('.project-slider').forEach(slider => {
  const slides = slider.querySelector('.project-slides');
  const dots = slider.querySelectorAll('.slide-dot');
  if (!slides) return;

  // Handle native clicks (works flawlessly on mobile taps too)
  slider.querySelectorAll('.slide').forEach(slide => {
    slide.style.cursor = 'pointer'; // show it's clickable
    slide.addEventListener('click', (e) => {
      // If we were dragging with mouse, ignore the click
      if (window.didDrag) return;
      const img = slide.querySelector('img');
      if (img) window.openModal(img.src);
    });
  });
  
  slides.addEventListener('scroll', () => {
    const w = slider.offsetWidth;
    const current = Math.round(slides.scrollLeft / w);
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }, { passive: true });

  // Mouse Drag to Scroll
  let isDown = false, startX, scrollLeft;
  
  slides.addEventListener('mousedown', (e) => {
    isDown = true;
    window.didDrag = false;
    startX = e.pageX - slides.offsetLeft;
    scrollLeft = slides.scrollLeft;
    slides.style.scrollSnapType = 'none'; // smoother drag
    slides.style.scrollBehavior = 'auto';
  });
  
  window.addEventListener('mouseup', (e) => {
    if (!isDown) return;
    isDown = false;
    slides.style.scrollSnapType = 'x mandatory';
    // Snap to nearest
    const w = slider.offsetWidth;
    const current = Math.round(slides.scrollLeft / w);
    slides.scrollTo({ left: current * w, behavior: 'smooth' });
  });
  
  window.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slides.offsetLeft;
    const walk = (x - startX) * 1.5; 
    if (Math.abs(walk) > 5) window.didDrag = true;
    slides.scrollLeft = scrollLeft - walk;
  });
});

/* =============================================
   IMAGE MODAL
   ============================================= */
window.openModal = function(src) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('imgModalSrc');
  if (!modal || !modalImg) return;
  modalImg.src = src;
  modal.style.display = 'flex';
  setTimeout(() => modal.classList.add('show'), 10);
};

window.closeModal = function() {
  const modal = document.getElementById('imageModal');
  if (!modal) return;
  modal.classList.remove('show');
  setTimeout(() => modal.style.display = 'none', 300);
};

const imageModalEl = document.getElementById('imageModal');
if (imageModalEl) {
  imageModalEl.addEventListener('click', (e) => {
    if (e.target.id === 'imageModal') window.closeModal();
  });
}
