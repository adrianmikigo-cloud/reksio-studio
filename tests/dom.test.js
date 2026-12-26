/**
 * Testy DOM: strona (site/index.html) + wzornik (site/wzornik.html).
 * Sprawdzają renderowanie z danych, interakcje, motywy i wybór logo.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const SITE = path.join(__dirname, '..', 'site');

function makeDom(htmlFile, { query = '', storage = {} } = {}) {
  const dom = new JSDOM(fs.readFileSync(path.join(SITE, htmlFile), 'utf8'), {
    runScripts: 'outside-only',
    url: 'https://example.test/' + htmlFile + query,
    pretendToBeVisual: true,
  });
  const { window } = dom;

  window.matchMedia = () => ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  });
  window.IntersectionObserver = class {
    constructor(cb) {
      this.cb = cb;
    }
    observe(el) {
      this.cb([{ isIntersecting: true, target: el }], this);
    }
    unobserve() {}
    disconnect() {}
  };

  Object.entries(storage).forEach(([key, value]) => window.localStorage.setItem(key, value));

  const errors = [];
  window.addEventListener('error', (event) => errors.push(String(event.message)));

  const scripts = Array.from(window.document.querySelectorAll('script[src]')).map((s) => s.getAttribute('src'));
  scripts.forEach((src) => {
    if (!/^https?:/.test(src)) window.eval(fs.readFileSync(path.join(SITE, src), 'utf8'));
  });
  window.document.dispatchEvent(new window.Event('DOMContentLoaded'));

  return { window, document: window.document, errors };
}

const text = (node) => (node ? node.textContent.trim().replace(/\s+/g, ' ') : '');

module.exports = (t) => {
  /* ======================= strona ======================= */
  const { window, document: d, errors } = makeDom('index.html');
  const q = (sel) => d.querySelector(sel);
  const qa = (sel) => Array.from(d.querySelectorAll(sel));

  t.ok('strona: brak błędów JS', errors.length === 0, errors.join(' | '));
  t.ok('hero h1 z danych', text(q('.hero__title')).includes('kickboxing'), text(q('.hero__title')));
  t.eq('hero: tytuł owinięty w 2 linie z maską wejścia', qa('.hero__line-inner').length, 2);
  t.eq('karta: numer ducha z data-index', qa('.card')[0].dataset.index, '01');
  t.eq('4 karty dyscyplin', qa('.card').length, 4);
  t.eq('6 powodów', qa('.why__item').length, 6);
  t.eq('2 trenerzy', qa('.coach').length, 2);
  t.eq('2 zakładki miast', qa('#scheduleTabs .tab').length, 2);
  t.eq('galeria: 9 zdjęć z danych', qa('.gallery__item').length, 9);
  t.eq('4 karty kontaktu', qa('[data-render="venues"] .venue').length, 4);
  t.eq('ticker ma treść', qa('.ticker__item').length >= 10, true);
  t.all(
    'wszystkie [data-field] wypełnione',
    qa('[data-field]'),
    (n) => n.textContent.trim().length > 0
  );
  t.all('wszystkie [data-render] wypełnione', qa('[data-render]'), (n) => n.children.length > 0);

  // filtr miast
  const tabs = qa('#scheduleTabs .tab');
  tabs[1].dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  t.eq('filtr: przełączenie na Starogard', text(q('.schedule__city')), 'Starogard Gdański');
  t.ok('filtr: panel restartuje animację wejścia', q('.schedule__panel').classList.contains('is-enter'));
  tabs[0].dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  t.eq('filtr: powrót na Skarszewy', text(q('.schedule__city')), 'Skarszewy');

  // drawer
  const burger = q('#burger');
  const drawer = q('#mobileDrawer');
  burger.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  t.ok('drawer: otwiera się', drawer.hidden === false && burger.getAttribute('aria-expanded') === 'true');
  d.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  t.ok('drawer: Escape zamyka', drawer.hidden === true && burger.getAttribute('aria-expanded') === 'false');

  // gest pociągnięcia panelu w górę (faza TRACK 1:1, RELEASE domyka po odległości)
  burger.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  const panel = drawer.querySelector('.drawer__panel');
  panel.dispatchEvent(new window.MouseEvent('pointerdown', { bubbles: true, clientY: 200 }));
  t.ok('gest drawer: TRACK bez transition', panel.classList.contains('is-dragging'));
  panel.dispatchEvent(new window.MouseEvent('pointermove', { bubbles: true, clientY: 120 }));
  t.eq('gest drawer: panel jedzie 1:1 za palcem', panel.style.transform, 'translateY(-80px)');
  panel.dispatchEvent(new window.MouseEvent('pointerup', { bubbles: true, clientY: 110 }));
  t.ok('gest drawer: RELEASE przekracza próg i odlatuje w górę',
    panel.classList.contains('is-settling') && panel.style.transform === 'translateY(-100%)');
  d.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  t.ok('gest drawer: Escape po geście sprząta panel',
    drawer.hidden === true && panel.style.transform === '' && !panel.classList.contains('is-settling'));

  // formularz (demo)
  const form = q('#signupForm');
  form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  t.eq('formularz: 3 błędy przy pustym', qa('.field__error').filter((e) => e.textContent.trim()).length, 3);
  q('#f-name').value = 'Jan Kowalski';
  q('#f-contact').value = 'jan@example.com';
  q('#f-message').value = 'Chcę zapisać się na kickboxing w Skarszewach.';
  form.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  t.ok('formularz: komunikat demo (bez udawania wysyłki)', /nie została nigdzie wysłana|demonstracyjn/i.test(text(q('#formStatus'))), text(q('#formStatus')));

  /* ======================= motywy + logo ======================= */
  const html = d.documentElement;
  t.eq('domyślny motyw', html.getAttribute('data-theme'), 'ring');
  t.eq('domyślne logo (oficjalne klubu)', html.getAttribute('data-logo'), '06-oficjalne');
  t.eq('domyślny układ (zdjęcie hero na górze)', html.getAttribute('data-layout'), 'photo');
  t.eq('domyślna czcionka (Oswald)', html.getAttribute('data-font'), 'oswald');
  t.eq('10 kafelków motywów', qa('#themeOptions .swatch').length, 10);
  t.eq('brak wyboru logo w panelu (tylko oficjalny znak klubu)', qa('#logoOptions .logo-opt').length, 0);
  t.eq('panel wyglądu startowo ukryty', q('#studioPanel').hidden, true);

  const studioToggle = q('#studioToggle');
  studioToggle.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  t.ok(
    'panel wyglądu: otwiera się z aria-expanded',
    q('#studioPanel').hidden === false && studioToggle.getAttribute('aria-expanded') === 'true'
  );

  // wybór motywu
  const reelsSwatch = qa('#themeOptions .swatch').find((b) => b.dataset.id === 'reels');
  reelsSwatch.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  t.eq('motyw: klik ustawia data-theme', html.getAttribute('data-theme'), 'reels');
  t.eq('motyw: zapis w localStorage', window.localStorage.getItem('reksio:theme'), 'reels');
  t.eq('motyw: aria-pressed na wybranym', reelsSwatch.getAttribute('aria-pressed'), 'true');
  t.eq('motyw: tylko jeden wybrany', qa('#themeOptions .swatch[aria-pressed="true"]').length, 1);

  // logo: wyłącznie oficjalny znak klubu — ten sam w nawigacji i w stopce
  t.ok('logo: nawigacja używa oficjalnego znaku', q('#brandLogo').getAttribute('src').endsWith('logo-06-oficjalne.png'), q('#brandLogo').getAttribute('src'));
  t.ok('logo: stopka używa oficjalnego znaku', q('#footerLogo').getAttribute('src').endsWith('logo-06-oficjalne.png'), q('#footerLogo').getAttribute('src'));
  t.ok('logo: alt opisany', /REKSIO/.test(q('#brandLogo').getAttribute('alt')), q('#brandLogo').getAttribute('alt'));

  // reset
  q('#studioReset').dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  t.ok(
    'reset: wraca do domyślnych i czyści localStorage',
    html.getAttribute('data-theme') === 'ring' &&
      html.getAttribute('data-logo') === '06-oficjalne' &&
      window.localStorage.getItem('reksio:theme') === null
  );

  // czcionka + układ (panel Wyglądu)
  t.eq('czcionka: 4 opcje w panelu', qa('#fontOptions .opt-btn').length, 4);
  const antonBtn = qa('#fontOptions .opt-btn').find((b) => b.dataset.id === 'anton');
  antonBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  t.eq('czcionka: klik ustawia data-font', html.getAttribute('data-font'), 'anton');
  t.eq('czcionka: zapis w localStorage', window.localStorage.getItem('reksio:font'), 'anton');
  const wideBtn = qa('#layoutOptions .opt-btn').find((b) => b.dataset.id === 'wide');
  wideBtn.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  t.eq('układ: klik ustawia data-layout', html.getAttribute('data-layout'), 'wide');
  t.ok('kariera: oś czasu (4) i tabela walk (nagłówek + 4)', qa('.career__item').length === 4 && qa('.career__table tr').length === 5);
  t.eq('slider: 5 slajdów', qa('.gallery-slider__slide').length, 5);
  t.eq('wyniki: 3 karty', qa('.result-card').length, 3);
  t.eq('sponsorzy: karty partnerów z logo', qa('.sponsor-slot__img').length, 4);
  t.eq('stopka: akcje wsparcia (Zrzutka + kawa)', qa('.support-link').length, 2);
  t.ok('stopka: link do Zrzutki klubu', qa('.support-link').some((a) => a.getAttribute('href') === 'https://zrzutka.pl/zrzutkarft'));
  t.eq('stopka: banery social z logo klubu', qa('.footer .social__banner').length, 2);

  /* ======================= zapis przy starcie ======================= */
  const restored = makeDom('index.html', { storage: { 'reksio:theme': 'paper', 'reksio:logo': '04-blok' } });
  t.eq('start: motyw z localStorage', restored.document.documentElement.getAttribute('data-theme'), 'paper');
  t.ok(
    'start: logo zawsze oficjalne (stary zapis logo ignorowany)',
    restored.document.querySelector('#brandLogo').getAttribute('src').endsWith('logo-06-oficjalne.png'),
    restored.document.querySelector('#brandLogo').getAttribute('src')
  );

  /* ======================= linki ?theme= ======================= */
  const fromLink = makeDom('index.html', { query: '?theme=tatami&logo=05-pion' });
  t.eq('link: ?theme=tatami działa', fromLink.document.documentElement.getAttribute('data-theme'), 'tatami');
  t.eq('link: ?logo= ignorowane (zawsze oficjalny znak klubu)', fromLink.document.documentElement.getAttribute('data-logo'), '06-oficjalne');
  const badLink = makeDom('index.html', { query: '?theme=nie-ma&logo=xxx' });
  t.eq('link: nieznany motyw ignorowany', badLink.document.documentElement.getAttribute('data-theme'), 'ring');

  /* ======================= wzornik ======================= */
  const wz = makeDom('wzornik.html');
  const w = (sel) => Array.from(wz.document.querySelectorAll(sel));
  t.ok('wzornik: brak błędów JS', wz.errors.length === 0, wz.errors.join(' | '));
  t.eq('wzornik: tylko karta oficjalnego logo klubu', w('.wz-logo').length, 1);
  t.eq('wzornik: logo na ciemnym i jasnym tle', w('.wz-logo__stage').length, 2);
  t.eq('wzornik: 10 kart motywów', w('.wz-theme').length, 10);
  t.eq('wzornik: karty motywów mają data-theme', w('.wz-theme[data-theme]').length, 10);
  t.eq('wzornik: 10 kafelków tła', w('.wz-bg').length, 10);
  t.eq('wzornik: kafelki tła mają warstwę .bg-layer', w('.wz-bg .bg-layer').length, 10);
  t.eq('wzornik: linki „ustaw na stronie”', w('.wz-theme__apply[href^="index.html?theme="]').length, 10);
  t.eq('wzornik: 7 teł rolek 9:16', w('.wz-reel').length, 7);
  t.all('wzornik: tła rolek mają obrazek z assets/tla', w('.wz-reel img'), (img) => (img.getAttribute('src') || '').startsWith('assets/tla/'));
  t.eq('wzornik: numeracja sekcji — 5 · Zasady użycia', (wz.document.querySelectorAll('.wz-h2')[4] || {}).textContent, '5 · Zasady użycia');
};
