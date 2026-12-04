document.addEventListener('DOMContentLoaded', () => {
    initDarkMode();
    initSidebarToggle();
    initActiveLinkHighlight();
    initGalleryInteraction();
    initTyped();
    initHeroScroll();
    initProjects();
    initAboutCards();
    initSkillBars();
    if (typeof initHomeChat === 'function') {
        initHomeChat();
    }
    if (typeof AOS !== 'undefined') {
        AOS.init({ once: true });
    }
});

/**
 * Highlights the sidebar navigation link corresponding to the currently visible section.
 */
function initActiveLinkHighlight() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-item[href^="#"]'); // Only hash-based links

    const observerOptions = {
        root: null, // viewport
        threshold: 0.3, // 30% of section must be visible
        rootMargin: "-10% 0px -50% 0px" // Adjust detection zone
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from hash-based links only
                navLinks.forEach(link => link.classList.remove('active'));

                // Add active class to the corresponding link
                const id = entry.target.getAttribute('id');
                const activeLink = document.querySelector(`.nav-item[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/**
 * Initializes the collapsible sliding sidebar (open by default on desktop, 68px mini-rail when collapsed).
 */
function initSidebarToggle() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;

    let toggleBtn = document.getElementById('sidebar-toggle');
    if (!toggleBtn) {
        toggleBtn = document.createElement('button');
        toggleBtn.id = 'sidebar-toggle';
        toggleBtn.className = 'sidebar-toggle';
        toggleBtn.type = 'button';
        document.body.appendChild(toggleBtn);
    }

    // Add helpful tooltips to icon links so the collapsed mini-rail stays discoverable
    sidebar.querySelectorAll('.nav-item, .social-link').forEach(link => {
        if (!link.title) {
            const labelParts = [];
            link.childNodes.forEach(node => {
                if (node.nodeType === Node.TEXT_NODE) {
                    const txt = node.textContent.trim();
                    if (txt) labelParts.push(txt);
                }
            });
            const label = labelParts.join(' ').trim() || link.textContent.trim();
            if (label) link.title = label;
        }
    });

    const syncState = (isOpen, persist = true) => {
        document.body.classList.toggle('sidebar-open', isOpen);
        sidebar.classList.toggle('active', isOpen);
        toggleBtn.textContent = isOpen ? '✕' : '☰';
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        toggleBtn.setAttribute('aria-label', isOpen ? 'Collapse sidebar' : 'Expand sidebar');
        toggleBtn.title = isOpen ? 'Collapse sidebar' : 'Expand sidebar';
        if (persist && window.innerWidth > 768) {
            localStorage.setItem('sidebarOpen', String(isOpen));
        }
    };

    const isMobile = window.innerWidth <= 768;
    const saved = localStorage.getItem('sidebarOpen');
    const initialOpen = isMobile ? false : (saved !== null ? saved === 'true' : true);

    document.body.classList.add('sidebar-no-transition');
    syncState(initialOpen, false);
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.body.classList.remove('sidebar-no-transition');
        });
    });

    toggleBtn.addEventListener('click', () => {
        const isOpen = !document.body.classList.contains('sidebar-open');
        syncState(isOpen, true);
    });
}

/**
 * Toggles the sidebar visibility.
 */
function toggleSidebar() {
    const toggleBtn = document.getElementById('sidebar-toggle');
    if (toggleBtn) {
        toggleBtn.click();
    } else {
        const isOpen = !document.body.classList.contains('sidebar-open');
        document.body.classList.toggle('sidebar-open', isOpen);
    }
}

/**
 * Enables smooth scrolling for anchor links.
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            // Close sidebar on mobile when a link is clicked
            const sidebar = document.querySelector('.sidebar');
            if (window.innerWidth <= 768 && sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }

            if (targetSection) {
                // Scroll the window
                window.scrollTo({
                    top: targetSection.offsetTop,
                    behavior: 'smooth'
                });

                // Update URL hash without jumping
                history.pushState(null, null, targetId);
            }
        });
    });
}

/**
 * Initializes the advanced gallery hover interaction.
 */
function initGalleryInteraction() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const preview = document.getElementById('gallery-preview');
    const previewImg = preview ? preview.querySelector('img') : null;
    const previewCaption = preview ? preview.querySelector('.preview-caption') : null;
    const closeBtn = preview ? preview.querySelector('.close-btn') : null;
    const galleryGrid = document.querySelector('.gallery-grid');
    const body = document.body;

    if (!galleryItems.length || !preview) return;

    let isLocked = false;

    // Function to close preview
    const closePreview = () => {
        isLocked = false;
        preview.classList.remove('active');
        if (galleryGrid) galleryGrid.classList.remove('blurred');
        body.classList.remove('preview-active');
    };

    // Close button click
    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent bubbling
            closePreview();
        });
    }

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isLocked) {
            closePreview();
        }
    });

    galleryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent bubbling

            const img = item.querySelector('img');
            const caption = item.querySelector('.gallery-caption');
            
            if (img && previewImg) {
                previewImg.src = img.src;
            }
            if (caption && previewCaption) {
                previewCaption.textContent = caption.textContent;
            }

            // Open the view (implicitly locked until closed)
            isLocked = true;
            preview.classList.add('active');
            if (galleryGrid) galleryGrid.classList.add('blurred');
            body.classList.add('preview-active');
        });
    });
}

/**
 * Initializes Typed.js for dynamic role cycling in hero.
 */
function initTyped() {
    const typedElement = document.getElementById('typed-role');
    if (typedElement && typeof Typed !== 'undefined') {
        new Typed('#typed-role', {
            strings: ['Product Manager', 'BITSoM MBA Candidate', 'AI & Systems Builder', 'Geopolitics Analyst'],
            typeSpeed: 50,
            backSpeed: 30,
            loop: true
        });
    }
}

/**
 * Smoothly scrolls down when clicking the hero scroll indicator.
 */
function initHeroScroll() {
    const heroNav = document.querySelector('.hero-navigation');
    if (!heroNav) return;

    heroNav.addEventListener('click', () => {
        const heroSection = heroNav.closest('.hero-section');
        const nextSection = heroSection ? heroSection.nextElementSibling : null;
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

/**
 * Populates and animates skill proficiency bars from data.js.
 */
function initSkillBars() {
    const container = document.querySelector('.proficiency-bars');
    if (!container || typeof skills === 'undefined') return;

    container.innerHTML = '';
    const fills = [];

    skills.forEach(skill => {
        const row = document.createElement('div');
        row.className = 'skill-bar';
        row.innerHTML = `
            <span class="skill-name">${skill.name}</span>
            <div class="bar" role="progressbar" aria-valuenow="${skill.width}" aria-valuemin="0" aria-valuemax="100" aria-label="${skill.name}">
                <div class="fill" data-width="${skill.width}"></div>
            </div>
            <span class="level">${skill.level}</span>
        `;
        container.appendChild(row);
        fills.push(row.querySelector('.fill'));
    });

    requestAnimationFrame(() => {
        fills.forEach(fill => {
            fill.style.width = `${fill.dataset.width}%`;
        });
    });
}

/**
 * Initializes symmetric project cards.
 */
function initProjects() {
    const grid = document.querySelector('.projects-grid');
    if (!grid || typeof projects === 'undefined') return;

    grid.innerHTML = '';

    projects.forEach((project) => {
        const card = document.createElement('article');
        card.className = 'project-card';

        const hasExternalCode = project.code && project.code !== '#';
        const codeAction = hasExternalCode
            ? `<a href="${project.code}" target="_blank" rel="noopener" class="btn-small btn-small-outline">${project.codeLabel || 'Resources'} ↗</a>`
            : '';

        const metricsMarkup = Array.isArray(project.metrics) && project.metrics.length
            ? `<div class="project-metrics">${project.metrics.map(m => `<span class="metric-pill">${m}</span>`).join('')}</div>`
            : '';

        card.innerHTML = `
            <div class="project-card-header">
                <div class="project-icon-box">
                    <i class="${project.icon}"></i>
                </div>
                <div class="project-meta">
                    ${project.badge ? `<span class="project-badge">${project.badge}</span>` : ''}
                </div>
            </div>
            <h3 class="project-card-title">${project.title}</h3>
            <p class="project-card-description">${project.description}</p>
            ${metricsMarkup}
            <div class="tech-stack">
                ${project.tech.map(tech => `<span class="tech">${tech}</span>`).join('')}
            </div>
            <div class="card-actions">
                <a href="${project.demo}" class="btn-small">${project.demoLabel || 'Read Case Study'} →</a>
                ${codeAction}
            </div>
        `;
        grid.appendChild(card);
    });
}

/**
 * Initializes compact About Me cards and click-to-open detail modal.
 */
function initAboutCards() {
    const grid = document.getElementById('about-grid');
    const modal = document.getElementById('about-modal');
    if (!grid || !modal || typeof aboutAspects === 'undefined') return;

    const modalIcon = modal.querySelector('#about-modal-icon');
    const modalBadge = modal.querySelector('#about-modal-badge');
    const modalTitle = modal.querySelector('#about-modal-title');
    const modalDesc = modal.querySelector('#about-modal-desc');
    const modalList = modal.querySelector('#about-modal-list');
    const modalAction = modal.querySelector('#about-modal-action');
    const closeBtn = modal.querySelector('.about-modal-close');

    let lastFocused = null;

    const openModal = (aspect) => {
        lastFocused = document.activeElement;
        modalIcon.className = aspect.icon;
        modalBadge.textContent = aspect.badge;
        modalTitle.textContent = aspect.title;
        modalDesc.textContent = aspect.description;
        modalList.innerHTML = aspect.highlights.map(item => `<li>${item}</li>`).join('');

        if (aspect.link) {
            modalAction.href = aspect.link;
            modalAction.textContent = `${aspect.linkLabel || 'Explore'} →`;
            modalAction.style.display = 'inline-flex';
        } else {
            modalAction.style.display = 'none';
        }

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        if (closeBtn) closeBtn.focus();
    };

    const closeModal = () => {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
    };

    grid.innerHTML = '';
    aboutAspects.forEach((aspect) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'about-card about-card--compact';
        card.innerHTML = `
            <div class="about-card-header">
                <div class="project-icon-box">
                    <i class="${aspect.icon}"></i>
                </div>
                <span class="project-badge">${aspect.badge}</span>
            </div>
            <h2 class="about-card-title">${aspect.title}</h2>
            <p class="about-card-hook">${aspect.hook}</p>
            <span class="about-card-hint">Click for details →</span>
        `;
        card.addEventListener('click', () => openModal(aspect));
        grid.appendChild(card);
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/**
 * Initializes top-right theme toggle (sun in dark mode, moon in light mode).
 */
function initDarkMode() {
    const legacyBtn = document.getElementById('dark-mode-toggle');
    if (legacyBtn) legacyBtn.remove();

    let toggle = document.getElementById('theme-toggle');
    if (!toggle) {
        toggle = document.createElement('button');
        toggle.id = 'theme-toggle';
        toggle.className = 'theme-toggle';
        toggle.type = 'button';
        document.body.appendChild(toggle);
    }

    const body = document.body;
    const syncThemeUI = (isLight) => {
        body.classList.toggle('light-theme', isLight);
        // Dark mode shows ☀️ (prompt to switch to light); Light mode shows 🌙 (prompt to switch to dark)
        toggle.textContent = isLight ? '🌙' : '☀️';
        const label = isLight ? 'Switch to dark mode' : 'Switch to light mode';
        toggle.title = label;
        toggle.setAttribute('aria-label', label);
    };

    const isLightSaved = localStorage.getItem('darkMode') === 'false';
    syncThemeUI(isLightSaved);

    toggle.addEventListener('click', () => {
        const nextIsLight = !body.classList.contains('light-theme');
        localStorage.setItem('darkMode', String(!nextIsLight));
        syncThemeUI(nextIsLight);
    });
}
