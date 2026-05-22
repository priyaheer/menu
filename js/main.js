/* ============================================
   VELOUR RESTAURANT - MAIN JAVASCRIPT
============================================ */

'use strict';

/* ---- CUSTOM CURSOR ---- */
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

if (cursor && cursorFollower) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button, .cat-btn, .slider-dot, [data-cursor]').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('active');
      cursorFollower.classList.add('active');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('active');
      cursorFollower.classList.remove('active');
    });
  });
}

/* ---- SCROLL PROGRESS ---- */
const progressBar = document.getElementById('scroll-progress');
if (progressBar) {
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = progress + '%';
  });
}

/* ---- NAVBAR ---- */
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
}

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* Active nav link */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

/* ---- SCROLL REVEAL ---- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('revealed');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ---- TYPING EFFECT ---- */
function typeEffect(element, words, speed = 120, pause = 2200) {
  if (!element) return;
  let wordIndex = 0, charIndex = 0, isDeleting = false;

  function type() {
    const currentWord = words[wordIndex];
    element.textContent = isDeleting
      ? currentWord.substring(0, charIndex - 1)
      : currentWord.substring(0, charIndex + 1);

    isDeleting ? charIndex-- : charIndex++;

    let delay = isDeleting ? speed / 2 : speed;

    if (!isDeleting && charIndex === currentWord.length) {
      delay = pause;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  type();
}

const typingEl = document.querySelector('.typing-text');
if (typingEl) {
  typeEffect(typingEl, ['Fine Dining', 'Exquisite Flavors', 'Culinary Art', 'Unforgettable Moments']);
}

/* ---- COUNTER ANIMATION ---- */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString() + (el.dataset.suffix || '');
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number[data-target]').forEach(el => {
  counterObserver.observe(el);
});

/* ---- SLIDER ---- */
class Slider {
  constructor(container, options = {}) {
    this.container = container;
    if (!this.container) return;
    this.track = container.querySelector('.dishes-slider, .testimonials-track');
    this.slides = this.track ? Array.from(this.track.children) : [];
    this.current = 0;
    this.autoPlay = options.autoPlay !== false;
    this.interval = options.interval || 4000;
    this.perView = this.getPerView();
    this.dots = [];
    this.timer = null;

    this.init();
  }

  getPerView() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return this.container.dataset.perView ? parseInt(this.container.dataset.perView) : 3;
  }

  init() {
    const prevBtn = this.container.querySelector('.slider-btn-prev, .prev-btn');
    const nextBtn = this.container.querySelector('.slider-btn-next, .next-btn');
    const dotsWrap = this.container.querySelector('.slider-dots, .carousel-dots');

    if (prevBtn) prevBtn.addEventListener('click', () => this.prev());
    if (nextBtn) nextBtn.addEventListener('click', () => this.next());

    if (dotsWrap) {
      const total = Math.ceil(this.slides.length / this.perView);
      for (let i = 0; i < total; i++) {
        const dot = document.createElement('button');
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => this.goTo(i));
        dotsWrap.appendChild(dot);
        this.dots.push(dot);
      }
    }

    if (this.autoPlay) this.startAutoPlay();
    window.addEventListener('resize', () => {
      this.perView = this.getPerView();
      this.goTo(this.current);
    });
  }

  getSlideWidth() {
    if (!this.slides.length) return 0;
    const slide = this.slides[0];
    const gap = 24;
    return slide.offsetWidth + gap;
  }

  goTo(index) {
    const total = Math.ceil(this.slides.length / this.perView);
    this.current = Math.max(0, Math.min(index, total - 1));
    const offset = this.current * this.getSlideWidth() * this.perView;
    if (this.track) this.track.style.transform = `translateX(-${offset}px)`;
    this.dots.forEach((d, i) => d.classList.toggle('active', i === this.current));
  }

  next() {
    const total = Math.ceil(this.slides.length / this.perView);
    this.goTo(this.current < total - 1 ? this.current + 1 : 0);
    this.resetAutoPlay();
  }

  prev() {
    const total = Math.ceil(this.slides.length / this.perView);
    this.goTo(this.current > 0 ? this.current - 1 : total - 1);
    this.resetAutoPlay();
  }

  startAutoPlay() {
    this.timer = setInterval(() => this.next(), this.interval);
  }

  resetAutoPlay() {
    if (this.autoPlay) {
      clearInterval(this.timer);
      this.startAutoPlay();
    }
  }
}

/* Init sliders */
const featuredSlider = document.querySelector('.featured-slider-wrap');
if (featuredSlider) new Slider(featuredSlider, { interval: 5000 });

const testimonialSlider = document.querySelector('.testimonials-carousel');
if (testimonialSlider) new Slider(testimonialSlider, { interval: 6000 });

/* ---- TOAST NOTIFICATIONS ---- */
const toastContainer = document.querySelector('.toast-container');

