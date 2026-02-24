// script.js — College Website Interactivity

// ─── PAGE LOADER ────────────────────────────────
window.addEventListener('load', () => {
  const loader = document.querySelector('.page-loader');
  if (loader) setTimeout(() => loader.classList.add('hidden'), 900);
});

// ─── THEME TOGGLE ────────────────────────────────
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

function setThemeIcon() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.innerHTML = isDark ? '☀️' : '🌙';
    btn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  });
}
setThemeIcon();

document.querySelectorAll('.theme-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    setThemeIcon();
  });
});

// ─── NAVBAR ──────────────────────────────────────
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    navbar.classList.remove('transparent');
  } else {
    navbar.classList.remove('scrolled');
    if (navbar.dataset.transparent) navbar.classList.add('transparent');
  }
});

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
  });
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
    });
  });
}

// ─── ACTIVE NAV LINK ─────────────────────────────
(function highlightNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// ─── BACK TO TOP ─────────────────────────────────
const backTop = document.createElement('button');
backTop.className = 'back-top';
backTop.innerHTML = '↑';
backTop.title = 'Back to top';
backTop.setAttribute('aria-label', 'Back to top');
document.body.appendChild(backTop);
window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 400);
});
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ─── SCROLL REVEAL ───────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = (i * 0.06) + 's';
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ─── COUNTER ANIMATION ───────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString() + suffix;
      if (current >= target) clearInterval(interval);
    }, 16);
  });
}

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
  const statsObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) { animateCounters(); statsObs.disconnect(); }
  }, { threshold: 0.3 });
  statsObs.observe(statsSection);
}

// ─── TABS ────────────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.closest('[data-tabs]') || btn.parentElement.parentElement;
    const target = btn.dataset.tab;
    group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    group.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const content = group.querySelector(`[data-tab-content="${target}"]`);
    if (content) content.classList.add('active');
  });
});

// ─── FILTER CHIPS ────────────────────────────────
document.querySelectorAll('.chip[data-filter]').forEach(chip => {
  chip.addEventListener('click', () => {
    const parent = chip.closest('.filter-chips');
    parent.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const filter = chip.dataset.filter;
    const gridId = parent.dataset.grid;
    const grid = document.getElementById(gridId);
    if (!grid) return;
    grid.querySelectorAll('[data-category]').forEach(item => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.style.display = match ? '' : 'none';
    });
  });
});

// ─── ACCORDION ───────────────────────────────────
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const isActive = item.classList.contains('active');
    item.closest('.accordion') && item.closest('.accordion').querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
    if (!isActive) item.classList.add('active');
  });
});

// ─── MODAL ───────────────────────────────────────
function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('open');
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('open');
}
document.querySelectorAll('[data-modal]').forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.modal));
});
document.querySelectorAll('.modal-close, .modal-backdrop').forEach(el => {
  el.addEventListener('click', (e) => {
    if (e.target === el) {
      const m = el.closest('.modal-backdrop') || document.getElementById(el.dataset.closeModal);
      if (m) m.classList.remove('open');
    }
  });
});

// ─── FACULTY MODAL ───────────────────────────────
const facultyData = [
  { name: 'Dr. Arjun Mehta', dept: 'Computer Science', title: 'Professor & HOD', exp: '18 years', research: 'Machine Learning, AI', email: 'a.mehta@greenfield.edu', avatar: '👨‍💼' },
  { name: 'Dr. Priya Sharma', dept: 'Electronics & Communication', title: 'Associate Professor', exp: '12 years', research: 'VLSI Design, Embedded Systems', email: 'p.sharma@greenfield.edu', avatar: '👩‍🏫' },
  { name: 'Dr. Rahul Verma', dept: 'Mechanical Engineering', title: 'Professor', exp: '20 years', research: 'Thermodynamics, Robotics', email: 'r.verma@greenfield.edu', avatar: '👨‍🔬' },
  { name: 'Dr. Sunita Rao', dept: 'Civil Engineering', title: 'Associate Professor & HOD', exp: '15 years', research: 'Structural Analysis, Smart Materials', email: 's.rao@greenfield.edu', avatar: '👩‍💼' },
  { name: 'Prof. Kiran Nair', dept: 'Business Administration', title: 'Assistant Professor', exp: '9 years', research: 'Marketing, Entrepreneurship', email: 'k.nair@greenfield.edu', avatar: '👨‍💻' },
  { name: 'Dr. Meera Iyer', dept: 'Mathematics', title: 'Professor', exp: '22 years', research: 'Applied Mathematics, Statistics', email: 'm.iyer@greenfield.edu', avatar: '👩‍🔬' },
  { name: 'Dr. Vikram Singh', dept: 'Physics', title: 'Associate Professor', exp: '14 years', research: 'Quantum Physics, Photonics', email: 'v.singh@greenfield.edu', avatar: '👨‍🏫' },
  { name: 'Prof. Ananya Das', dept: 'Computer Science', title: 'Assistant Professor', exp: '7 years', research: 'Web Technologies, Cybersecurity', email: 'a.das@greenfield.edu', avatar: '👩‍💻' },
];

