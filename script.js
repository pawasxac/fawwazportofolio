/* ============================================================
   PAWAS — PORTFOLIO JAVASCRIPT
   Interactivity: Navbar, Mobile Menu, Project Filter,
   Project Modal, Scroll Reveal, Dashboard Animation,
   Active Nav Links
   ============================================================ */

'use strict';

// ============================================================
// PROJECT DATA
// ============================================================
const projects = [
    {
        id: 1,
        num: '01',
        title: 'Laravel Dockerization',
        description:
            'Containerizing a Laravel application using Docker and Docker Compose to ' +
            'create a consistent and portable development environment across different machines.',
        technologies: ['Laravel', 'Docker', 'Docker Compose', 'MySQL'],
        categories: ['cloud', 'devops'],
    },
    {
        id: 2,
        num: '02',
        title: 'Laravel + Redis Caching',
        description:
            'Implementing Redis as a caching layer for Laravel applications to improve ' +
            'application performance and reduce unnecessary database operations.',
        technologies: ['Laravel', 'Redis', 'Docker'],
        categories: ['cloud', 'devops'],
    },
    {
        id: 3,
        num: '03',
        title: 'CI/CD with GitHub Actions',
        description:
            'Building an automated CI/CD workflow that handles application builds and ' +
            'Docker image delivery through GitHub Actions on every push to the main branch.',
        technologies: ['GitHub', 'GitHub Actions', 'Docker', 'Docker Hub'],
        categories: ['devops', 'cloud'],
    },
    {
        id: 4,
        num: '04',
        title: 'Docker Hub Deployment',
        description:
            'Building and publishing container images to Docker Hub as part of a ' +
            'container-based deployment workflow integrated with CI/CD pipelines.',
        technologies: ['Docker', 'Docker Hub', 'GitHub Actions'],
        categories: ['devops', 'cloud'],
    },
    {
        id: 5,
        num: '05',
        title: 'Ubuntu Server',
        description:
            'Setting up and managing an Ubuntu-based server environment for hosting ' +
            'and deploying web applications, including user management and SSH configuration.',
        technologies: ['Ubuntu', 'Linux', 'SSH', 'Server'],
        categories: ['infrastructure', 'cloud'],
    },
    {
        id: 6,
        num: '06',
        title: 'Nginx Web Server',
        description:
            'Configuring Nginx as a web server and reverse proxy for Laravel-based ' +
            'applications, handling SSL termination and request routing.',
        technologies: ['Nginx', 'Linux', 'Laravel'],
        categories: ['infrastructure', 'web'],
    },
    {
        id: 7,
        num: '07',
        title: 'Cloudflare Tunnel',
        description:
            'Connecting private infrastructure to the public internet using Cloudflare Tunnel ' +
            'without directly exposing server ports or public IP addresses.',
        technologies: ['Cloudflare', 'Cloudflare Tunnel', 'Linux'],
        categories: ['cloud', 'infrastructure'],
    },
    {
        id: 8,
        num: '08',
        title: 'Proxmox Virtualization',
        description:
            'Creating and managing virtual machines for server, development, and ' +
            'infrastructure experiments using Proxmox VE as the hypervisor platform.',
        technologies: ['Proxmox', 'Virtual Machine', 'Ubuntu', 'Linux'],
        categories: ['infrastructure', 'cloud'],
    },
    {
        id: 9,
        num: '09',
        title: 'Load Balancing',
        description:
            'Exploring load balancing concepts to distribute incoming application traffic ' +
            'across multiple web server instances using Nginx as the load balancer.',
        technologies: ['Nginx', 'Linux', 'Load Balancing', 'Server'],
        categories: ['infrastructure', 'cloud'],
    },
    {
        id: 10,
        num: '10',
        title: 'Full Cloud Deployment',
        description:
            'An end-to-end deployment environment combining application development, ' +
            'containerization, caching, CI/CD, web server configuration, and cloud ' +
            'networking — bringing all learned skills together into one working system.',
        technologies: [
            'Laravel', 'Docker', 'MySQL', 'Redis', 'Nginx',
            'GitHub Actions', 'Docker Hub', 'Cloudflare', 'Ubuntu',
        ],
        categories: ['cloud', 'devops', 'infrastructure'],
    },
];

// ============================================================
// REDUCED MOTION PREFERENCE
// ============================================================
const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

// ============================================================
// SCROLL REVEAL — IntersectionObserver
// ============================================================
let revealObserver;

function initScrollReveal() {
    if (prefersReducedMotion) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
        return;
    }

    revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// Re-observe elements (e.g., after project cards are rendered)
function observeNewRevealElements(container) {
    if (!revealObserver) return;
    container.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// ============================================================
// RENDER PROJECTS
// ============================================================
function renderProjects(filter = 'all') {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = filter === 'all'
        ? projects
        : projects.filter(p => p.categories.includes(filter));

    if (filtered.length === 0) {
        const empty = document.createElement('p');
        empty.style.cssText = 'color:rgba(31,21,12,0.45);font-size:.875rem;grid-column:1/-1;padding:20px 0';
        empty.textContent = 'No projects found for this category.';
        grid.appendChild(empty);
        return;
    }

    filtered.forEach((project, index) => {
        const delay = Math.min(index * 0.06, 0.3);

        // Build tag HTML
        const techHTML = project.technologies
            .map(t => `<span class="tag tag-light">${t}</span>`)
            .join('');

        const card = document.createElement('article');
        card.className = 'project-card reveal';
        card.setAttribute('role', 'listitem');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `${project.title} — click to view details`);
        card.style.transitionDelay = `${delay}s`;

        card.innerHTML = `
            <div class="project-card-num">${project.num}</div>
            <h3 class="project-card-title">${project.title}</h3>
            <p class="project-card-desc">${project.description}</p>
            <div class="project-card-stack" aria-label="Technologies">${techHTML}</div>
            <div class="project-card-cta">
                View Details <span aria-hidden="true">→</span>
            </div>
        `;

        const openFn = () => openModal(project.id - 1);
        card.addEventListener('click', openFn);
        card.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openFn();
            }
        });

        grid.appendChild(card);
    });

    // Trigger reveals for new cards
    if (prefersReducedMotion) {
        grid.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    } else {
        setTimeout(() => observeNewRevealElements(grid), 30);
    }
}

