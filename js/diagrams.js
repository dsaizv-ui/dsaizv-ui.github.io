/* <map-iterations>  the Unreal map, three versions plus routes, drawn on the same origin
   <level-unlock>    Square Keeper's 45 levels and what opens them */
(function () {
  const { base } = window.Site;

  const MAPS = [
    ['First', 'Map, first version', 'One open floor. A and B sit on the ground near each team. C stands on the pyramid in the middle.'],
    ['Second', 'Map, second version', 'C gains a raised platform and a bridge to the north. B moves into a walled yard in the north-east. New cover breaks up the space between them.'],
    ['Third', 'Map, third version', 'Walls with an opening close off both spawns. An extra room appears in the north-east, joined at the purple arrows. The south lane gets smaller cover and corner blocks.'],
    ['Routes', 'Map with routes from each spawn', 'The paths from each spawn. Blue reaches A and C, red reaches B and C, and the two meet again in the south lane.']
  ];

  customElements.define('map-iterations', class extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready) return; this.dataset.ready = '1';
      this.innerHTML = `<div class="maps">${MAPS.map(([, alt], i) => `<img src="${base}assets/img/map-${i + 1}-960.webp"
          srcset="${base}assets/img/map-${i + 1}-960.webp 960w, ${base}assets/img/map-${i + 1}-1480.webp 1480w"
          sizes="(max-width: 60rem) 100vw, 62vw" width="1480" height="1000" alt="${alt}" loading="lazy">`).join('')}</div>
        <div class="steps" role="group" aria-label="Map version">${MAPS.map(m => `<button type="button">${m[0]}</button>`).join('')}</div>
        <p class="change" aria-live="polite"></p>`;
      const imgs = this.querySelectorAll('img'), buttons = this.querySelectorAll('button');
      const show = n => {
        imgs.forEach((im, i) => { im.classList.toggle('on', i === n); im.setAttribute('aria-hidden', i !== n); });
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
        this.querySelector('.change').textContent = MAPS[n][2];
      };
      buttons.forEach((b, i) => b.addEventListener('click', () => show(i)));
      show(0);
    }
  });

  customElements.define('level-unlock', class extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready) return; this.dataset.ready = '1';
      this.beaten = 0; this.draw();
      this.addEventListener('click', e => {
        if (e.target.closest('.gate')) { this.beaten++; this.draw(true); }
        if (e.target.closest('.again')) { this.beaten = 0; this.draw(true); }
      });
    }
    draw(refocus) {
      /* Pages 1-4: six green, three red. Page 5: nine red, and the last three follow room 42. */
      const b = this.beaten, open = 6 + 9 * b;
      this.innerHTML = `<div class="pages">${[0, 1, 2, 3, 4].map(p => `<div><h3>Page ${p + 1}</h3><div class="tiles">${
        [...Array(9).keys()].map(i => {
          const hard = i > 5 || p === 4, isOpen = p * 9 + i < open, gate = i === 5 && p === b && p < 4;
          const c = `tile ${hard ? 'hard' : ''} ${isOpen ? 'open' : ''} ${gate ? 'gate' : ''}`, n = p * 9 + i + 1;
          return gate ? `<button type="button" class="${c}" aria-label="Beat room ${n}">${n}</button>` : `<div class="${c}">${n}</div>`;
        }).join('')}</div></div>`).join('')}</div>
        <div class="unlock-foot"><p aria-live="polite">${open} of 45 rooms open. ${b < 4
          ? `Click the outlined room ${b * 9 + 6} to beat it.` : 'The last three follow on from room 42.'}</p>
        <button type="button" class="again">Start over</button></div>`;
      if (refocus) (this.querySelector('.gate') || this.querySelector('.again')).focus({ preventScroll: true });
    }
  });
})();
