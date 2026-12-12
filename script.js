/**
 * ==========================================================================
 * PERSONAL DEVELOPER PORTFOLIO - JAVASCRIPT
 * Vanilla ES6+ - Clean, Modular, Reusable & Performant
 * ==========================================================================
 */

// ==========================================================================
// 1. DATA CONFIGURATION & STATE
// ==========================================================================

/**
 * Projects Array - Filled from Phyo Myat Htoo Sint's CV
 */
const projects = [
  {
    title: "MIIT Smart Enrollment System",
    subtitle: "Mobile App & Website",
    period: "2024 - 2025",
    images: [
      "images/projects/main_building.jpg",
      "images/projects/enroll_stu.jpg",
       "images/projects/pending.jpg",
      "images/projects/form_1.jpg",
      "images/projects/form_2.jpg",
      "images/projects/id_photo.jpg",
      "images/projects/id_photoback.jpg",
      "images/projects/payment_1.jpg",
      "images/projects/payment_2.jpg",
      "images/projects/payment_3.jpg",
      "images/projects/admin_login.jpg",
      "images/projects/dashboard.jpg",
      "images/projects/old_request.jpg",
      "images/projects/payment_1.jpg",
      "images/projects/upload.jpg",
      "images/projects/stu_list.jpg",
      "images/projects/profile.jpg",
      "images/projects/graduate_stu.jpg",
      "images/projects/transcript_3.jpg",
      "images/projects/transcript_1.jpg",
      "images/projects/transcript_2.jpg",
      "images/projects/miit_register_5.png"
    ],
    description: "Designed and developed a smart enrollment system using Flutter and Firebase to streamline student registration processes. Implemented features such as user authentication, data management, and real-time database integration for efficient and secure access.",
    technologies: ["Flutter", "Firebase", "Dart", "Real-time DB", "Authentication"],
    category: "Mobile Apps",
    github: "https://github.com/Phyo-Myat-Htoo-Sint",
    demo: "",
    themeColor: "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`
  },
  {
    title: "GeoAI Flood & Landslide Early Warning",
    subtitle: "Prototype System",
    period: "2025 - 2026",
    images: [
      "images/projects/combined_hazard.jpg",
      "images/projects/flood_risk.jpg",
      "images/projects/landslide_risk.jpg",
      "images/projects/estimated.jpg",
      "images/projects/tele_alert.jpg",
      "images/projects/deploy_app.jpg",
      "images/projects/lighting_geo.jpg",
    ],
    description: " Developed a prototype geospatial system that combines satellite imagery, Digital Elevation Models (DEMs), and rainfall data to identify flood- and landslide-prone areas. Designed to demonstrate how automated risk maps can support early warning and disaster mitigation workflows.",
    technologies: ["Python", "GeoAI", "Satellite Imagery", "Risk Mapping", "Geospatial"],
    category: "AI / Machine Learning",
    github: "https://github.com/Phyo-Myat-Htoo-Sint",
    demo: "",
    themeColor: "linear-gradient(135deg, #0284c7 0%, #10b981 100%)",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>`
  },
  {
    title: "Cosmetic UI page",
    subtitle: "Interactive Web Portal",
    period: "2025 - 2026",
    image: "images/projects/cosmetic_website.png",
    description: "Luxury cosmetic and skincare e-commerce UI/UX design created in Figma, featuring interactive prototypes, product showcases, and clean editorial layouts.",
    github: "https://github.com/Phyo-Myat-Htoo-Sint",
    demo: "",
    themeColor: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>`
  },
 
  {
    title: "Vacuum Cleaner",
    subtitle: "Hardware & Automation",
    period: "2024 - 2025",
    image: "images/projects/vacuum.png", // e.g. "images/projects/translator_ui.png"
    description: "Developed vacuum cleaner system using sensors and microcontroller technology. The system detects hand movement and activates drying automatically, improving hygiene and energy efficiency.",
    technologies: ["Hardware", "Infrared Sensors", "Microcontroller", "Automation", "Energy Saving"],
    category: "Hardware & Tools",
    demo: "",
    themeColor: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
    icon: `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"></path><path d="m4 14 6-6 2-3"></path><path d="M2 5h12"></path><path d="M7 2h1"></path><path d="m22 22-5-10-5 10"></path><path d="M14 18h6"></path></svg>`
  },
  
];

