/**
 * Ravi Electricals - Interactive Catalog, Brand Marquee & Navigation Controller
 */
(() => {
  'use strict';

  const CATEGORY_ICONS = {
    'LED Lights': `
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" aria-hidden="true">
        <path d="M9 18H15M10 21H14M12 3C8.686 3 6 5.686 6 9C6 11.22 7.207 13.157 9 14.197V15.5C9 15.776 9.224 16 9.5 16H14.5C14.776 16 15 15.776 15 15.5V14.197C16.793 13.157 18 11.22 18 9C18 5.686 15.314 3 12 3Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `,
    'Wires': `
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" stroke-width="1.8" />
        <circle cx="12" cy="12" r="3" stroke="#C59B27" stroke-width="1.8" />
        <path d="M19.5 12H22M2 12H4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
      </svg>
    `,
    'PVC Pipes': `
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" aria-hidden="true">
        <path d="M4 8H14C16.209 8 18 9.791 18 12V20M4 13H12C12.552 13 13 13.448 13 14V20M3 7V14M12 20H19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `,
    'Fans': `
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" stroke="currentColor" stroke-width="1.8" />
        <path d="M12 9.8C12 6.5 14 4 15.8 4C17.2 4 17.5 5.8 15.8 7.5C14.8 8.5 13.3 9.4 12 9.8ZM14.2 12C17.5 12 20 14 20 15.8C20 17.2 18.2 17.5 16.5 15.8C15.5 14.8 14.6 13.3 14.2 12ZM12 14.2C12 17.5 10 20 8.2 20C6.8 20 6.5 18.2 8.2 16.5C9.2 15.5 10.7 14.6 12 14.2ZM9.8 12C6.5 12 4 10 4 8.2C4 6.8 5.8 6.5 7.5 8.2C8.5 9.2 9.4 10.7 9.8 12Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
      </svg>
    `,
    'Decoration Lightings': `
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" aria-hidden="true">
        <path d="M12 3V6M5.6 5.6L7.7 7.7M18.4 5.6L16.3 7.7M4 13C7.5 15.5 16.5 15.5 20 13" stroke="#C59B27" stroke-width="1.8" stroke-linecap="round" />
        <circle cx="7" cy="16.5" r="1.7" stroke="currentColor" stroke-width="1.6" />
        <circle cx="12" cy="17.5" r="1.7" stroke="currentColor" stroke-width="1.6" />
        <circle cx="17" cy="16.5" r="1.7" stroke="currentColor" stroke-width="1.6" />
      </svg>
    `,
    'All Housing Electrical Essentials': `
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" aria-hidden="true">
        <path d="M8 3V7M16 3V7M6 7H18V11C18 14.314 15.314 17 12 17C8.686 17 6 14.314 6 11V7ZM12 17V21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `,
    'Switches & Accessories': `
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="2.5" stroke="currentColor" stroke-width="1.8" />
        <rect x="9" y="8" width="6" height="8" rx="1" stroke="#C59B27" stroke-width="1.6" />
        <path d="M9 12H15" stroke="currentColor" stroke-width="1.6" />
      </svg>
    `
  };

  const state = {
    activeCategory: 'All',
    searchQuery: '',
    isAllExpanded: false
  };

  const dom = {
    tabsContainer: document.getElementById('category-tabs'),
    searchInput: document.getElementById('product-search'),
    resultsCount: document.getElementById('results-count'),
    brandBanner: document.getElementById('category-brand-banner'),
    collapseBar: document.getElementById('catalog-collapse-bar'),
    toggleBtn: document.getElementById('catalog-toggle-btn'),
    toggleLabel: document.getElementById('catalog-toggle-label'),
    productGrid: document.getElementById('product-grid'),
    emptyState: document.getElementById('empty-state'),
    resetBtn: document.getElementById('reset-filter-btn'),
    menuToggle: document.getElementById('menu-toggle'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    currentYear: document.getElementById('current-year')
  };

  function createBrandFallbackBadge(brandName) {
    const badge = document.createElement('span');
    badge.className = 'brand-fallback-badge';
    badge.textContent = brandName;
    return badge;
  }

  function createBrandItemNode(brandName) {
    const wrapper = document.createElement('span');
    wrapper.className = 'marquee-logo-item';

    const logoPath = typeof BRAND_LOGOS !== 'undefined' ? BRAND_LOGOS[brandName] : '';
    if (logoPath) {
      const img = document.createElement('img');
      img.src = logoPath;
      img.alt = brandName;
      img.className = 'marquee-logo-img';
      img.loading = 'lazy';
      img.addEventListener('error', () => {
        wrapper.replaceChildren(createBrandFallbackBadge(brandName));
      });
      wrapper.appendChild(img);
    } else {
      wrapper.appendChild(createBrandFallbackBadge(brandName));
    }

    return wrapper;
  }

  function createBrandMarquee(brands, variant = 'card') {
    const list = Array.isArray(brands) && brands.length > 0 ? brands : [];
    const viewport = document.createElement('div');
    viewport.className = variant === 'strip' ? 'marquee-viewport marquee-viewport--strip' : 'marquee-viewport marquee-viewport--card';

    if (list.length === 0) return viewport;

    // Repeat items inside a group so each half spans cleanly past container width
    const minItemsPerHalf = variant === 'strip' ? 12 : 6;
    const repeatedBrands = [];
    while (repeatedBrands.length < minItemsPerHalf) {
      repeatedBrands.push(...list);
    }

    const track = document.createElement('div');
    track.className = 'marquee-track';

    const durationSec = variant === 'strip'
      ? Math.max(22, repeatedBrands.length * 1.9)
      : Math.max(14, repeatedBrands.length * 2.1);
    track.style.setProperty('--marquee-duration', `${durationSec}s`);

    const groupA = document.createElement('div');
    groupA.className = 'marquee-group';
    repeatedBrands.forEach((brand) => {
      groupA.appendChild(createBrandItemNode(brand));
    });

    const groupB = document.createElement('div');
    groupB.className = 'marquee-group';
    groupB.setAttribute('aria-hidden', 'true');
    repeatedBrands.forEach((brand) => {
      groupB.appendChild(createBrandItemNode(brand));
    });

    track.append(groupA, groupB);
    viewport.appendChild(track);
    return viewport;
  }

  function renderCategoryTabs() {
    if (!dom.tabsContainer || typeof PRODUCT_CATEGORIES === 'undefined') return;

    const allCategories = [
      { name: 'All', label: 'All Categories' },
      ...PRODUCT_CATEGORIES.map((cat) => ({ name: cat.name, label: cat.name }))
    ];

    const fragment = document.createDocumentFragment();

    allCategories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-tab';
      btn.setAttribute('role', 'tab');
      btn.dataset.category = cat.name;
      btn.textContent = cat.label;

      const isActive = state.activeCategory === cat.name;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));

      btn.addEventListener('click', () => {
        state.activeCategory = cat.name;
        if (cat.name !== 'All') {
          state.isAllExpanded = false;
        }
        updateTabStates();
        renderCatalog();
      });

      fragment.appendChild(btn);
    });

    dom.tabsContainer.replaceChildren(fragment);
  }

  function updateTabStates() {
    if (!dom.tabsContainer) return;
    const buttons = dom.tabsContainer.querySelectorAll('.filter-tab');
    buttons.forEach((btn) => {
      const isActive = btn.dataset.category === state.activeCategory;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  function updateBrandBanner() {
    if (!dom.brandBanner || typeof PRODUCT_CATEGORIES === 'undefined') return;

    let titleText = 'Stocked Brands Across All Categories';
    let descText = '100% genuine wholesale & retail electrical brands';
    let brandsToShow = typeof BRAND_LOGOS !== 'undefined' ? Object.keys(BRAND_LOGOS) : [];

    if (state.activeCategory !== 'All') {
      const categoryMeta = PRODUCT_CATEGORIES.find((cat) => cat.name === state.activeCategory);
      if (categoryMeta) {
        titleText = `${categoryMeta.name} Brands`;
        descText = categoryMeta.description;
        brandsToShow = categoryMeta.brandList || [];
      }
    }

    const header = document.createElement('div');
    header.className = 'brand-strip-header';

    const title = document.createElement('span');
    title.className = 'brand-strip-title';
    title.textContent = titleText;

    const desc = document.createElement('span');
    desc.className = 'brand-strip-desc';
    desc.textContent = descText;

    header.append(title, desc);

    dom.brandBanner.hidden = false;
    if (brandsToShow.length > 0) {
      const marquee = createBrandMarquee(brandsToShow, 'strip');
      dom.brandBanner.replaceChildren(header, marquee);
    } else {
      dom.brandBanner.replaceChildren(header);
    }
  }

  function getFilteredProducts() {
    if (typeof PRODUCTS === 'undefined') return [];

    const query = state.searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((item) => {
      const matchesCategory = state.activeCategory === 'All' || item.category === state.activeCategory;
      if (!matchesCategory) return false;

      if (!query) return true;

      const haystack = [
        item.name,
        item.category,
        item.shortSpec,
        Array.isArray(item.brands) ? item.brands.join(' ') : ''
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }

  function createIconEmblem(categoryName) {
    const emblem = document.createElement('div');
    emblem.className = 'product-icon-emblem';
    emblem.innerHTML = CATEGORY_ICONS[categoryName] || CATEGORY_ICONS['LED Lights'];
    return emblem;
  }

  function createProductCard(item) {
    const card = document.createElement('article');
    card.className = 'product-card';

    const media = document.createElement('div');
    media.className = 'product-card-media';

    if (item.image) {
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.name;
      img.loading = 'lazy';
      img.addEventListener('error', () => {
        media.replaceChildren(createIconEmblem(item.category));
      });
      media.appendChild(img);
    } else {
      media.appendChild(createIconEmblem(item.category));
    }

    const body = document.createElement('div');
    body.className = 'product-card-body';

    const tag = document.createElement('span');
    tag.className = 'product-category-tag';
    tag.textContent = item.category;

    const title = document.createElement('h3');
    title.className = 'product-title';
    title.textContent = item.name;

    const spec = document.createElement('p');
    spec.className = 'product-spec';
    spec.textContent = item.shortSpec;

    const footer = document.createElement('div');
    footer.className = 'product-card-footer';

    const badge = document.createElement('span');
    badge.className = 'wholesale-badge';

    const dot = document.createElement('span');
    dot.className = 'wholesale-badge-dot';
    dot.setAttribute('aria-hidden', 'true');

    const badgeText = document.createTextNode(item.highlightTag || 'Available in Wholesale & Retail');
    badge.append(dot, badgeText);
    footer.appendChild(badge);

    if (Array.isArray(item.brands) && item.brands.length > 0) {
      const brandMarquee = createBrandMarquee(item.brands, 'card');
      body.append(tag, title, spec, brandMarquee, footer);
    } else {
      body.append(tag, title, spec, footer);
    }
    card.append(media, body);
    return card;
  }

  function updateCollapseControl(totalCount, isDefaultAllView) {
    if (!dom.collapseBar || !dom.toggleBtn || !dom.toggleLabel) return;

    if (!isDefaultAllView) {
      dom.collapseBar.hidden = true;
      return;
    }

    dom.collapseBar.hidden = false;
    dom.toggleBtn.setAttribute('aria-expanded', String(state.isAllExpanded));
    dom.toggleBtn.classList.toggle('is-expanded', state.isAllExpanded);
    dom.toggleLabel.textContent = state.isAllExpanded
      ? 'Collapse All Products'
      : `Show All Products (${totalCount})`;
  }

  function renderCatalog() {
    if (!dom.productGrid || !dom.emptyState) return;

    const filtered = getFilteredProducts();
    const total = typeof PRODUCTS !== 'undefined' ? PRODUCTS.length : 0;
    const hasSearch = state.searchQuery.trim().length > 0;
    const isDefaultAllView = state.activeCategory === 'All' && !hasSearch;

    updateBrandBanner();
    updateCollapseControl(total, isDefaultAllView);

    if (isDefaultAllView && !state.isAllExpanded) {
      dom.emptyState.hidden = true;
      dom.productGrid.replaceChildren();
      dom.productGrid.hidden = true;
      if (dom.resultsCount) {
        dom.resultsCount.textContent = `${total} items across ${PRODUCT_CATEGORIES.length} categories — select a category or expand all`;
      }
      return;
    }

    if (dom.resultsCount) {
      const suffix = state.activeCategory === 'All' ? 'across all categories' : `in ${state.activeCategory}`;
      dom.resultsCount.textContent = `Showing ${filtered.length} of ${total} items ${suffix}`;
    }

    if (filtered.length === 0) {
      dom.productGrid.replaceChildren();
      dom.productGrid.hidden = true;
      dom.emptyState.hidden = false;
      return;
    }

    dom.emptyState.hidden = true;
    dom.productGrid.hidden = false;

    const fragment = document.createDocumentFragment();
    filtered.forEach((item) => {
      fragment.appendChild(createProductCard(item));
    });

    dom.productGrid.replaceChildren(fragment);
  }

  function resetFilters() {
    state.activeCategory = 'All';
    state.searchQuery = '';
    state.isAllExpanded = false;
    if (dom.searchInput) {
      dom.searchInput.value = '';
    }
    updateTabStates();
    renderCatalog();
  }

  function setupSearch() {
    if (dom.toggleBtn) {
      dom.toggleBtn.addEventListener('click', () => {
        state.isAllExpanded = !state.isAllExpanded;
        renderCatalog();
      });
    }

    if (!dom.searchInput) return;
    dom.searchInput.addEventListener('input', (event) => {
      state.searchQuery = event.target.value;
      renderCatalog();
    });

    if (dom.resetBtn) {
      dom.resetBtn.addEventListener('click', resetFilters);
    }
  }

  function setupMobileNav() {
    const toggle = dom.menuToggle;
    const drawer = dom.mobileDrawer;
    if (!toggle || !drawer) return;

    const setMenuOpen = (isOpen) => {
      toggle.setAttribute('aria-expanded', String(isOpen));
      drawer.hidden = !isOpen;
    };

    toggle.addEventListener('click', () => {
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isExpanded);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900 && toggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
      }
    });
  }

  function setDynamicYear() {
    if (dom.currentYear) {
      dom.currentYear.textContent = String(new Date().getFullYear());
    }
  }

  function init() {
    renderCategoryTabs();
    renderCatalog();
    setupSearch();
    setupMobileNav();
    setDynamicYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
