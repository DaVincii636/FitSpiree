/* =============================================
   FITSPIRE – Dashboard JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ========================================
     SIDEBAR NAVIGATION & PANEL SWITCHING
     ======================================== */
  const navItems = document.querySelectorAll('.db-nav-item[data-section]');
  const panels = document.querySelectorAll('.db-panel');
  const sidebar = document.getElementById('dbSidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');

  function switchPanel(sectionId) {
    // Hide all panels
    panels.forEach(p => p.classList.remove('active'));
    // Deactivate all nav items
    navItems.forEach(n => n.classList.remove('active'));

    // Show target panel
    const targetPanel = document.getElementById('panel-' + sectionId);
    if (targetPanel) {
      targetPanel.classList.add('active');
      // Re-trigger animations within the panel
      reAnimatePanel(targetPanel);
    }

    // Activate nav item
    const targetNav = document.querySelector(`.db-nav-item[data-section="${sectionId}"]`);
    if (targetNav) targetNav.classList.add('active');

    // Close sidebar on mobile
    if (window.innerWidth <= 1024 && sidebar) {
      sidebar.classList.remove('open');
    }

    // Scroll to top of main content
    const mainContent = document.querySelector('.db-main');
    if (mainContent) mainContent.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const section = item.getAttribute('data-section');
      switchPanel(section);
    });
  });

  // Sidebar toggle (mobile)
  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });

    // Close sidebar when clicking outside
    document.addEventListener('click', (e) => {
      if (window.innerWidth <= 1024 &&
          sidebar.classList.contains('open') &&
          !sidebar.contains(e.target) &&
          !sidebarToggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }

  /* ========================================
     RE-ANIMATE PANEL ELEMENTS
     ======================================== */
  function reAnimatePanel(panel) {
    const animatedEls = panel.querySelectorAll('[data-animate]');
    animatedEls.forEach(el => {
      el.classList.remove('visible');
      void el.offsetWidth; // force reflow
      const delay = parseInt(el.getAttribute('data-delay') || 0);
      setTimeout(() => el.classList.add('visible'), delay + 50);
    });
  }

  // Initial panel animation
  const activePanel = document.querySelector('.db-panel.active');
  if (activePanel) reAnimatePanel(activePanel);

  /* ========================================
     DATA-GOTO: Quick action buttons & plan buttons
     ======================================== */
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-goto');
      switchPanel(target);
    });
  });

  /* ========================================
     CURRENT DATE
     ======================================== */
  const dateEl = document.getElementById('currentDate');
  if (dateEl) {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateEl.textContent = now.toLocaleDateString('en-US', options);
  }

  /* ========================================
     COUNTER ANIMATION (Dashboard stats)
     ======================================== */
  const counters = document.querySelectorAll('.db-counter');
  if (counters.length > 0) {
    const counterObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateDbCounter(entry.target);
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => counterObs.observe(el));
  }

  function animateDbCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 1800;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) * (1 - progress);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString();
      }
    }
    requestAnimationFrame(update);
  }

  /* ========================================
     WORKOUT DAY DATA & VIEW RENDERING
     ======================================== */

  const workoutDays = {
    monday: {
      type: 'strength',
      title: 'Upper Body Push',
      subtitle: 'Chest, Shoulders & Triceps focus day',
      status: 'completed',
      strength: 'Heavy',
      duration: '55 min',
      intensity: 'High',
      calories: '420 kcal',
      mainExercise: 'Bench Press',
      progress: 100,
      exercises: [
        { name: 'Bench Press', goal: '4 sets × 10 reps', done: 40, total: 40, unit: 'reps' },
        { name: 'Shoulder Press', goal: '3 sets × 12 reps', done: 36, total: 36, unit: 'reps' },
        { name: 'Tricep Dips', goal: '3 sets × 15 reps', done: 45, total: 45, unit: 'reps' },
        { name: 'Push-ups', goal: '3 sets × 20 reps', done: 60, total: 60, unit: 'reps' }
      ]
    },
    tuesday: {
      type: 'cardio',
      title: 'HIIT Cardio Blast',
      subtitle: 'Full body fat burn & endurance',
      status: 'completed',
      strength: 'Moderate',
      duration: '40 min',
      intensity: 'Very High',
      calories: '520 kcal',
      mainExercise: 'Burpees',
      progress: 100,
      exercises: [
        { name: 'Burpees', goal: '4 sets × 12 reps', done: 48, total: 48, unit: 'reps' },
        { name: 'Jump Rope', goal: '5 min', done: 5, total: 5, unit: 'min' },
        { name: 'Mountain Climbers', goal: '3 sets × 20 reps', done: 60, total: 60, unit: 'reps' },
        { name: 'Sprints', goal: '6 sets × 30s', done: 6, total: 6, unit: 'sets' }
      ]
    },
    wednesday: {
      type: 'strength',
      title: 'Leg Day Essentials',
      subtitle: 'Quads, Hamstrings, Glutes & Calves',
      status: 'completed',
      strength: 'Heavy',
      duration: '60 min',
      intensity: 'High',
      calories: '480 kcal',
      mainExercise: 'Squats',
      progress: 100,
      exercises: [
        { name: 'Squats', goal: '4 sets × 10 reps', done: 40, total: 40, unit: 'reps' },
        { name: 'Lunges', goal: '3 sets × 12 reps ea', done: 36, total: 36, unit: 'reps' },
        { name: 'Leg Press', goal: '3 sets × 12 reps', done: 36, total: 36, unit: 'reps' },
        { name: 'Calf Raises', goal: '4 sets × 15 reps', done: 60, total: 60, unit: 'reps' }
      ]
    },
    thursday: {
      type: 'rest',
      title: 'Active Recovery',
      subtitle: 'Rest, recover, and recharge',
      status: 'completed',
      quote: 'Rest is not idleness. It is the foundation of strength.',
      optionalExercises: [
        { icon: 'fa-person-walking', label: 'Light Walk — 30 min' },
        { icon: 'fa-spa', label: 'Stretching — 15 min' },
        { icon: 'fa-hand-fist', label: 'Foam Rolling — 10 min' }
      ]
    },
    friday: {
      type: 'strength',
      title: 'Upper Body Pull',
      subtitle: 'Back & Biceps focus day',
      status: 'in-progress',
      strength: 'Heavy',
      duration: '55 min',
      intensity: 'High',
      calories: '400 kcal',
      mainExercise: 'Deadlift',
      progress: 50,
      exercises: [
        { name: 'Deadlift', goal: '4 sets × 8 reps', done: 32, total: 32, unit: 'reps' },
        { name: 'Pull-ups', goal: '4 sets × 10 reps', done: 30, total: 40, unit: 'reps' },
        { name: 'Barbell Rows', goal: '3 sets × 12 reps', done: 12, total: 36, unit: 'reps' },
        { name: 'Bicep Curls', goal: '3 sets × 15 reps', done: 0, total: 45, unit: 'reps' }
      ]
    },
    saturday: {
      type: 'hiit',
      title: 'Full Body Circuit',
      subtitle: 'Explosive compound movements',
      status: 'pending',
      strength: 'Moderate',
      duration: '45 min',
      intensity: 'Very High',
      calories: '550 kcal',
      mainExercise: 'Kettlebell Swings',
      progress: 0,
      exercises: [
        { name: 'Kettlebell Swings', goal: '4 sets × 12 reps', done: 0, total: 48, unit: 'reps' },
        { name: 'Box Jumps', goal: '3 sets × 10 reps', done: 0, total: 30, unit: 'reps' },
        { name: 'Battle Ropes', goal: '4 sets × 30s', done: 0, total: 4, unit: 'sets' },
        { name: 'Plank', goal: '3 sets × 1 min', done: 0, total: 3, unit: 'min' }
      ]
    },
    sunday: {
      type: 'flexibility',
      title: 'Yoga & Mobility',
      subtitle: 'Flexibility, balance & mental clarity',
      status: 'pending',
      strength: 'Light',
      duration: '50 min',
      intensity: 'Low',
      calories: '180 kcal',
      mainExercise: 'Sun Salutation',
      progress: 0,
      exercises: [
        { name: 'Sun Salutation', goal: '10 min', done: 0, total: 10, unit: 'min' },
        { name: 'Hip Openers', goal: '10 min', done: 0, total: 10, unit: 'min' },
        { name: 'Deep Stretching', goal: '20 min', done: 0, total: 20, unit: 'min' }
      ]
    }
  };

  const dayView = document.getElementById('dayView');
  const dayBtns = document.querySelectorAll('.db-day-btn');
  let selectedDay = 'monday';

  function getStatusBadge(status) {
    const map = {
      completed: '<i class="fa-solid fa-check-circle"></i> Completed',
      'in-progress': '<i class="fa-solid fa-spinner fa-spin"></i> In Progress',
      pending: '<i class="fa-regular fa-circle"></i> Not Started'
    };
    return map[status] || map.pending;
  }

  function getExStatus(done, total) {
    if (done >= total) return 'done';
    if (done > 0) return 'partial';
    return 'pending';
  }

  function renderDayView(day) {
    if (!dayView) return;
    const d = workoutDays[day];
    if (!d) { dayView.innerHTML = ''; return; }

    // Rest day — special layout
    if (d.type === 'rest') {
      const statusClass = d.status;
      dayView.innerHTML = `
        <div class="db-dv-rest">
          <span class="db-dv-rest-icon"><i class="fa-solid fa-bed"></i></span>
          <h2>${d.title}</h2>
          <p>${d.quote || 'Take time to recover. Your muscles grow when you rest.'}</p>
          <div class="db-dv-status-badge ${statusClass}" style="margin: 0 auto 24px;">
            ${getStatusBadge(d.status)}
          </div>
          ${d.optionalExercises ? `
            <div class="db-dv-rest-optional-title">Optional Light Activities</div>
            <div class="db-dv-rest-options">
              ${d.optionalExercises.map(e => `
                <span class="db-dv-rest-opt"><i class="fa-solid ${e.icon}"></i> ${e.label}</span>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
      return;
    }

    // Normal workout day
    const pct = d.progress;
    const exHTML = d.exercises.map(ex => {
      const exPct = ex.total > 0 ? Math.round((ex.done / ex.total) * 100) : 0;
      const status = getExStatus(ex.done, ex.total);
      return `
        <div class="db-dv-ex-card">
          <div class="db-dv-ex-info">
            <h4>${ex.name}</h4>
            <div class="db-dv-ex-goal"><i class="fa-solid fa-bullseye"></i> Goal: ${ex.goal}</div>
            <div class="db-dv-ex-progress">
              <div class="progress-bar"><div class="progress-fill" style="width:${exPct}%"></div></div>
              <span class="db-dv-ex-status ${status}">${ex.done}/${ex.total} ${ex.unit}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    dayView.innerHTML = `
      <!-- Hero -->
      <div class="db-dv-hero">
        <div class="db-dv-focus">
          <div class="db-dv-tag ${d.type}">${d.type.charAt(0).toUpperCase() + d.type.slice(1)}</div>
          <h2>${d.title}</h2>
          <span class="db-dv-subtitle">${d.subtitle}</span>
          <div class="db-dv-status-badge ${d.status}">
            ${getStatusBadge(d.status)}
          </div>
        </div>
        <div class="db-dv-details">
          <div class="db-dv-detail-card">
            <i class="fa-solid fa-dumbbell"></i>
            <span class="db-dv-detail-value">${d.strength}</span>
            <span class="db-dv-detail-label">Strength</span>
          </div>
          <div class="db-dv-detail-card">
            <i class="fa-solid fa-clock"></i>
            <span class="db-dv-detail-value">${d.duration}</span>
            <span class="db-dv-detail-label">Duration</span>
          </div>
          <div class="db-dv-detail-card">
            <i class="fa-solid fa-bolt"></i>
            <span class="db-dv-detail-value">${d.intensity}</span>
            <span class="db-dv-detail-label">Intensity</span>
          </div>
          <div class="db-dv-detail-card">
            <i class="fa-solid fa-fire-flame-curved"></i>
            <span class="db-dv-detail-value">${d.calories}</span>
            <span class="db-dv-detail-label">Est. Burn</span>
          </div>
        </div>
      </div>

      <!-- Day Progress -->
      <div class="db-dv-progress-bar">
        <span class="db-dv-prog-label"><i class="fa-solid fa-chart-line"></i>&nbsp; Day Progress</span>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <span class="db-dv-prog-pct">${pct}%</span>
      </div>

      <!-- Exercises -->
      <h3 class="db-dv-exercises-header"><i class="fa-solid fa-list-check"></i> Exercises</h3>
      <div class="db-dv-exercises-grid">
        ${exHTML}
      </div>
    `;
  }

  dayBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const day = btn.getAttribute('data-day');
      dayBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedDay = day;
      renderDayView(day);
    });
  });

  // Initial render
  renderDayView(selectedDay);

  /* ========================================
     WEEK NAVIGATION
     ======================================== */
  const weekLabel = document.getElementById('weekLabel');
  const prevWeekBtn = document.getElementById('prevWeek');
  const nextWeekBtn = document.getElementById('nextWeek');
  let currentWeek = 3;

  const weekNames = [
    'Week 1 — February 2026',
    'Week 2 — February 2026',
    'Week 3 — February 2026',
    'Week 4 — February 2026'
  ];

  function updateWeekLabel() {
    if (weekLabel) {
      weekLabel.textContent = weekNames[currentWeek - 1] || `Week ${currentWeek} — February 2026`;
    }
  }

  if (prevWeekBtn) {
    prevWeekBtn.addEventListener('click', () => {
      if (currentWeek > 1) { currentWeek--; updateWeekLabel(); }
    });
  }

  if (nextWeekBtn) {
    nextWeekBtn.addEventListener('click', () => {
      if (currentWeek < 4) { currentWeek++; updateWeekLabel(); }
    });
  }

  /* ========================================
     INSTRUCTOR SEARCH & FILTER
     ======================================== */
  const instructorSearch = document.getElementById('instructorSearch');
  const instructorFilter = document.getElementById('instructorFilter');
  const instructorCards = document.querySelectorAll('.db-instructor-card');

  function filterInstructors() {
    const searchVal = (instructorSearch ? instructorSearch.value : '').toLowerCase().trim();
    const filterVal = instructorFilter ? instructorFilter.value : 'all';

    instructorCards.forEach(card => {
      const name = card.getAttribute('data-name') || '';
      const expertise = card.getAttribute('data-expertise') || '';
      const matchesSearch = name.includes(searchVal) || expertise.includes(searchVal);
      const matchesFilter = filterVal === 'all' || expertise === filterVal;

      if (matchesSearch && matchesFilter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  if (instructorSearch) {
    instructorSearch.addEventListener('input', filterInstructors);
  }
  if (instructorFilter) {
    instructorFilter.addEventListener('change', filterInstructors);
  }

  /* ========================================
     BOOK SESSION – Modal
     ======================================== */
  const bookModal = document.getElementById('bookModal');
  const closeBookModalBtn = document.getElementById('closeBookModal');
  const bookModalTitle = document.getElementById('bookModalTitle');
  const confirmBookBtn = document.getElementById('confirmBookBtn');
  let bookingInstructorName = '';

  function openBookModal(name) {
    bookingInstructorName = name;
    if (bookModalTitle) bookModalTitle.textContent = `Book Session with ${name}`;
    // Set default date to tomorrow
    const bookDate = document.getElementById('bookDate');
    if (bookDate) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      bookDate.valueAsDate = tomorrow;
    }
    if (bookModal) bookModal.classList.add('active');
  }

  function closeBookModal() {
    if (bookModal) bookModal.classList.remove('active');
    const bookMessage = document.getElementById('bookMessage');
    if (bookMessage) bookMessage.value = '';
  }

  document.querySelectorAll('.db-book-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.db-instructor-card');
      const name = card ? card.querySelector('h3').textContent : 'Instructor';
      openBookModal(name);
    });
  });

  if (closeBookModalBtn) {
    closeBookModalBtn.addEventListener('click', closeBookModal);
  }

  if (bookModal) {
    bookModal.addEventListener('click', (e) => {
      if (e.target === bookModal) closeBookModal();
    });
  }

  if (confirmBookBtn) {
    confirmBookBtn.addEventListener('click', () => {
      const bookDate = document.getElementById('bookDate');
      const bookTime = document.getElementById('bookTime');
      const bookLocation = document.getElementById('bookLocation');

      if (bookDate && !bookDate.value) {
        showToast('Please select a date.');
        bookDate.style.borderColor = '#ff6b6b';
        setTimeout(() => bookDate.style.borderColor = '', 2000);
        return;
      }

      const dateStr = bookDate ? new Date(bookDate.value).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }) : '';
      const timeStr = bookTime ? bookTime.value : '';
      const locStr = bookLocation ? bookLocation.value : '';

      showToast(`Session booked with ${bookingInstructorName} on ${dateStr} at ${timeStr} — ${locStr}`);
      closeBookModal();
    });
  }

  /* ========================================
     MEMBERSHIP: Choose Plan
     ======================================== */
  document.querySelectorAll('.db-choose-plan').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.db-plan-card');
      const planName = card ? card.getAttribute('data-plan') : '';
      const planPrices = { starter: '₱500.00', active: '₱2,999.00', pro: '₱4,999.00' };

      // Update order summary
      const orderPlan = document.getElementById('orderPlan');
      const orderPrice = document.getElementById('orderPrice');
      const orderTotal = document.getElementById('orderTotal');

      if (orderPlan) orderPlan.textContent = planName.charAt(0).toUpperCase() + planName.slice(1);
      if (orderPrice) orderPrice.textContent = planPrices[planName] || '₱0.00';
      if (orderTotal) orderTotal.textContent = planPrices[planName] || '₱0.00';

      // Update visual active state
      document.querySelectorAll('.db-plan-card').forEach(c => c.classList.remove('current'));
      card.classList.add('current');

      // Remove old active badges
      document.querySelectorAll('.db-plan-active-badge').forEach(b => b.remove());

      // Add badge to selected
      const badge = document.createElement('div');
      badge.className = 'db-plan-active-badge';
      badge.textContent = 'Selected';
      card.appendChild(badge);

      showToast(`${planName.charAt(0).toUpperCase() + planName.slice(1)} plan selected!`);

      // Navigate to payment
      setTimeout(() => switchPanel('payment'), 800);
    });
  });

  /* ========================================
     RENEW NOW
     ======================================== */
  document.querySelectorAll('.db-renew-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchPanel('payment');
    });
  });

  /* ========================================
     PAYMENT METHOD TABS
     ======================================== */
  const payTabs = document.querySelectorAll('.db-pay-tab');
  const payForms = document.querySelectorAll('.db-pay-form');

  payTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const method = tab.getAttribute('data-method');

      payTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      payForms.forEach(f => f.classList.remove('active'));
      const targetForm = document.getElementById('payForm-' + method);
      if (targetForm) targetForm.classList.add('active');
    });
  });

  /* ========================================
     PAY NOW BUTTONS
     ======================================== */
  document.querySelectorAll('.db-pay-now-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // Basic validation
      const activeForm = document.querySelector('.db-pay-form.active');
      const inputs = activeForm.querySelectorAll('input');
      let allFilled = true;

      inputs.forEach(input => {
        if (!input.value.trim()) {
          allFilled = false;
          input.style.borderColor = '#ff6b6b';
          setTimeout(() => {
            input.style.borderColor = '';
          }, 2000);
        }
      });

      // Also check billing info
      const billingName = document.getElementById('billingName');
      const billingEmail = document.getElementById('billingEmail');
      const billingPhone = document.getElementById('billingPhone');

      [billingName, billingEmail, billingPhone].forEach(input => {
        if (input && !input.value.trim()) {
          allFilled = false;
          input.style.borderColor = '#ff6b6b';
          setTimeout(() => {
            input.style.borderColor = '';
          }, 2000);
        }
      });

      if (!allFilled) {
        showToast('Please fill in all required fields.');
        return;
      }

      // Simulate payment
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';

      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-lock"></i> Pay Now';
        showToast('Payment successful! Your membership has been renewed.');
      }, 2000);
    });
  });

  /* ========================================
     CARD NUMBER FORMATTING
     ======================================== */
  const cardNumberInput = document.getElementById('cardNumber');
  if (cardNumberInput) {
    cardNumberInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      value = value.replace(/(.{4})/g, '$1 ').trim();
      e.target.value = value;
    });
  }

  const cardExpiryInput = document.getElementById('cardExpiry');
  if (cardExpiryInput) {
    cardExpiryInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2);
      }
      e.target.value = value;
    });
  }

  /* ========================================
     SESSION VIEW MODAL
     ======================================== */
  const sessionModal = document.getElementById('sessionModal');
  const closeModalBtn = document.getElementById('closeModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');

  const sessionDetails = [
    {
      date: 'Feb 16, 2026',
      workout: 'Upper Body Strength',
      instructor: 'Coach Marco Reyes',
      time: '7:00 AM – 8:00 AM',
      location: 'Main Training Floor',
      focus: 'Chest, Shoulders, Triceps'
    },
    {
      date: 'Feb 17, 2026',
      workout: 'HIIT Cardio Blast',
      instructor: 'Coach Rina Santos',
      time: '6:30 AM – 7:15 AM',
      location: 'Cardio Zone',
      focus: 'Full Body Fat Burn'
    },
    {
      date: 'Feb 18, 2026',
      workout: 'Leg Day Essentials',
      instructor: 'Coach JD Villanueva',
      time: '8:00 AM – 9:00 AM',
      location: 'Weight Room',
      focus: 'Quads, Hamstrings, Glutes, Calves'
    },
    {
      date: 'Feb 19, 2026',
      workout: 'Core & Flexibility',
      instructor: 'Coach Aya Nakamura',
      time: '9:00 AM – 10:00 AM',
      location: 'Yoga Studio',
      focus: 'Core Stability, Hip Flexibility'
    },
    {
      date: 'Feb 21, 2026',
      workout: 'Full Body Circuit',
      instructor: 'Coach Marco Reyes',
      time: '7:00 AM – 8:00 AM',
      location: 'Functional Training Area',
      focus: 'Compound Movements'
    }
  ];

  document.querySelectorAll('.db-view-btn').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const session = sessionDetails[index];
      if (session && modalTitle && modalBody && sessionModal) {
        modalTitle.textContent = session.workout;
        modalBody.innerHTML = `
          <div class="db-modal-detail"><span>Date</span><span>${session.date}</span></div>
          <div class="db-modal-detail"><span>Time</span><span>${session.time}</span></div>
          <div class="db-modal-detail"><span>Instructor</span><span>${session.instructor}</span></div>
          <div class="db-modal-detail"><span>Location</span><span>${session.location}</span></div>
          <div class="db-modal-detail"><span>Focus Area</span><span>${session.focus}</span></div>
        `;
        sessionModal.classList.add('active');
      }
    });
  });

  if (closeModalBtn && sessionModal) {
    closeModalBtn.addEventListener('click', () => {
      sessionModal.classList.remove('active');
    });

    sessionModal.addEventListener('click', (e) => {
      if (e.target === sessionModal) {
        sessionModal.classList.remove('active');
      }
    });
  }

  /* ========================================
     GOAL CRUD SYSTEM
     ======================================== */
  const goalModal = document.getElementById('goalModal');
  const closeGoalModalBtn = document.getElementById('closeGoalModal');
  const addGoalBtn = document.getElementById('addGoalBtn');
  const goalModalTitle = document.getElementById('goalModalTitle');
  const saveGoalBtn = document.getElementById('saveGoalBtn');
  const goalsList = document.getElementById('goalsList');

  // Remove Goal confirmation modal
  const removeGoalModal = document.getElementById('removeGoalModal');
  const closeRemoveGoalModalBtn = document.getElementById('closeRemoveGoalModal');
  const cancelRemoveGoalBtn = document.getElementById('cancelRemoveGoal');
  const confirmRemoveGoalBtn = document.getElementById('confirmRemoveGoal');

  // Load goals from localStorage
  let goals = JSON.parse(localStorage.getItem('fitspire_goals') || '[]');

  const goalTypeLabels = {
    'weight-loss': 'Weight Loss',
    'muscle-gain': 'Muscle Gain',
    'strength': 'Strength',
    'endurance': 'Endurance',
    'flexibility': 'Flexibility'
  };

  function saveGoals() {
    localStorage.setItem('fitspire_goals', JSON.stringify(goals));
  }

  function renderGoals() {
    if (!goalsList) return;

    if (goals.length === 0) {
      goalsList.innerHTML = `
        <div class="db-goals-empty">
          <i class="fa-regular fa-flag"></i>
          <p>No goals yet. Click "Add New Goal" to set one!</p>
        </div>
      `;
      return;
    }

    goalsList.innerHTML = goals.map((goal, index) => `
      <div class="db-goal-item" data-index="${index}">
        <div class="db-goal-info">
          <h4>${goal.name}</h4>
          <div class="db-goal-meta">
            <span><i class="fa-solid fa-tag"></i> ${goalTypeLabels[goal.type] || goal.type}</span>
            ${goal.target ? `<span><i class="fa-solid fa-bullseye"></i> ${goal.target}</span>` : ''}
            ${goal.deadline ? `<span><i class="fa-solid fa-calendar"></i> ${new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>` : ''}
          </div>
        </div>
        <div class="db-goal-item-actions">
          <button class="db-goal-btn edit" title="Edit Goal" data-index="${index}"><i class="fa-solid fa-pen"></i></button>
          <button class="db-goal-btn delete" title="Remove Goal" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    `).join('');

    // Attach edit/delete handlers
    goalsList.querySelectorAll('.db-goal-btn.edit').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'));
        openGoalModalForEdit(idx);
      });
    });

    goalsList.querySelectorAll('.db-goal-btn.delete').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'));
        openRemoveGoalConfirm(idx);
      });
    });
  }

  function openGoalModal(title, editIndex = null) {
    if (goalModalTitle) goalModalTitle.textContent = title;
    const editId = document.getElementById('goalEditId');
    const goalName = document.getElementById('goalName');
    const goalType = document.getElementById('goalType');
    const goalTarget = document.getElementById('goalTarget');
    const goalDeadline = document.getElementById('goalDeadline');

    if (editIndex !== null && goals[editIndex]) {
      const g = goals[editIndex];
      if (editId) editId.value = editIndex;
      if (goalName) goalName.value = g.name || '';
      if (goalType) goalType.value = g.type || 'weight-loss';
      if (goalTarget) goalTarget.value = g.target || '';
      if (goalDeadline) goalDeadline.value = g.deadline || '';
    } else {
      if (editId) editId.value = '';
      if (goalName) goalName.value = '';
      if (goalType) goalType.value = 'weight-loss';
      if (goalTarget) goalTarget.value = '';
      if (goalDeadline) goalDeadline.value = '';
    }

    if (goalModal) goalModal.classList.add('active');
  }

  function openGoalModalForEdit(index) {
    openGoalModal('Edit Goal', index);
  }

  function closeGoalModal() {
    if (goalModal) goalModal.classList.remove('active');
  }

  // Remove Goal confirmation
  function openRemoveGoalConfirm(index) {
    const removeGoalId = document.getElementById('removeGoalId');
    if (removeGoalId) removeGoalId.value = index;
    if (removeGoalModal) removeGoalModal.classList.add('active');
  }

  function closeRemoveGoalModal() {
    if (removeGoalModal) removeGoalModal.classList.remove('active');
  }

  // Add Goal button
  if (addGoalBtn) {
    addGoalBtn.addEventListener('click', () => openGoalModal('Add New Goal'));
  }

  // Close modal buttons
  if (closeGoalModalBtn) {
    closeGoalModalBtn.addEventListener('click', closeGoalModal);
  }
  if (goalModal) {
    goalModal.addEventListener('click', (e) => {
      if (e.target === goalModal) closeGoalModal();
    });
  }

  // Close remove confirm modal
  if (closeRemoveGoalModalBtn) {
    closeRemoveGoalModalBtn.addEventListener('click', closeRemoveGoalModal);
  }
  if (cancelRemoveGoalBtn) {
    cancelRemoveGoalBtn.addEventListener('click', closeRemoveGoalModal);
  }
  if (removeGoalModal) {
    removeGoalModal.addEventListener('click', (e) => {
      if (e.target === removeGoalModal) closeRemoveGoalModal();
    });
  }

  // Confirm remove
  if (confirmRemoveGoalBtn) {
    confirmRemoveGoalBtn.addEventListener('click', () => {
      const removeGoalId = document.getElementById('removeGoalId');
      const idx = removeGoalId ? parseInt(removeGoalId.value) : -1;
      if (idx >= 0 && idx < goals.length) {
        const removed = goals.splice(idx, 1);
        saveGoals();
        renderGoals();
        showToast(`Goal "${removed[0].name}" removed.`);
      }
      closeRemoveGoalModal();
    });
  }

  // Save goal (add or update)
  if (saveGoalBtn) {
    saveGoalBtn.addEventListener('click', () => {
      const goalName = document.getElementById('goalName');
      const goalType = document.getElementById('goalType');
      const goalTarget = document.getElementById('goalTarget');
      const goalDeadline = document.getElementById('goalDeadline');
      const editId = document.getElementById('goalEditId');

      if (goalName && !goalName.value.trim()) {
        showToast('Please enter a goal name.');
        goalName.style.borderColor = '#ff6b6b';
        setTimeout(() => goalName.style.borderColor = '', 2000);
        return;
      }

      const goalData = {
        name: goalName ? goalName.value.trim() : '',
        type: goalType ? goalType.value : 'weight-loss',
        target: goalTarget ? goalTarget.value.trim() : '',
        deadline: goalDeadline ? goalDeadline.value : ''
      };

      const editIndex = editId ? editId.value : '';
      if (editIndex !== '' && !isNaN(parseInt(editIndex))) {
        // Update existing
        goals[parseInt(editIndex)] = goalData;
        showToast(`Goal "${goalData.name}" updated!`);
      } else {
        // Add new
        goals.push(goalData);
        showToast(`Goal "${goalData.name}" added!`);
      }

      saveGoals();
      renderGoals();
      closeGoalModal();
    });
  }

  // Initial render
  renderGoals();

  /* ========================================
     LOGOUT
     ======================================== */
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      localStorage.removeItem('fitspire_user');
      showToast('Logged out successfully!');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 800);
    });
  }

  /* ========================================
     TOAST UTILITY (reuse from main script)
     ======================================== */
  function showToast(message) {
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

  /* ========================================
     KEYBOARD: Escape closes modals
     ======================================== */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (sessionModal && sessionModal.classList.contains('active')) {
        sessionModal.classList.remove('active');
      }
      if (goalModal && goalModal.classList.contains('active')) {
        goalModal.classList.remove('active');
      }
      if (removeGoalModal && removeGoalModal.classList.contains('active')) {
        removeGoalModal.classList.remove('active');
      }
      if (bookModal && bookModal.classList.contains('active')) {
        bookModal.classList.remove('active');
      }
    }
  });

});