/**
 * Skills Data Structure - Synced with user's proficiency
 */
const skillsData = [
  {
    category: "Programming Languages",
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    skills: [
      { name: "Dart", level: 85, experience: "Proficient" },
      { name: "Python", level: 60, experience: "Intermediate" },
      { name: "Java", level: 60, experience: "Intermediate" }
    ]
  },
  {
    category: "Mobile & Web",
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
    skills: [
      { name: "Flutter", level: 85, experience: "Proficient" },
      { name: "HTML5", level: 85, experience: "Proficient" },
      { name: "CSS", level: 70, experience: "Intermediate" }
    ]
  },
  {
    category: "Backend",
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
    skills: [
      { name: "Python", level: 70, experience: "Intermediate" },
      { name: "Django", level: 70, experience: "Intermediate" }
    ]
  },
  {
    category: "Database & Tools",
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
    skills: [
      { name: "Firebase", level: 82, experience: "Proficient" },
      { name: "MySQL", level: 75, experience: "Intermediate" },
      { name: "Git & GitHub", level: 75, experience: "Intermediate" },
      { name: "VS Code", level: 95, experience: "Expert" }
    ]
  },
  {
    category: "Soft Skills",
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
    skills: [
      { name: "Critical Thinking", level: 80, experience: "Proficient" },
      { name: "Team Collaboration", level: 95, experience: "Advanced" },
      { name: "Problem Solving", level: 88, experience: "Proficient" }
    ]
  }
];

// App State
let currentProjectCategory = 'All';
let currentSkillCategory = 'All';

// ==========================================================================
// 2. THEME SWITCHER (Dark / Light Mode)
// ==========================================================================

function initTheme() {
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('portfolio-theme', newTheme);
  
  showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} theme`);
}

// ==========================================================================
// 3. NAVIGATION & SCROLL HIGHLIGHTING
// ==========================================================================

function initNavigation() {
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.querySelector('.navbar');

  // Mobile menu toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.style.boxShadow = 'var(--nav-shadow)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });

  // Active section highlighting using IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));
}

// ==========================================================================
// 4. SKILLS SECTION RENDERING
// ==========================================================================

function initSkills() {
  const filterContainer = document.getElementById('skills-filter-container');
  const skillsContainer = document.getElementById('skills-grid-container');
  if (!skillsContainer) return;

  // Render Skill Category Filter Buttons
  if (filterContainer) {
    const categories = ['All', ...skillsData.map(c => c.category)];
    filterContainer.innerHTML = categories.map(cat => `
      <button class="filter-btn ${cat === currentSkillCategory ? 'active' : ''}" data-skill-cat="${cat}">
        ${cat}
      </button>
    `).join('');

    filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSkillCategory = btn.getAttribute('data-skill-cat');
        renderSkills();
      });
    });
  }

  renderSkills();
}

/**
 * Reusable function to render skills cards dynamically
 */
function renderSkills() {
  const container = document.getElementById('skills-grid-container');
  if (!container) return;

  const filteredCategories = currentSkillCategory === 'All'
    ? skillsData
    : skillsData.filter(c => c.category === currentSkillCategory);

  container.innerHTML = filteredCategories.map(cat => `
    <div class="skill-category-card reveal">
      <div class="category-header">
        <h3 class="category-title">
          ${cat.icon}
          <span>${cat.category}</span>
        </h3>
        <span class="category-badge">${cat.skills.length} Skills</span>
      </div>
      <div class="skills-items-list">
        ${cat.skills.map(skill => `
          <div class="skill-item">
            <div class="skill-info">
              <span>${skill.name}</span>
              <span class="skill-level-text">${skill.experience} (${skill.level}%)</span>
            </div>
            <div class="skill-progress-track">
              <div class="skill-progress-bar" style="width: ${skill.level}%;"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  initScrollReveal();
}

// ==========================================================================
// 5. PROJECTS PORTFOLIO (FILLED ONLY WITH REAL CV PROJECTS)
// ==========================================================================

function initProjects() {
  const filterContainer = document.getElementById('projects-filter-container');
  if (filterContainer) {
    filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentProjectCategory = btn.getAttribute('data-category');
        renderProjects();
      });
    });
  }

  renderProjects();
}

/**
 * Renders ONLY the user's completed projects from CV.
 * Zero empty placeholders, zero "Coming Soon" cards as requested.
 */
function renderProjects() {
  const gridContainer = document.getElementById('projects-grid');
  if (!gridContainer) return;

  gridContainer.innerHTML = '';

  const filteredProjects = currentProjectCategory === 'All'
    ? projects
    : projects.filter(p => p.category === currentProjectCategory);

  if (filteredProjects.length > 0) {
    filteredProjects.forEach((proj, idx) => {
      gridContainer.appendChild(createProjectCardElement(proj, idx));
    });
  } else {
    gridContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1.5rem; background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: var(--radius-lg);">
        <p style="color: var(--text-muted); font-size: 1rem;">No projects found in category "<strong>${currentProjectCategory}</strong>".</p>
      </div>
    `;
  }

  initScrollReveal();
}

