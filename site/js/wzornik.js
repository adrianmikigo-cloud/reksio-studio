/**
 * Wzornik szaty graficznej — renderuje logo, motywy i tła z `club-data.js`.
 * Bez zależności, bez zapisu stanu (to tylko podgląd).
 */
(function () {
  'use strict';

  const data = window.CLUB_DATA;
  if (!data || !data.appearance) return;

  const qs = (sel, root = document) => root.querySelector(sel);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  /* ---------------- logo ---------------- */
  function renderLogos() {
    const grid = qs('#logoGrid');
    if (!grid) return;

    data.appearance.logos.forEach((logo, i) => {
      const card = el('article', 'wz-logo');
      const head = el('div', 'wz-logo__head');
      head.appendChild(el('p', 'wz-logo__index', String(i + 1).padStart(2, '0')));
      head.appendChild(el('h3', 'wz-logo__name', logo.name));
      card.appendChild(head);

      const dark = el('div', 'wz-logo__stage wz-logo__stage--dark');
      const darkImg = el('img');
      darkImg.src = logo.src;
      darkImg.alt = 'Logo ' + logo.name + ' na ciemnym tle';
      dark.appendChild(darkImg);
      card.appendChild(dark);

      const light = el('div', 'wz-logo__stage');
      const plate = el('span', 'logo-plate');
      plate.style.background = '#0a0a0b';
      plate.style.padding = '5px 9px';
      plate.style.borderRadius = '10px';
      const lightImg = el('img');
      lightImg.src = logo.src;
      lightImg.alt = 'Logo ' + logo.name + ' na jasnym tle';
      plate.appendChild(lightImg);
      light.appendChild(plate);
      card.appendChild(light);

      card.appendChild(el('p', 'wz-logo__use', logo.use));
      card.appendChild(el('p', 'wz-logo__file', logo.src.replace('assets/logo/', '')));
      grid.appendChild(card);
    });
  }

  /* ---------------- motywy ---------------- */
  function renderThemes() {
    const grid = qs('#themeGrid');
    if (!grid) return;

    data.appearance.themes.forEach((theme) => {
      const card = el('article', 'wz-theme');
      card.setAttribute('data-theme', theme.id);

      const head = el('div', 'wz-theme__head');
      head.appendChild(el('h3', 'wz-theme__name', theme.name));
      head.appendChild(el('code', 'wz-theme__code', 'data-theme="' + theme.id + '"'));
      card.appendChild(head);

      const chips = el('div', 'wz-theme__chips');
      chip(theme, chips);
      card.appendChild(chips);

      // Mini-mock: prawdziwe tokeny motywu na tym kontenerze.
      const mock = el('div', 'wz-theme__mock');
      const logo = data.appearance.logos[0];
      const img = el('img', 'wz-theme__logo');
      img.src = logo.src;
      img.alt = '';
      mock.appendChild(img);
      mock.appendChild(el('p', 'wz-theme__eyebrow', 'Klub PZKb'));
      mock.appendChild(el('p', 'wz-theme__title', 'Trenuj kickboxing'));
      mock.appendChild(el('p', 'wz-theme__text', 'Skarszewy + Starogard Gdański'));
      const cta = el('span', 'wz-theme__cta', 'Zapisy');
      mock.appendChild(cta);
      card.appendChild(mock);

      const note = el('p', 'wz-theme__note');
      note.textContent = theme.id === 'paper' ? 'Motyw jasny: logo na ciemnej płytce.' : 'Motyw ciemny.';
      card.appendChild(note);

      const apply = el('a', 'wz-theme__apply', 'Ustaw na stronie →');
      apply.href = 'index.html?theme=' + theme.id;
      card.appendChild(apply);

      grid.appendChild(card);
    });
  }

  function chip(theme, box) {
    theme.chips.forEach((color, i) => {
      const swatch = el('span', 'wz-chip');
      swatch.style.backgroundColor = color;
      swatch.title = ['tło', 'karta', 'akcent'][i] || '';
      box.appendChild(swatch);
    });
  }

  /* ---------------- tła ---------------- */
  const BG_NAMES = {
    ring: 'Siatka ringu + czerwona poświata',
    tatami: 'Splot tatami (45°)',
    spotlight: 'Snop reflektora z góry',
    reels: 'Gradient rolek (czerwień + fiolet)',
    ropes: 'Liny ringu (poziome pasy)',
    paper: 'Papier plakatu (jasny)',
  };

  function renderBackgrounds() {
    const grid = qs('#bgGrid');
    if (!grid) return;

    data.appearance.themes.forEach((theme) => {
      const tile = el('figure', 'wz-bg');
      tile.setAttribute('data-theme', theme.id);
      const layer = el('span', 'bg-layer');
      layer.setAttribute('aria-hidden', 'true');
      tile.appendChild(layer);
      const foot = el('figcaption', 'wz-bg__caption');
      foot.appendChild(el('strong', 'wz-bg__name', theme.name));
      foot.appendChild(el('span', 'wz-bg__desc', BG_NAMES[theme.id] || ''));
      tile.appendChild(foot);
      grid.appendChild(tile);
    });
  }

  /* ---------------- tła rolek 9:16 ---------------- */
  function renderReels() {
    const grid = qs('#reelGrid');
    if (!grid || !data.appearance.reelBackgrounds) return;

    data.appearance.reelBackgrounds.forEach((bg) => {
      const card = el('figure', 'wz-reel');
      const frame = el('div', 'wz-reel__frame');
      const img = el('img');
      img.src = bg.src;
      img.alt = 'Tło rolki: ' + bg.name;
      img.loading = 'lazy';
      frame.appendChild(img);
      card.appendChild(frame);

      const caption = el('figcaption', 'wz-reel__caption');
      caption.appendChild(el('strong', 'wz-reel__name', bg.name));
      caption.appendChild(el('span', 'wz-reel__use', bg.use));
      const file = el('code', 'wz-reel__file', bg.src.replace('assets/tla/', ''));
      caption.appendChild(file);
      card.appendChild(caption);
      grid.appendChild(card);
    });
  }

  /* ---------------- start ---------------- */
  renderLogos();
  renderThemes();
  renderBackgrounds();
  renderReels();
  const year = qs('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
