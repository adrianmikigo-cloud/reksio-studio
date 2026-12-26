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

  function prefersReducedMotion() {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) {
      return false;
    }
  }

  /** Czas tokenu ruchu z :root w ms (np. `--dur-fast` → 200) — JS nie zgaduje czasów animacji. */
  function tokenMs(name, fallback) {
    try {
      const value = parseFloat(
        window.getComputedStyle(document.documentElement).getPropertyValue(name)
      );
      return Number.isFinite(value) && value > 0 ? value : fallback;
    } catch (e) {
      return fallback;
    }
  }

  /**
   * Gest pociągnięcia z domknięciem (skill `gestures`): faza TRACK pisze
   * transform 1:1 wprost na elemencie (zero transition, zero springa),
   * faza RELEASE kończy klasą `.is-settling`. Domyka odległość ALBO prędkość
   * (flick), nie tylko odległość. Przy przekroczeniu granicy w złą stronę —
   * rubber-band (0,25×), nie twardy mur. `direction`: 1 = w dół, -1 = w górę.
   */
  function attachDragDismiss(options) {
    const { surface, backdrop, direction, distance, dismissTransform, fadeSurface, shouldStart, onDismiss } =
      options;
    if (!surface) return;
    let drag = null;

    function applyBackdrop(dy) {
      if (!backdrop) return;
      const progress = Math.min(1, Math.abs(dy) / 360);
      backdrop.style.opacity = String(1 - progress * 0.55);
    }

    function resetBackdrop() {
      if (backdrop) backdrop.style.opacity = '';
    }

    surface.addEventListener('pointerdown', (event) => {
      if (drag) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (shouldStart && !shouldStart(event)) return;
      drag = {
        id: event.pointerId,
        startY: event.clientY,
        lastY: event.clientY,
        lastT: performance.now(),
        velocity: 0,
      };
      surface.classList.remove('is-settling');
      surface.classList.add('is-dragging');
      surface.style.transform = '';
      if (surface.setPointerCapture && event.pointerId != null) {
        try {
          surface.setPointerCapture(event.pointerId);
        } catch (e) {
          /* bez capture gest nadal działa w obrębie elementu */
        }
      }
    });

    surface.addEventListener('pointermove', (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const now = performance.now();
      const dt = now - drag.lastT;
      if (dt > 0) drag.velocity = (event.clientY - drag.lastY) / dt;
      drag.lastY = event.clientY;
      drag.lastT = now;
      const dy = event.clientY - drag.startY;
      const applied = direction * dy < 0 ? dy * 0.25 : dy;
      surface.style.transform = 'translateY(' + applied + 'px)';
      applyBackdrop(applied);
    });

    function finish(event, allowDismiss) {
      if (!drag || event.pointerId !== drag.id) return;
      const dy = event.clientY - drag.startY;
      // Prędkość z ostatniego ruchu gaśnie, gdy palec zdążył się zatrzymać —
      // inaczej dawny flick domykałby po długim przytrzymaniu w miejscu.
      const velocity = performance.now() - drag.lastT > 90 ? 0 : drag.velocity;
      drag = null;
      surface.classList.remove('is-dragging');
      surface.classList.add('is-settling');
      const reduced = prefersReducedMotion();
      const byDistance = direction * dy > distance;
      const byVelocity = !reduced && direction * velocity > 0.35;
      if (allowDismiss && (byDistance || byVelocity)) {
        surface.style.transform = dismissTransform;
        if (fadeSurface) surface.style.opacity = '0';
        onDismiss();
        return;
      }
      surface.style.transform = '';
      surface.style.opacity = '';
      resetBackdrop();
    }

    surface.addEventListener('pointerup', (event) => finish(event, true));
    surface.addEventListener('pointercancel', (event) => finish(event, false));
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
      // Tytuł hero: każdą linię owijamy w maskę (.hero__line > .hero__line-inner),
      // żeby wejście mogło podjechać spod krawędzi, a nie tylko przygasnąć.
      if (node.classList.contains('hero__title')) {
        node.textContent = '';
        String(value)
          .split('\n')
          .forEach((line) => {
            const lineEl = el('span', 'hero__line');
            const inner = el('span', 'hero__line-inner');
            const accentAt = line.toLowerCase().indexOf('kickboxing');
            if (accentAt >= 0) {
              inner.appendChild(document.createTextNode(line.slice(0, accentAt)));
              inner.appendChild(el('span', 'hero__title-accent', line.slice(accentAt, accentAt + 'kickboxing'.length)));
              inner.appendChild(document.createTextNode(line.slice(accentAt + 'kickboxing'.length)));
            } else {
              inner.textContent = line;
            }
            lineEl.appendChild(inner);
            node.appendChild(lineEl);
          });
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
      card.dataset.index = String(i + 1).padStart(2, '0');
      card.appendChild(el('p', 'card__index', String(i + 1).padStart(2, '0')));
      if (item.photo) {
        const photo = el('img', 'card__photo');
        photo.src = item.photo;
        photo.alt = item.photoAlt || '';
        photo.loading = 'lazy';
        photo.decoding = 'async';
        card.appendChild(photo);
      }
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
      if (coach.photo) {
        const photo = el('img', 'coach__photo');
        photo.src = coach.photo;
        photo.alt = coach.photoAlt || '';
        photo.loading = 'lazy';
        photo.decoding = 'async';
        card.appendChild(photo);
      } else {
        card.appendChild(el('div', 'coach__mono', monogram(coach.name)));
      }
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

  /* ---------------- kariera ---------------- */

  function renderCareer() {
    const box = qs('[data-render="career"]');
    if (!box || !data.career) return;

    const grid = el('div', 'career reveal');
    const list = el('ul', 'career__timeline');
    data.career.timeline.forEach((item) => {
      const li = el('li', 'career__item');
      li.appendChild(el('p', 'career__date', item.date));
      li.appendChild(el('p', 'career__text', item.text));
      list.appendChild(li);
    });
    grid.appendChild(list);

    const card = el('aside', 'career-card');
    card.appendChild(el('h3', null, data.career.latest.title));
    const dl = el('dl');
    data.career.latest.rows.forEach((row) => {
      dl.appendChild(el('dt', null, row[0]));
      dl.appendChild(el('dd', null, row[1]));
    });
    card.appendChild(dl);
    grid.appendChild(card);
    box.appendChild(grid);

    const table = el('table', 'career__table');
    const headRow = el('tr');
    ['Data', 'Gala', 'Przeciwnik', 'Wynik'].forEach((head) => {
      headRow.appendChild(el('th', null, head));
    });
    table.appendChild(headRow);
    data.career.fights.forEach((fight) => {
      const tr = el('tr');
      [fight.date, fight.event, fight.opponent, fight.result].forEach((value) => {
        tr.appendChild(el('td', null, value));
      });
      table.appendChild(tr);
    });
    box.appendChild(table);
    if (data.career.note) box.appendChild(el('p', 'career__note', data.career.note));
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

    // Animacja wejścia działa przy KAŻDEJ zmianie miasta: restart przez
    // usunięcie klasy + wymuszenie reflow (sama podmiana innerHTML jej nie rusza).
    panel.classList.remove('is-enter');
    void panel.offsetWidth;
    panel.classList.add('is-enter');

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

    /* Slider zdjęć: fade + autoplay co 5 s, pauza po najechaniu. */
    const sliderItems = items.slice(0, 5);
    const slider = el('div', 'gallery-slider reveal');
    sliderItems.forEach((item, i) => {
      const slide = el('button', 'gallery-slider__slide' + (i === 0 ? ' is-on' : ''));
      slide.type = 'button';
      slide.dataset.index = String(i);
      slide.setAttribute(
        'aria-label',
        'Powiększ zdjęcie: ' + (item.caption || item.alt || 'zdjęcie ' + (i + 1))
      );
      const img = el('img');
      img.src = item.src;
      img.alt = item.alt || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      slide.appendChild(img);
      if (item.caption) slide.appendChild(el('span', 'gallery-slider__cap', item.caption));
      slider.appendChild(slide);
    });
    const prevBtn = el('button', 'gallery-slider__btn gallery-slider__btn--prev', '‹');
    prevBtn.type = 'button';
    prevBtn.setAttribute('aria-label', 'Poprzednie zdjęcie');
    const nextBtn = el('button', 'gallery-slider__btn gallery-slider__btn--next', '›');
    nextBtn.type = 'button';
    nextBtn.setAttribute('aria-label', 'Następne zdjęcie');
    const dotsBox = el('div', 'gallery-slider__dots');
    sliderItems.forEach((item, i) => {
      const dot = el('button', 'gallery-slider__dot' + (i === 0 ? ' is-on' : ''));
      dot.type = 'button';
      dot.dataset.index = String(i);
      dot.setAttribute('aria-label', 'Zdjęcie ' + (i + 1) + ' z ' + sliderItems.length);
      dotsBox.appendChild(dot);
    });
    slider.appendChild(prevBtn);
    slider.appendChild(nextBtn);
    slider.appendChild(dotsBox);
    box.appendChild(el('p', 'gal-label', 'Slider zdjęć'));
    box.appendChild(slider);

    /* Galeria przewijana: pasek marquee (druga połowa dekoracyjna). */
    const marquee = el('div', 'gallery-marquee reveal');
    const track = el('div', 'gallery-marquee__track');
    [0, 1].forEach((copy) => {
      const half = el('div', 'gallery-marquee__half');
      if (copy === 1) half.setAttribute('aria-hidden', 'true');
      items.forEach((item) => {
        const img = el('img');
        img.src = item.src;
        img.alt = copy === 0 ? item.alt || '' : '';
        img.loading = 'lazy';
        img.decoding = 'async';
        half.appendChild(img);
      });
      track.appendChild(half);
    });
    marquee.appendChild(track);
    box.appendChild(el('p', 'gal-label', 'Galeria przewijana'));
    box.appendChild(marquee);

    /* Galeria normalna: siatka miniaturek z lightboxem. */
    const grid = el('div', 'gallery__grid');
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
      grid.appendChild(btn);
    });
    box.appendChild(el('p', 'gal-label', 'Galeria normalna'));
    box.appendChild(grid);

    const lightbox = initLightbox(items);

    /* Slider: strzałki i kropki zmieniają slajd, klik otwiera lightbox. */
    let slideIndex = 0;
    let slideTimer = null;
    const slideEls = qsa('.gallery-slider__slide', slider);
    const dotEls = qsa('.gallery-slider__dot', slider);
    function showSlide(i) {
      slideIndex = ((i % slideEls.length) + slideEls.length) % slideEls.length;
      slideEls.forEach((slideEl, k) => slideEl.classList.toggle('is-on', k === slideIndex));
      dotEls.forEach((dotEl, k) => dotEl.classList.toggle('is-on', k === slideIndex));
    }
    prevBtn.addEventListener('click', () => showSlide(slideIndex - 1));
    nextBtn.addEventListener('click', () => showSlide(slideIndex + 1));
    slideEls.forEach((slideEl) => {
      slideEl.addEventListener('click', () => {
        if (lightbox) lightbox.open(Number(slideEl.dataset.index) || 0);
      });
    });
    dotEls.forEach((dotEl) => {
      dotEl.addEventListener('click', () => showSlide(Number(dotEl.dataset.index) || 0));
    });
    function playSlides() {
      if (prefersReducedMotion()) return;
      slideTimer = window.setInterval(() => showSlide(slideIndex + 1), 5000);
    }
    slider.addEventListener('mouseenter', () => {
      if (slideTimer) window.clearInterval(slideTimer);
    });
    slider.addEventListener('mouseleave', playSlides);
    showSlide(0);
    playSlides();
  }

  /* ---------------- lightbox ---------------- */

  function initLightbox(items) {
    const box = qs('#lightbox');
    const image = qs('#lbImage');
    const caption = qs('#lbCaption');
    const figure = qs('.lightbox__figure');
    if (!box || !image || !caption) return;

    let index = 0;
    let lastFocus = null;
    let closeTimer = null;

    function show(i) {
      // Strzałki klawiatury i przyciski ‹ ›: bez animacji (akcja powtarzana) —
      // zdjęcie zmienia się natychmiast, gestem rządzi tylko otwarcie/zamknięcie.
      index = (i + items.length) % items.length;
      const item = items[index];
      image.src = item.src;
      image.alt = item.alt || '';
      caption.textContent = item.caption || '';
    }

    function clearFigure() {
      if (!figure) return;
      figure.classList.remove('is-dragging', 'is-settling', 'is-entered');
      figure.style.transform = '';
      figure.style.opacity = '';
      box.style.opacity = '';
    }

    function open(i) {
      // Ponowne otwarcie w trakcie wyjścia przerywa wyjście (interruption).
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      box.classList.remove('is-closing');
      clearFigure();
      lastFocus = document.activeElement;
      show(i);
      box.hidden = false;
      document.body.classList.add('is-locked');
      qs('#lbClose').focus();
    }

    function close() {
      if (box.hidden || box.classList.contains('is-closing')) return;
      box.classList.add('is-closing');
      const ms = prefersReducedMotion() ? 0 : tokenMs('--dur-fast', 200);
      closeTimer = window.setTimeout(() => {
        closeTimer = null;
        box.hidden = true;
        box.classList.remove('is-closing');
        document.body.classList.remove('is-locked');
        clearFigure();
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      }, ms);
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

    if (figure) {
      figure.addEventListener('pointerdown', () => {
        figure.classList.add('is-entered');
        // Złapanie zdjęcia w trakcie wyjścia przerywa domknięcie.
        if (closeTimer) {
          clearTimeout(closeTimer);
          closeTimer = null;
          box.classList.remove('is-closing');
        }
      });
    }

    // Pociągnięcie zdjęcia w dół domyka lightbox (www02/www31: drag-to-dismiss).
    attachDragDismiss({
      surface: figure,
      backdrop: box,
      direction: 1,
      distance: 90,
      dismissTransform: 'translateY(48px) scale(0.97)',
      fadeSurface: true,
      onDismiss: close,
    });

    return { open };
  }

  /* ---------------- turnieje i media ---------------- */

  function renderTournaments() {
    const list = qs('[data-render="tournaments"]');
    if (!list) return;
    data.media.tournaments.forEach((t) => list.appendChild(el('li', 'chip', t.name)));
  }

  function renderResults() {
    const box = qs('[data-render="results"]');
    if (!box) return;
    (data.media.results || []).forEach((result) => {
      const card = el('article', 'result-card reveal');
      card.appendChild(el('span', 'result__date', result.date));
      card.appendChild(el('h3', null, result.title));
      card.appendChild(el('p', null, result.text));
      box.appendChild(card);
    });
  }

  function renderSponsors() {
    const box = qs('[data-render="sponsors"]');
    if (!box || !data.sponsors) return;
    (data.sponsors.items || []).forEach((item) => {
      const slot = el('div', 'sponsor-slot');
      if (item.src) {
        const img = el('img', 'sponsor-slot__img');
        img.src = item.src;
        img.alt = item.name || item.label || '';
        img.loading = 'lazy';
        slot.appendChild(img);
      } else {
        slot.appendChild(el('span', 'sponsor-slot__label', item.label || 'Sponsor'));
      }
      box.appendChild(slot);
    });
  }

  function renderSupportLinks() {
    const list = qs('[data-render="supportLinks"]');
    if (!list) return;
    (data.supportLinks || []).forEach((item) => {
      const li = el('li', 'support-links__item');
      const link = el('a', 'support-link', item.label);
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener';
      li.appendChild(link);
      list.appendChild(li);
    });
  }

  function socialItem(item, withBanner) {
    const li = el('li', 'social__item');
    const link = el('a', 'social__link');
    link.href = item.url;
    link.target = '_blank';
    link.rel = 'noopener';
    if (withBanner && item.banner) {
      const banner = el('img', 'social__banner');
      banner.src = item.banner;
      banner.alt = item.label + ' REKSIO';
      banner.loading = 'lazy';
      banner.width = 1200;
      banner.height = 360;
      link.appendChild(banner);
    }
    link.appendChild(el('span', 'social__label', item.label));
    if (item.handle) link.appendChild(el('span', 'social__handle', item.handle));
    li.appendChild(link);
    return li;
  }

  function renderSocial() {
    ['social', 'socialFooter'].forEach((key) => {
      const list = qs('[data-render="' + key + '"]');
      if (!list) return;
      data.media.social.forEach((item) => list.appendChild(socialItem(item, key === 'socialFooter')));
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

  /* ---------------- wygląd: motyw, czcionka, układ ---------------- */

  const STORE_THEME = 'reksio:theme';
  const STORE_FONT = 'reksio:font';
  const STORE_LAYOUT = 'reksio:layout';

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

  function currentThemeId() {
    return document.documentElement.getAttribute('data-theme') || data.appearance.defaultTheme;
  }

  function applyTheme(id, persist) {
    const theme = findTheme(id);
    if (!theme) return;
    document.documentElement.setAttribute('data-theme', theme.id);
    // Pasek przeglądarki / status bar ma trzymać kolor aktywnego motywu.
    const metaTheme = qs('meta[name="theme-color"]');
    if (metaTheme && theme.chips && theme.chips[0]) metaTheme.setAttribute('content', theme.chips[0]);
    if (persist) writeStore(STORE_THEME, theme.id);
    syncPressed();
  }

  function findFont(id) {
    const list = data.appearance.fonts || [];
    return list.find((f) => f.id === id) || list.find((f) => f.id === data.appearance.defaultFont);
  }

  function findLayout(id) {
    const list = data.appearance.layouts || [];
    return list.find((l) => l.id === id) || list.find((l) => l.id === data.appearance.defaultLayout);
  }

  function currentFontId() {
    return document.documentElement.getAttribute('data-font') || data.appearance.defaultFont;
  }

  function currentLayoutId() {
    return document.documentElement.getAttribute('data-layout') || data.appearance.defaultLayout;
  }

  function applyFont(id, persist) {
    const font = findFont(id);
    if (!font) return;
    document.documentElement.setAttribute('data-font', font.id);
    if (persist) writeStore(STORE_FONT, font.id);
    syncPressed();
  }

  function applyLayout(id, persist) {
    const layout = findLayout(id);
    if (!layout) return;
    document.documentElement.setAttribute('data-layout', layout.id);
    if (persist) writeStore(STORE_LAYOUT, layout.id);
    syncPressed();
  }

  function syncPressed() {
    const theme = currentThemeId();
    qsa('#themeOptions .swatch').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.id === theme ? 'true' : 'false');
    });
    const font = currentFontId();
    qsa('#fontOptions .opt-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.id === font ? 'true' : 'false');
    });
    const layout = currentLayoutId();
    qsa('#layoutOptions .opt-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.id === layout ? 'true' : 'false');
    });
  }

  function renderStudio() {
    const themesBox = qs('#themeOptions');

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

    const fontsBox = qs('#fontOptions');
    if (fontsBox && data.appearance.fonts) {
      data.appearance.fonts.forEach((font) => {
        const btn = el('button', 'opt-btn', font.name);
        btn.type = 'button';
        btn.dataset.id = font.id;
        btn.setAttribute('aria-pressed', 'false');
        btn.addEventListener('click', () => applyFont(font.id, true));
        fontsBox.appendChild(btn);
      });
    }

    const layoutsBox = qs('#layoutOptions');
    if (layoutsBox && data.appearance.layouts) {
      data.appearance.layouts.forEach((layout) => {
        const btn = el('button', 'opt-btn', layout.name);
        btn.type = 'button';
        btn.dataset.id = layout.id;
        btn.setAttribute('aria-pressed', 'false');
        btn.addEventListener('click', () => applyLayout(layout.id, true));
        layoutsBox.appendChild(btn);
      });
    }
  }

  function initStudio() {
    const toggle = qs('#studioToggle');
    const panel = qs('#studioPanel');
    const reset = qs('#studioReset');

    // Linki ze wzornika: index.html?theme=reels
    try {
      const params = new URLSearchParams(window.location.search);
      const wantedTheme = params.get('theme');
      if (wantedTheme && data.appearance.themes.some((t) => t.id === wantedTheme)) {
        applyTheme(wantedTheme, true);
      }
      const wantedFont = params.get('font');
      const wantedLayout = params.get('layout');
      if (wantedFont && (data.appearance.fonts || []).some((f) => f.id === wantedFont)) {
        applyFont(wantedFont, true);
      }
      if (wantedLayout && (data.appearance.layouts || []).some((l) => l.id === wantedLayout)) {
        applyLayout(wantedLayout, true);
      }
    } catch (e) {
      /* brak URLSearchParams — pomijamy */
    }

    // Stan zapisany w przeglądarce (atrybuty ustawia skrypt w <head>).
    applyTheme(currentThemeId(), false);
    applyTheme(readStore(STORE_THEME) || currentThemeId(), false);
    applyFont(readStore(STORE_FONT) || currentFontId(), false);
    applyLayout(readStore(STORE_LAYOUT) || currentLayoutId(), false);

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
        writeStore(STORE_FONT, null);
        writeStore(STORE_LAYOUT, null);
        applyTheme(data.appearance.defaultTheme, false);
        applyFont(data.appearance.defaultFont, false);
        applyLayout(data.appearance.defaultLayout, false);
      });
    }
  }

  /* ---------------- aktywny link w menu (scrollspy) ---------------- */

  function initScrollspy() {
    if (!('IntersectionObserver' in window)) return;
    const links = qsa(
      '.nav__links a[href^="#"], .drawer__panel a[href^="#"], .footer__nav a[href^="#"]'
    );
    if (!links.length) return;
    const byId = {};
    links.forEach((a) => {
      const id = a.getAttribute('href').slice(1);
      if (!byId[id]) byId[id] = [];
      byId[id].push(a);
    });
    const sections = Object.keys(byId)
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    // \u201eTrenerzy i kariera\u201d to jedna zakładka menu — sekcja Kariera
    // podświetla ten sam link co sekcja Trenerzy.
    const career = document.getElementById('kariera');
    if (career && byId['trenerzy'] && byId['trenerzy'].length && !sections.includes(career)) {
      sections.push(career);
    }
    if (!sections.length) return;

    function setActive(id) {
      const wanted = id === 'kariera' ? 'trenerzy' : id;
      Object.keys(byId).forEach((key) => {
        byId[key].forEach((a) => a.classList.toggle('is-active', key === wanted));
      });
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((section) => io.observe(section));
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

    const drawerPanel = drawer.querySelector('.drawer__panel');
    let drawerCloseTimer = null;

    function resetDrawerPanel() {
      if (!drawerPanel) return;
      drawerPanel.classList.remove('is-dragging', 'is-settling', 'is-entered');
      drawerPanel.style.transform = '';
      drawer.style.opacity = '';
    }

    function setOpen(open) {
      if (drawerCloseTimer) {
        clearTimeout(drawerCloseTimer);
        drawerCloseTimer = null;
      }
      resetDrawerPanel();
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.hidden = !open;
      document.body.classList.toggle('is-locked', open);
      if (open) {
        const first = drawer.querySelector('a');
        if (first) first.focus();
      }
    }

    if (drawerPanel) {
      drawerPanel.addEventListener('pointerdown', () => {
        drawerPanel.classList.add('is-entered');
        // Złapanie panelu w trakcie odlotu przerywa domknięcie gestem.
        if (drawerCloseTimer) {
          clearTimeout(drawerCloseTimer);
          drawerCloseTimer = null;
        }
      });
    }

    // Pociągnięcie panelu w górę domyka menu tą samą osią, którą weszło.
    // Linki/przyciski nie rozpoczynają gestu (data-vaul-no-drag w odpowiedniku vanilla).
    attachDragDismiss({
      surface: drawerPanel,
      backdrop: drawer,
      direction: -1,
      distance: 70,
      dismissTransform: 'translateY(-100%)',
      fadeSurface: false,
      shouldStart: (event) => !(event.target.closest && event.target.closest('a, button')),
      onDismiss: () => {
        const ms = prefersReducedMotion() ? 0 : tokenMs('--dur-fast', 200);
        drawerCloseTimer = window.setTimeout(() => setOpen(false), ms);
      },
    });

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
    // Po skończonej animacji zdejmujemy .reveal/.visible i zostawiamy
    // .is-revealed: stan końcowy jest identyczny, ale transform i transition
    // wracają do komponentu (hover karty działa od razu po wejściu).
    const settle = (node) => {
      node.classList.remove('reveal', 'visible');
      node.classList.add('is-revealed');
    };

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      nodes.forEach(settle);
      return;
    }

    nodes.forEach((node) => {
      const onEnd = (event) => {
        if (event.target !== node) return; // ignoruj animacje potomków (np. panel grafiku)
        node.removeEventListener('animationend', onEnd);
        settle(node);
      };
      node.addEventListener('animationend', onEnd);
    });

    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
          // Fallback rozliczający ścieżkę dopiero od momentu wejścia:
          // animacja to max. 115ms opóźnienia + 300ms trwania, więc po 700ms
          // stan końcowy jest ten sam — rozliczenie w tę stronę nie skacze.
          window.setTimeout(() => settle(entry.target), 700);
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
    renderCareer();
    renderScheduleTabs();
    renderGallery();
    renderTournaments();
    renderResults();
    renderSocial();
    renderSponsors();
    renderSupportLinks();
    renderVenues();
    renderActivityOptions();
    initForm();
    initStudio();
    initNav();
    initScrollspy();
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
