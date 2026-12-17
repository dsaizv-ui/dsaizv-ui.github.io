/* Draws the playable room. The rules live in room-rules.js. */
(function () {
  const el = document.querySelector('[data-room]');
  if (!el) return;
  const { ROOM, DIRS, start, tile, play } = window.RoomRules;

  /* Frames from the game, 48 x 48 each. One row per animation: [row, seconds per frame, loops]. */
  const ANIM = {
    idle:        [0, [.667, .117, .717, .25], true],
    'walk-right':[1, [.085, .085, .085, .085], true],
    'walk-up':   [2, [.085, .085, .085, .085], true],
    'walk-down': [3, [.085, .085, .085, .085], true],
    'hit-right': [4, [.167, .167, .167, .083]],
    'hit-up':    [5, [.167, .167, .167, .083]],
    'hit-down':  [6, [.167, .167, .167, .083]],
    cheer:       [7, [.083, .167, .333, .083]],
    slime:       [8, [.583, .117, .517, .1], true],
    splat:       [9, Array(13).fill(.06)]
  };
  const STEP = .24, calm = matchMedia('(prefers-reduced-motion: reduce)');
  const CARD = { 1: 'boot-1', 2: 'boot-2', s: 'spear-1' };
  const NAME = { 1: 'Walk one tile', 2: 'Walk two tiles', s: 'Strike the next tile' };
  const TILE = { '#': 'wall', o: 'pit', D: 'door' };
  const PROPS = ['barrel', 'pillar'];

  let s, picked, used, hero, turn = 0;

  el.innerHTML = `<div class="stage"><i class="torch"></i><i class="torch"></i><div class="grid" role="group" aria-label="Room, five by five tiles"></div></div>
    <div class="hand" role="group" aria-label="Your cards"></div>
    <p class="say" aria-live="polite"></p>
    <button class="reset" type="button">Deal again</button>
    <p class="note">Art from Square Keeper, with dungeon and monster packs by WONDERDOT. The room was made for this page and is not a level from the game.</p>`;
  const stage = el.querySelector('.stage'), grid = el.querySelector('.grid'), hand = el.querySelector('.hand'), say = el.querySelector('.say');

  /* One art pixel is always a whole number of screen pixels, so the sprites stay sharp. */
  function fit() {
    const dpr = window.devicePixelRatio || 1;
    stage.style.setProperty('--px', Math.max(1, Math.floor(stage.parentNode.querySelector('.hand').clientWidth / 112 * dpr) / dpr) + 'px');
  }

  const wait = t => new Promise(done => setTimeout(done, t * 1000));
  function frame(p, row, i) { p.style.setProperty('--row', row); p.style.setProperty('--col', i); }

  /* Plays an animation on a piece. A new one on the same piece replaces it. */
  async function animate(p, name, flip) {
    const [row, times, loops] = ANIM[name], id = p.run = {};
    p.classList.toggle('flip', !!flip);
    frame(p, row, 0);
    if (calm.matches) { if (name === 'splat') p.classList.add('gone'); return; }
    do {
      for (let i = 0; i < times.length; i++) {
        frame(p, row, i);
        await wait(times[i]);
        if (p.run !== id || !p.isConnected) return;
      }
    } while (loops);
    if (name === 'splat') p.classList.add('gone');
  }

  function place(p, x, y, time) {
    p.style.setProperty('--t', (calm.matches ? 0 : time || 0) + 's');
    p.style.setProperty('--x', x); p.style.setProperty('--y', y); p.style.zIndex = y * 2 + 1;
  }

  /* The rules have already moved on; this shows what happened. A faster player simply cuts it short. */
  async function perform(from, to, dir) {
    const me = ++turn, flip = dir === 'left', way = flip ? 'right' : dir;
    const hit = from.enemies.find(e => !to.enemies.includes(e));
    place(hero, from.x, from.y);
    if (hit) {
      const foe = grid.querySelector(`[data-enemy="${hit}"]`);
      const swing = animate(hero, 'hit-' + way, flip);
      if (!calm.matches) await wait(.17);
      animate(foe, 'splat');
      await swing;
    } else {
      const tiles = Math.abs(to.x - from.x) + Math.abs(to.y - from.y);
      hero.offsetWidth;
      place(hero, to.x, to.y, STEP * tiles);
      animate(hero, 'walk-' + way, flip);
      if (!calm.matches) await wait(STEP * tiles);
    }
    if (me !== turn) return;
    if (to.won) await animate(hero, 'cheer');
    if (me === turn && !(to.won && calm.matches)) animate(hero, 'idle');
  }

  /* Cards keep their place on the table, so state uses indexes into ROOM.hand. */
  const handIndex = i => ROOM.hand.slice(0, i).filter((_, j) => !used.has(j)).length;

  function targets() {
    if (picked === null) return {};
    const out = {};
    for (const d in DIRS) {
      if (!play(ROOM, s, handIndex(picked), d)) continue;
      const n = ROOM.hand[picked] === 's' ? 1 : +ROOM.hand[picked];
      out[(s.x + DIRS[d][0] * n) + ',' + (s.y + DIRS[d][1] * n)] = d;
    }
    return out;
  }

  function anyMove() {
    return s.hand.some((_, i) => Object.keys(DIRS).some(d => play(ROOM, s, i, d)));
  }

  function draw(message) {
    const to = targets();
    grid.querySelectorAll('.cell').forEach(c => c.remove());
    const cells = [];
    ROOM.map.forEach((row, y) => [...row].forEach((_, x) => {
      const kind = TILE[tile(ROOM, x, y)] || '', dir = to[x + ',' + y];
      const c = document.createElement(dir ? 'button' : 'div');
      c.className = `cell ${kind} ${kind === 'door' && !s.enemies.length ? 'open' : ''}`;
      if (dir) { c.type = 'button'; c.dataset.dir = dir; c.setAttribute('aria-label', `${NAME[ROOM.hand[picked]]}, ${dir}`); }
      cells.push(c);
    }));
    grid.prepend(...cells);
    hand.querySelectorAll('.card').forEach((b, i) => {
      b.classList.toggle('used', used.has(i));
      b.setAttribute('aria-pressed', picked === i);
    });
    if (message) say.textContent = message;
  }

  function pick(i) {
    if (s.won || used.has(i)) return;
    picked = picked === i ? null : i;
    const n = Object.keys(targets()).length;
    draw(picked === null ? 'Pick a card.' : n ? `${NAME[ROOM.hand[i]]}. Choose a lit tile or use the arrow keys.`
      : `${NAME[ROOM.hand[i]]}: nowhere to use it from here.`);
  }

  function go(dir) {
    if (picked === null) return;
    const next = play(ROOM, s, handIndex(picked), dir);
    if (!next) return;
    const from = s;
    used.add(picked); s = next; picked = null;
    const left = s.hand.length, cards = left === 1 ? '1 card left.' : left + ' cards left.';
    draw(s.won ? 'Out. There was only one way through, and you found it.'
      : !anyMove() ? `Stuck with ${cards} Deal again.`
      : s.enemies.length ? cards : 'The door is open. ' + cards);
    perform(from, s, dir);
    const focus = s.won || !anyMove() ? el.querySelector('.reset') : hand.querySelector('.card:not(.used)');
    if (el.contains(document.activeElement) || document.activeElement === document.body) focus.focus({ preventScroll: true });
  }

  function deal() {
    s = start(ROOM); picked = null; used = new Set();
    turn++;
    const piece = (cls, x, y, more = '') => `<div class="piece ${cls}" ${more} style="--x:${x};--y:${y};z-index:${y * 2}"></div>`;
    let n = 0;
    const props = ROOM.map.flatMap((row, y) => [...row].map((c, x) => c === '#' ? piece('prop ' + PROPS[n++ % PROPS.length], x, y) : '')).join('');
    grid.innerHTML = props + s.enemies.map(e => piece('sprite', ...e.split(',').map(Number), `data-enemy="${e}"`)).join('') + piece('sprite keeper', s.x, s.y);
    hero = grid.querySelector('.keeper'); place(hero, s.x, s.y); animate(hero, 'idle');
    grid.querySelectorAll('[data-enemy]').forEach((p, i) => setTimeout(() => p.isConnected && !p.run && animate(p, 'slime'), i * 350));
    hand.innerHTML = ROOM.hand.map(c => `<button class="card" type="button" aria-label="${NAME[c]}"><img src="assets/img/sk/card-${CARD[c]}.webp" width="180" height="240" alt=""></button>`).join('');
    draw('Six cards, two enemies, one door. Clear the room and walk out. Pick a card.');
  }

  hand.addEventListener('click', e => { const b = e.target.closest('.card'); if (b) pick([...hand.children].indexOf(b)); });
  grid.addEventListener('click', e => { const c = e.target.closest('[data-dir]'); if (c) go(c.dataset.dir); });
  el.querySelector('.reset').addEventListener('click', deal);
  el.addEventListener('keydown', e => {
    const dir = { ArrowUp: 'up', ArrowRight: 'right', ArrowDown: 'down', ArrowLeft: 'left' }[e.key];
    if (dir && picked !== null) { e.preventDefault(); go(dir); }
  });
  deal(); fit();
  addEventListener('resize', fit);
})();
