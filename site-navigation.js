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

  const routes = Object.freeze({trainerPath, trainerQuery, trainerUrl});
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
      {title: 'Маршрут курса', icon: 'course', href: '/#course'},
      {title: 'Тренажёр', icon: 'keyboard', href: '/trainer'},
      {title: 'Мой прогресс', icon: 'history', href: '/account#profile'},
      {title: 'Настройки обучения', icon: 'settings', href: '/?settings=1'}
    ],
    pieces: [
      {title: 'Каталог произведений', icon: 'library', href: '/trainer/pieces'},
      {title: 'Мои мелодии', icon: 'music', href: '/account#library'},
      {title: 'Мелодии сообщества', icon: 'community', href: '/account#public-music'}
    ],
    profile: [
      {title: 'Профиль', icon: 'user', href: '/account#profile'},
      {title: 'Настройки игры', icon: 'settings', href: '/account#preferences'},
      {title: 'Мои мелодии', icon: 'music', href: '/account#library'},
      {title: 'Вход и безопасность', icon: 'shield', href: '/account#security'}
    ]
  };
  const titles = {course: 'Обучение', pieces: 'Произведения', profile: 'Мой аккаунт'};
  const narrow = matchMedia('(max-width: 760px)');
  let rail, list, identity, toggle, shade, page, user, section, group = 'root';

  function node(tag, className) {
    const result = document.createElement(tag);
    result.className = className;
    return result;
  }

  function action(tag, title, icon) {
    const control = node(tag, 'portal-link with-sticker');
    if (tag === 'button') control.type = 'button';
    control.append(window.MelodiaStickers.create(icon), document.createTextNode(title));
    return control;
  }

  function matches(href) {
    const here = new URL(location.href);
    const there = new URL(href, here);
    if (page === 'trainer' && trainerPath.test(there.pathname)) {
      return (section || trainerQuery(here).get('section') || 'learning') === (trainerQuery(there).get('section') || 'learning');
    }
    const path = here.pathname === '/index.html' ? '/' : here.pathname;
    if (path !== there.pathname) return false;
    if (there.searchParams.get('settings')) return here.searchParams.get('settings') === '1';
    if (path === '/account' && !here.hash && there.hash === '#profile') return Boolean(user);
    if (path === '/account' && !here.hash && !there.hash) return (here.searchParams.get('mode') || 'login') === (there.searchParams.get('mode') || 'login');
    return here.hash === there.hash && here.search === there.search;
  }

  function render(focusBack = false) {
    list.replaceChildren();
    if (group !== 'root') {
      const back = action('button', 'Назад', 'back');
      back.classList.add('portal-back');
      back.addEventListener('click', () => {
        const from = group;
        group = 'root';
        render();
        (list.querySelector('[data-group="' + from + '"]') || identity.firstElementChild)?.focus();
      });
      const heading = node('h2', 'portal-group-name');
      heading.textContent = titles[group];
      list.append(back, heading);
    }
    for (const item of groups[group]) {
      const link = action(item.href ? 'a' : 'button', item.title, item.icon);
      if (item.href) {
        link.href = item.href;
        if (matches(item.href)) link.setAttribute('aria-current', 'page');
        link.addEventListener('click', () => setOpen(false));
      } else {
        link.dataset.group = item.group;
        const arrow = node('span', 'portal-chevron');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '›';
        link.append(arrow);
        const catalog = page === 'trainer' ? (section || trainerQuery(location).get('section') || 'learning') : null;
        if ((item.group === 'course' && (catalog === 'learning' || location.hash === '#course'))
            || (item.group === 'pieces' && catalog === 'pieces')) link.setAttribute('aria-current', 'location');
        link.addEventListener('click', () => { group = item.group; render(true); });
      }
      list.append(link);
    }
    if (focusBack) list.querySelector('.portal-back')?.focus();
  }

  function renderIdentity() {
    identity.replaceChildren();
    if (user) {
      const profile = action('button', 'Аккаунт', 'user');
      profile.addEventListener('click', () => { group = 'profile'; render(true); });
      identity.append(profile);
    } else {
      const login = action('a', 'Войти', 'login');
      login.href = '/account';
      const join = action('a', 'Вступить', 'join');
      join.href = '/account?mode=register';
      if (matches(join.href)) join.setAttribute('aria-current', 'page');
      if (matches(login.href)) login.setAttribute('aria-current', 'page');
      identity.append(login, join);
    }
  }

  function setOpen(open, restoreFocus = false) {
    document.body.classList.toggle('portal-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    shade.hidden = !open;
    rail.inert = (narrow.matches || page === 'trainer') && !open;
    if (open) (rail.querySelector('.portal-back') || list.querySelector('.portal-link'))?.focus();
    if (restoreFocus) toggle.focus();
  }

  function mount(kind) {
    if (rail || !document.body || !window.MelodiaStickers) return;
    page = kind;
    rail = node('aside', 'portal-rail');
    rail.id = 'portal-rail';
    const brand = action('a', 'melodiajest', 'keyboard');
    brand.href = '/';
    brand.classList.add('portal-brand');
    brand.translate = false;
    list = node('nav', 'portal-nav');
    list.setAttribute('aria-label', 'Разделы melodiajest');
    identity = node('div', 'portal-identity');
    rail.append(brand, list, identity);
    const bar = node('div', 'portal-menu-bar');
    toggle = action('button', 'Меню', 'cards');
    toggle.setAttribute('aria-controls', rail.id);
    shade = node('div', 'portal-menu-shade');
    shade.hidden = true;
    shade.setAttribute('aria-hidden', 'true');
    shade.addEventListener('click', () => setOpen(false, true));
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true', toggle.getAttribute('aria-expanded') === 'true'));
    bar.append(toggle);
    document.body.prepend(bar, rail, shade);
    document.body.dataset.coral = '';
    document.body.dataset.portalPage = kind;
    document.body.classList.add('portal-ready');
    render();
    renderIdentity();
    setOpen(false);
    narrow.addEventListener('change', () => setOpen(false));
    window.addEventListener('hashchange', () => render());
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        event.preventDefault();
        setOpen(false, true);
      }
    });
  }

  function account(value) {
    const signedIn = Boolean(value);
    if (signedIn === Boolean(user)) return;
    user = signedIn;
    if (!signedIn && group === 'profile') group = 'root';
    if (rail) { render(); renderIdentity(); }
  }

  window.MelodiaNavigation = Object.freeze({
    mount, account,
    refreshIdentity() { if (rail) renderIdentity(); },
    trainerSection(value) {
      if (value === section) return;
      section = value;
      if (rail && page === 'trainer') render();
    }
  });
})(typeof window === 'object' ? window : globalThis);