/**
 * Helper to create fallback preview markup when an image is unavailable
 */
function buildProjectFallbackMarkup(project) {
  return `
    <div class="project-image-fallback" style="display: flex; background: ${project.themeColor || 'var(--accent-gradient)'};">
      <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 1rem; text-align: center;">
        ${project.icon || ''}
        <span style="font-family: var(--font-mono); font-size: 0.8rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; opacity: 0.95;">${project.subtitle || project.category}</span>
      </div>
    </div>
  `;
}

/**
 * Creates DOM node for completed project in clean 3rd-photo card style;
 * clicking the zoom-in arrow (or card header) opens the 4th-photo UI gallery modal.
 */
function createProjectCardElement(project) {
  const card = document.createElement('article');
  card.className = 'project-card reveal';

  const techBadges = (project.technologies || [])
    .map(t => `<span class="tech-badge">${t}</span>`)
    .join('');

  const githubLink = project.github
    ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link-btn" title="View GitHub Profile / Repository">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
        <span>GitHub</span>
       </a>`
    : '';

  const demoLink = project.demo
    ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="project-link-btn" title="Live Preview">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        <span>Live Demo</span>
       </a>`
    : '';

  // Collect all valid UI images whether stored in project.images[] or project.image
  const galleryImages = Array.isArray(project.images) && project.images.length > 0
    ? project.images.map(src => (typeof src === 'string' ? src.trim() : '')).filter(Boolean)
    : (project.image && project.image.trim() ? [project.image.trim()] : []);

  const fallbackMarkup = buildProjectFallbackMarkup(project);
  const hasGallery = galleryImages.length > 0;
  const hasMultiple = galleryImages.length > 1;
  const isMobileApp = project.category === 'Mobile Apps';

  const dotsHTML = hasMultiple
    ? `<div class="slider-dots">${galleryImages.map((_, i) => `<div class="slider-dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>`).join('')}</div>`
    : '';

  const zoomControlsHTML = hasGallery
    ? `
      <button type="button" class="slider-count-pill" aria-label="Zoom in to view UI photos">
        <span>${hasMultiple ? `1 / ${galleryImages.length}` : 'View UI'}</span>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>
      </button>
    `
    : '';

  const arrowControlsHTML = hasMultiple
    ? `
      <button type="button" class="slider-arrow prev" aria-label="Previous screen">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <button type="button" class="slider-arrow next" aria-label="Next screen">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>
      ${dotsHTML}
    `
    : '';

  let mediaHTML = fallbackMarkup;

  if (hasMultiple) {
    const slidesHTML = galleryImages.map((src, idx) => {
      const imgTag = `
        <img
          src="${src}"
          alt="${project.title} UI Preview ${idx + 1}"
          loading="lazy"
          onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='block';"
        />
        <div class="slide-fallback-slot" style="display: none;">${fallbackMarkup}</div>
      `;

      return `
        <div class="project-slider-slide ${isMobileApp ? 'is-mobile-slide' : ''}">
          ${isMobileApp
            ? `<div class="card-phone-frame">
                 <div class="card-phone-notch"></div>
                 <div class="card-phone-screen">${imgTag}</div>
               </div>`
            : imgTag
          }
        </div>
      `;
    }).join('');

    mediaHTML = `
      <div class="project-slider-wrapper">
        <div class="project-slider-track">
          ${slidesHTML}
        </div>
      </div>
    `;
  } else if (galleryImages.length === 1) {
    mediaHTML = `
      <img
        src="${galleryImages[0]}"
        alt="${project.title} Preview"
        class="project-card-image clickable-preview"
        loading="lazy"
        onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='block';"
      />
      <div class="single-fallback-slot" style="display: none;">${fallbackMarkup}</div>
    `;
  }

  card.innerHTML = `
    <div class="project-image-box ${hasGallery ? 'has-gallery' : ''}">
      ${mediaHTML}
      ${zoomControlsHTML}
      ${arrowControlsHTML}
      <span class="project-category-tag">${project.category || 'Engineering'}</span>
      <span class="project-period-badge">${project.period || ''}</span>
    </div>
    <div class="project-content">
      <h3 class="project-title">${project.title}</h3>
      <p class="project-description">${project.description || 'Project details from CV.'}</p>
      <div class="project-tech-stack">${techBadges}</div>
      <div class="project-links">
        ${githubLink}
        ${demoLink}
      </div>
    </div>
  `;

  if (hasGallery) {
    const imageBox = card.querySelector('.project-image-box');
    const track = card.querySelector('.project-slider-track');
    const zoomBtn = card.querySelector('.slider-count-pill');
    const prevBtn = card.querySelector('.slider-arrow.prev');
    const nextBtn = card.querySelector('.slider-arrow.next');
    const dots = card.querySelectorAll('.slider-dot');
    let currentIndex = 0;

    const updateSlider = () => {
      if (track) {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
      }
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
      if (zoomBtn && hasMultiple) {
        const label = zoomBtn.querySelector('span');
        if (label) label.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
      }
    };

    if (hasMultiple && nextBtn && prevBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIndex = (currentIndex + 1) % galleryImages.length;
        updateSlider();
      });

      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        updateSlider();
      });

      dots.forEach((dot, index) => {
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          currentIndex = index;
          updateSlider();
        });
      });
    }

    if (zoomBtn) {
      zoomBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openProjectGallery(project, galleryImages, currentIndex);
      });
    }

    if (imageBox) {
      imageBox.addEventListener('click', () => {
        openProjectGallery(project, galleryImages, currentIndex);
      });
    }
  }

  return card;
}

