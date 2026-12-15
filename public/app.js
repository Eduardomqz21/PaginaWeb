(() => {
  'use strict';

  const ICONS = {
    github: `<svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.18-.02-2.14-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    whatsapp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9.5 9.2c.2-.4.5-.5.8-.3l1.1.8c.2.2.3.5.1.8l-.5.7c.6 1 1.4 1.8 2.4 2.4l.7-.5c.3-.2.6-.1.8.1l.8 1.1c.2.3.1.6-.3.8-.8.5-1.9.5-3-.1-1.9-1-3.5-2.6-4.5-4.5-.6-1.1-.6-2.2-.1-3Z"/></svg>`,
    mail: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    youtube: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>`,
    tiktok: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.05A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
    telegram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
    web: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    cv: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`
  };

  let profileData = null;
  let activeCategory = 'Todos';
  let clockTimer = null;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function showToast(message) {
    const toast = $('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2400);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const input = document.createElement('textarea');
        input.value = text;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      showToast(successMsg || 'Copiado al portapapeles');
    } catch {
      showToast('No se pudo copiar automáticamente');
    }
  }

  function initTheme() {
    const saved = localStorage.getItem('lalolab_theme');
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    const initial = saved || (prefersLight ? 'light' : 'dark');
    applyTheme(initial);

    const btn = $('themeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('lalolab_theme', next);
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#f6f7f9' : '#07080b');
    }
  }

  function bindSpotlightEffects() {
    document.querySelectorAll('.spotlight-card, .link-card, .project-card').forEach((card) => {
      if (card.dataset.spotlightBound) return;
      card.dataset.spotlightBound = '1';
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });
  }

  function initRevealObserver() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    elements.forEach((el) => observer.observe(el));
  }

  function startClock(timezone) {
    const el = $('liveClock');
    if (!el) return;
    clearInterval(clockTimer);
    const tz = timezone || 'America/Mexico_City';

    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('es-MX', {
          timeZone: tz,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date());
        el.textContent = `${formatted} CST`;
      } catch {
        const now = new Date();
        el.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      }
    };
    update();
    clockTimer = setInterval(update, 15000);
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function renderLinks(links) {
    const grid = $('linksGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = activeCategory === 'Todos'
      ? links
      : links.filter((item) => item.category === activeCategory);

    filtered.forEach((item) => {
      const card = document.createElement('a');
      card.className = 'link-card spotlight-card';
      card.href = item.url || '#';
      const isExternal = /^https?:\/\//i.test(item.url || '');
      if (isExternal) {
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
      }
      if (item.accent) {
        card.style.setProperty('--link-accent', item.accent);
      }

      const left = createEl('div', 'link-card-left');
      const iconWrap = createEl('div', 'link-icon-wrap');
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.web;

      const info = createEl('div', 'link-info');
      const titleRow = createEl('div', 'link-title-row');
      titleRow.appendChild(createEl('span', 'link-title', item.title));
      if (item.category) {
        titleRow.appendChild(createEl('span', 'link-category', item.category));
      }
      info.appendChild(titleRow);
      if (item.subtitle) {
        info.appendChild(createEl('span', 'link-subtitle', item.subtitle));
      }
      if (item.handle) {
        info.appendChild(createEl('span', 'link-handle', item.handle));
      }

      left.appendChild(iconWrap);
      left.appendChild(info);

      const right = createEl('div', 'link-card-right');

      if (item.copyValue) {
        const copyBtn = createEl('button', 'copy-mini-btn');
        copyBtn.type = 'button';
        copyBtn.title = `Copiar ${item.copyValue}`;
        copyBtn.setAttribute('aria-label', `Copiar ${item.title}`);
        copyBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
        copyBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          copyText(item.copyValue, `${item.title} copiado`);
        });
        right.appendChild(copyBtn);
      }

      const arrow = createEl('span', 'link-arrow');
      arrow.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`;
      right.appendChild(arrow);

      card.appendChild(left);
      card.appendChild(right);
      grid.appendChild(card);
    });

    bindSpotlightEffects();
  }

  function renderCategoryFilters(links) {
    const bar = $('categoryFilters');
    if (!bar) return;
    bar.innerHTML = '';

    const categories = ['Todos', ...Array.from(new Set(links.map((l) => l.category).filter(Boolean)))];
    if (categories.length <= 2) {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = '';
    categories.forEach((cat) => {
      const btn = createEl('button', `filter-pill${cat === activeCategory ? ' active' : ''}`, cat);
      btn.type = 'button';
      btn.role = 'tab';
      btn.setAttribute('aria-selected', String(cat === activeCategory));
      btn.addEventListener('click', () => {
        activeCategory = cat;
        renderCategoryFilters(links);
        renderLinks(links);
      });
      bar.appendChild(btn);
    });
  }

  function renderProfile(data) {
    profileData = data;
    const brand = data.brand || {};
    const id = data.identity || {};
    const contact = data.contact || {};

    if (data.seo?.title) document.title = data.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && data.seo?.description) metaDesc.setAttribute('content', data.seo.description);

    // Navbar
    if ($('navMonogram')) $('navMonogram').textContent = brand.monogram || 'EP';
    if ($('navBrand')) $('navBrand').textContent = brand.name || 'LaloLab';
    if ($('navDomain')) $('navDomain').textContent = brand.domain || 'lalolab.dev';

    // Avatar
    const avatarFrame = $('avatarFrame');
    if (avatarFrame) {
      if (id.avatarUrl) {
        avatarFrame.innerHTML = '';
        const img = document.createElement('img');
        img.src = id.avatarUrl;
        img.alt = id.fullName || 'Avatar';
        avatarFrame.appendChild(img);
        avatarFrame.appendChild(createEl('span', 'avatar-ring'));
      } else if ($('avatarMonogram')) {
        $('avatarMonogram').textContent = brand.monogram || 'EP';
      }
    }

    // Status
    if ($('statusLabel') && id.status?.label) {
      $('statusLabel').textContent = id.status.label;
    }
    if ($('statusPill') && id.status && id.status.active === false) {
      $('statusPill').style.display = 'none';
    }

    // Identity
    if ($('heroName')) $('heroName').textContent = id.displayName || id.fullName || 'Eduardo Parra';
    if ($('verifiedBadge') && id.verified === false) $('verifiedBadge').style.display = 'none';
    if ($('heroRole')) $('heroRole').textContent = id.role || '';
    if ($('heroLocation')) $('heroLocation').textContent = id.location || '';
    if ($('heroHeadline')) $('heroHeadline').textContent = id.headline || '';

    startClock(id.timezone);

    // Highlights
    const strip = $('highlightsStrip');
    if (strip && Array.isArray(data.highlights)) {
      strip.innerHTML = '';
      data.highlights.forEach((item) => {
        const box = createEl('div', 'highlight-item');
        box.appendChild(createEl('span', 'highlight-value', item.value));
        box.appendChild(createEl('span', 'highlight-label', item.label));
        strip.appendChild(box);
      });
    }

    // Links (only active, non-placeholder links)
    const links = (Array.isArray(data.links) ? data.links : []).filter(
      (item) => item && item.visible !== false && !item.placeholder && item.url
    );
    const validCategories = new Set(links.map((l) => l.category).filter(Boolean));
    if (activeCategory !== 'Todos' && !validCategories.has(activeCategory)) {
      activeCategory = 'Todos';
    }
    renderCategoryFilters(links);
    renderLinks(links);

    // About & Capabilities
    if ($('aboutBio')) $('aboutBio').textContent = id.bio || '';
    if ($('aboutExtended')) $('aboutExtended').textContent = id.extendedBio || '';

    const capList = $('capabilitiesList');
    if (capList && Array.isArray(data.capabilities)) {
      capList.innerHTML = '';
      data.capabilities.forEach((cap) => {
        const card = createEl('div', 'capability-item');
        card.appendChild(createEl('h4', '', cap.title));
        card.appendChild(createEl('p', '', cap.description));
        capList.appendChild(card);
      });
    }

    // Stack
    const stackWrap = $('stackTags');
    if (stackWrap && Array.isArray(data.stack)) {
      stackWrap.innerHTML = '';
      data.stack.forEach((tech) => {
        stackWrap.appendChild(createEl('span', 'stack-tag', tech));
      });
    }

    // Projects
    const projectsGrid = $('projectsGrid');
    const projectsSection = $('proyectos');
    const visibleProjects = Array.isArray(data.projects)
      ? data.projects.filter((p) => p.visible !== false)
      : [];

    if ($('projectsDomainBadge') && brand.domain) {
      $('projectsDomainBadge').textContent = `ecosistema · ${brand.domain}`;
    }

    if (projectsGrid) {
      if (visibleProjects.length === 0 && projectsSection) {
        projectsSection.style.display = 'none';
      } else {
        projectsGrid.innerHTML = '';
        visibleProjects.forEach((proj) => {
          const card = document.createElement('a');
          card.className = 'project-card spotlight-card';
          card.href = proj.url || '#';
          card.target = '_blank';
          card.rel = 'noopener noreferrer';

          const upper = createEl('div');
          const top = createEl('div', 'project-top');
          const status = createEl('span', 'project-status');
          status.appendChild(createEl('span', 'status-dot small'));
          status.appendChild(createEl('span', '', proj.status || 'Activo'));
          const extIcon = createEl('span', 'project-ext-icon');
          extIcon.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`;
          top.appendChild(status);
          top.appendChild(extIcon);

          upper.appendChild(top);
          upper.appendChild(createEl('h3', 'project-title', proj.name));
          if (proj.tagline) upper.appendChild(createEl('p', 'project-tagline', proj.tagline));
          if (proj.description) upper.appendChild(createEl('p', 'project-desc', proj.description));

          const footer = createEl('div', 'project-footer');
          if (Array.isArray(proj.tags) && proj.tags.length) {
            const tagsRow = createEl('div', 'project-tags');
            proj.tags.forEach((t) => tagsRow.appendChild(createEl('span', 'project-tag', t)));
            footer.appendChild(tagsRow);
          }
          if (proj.domain) {
            footer.appendChild(createEl('span', 'project-domain', proj.domain));
          }

          card.appendChild(upper);
          card.appendChild(footer);
          projectsGrid.appendChild(card);
        });
      }
    }

    // Contact
    if ($('contactNote') && contact.availabilityNote) {
      $('contactNote').textContent = contact.availabilityNote;
    }
    const email = contact.email || 'edy21_@outlook.com';
    if ($('contactEmailValue')) $('contactEmailValue').textContent = email;
    if ($('mailtoBtn')) $('mailtoBtn').setAttribute('href', `mailto:${email}`);

    // Footer
    if ($('footerBrand')) $('footerBrand').textContent = brand.name || 'LaloLab';
    if ($('footerCopy')) {
      $('footerCopy').textContent = `© ${new Date().getFullYear()} ${id.fullName || 'Eduardo Parra'}`;
    }

    bindSpotlightEffects();
  }

  function initShareModal() {
    const modal = $('shareModal');
    const openTriggers = [$('shareTrigger'), $('openQrFromCard')].filter(Boolean);
    const closeBtn = $('closeModalBtn');
    const modalCopyBtn = $('modalCopyBtn');
    const qrImg = $('qrImage');
    const modalUrlText = $('modalUrlText');

    const getShareUrl = () => {
      if (window.location.hostname && !['localhost', '127.0.0.1'].includes(window.location.hostname)) {
        return window.location.origin;
      }
      return profileData?.brand?.url || window.location.origin;
    };

    const openModal = () => {
      if (!modal) return;
      const url = getShareUrl();
      if (modalUrlText) modalUrlText.textContent = url;
      if (qrImg) qrImg.src = `/api/qr?url=${encodeURIComponent(url)}`;
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
    };

    const closeModal = () => {
      if (!modal) return;
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
    };

    openTriggers.forEach((btn) => btn.addEventListener('click', openModal));
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
    });
    if (modalCopyBtn) {
      modalCopyBtn.addEventListener('click', () => {
        copyText(getShareUrl(), 'Enlace del perfil copiado');
      });
    }

    const copyPageBtn = $('copyPageBtn');
    if (copyPageBtn) {
      copyPageBtn.addEventListener('click', () => {
        copyText(getShareUrl(), 'Enlace del perfil copiado');
      });
    }

    const copyEmailBtn = $('copyEmailBtn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        const email = profileData?.contact?.email || 'edy21_@outlook.com';
        copyText(email, 'Correo copiado al portapapeles');
      });
    }
  }

  async function bootstrap() {
    initTheme();
    initRevealObserver();
    initShareModal();
    bindSpotlightEffects();

    try {
      const res = await fetch('/api/profile', { cache: 'no-cache' });
      if (!res.ok) throw new Error('Error cargando perfil');
      const data = await res.json();
      renderProfile(data);
    } catch (err) {
      console.error(err);
      showToast('Error al cargar los datos del perfil');
    }
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})();