// ============================================================
// PROJECT FILTER
// ============================================================
function initProjectFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            renderProjects(filter);
        });
    });
}

// ============================================================
// PROJECT MODAL
// ============================================================
let lastFocusedElement = null;

function openModal(index) {
    const project = projects[index];
    if (!project) return;

    lastFocusedElement = document.activeElement;

    // Populate modal
    document.getElementById('modal-num-el').textContent   = project.num;
    document.getElementById('modal-title-el').textContent = project.title;
    document.getElementById('modal-desc-el').textContent  = project.description;

    document.getElementById('modal-tags-el').innerHTML = project.technologies
        .map(t => `<span class="tag">${t}</span>`)
        .join('');

    document.getElementById('modal-cats-el').innerHTML = project.categories
        .map(c => `<span class="cat-badge">${c.charAt(0).toUpperCase() + c.slice(1)}</span>`)
        .join('');

    // Open overlay
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Focus close button
    setTimeout(() => {
        const closeBtn = document.getElementById('modal-close-btn');
        if (closeBtn) closeBtn.focus();
    }, 120);
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    // Return focus
    if (lastFocusedElement) lastFocusedElement.focus();
}

function initModal() {
    const overlay   = document.getElementById('modal-overlay');
    const closeBtn  = document.getElementById('modal-close-btn');
    const modalBox  = document.getElementById('modal-box');

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    // Click backdrop
    if (overlay) {
        overlay.addEventListener('click', e => {
            if (e.target === overlay) closeModal();
        });
    }

    // Escape key
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && overlay && overlay.classList.contains('open')) {
            closeModal();
        }
    });

    // Trap focus inside modal
    if (modalBox) {
        modalBox.addEventListener('keydown', e => {
            if (e.key !== 'Tab') return;
            const focusable = modalBox.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            const first = focusable[0];
            const last  = focusable[focusable.length - 1];

            if (e.shiftKey) {
                if (document.activeElement === first) { e.preventDefault(); last.focus(); }
            } else {
                if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
            }
        });
    }
}

// ============================================================
// NAVBAR — Scroll State + Active Link Highlight
// ============================================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    // Scroll → add/remove .scrolled
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // Active link via IntersectionObserver
    const sections  = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav-links a');

    if (sections.length && navLinks.length) {
        const activeObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.id;
                        navLinks.forEach(link => {
                            const href = link.getAttribute('href');
                            link.classList.toggle('active', href === `#${id}`);
                        });
                    }
                });
            },
            { threshold: 0.35, rootMargin: '-60px 0px -60px 0px' }
        );
        sections.forEach(s => activeObserver.observe(s));
    }
}

// ============================================================
// MOBILE MENU
// ============================================================
function initMobileMenu() {
    const hamburger  = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!hamburger || !mobileMenu) return;

    function toggleMenu(forceClose = false) {
        const isOpen = hamburger.classList.contains('open');
        const willOpen = forceClose ? false : !isOpen;

        hamburger.classList.toggle('open', willOpen);
        hamburger.setAttribute('aria-expanded', String(willOpen));
        mobileMenu.classList.toggle('open', willOpen);
        document.body.style.overflow = willOpen ? 'hidden' : '';
    }

    hamburger.addEventListener('click', () => toggleMenu());

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => toggleMenu(true));
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && hamburger.classList.contains('open')) {
            toggleMenu(true);
            hamburger.focus();
        }
    });
}

// ============================================================
// SMOOTH SCROLL — respect native scroll-behavior
// ============================================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const href = anchor.getAttribute('href');
            if (href === '#' || href === '#!') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ============================================================
// SYSTEM DASHBOARD — Animate metric bars on hero enter view
// ============================================================
function initDashboard() {
    const cpuFill = document.getElementById('cpu-fill');
    const memFill = document.getElementById('mem-fill');
    const hero    = document.getElementById('hero');

    if (!cpuFill || !memFill || !hero) return;

    if (prefersReducedMotion) {
        cpuFill.style.width = '72%';
        memFill.style.width = '54%';
        return;
    }

    const dashObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => { cpuFill.style.width = '72%'; }, 600);
                    setTimeout(() => { memFill.style.width = '54%'; }, 800);
                    dashObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.3 }
    );
    dashObserver.observe(hero);
}

// ============================================================
// openModal exposed globally (used in inline onclick)
// ============================================================
window.openModal = openModal;

// ============================================================
// INIT — DOMContentLoaded
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initNavbar();
    initMobileMenu();
    initSmoothScroll();
    initProjectFilter();
    initModal();
    initDashboard();

    // Render default project view (all)
    renderProjects('all');
});