// ==========================================================================
// LIGHTBOX UI GALLERY MODAL
// ==========================================================================

let galleryState = {
  project: null,
  images: [],
  index: 0
};

function ensurePhoneGalleryStyles() {
  if (document.getElementById('miit-phone-gallery-styles')) return;
  const style = document.createElement('style');
  style.id = 'miit-phone-gallery-styles';
  style.textContent = `
    /* Contact Centered Card Fallback */
    .contact-center-wrapper {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 100%;
      margin: 0 auto;
    }

    /* Project Card Header & Slider Controls */
    .project-image-box {
      height: 220px;
      overflow: hidden;
    }
    .project-image-box.has-gallery {
      cursor: zoom-in;
    }
    .project-slider-wrapper {
      position: relative;
      width: 100%;
      height: 100%;
      max-height: 220px;
      overflow: hidden;
      background-color: var(--bg-surface-elevated);
    }
    .project-slider-track {
      display: flex;
      flex-direction: row;
      flex-wrap: nowrap;
      width: 100%;
      height: 100%;
      max-height: 220px;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .project-slider-slide {
      width: 100%;
      min-width: 100%;
      height: 100%;
      max-height: 220px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      cursor: zoom-in;
    }
    .project-slider-slide img,
    .project-slider-track img {
      width: 100%;
      height: 100%;
      max-height: 220px;
      flex-shrink: 0;
      object-fit: contain;
      object-position: center;
      display: block;
    }
    .project-card-image.clickable-preview {
      cursor: zoom-in;
    }
    .slider-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(8, 12, 21, 0.78);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.22);
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      z-index: 10;
      backdrop-filter: blur(6px);
      transition: all 0.2s ease;
    }
    .slider-arrow:hover {
      background: var(--accent-primary);
      transform: translateY(-50%) scale(1.08);
    }
    .slider-arrow.prev { left: 10px; }
    .slider-arrow.next { right: 10px; }
    .slider-count-pill {
      position: absolute;
      top: 1rem;
      right: 1rem;
      z-index: 10;
      background: rgba(8, 12, 21, 0.78);
      border: 1px solid rgba(255, 255, 255, 0.16);
      color: #ffffff;
      font-family: var(--font-mono, monospace);
      font-size: 0.72rem;
      font-weight: 600;
      padding: 0.25rem 0.6rem;
      border-radius: 6px;
      backdrop-filter: blur(6px);
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      cursor: pointer;
      transition: background 0.2s ease;
    }
    .slider-count-pill:hover {
      background: var(--accent-primary);
    }
    .slider-dots {
      position: absolute;
      bottom: 10px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 6px;
      z-index: 10;
      background: rgba(8, 12, 21, 0.68);
      padding: 5px 9px;
      border-radius: 12px;
      backdrop-filter: blur(6px);
      max-width: calc(100% - 2rem);
      overflow: hidden;
    }
    .slider-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.45);
      cursor: pointer;
      flex-shrink: 0;
      transition: all 0.2s ease;
    }
    .slider-dot.active {
      background: #ffffff;
      transform: scale(1.25);
    }

    /* Card Slider Mini Phone Mockup */
    .project-slider-slide.is-mobile-slide {
      background: radial-gradient(circle at center, rgba(79, 70, 229, 0.14), rgba(15, 23, 42, 0.25));
      padding: 0.65rem 0;
    }
    .card-phone-frame {
      position: relative;
      width: 102px !important;
      height: 194px !important;
      border-radius: 16px !important;
      padding: 6px 5px 8px !important;
      background: #0f172a !important;
      border: 2px solid rgba(255, 255, 255, 0.22) !important;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35) !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      overflow: hidden !important;
      flex-shrink: 0 !important;
      box-sizing: border-box !important;
    }
    .card-phone-notch {
      width: 32px;
      height: 4px;
      border-radius: 999px;
      background: #334155;
      margin-bottom: 4px;
      flex-shrink: 0;
    }
    .card-phone-screen {
      width: 100% !important;
      flex: 1 1 0% !important;
      min-height: 0 !important;
      background: #ffffff !important;
      border-radius: 10px !important;
      overflow: hidden !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    .card-phone-screen img {
      width: 100% !important;
      height: 100% !important;
      max-height: none !important;
      object-fit: contain !important;
      object-position: center !important;
      display: block !important;
    }

    /* Gallery Lightbox Modal */
    #gallery-modal .gallery-modal-dialog {
      max-width: 900px;
      width: 100%;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    #gallery-modal .gallery-modal-dialog.is-mobile-gallery {
      max-width: 680px;
    }
    #gallery-modal .gallery-modal-subtitle {
      font-family: var(--font-mono, monospace);
      font-size: 0.8rem;
      color: var(--accent-cyan, #06b6d4);
    }
    #gallery-modal .gallery-modal-body {
      padding: 1.25rem 1.5rem 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      flex: 1 1 auto;
      min-height: 0;
      overflow: hidden;
    }
    #gallery-modal .gallery-stage {
      position: relative;
      width: 100%;
      height: 460px;
      max-height: 62vh;
      flex-shrink: 0;
      background: var(--bg-surface-elevated);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md, 12px);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: 0.75rem;
    }
    #gallery-modal .gallery-stage img {
      max-width: 100%;
      max-height: 100%;
      width: auto;
      height: auto;
      object-fit: contain;
      border-radius: 6px;
    }
    #gallery-modal .gallery-counter {
      text-align: center;
      font-family: var(--font-mono, monospace);
      font-size: 0.82rem;
      color: var(--text-muted);
      flex-shrink: 0;
    }
    #gallery-modal .gallery-thumbs-row {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 0.6rem;
    }
    #gallery-modal .gallery-thumb-btn {
      width: 72px;
      height: 50px;
      border-radius: 6px;
      overflow: hidden;
      border: 2px solid var(--border-color);
      background: var(--bg-surface-elevated);
      padding: 0;
      opacity: 0.65;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    #gallery-modal .gallery-thumb-btn.active,
    #gallery-modal .gallery-thumb-btn:hover {
      opacity: 1;
      border-color: var(--accent-cyan);
    }
    #gallery-modal .gallery-thumb-btn img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
    .gallery-thumb-num {
      width: 100%;
      height: 100%;
      align-items: center;
      justify-content: center;
      font-family: var(--font-mono, monospace);
      font-size: 0.85rem;
      font-weight: 700;
      color: var(--text-primary);
    }

    /* Lightbox Vertical Phone Frame Showcase (MIIT Mobile UI) */
    #gallery-modal .gallery-phone-stack {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      gap: 2.75rem !important;
      padding: 1.75rem 1rem 2.25rem !important;
      width: 100% !important;
      background: var(--bg-surface-elevated, #f1f5f9);
      border: 1px solid var(--border-color, rgba(15, 23, 42, 0.1));
      border-radius: 12px;
      max-height: 66vh;
      overflow-y: auto !important;
      overflow-x: hidden !important;
      box-sizing: border-box;
      flex: 1 1 auto;
      min-height: 0;
    }
    #gallery-modal .gallery-phone-item {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      gap: 0.75rem !important;
      width: 100% !important;
      flex-shrink: 0 !important;
    }
    #gallery-modal .phone-screen-caption {
      font-family: var(--font-mono, monospace);
      font-size: 0.78rem;
      font-weight: 600;
      color: var(--accent-cyan, #0284c7);
      background: var(--bg-surface, #ffffff);
      border: 1px solid var(--border-color, rgba(15, 23, 42, 0.12));
      padding: 0.25rem 0.85rem;
      border-radius: 999px;
      white-space: nowrap;
    }
    #gallery-modal .phone-frame {
      width: 280px !important;
      max-width: 100% !important;
      height: 580px !important;
      padding: 12px 10px 14px !important;
      border-radius: 36px !important;
      background: linear-gradient(145deg, #1e293b 0%, #0f172a 100%) !important;
      border: 2px solid rgba(148, 163, 184, 0.35) !important;
      box-shadow: 0 22px 45px rgba(2, 6, 23, 0.35), inset 0 0 0 1px rgba(255, 255, 255, 0.08) !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      gap: 8px !important;
      flex-shrink: 0 !important;
      box-sizing: border-box !important;
    }
    #gallery-modal .phone-frame-notch {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 6px !important;
      height: 10px !important;
      flex-shrink: 0 !important;
    }
    #gallery-modal .phone-frame-speaker {
      width: 44px;
      height: 4px;
      border-radius: 999px;
      background: #334155;
      display: block;
    }
    #gallery-modal .phone-frame-camera {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #38bdf8;
      opacity: 0.65;
      display: block;
    }
    #gallery-modal .phone-frame-screen {
      width: 100% !important;
      flex: 1 1 0% !important;
      min-height: 0 !important;
      background: #ffffff !important;
      border-radius: 24px !important;
      overflow: hidden !important;
      border: 1px solid rgba(15, 23, 42, 0.12) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
    #gallery-modal .phone-frame-screen img {
      width: 100% !important;
      height: 100% !important;
      object-fit: contain !important;
      object-position: center !important;
      display: block !important;
    }
    #gallery-modal .phone-frame-missing {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      padding: 1rem;
      text-align: center;
      color: #475569;
      font-family: var(--font-mono, monospace);
      font-size: 0.78rem;
      word-break: break-all;
    }
    #gallery-modal .phone-frame-home {
      width: 84px !important;
      height: 4px !important;
      border-radius: 999px !important;
      background: rgba(255, 255, 255, 0.35) !important;
      margin-top: 2px !important;
      flex-shrink: 0 !important;
    }
    @media (max-width: 480px) {
      #gallery-modal .phone-frame {
        width: 240px !important;
        height: 495px !important;
        border-radius: 30px !important;
        padding: 10px 8px 12px !important;
      }
      #gallery-modal .phone-frame-screen {
        border-radius: 20px !important;
      }
      #gallery-modal .gallery-phone-stack {
        gap: 2.25rem !important;
        padding: 1.25rem 0.5rem 1.5rem !important;
      }
    }
  `;
  document.head.appendChild(style);
}

