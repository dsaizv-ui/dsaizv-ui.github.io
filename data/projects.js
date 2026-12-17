/* Every project on the site, in the order it appears.

   slug      file name in /work (work/<slug>.html)
   kind      'professional' or 'personal'
   size      'lead'      full-width opener, use it once
             'major'     large colour block
             'standard'  row with one image
             'minor'     small entry, no case study; needs `link`
   color/on  project colour and the text colour that sits on it
   image     { name, w, h, sizes, alt } → assets/img/<name>-<size>.webp
   facts     shown on the homepage (role, studio, platforms) and in the case study */
window.PROJECTS = [
  {
    slug: 'square-keeper', kind: 'professional', size: 'lead',
    title: 'Square Keeper',
    summary: 'A dungeon puzzle game where every move is a card, and the cards run out.',
    role: 'Game Designer & Producer', studio: 'Kanak Studio, published by Jandusoft',
    platforms: 'PS4, PS5, Xbox One, Xbox Series X/S, Switch, PC',
    areas: 'Core gameplay, puzzle and level design, production',
    facts: { Released: '9 June 2022', Awards: 'Best Game, ENTI-UB Demo Day 2021. Boomer Game, Indie Dev Burger Awards 2022' },
    color: '#1B1210', on: '#F3DFA6',
    image: { name: 'sk-hero', w: 1920, h: 620, sizes: [960, 1920], alt: 'Square Keeper key art: a sword-wielding hero faces a one-eyed blue slime in a cave' }
  },
  {
    slug: 'two-dots', kind: 'professional', size: 'major',
    title: 'Two Dots',
    summary: 'New levels for players who had finished everything, and a rebalance of the ones already live.',
    role: 'Level Designer', studio: 'Socialpoint', platforms: 'iOS, Android',
    areas: 'Level design, difficulty balancing',
    facts: { Dates: 'Dec 2023 – Jun 2025' },
    color: '#EFA743', on: '#16302F',
    image: { name: 'twodots-boards', w: 2048, h: 1024, sizes: [960, 1920], alt: 'Four Two Dots boards with different layouts, goals and blockers' }
  },
  {
    slug: 'ubisoft-prototypes', kind: 'professional', size: 'standard',
    title: 'Ubisoft prototypes',
    summary: 'Three confidential prototypes, each taken from a given concept to playtests in two months.',
    role: 'Game Designer', studio: 'Ubisoft Barcelona', platforms: 'Mobile',
    areas: 'Prototyping, content tables, playtesting',
    facts: { Dates: 'Nov 2022 – May 2023', Status: 'Confidential' },
    color: '#BFE3F2', on: '#0E2A3B',
    image: { name: 'shark-key', w: 884, h: 500, sizes: [884], alt: 'Hungry Shark Evolution key art: a shark lunging at a fishing boat' }
  },
  {
    slug: 'scrabble-go', kind: 'professional', size: 'standard',
    title: 'Scrabble GO',
    summary: 'Live events and sales, tuned with A/B tests and game-health metrics.',
    role: 'Product Manager', studio: 'Scopely', platforms: 'iOS, Android',
    areas: 'Live events, A/B testing, KPI analysis',
    facts: { Dates: 'Jun – Nov 2023' },
    color: '#F0602B', on: '#210B03',
    image: { name: 'scrabble-key', w: 1910, h: 1080, sizes: [960, 1910], alt: 'Scrabble GO key art: a board on a phone with letter tiles around it' }
  },
  {
    slug: 'kill-shot-bravo', kind: 'professional', size: 'standard',
    title: 'Kill Shot Bravo',
    summary: 'A multiplayer mode, loot crates and the monthly calendar for a live shooter.',
    role: 'Live-Ops Manager', studio: 'DECA Games', platforms: 'iOS, Android',
    areas: 'LiveOps, economy, system design',
    facts: { Dates: 'Apr – Sep 2022' },
    color: '#4B1F3F', on: '#F7E3C4',
    image: { name: 'ksb-scope', w: 922, h: 521, sizes: [922], alt: 'Kill Shot Bravo: sniper scope view of two armed targets beside an explosive barrel' }
  },
  {
    slug: 'unreal-shooter-level', kind: 'personal', size: 'major',
    title: 'Unreal shooter level',
    summary: 'A three-objective multiplayer map, shown in three versions and its final routes.',
    role: 'Level Designer', studio: 'Solo personal project', platforms: 'PC, Unreal Engine',
    areas: 'Layout, routes, blockout',
    facts: { Engine: 'Unreal Engine, with a multiplayer FPS package' },
    color: '#F2A974', on: '#241A14', widget: 'iterations',
    image: { name: 'blockout', w: 1009, h: 666, sizes: [1009], alt: 'Aerial view of the desert map blocked out in Unreal, with a pyramid at its centre' }
  },
  {
    slug: 'project-socket', kind: 'personal', size: 'standard',
    title: 'Project Socket',
    summary: 'An online co-op game where one player is the anchor and the other is the magnet.',
    role: 'Game & Level Designer', studio: 'Kanak Studio', platforms: 'PC',
    areas: 'Core gameplay, puzzle and level design, playtesting',
    facts: { Team: '4 developers and a composer', Status: 'Beta on itch.io' },
    color: '#5B3B86', on: '#FFE3A8',
    image: { name: 'socket-0', w: 1920, h: 1080, sizes: [960, 1920], alt: 'Project Socket: the robot uses its magnetic arm across a gap in a spaceship hangar' }
  },
  {
    slug: 'deflecto', kind: 'personal', size: 'minor',
    title: 'Deflecto', meta: '2020, Unity',
    summary: 'A platformer where you cannot attack. You parry bullets back.',
    link: 'https://saiz0.itch.io/deflecto0', linkText: 'Play in browser',
    image: { name: 'deflecto-b', w: 1772, h: 980, sizes: [960, 1772], alt: 'Deflecto: a small character parries three bullets on an industrial platform' }
  },
  {
    slug: 'selecta-mountain', kind: 'personal', size: 'minor',
    title: 'Selecta Mountain', meta: 'San Miguel Beer Jam 2022',
    summary: 'You are a bottle cap. Get shot from bottle to bottle to the top.',
    image: { name: 'selecta', w: 1909, h: 1080, sizes: [960, 1909], alt: 'Selecta Mountain: a bottle cap flies over a low-poly mountain' }
  },
  {
    slug: 'world', kind: 'personal', size: 'minor',
    title: 'World', meta: 'Intrinsic Game Jam 2020',
    summary: 'Two buttons, one planet. Eat smaller planets until nothing is bigger than you.',
    link: 'https://idorado4.itch.io/world', linkText: 'Download on itch.io',
    image: { name: 'world', w: 826, h: 568, sizes: [826], alt: 'World title screen: a pixel-art planet' }
  },
  {
    slug: 'duelos-locos', kind: 'personal', size: 'minor',
    title: 'Duelos Locos', meta: 'Spain Game Devs Jam II, 2020',
    summary: 'Two players, one bullet each. Miss, and you have to go and pick it up.',
    link: 'https://idorado4.itch.io/duelos-locos', linkText: 'Download on itch.io',
    image: { name: 'duelos', w: 841, h: 691, sizes: [841], alt: 'Duelos Locos cover: two square fighters aim pistols at each other' }
  }
];
