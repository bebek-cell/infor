// script.js - Interactivity for profile landing page

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Mobile menu toggle (for responsive nav)
function toggleMobileMenu() {
  const navLinks = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.hamburger'); // Add hamburger icon in HTML
  if (navLinks && hamburger) {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
  }
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    if (navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');
      if (hamburger) hamburger.classList.remove('active');
    }
  });
});

// Contact form handling
function handleContactForm(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.querySelector('#name').value;
  const email = form.querySelector('#email').value;
  const message = form.querySelector('#message').value;

  if (name && email && message) {
    // Simple mailto (replace with real backend/Formspree)
    const subject = encodeURIComponent(`Contact from ${name}`);
    const body = encodeURIComponent(`Email: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
    form.reset();
    alert('Message sent! (Check your email client)');
  } else {
    alert('Please fill all fields.');
  }
}

// Dark mode toggle (optional)
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Load dark mode from localStorage
if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark-mode');
}

// Event listeners (attach after DOM load)
document.addEventListener('DOMContentLoaded', function() {
  // Form event (if on contact page)
  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactForm);
  }

  // Mobile menu (if hamburger exists)
  const hamburger = document.querySelector('.hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', toggleMobileMenu);
  }

  // Dark mode toggle if button exists
  const darkToggle = document.querySelector('#dark-toggle');
  if (darkToggle) {
    darkToggle.addEventListener('click', toggleDarkMode);
  }
});

