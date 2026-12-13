(function () {
  'use strict';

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
      {title: 'Тренажёр', icon: 'keyboard', href: 'trainer.html'},
      {title: 'Мой прогресс', icon: 'history', href: 'account.html#profile'},
      {title: 'Настройки обучения', icon: 'settings', href: '/?settings=1'}
    ],
    pieces: [
      {title: 'Каталог произведений', icon: 'library', href: 'trainer.html?section=pieces'},
      {title: 'Мои мелодии', icon: 'music', href: 'account.html#library'},
      {title: 'Мелодии сообщества', icon: 'community', href: 'account.html#public-music'}
    ],
    profile: [
      {title: 'Профиль', icon: 'user', href: 'account.html#profile'},
      {title: 'Настройки игры', icon: 'settings', href: 'account.html#preferences'},
      {title: 'Мои мелодии', icon: 'music', href: 'account.html#library'},
      {title: 'Вход и безопасность', icon: 'shield', href: 'account.html#security'}
    ]
  };
  const titles = {course: 'Обучение', pieces: 'Произведения', profile: 'Мой аккаунт'};
  const narrow = matchMedia('(max-width: 760px)');
  let rail, list, identity, toggle, shade, page, user, group = 'root';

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
    const path = here.pathname === '/index.html' ? '/' : here.pathname;
    if (path !== there.pathname) return false;
    if (there.searchParams.get('settings')) return here.searchParams.get('settings') === '1';
    if (path === '/trainer.html') return (here.searchParams.get('section') || 'learning') === (there.searchParams.get('section') || 'learning');
    if (path === '/account.html' && !here.hash && there.hash === '#profile') return Boolean(user);
    if (path === '/account.html' && !here.hash && !there.hash) return (here.searchParams.get('mode') || 'login') === (there.searchParams.get('mode') || 'login');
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
        if ((item.group === 'course' && ((page === 'trainer' && !location.search.includes('section=pieces')) || location.hash === '#course'))
            || (item.group === 'pieces' && location.search.includes('section=pieces'))) link.setAttribute('aria-current', 'location');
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
      login.href = 'account.html';
      const join = action('a', 'Вступить', 'join');
      join.href = 'account.html?mode=register';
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

  window.MelodiaNavigation = Object.freeze({mount, account, refreshIdentity() { if (rail) renderIdentity(); }});
})();