function showToast(type, title, message, duration = 3500) {
  if (!toastContainer) return;
  const icons = { success: '✓', error: '✕', info: '★', warning: '⚠' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <div class="toast-text">
      <strong>${title}</strong>
      <span>${message}</span>
    </div>
  `;
  toastContainer.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

window.showToast = showToast;

/* ---- LOGIN / SIGNUP MODAL ---- */
const authModal = document.querySelector('.modal-overlay');
const loginTriggers = document.querySelectorAll('[data-open="auth"]');
const modalClose = document.querySelector('.modal-close');
const modalTabs = document.querySelectorAll('.modal-tab');
const modalForms = document.querySelectorAll('.modal-form');

function openModal() {
  if (authModal) {
    authModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}
function closeModal() {
  if (authModal) {
    authModal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

loginTriggers.forEach(btn => btn.addEventListener('click', openModal));
if (modalClose) modalClose.addEventListener('click', closeModal);
if (authModal) {
  authModal.addEventListener('click', (e) => {
    if (e.target === authModal) closeModal();
  });
}

modalTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    modalTabs.forEach(t => t.classList.remove('active'));
    modalForms.forEach(f => f.classList.remove('active'));
    tab.classList.add('active');
    const form = document.querySelector(`.modal-form[data-form="${target}"]`);
    if (form) form.classList.add('active');
  });
});

/* Password toggle */
document.querySelectorAll('.eye-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling || btn.closest('.input-wrap').querySelector('input');
    if (input) {
      input.type = input.type === 'password' ? 'text' : 'password';
      btn.textContent = input.type === 'password' ? '👁' : '🙈';
    }
  });
});

/* Login form submission */
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm.querySelector('[name="email"]').value.trim();
    const password = loginForm.querySelector('[name="password"]').value;
    const remember = loginForm.querySelector('[name="remember"]')?.checked;

    clearErrors(loginForm);
    let valid = true;

    if (!email || !isValidEmail(email)) {
      showError(loginForm, 'email', 'Please enter a valid email address.');
      valid = false;
    }
    if (!password || password.length < 6) {
      showError(loginForm, 'password', 'Password must be at least 6 characters.');
      valid = false;
    }
    if (!valid) return;

    // Demo auth check
    const users = JSON.parse(localStorage.getItem('velour_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      const sessionUser = { name: user.name, email: user.email };
      if (remember) localStorage.setItem('velour_current_user', JSON.stringify(sessionUser));
      else sessionStorage.setItem('velour_current_user', JSON.stringify(sessionUser));
      closeModal();
      showToast('success', 'Welcome back!', `Logged in as ${user.name}`);
      updateAuthUI(user);
    } else {
      showError(loginForm, 'password', 'Invalid email or password.');
    }
  });
}

/* Signup form */
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = signupForm.querySelector('[name="name"]').value.trim();
    const email = signupForm.querySelector('[name="email"]').value.trim();
    const password = signupForm.querySelector('[name="password"]').value;
    const confirm = signupForm.querySelector('[name="confirm"]').value;

    clearErrors(signupForm);
    let valid = true;

    if (!name || name.length < 2) { showError(signupForm, 'name', 'Name must be at least 2 characters.'); valid = false; }
    if (!email || !isValidEmail(email)) { showError(signupForm, 'email', 'Please enter a valid email.'); valid = false; }
    if (!password || password.length < 6) { showError(signupForm, 'password', 'Password must be at least 6 characters.'); valid = false; }
    if (password !== confirm) { showError(signupForm, 'confirm', 'Passwords do not match.'); valid = false; }
    if (!valid) return;

    const users = JSON.parse(localStorage.getItem('velour_users') || '[]');
    if (users.find(u => u.email === email)) {
      showError(signupForm, 'email', 'An account with this email already exists.');
      return;
    }

    users.push({ name, email, password });
    localStorage.setItem('velour_users', JSON.stringify(users));

    // Show success
    const successEl = signupForm.querySelector('.form-success');
    if (successEl) {
      signupForm.querySelectorAll('.form-group, .form-check, button[type="submit"]').forEach(el => el.style.display = 'none');
      successEl.style.display = 'block';
    }
    showToast('success', 'Account created!', 'Welcome to Velour Restaurant.');
  });
}

function showError(form, field, message) {
  const input = form.querySelector(`[name="${field}"]`);
  if (input) {
    input.style.borderColor = 'var(--red)';
    const errEl = input.closest('.form-group')?.querySelector('.form-error');
    if (errEl) { errEl.textContent = message; errEl.classList.add('show'); }
  }
}
function clearErrors(form) {
  form.querySelectorAll('input').forEach(i => i.style.borderColor = '');
  form.querySelectorAll('.form-error').forEach(e => { e.textContent = ''; e.classList.remove('show'); });
}
function isValidEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }

function updateAuthUI(user) {
  const loginBtns = document.querySelectorAll('[data-open="auth"], .btn-login');
  loginBtns.forEach(btn => {
    btn.textContent = user.name.split(' ')[0];
    btn.removeAttribute('data-open');
  });
  updateCartCount();
}

/* Check existing session */
function checkSession() {
  const user = JSON.parse(localStorage.getItem('velour_current_user') || sessionStorage.getItem('velour_current_user') || 'null');
  if (user) updateAuthUI(user);
}
checkSession();

/* ---- CART COUNT UPDATE ---- */
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('velour_cart') || '[]');
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}
updateCartCount();

/* ---- NEWSLETTER ---- */
const newsletterForms = document.querySelectorAll('.newsletter-form');
newsletterForms.forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    if (!input?.value || !isValidEmail(input.value)) {
      showToast('error', 'Invalid email', 'Please enter a valid email address.');
      return;
    }
    showToast('success', 'Subscribed!', 'Thank you for joining our newsletter.');
    input.value = '';
  });
});

/* ---- PARALLAX HERO ---- */
const heroBg = document.querySelector('.hero-bg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
  });
}

/* ---- KEYBOARD ESC TO CLOSE ---- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    document.querySelectorAll('.quick-view-modal').forEach(m => m.classList.remove('active'));
  }
});

/* ---- STAGGER ANIMATIONS ---- */
document.querySelectorAll('[data-stagger]').forEach((parent) => {
  const children = parent.children;
  Array.from(children).forEach((child, i) => {
    child.style.transitionDelay = `${i * 80}ms`;
    child.classList.add('reveal');
    revealObserver.observe(child);
  });
});

console.log('%c🍽 Velour Restaurant', 'font-size:20px;font-weight:bold;color:#c9a84c;');
console.log('%cPremium Dining Experience', 'color:#888;');