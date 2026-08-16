/* =========================================================
   APPLICATION CONTROLLER - SUBHAMOY PANJA PORTFOLIO
   Handles dynamic rendering, interactive modals, filters & events
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderHeroContent();
  renderAboutSection();
  renderSkills();
  renderExperiences();
  renderIndustrialExposure();
  renderProjects();
  renderAchievements();
  renderLeadership();
  renderPhotography();
  renderEducation();
  renderContact();
  initProjectModal();
  initPhotoModal();
  initPhotoLightbox();
  initContactForm();
});

/* ---------------------------------------------------------
   NAVBAR CONTROLLER
   --------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link update based on section scroll
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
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
  });

  // Mobile menu toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', navMenu.classList.contains('active'));
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }
}

/* ---------------------------------------------------------
   HERO SECTION BINDING
   --------------------------------------------------------- */
function renderHeroContent() {
  const data = PORTFOLIO_DATA.profile;
  const nameEl = document.getElementById('hero-name');
  const headlineEl = document.getElementById('hero-headline');
  const subheadEl = document.getElementById('hero-subhead');
  const profileImgEl = document.getElementById('hero-profile-img');

  if (nameEl) nameEl.textContent = data.name;
  if (headlineEl) headlineEl.innerHTML = `<span class="gradient-text">${data.headline}</span>`;
  if (subheadEl) subheadEl.textContent = data.subhead;
  if (profileImgEl) profileImgEl.src = data.imagePath;
}

/* ---------------------------------------------------------
   ABOUT SECTION BINDING
   --------------------------------------------------------- */
function renderAboutSection() {
  const statsContainer = document.getElementById('stats-grid-container');
  if (!statsContainer) return;

  statsContainer.innerHTML = PORTFOLIO_DATA.stats.map(stat => `
    <div class="stat-card">
      <div class="stat-number">${stat.number}</div>
      <div class="stat-label">${stat.label}</div>
    </div>
  `).join('');
}

/* ---------------------------------------------------------
   SKILLS BINDING
   --------------------------------------------------------- */
