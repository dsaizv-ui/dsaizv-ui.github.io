/* Loaded in <head> on every page, after the two data files.
   Defines the shared pieces as custom elements, so a page only needs
   <site-header>, <project-facts>, and so on. */
(function () {
  const root = document.documentElement;
  const base = root.dataset.base || '';              // '../' for pages inside /work
  const slug = root.dataset.project;
  const projects = window.PROJECTS, site = window.SITE;
  const find = s => projects.find(p => p.slug === s);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Draft notes: your own computer, or ?draft=1 (and ?draft=0 to hide them). */
  const flag = new URLSearchParams(location.search).get('draft');
  const local = ['localhost', '127.0.0.1', ''].includes(location.hostname);
  root.classList.toggle('draft', flag ? flag === '1' : local);

  if (slug && find(slug)) {
    root.style.setProperty('--color', find(slug).color);
    root.style.setProperty('--on', find(slug).on);
  }

  function img(image, sizes = '100vw', eager = false) {
    const src = s => `${base}assets/img/${image.name}-${s}.webp`;
    return `<img src="${src(image.sizes[0])}" srcset="${image.sizes.map(s => `${src(s)} ${s}w`).join(', ')}"
      sizes="${sizes}" width="${image.w}" height="${image.h}" alt="${esc(image.alt)}"
      ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  }

  function facts(pairs) {
    return `<dl class="facts">${pairs.filter(p => p[1]).map(([k, v]) =>
      `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
  }

  window.Site = { base, esc, img, facts, find };

  const define = (name, render) => customElements.define(name, class extends HTMLElement {
    connectedCallback() { if (!this.dataset.ready) { this.dataset.ready = '1'; render(this); } }
  });

  define('site-header', el => {
    const here = location.pathname.endsWith('about.html') ? ' aria-current="page"' : '';
    el.innerHTML = `<a class="skip" href="#main">Skip to content</a>
      <header class="top wrap">
        <a class="name" href="${base}index.html">${esc(site.name)}</a>
        <nav aria-label="Main"><ul>
          <li><a href="${base}index.html#work">Work</a></li>
          <li><a href="${base}index.html#personal">Personal</a></li>
          <li><a href="${base}about.html"${here}>About</a></li>
          <li><a href="${base}${site.cv}" download>CV</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul></nav>
      </header>`;
  });

  define('site-footer', el => {
    el.innerHTML = `<footer class="foot" id="contact"><div class="wrap">
      <h2>Working on a game?</h2>
      <a class="mail" href="mailto:${site.email}">${site.email}</a>
      <ul>
        <li><a href="${site.linkedin}">LinkedIn</a></li>
        <li><a href="${base}${site.cv}" download>Download CV (PDF)</a></li>
        <li><a href="${site.itch}">itch.io</a></li>
      </ul>
      <small>Game art, names and trademarks belong to their owners and are shown to identify work I took part in.</small>
    </div></footer>`;
  });

  define('project-facts', el => {
    const p = find(slug);
    if (!p) return void (el.innerHTML = '<p class="todo">Add this slug to data/projects.js and the facts appear here.</p>');
    el.innerHTML = facts([['Role', p.role], ['Studio', p.studio], ['Platforms', p.platforms],
      ['Areas', p.areas], ...Object.entries(p.facts || {})]);
  });

  define('next-project', el => {
    const list = projects.filter(p => p.size !== 'minor');
    const n = list[(list.findIndex(p => p.slug === slug) + 1) % list.length];
    el.innerHTML = `<a class="next" style="--color:${n.color};--on:${n.on}" href="${base}work/${n.slug}.html">
      <div class="wrap"><span>Next project</span><strong>${esc(n.title)}</strong></div></a>`;
  });

  /* <video-link youtube="ID" title="…"><img …></video-link> */
  define('video-link', el => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = 'Play video'; b.setAttribute('aria-label', 'Play video: ' + el.title);
    b.onclick = () => {
      el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${el.getAttribute('youtube')}?autoplay=1"
        title="${esc(el.title)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`;
      el.firstElementChild.focus();
    };
    setTimeout(() => el.append(b));
  });
})();
