/* Draws the project lists and the career list on index.html from /data. */
(function () {
  const { esc, img, facts } = window.Site;
  const url = p => `work/${p.slug}.html`;
  const short = p => facts([['Role', p.role], ['Studio', p.studio], ['Platforms', p.platforms], ['Areas', p.areas]]);
  const colors = p => `style="--color:${p.color};--on:${p.on}"`;

  const draw = {
    lead: p => `<article class="lead" ${colors(p)}>
      <a class="art" href="${url(p)}" tabindex="-1" aria-hidden="true">${img(p.image, '100vw', true)}</a>
      <div class="wrap"><div><h3>${esc(p.title)}</h3><p class="summary">${esc(p.summary)}</p>
      <a class="more" href="${url(p)}">How ${esc(p.title)} works</a></div>${short(p)}</div></article>`,

    major: p => `<article class="major ${p.widget ? 'flip' : ''}" ${colors(p)}>
      ${p.widget === 'iterations' ? '<map-iterations></map-iterations>'
        : `<a class="art" href="${url(p)}" tabindex="-1" aria-hidden="true">${img(p.image, '94vw')}</a>`}
      <div class="body"><h3>${esc(p.title)}</h3><p class="summary">${esc(p.summary)}</p>
      <a class="more" href="${url(p)}">${p.widget ? 'Compare the versions' : 'See the level work'}</a>${short(p)}</div></article>`,

    standard: p => `<article class="row" ${colors(p)}>
      <div class="art">${img(p.image, '(max-width: 40rem) 100vw, 32vw')}</div>
      <div><h3><a href="${url(p)}">${esc(p.title)}</a></h3><p class="summary">${esc(p.summary)}</p></div>
      <p class="who"><b>${esc(p.role)}</b><span>${esc(p.studio)}</span><span>${esc(p.platforms)}</span></p></article>`,

    minor: p => `<article>${img(p.image, '(max-width: 60rem) 50vw, 24vw')}
      <h3>${esc(p.title)}</h3><p class="meta">${esc(p.meta)}</p><p>${esc(p.summary)}</p>
      ${p.link ? `<p><a href="${p.link}" aria-label="${esc(p.linkText)}: ${esc(p.title)}">${esc(p.linkText)}</a></p>` : ''}</article>`
  };

  document.querySelectorAll('[data-projects]').forEach(slot => {
    const [kind, size] = slot.dataset.projects.split(' ');
    slot.innerHTML = window.PROJECTS.filter(p => p.kind === kind && p.size === size).map(draw[size]).join('');
  });

  document.querySelector('[data-career]').innerHTML = window.SITE.career.map(c => `<li${c.role ? '' : ' class="draft-only"'}>
    <h3>${esc(c.studio)}</h3>
    <div>${c.role ? `<b>${esc(c.role)}</b>` : ''}${esc(c.when)}</div>
    <div>${esc(c.text)} ${c.project ? `<a href="work/${c.project}.html" aria-label="See ${esc(window.Site.find(c.project).title)}">See the work</a>` : ''}
    ${c.todo ? `<p class="todo">${esc(c.todo)}</p>` : ''}</div></li>`).join('');
})();
