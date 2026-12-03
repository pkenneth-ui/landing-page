// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('open');
  const icon = menuToggle.querySelector('i');
  if (navbar.classList.contains('open')) {
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-xmark');
  } else {
    icon.classList.remove('fa-xmark');
    icon.classList.add('fa-bars');
  }
});

// Close menu when clicking nav links on mobile
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('open');
    const icon = menuToggle.querySelector('i');
    icon.classList.remove('fa-xmark');
    icon.classList.add('fa-bars');
  });
});

// Active nav highlighter on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let currentSection = '';
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
});

// Subtle Canvas Particles Effect
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particlesArray = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2.5 + 1;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = -(Math.random() * 0.6 + 0.2);
    this.alpha = Math.random() * 0.5 + 0.2;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.y < 0) {
      this.y = canvas.height;
      this.x = Math.random() * canvas.width;
    }
    if (this.x < 0 || this.x > canvas.width) {
      this.speedX = -this.speedX;
    }
  }

  draw() {
    ctx.fillStyle = `rgba(255, 42, 64, ${this.alpha})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = '#ff2a40';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  const numberOfParticles = Math.min(Math.floor(window.innerWidth / 20), 45);
  for (let i = 0; i < numberOfParticles; i++) {
    particlesArray.push(new Particle());
  }
}

function animateParticles() {
  if (!document.hidden) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
  }
  requestAnimationFrame(animateParticles);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
  initParticles();
  animateParticles();
}

// Toast Notification helper
const toastEl = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2600);
}

// Copy-to-Clipboard for Email
const emailContactLink = document.getElementById('emailContactLink');
if (emailContactLink) {
  emailContactLink.addEventListener('click', async (e) => {
    const email = emailContactLink.dataset.copyEmail;
    if (!email || !navigator.clipboard) return;
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard!');
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

// Netlify Contact Form AJAX submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('.form-submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    try {
      const formData = new FormData(contactForm);
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString(),
      });

      if (response.ok) {
        contactForm.reset();
        showToast('Message sent! Thanks for reaching out.');
      } else {
        showToast('Could not send message. Please email me directly.');
      }
    } catch {
      showToast('Network error. Please try emailing me directly.');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  });
}

// Project Screenshot Preview Modal
const projectGalleries = {
  wondertales: {
    title: 'WonderTales — AI Story Generator',
    slides: [
      {
        src: 'images/wondertales-form.jpg',
        caption: 'Story builder interface with child name, age group, theme, and magical world options.',
      },
      {
        src: 'images/wondertales-story.jpg',
        caption: 'Generated storybook view with Read Aloud narration controls.',
      },
    ],
  },
  lab42: {
    title: 'Web Systems Lab Deliverables',
    slides: [
      {
        src: 'images/lab42-hero.png',
        caption: 'Responsive portfolio experiment built with semantic HTML, CSS, and JavaScript.',
      },
    ],
  },
};

const projectModal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalCaption = document.getElementById('modalCaption');
const modalImage = document.getElementById('modalImage');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');
const modalDots = document.getElementById('modalDots');

let activeGallery = null;
let activeSlideIndex = 0;

function renderModalSlide() {
  if (!activeGallery) return;
  const slide = activeGallery.slides[activeSlideIndex];
  modalImage.src = slide.src;
  modalImage.alt = `${activeGallery.title} screenshot ${activeSlideIndex + 1}`;
  modalCaption.textContent = slide.caption;

  const hasMultiple = activeGallery.slides.length > 1;
  modalPrev.hidden = !hasMultiple;
  modalNext.hidden = !hasMultiple;

  modalDots.innerHTML = '';
  if (hasMultiple) {
    activeGallery.slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `modal-dot${idx === activeSlideIndex ? ' active' : ''}`;
      dot.setAttribute('aria-label', `View screenshot ${idx + 1}`);
      dot.addEventListener('click', () => {
        activeSlideIndex = idx;
        renderModalSlide();
      });
      modalDots.appendChild(dot);
    });
  }
}

function openProjectModal(projectKey) {
  const gallery = projectGalleries[projectKey];
  if (!gallery || !projectModal) return;
  activeGallery = gallery;
  activeSlideIndex = 0;
  modalTitle.textContent = gallery.title;
  renderModalSlide();
  projectModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  if (!projectModal || projectModal.hidden) return;
  projectModal.hidden = true;
  document.body.style.overflow = '';
  activeGallery = null;
}

document.querySelectorAll('.btn-preview-project').forEach((btn) => {
  btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
});

if (projectModal) {
  projectModal.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeProjectModal);
  });

  modalPrev.addEventListener('click', () => {
    if (!activeGallery) return;
    activeSlideIndex = (activeSlideIndex - 1 + activeGallery.slides.length) % activeGallery.slides.length;
    renderModalSlide();
  });

  modalNext.addEventListener('click', () => {
    if (!activeGallery) return;
    activeSlideIndex = (activeSlideIndex + 1) % activeGallery.slides.length;
    renderModalSlide();
  });

  document.addEventListener('keydown', (e) => {
    if (projectModal.hidden) return;
    if (e.key === 'Escape') closeProjectModal();
    if (e.key === 'ArrowLeft' && activeGallery && activeGallery.slides.length > 1) {
      activeSlideIndex = (activeSlideIndex - 1 + activeGallery.slides.length) % activeGallery.slides.length;
      renderModalSlide();
    }
    if (e.key === 'ArrowRight' && activeGallery && activeGallery.slides.length > 1) {
      activeSlideIndex = (activeSlideIndex + 1) % activeGallery.slides.length;
      renderModalSlide();
    }
  });
}

// Scroll Reveal Animations
const revealTargets = document.querySelectorAll(
  '.about-card, .project-card, .skill-card, .contact-info-card, .github-cta-banner'
);

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  revealTargets.forEach((el) => el.classList.add('reveal'));
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
}
