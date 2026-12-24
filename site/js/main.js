/**
 * REKSIO Fight Team — interakcje i renderowanie z `js/data/club-data.js`.
 * Vanilla JS, zero zależności. Każda sekcja renderuje z jednego źródła danych.
 */
(function () {
  'use strict';

  const data = window.CLUB_DATA;
  if (!data) return;

  /* ---------------- pomocnicze ---------------- */

  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  /** Odczyt ścieżki "a.b.c" z danych. */
  function get(path) {
    return path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), data);
  }

  const TBC = 'do potwierdzenia';

  function badge() {
    return el('span', 'badge', TBC);
  }

  /* ---------------- teksty statyczne (data-field) ---------------- */

  function fillFields() {
    qsa('[data-field]').forEach((node) => {
      const value = get(node.dataset.field);
      if (value == null) return;
      if (node.tagName === 'A') {
        node.textContent = value.label || node.textContent;
        if (value.href) node.setAttribute('href', value.href);
        return;
      }
      // Wielolinijkowy tytuł hero: zachowujemy podział na linie bez innerHTML.
      const lines = String(value).split('\n');
      node.textContent = '';
      lines.forEach((line, i) => {
        if (i) node.appendChild(document.createElement('br'));
        node.appendChild(document.createTextNode(line));
      });
    });
  }

  function fillMeta() {
    const club = data.club;
    qsa('[data-render="clubFullName"]').forEach((n) => { n.textContent = club.fullName; });
  }

  /* ---------------- hero ---------------- */

  function renderHeroFacts() {
    const list = qs('[data-render="heroFacts"]');
    if (!list) return;
    const facts = [data.club.legalStatus, ...data.club.branches, 'Grupy dziecięce'];
    facts.filter(Boolean).forEach((fact) => list.appendChild(el('li', 'hero__fact', fact)));
  }

  function renderTicker() {
    const track = qs('#tickerTrack');
    if (!track) return;
    const words = data.disciplines.map((d) => d.name).concat(data.club.branches);
    const run = words.map((w) => w.toUpperCase());
    // Dwie kopie: pętla bez widocznego skoku.
    [0, 1].forEach(() => {
      run.forEach((word) => {
        const item = el('span', 'ticker__item', word);
        item.appendChild(el('span', 'ticker__dot', '•'));
        track.appendChild(item);
      });
    });
  }

  /* ---------------- o klubie ---------------- */

  function renderClubFacts() {
    const box = qs('[data-render="clubFacts"]');
    if (!box) return;
    [data.club.fullName, data.club.legalStatus, ...data.club.branches]
      .filter(Boolean)
      .forEach((fact) => box.appendChild(el('span', 'pill', fact)));
  }

  /* ---------------- dyscypliny ---------------- */

  function renderDisciplines() {
    const box = qs('[data-render="disciplines"]');
    if (!box) return;
    data.disciplines.forEach((item, i) => {
      const card = el('article', 'card reveal');
      card.appendChild(el('p', 'card__index', String(i + 1).padStart(2, '0')));
      card.appendChild(el('h3', 'card__title', item.name));
      if (item.lead) card.appendChild(el('p', 'card__lead', item.lead));
      card.appendChild(el('p', 'card__text', item.text));
      box.appendChild(card);
    });
  }

  /* ---------------- dlaczego my ---------------- */

  function renderWhyUs() {
    const box = qs('[data-render="whyUs"]');
    if (!box) return;
    data.whyUs.forEach((item) => {
      const li = el('li', 'why__item reveal');
      li.appendChild(el('h3', 'why__title', item.title));
      li.appendChild(el('p', 'why__text', item.text));
      box.appendChild(li);
    });
  }

  /* ---------------- trenerzy ---------------- */

  function monogram(name) {
    return name
      .replace(/[„”"]/g, '')
      .split(/\s+/)
      .filter((part) => /^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(part))
      .slice(0, 2)
      .map((part) => part[0])
      .join('');
  }

  function renderCoaches() {
    const box = qs('[data-render="coaches"]');
    if (!box) return;
    data.coaches.forEach((coach) => {
      const card = el('article', 'coach reveal');
      card.appendChild(el('div', 'coach__mono', monogram(coach.name)));
      const body = el('div', 'coach__body');
      body.appendChild(el('h3', 'coach__name', coach.name));
      body.appendChild(el('p', 'coach__role', coach.role));
      if (coach.bio) {
        body.appendChild(el('p', 'coach__bio', coach.bio));
      } else {
        const bio = el('p', 'coach__bio coach__bio--tbc', 'Sylwetka i kwalifikacje: ');
        bio.appendChild(badge());
        body.appendChild(bio);
      }
      card.appendChild(body);
      box.appendChild(card);
    });
  }

  /* ---------------- grafik ---------------- */

  const scheduleState = { cityId: null };

  function renderScheduleTabs() {
    const tabs = qs('#scheduleTabs');
    if (!tabs) return;
    data.schedule.cities.forEach((city) => {
      const btn = el('button', 'tab', city.name);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.id = 'tab-' + city.id;
      btn.setAttribute('aria-controls', 'schedulePanel');
      btn.addEventListener('click', () => {
        scheduleState.cityId = city.id;
        renderSchedulePanel();
        updateTabs();
      });
      tabs.appendChild(btn);
    });
    scheduleState.cityId = data.schedule.cities[0] && data.schedule.cities[0].id;
    updateTabs();
    renderSchedulePanel();
  }

  function updateTabs() {
    qsa('#scheduleTabs .tab').forEach((btn) => {
      const on = btn.id === 'tab-' + scheduleState.cityId;
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
      btn.setAttribute('tabindex', on ? '0' : '-1');
    });
  }

  function activityName(id) {
    const found = data.disciplines.find((d) => d.id === id);
    return found ? found.name : id;
  }

  function renderSchedulePanel() {
    const panel = qs('#schedulePanel');
    if (!panel) return;
    const city = data.schedule.cities.find((c) => c.id === scheduleState.cityId);
    panel.textContent = '';
    panel.setAttribute('aria-labelledby', 'tab-' + scheduleState.cityId);
    if (!city) return;

    const head = el('div', 'schedule__head');
    head.appendChild(el('h3', 'schedule__city', city.name));
    const venue = el('p', 'schedule__venue');
    venue.appendChild(el('strong', null, city.venue || 'Sala: ' + TBC.toLowerCase()));
    if (city.venueStatus === 'tbc') {
      venue.appendChild(document.createTextNode(' '));
      venue.appendChild(badge());
    }
    head.appendChild(venue);
    if (city.note) head.appendChild(el('p', 'schedule__note', city.note));
    panel.appendChild(head);

    if (city.entries && city.entries.length) {
      const list = el('ul', 'entries');
      city.entries.forEach((entry) => {
        const li = el('li', 'entry');
        const when = el('div', 'entry__when');
        when.appendChild(el('span', 'entry__day', entry.day));
        when.appendChild(el('span', 'entry__time', entry.time));
        li.appendChild(when);
        const what = el('div', 'entry__what');
        what.appendChild(el('p', 'entry__activity', activityName(entry.activity)));
        const sub = [entry.group, entry.coach].filter(Boolean).join(' · ');
        if (sub) what.appendChild(el('p', 'entry__meta', sub));
        li.appendChild(what);
        list.appendChild(li);
      });
      panel.appendChild(list);
      return;
    }

    // Brak potwierdzonych godzin — pokazujemy to wprost, bez wymyślania grafiku.
    const empty = el('div', 'schedule__empty');
    empty.appendChild(el('p', 'schedule__empty-title', 'Godziny zajęć: ' + TBC));
    empty.appendChild(
      el(
        'p',
        'schedule__empty-text',
        'Prowadzimy tu: ' +
          data.disciplines.map((d) => d.name).join(', ') +
          '. Dokładne dni i godziny publikujemy po potwierdzeniu z klubem.'
      )
    );
    const cta = el('a', 'btn btn--ghost btn--sm', 'Aktualny grafik na Facebooku');
    cta.href = data.media.social[0].url;
    cta.target = '_blank';
    cta.rel = 'noopener';
    empty.appendChild(cta);
    panel.appendChild(empty);
  }

  /* ---------------- galeria ---------------- */

  function renderGallery() {
    const box = qs('#gallery');
    if (!box) return;
    box.textContent = '';
    const items = (data.gallery.items || []).filter((item) => item && item.src);

    if (!items.length) {
      const empty = el('div', 'gallery__empty reveal');
      empty.appendChild(el('p', 'gallery__empty-title', 'Zdjęcia: ' + TBC));
      if (data.gallery.emptyHint) empty.appendChild(el('p', 'gallery__empty-text', data.gallery.emptyHint));
      box.appendChild(empty);
      return;
    }

    items.forEach((item, i) => {
      const btn = el('button', 'gallery__item reveal');
      btn.type = 'button';
      btn.dataset.index = String(i);
      btn.setAttribute('aria-label', 'Powiększ zdjęcie: ' + (item.alt || item.caption || 'zdjęcie ' + (i + 1)));
      const img = el('img');
      img.src = item.src;
      img.alt = item.alt || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      btn.appendChild(img);
      box.appendChild(btn);
    });

    initLightbox(items);
  }

  /* ---------------- lightbox ---------------- */

  function initLightbox(items) {
    const box = qs('#lightbox');
    const image = qs('#lbImage');
    const caption = qs('#lbCaption');
    if (!box || !image || !caption) return;

    let index = 0;
    let lastFocus = null;

    function show(i) {
      index = (i + items.length) % items.length;
      const item = items[index];
      image.src = item.src;
      image.alt = item.alt || '';
      caption.textContent = item.caption || '';
    }

    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      box.hidden = false;
      document.body.classList.add('is-locked');
      qs('#lbClose').focus();
    }

    function close() {
      box.hidden = true;
      document.body.classList.remove('is-locked');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    qsa('.gallery__item').forEach((btn) => {
      btn.addEventListener('click', () => open(Number(btn.dataset.index) || 0));
    });
    qs('#lbClose').addEventListener('click', close);
    qs('#lbPrev').addEventListener('click', () => show(index - 1));
    qs('#lbNext').addEventListener('click', () => show(index + 1));
    box.addEventListener('click', (event) => {
      if (event.target === box) close();
    });
    document.addEventListener('keydown', (event) => {
      if (box.hidden) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') show(index - 1);
      if (event.key === 'ArrowRight') show(index + 1);
    });
  }

  /* ---------------- turnieje i media ---------------- */

  function renderTournaments() {
    const list = qs('[data-render="tournaments"]');
    if (!list) return;
    data.media.tournaments.forEach((t) => list.appendChild(el('li', 'chip', t.name)));
  }

  function socialItem(item) {
    const li = el('li', 'social__item');
    const link = el('a', 'social__link');
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.appendChild(el('span', 'social__label', item.label));
    if (item.handle) link.appendChild(el('span', 'social__handle', item.handle));
    li.appendChild(link);
    return li;
  }

  function renderSocial() {
    ['social', 'socialFooter'].forEach((key) => {
      const list = qs('[data-render="' + key + '"]');
      if (!list) return;
      data.media.social.forEach((item) => list.appendChild(socialItem(item)));
    });
  }

  /* ---------------- kontakt ---------------- */

  function row(label, value, isTbc) {
    const li = el('li', 'venue__row');
    li.appendChild(el('span', 'venue__key', label));
    const val = el('span', 'venue__val');
    if (isTbc) {
      val.appendChild(el('span', 'venue__tbc', TBC));
    } else {
      val.textContent = value;
    }
    li.appendChild(val);
    return li;
  }

  function renderVenues() {
    const box = qs('[data-render="venues"]');
    if (!box) return;

    data.contact.venues.forEach((venue) => {
      const card = el('article', 'venue');
      const head = el('h3', 'venue__city', venue.city);
      card.appendChild(head);
      const list = el('ul', 'venue__list');
      list.appendChild(row('Obiekt', venue.name, !venue.name || venue.nameStatus === 'tbc'));
      list.appendChild(row('Adres', venue.address, !venue.address));
      list.appendChild(row('Mapa', venue.mapUrl ? 'otwórz' : null, !venue.mapUrl));
      card.appendChild(list);
      box.appendChild(card);
    });

    const global = el('article', 'venue');
    global.appendChild(el('h3', 'venue__city', 'Klub'));
    const list = el('ul', 'venue__list');
    list.appendChild(row('Telefon', data.contact.phone, !data.contact.phone));
    list.appendChild(row('E-mail', data.contact.email, !data.contact.email));
    global.appendChild(list);
    box.appendChild(global);
  }

  function renderActivityOptions() {
    const select = qs('[data-render="activityOptions"]');
    if (!select) return;
    data.disciplines.forEach((d) => {
      const option = el('option', null, d.name);
      option.value = d.id;
      select.appendChild(option);
    });
    const unknown = el('option', null, 'Nie wiem — proszę o podpowiedź');
    unknown.value = 'doradztwo';
    select.appendChild(unknown);
  }

  /* ---------------- formularz (demo, bez backendu) ---------------- */

  function initForm() {
    const form = qs('#signupForm');
    if (!form) return;
    const status = qs('#formStatus');

    const rules = {
      name: (v) => (v.trim().length >= 3 ? '' : 'Podaj imię i nazwisko (min. 3 znaki).'),
      contact: (v) => {
        const value = v.trim();
        if (!value) return 'Podaj e-mail lub numer telefonu.';
        const email = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value);
        const phone = /^[+()\-\s\d]{9,}$/.test(value) && value.replace(/\D/g, '').length >= 9;
        return email || phone ? '' : 'To nie wygląda na e-mail ani numer telefonu.';
      },
      message: (v) => (v.trim().length >= 10 ? '' : 'Napisz kilka słów (min. 10 znaków).'),
    };

    function validateField(input) {
      const rule = rules[input.name];
      if (!rule) return true;
      const error = rule(input.value);
      const box = qs('#err-' + input.name);
      if (box) box.textContent = error;
      input.setAttribute('aria-invalid', error ? 'true' : 'false');
      input.classList.toggle('is-invalid', Boolean(error));
      return !error;
    }

    Object.keys(rules).forEach((name) => {
      const input = form.elements[name];
      if (!input) return;
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) validateField(input);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const inputs = Object.keys(rules).map((name) => form.elements[name]).filter(Boolean);
      const valid = inputs.map(validateField).every(Boolean);

      if (!valid) {
        const first = inputs.find((input) => input.classList.contains('is-invalid'));
        if (first) first.focus();
        status.textContent = 'Uzupełnij zaznaczone pola.';
        status.className = 'form__status form__status--error';
        return;
      }

      // Brak backendu: nie udajemy wysyłki (czerwona linia skilla).
      status.textContent = data.contact.form.demoNotice;
      status.className = 'form__status form__status--ok';
      form.reset();
    });
  }

  /* ---------------- wygląd: motyw + logo ---------------- */

  const STORE_THEME = 'reksio:theme';
  const STORE_LOGO = 'reksio:logo';

  function readStore(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null; // tryb prywatny / brak dostępu
    }
  }

  function writeStore(key, value) {
    try {
      if (value) window.localStorage.setItem(key, value);
      else window.localStorage.removeItem(key);
    } catch (e) {
      /* zapis niemożliwy — wybór działa do przeładowania */
    }
  }

  function findTheme(id) {
    const list = data.appearance.themes;
    return list.find((t) => t.id === id) || list.find((t) => t.id === data.appearance.defaultTheme);
  }

  function findLogo(id) {
    const list = data.appearance.logos;
    return list.find((l) => l.id === id) || list.find((l) => l.id === data.appearance.defaultLogo);
  }

  function currentThemeId() {
    return document.documentElement.getAttribute('data-theme') || data.appearance.defaultTheme;
  }

  function currentLogoId() {
    return document.documentElement.getAttribute('data-logo') || data.appearance.defaultLogo;
  }

  function applyTheme(id, persist) {
    const theme = findTheme(id);
    if (!theme) return;
    document.documentElement.setAttribute('data-theme', theme.id);
    if (persist) writeStore(STORE_THEME, theme.id);
    syncPressed();
  }

  function applyLogo(id, persist) {
    const logo = findLogo(id);
    if (!logo) return;
    document.documentElement.setAttribute('data-logo', logo.id);
    qsa('.brand__logo, .footer__logo').forEach((img) => {
      img.src = logo.src;
      img.alt = 'REKSIO Fight Team — logo ' + logo.name.toLowerCase();
    });
    if (persist) writeStore(STORE_LOGO, logo.id);
    syncPressed();
  }

  function syncPressed() {
    const theme = currentThemeId();
    const logo = currentLogoId();
    qsa('#themeOptions .swatch').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.id === theme ? 'true' : 'false');
    });
    qsa('#logoOptions .logo-opt').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.id === logo ? 'true' : 'false');
    });
  }

  function renderStudio() {
    const themesBox = qs('#themeOptions');
    const logosBox = qs('#logoOptions');

    if (themesBox) {
      data.appearance.themes.forEach((theme) => {
        const btn = el('button', 'swatch');
        btn.type = 'button';
        btn.dataset.id = theme.id;
        btn.setAttribute('aria-pressed', 'false');
        btn.title = 'Motyw: ' + theme.name;
        const chips = el('span', 'swatch__chips');
        chips.setAttribute('aria-hidden', 'true');
        theme.chips.forEach((color) => {
          const chip = el('span', 'swatch__chip');
          chip.style.backgroundColor = color; // wartości z club-data (paleta motywu)
          chips.appendChild(chip);
        });
        btn.appendChild(chips);
        btn.appendChild(el('span', 'swatch__name', theme.name));
        btn.addEventListener('click', () => applyTheme(theme.id, true));
        themesBox.appendChild(btn);
      });
    }

    if (logosBox) {
      data.appearance.logos.forEach((logo) => {
        const btn = el('button', 'logo-opt');
        btn.type = 'button';
        btn.dataset.id = logo.id;
        btn.setAttribute('aria-pressed', 'false');
        btn.title = logo.name + ' — ' + logo.use;
        btn.setAttribute('aria-label', 'Logo: ' + logo.name + ' (' + logo.use + ')');
        const img = el('img');
        img.src = logo.src;
        img.alt = logo.name;
        img.loading = 'lazy';
        btn.appendChild(img);
        btn.addEventListener('click', () => applyLogo(logo.id, true));
        logosBox.appendChild(btn);
      });
    }
  }

  function initStudio() {
    const toggle = qs('#studioToggle');
    const panel = qs('#studioPanel');
    const reset = qs('#studioReset');

    // Linki ze wzornika: index.html?theme=reels / ?logo=03-stempel
    try {
      const params = new URLSearchParams(window.location.search);
      const wantedTheme = params.get('theme');
      const wantedLogo = params.get('logo');
      if (wantedTheme && data.appearance.themes.some((t) => t.id === wantedTheme)) {
        applyTheme(wantedTheme, true);
      }
      if (wantedLogo && data.appearance.logos.some((l) => l.id === wantedLogo)) {
        applyLogo(wantedLogo, true);
      }
    } catch (e) {
      /* brak URLSearchParams — pomijamy */
    }

    // Stan zapisany w przeglądarce (atrybuty ustawia skrypt w <head>).
    applyTheme(currentThemeId(), false);
    applyLogo(currentLogoId(), false);
    applyTheme(readStore(STORE_THEME) || currentThemeId(), false);
    applyLogo(readStore(STORE_LOGO) || currentLogoId(), false);

    renderStudio();
    syncPressed();

    if (!toggle || !panel) return;

    function setOpen(open) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
      if (open) {
        const first = panel.querySelector('button');
        if (first) first.focus();
      }
    }

    toggle.addEventListener('click', () => setOpen(panel.hidden));

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !panel.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (panel.hidden) return;
      if (!event.target.closest('#studio')) setOpen(false);
    });

    if (reset) {
      reset.addEventListener('click', () => {
        writeStore(STORE_THEME, null);
        writeStore(STORE_LOGO, null);
        applyTheme(data.appearance.defaultTheme, false);
        applyLogo(data.appearance.defaultLogo, false);
      });
    }
  }

  /* ---------------- nawigacja ---------------- */

  function initNav() {
    const nav = qs('#nav');
    const burger = qs('#burger');
    const drawer = qs('#mobileDrawer');

    if (nav) {
      const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (!burger || !drawer) return;

    function setOpen(open) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.hidden = !open;
      document.body.classList.toggle('is-locked', open);
      if (open) {
        const first = drawer.querySelector('a');
        if (first) first.focus();
      }
    }

    burger.addEventListener('click', () => {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    drawer.addEventListener('click', (event) => {
      if (event.target === drawer || event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !drawer.hidden) {
        setOpen(false);
        burger.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && !drawer.hidden) setOpen(false);
    });
  }

  /* ---------------- animacje wejścia ---------------- */

  function initReveal() {
    const nodes = qsa('.reveal');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    nodes.forEach((node) => io.observe(node));
  }

  /* ---------------- start ---------------- */

  function init() {
    fillMeta();
    fillFields();
    renderHeroFacts();
    renderTicker();
    renderClubFacts();
    renderDisciplines();
    renderWhyUs();
    renderCoaches();
    renderScheduleTabs();
    renderGallery();
    renderTournaments();
    renderSocial();
    renderVenues();
    renderActivityOptions();
    initForm();
    initStudio();
    initNav();
    initReveal();

    const year = qs('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
