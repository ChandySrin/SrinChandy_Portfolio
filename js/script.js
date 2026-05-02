// ===== THEME TOGGLE =====
function toggleTheme() {
  const body = document.body;
  const themeToggle = document.querySelector('.theme-toggle');

  body.classList.toggle('dark-mode');

  if (body.classList.contains('dark-mode')) {
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', 'dark');
  } else {
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', 'light');
  }
}

// ===== MOBILE MENU TOGGLE =====
function toggleMenu() {
  const navUl = document.querySelector('nav ul');
  const hamburger = document.querySelector('.hamburger');

  navUl.classList.toggle('active');
  hamburger.classList.toggle('active');
}

// Close mobile menu when clicking outside or pressing escape
document.addEventListener('click', (e) => {
  const navUl = document.querySelector('nav ul');
  const hamburger = document.querySelector('.hamburger');
  const navContainer = document.querySelector('.nav-container');

  if (!navContainer.contains(e.target) && navUl.classList.contains('active')) {
    navUl.classList.remove('active');
    hamburger.classList.remove('active');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const navUl = document.querySelector('nav ul');
    const hamburger = document.querySelector('.hamburger');

    navUl.classList.remove('active');
    hamburger.classList.remove('active');
  }
});

// Close mobile menu when clicking a link
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    const navUl = document.querySelector('nav ul');
    const hamburger = document.querySelector('.hamburger');

    navUl.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// Load saved theme on page load
window.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    document.querySelector('.theme-toggle').innerHTML = '<i class="fas fa-sun"></i>';
  }
});

// ===== SMOOTH SCROLL =====
function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe sections and cards for animations
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    observer.observe(section);
  });

  const cards = document.querySelectorAll('.skill-category, .project, .soft-skill-card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
  });
});

// ===== ACTIVE LINK HIGHLIGHTING =====
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');
  const backToTopBtn = document.getElementById('back-to-top');

  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#7c3aed';
    }
  });

  // Show/hide back to top button
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

// ===== SCROLL TO TOP =====
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// ===== MOUSE FOLLOW EFFECT ON PROFILE PHOTO =====
const profilePhoto = document.querySelector('.profile-photo');
if (profilePhoto) {
  document.addEventListener('mousemove', (e) => {
    const decorativeElements = document.querySelectorAll('.decorative-element');
    const { clientX, clientY } = e;
    const { left, top, width, height } = profilePhoto.getBoundingClientRect();

    const xPercent = (clientX - left - width / 2) / (width / 2);
    const yPercent = (clientY - top - height / 2) / (height / 2);

    decorativeElements.forEach((el, index) => {
      const moveX = xPercent * 15 * (index + 1);
      const moveY = yPercent * 15 * (index + 1);
      el.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });
}

// ===== BUTTON RIPPLE EFFECT =====
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
  button.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple CSS dynamically
const style = document.createElement('style');
style.textContent = `
  .btn { position: relative; overflow: hidden; }
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);
    transform: scale(0);
    animation: ripple-animation 0.6s ease-out;
    pointer-events: none;
  }
  @keyframes ripple-animation {
    to { transform: scale(4); opacity: 0; }
  }
`;
document.head.appendChild(style);
