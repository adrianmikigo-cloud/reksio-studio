/**
 * Testy assetów i znaczników: SVG, linki do plików, struktura HTML, czerwone linie danych.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = path.join(ROOT, 'site');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(ROOT, p));

function walk(dir, filter, acc = []) {
  fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).forEach((entry) => {
    const rel = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) walk(rel, filter, acc);
    else if (!filter || filter(rel)) acc.push(rel);
  });
  return acc;
}

module.exports = (t) => {
  /* ---------------- SVG (koncepty logo + favicon) ---------------- */
  const svgs = walk('site/assets', (f) => f.endsWith('.svg'));
  t.ok('SVG: znaleziono pliki', svgs.length >= 6, String(svgs.length));
  t.all(
    'SVG: poprawny nagłówek i viewBox',
    svgs,
    (file) => {
      const svg = read(file);
      return /^<svg[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(svg.trim()) && /viewBox="0 0 [\d.]+ [\d.]+"/.test(svg);
    }
  );
  t.all(
    'SVG: bez skryptów, zdarzeń i zewnętrznych odwołań',
    svgs,
    (file) => {
      const svg = read(file);
      return !/<script|on\w+\s*=|xlink:href|<image|href="http/i.test(svg);
    }
  );
  t.all(
    'SVG: bez <text> (żadnych fontów — znak wygląda tak samo wszędzie)',
    svgs.filter((f) => !f.includes('favicon')),
    (file) => !/<text/.test(read(file))
  );

  /* ---------------- konfiguracja wyglądu ---------------- */
  const clubData = require('../site/js/data/club-data.js');
  const appearance = clubData.appearance;
  t.eq('wygląd: 10 motywów w danych', appearance.themes.length, 10);
  t.eq('wygląd: tylko oficjalne logo klubu w danych', appearance.logos.length, 1);
  t.ok(
    'wygląd: domyślne motyw i logo istnieją',
    appearance.themes.some((x) => x.id === appearance.defaultTheme) && appearance.logos.some((x) => x.id === appearance.defaultLogo)
  );
  t.all('wygląd: pliki logo istnieją', appearance.logos, (logo) => exists('site/' + logo.src));
  t.eq('wygląd: domyślny układ to zdjęcie hero na górze', appearance.defaultLayout, 'photo');
  t.eq('wygląd: domyślna czcionka to Oswald', appearance.defaultFont, 'oswald');
  t.all('social: pliki bannerów istnieją', clubData.media.social, (x) => Boolean(x.banner) && exists('site/' + x.banner));
  t.ok(
    'dane: sponsorzy bez wymyślonych nazw i logo',
    clubData.sponsors.items.length > 0 && clubData.sponsors.items.every((i) => !i.src && /miejsce/i.test(i.label || ''))
  );
  t.ok(
    'dane: link do Zrzutki klubu',
    clubData.supportLinks.some((l) => l.url === 'https://zrzutka.pl/zrzutkarft')
  );
  t.all(
    'wygląd: id logo zgadza się z nazwą pliku',
    appearance.logos,
    (logo) => logo.src.endsWith('logo-' + logo.id + '.svg') || logo.src.endsWith('logo-' + logo.id + '.png')
  );
  t.eq('wygląd: każdy motyw ma 3 próbki kolorów', appearance.themes.filter((x) => x.chips.length === 3).length, appearance.themes.length);
  t.all(
    'wygląd: id motywów zgodne z themes.css',
    appearance.themes,
    (theme) => read('site/css/themes.css').includes(`[data-theme="${theme.id}"]`)
  );

  /* ---------------- warianty mono + tła rolek ---------------- */
  t.all(
    'logo: każdy koncept ma wersje mono white i mono black',
    appearance.logos.filter((logo) => logo.src.endsWith('.svg')).flatMap((logo) => ['white', 'black'].map((variant) => ({ id: logo.id, variant }))),
    (x) => exists(`site/assets/logo/logo-${x.id}-mono-${x.variant}.svg`)
  );

  const reels = appearance.reelBackgrounds || [];
  t.eq('tła rolek: 7 pozycji w danych', reels.length, 7);
  t.all('tła rolek: pliki istnieją', reels, (bg) => exists('site/' + bg.src));
  t.all('tła rolek: format 1080×1920', reels, (bg) => /viewBox="0 0 1080 1920"/.test(read('site/' + bg.src)));
  t.all(
    'tła rolek: bez tekstu, skryptów i filtrów',
    reels,
    (bg) => !/<text|<script|<filter|\son\w+\s*=/.test(read('site/' + bg.src))
  );
  t.ok('tła rolek: README opisuje strefy bezpieczne', /220/.test(read('site/assets/tla/README.md')));
  t.all(
    'logo: wersje mono są liniowe (stroke, bez mask)',
    ['01-tarcza', '02-monogram', '03-stempel'],
    (id) => /stroke-width/.test(read(`site/assets/logo/logo-${id}-mono-white.svg`)) && !/<mask/.test(read(`site/assets/logo/logo-${id}-mono-white.svg`))
  );

  /* ---------------- odwołania do assetów ---------------- */
  const html = read('site/index.html');
  const wzornik = read('site/wzornik.html');
  const js = read('site/js/main.js') + read('site/js/wzornik.js');
  const refs = new Set();
  [html, wzornik].forEach((markup) => {
    Array.from(markup.matchAll(/(?:src|href)="((?!https?:|#|mailto:|tel:)[^"]+)"/g)).forEach((m) => refs.add(m[1]));
  });
  Array.from(html.matchAll(/href="((?!https?:|#)[\w./-]+\.css)"/g)).forEach((m) => refs.add(m[1]));
  const missingRefs = Array.from(refs)
    .map((ref) => ref.split('#')[0])
    .filter((ref) => ref && !exists(path.posix.join('site', ref)));
  t.ok('linki: wszystkie lokalne odwołania istnieją', missingRefs.length === 0, missingRefs.join(', '));
  t.ok('linki: motyw CSS podpięty na stronie', html.includes('href="css/themes.css"'));
  t.ok('linki: motyw CSS podpięty we wzorniku', wzornik.includes('href="css/themes.css"'));
  t.ok('JS: strona podpina main.js', html.includes('src="js/main.js"'));
  t.ok('JS: wzornik podpina wzornik.js', wzornik.includes('src="js/wzornik.js"'));

  /* ---------------- struktura HTML ---------------- */
  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

  function checkMarkup(name, markup) {
    const stack = [];
    const errors = [];
    const ids = new Map();
    const re = /<(\/?)([a-z][\w-]*)([^>]*?)(\/?)>/gi;
    let m;
    while ((m = re.exec(markup))) {
      const [, close, tag, attrs, selfClose] = m;
      const idMatch = attrs.match(/\bid="([^"]+)"/);
      if (idMatch) ids.set(idMatch[1], (ids.get(idMatch[1]) || 0) + 1);
      if (close) {
        if (stack[stack.length - 1] !== tag) errors.push(`</${tag}> zamyka <${stack[stack.length - 1]}>`);
        stack.pop();
      } else if (!VOID.has(tag.toLowerCase()) && !selfClose) {
        stack.push(tag);
      }
    }
    return {
      name,
      unclosed: stack,
      errors,
      duplicateIds: Array.from(ids.entries()).filter(([, count]) => count > 1).map(([id]) => id),
    };
  }

  const pages = [
    ['index.html', html],
    ['wzornik.html', wzornik],
  ];
  pages.forEach(([name, markup]) => {
    const result = checkMarkup(name, markup);
    t.ok(`${name}: zbalansowane znaczniki`, result.unclosed.length === 0 && result.errors.length === 0, JSON.stringify(result));
    t.ok(`${name}: unikalne id`, result.duplicateIds.length === 0, result.duplicateIds.join(', '));
    t.ok(`${name}: lang="pl"`, /<html[^>]*lang="pl"/.test(markup));
    t.ok(`${name}: jeden <h1>`, (markup.match(/<h1[\s>]/g) || []).length === 1);
    t.ok(`${name}: meta viewport`, markup.includes('name="viewport"'));
    t.ok(`${name}: brak inline style`, !/\sstyle="/.test(markup));
    t.ok(`${name}: brak <style>`, !/<style/.test(markup));
  });
  t.ok('index.html: meta description', /name="description"\s+content="[^"]{50,}"/.test(html));
  t.ok('index.html: Open Graph', html.includes('property="og:title"') && html.includes('property="og:description"'));
  t.ok('index.html: JSON-LD SportsClub', /"@type":\s*"SportsClub"/.test(html));
  t.ok('index.html: skip-link', html.includes('class="skip-link"'));
  t.ok('index.html: noscript', html.includes('<noscript>'));
  t.ok('wzornik.html: noindex', /name="robots"\s+content="noindex/.test(wzornik));

  /* ---------------- czerwone linie danych ---------------- */
  const c = clubData.contact;
  t.ok('dane: telefon klubu z rejestru PZKb', c.phone === '507 730 970', String(c.phone));
  t.ok('dane: brak wymyślonego e-maila', c.email === null, String(c.email));
  t.all('dane: sale bez adresu = do potwierdzenia', c.venues, (v) => v.address === null || typeof v.address === 'string');
  t.ok('dane: grafik bez wpisów, dopóki niepotwierdzony', clubData.schedule.cities.every((city) => city.entries.length === 0), 'wpisy w grafiku bez potwierdzenia');
  t.ok('dane: galeria ze zdjęciami klubowymi', clubData.gallery.items.length > 0);
  t.eq('dane: formularz jawnie demo', c.form.status, 'demo');

  /* ---------------- dokumentacja ---------------- */
  t.ok('docs: README opisuje szatę graficzną', /Szata graficzna|motyw/i.test(read('README.md')));
  t.ok('docs: logo README ostrzega, że to koncepty', /koncept/i.test(read('site/assets/logo/README.md')) && /NIE oficjalny/i.test(read('site/assets/logo/README.md')));
};
