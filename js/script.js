/* ============================
   FITSPIRE – Main JavaScript
   ============================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ------ Navbar scroll effect ------ */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
    // Initial check
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }

  /* ------ Mobile nav toggle ------ */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navAuth = document.querySelector('.nav-auth');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      if (navAuth) navAuth.classList.toggle('active');
      // Animate hamburger
      navToggle.classList.toggle('open');
    });

    // Close mobile menu on link click
    if (navLinks) {
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('active');
          if (navAuth) navAuth.classList.remove('active');
          navToggle.classList.remove('open');
        });
      });
    }
  }

  /* ------ Scroll animations (Intersection Observer) ------ */
  const animatedElements = document.querySelectorAll('[data-animate]');

  if (animatedElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || 0;
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, parseInt(delay));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    animatedElements.forEach(el => observer.observe(el));
  }

  /* ------ Animated stat counters ------ */
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  if (statNumbers.length > 0) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statNumbers.forEach(el => counterObserver.observe(el));
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quad
      const eased = 1 - (1 - progress) * (1 - progress);
      const current = Math.floor(eased * target);

      el.textContent = current.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    }

    requestAnimationFrame(update);
  }

  /* ------ Register form ------ */
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const firstName = document.getElementById('firstName').value.trim();
      const lastName = document.getElementById('lastName').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const dob = document.getElementById('dob').value;

      // Basic validation
      if (!firstName || !lastName || !email || !phone || !dob) {
        showToast('Please fill in all fields.');
        return;
      }

      if (!isValidEmail(email)) {
        showToast('Please enter a valid email address.');
        return;
      }

      // Store simple registration (no DB)
      const userData = { firstName, lastName, email, phone, dob };
      localStorage.setItem('fitspire_user', JSON.stringify(userData));

      showToast('Account created successfully!');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 1200);
    });
  }

  /* ------ Login form ------ */
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value.trim();

      if (!email || !password) {
        showToast('Please fill in all fields.');
        return;
      }

      if (!isValidEmail(email)) {
        showToast('Please enter a valid email address.');
        return;
      }

      // Simulate login success (no DB)
      showToast('Login successful! Redirecting...');
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1200);
    });
  }

  /* ------ Toggle password visibility ------ */
  const togglePasswordBtn = document.querySelector('.toggle-password');
  if (togglePasswordBtn) {
    togglePasswordBtn.addEventListener('click', () => {
      const input = document.getElementById('loginPassword');
      const icon = togglePasswordBtn.querySelector('i');
      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
      }
    });
  }

  /* ------ Logout ------ */
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('fitspire_user');
      showToast('Logged out successfully!');
      setTimeout(() => {
        window.location.href = '../index.html';
      }, 800);
    });
  }

  /* ------ Progress bar animation on dashboard ------ */
  const progressFills = document.querySelectorAll('.progress-fill');
  if (progressFills.length > 0) {
    const progressObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const fill = entry.target;
            const width = fill.style.width;
            fill.style.width = '0%';
            setTimeout(() => {
              fill.style.width = width;
            }, 300);
            progressObserver.unobserve(fill);
          }
        });
      },
      { threshold: 0.5 }
    );

    progressFills.forEach(el => progressObserver.observe(el));
  }

  /* ------ Utility: Email validation ------ */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* ------ Utility: Toast notification ------ */
  function showToast(message) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

});