function initGalleryModal() {
  ensurePhoneGalleryStyles();
  const modal = document.getElementById('gallery-modal');
  const closeBtn = document.getElementById('gallery-close-btn');
  const prevBtn = document.getElementById('gallery-prev-btn');
  const nextBtn = document.getElementById('gallery-next-btn');

  if (!modal) return;

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (galleryState.images.length <= 1) return;
      galleryState.index = (galleryState.index - 1 + galleryState.images.length) % galleryState.images.length;
      renderGalleryStage();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (galleryState.images.length <= 1) return;
      galleryState.index = (galleryState.index + 1) % galleryState.images.length;
      renderGalleryStage();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && galleryState.images.length > 1) {
      galleryState.index = (galleryState.index - 1 + galleryState.images.length) % galleryState.images.length;
      renderGalleryStage();
    }
    if (e.key === 'ArrowRight' && galleryState.images.length > 1) {
      galleryState.index = (galleryState.index + 1) % galleryState.images.length;
      renderGalleryStage();
    }
  });
}

function openProjectGallery(project, images, startIndex = 0) {
  ensurePhoneGalleryStyles();
  const modal = document.getElementById('gallery-modal');
  const cleanImages = (images || []).map(src => (typeof src === 'string' ? src.trim() : '')).filter(Boolean);
  if (!modal || cleanImages.length === 0) return;

  galleryState = {
    project,
    images: cleanImages,
    index: startIndex
  };

  const titleEl = document.getElementById('gallery-modal-title');
  const subtitleEl = document.getElementById('gallery-modal-subtitle');
  const prevBtn = document.getElementById('gallery-prev-btn');
  const nextBtn = document.getElementById('gallery-next-btn');

  const categoryLabel = project.category || project.subtitle || 'Project';
  if (titleEl) titleEl.textContent = project.title;
  if (subtitleEl) subtitleEl.textContent = project.period ? `${categoryLabel} · ${project.period}` : categoryLabel;

  const isMobileStack = project.category === 'Mobile Apps' && cleanImages.length > 1;
  const dialogEl = modal.querySelector('.gallery-modal-dialog');
  if (dialogEl) dialogEl.classList.toggle('is-mobile-gallery', isMobileStack);
  if (prevBtn) prevBtn.style.display = (!isMobileStack && cleanImages.length > 1) ? 'flex' : 'none';
  if (nextBtn) nextBtn.style.display = (!isMobileStack && cleanImages.length > 1) ? 'flex' : 'none';

  renderGalleryStage();
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Scroll the selected screen into view if user clicked a specific slide
  if (isMobileStack && startIndex > 0) {
    requestAnimationFrame(() => {
      const targetFrame = modal.querySelector(`.gallery-phone-item[data-screen-index="${startIndex}"]`);
      if (targetFrame) {
        targetFrame.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }
}

function renderGalleryStage() {
  const modalBody = document.querySelector('#gallery-modal .gallery-modal-body');
  const stageEl = document.querySelector('#gallery-modal .gallery-stage');
  const mainImg = document.getElementById('gallery-main-img');
  const counterEl = document.getElementById('gallery-counter');
  const thumbsRow = document.getElementById('gallery-thumbs-row');
  const { project, images, index } = galleryState;

  const isMobileStack = project && project.category === 'Mobile Apps' && images.length > 1;

  // Clean up any existing phone stack container
  let phoneStack = modalBody ? modalBody.querySelector('.gallery-phone-stack') : null;

  if (isMobileStack && modalBody) {
    if (stageEl) stageEl.style.display = 'none';
    if (thumbsRow) thumbsRow.style.display = 'none';

    if (!phoneStack) {
      phoneStack = document.createElement('div');
      phoneStack.className = 'gallery-phone-stack';
      modalBody.insertBefore(phoneStack, counterEl || null);
    }
    phoneStack.style.display = 'flex';

    phoneStack.innerHTML = images.map((src, i) => `
      <div class="gallery-phone-item" data-screen-index="${i}">
        <div class="phone-screen-caption">Screen ${i + 1} of ${images.length}</div>
        <div class="phone-frame">
          <div class="phone-frame-notch" aria-hidden="true">
            <span class="phone-frame-speaker"></span>
            <span class="phone-frame-camera"></span>
          </div>
          <div class="phone-frame-screen">
            <img
              src="${src}"
              alt="${project.title} Mobile UI Screen ${i + 1}"
              loading="lazy"
              onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.style.display='flex';"
            />
            <div class="phone-frame-missing" style="display: none;">
              <span>Screen ${i + 1}</span>
              <code>${src}</code>
            </div>
          </div>
          <div class="phone-frame-home" aria-hidden="true"></div>
        </div>
      </div>
    `).join('');

    if (counterEl) {
      counterEl.textContent = `${images.length} Mobile UI Screens · Scroll vertically to view all`;
    }
    return;
  }

  // Standard single-stage lightbox mode (non-mobile or single-image projects)
  if (phoneStack) {
    phoneStack.remove();
    phoneStack = null;
  }
  if (stageEl) stageEl.style.display = 'flex';
  if (thumbsRow) thumbsRow.style.display = 'flex';

  // Remove any previous error fallback notice inside stage
  const existingNotice = stageEl ? stageEl.querySelector('.gallery-missing-notice') : null;
  if (existingNotice) existingNotice.remove();

  if (mainImg) {
    mainImg.style.display = 'block';
    mainImg.onerror = () => {
      mainImg.style.display = 'none';
      if (stageEl && !stageEl.querySelector('.gallery-missing-notice')) {
        const notice = document.createElement('div');
        notice.className = 'gallery-missing-notice';
        notice.innerHTML = `
          <div style="display: flex; flex-direction: column; align-items: center; gap: 0.75rem; text-align: center; padding: 1.5rem; color: var(--text-secondary);">
            <div style="width: 56px; height: 56px; border-radius: 14px; background: var(--bg-surface); border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center; color: var(--accent-cyan);">
              ${project.icon || ''}
            </div>
            <div style="font-weight: 700; font-size: 1rem; color: var(--text-primary);">${project.title} — Screen ${index + 1}</div>
            <div style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-muted);">Place image at: <code>${images[index]}</code></div>
          </div>
        `;
        stageEl.appendChild(notice);
      }
    };
    mainImg.src = images[index];
    mainImg.alt = `${project.title} UI Preview ${index + 1}`;
  }

  if (counterEl) {
    counterEl.textContent = `UI Screen ${index + 1} of ${images.length}`;
  }

  if (thumbsRow) {
    if (images.length > 1) {
      thumbsRow.innerHTML = images.map((src, i) => `
        <button type="button" class="gallery-thumb-btn ${i === index ? 'active' : ''}" data-gindex="${i}" aria-label="View screen ${i + 1}">
          <img src="${src}" alt="${project.title} thumb ${i + 1}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <span class="gallery-thumb-num" style="display: none;">${i + 1}</span>
        </button>
      `).join('');

      thumbsRow.querySelectorAll('.gallery-thumb-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          galleryState.index = Number(btn.getAttribute('data-gindex'));
          renderGalleryStage();
        });
      });
    } else {
      thumbsRow.innerHTML = '';
    }
  }
}

