(function (root) {
  'use strict';

  function markup(name) {
    if (!/^[a-z][a-z-]+$/.test(name)) throw new TypeError('Invalid sticker name');
    return '<svg class="sticker" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="stickers.svg#' + name + '"></use></svg>';
  }

  function create(name) {
    const template = root.document.createElement('template');
    template.innerHTML = markup(name);
    return template.content.firstElementChild;
  }

  root.MelodiaStickers = Object.freeze({markup, create});
})(window);
