(function () {
  'use strict';

  const phrase = [60, 62, 64, 60];
  const noteNames = ['До', 'До♯', 'Ре', 'Ре♯', 'Ми', 'Фа', 'Фа♯', 'Соль', 'Соль♯', 'Ля', 'Ля♯', 'Си'];
  const bindings = {KeyT: 60, KeyY: 62, KeyU: 64, KeyI: 65, KeyO: 67, KeyP: 69, KeyA: 71};
  const whiteBindings = ['T', 'Y', 'U', 'I', 'O', 'P', 'A'];
  const whites = new Set([0, 2, 4, 5, 7, 9, 11]);
  const toleranceMs = 150;

  function record(round, note, at) {
    const elapsed = at - round.start;
    const index = Math.round(elapsed / round.beat);
    if (index < 0 || index >= phrase.length) return;
    if (round.taps[index]) round.extra += 1;
    else round.taps[index] = {note, delta: elapsed - index * round.beat};
  }

  function score(round) {
    let notes = 0, rhythm = 0, firstError = '';
    const states = phrase.map((note, i) => {
      const tap = round.taps[i], name = noteNames[note % 12], beat = i + 1;
      if (!tap) {
        firstError ||= 'На доле ' + beat + ' пропущена нота ' + name + '.';
        return 'off';
      }
      if (tap.note !== note) {
        firstError ||= 'На доле ' + beat + ' ожидалась нота ' + name + '.';
        return 'off';
      }
      notes += 1;
      if (Math.abs(tap.delta) <= toleranceMs) { rhythm += 1; return 'on'; }
      firstError ||= 'Нота ' + name + ' на доле ' + beat + ' прозвучала на ' + Math.round(Math.abs(tap.delta)) + ' мс ' + (tap.delta < 0 ? 'раньше.' : 'позже.');
      return 'off';
    });
    const feedback = firstError || 'Все четыре ноты попали в ритм.';
    return {notes, rhythm, states, feedback: feedback + (round.extra ? ' Лишние нажатия (' + round.extra + ').' : '')};
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = {record, score};
    return;
  }
  const panel = document.getElementById('guest-practice');
  if (!panel || document.documentElement.hasAttribute('data-phone-overview')) return;
  const listen = document.getElementById('demo-listen');
  const start = document.getElementById('demo-start');
  const tempo = document.getElementById('demo-tempo');
  const keyboard = document.getElementById('demo-keys');
  const status = document.getElementById('demo-result');
  const beats = [...panel.querySelectorAll('[data-beat]')];
  const keys = new Map();
  let audio, round, timers = [], busy = false;
  let whiteIndex = 0;
  for (let i = 0; i < noteNames.length; i++) {
    const key = document.createElement('button');
    key.type = 'button';
    key.dataset.note = String(60 + i);
    key.textContent = noteNames[i];
    if (whites.has(i)) {
      const label = document.createElement('span');
      label.textContent = whiteBindings[whiteIndex++];
      key.append(label);
    } else {
      key.className = 'demo-black';
      key.style.left = (whiteIndex * 100 / 7) + '%';
    }
    key.setAttribute('aria-label', noteNames[i] + ' первой октавы');
    keys.set(60 + i, key);
    keyboard.append(key);
  }

  function prepareAudio() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      audio ??= new Audio();
      if (audio.state === 'suspended') return audio.resume().catch(() => {});
    } catch { /* The visual pulse is usable with audio disabled. */ }
  }

  function tone(note, length, volume) {
    if (audio?.state !== 'running' || panel.hidden || document.hidden) return;
    const signal = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime;
    signal.frequency.value = 440 * 2 ** ((note - 69) / 12);
    signal.type = length < .1 ? 'sine' : 'triangle';
    gain.gain.setValueAtTime(.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + .01);
    gain.gain.exponentialRampToValueAtTime(.001, now + length);
    signal.connect(gain).connect(audio.destination);
    signal.onended = () => { signal.disconnect(); gain.disconnect(); };
    signal.start(now);
    signal.stop(now + length + .01);
  }

  function highlight(index) {
    beats.forEach((element, i) => { element.dataset.active = String(i === index); });
    for (const [note, key] of keys) key.dataset.current = String(note === phrase[index]);
  }

  function setBusy(value) {
    busy = value;
    listen.disabled = start.disabled = tempo.disabled = value;
  }

  function finish() {
    timers.forEach(clearTimeout);
    timers = [];
    round = undefined;
    setBusy(false);
    highlight(-1);
  }

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }

  function run(listenOnly) {
    if (busy) return;
    void prepareAudio();
    beats.forEach(element => { delete element.dataset.result; });
    setBusy(true);
    const beat = 60000 / Number(tempo.value), countIn = listenOnly ? 0 : 2, delay = 130;
    if (!listenOnly) round = {beat, start: performance.now() + delay + beat * countIn, taps: [null, null, null, null], extra: 0};
    status.textContent = listenOnly ? 'Послушай четыре ноты.' : 'Сыграй после двух ударов отсчёта.';
    for (let tick = 0; tick < countIn + phrase.length; tick++) {
      later(() => {
        const index = tick - countIn;
        if (index >= 0) highlight(index);
        if (listenOnly) tone(phrase[index], .46, .10);
        else tone(index < 0 ? 93 : 86, .075, .075);
      }, delay + beat * tick);
    }
    later(() => {
      if (round) {
        const result = score(round);
        result.states.forEach((value, i) => { beats[i].dataset.result = value; });
        status.textContent = 'Ноты ' + result.notes + '/4 · Ритм ' + result.rhythm + '/4. ' + result.feedback;
      } else status.textContent = 'Теперь попробуй сыграть под пульс.';
      finish();
    }, delay + beat * (countIn + phrase.length - .5));
  }

  function play(note) {
    const resumed=prepareAudio();
    if(resumed)void resumed.then(()=>tone(note,.42,.12));
    else tone(note,.42,.12);
    if (round) record(round, note, performance.now());
  }

  keyboard.addEventListener('pointerdown', event => {
    const key = event.target.closest('button[data-note]');
    if (key && event.button === 0) play(Number(key.dataset.note));
  });
  keyboard.addEventListener('click', event => {
    const key = event.target.closest('button[data-note]');
    if (key && event.detail === 0) play(Number(key.dataset.note));
  });
  document.addEventListener('keydown', event => {
    if (!round || panel.hidden || event.repeat || event.shiftKey || event.metaKey || event.ctrlKey || event.altKey || event.target.closest('input, textarea, select, [contenteditable]')) return;
    const note = bindings[event.code];
    if (note) { event.preventDefault(); play(note); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && busy) { finish(); status.textContent = 'Попытка прервана. Сыграй ещё раз.'; }
  });
  listen.addEventListener('click', () => run(true));
  start.addEventListener('click', () => run(false));
})();