// ==========================================================================
// 6. CONTACT FORM & ACTIONS
// ==========================================================================

function initContact() {
  const contactForm = document.getElementById('contact-form');
  const statusMessage = document.getElementById('contact-status-message');
  const copyEmailBtn = document.getElementById('copy-email-btn');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('phyomyathtoosint@gmail.com').then(() => {
        showToast('Email address copied to clipboard!');
      });
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        if (statusMessage) {
          statusMessage.className = 'form-status-message error';
          statusMessage.textContent = 'Please fill in all required fields.';
        }
        return;
      }

      const mailtoUrl = `mailto:phyomyathtoosint@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact from ' + name)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      
      if (statusMessage) {
        statusMessage.className = 'form-status-message success';
        statusMessage.textContent = 'Thank you! Your message has been prepared. Opening your email client...';
      }

      showToast('Message sent! Opening email client...');

      setTimeout(() => {
        window.location.href = mailtoUrl;
        contactForm.reset();
      }, 800);
    });
  }
}

// ==========================================================================
// 7. SCROLL REVEAL & COMMON UTILITIES
// ==========================================================================

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

function initFooter() {
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  const scrollTopBtn = document.getElementById('scroll-top-btn');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

function showToast(message) {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-cyan)" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ==========================================================================
// 8. APP INITIALIZATION
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initSkills();
  initProjects();
  initGalleryModal();
  initContact();
  initFooter();
  initScrollReveal();
});
