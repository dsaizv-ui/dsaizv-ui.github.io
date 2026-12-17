/* Rules for the playable room on the homepage.
   Pure functions, no DOM: js/room.js draws them, tools/check-room.mjs tests them.

   Map legend:  @ start   # wall   o pit   e enemy   D door   . floor
   Cards:       1 / 2 = walk exactly that many tiles in a straight line
                s     = strike the next tile in a direction                     */
(function (root) {
  const ROOM = {
    map: [
      'o.D..',
      '..#.#',
      '.e...',
      '...e.',
      '..@..'
    ],
    hand: ['1', '1', '2', '2', 's', 's']
  };

  const DIRS = { up: [0, -1], right: [1, 0], down: [0, 1], left: [-1, 0] };

  function start(room) {
    const s = { x: 0, y: 0, enemies: [], hand: room.hand.slice(), won: false };
    room.map.forEach((row, y) => [...row].forEach((c, x) => {
      if (c === '@') { s.x = x; s.y = y; }
      if (c === 'e') s.enemies.push(x + ',' + y);
    }));
    return s;
  }

  function tile(room, x, y) { return (room.map[y] || '')[x] || '#'; }

  function open(room, s, x, y) {
    const t = tile(room, x, y);
    if (t === '#' || t === 'o' || s.enemies.includes(x + ',' + y)) return false;
    return t !== 'D' || s.enemies.length === 0;
  }

  /* Returns the next state, or null when the card cannot be played that way. */
  function play(room, s, index, dir) {
    const card = s.hand[index];
    const [dx, dy] = DIRS[dir];
    if (!card || s.won) return null;
    const hand = s.hand.filter((_, i) => i !== index);
    if (card === 's') {
      const key = (s.x + dx) + ',' + (s.y + dy);
      if (!s.enemies.includes(key)) return null;
      return { ...s, hand, enemies: s.enemies.filter(e => e !== key) };
    }
    let { x, y } = s;
    for (let i = 0; i < +card; i++) {
      x += dx; y += dy;
      if (!open(room, s, x, y)) return null;
    }
    return { ...s, x, y, hand, won: tile(room, x, y) === 'D' };
  }

  function moves(room, s) {
    const out = [];
    s.hand.forEach((card, i) => {
      if (s.hand.indexOf(card) !== i) return;
      for (const d in DIRS) { const n = play(room, s, i, d); if (n) out.push([card, d, n]); }
    });
    return out;
  }

  /* Every distinct winning line, plus how many lines end stuck. */
  function solve(room) {
    const wins = []; let stuck = 0;
    (function walk(s, line) {
      if (s.won) return void wins.push(line);
      const next = moves(room, s);
      if (!next.length) return void stuck++;
      for (const [c, d, n] of next) walk(n, [...line, c + ' ' + d]);
    })(start(room), []);
    return { wins, stuck };
  }

  root.RoomRules = { ROOM, DIRS, start, tile, play, moves, solve };
})(globalThis);
