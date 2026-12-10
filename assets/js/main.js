/**
 * main.js — Portafolio
 * Funcionalidades: menú móvil, active link en scroll, animación de entrada.
 */

/* ---- Menú hamburguesa ---- */
const navToggle = document.querySelector('.nav__toggle');
const mainNav   = document.querySelector('.main-nav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  // Cierra el menú al hacer clic en un enlace (móvil)
  mainNav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menú');
    });
  });
}

/* ---- Resaltar enlace activo según sección visible ---- */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__link');

const observerOptions = {
  root: null,
  rootMargin: '-50% 0px -50% 0px',
  threshold: 0,
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'nav__link--active',
          link.getAttribute('href') === `#${entry.target.id}`
        );
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

/* ---- Animación de entrada (Intersection Observer) ---- */
const animatables = document.querySelectorAll(
  '.project-card, .timeline__item, .edu-card, .stat-card, .skill-group'
);

const animateOptions = {
  root: null,
  rootMargin: '0px 0px -60px 0px',
  threshold: 0.1,
};

const animateObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      animateObserver.unobserve(entry.target);
    }
  });
}, animateOptions);

// Aplica la clase base de animación a los elementos
animatables.forEach((el, i) => {
  el.style.setProperty('--delay', `${i * 60}ms`);
  el.classList.add('animate-on-scroll');
  animateObserver.observe(el);
});

/* ---- Validación básica del formulario ---- */
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = contactForm.querySelector('#contact-name');
    const email   = contactForm.querySelector('#contact-email');
    const message = contactForm.querySelector('#contact-message');
    let valid = true;

    [name, email, message].forEach(field => {
      if (!field.value.trim()) {
        field.classList.add('form-input--error');
        valid = false;
      } else {
        field.classList.remove('form-input--error');
      }
    });

    if (valid) {
      // Aquí conecta con tu servicio de formularios (Formspree, EmailJS, etc.)
      console.log('Formulario enviado:', {
        name: name.value,
        email: email.value,
        message: message.value,
      });
      // Feedback visual simple
      const btn = contactForm.querySelector('[type="submit"]');
      btn.textContent = '¡Mensaje enviado!';
      btn.disabled = true;
      contactForm.reset();
    }
  });
}
