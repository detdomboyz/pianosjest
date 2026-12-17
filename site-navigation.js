(function (root) {
  'use strict';

  const pathId = '[A-Za-z0-9][A-Za-z0-9._~-]*';
  const validPathId = new RegExp('^' + pathId + '(?![\\s\\S])');
  const trainerPath = new RegExp('^/trainer(?:/(?:(lessons|pieces)(?:/(' + pathId + '))?|(library|publications)/(' + pathId + ')))?/?$');
  const melodyKeys = {library: 'privateMelody', publications: 'publication'};

  function trainerQuery(address) {
    const query = new URLSearchParams(address.search);
    let pathname;
    try { pathname = decodeURI(address.pathname); }
    catch { return query; }
    const match = trainerPath.exec(pathname);
    if (!match) return query;
    const [, catalog, lesson, collection, melody] = match;
    if (lesson || melody) {
      for (const key of ['lesson', 'privateMelody', 'publication']) query.delete(key);
      query.set(lesson ? 'lesson' : melodyKeys[collection], lesson || melody);
    }
    if (catalog || collection) query.set('section', catalog === 'lessons' ? 'learning' : 'pieces');
    return query;
  }

  function trainerUrl(options, hash = '') {
    const query = new URLSearchParams(options);
    const section = query.get('section');
    const lesson = query.get('lesson');
    const lessonInPath = validPathId.test(lesson || '');
    const privateId = query.get('privateMelody');
    const publicId = query.get('publication');
    let path = '/trainer';
    if (privateId || publicId) {
      const id = privateId || publicId;
      if (!(privateId && publicId) && validPathId.test(id)) {
        path += (privateId ? '/library/' : '/publications/') + id;
        query.delete(privateId ? 'privateMelody' : 'publication');
        query.delete('section');
        query.delete('lesson');
      }
    } else {
      if (section === 'pieces') path += '/pieces';
      else if (section === 'learning' || lessonInPath) path += '/lessons';
      if (section === 'pieces' || section === 'learning') query.delete('section');
      if (lessonInPath) {
        path += '/' + lesson;
        query.delete('lesson');
      }
    }
    const search = query.toString();
    return path + (search ? '?' + search : '') + hash;
  }

  function portalDestination(address, section) {
    const path = address.pathname;
    if (path === '/trainer.html' || trainerPath.test(path)) {
      const query = trainerQuery(address);
      if (query.has('privateMelody')) return '/account#library';
      if (query.has('publication')) return '/account#public-music';
      return (section || query.get('section')) === 'pieces' ? '/trainer/pieces' : '/trainer/lessons';
    }
    if (['/account', '/account/', '/account.html'].includes(path)) {
      if (address.hash === '#marketing') return '/account#admin';
      const hash = ['#library', '#preferences', '#public-music', '#admin'].includes(address.hash) ? address.hash : '#profile';
      return '/account' + hash;
    }
    if (new URLSearchParams(address.search).get('settings') === '1') return '/?settings=1';
    const view = homeView(address.hash);
    return view === 'home' ? '/' : '/#' + view;
  }

  function homeView(hash) {
    return ['#course', '#progress', '#ratings', '#community'].includes(hash) ? hash.slice(1) : 'home';
  }

  function catalogStartsOpen(address, section) {
    const query = trainerQuery(address);
    return section === 'pieces' && !query.has('lesson') &&
      query.get('challenge') !== '1' && !/^[a-f0-9-]{36}$/.test(query.get('attempt') || '');
  }

  const routes = Object.freeze({trainerPath, trainerQuery, trainerUrl, portalDestination, homeView, catalogStartsOpen});
  if (typeof module === 'object' && module.exports) {
    module.exports = routes;
    return;
  }
  root.MelodiaRoutes = routes;

  const groups = {
    root: [
      {title: 'Главная', icon: 'music', href: '/'},
      {title: 'Обучение', icon: 'course', group: 'course'},
      {title: 'Произведения', icon: 'library', group: 'pieces'},
      {title: 'Рейтинги', icon: 'star', href: '/#ratings'},
      {title: 'Сообщество', icon: 'community', href: '/#community'}
    ],
    course: [
      {title: 'Маршрут курса', note: 'Главы и список уроков', icon: 'course', href: '/#course'},
      {title: 'Уроки', note: 'Каталог упражнений и тренажёр', icon: 'keyboard', href: '/trainer/lessons'},
      {title: 'Прогресс курса', note: 'Зачёты и история игры', icon: 'history', href: '/#progress'},
      {title: 'Настройки курса', note: 'Порядок уроков и шкала оценок', icon: 'settings', href: '/?settings=1', signedIn: true}
    ],
    pieces: [
      {title: 'Каталог произведений', note: 'Разбор музыки по фрагментам', icon: 'library', href: '/trainer/pieces'},
      {title: 'Мои мелодии', note: 'Личные записи и черновики', guestNote: 'Войти для доступа к своим записям', icon: 'music', href: '/account#library'},
      {title: 'Музыка сообщества', note: 'Мелодии, открытые авторами', icon: 'community', href: '/account#public-music'}
    ]
  };
  const narrow = matchMedia('(max-width: 760px)');
  let rail, list, identity, toggle, shade, page, section, destination, notifications, chiefAdmin=false;
  let catalogSlot, catalogToggle, onTrainerLayout;
  let user = false, group = 'root', currentGroup = 'root', railOpen = false, catalogMounted = false;

  function node(tag, className) {
    const result = document.createElement(tag);
    result.className = className;
    return result;
  }

  function action(tag, title, icon) {
    const control = node(tag, 'portal-link with-sticker');
    if (tag === 'button') control.type = 'button';
    const label = node('span', 'portal-link-label');
    label.textContent = title;
    control.append(window.MelodiaStickers.create(icon), label);
    return control;
  }

  function closeForLink(event) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = event.currentTarget.getAttribute('href');
    if (catalogSlot?.firstElementChild && target === catalogHref() && target === destination) {
      event.preventDefault();
      openCatalog();
      return;
    }
    setOpen(false);
  }

  function navigate(title, icon, href) {
    const link = action('a', title, icon);
    link.href = href;
    link.addEventListener('click', closeForLink);
    return link;
  }

  function markIdentity() {
    let active = destination;
    if (!user) {
      active = null;
      if (page === 'account' && destination !== '/account#public-music') {
        const registering = new URLSearchParams(location.search).get('mode') === 'register';
        active = registering ? '/account?mode=register' : '/account';
      }
    }
    for (const link of identity.querySelectorAll('a')) {
      if (link.getAttribute('href') === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
  }

  function syncRoute() {
    const next = portalDestination(location, section);
    if (next === destination) return;
    destination = next;
    currentGroup = ['course', 'pieces'].find(id => groups[id].some(item => item.href === next)) || 'root';
    if (group !== 'catalog') group = currentGroup;
    render();
    markIdentity();
  }

  function render(focusBack = false) {
    list.replaceChildren();
    const parentGroup = group === 'catalog' ? (section === 'pieces' ? 'pieces' : 'course') : group;
    const parent = groups.root.find(item => item.group === parentGroup);
    const catalogTitle = section === 'pieces' ? 'Каталог' : 'Уроки';
    list.setAttribute('aria-label', group === 'catalog' ? parent.title + ' / ' + catalogTitle : parent?.title || 'Разделы melodiajest');
    if (group !== 'root') {
      const back = action('button', group === 'catalog' ? (parentGroup === 'course' ? 'К обучению' : 'К произведениям') : 'Назад в меню', 'back');
      back.classList.add('portal-back');
      back.addEventListener('click', () => {
        const from = group;
        group = from === 'catalog' ? parentGroup : 'root';
        render();
        const previous = from === 'catalog' ? list.querySelector('[href="' + catalogHref() + '"]') : list.querySelector('[data-group="' + from + '"]');
        previous?.focus();
      });
      const heading = node('h2', 'portal-group-name');
      heading.textContent = group === 'catalog' ? parent.title + ' / ' + catalogTitle : parent.title;
      list.append(back, heading);
    }
    for (const item of groups[group] || []) {
      if (item.signedIn && !user) continue;
      const link = item.href ? navigate(item.title, item.icon, item.href) : action('button', item.title, item.icon);
      if (item.href) {
        if (item.href === destination) link.setAttribute('aria-current', 'page');
        if (item.note) {
          const note = node('span', 'portal-link-note');
          note.id = 'portal-note-' + group + '-' + list.childElementCount;
          note.textContent = (!user && item.guestNote) || item.note;
          link.setAttribute('aria-label', item.title);
          link.setAttribute('aria-describedby', note.id);
          link.lastElementChild.append(note);
          link.classList.add('portal-destination');
        }
      } else {
        link.dataset.group = item.group;
        const arrow = node('span', 'portal-chevron');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '›';
        link.append(arrow);
        if (item.group === currentGroup) link.setAttribute('aria-current', 'location');
        link.addEventListener('click', () => { group = item.group; render(true); });
      }
      list.append(link);
    }
    renderCatalogVisibility();
    if (focusBack) list.querySelector('.portal-back')?.focus();
  }

  function catalogHref() {
    return section === 'pieces' ? '/trainer/pieces' : '/trainer/lessons';
  }

  function renderCatalogVisibility() {
    if (!catalogSlot) return;
    const available = Boolean(catalogSlot.firstElementChild);
    const visible = available && railOpen && group === 'catalog';
    catalogSlot.hidden = !visible;
    rail.classList.toggle('portal-rail-catalog', visible);
    catalogToggle.hidden = !available;
    catalogToggle.setAttribute('aria-expanded', String(visible));
    const title = section === 'pieces' ? (visible ? 'Скрыть каталог' : 'Каталог') : (visible ? 'Скрыть уроки' : 'Уроки');
    catalogToggle.lastElementChild.textContent = title;
  }

  function openCatalog() {
    group = 'catalog';
    render();
    setOpen(true);
    (catalogSlot.querySelector('#lesson-search') || list.querySelector('.portal-back'))?.focus({preventScroll: true});
  }

  function trainerCatalog(sidebar, value, onLayout) {
    if (!catalogSlot) return;
    section = value;
    syncRoute();
    catalogSlot.replaceChildren(...(sidebar ? [sidebar] : []));
    onTrainerLayout = onLayout;
    if (!sidebar && group === 'catalog') {
      group = currentGroup;
      render();
    }
    if (sidebar && !catalogMounted) {
      catalogMounted = true;
      if (catalogStartsOpen(location, section)) {
        group = 'catalog';
        render();
        setOpen(true);
        return;
      }
    }
    renderCatalogVisibility();
    if (!catalogSlot.hidden && sidebar) onTrainerLayout?.();
  }

  function renderIdentity() {
    identity.replaceChildren();
    identity.classList.toggle('portal-identity-signed-in', user);
    if (user) {
      const settings = navigate('Настройки', 'settings', '/account#preferences');
      const updates = action('button', 'Уведомления', 'bell');
      updates.setAttribute('aria-haspopup', 'dialog');
      updates.addEventListener('click', openNotifications);
      const shortcuts = node('div', 'portal-shortcuts');
      shortcuts.append(settings, updates);
      const profile = navigate('Аккаунт', 'user', '/account#profile');
      profile.classList.add('portal-account');
      identity.append(shortcuts, profile);
      if (chiefAdmin) identity.append(navigate('Администрирование', 'shield', '/account#admin'));
    } else {
      identity.append(navigate('Войти', 'login', '/account'), navigate('Вступить', 'join', '/account?mode=register'));
    }
    markIdentity();
  }

  function openNotifications() {
    if (!notifications) {
      notifications = node('dialog', 'portal-notifications');
      const heading = node('h2', 'with-sticker');
      heading.id = 'portal-notifications-title';
      heading.append(window.MelodiaStickers.create('bell'), 'Уведомления');
      notifications.setAttribute('aria-labelledby', heading.id);
      const close = action('button', 'Закрыть', 'close');
      close.addEventListener('click', () => notifications.close());
      const header = node('div', 'portal-notifications-head');
      header.append(heading, close);
      const entries = node('ul', 'portal-update-list');
      for (const [title, detail] of [
        ['Разделы курса и произведений', 'Пункты меню показывают, куда ведут. Текущее место выделено.'],
        ['Единый вход', 'Сеанс libreta или praicer открывает связанный профиль с прогрессом.'],
        ['Виртуальное пианино', 'Переключайся между крупными клавишами и полным диапазоном до 88 клавиш.']
      ]) {
        const entry = node('li', 'portal-update');
        const name = node('strong', '');
        name.textContent = title;
        const text = node('p', '');
        text.textContent = detail;
        entry.append(name, text);
        entries.append(entry);
      }
      notifications.append(header, entries);
      document.body.append(notifications);
    }
    if (!notifications.open) notifications.showModal();
  }

  function setOpen(open, moveFocus = false) {
    railOpen = open;
    document.body.classList.toggle('portal-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    shade.hidden = !open || page === 'trainer';
    rail.inert = (narrow.matches || page === 'trainer') && !open;
    renderCatalogVisibility();
    onTrainerLayout?.();
    if (open && moveFocus) (rail.querySelector('.portal-back') || list.querySelector('.portal-link'))?.focus();
    if (!open && moveFocus) toggle.focus();
  }

  function mount(kind) {
    if (rail || !document.body || !window.MelodiaStickers) return;
    page = kind;
    rail = node('aside', 'portal-rail');
    rail.id = 'portal-rail';
    const brand = navigate('melodiajest', 'keyboard', '/');
    brand.classList.add('portal-brand');
    brand.translate = false;
    list = node('nav', 'portal-nav');
    identity = node('div', 'portal-identity');
    rail.append(brand, list, identity);
    const bar = node('div', 'portal-menu-bar');
    toggle = action('button', 'Меню', 'cards');
    toggle.setAttribute('aria-controls', rail.id);
    shade = node('div', 'portal-menu-shade');
    shade.hidden = true;
    shade.setAttribute('aria-hidden', 'true');
    shade.addEventListener('click', () => setOpen(false, true));
    bar.append(toggle);
    toggle.addEventListener('click', () => setOpen(!railOpen, true));
    if (kind === 'trainer') {
      catalogSlot = node('div', 'portal-catalog');
      catalogSlot.id = 'player-catalog';
      rail.insertBefore(catalogSlot, identity);
      catalogToggle = action('button', 'Уроки', 'book');
      catalogToggle.id = 'player-catalog-toggle';
      catalogToggle.setAttribute('aria-controls', catalogSlot.id);
      catalogToggle.addEventListener('click', () => {
        if (catalogSlot.hidden) openCatalog();
        else {
          setOpen(false);
          document.querySelector('.lesson-name')?.focus({preventScroll: true});
        }
      });
      bar.append(catalogToggle);
    }
    document.body.prepend(bar, rail, shade);
    document.body.dataset.coral = '';
    document.body.dataset.portalPage = kind;
    document.body.classList.add('portal-ready');
    syncRoute();
    renderIdentity();
    setOpen(false);
    narrow.addEventListener('change', () => setOpen(page === 'trainer' && railOpen));
    window.addEventListener('hashchange', () => { syncRoute(); markIdentity(); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !document.querySelector('dialog[open], .trainer-float:not([hidden])') && toggle.getAttribute('aria-expanded') === 'true') {
        event.preventDefault();
        setOpen(false, true);
      }
    });
  }

  function account(value, admin) {
    const signedIn = Boolean(value);
    const permission = signedIn && admin === true;
    if (signedIn === user && permission === chiefAdmin) return;
    user = signedIn;
    chiefAdmin = permission;
    if (rail) { render(); renderIdentity(); }
  }

  window.MelodiaNavigation = Object.freeze({
    mount, account, openNotifications, trainerCatalog,
    catalogIsOpen: () => Boolean(catalogSlot && !catalogSlot.hidden),
    refreshIdentity() { if (rail) markIdentity(); },
    trainerSection(value) {
      section = value;
      if (rail && page === 'trainer') syncRoute();
    }
  });

  function startHostedTrainer() {
    const touch = '(pointer: coarse) and (hover: none)';
    const phone = matchMedia(touch + ' and (max-width: 760px), ' + touch + ' and (max-width: 980px) and (max-height: 500px)').matches;
    if (phone) document.documentElement.dataset.phoneOverview = '';

    const program = document.getElementById('trainer-program');
    if (!program) return;

    const address = new URL(location.href);
    const view = address.searchParams.get('view');
    const app = document.getElementById('app');
    if (view === 'overview' || (view !== 'full' && phone)) {
      address.searchParams.set('view', 'full');
      document.getElementById('trainer-open-full').href = address.href;
      document.body.dataset.coral = '';
      app.hidden = true;
      document.getElementById('trainer-overview').hidden = false;
      return;
    }

    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.textContent = 'Открываем тренажёр…';
    app.append(status);
    const loading = Array.from(program.content.querySelectorAll('script[src]'), source => new Promise((resolve, reject) => {
      const script = document.createElement('script');
      // Load in parallel, with the same execution order as the local trainer.
      script.async = false;
      script.src = source.getAttribute('src');
      script.onload = resolve;
      script.onerror = reject;
      program.before(script);
    }));
    Promise.all(loading).then(() => {
      const main = document.createElement('script');
      main.textContent = program.content.querySelector('script:not([src])').textContent;
      program.replaceWith(main);
    }).catch(() => {
      status.textContent = 'Не удалось загрузить тренажёр. Обнови страницу.';
    });
  }
  if (root.PBT_RUNTIME?.serviceVersion === 1) startHostedTrainer();
})(typeof window === 'object' ? window : globalThis);
