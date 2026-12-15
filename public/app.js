(() => {
  'use strict';

  const ICONS = {
    github: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.18-.02-2.14-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    whatsapp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9.5 9.2c.2-.4.5-.5.8-.3l1.1.8c.2.2.3.5.1.8l-.5.7c.6 1 1.4 1.8 2.4 2.4l.7-.5c.3-.2.6-.1.8.1l.8 1.1c.2.3.1.6-.3.8-.8.5-1.9.5-3-.1-1.9-1-3.5-2.6-4.5-4.5-.6-1.1-.6-2.2-.1-3Z"/></svg>`,
    mail: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    web: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
  };

  const UI_STRINGS = {
    es: {
      navLinks: 'Enlaces',
      navAbout: 'Perfil',
      navProjects: 'Proyectos',
      navContact: 'Contacto',
      ctaContact: 'Iniciar conversación',
      ctaSaveContact: 'Guardar contacto',
      ctaCopyLink: 'Copiar enlace',
      linksEyebrow: 'Directorio Oficial',
      linksHeading: 'Enlaces y Canales',
      allFilter: 'Todos',
      aboutEyebrow: 'Perfil Profesional',
      aboutHeading: 'Sobre mí y Especialidades',
      aboutKicker: 'Resumen ejecutivo',
      stackKicker: 'Stack y Ecosistema',
      stackCaption: 'Tecnologías y herramientas que utilizo diariamente en producción.',
      cardKicker: 'Tarjeta digital',
      cardTitle: 'Comparte este perfil al instante',
      cardDesc: 'Escanea el código QR o descarga la tarjeta de contacto vCard para guardarme directo en tu teléfono.',
      cardShowQr: 'Ver código QR',
      cardDownloadVcf: 'Descargar .vcf',
      projectsEyebrow: 'En Producción y Repositorios',
      projectsHeading: 'Proyectos Destacados',
      ecosystemPrefix: 'ecosistema',
      contactEyebrow: 'Contacto Directo',
      contactHeading: '¿Tienes un proyecto o colaboración en mente?',
      contactEmailLabel: 'Correo directo',
      contactCopyEmail: 'Copiar correo',
      contactSendEmail: 'Enviar correo',
      backToTop: 'Volver arriba ↑',
      modalEyebrow: 'Tarjeta Digital',
      modalTitle: 'Compartir perfil',
      modalSaveVcard: 'Guardar vCard (.vcf)',
      toastCopied: 'Copiado al portapapeles',
      toastCopyError: 'No se pudo copiar automáticamente',
      toastProfileError: 'Error al cargar los datos del perfil',
      toastProfileLinkCopied: 'Enlace del perfil copiado',
      toastEmailCopied: 'Correo copiado al portapapeles',
      toastItemCopiedSuffix: 'copiado',
      copyLabel: 'Copiar'
    },
    en: {
      navLinks: 'Links',
      navAbout: 'About',
      navProjects: 'Projects',
      navContact: 'Contact',
      ctaContact: 'Start a conversation',
      ctaSaveContact: 'Save contact',
      ctaCopyLink: 'Copy link',
      linksEyebrow: 'Official Directory',
      linksHeading: 'Links & Channels',
      allFilter: 'All',
      aboutEyebrow: 'Professional Profile',
      aboutHeading: 'About Me & Capabilities',
      aboutKicker: 'Executive summary',
      stackKicker: 'Tech Stack & Infrastructure',
      stackCaption: 'Technologies and infrastructure tools I use daily in production.',
      cardKicker: 'Digital card',
      cardTitle: 'Share this profile instantly',
      cardDesc: 'Scan the QR code or download the vCard file to save my contact details directly to your phone.',
      cardShowQr: 'View QR code',
      cardDownloadVcf: 'Download .vcf',
      projectsEyebrow: 'Live & Open Source',
      projectsHeading: 'Featured Projects',
      ecosystemPrefix: 'ecosystem',
      contactEyebrow: 'Direct Contact',
      contactHeading: 'Have a project or collaboration in mind?',
      contactEmailLabel: 'Direct email',
      contactCopyEmail: 'Copy email',
      contactSendEmail: 'Send email',
      backToTop: 'Back to top ↑',
      modalEyebrow: 'Digital Card',
      modalTitle: 'Share profile',
      modalSaveVcard: 'Save vCard (.vcf)',
      toastCopied: 'Copied to clipboard',
      toastCopyError: 'Could not copy automatically',
      toastProfileError: 'Failed to load profile data',
      toastProfileLinkCopied: 'Profile link copied',
      toastEmailCopied: 'Email copied to clipboard',
      toastItemCopiedSuffix: 'copied',
      copyLabel: 'Copy'
    }
  };

  const rawAssetVer = document.documentElement.getAttribute('data-asset-version') || '';
  const ASSET_V = rawAssetVer && rawAssetVer !== '__ASSET_V__' ? rawAssetVer : '';

  let profileData = null;
  let currentLang = 'es';
  let currentTheme = 'light';
  let activeCategory = 'ALL';
  let clockTimer = null;
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function withVersion(path) {
    if (!path || !ASSET_V) return path;
    const sep = path.includes('?') ? '&' : '?';
    return `${path}${sep}v=${encodeURIComponent(ASSET_V)}`;
  }

  function getBannerSuffix() {
    return currentTheme === 'dark' ? '-dark' : '';
  }

  function getThemedBannerPath(basePath) {
    if (!basePath) return '';
    const suffix = getBannerSuffix();
    return withVersion(basePath.replace(/\.svg$/i, `${suffix}.svg`));
  }

  function updateThemeAssets() {
    const suffix = getBannerSuffix();
    const heroBanner = $('heroBannerImg');
    if (heroBanner) {
      heroBanner.src = withVersion(`/assets/hero-banner-${currentLang}${suffix}.svg`);
    }
    const footerBanner = $('footerBannerImg');
    if (footerBanner) {
      footerBanner.src = withVersion(`/assets/footer-banner-${currentLang}${suffix}.svg`);
    }
    document.querySelectorAll('.section-divider img').forEach((img) => {
      img.src = withVersion(`/assets/section-divider${suffix}.svg`);
    });
    document.querySelectorAll('.project-banner-wrap img[data-banner-base]').forEach((img) => {
      const base = img.getAttribute('data-banner-base');
      if (base) img.src = getThemedBannerPath(base);
    });
  }

  function t(val, lang = currentLang) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    if (typeof val === 'object') {
      return val[lang] || val.es || val.en || '';
    }
    return String(val);
  }

  function ui(key) {
    return (UI_STRINGS[currentLang] && UI_STRINGS[currentLang][key]) || UI_STRINGS.es[key] || key;
  }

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
      showToast(successMsg || ui('toastCopied'));
    } catch {
      showToast(ui('toastCopyError'));
    }
  }

  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', currentTheme === 'light' ? '#F4F0E9' : '#141619');
    }
    updateThemeAssets();
  }

  function initTheme() {
    const params = new URLSearchParams(window.location.search);
    const queryTheme = params.get('theme');
    const saved = localStorage.getItem('lalolab_theme');
    const initial =
      queryTheme === 'dark' || queryTheme === 'light'
        ? queryTheme
        : saved === 'dark' || saved === 'light'
          ? saved
          : 'light';
    applyTheme(initial);

    const btn = $('themeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        localStorage.setItem('lalolab_theme', next);
      });
    }
  }

  function resolveInitialLang(serverLocale) {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    if (qLang === 'es' || qLang === 'en') {
      return qLang;
    }
    const saved = localStorage.getItem('lalolab_lang');
    if (saved === 'es' || saved === 'en') {
      return saved;
    }
    if (serverLocale && (serverLocale.lang === 'es' || serverLocale.lang === 'en')) {
      return serverLocale.lang;
    }
    const navLang = String(navigator.language || '').toLowerCase();
    if (navLang.startsWith('es')) return 'es';
    if (navLang) return 'en';
    return 'es';
  }

  function applyStaticTranslations(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && UI_STRINGS[lang] && UI_STRINGS[lang][key]) {
        el.textContent = UI_STRINGS[lang][key];
      }
    });

    document.querySelectorAll('[data-lang-opt]').forEach((opt) => {
      opt.classList.toggle('active', opt.getAttribute('data-lang-opt') === lang);
    });

    updateThemeAssets();

    document.querySelectorAll('.vcard-link').forEach((a) => {
      a.setAttribute('href', `/vcard.vcf?lang=${lang}`);
    });
  }

  function setLanguage(lang, persist = false) {
    currentLang = lang === 'en' ? 'en' : 'es';
    if (persist) {
      localStorage.setItem('lalolab_lang', currentLang);
    }
    activeCategory = 'ALL';
    applyStaticTranslations(currentLang);
    if (profileData) {
      renderProfile(profileData);
    }
  }

  function startClock(timezone) {
    const el = $('liveClock');
    if (!el) return;
    clearInterval(clockTimer);
    const tz = timezone || 'America/Mexico_City';

    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat(currentLang === 'en' ? 'en-US' : 'es-MX', {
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

    const filtered =
      activeCategory === 'ALL'
        ? links
        : links.filter((item) => t(item.category) === activeCategory);

    filtered.forEach((item) => {
      const itemTitle = t(item.title);
      const itemSub = t(item.subtitle);
      const itemCat = t(item.category);

      const card = document.createElement('a');
      card.className = 'link-card';
      card.href = item.url || '#';
      if (/^https?:\/\//i.test(item.url || '')) {
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
      }

      const left = createEl('div', 'link-card-left');
      const iconWrap = createEl('div', 'link-icon-wrap');
      if (item.swatch) iconWrap.setAttribute('data-swatch', item.swatch);
      iconWrap.innerHTML = ICONS[item.icon] || ICONS.web;

      const info = createEl('div', 'link-info');
      const titleRow = createEl('div', 'link-title-row');
      titleRow.appendChild(createEl('span', 'link-title', itemTitle));
      if (itemCat) {
        titleRow.appendChild(createEl('span', 'link-category', itemCat));
      }
      info.appendChild(titleRow);
      if (itemSub) info.appendChild(createEl('span', 'link-subtitle', itemSub));
      if (item.handle) info.appendChild(createEl('span', 'link-handle', item.handle));

      left.appendChild(iconWrap);
      left.appendChild(info);

      const right = createEl('div', 'link-card-right');
      if (item.copyValue) {
        const copyBtn = createEl('button', 'copy-mini-btn');
        copyBtn.type = 'button';
        copyBtn.title = `${ui('copyLabel')} ${item.copyValue}`;
        copyBtn.setAttribute('aria-label', `${ui('copyLabel')} ${itemTitle}`);
        copyBtn.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
        copyBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          copyText(item.copyValue, `${itemTitle} ${ui('toastItemCopiedSuffix')}`);
        });
        right.appendChild(copyBtn);
      }

      const arrow = createEl('span', 'link-arrow');
      arrow.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`;
      right.appendChild(arrow);

      card.appendChild(left);
      card.appendChild(right);
      grid.appendChild(card);
    });
  }

  function renderCategoryFilters(links) {
    const bar = $('categoryFilters');
    if (!bar) return;
    bar.innerHTML = '';

    const uniqueCats = Array.from(new Set(links.map((l) => t(l.category)).filter(Boolean)));
    if (uniqueCats.length <= 1) {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = '';

    const entries = [{ key: 'ALL', label: ui('allFilter') }, ...uniqueCats.map((c) => ({ key: c, label: c }))];
    entries.forEach((entry) => {
      const isSelected = activeCategory === entry.key;
      const btn = createEl('button', `filter-pill${isSelected ? ' active' : ''}`, entry.label);
      btn.type = 'button';
      btn.role = 'tab';
      btn.setAttribute('aria-selected', String(isSelected));
      btn.addEventListener('click', () => {
        activeCategory = entry.key;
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

    if (data.seo?.title) document.title = t(data.seo.title);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && data.seo?.description) metaDesc.setAttribute('content', t(data.seo.description));

    if ($('navMonogram')) $('navMonogram').textContent = brand.monogram || 'EP';
    if ($('navBrand')) $('navBrand').textContent = brand.name || 'LaloLab';
    if ($('navDomain')) $('navDomain').textContent = brand.domain || 'www.lalolab.dev';

    if ($('statusLabel') && id.status?.label) {
      $('statusLabel').textContent = t(id.status.label);
    }
    if ($('statusPill') && id.status && id.status.active === false) {
      $('statusPill').style.display = 'none';
    }

    if ($('heroLocation')) $('heroLocation').textContent = t(id.location);
    if ($('heroHeadline')) $('heroHeadline').textContent = t(id.headline);
    startClock(id.timezone);

    // Highlights
    const strip = $('highlightsStrip');
    if (strip && Array.isArray(data.highlights)) {
      strip.innerHTML = '';
      data.highlights.forEach((item) => {
        const box = createEl('div', 'highlight-item');
        box.appendChild(createEl('span', 'highlight-value', t(item.value)));
        box.appendChild(createEl('span', 'highlight-label', t(item.label)));
        strip.appendChild(box);
      });
    }

    // Links
    const links = (Array.isArray(data.links) ? data.links : []).filter(
      (item) => item && item.visible !== false && !item.placeholder && item.url
    );
    const validCategories = new Set(links.map((l) => t(l.category)).filter(Boolean));
    if (activeCategory !== 'ALL' && !validCategories.has(activeCategory)) {
      activeCategory = 'ALL';
    }
    renderCategoryFilters(links);
    renderLinks(links);

    // About & Capabilities
    if ($('aboutBio')) $('aboutBio').textContent = t(id.bio);
    if ($('aboutExtended')) $('aboutExtended').textContent = t(id.extendedBio);

    const capList = $('capabilitiesList');
    if (capList && Array.isArray(data.capabilities)) {
      capList.innerHTML = '';
      data.capabilities.forEach((cap) => {
        const card = createEl('div', 'capability-item');
        if (cap.swatch) card.setAttribute('data-swatch', cap.swatch);
        card.appendChild(createEl('h4', '', t(cap.title)));
        card.appendChild(createEl('p', '', t(cap.description)));
        capList.appendChild(card);
      });
    }

    // Stack
    const stackWrap = $('stackTags');
    if (stackWrap && Array.isArray(data.stack)) {
      stackWrap.innerHTML = '';
      data.stack.forEach((tech) => {
        stackWrap.appendChild(createEl('span', 'stack-tag', t(tech)));
      });
    }

    // Projects
    const projectsGrid = $('projectsGrid');
    const projectsSection = $('proyectos');
    const visibleProjects = Array.isArray(data.projects)
      ? data.projects.filter((p) => p.visible !== false)
      : [];

    if ($('projectsDomainBadge') && brand.domain) {
      $('projectsDomainBadge').textContent = `${ui('ecosystemPrefix')} · ${brand.domain}`;
    }

    if (projectsGrid) {
      if (visibleProjects.length === 0 && projectsSection) {
        projectsSection.style.display = 'none';
      } else {
        projectsGrid.innerHTML = '';
        visibleProjects.forEach((proj) => {
          const projName = t(proj.name);
          const card = document.createElement('a');
          card.className = 'project-card';
          card.href = proj.url || '#';
          card.target = '_blank';
          card.rel = 'noopener noreferrer';

          const upper = createEl('div');
          if (proj.banner) {
            const bannerWrap = createEl('div', 'project-banner-wrap');
            const bannerImg = document.createElement('img');
            bannerImg.setAttribute('data-banner-base', proj.banner);
            bannerImg.src = getThemedBannerPath(proj.banner);
            bannerImg.alt = projName;
            bannerImg.loading = 'lazy';
            bannerWrap.appendChild(bannerImg);
            upper.appendChild(bannerWrap);
          }

          const top = createEl('div', 'project-top');
          const status = createEl('span', 'project-status');
          if (proj.swatch) status.setAttribute('data-swatch', proj.swatch);
          status.appendChild(createEl('span', 'status-dot small'));
          status.appendChild(createEl('span', '', t(proj.status) || 'Activo'));
          const extIcon = createEl('span', 'project-ext-icon');
          extIcon.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`;
          top.appendChild(status);
          top.appendChild(extIcon);

          upper.appendChild(top);
          upper.appendChild(createEl('h3', 'project-title', projName));
          if (proj.tagline) upper.appendChild(createEl('p', 'project-tagline', t(proj.tagline)));
          if (proj.description) upper.appendChild(createEl('p', 'project-desc', t(proj.description)));

          const footer = createEl('div', 'project-footer');
          if (Array.isArray(proj.tags) && proj.tags.length) {
            const tagsRow = createEl('div', 'project-tags');
            proj.tags.forEach((tag) => tagsRow.appendChild(createEl('span', 'project-tag', t(tag))));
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
      $('contactNote').textContent = t(contact.availabilityNote);
    }
    const email = contact.email || 'edy21_@outlook.com';
    if ($('contactEmailValue')) $('contactEmailValue').textContent = email;
    if ($('mailtoBtn')) $('mailtoBtn').setAttribute('href', `mailto:${email}`);

    // Footer
    if ($('footerBrand')) $('footerBrand').textContent = brand.name || 'LaloLab';
    if ($('footerCopy')) {
      $('footerCopy').textContent = `© ${new Date().getFullYear()} ${id.fullName || 'Eduardo Parra Márquez'}`;
    }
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
        copyText(getShareUrl(), ui('toastProfileLinkCopied'));
      });
    }

    const copyPageBtn = $('copyPageBtn');
    if (copyPageBtn) {
      copyPageBtn.addEventListener('click', () => {
        copyText(getShareUrl(), ui('toastProfileLinkCopied'));
      });
    }

    const copyEmailBtn = $('copyEmailBtn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () => {
        const email = profileData?.contact?.email || 'edy21_@outlook.com';
        copyText(email, ui('toastEmailCopied'));
      });
    }
  }

  function initSmoothTopLinks() {
    document.querySelectorAll('a[href="#top"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (window.location.hash) {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      });
    });
  }

  async function bootstrap() {
    initTheme();
    initShareModal();
    initSmoothTopLinks();

    const langBtn = $('langToggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        setLanguage(currentLang === 'es' ? 'en' : 'es', true);
      });
    }

    try {
      const res = await fetch(`/api/profile${window.location.search || ''}`, { cache: 'no-cache' });
      if (!res.ok) throw new Error('Error loading profile');
      const data = await res.json();
      const detectedLang = resolveInitialLang(data._locale);
      profileData = data;
      setLanguage(detectedLang, false);
    } catch (err) {
      console.error(err);
      setLanguage(resolveInitialLang(null), false);
      showToast(ui('toastProfileError'));
    }
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
})();
