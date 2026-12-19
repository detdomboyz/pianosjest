'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function fixture(reduced = false) {
  class Node {
    constructor(tag, text = '') {
      this.tag = tag;
      this.text = text;
      this.children = [];
      this.dataset = {};
      this.attributes = {};
      this.classes = new Set();
      this.classList = {add: name => this.classes.add(name), remove: name => this.classes.delete(name)};
      this.isConnected = true;
    }
    get textContent() { return this.text + this.children.map(node => node.textContent).join(''); }
    set textContent(text) { this.text = text; this.children = []; }
    append(node) { this.children.push(node); node.parent = this; }
    replaceChildren(fragment) { this.text = ''; this.children = fragment.children; }
    getClientRects() { return [{}]; }
    setAttribute(name, value) { this.attributes[name] = value; }
    removeAttribute(name) { delete this.attributes[name]; }
    remove() { this.parent.children = this.parent.children.filter(node => node !== this); }
  }
  let intersect;
  const observed = new Set(), timers = new Map(), events = new Map();
  const document = {
    visibilityState: 'visible',
    createElement: tag => new Node(tag),
    createTextNode: text => new Node('#text', text),
    createDocumentFragment: () => new Node('#fragment'),
    addEventListener: (name, callback) => events.set(name, callback)
  };
  const window = {
    document, Intl,
    matchMedia: () => ({matches: reduced, addEventListener() {}}),
    IntersectionObserver: class {
      constructor(callback) { intersect = callback; }
      observe(node) { observed.add(node); }
      unobserve(node) { observed.delete(node); }
    },
    setTimeout(callback) { const key = Symbol(); timers.set(key, callback); return key; },
    clearTimeout(key) { timers.delete(key); }
  };
  vm.runInNewContext(fs.readFileSync('stickers.js', 'utf8'), {window}, {filename: 'stickers.js'});
  const container = new Node('p');
  return {
    container, document, observed, timers, events,
    render: (value, options) => window.MelodiaEmoji.render(container, value, options),
    show: () => intersect?.([...observed].map(target => ({target, isIntersecting: true})))
  };
}

test('comment overlays preserve Unicode graphemes and display markup as literal text', () => {
  const f = fixture();
  const body = 'До 👍🏽 ❤️ <strong>🎉</strong> 🇷🇺';
  f.render(body);
  assert.equal(f.container.textContent, body);
  assert.deepEqual(f.container.children.filter(node => node.className === 'melodia-emoji').map(node => node.textContent), ['👍🏽', '❤️', '🎉']);
  f.show();
  const token = f.container.children.find(node => node.textContent === '👍🏽');
  const animation = token.children[1];
  assert.match(animation.src, /^https:\/\/fonts\.gstatic\.com\/s\/e\/notoemoji\/17\.0\/1f44d_1f3fd\/512\.webp$/);
  assert.equal(animation.attributes['aria-hidden'], 'true');
  animation.onload();
  assert.ok(token.classes.has('melodia-emoji-playing'));
  assert.equal(f.container.textContent, body);
  animation.onerror();
  assert.equal(token.children.length, 1);
  assert.ok(!token.classes.has('melodia-emoji-playing'));
});

test('typing after a pasted emoji keeps its preview and an empty draft clears it', () => {
  const f = fixture();
  f.render('Привет 🎉', {preview: true});
  const token = f.container.children[0];
  f.render('Привет 🎉 ещё текст', {preview: true});
  assert.equal(f.container.children[0], token);
  assert.equal(f.container.textContent, '🎉');
  f.render('', {preview: true});
  assert.equal(f.container.hidden, true);
  assert.equal(f.container.textContent, '');
});

test('motion respects the browser preference, limits concurrent images and stops in a hidden tab', () => {
  const reduced = fixture(true);
  reduced.render('🎉');
  reduced.show();
  assert.equal(reduced.container.children[0].children.length, 1);
  const f = fixture();
  f.render('🎉🎉🎉🎉🎉');
  f.show();
  assert.equal(f.container.children.filter(node => node.children.length === 2).length, 4);
  f.document.visibilityState = 'hidden';
  f.events.get('visibilitychange')();
  assert.equal(f.container.children.filter(node => node.children.length === 2).length, 0);
  assert.equal(f.timers.size, 0);
  assert.equal(f.container.textContent, '🎉🎉🎉🎉🎉');
});