function renderSkills() {
  const skillsGrid = document.getElementById('skills-grid-container');
  if (!skillsGrid) return;

  skillsGrid.innerHTML = PORTFOLIO_DATA.skills.map(cat => `
    <div class="skill-category-card">
      <div class="skill-category-header">
        <div class="category-icon">
          ${getCategoryIcon(cat.icon)}
        </div>
        <h3>${cat.category}</h3>
      </div>
      <div class="skill-pills">
        ${cat.items.map(skill => `<span class="skill-pill">${skill}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function getCategoryIcon(type) {
  switch (type) {
    case 'code':
      return `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>`;
    case 'brain':
      return `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/></svg>`;
    case 'activity':
      return `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`;
    case 'users':
      return `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
    default:
      return `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>`;
  }
}

/* ---------------------------------------------------------
   EXPERIENCE BINDING & RUL TELEMETRY SIMULATOR
   --------------------------------------------------------- */
function renderExperiences() {
  const timelineContainer = document.getElementById('experience-timeline');
  if (!timelineContainer) return;

  timelineContainer.innerHTML = PORTFOLIO_DATA.experiences.map(exp => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="role-header">
          <div>
            <h3 class="role-title">${exp.role}</h3>
            <div class="company-name">${exp.company} — <span style="color: var(--text-muted); font-size: 0.9rem;">${exp.location}</span></div>
          </div>
          <span class="role-period">${exp.period}</span>
        </div>
        <ul class="role-points">
          ${exp.points.map(pt => `<li>${pt}</li>`).join('')}
        </ul>

        ${exp.conceptFlow ? `
          <div class="rul-flow-widget">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <span style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent-cyan); text-transform: uppercase; letter-spacing: 0.05em;">
                Telemetry Life Prediction Pipeline Concept
              </span>
              <span style="font-size: 0.75rem; color: var(--accent-green); background: rgba(34, 197, 94, 0.1); padding: 3px 8px; border-radius: 4px;">LIVE STREAM</span>
            </div>
            <div class="rul-steps-grid">
              ${exp.conceptFlow.map((step, idx) => `
                <div class="rul-step-box ${idx === 0 ? 'active' : ''}">
                  <div class="rul-step-num">STAGE ${step.step}</div>
                  <div class="rul-step-title">${step.title}</div>
                  <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">${step.desc}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `).join('');
}

/* ---------------------------------------------------------
   INDUSTRIAL EXPOSURE DASHBOARD
   --------------------------------------------------------- */
function renderIndustrialExposure() {
  const container = document.getElementById('industrial-grid-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.industrialExposure.map(item => `
    <div class="scada-item">
      <div class="scada-icon">${getIndustrialIcon(item.category)}</div>
      <h3 style="font-size: 1.1rem; margin-bottom: 8px;">${item.category}</h3>
      <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 12px;">${item.desc}</p>
      <div style="display: flex; flex-wrap: wrap; gap: 6px;">
        ${item.items.map(sub => `<span style="font-size: 0.75rem; padding: 4px 8px; border-radius: 4px; background: rgba(56, 189, 248, 0.08); color: var(--accent-cyan); border: 1px solid rgba(56, 189, 248, 0.15);">${sub}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function getIndustrialIcon(cat) {
  if (cat.includes('Refinery')) {
    return `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`;
  } else if (cat.includes('Equipment')) {
    return `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
  } else if (cat.includes('Safety')) {
    return `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM12 8v4M12 16h.01"/></svg>`;
  } else {
    return `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`;
  }
}

/* ---------------------------------------------------------
   PROJECTS & MODAL HANDLER
   --------------------------------------------------------- */
function renderProjects() {
  const container = document.getElementById('projects-grid-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.projects.map(proj => `
    <div class="project-card" style="${proj.isOngoing ? 'border-color: var(--border-cyan); box-shadow: 0 0 25px rgba(56, 189, 248, 0.12);' : ''}">
      <div class="project-header-visual">
        ${proj.isOngoing ? `
          <div style="position: absolute; top: 12px; right: 12px; display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-mono); font-size: 0.7rem; color: var(--accent-green); background: rgba(34, 197, 94, 0.15); border: 1px solid rgba(34, 197, 94, 0.4); padding: 4px 10px; border-radius: 999px;">
            <span class="pulse-dot" style="background: var(--accent-green);"></span>
            CURRENTLY WORKING
          </div>
        ` : ''}
        <div style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent-cyan); text-align: center; padding: 20px;">
          <svg width="48" height="48" fill="none" stroke="var(--accent-cyan)" stroke-width="1.5" viewBox="0 0 24 24" style="margin: 0 auto 12px; display: block;">
            ${proj.id === 'distillation-fdd' ? '<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>' : (proj.id === 'hydro-rul' ? '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>' : '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>')}
          </svg>
          ${proj.id === 'distillation-fdd' ? 'Distillation Column • Sensor Fault Diagnostics' : (proj.id === 'hydro-rul' ? 'SCADA Telemetry • 25+ Sensor Pipelines' : 'Web Scraping • Random Forest Analytics')}
        </div>
      </div>
      <div class="project-body">
        <div class="project-tags">
          ${proj.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.summary}</p>
        <div class="project-actions">
          <button class="btn btn-primary btn-sm view-project-btn" data-project-id="${proj.id}">
            View Details
          </button>
          <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
            GitHub Repo
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

function initProjectModal() {
  const modalOverlay = document.getElementById('project-modal');
  const modalContainer = document.getElementById('modal-content');
  const closeBtn = document.getElementById('modal-close');

  if (!modalOverlay || !modalContainer) return;

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.view-project-btn');
    if (btn) {
      const projId = btn.getAttribute('data-project-id');
      const proj = PORTFOLIO_DATA.projects.find(p => p.id === projId);
      if (proj) {
        openProjectModal(proj, modalOverlay, modalContainer);
      }
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeModal(modalOverlay));
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal(modalOverlay);
  });
}

function openProjectModal(proj, overlay, container) {
  container.innerHTML = `
    <div style="margin-bottom: 24px;">
      ${proj.isOngoing ? `
        <span style="display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-mono); font-size: 0.75rem; color: var(--accent-green); background: rgba(34, 197, 94, 0.15); border: 1px solid rgba(34, 197, 94, 0.4); padding: 4px 12px; border-radius: 999px; margin-bottom: 12px;">
          <span class="pulse-dot" style="background: var(--accent-green);"></span> CURRENTLY WORKING (ACTIVE RESEARCH)
        </span>
      ` : ''}
      <div class="project-tags" style="margin-bottom: 12px;">
        ${proj.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
      </div>
      <h2 style="font-size: 1.8rem; margin-bottom: 8px;">${proj.title}</h2>
      <a href="${proj.github}" target="_blank" rel="noopener noreferrer" style="color: var(--accent-cyan); text-decoration: none; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 6px;">
        View Repository & Datasets on GitHub ↗
      </a>
    </div>

    <div style="display: flex; flex-direction: column; gap: 24px;">
      <div>
        <h4 style="color: var(--accent-cyan); text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 6px;">Problem Statement</h4>
        <p style="color: var(--text-muted); font-size: 0.95rem;">${proj.problem}</p>
      </div>

      <div>
        <h4 style="color: var(--accent-cyan); text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 6px;">Engineering & Technical Approach</h4>
        <p style="color: var(--text-muted); font-size: 0.95rem;">${proj.approach}</p>
      </div>

      <div>
        <h4 style="color: var(--accent-cyan); text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 10px;">End-to-End Pipeline Workflow</h4>
        <div style="background: rgba(9, 14, 26, 0.9); border: 1px solid var(--border-cyan); padding: 18px; border-radius: var(--radius-sm);">
          ${proj.workflow.map((step, idx) => `
            <div style="display: flex; align-items: center; gap: 12px; margin-bottom: ${idx === proj.workflow.length - 1 ? '0' : '10px'}; font-family: var(--font-mono); font-size: 0.85rem; color: var(--text-main);">
              <span style="color: var(--accent-cyan); font-weight: 700;">[0${idx + 1}]</span>
              <span>${step}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div>
        <h4 style="color: var(--accent-cyan); text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 6px;">Technologies Used</h4>
        <div class="skill-pills">
          ${proj.technologies.map(tech => `<span class="skill-pill">${tech}</span>`).join('')}
        </div>
      </div>

      <div>
        <h4 style="color: var(--accent-green); text-transform: uppercase; font-size: 0.8rem; letter-spacing: 0.05em; margin-bottom: 6px;">Status & Datasets</h4>
        <p style="color: var(--text-muted); font-size: 0.95rem; background: rgba(34, 197, 94, 0.06); border: 1px solid rgba(34, 197, 94, 0.2); padding: 14px; border-radius: var(--radius-sm);">
          ${proj.results}
        </p>
      </div>
    </div>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(overlay) {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ---------------------------------------------------------
   ACHIEVEMENTS BINDING
   --------------------------------------------------------- */
function renderAchievements() {
  const container = document.getElementById('achievements-grid-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.achievements.map(ach => `
    <div class="achievement-card">
      <div class="trophy-icon">
        <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>
      </div>
      <div>
        <h3 style="font-size: 1.05rem; margin-bottom: 4px;">${ach.title}</h3>
        <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 6px;">${ach.desc}</p>
        <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--accent-amber);">${ach.year} • ${ach.category}</span>
      </div>
    </div>
  `).join('');
}

/* ---------------------------------------------------------
   LEADERSHIP BINDING
   --------------------------------------------------------- */
function renderLeadership() {
  const container = document.getElementById('leadership-grid-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.leadership.map(item => `
    <div class="glass-panel" style="padding: 28px;">
      <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
        <div style="width: 38px; height: 38px; border-radius: 10px; background: rgba(56, 189, 248, 0.1); color: var(--accent-cyan); display: flex; align-items: center; justify-content: center;">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
        <div>
          <h3 style="font-size: 1.15rem;">${item.title}</h3>
          <div style="font-size: 0.85rem; color: var(--accent-cyan); font-weight: 500;">${item.event}</div>
        </div>
      </div>
      <p style="color: var(--text-muted); font-size: 0.95rem;">${item.desc}</p>
    </div>
  `).join('');
}

/* ---------------------------------------------------------
   PHOTOGRAPHY BINDING & DEDICATED MODAL HANDLERS
   --------------------------------------------------------- */
function renderPhotography() {
  const quoteEl = document.getElementById('photo-quote');
  const filtersContainer = document.getElementById('photo-filters-container');

  if (quoteEl) quoteEl.textContent = `"${PORTFOLIO_DATA.photography.quote}"`;

  if (filtersContainer) {
    filtersContainer.innerHTML = PORTFOLIO_DATA.photography.categories.map((cat, idx) => `
      <button class="photo-filter-btn ${idx === 0 ? 'active' : ''}" data-category="${cat}">
        ${getTabIcon(cat)}
        <span>${cat}</span>
      </button>
    `).join('');

    filtersContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.photo-filter-btn');
      if (btn) {
        document.querySelectorAll('.photo-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.getAttribute('data-category');
        filterPhotos(category);
      }
    });
  }

  filterPhotos('All Works');
}

function getTabIcon(cat) {
  if (cat.includes('College')) {
    return `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`;
  } else if (cat.includes('Personal')) {
    return `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`;
  } else {
    return `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`;
  }
}

function filterPhotos(category) {
  const galleryContainer = document.getElementById('photo-gallery-container');
  if (!galleryContainer) return;

  const photos = PORTFOLIO_DATA.photography.shots;
  const filtered = (category === 'All Works' || category === 'All') ? photos : photos.filter(p => p.category === category);

  galleryContainer.innerHTML = filtered.map(photo => `
    <div class="photo-card" data-img-url="${photo.image}" data-img-title="${photo.title}">
      <img src="${photo.image}" alt="${photo.title}" loading="lazy">
      <div class="photo-overlay">
        <span style="font-family: var(--font-mono); font-size: 0.7rem; color: var(--accent-cyan); background: rgba(56, 189, 248, 0.15); border: 1px solid rgba(56, 189, 248, 0.4); padding: 3px 10px; border-radius: 999px; display: inline-flex; align-items: center; gap: 6px; margin-bottom: 6px; width: fit-content;">
          ${getTabIcon(photo.category)} ${photo.category}
        </span>
        <h4 style="font-size: 1.1rem; color: #FFF;">${photo.title}</h4>
        <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 4px;">${photo.desc}</p>
      </div>
    </div>
  `).join('');
}

function initPhotoModal() {
  const openBtn = document.getElementById('open-photo-gallery-btn');
  const photoModal = document.getElementById('photography-modal');
  const closeBtn = document.getElementById('photo-modal-close');

  if (openBtn && photoModal) {
    openBtn.addEventListener('click', () => {
      photoModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  }

  if (closeBtn && photoModal) {
    closeBtn.addEventListener('click', () => {
      photoModal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  if (photoModal) {
    photoModal.addEventListener('click', (e) => {
      if (e.target === photoModal) {
        photoModal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
}

function initPhotoLightbox() {
  const lightbox = document.getElementById('photo-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const closeBtn = document.getElementById('lightbox-close');

  if (!lightbox) return;

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.photo-card');
    if (card) {
      const url = card.getAttribute('data-img-url');
      const title = card.getAttribute('data-img-title');
      if (url && lightboxImg) {
        lightboxImg.src = url;
        if (lightboxTitle) lightboxTitle.textContent = title;
        lightbox.classList.add('active');
      }
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', () => lightbox.classList.remove('active'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });
}

/* ---------------------------------------------------------
   EDUCATION BINDING WITH COLLEGE PHOTO & LOCATION
   --------------------------------------------------------- */
function renderEducation() {
  const container = document.getElementById('education-container');
  if (!container) return;

  const edu = PORTFOLIO_DATA.education;
  container.innerHTML = `
    <div class="glass-panel" style="padding: 0; overflow: hidden; display: grid; grid-template-columns: 0.9fr 1.1fr; align-items: center;">
      <div style="position: relative; height: 100%; min-height: 280px;">
        <img src="${edu.image}" alt="${edu.institution} Campus" style="width: 100%; height: 100%; object-fit: cover; display: block;">
        <div style="position: absolute; inset: 0; background: linear-gradient(to right, transparent 60%, rgba(17, 24, 39, 0.9) 100%);"></div>
      </div>
      <div style="padding: 36px;">
        <span style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--accent-cyan); text-transform: uppercase; letter-spacing: 0.05em; display: inline-block; margin-bottom: 8px;">
          ${edu.period}
        </span>
        <h3 style="font-size: 1.6rem; margin-bottom: 4px;">${edu.institution}</h3>
        <div style="font-size: 1.05rem; color: var(--accent-cyan); font-weight: 500; margin-bottom: 6px;">${edu.department}</div>
        <div style="font-size: 1.1rem; color: var(--text-main); font-weight: 600; margin-bottom: 16px;">${edu.degree}</div>
        
        <div style="display: flex; align-items: flex-start; gap: 10px; color: var(--text-muted); font-size: 0.9rem; line-height: 1.5; background: rgba(15, 23, 42, 0.8); border: 1px solid var(--border-light); padding: 14px; border-radius: var(--radius-sm);">
          <svg width="20" height="20" fill="none" stroke="var(--accent-green)" stroke-width="2" viewBox="0 0 24 24" style="flex-shrink: 0; margin-top: 2px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <div>
            <strong style="color: var(--text-main);">Campus Location:</strong><br>
            ${edu.address}
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ---------------------------------------------------------
   CONTACT FORM HANDLER
   --------------------------------------------------------- */
function renderContact() {
  const emailEl = document.getElementById('contact-email');
  const linkedinEl = document.getElementById('contact-linkedin');
  const githubEl = document.getElementById('contact-github');
  const phoneEl = document.getElementById('contact-phone');

  const p = PORTFOLIO_DATA.profile;

  if (emailEl) {
    emailEl.href = `mailto:${p.email}`;
    emailEl.textContent = p.email;
  }
  if (linkedinEl) {
    linkedinEl.href = p.linkedin;
    linkedinEl.textContent = p.linkedin.replace('https://', '');
  }
  if (githubEl) {
    githubEl.href = p.github;
    githubEl.textContent = p.github.replace('https://', '');
  }
  if (phoneEl) {
    phoneEl.href = `tel:${p.phone}`;
    phoneEl.textContent = p.phone;
  }
}

function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const statusEl = document.getElementById('form-status-msg');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();

    if (!name || !email || !message) {
      if (statusEl) {
        statusEl.style.color = '#EF4444';
        statusEl.textContent = 'Please fill out all fields before submitting.';
      }
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `Sending Message...`;
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/subhomoypanja256@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          message: message,
          _subject: `New Portfolio Message from ${name}`
        })
      });

      if (response.ok) {
        if (statusEl) {
          statusEl.style.color = 'var(--accent-green)';
          statusEl.textContent = '✓ Thank you! Your message has been sent directly to subhomoypanja256@gmail.com.';
        }
        form.reset();
      } else {
        throw new Error('Form submission failed.');
      }
    } catch (err) {
      // Fallback submit
      if (statusEl) {
        statusEl.style.color = 'var(--accent-cyan)';
        statusEl.textContent = 'Submitting message...';
      }
      form.submit();
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `Send Message`;
      }
    }
  });
}