document.querySelectorAll('.faculty-card[data-faculty]').forEach(card => {
  card.addEventListener('click', () => {
    const idx = parseInt(card.dataset.faculty);
    const f = facultyData[idx];
    if (!f) return;
    const modal = document.getElementById('facultyModal');
    if (!modal) return;
    modal.querySelector('.modal-faculty-name').textContent = f.name;
    modal.querySelector('.modal-faculty-dept').textContent = f.dept;
    modal.querySelector('.modal-faculty-title').textContent = f.title;
    modal.querySelector('.modal-faculty-exp').textContent = f.exp;
    modal.querySelector('.modal-faculty-research').textContent = f.research;
    modal.querySelector('.modal-faculty-email').textContent = f.email;
    modal.querySelector('.modal-faculty-avatar').textContent = f.avatar;
    modal.classList.add('open');
  });
});

document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
  backdrop.addEventListener('click', e => { if (e.target === backdrop) backdrop.classList.remove('open'); });
});

// ─── LIGHTBOX ────────────────────────────────────
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
let galleryImages = [];
let lbCurrent = 0;

document.querySelectorAll('.gallery-item').forEach((item, i) => {
  const src = item.querySelector('img')?.src || item.style.backgroundImage;
  if (src) galleryImages.push(src);
  item.addEventListener('click', () => {
    lbCurrent = i;
    if (lbImg) lbImg.src = galleryImages[i];
    if (lightbox) lightbox.classList.add('open');
  });
});

document.querySelector('.lb-close')?.addEventListener('click', () => lightbox.classList.remove('open'));
document.querySelector('.lb-prev')?.addEventListener('click', () => {
  lbCurrent = (lbCurrent - 1 + galleryImages.length) % galleryImages.length;
  if (lbImg) lbImg.src = galleryImages[lbCurrent];
});
document.querySelector('.lb-next')?.addEventListener('click', () => {
  lbCurrent = (lbCurrent + 1) % galleryImages.length;
  if (lbImg) lbImg.src = galleryImages[lbCurrent];
});

document.addEventListener('keydown', e => {
  if (!lightbox?.classList.contains('open')) return;
  if (e.key === 'Escape') lightbox.classList.remove('open');
  if (e.key === 'ArrowLeft') document.querySelector('.lb-prev')?.click();
  if (e.key === 'ArrowRight') document.querySelector('.lb-next')?.click();
});

// ─── SEARCH ──────────────────────────────────────
document.querySelectorAll('.search-box input[data-search]').forEach(input => {
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    const targetId = input.dataset.search;
    const grid = document.getElementById(targetId);
    if (!grid) return;
    grid.querySelectorAll('[data-searchable]').forEach(item => {
      const text = item.dataset.searchable.toLowerCase();
      item.style.display = text.includes(q) ? '' : 'none';
    });
  });
});

// ─── FORM VALIDATION ─────────────────────────────
document.querySelectorAll('form[data-validate]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = '#dc2626';
        valid = false;
      } else {
        field.style.borderColor = '';
      }
    });
    if (valid) {
      const msg = form.querySelector('.success-msg');
      if (msg) msg.classList.add('show');
      form.reset();
      setTimeout(() => msg?.classList.remove('show'), 5000);
    }
  });
});

// ─── PROGRESS BARS ───────────────────────────────
const progressObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.progress-fill[data-width]').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.progress-section').forEach(s => progressObs.observe(s));

// ─── TICKER DUPLICATE ────────────────────────────
const track = document.querySelector('.ticker-track');
if (track) track.innerHTML += track.innerHTML;
