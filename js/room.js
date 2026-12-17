/* Draws the playable room. The rules live in room-rules.js. */
(function () {
  const el = document.querySelector('[data-room]');
  if (!el) return;
  const { ROOM, DIRS, start, tile, play } = window.RoomRules;

  const ART = {
    hero: '<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#f2f6f1" d="M20 5a7 7 0 0 0-4.600 12.300C13 22 11.500 26 10.500 29H29.500C28.500 26 27 22 24.600 17.300A7 7 0 0 0 20 5zM8 31h24v4H8z"/></svg>',
    enemy: '<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#ff6a4d" d="M20 4l4 7 8-3-3 8 7 4-7 4 3 8-8-3-4 7-4-7-8 3 3-8-7-4 7-4-3-8 8 3z"/><path fill="#10201a" d="M13 17h5v5h-5zM22 17h5v5h-5z"/></svg>'
  };
  const CARD = { 1: 'boot-1', 2: 'boot-2', s: 'spear-1' };
  const NAME = { 1: 'Walk one tile', 2: 'Walk two tiles', s: 'Strike the next tile' };
  const TILE = { '#': 'wall', o: 'pit', D: 'door' };

  let s, picked, used;

  el.innerHTML = `<div class="grid" role="group" aria-label="Room, five by five tiles"></div>
    <div class="hand" role="group" aria-label="Your cards"></div>
    <p class="say" aria-live="polite"></p>
    <button class="reset" type="button">Deal again</button>
    <p class="note">Cards from Square Keeper. The room was made for this page and is not a level from the game.</p>`;
  const grid = el.querySelector('.grid'), hand = el.querySelector('.hand'), say = el.querySelector('.say');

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
    grid.querySelectorAll('.piece').forEach(p => {
      if (p.dataset.enemy) p.classList.toggle('gone', !s.enemies.includes(p.dataset.enemy));
      else { p.style.setProperty('--x', s.x); p.style.setProperty('--y', s.y); }
    });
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
    used.add(picked); s = next; picked = null;
    const left = s.hand.length, cards = left === 1 ? '1 card left.' : left + ' cards left.';
    draw(s.won ? 'Out. There was only one way through, and you found it.'
      : !anyMove() ? `Stuck with ${cards} Deal again.`
      : s.enemies.length ? cards : 'The door is open. ' + cards);
    const focus = s.won || !anyMove() ? el.querySelector('.reset') : hand.querySelector('.card:not(.used)');
    if (el.contains(document.activeElement) || document.activeElement === document.body) focus.focus({ preventScroll: true });
  }

  function deal() {
    s = start(ROOM); picked = null; used = new Set();
    grid.innerHTML = s.enemies.map(e => { const [x, y] = e.split(',');
      return `<div class="piece" data-enemy="${e}" style="--x:${x};--y:${y}">${ART.enemy}</div>`; }).join('')
      + `<div class="piece" style="--x:${s.x};--y:${s.y}">${ART.hero}</div>`;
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
  deal();
})();
