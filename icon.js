/**
 * Casarte Design System - Iconography Component Script (icon.js)
 * 数据源：assets/icons/icons-manifest.js（由 tools\生成图标清单.bat 自动生成）
 * 每行 12 格；某个分类有几个图标就渲染几个格子（不补空位）。
 */
(() => {
  const MANIFEST = (window.ICON_MANIFEST && typeof window.ICON_MANIFEST === 'object') ? window.ICON_MANIFEST : {};

  // 与 tools/build-icon-manifest.ps1 输出的 category key 一一对应
  const CATEGORY_KEYS = ['general', 'refrigerator', 'washing', 'kitchen', 'ac', 'water', 'small'];

  const CATEGORY_ALIASES = {
    '通用': 'general', 'general': 'general',
    '冰箱': 'refrigerator', 'refrigerator': 'refrigerator',
    '洗衣机': 'washing', 'washing machine': 'washing',
    '厨电': 'kitchen', 'kitchen': 'kitchen',
    '空调': 'ac', 'ac': 'ac',
    '热水器': 'water', 'water heater': 'water',
    '小家电': 'small', 'small appliance': 'small'
  };

  const normalize = (value) => String(value || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const getLanguage = () => (localStorage.getItem('haier-guideline-language') || 'zh') === 'zh' ? 'zh' : 'en';
  const toArray = (value) => Array.isArray(value) ? value : (value && typeof value === 'object' ? [value] : []);

  const categoryKeyOf = (button) => {
    if (!button) return null;
    const zh = (button.dataset.iconCategory || '').trim();
    if (CATEGORY_ALIASES[zh]) return CATEGORY_ALIASES[zh];
    return CATEGORY_ALIASES[normalize(button.getAttribute('data-i18n-en'))] || null;
  };

  // 总览：聚合全部 tab 的全部分类
  const getAllItems = () => {
    const all = [];
    Object.keys(MANIFEST).forEach((tabKey) => {
      const tab = MANIFEST[tabKey] || {};
      CATEGORY_KEYS.forEach((catKey) => {
        toArray(tab[catKey]).forEach((item) => all.push(item));
      });
    });
    return all;
  };

  const getItems = (tabKey, catKey) => {
    if (tabKey === 'overview') return getAllItems();
    const tab = MANIFEST[tabKey] || {};
    return toArray(catKey ? tab[catKey] : null);
  };

  // Modal 弹窗逻辑
  const modal = document.getElementById('icon-modal');
  const modalImg = document.getElementById('modal-img');
  const modalText = document.getElementById('modal-text');

  function openIconModal(imgSrc, name) {
    if (!modal || !modalImg || !modalText) return;
    modalImg.src = imgSrc;
    modalText.textContent = name;
    modal.classList.add('active');
    document.body.classList.add('modal-open');
  }

  if (modal) {
    modal.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.classList.remove('modal-open');
    });
  }

  // 构建单个格子
  const buildSlot = (item, language) => {
    const nameZh = item.zh || '';
    const nameEn = item.en || '';
    const displayName = language === 'zh' ? (nameZh || nameEn) : (nameEn || nameZh);

    const slot = document.createElement('div');
    slot.className = 'icon-slot clickable';
    slot.dataset.nameZh = nameZh;
    slot.dataset.nameEn = nameEn;
    slot.dataset.iconName = nameZh;
    slot.setAttribute('aria-label', displayName);

    const img = document.createElement('img');
    img.src = item.src || '';
    img.alt = displayName;
    img.loading = 'lazy';

    const mark = document.createElement('span');
    mark.className = 'icon-slot-mark';
    mark.setAttribute('aria-hidden', 'true');
    mark.style.display = 'none';
    mark.textContent = '+';
    img.addEventListener('error', () => {
      img.style.display = 'none';
      mark.style.display = 'flex';
    });

    const label = document.createElement('span');
    label.className = 'icon-slot-label';
    label.dataset.labelZh = nameZh;
    label.dataset.labelEn = nameEn;
    label.textContent = displayName;

    slot.appendChild(img);
    slot.appendChild(mark);
    slot.appendChild(label);
    slot.addEventListener('click', () => openIconModal(item.src || '', displayName));

    return slot;
  };

  // 渲染一个表格（library）
  const renderLibrary = (library, state) => {
    const language = getLanguage();
    const keyword = (state.query || '').trim().toLowerCase();

    let items = getItems(state.tabKey, state.categoryKey);
    if (keyword) {
      items = items.filter((item) => {
        const zh = String(item.zh || '').toLowerCase();
        const en = String(item.en || '').toLowerCase();
        return zh.includes(keyword) || en.includes(keyword) || String(item.num || '').includes(keyword);
      });
    }

    library.replaceChildren();

    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'icon-filter-empty';
      empty.textContent = keyword
        ? (language === 'zh' ? '暂无匹配图标' : 'No matching icons found')
        : (language === 'zh' ? '暂无图标' : 'No icons yet');
      library.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((item) => fragment.appendChild(buildSlot(item, language)));
    library.replaceChildren(fragment);
  };

  // 初始化：每个表格一个状态（当前分类 / 搜索词）
  const libraryStates = new Map();

  document.querySelectorAll('[data-icon-library]').forEach((library) => {
    const tabKey = library.dataset.iconLibrary;
    const filterBar = document.querySelector(`[data-icon-filter="${tabKey}"]`);
    const buttons = filterBar ? Array.from(filterBar.querySelectorAll('[data-icon-category]')) : [];
    const search = filterBar ? filterBar.querySelector('[data-icon-search]') : null;

    const state = {
      tabKey,
      categoryKey: tabKey === 'overview' ? null : (categoryKeyOf(buttons.find((b) => b.classList.contains('active')) || buttons[0]) || CATEGORY_KEYS[0]),
      query: ''
    };
    libraryStates.set(library, state);

    const rerender = () => renderLibrary(library, state);

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        buttons.forEach((item) => item.classList.toggle('active', item === button));
        state.categoryKey = categoryKeyOf(button) || CATEGORY_KEYS[0];
        state.query = '';
        if (search) search.value = '';
        rerender();
      });
    });

    if (search) {
      search.addEventListener('input', () => {
        state.query = search.value;
        rerender();
      });
    }

    rerender();
  });

  // Tab 切换逻辑
  const iconTabs = Array.from(document.querySelectorAll('[data-icon-tab]'));
  const iconPanes = Array.from(document.querySelectorAll('[data-icon-pane]'));
  iconTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.iconTab;
      iconTabs.forEach((item) => {
        const selected = item === tab;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-selected', String(selected));
      });
      iconPanes.forEach((pane) => {
        const selected = pane.dataset.iconPane === target;
        pane.classList.toggle('active', selected);
        pane.hidden = !selected;
      });
    });
  });

  // 语言环境监听（切换语言时重渲染标签）
  window.addEventListener('storage', () => {
    const language = getLanguage();
    document.querySelectorAll('input[data-icon-search]').forEach((input) => {
      input.placeholder = language === 'zh'
        ? (input.dataset.i18nPlaceholder || '搜索图标')
        : (input.dataset.i18nPlaceholderEn || 'Search icons');
    });
    libraryStates.forEach((state, library) => renderLibrary(library, state));
  });
})();
