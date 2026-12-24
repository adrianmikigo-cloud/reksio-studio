/**
 * Testy stylów: tokeny motywów, kontrast WCAG AA, spójność tokenów ruchu z dokumentacją.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

/* ---------------- kolory ---------------- */

function parseColor(value) {
  const v = value.trim().toLowerCase();
  const hex = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
      a: 1,
    };
  }
  const rgba = v.match(/^rgba?\(([^)]+)\)$/);
  if (rgba) {
    const parts = rgba[1].split(',').map((n) => parseFloat(n.trim()));
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  }
  return null;
}

/** Składa kolor z kanałem alfa na tło (jak robi to przeglądarka). */
function flatten(fg, bg) {
  if (!fg) return null;
  if (fg.a >= 1) return fg;
  return {
    r: fg.r * fg.a + bg.r * (1 - fg.a),
    g: fg.g * fg.a + bg.g * (1 - fg.a),
    b: fg.b * fg.a + bg.b * (1 - fg.a),
    a: 1,
  };
}

function luminance({ r, g, b }) {
  const chan = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b);
}

function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

/* ---------------- parsowanie motywów ---------------- */

function parseThemes(css) {
  const themes = {};
  const blockRe = /\[data-theme="([\w-]+)"\]\s*\{([^}]*)\}/g;
  let match;
  while ((match = blockRe.exec(css))) {
    const [, id, body] = match;
    if (themes[id]) continue; // pierwszy blok = tokeny; kolejne to reguły komponentów
    const tokens = {};
    body.split(';').forEach((decl) => {
      const [name, value] = decl.split(':');
      if (!name || !value) return;
      if (name.trim().startsWith('--')) tokens[name.trim()] = value.trim();
    });
    themes[id] = tokens;
  }
  return themes;
}

const REQUIRED_TOKENS = [
  '--bg', '--bg-soft', '--bg-card', '--bg-card-hover', '--line', '--line-strong',
  '--text', '--text-muted', '--text-dim', '--accent', '--accent-hover', '--accent-strong', '--accent-soft',
  '--accent-line', '--warn-bg', '--warn-line', '--warn-text', '--ok', '--err',
  '--nav-bg', '--overlay-bg', '--lightbox-bg', '--hover-wash', '--input-bg',
  '--input-bg-focus', '--grid-line', '--hero-top', '--hero-glow', '--logo-plate',
];

module.exports = (t) => {
  const style = read('site/css/style.css');
  const themesCss = read('site/css/themes.css');
  const wzornikCss = read('site/css/wzornik.css');
  const themes = parseThemes(themesCss);
  const ids = Object.keys(themes);

  /* ---- 1. kompletność motywów ---- */
  t.eq('motywy: 6 zdefiniowanych', ids.length, 6);
  t.all('motywy: każdy definiuje pełny zestaw tokenów', ids.flatMap((id) => REQUIRED_TOKENS.map((tok) => ({ id, tok }))), (x) => Boolean(themes[x.id][x.tok]));
  t.all(
    'motywy: nie nadpisują układu ani typografii',
    ids.flatMap((id) => Object.keys(themes[id]).map((tok) => ({ id, tok }))),
    (x) => !['--radius', '--radius-sm', '--radius-pill', '--container', '--gutter', '--section-y', '--nav-h', '--font-head', '--font-body'].includes(x.tok)
  );

  /* ---- 2. kontrast WCAG ---- */
  ids.forEach((id) => {
    const tokens = themes[id];
    const bg = parseColor(tokens['--bg']);
    const soft = parseColor(tokens['--bg-soft']);
    const card = parseColor(tokens['--bg-card']);
    const muted = flatten(parseColor(tokens['--text-muted']), bg);
    const dim = flatten(parseColor(tokens['--text-dim']), bg);
    const text = parseColor(tokens['--text']);
    const accent = parseColor(tokens['--accent']);
    const warn = flatten(parseColor(tokens['--warn-text']), parseColor(tokens['--warn-bg']));
    const warnBg = flatten(parseColor(tokens['--warn-bg']), bg);
    const navBg = flatten(parseColor(tokens['--nav-bg']), bg);

    t.ok(`kontrast ${id}: tekst/bg ≥ 7`, contrast(text, bg) >= 7, contrast(text, bg).toFixed(2) + ':1');
    t.ok(`kontrast ${id}: tekst/karta ≥ 7`, contrast(text, card) >= 7, contrast(text, card).toFixed(2) + ':1');
    t.ok(`kontrast ${id}: tekst/soft ≥ 7`, contrast(text, soft) >= 7, contrast(text, soft).toFixed(2) + ':1');
    t.ok(`kontrast ${id}: muted/bg ≥ 4.5`, contrast(muted, bg) >= 4.5, contrast(muted, bg).toFixed(2) + ':1');
    t.ok(`kontrast ${id}: dim/bg ≥ 3`, contrast(dim, bg) >= 3, contrast(dim, bg).toFixed(2) + ':1');
    t.ok(`kontrast ${id}: akcent/bg ≥ 3`, contrast(accent, bg) >= 3, contrast(accent, bg).toFixed(2) + ':1');
    t.ok(`kontrast ${id}: ostrzeżenie (tekst/tło ostrzeżenia) ≥ 4.5`, Number.isFinite(contrast(warn, warnBg)) ? contrast(warn, warnBg) >= 4.5 : false, contrast(warn, warnBg).toFixed(2) + ':1');
    t.ok(`kontrast ${id}: tekst na pasku nawigacji ≥ 4.5`, contrast(text, navBg) >= 4.5, contrast(text, navBg).toFixed(2) + ':1');
    // widoczność logo: biel znaku na tle motywu (albo na ciemnej płytce)
    const plate = tokens['--logo-plate'];
    const plateColor = plate && plate !== 'transparent' ? parseColor(plate) : bg;
    t.ok(
      `logo ${id}: biel znaku widoczna na tle/płytce ≥ 4.5`,
      contrast({ r: 244, g: 244, b: 245, a: 1 }, plateColor) >= 4.5,
      contrast({ r: 244, g: 244, b: 245, a: 1 }, plateColor).toFixed(2) + ':1'
    );

    const strong = parseColor(tokens['--accent-strong']);
    t.ok(
      `kontrast ${id}: biały na --accent-strong (przycisk) ≥ 4.5`,
      contrast({ r: 255, g: 255, b: 255, a: 1 }, strong) >= 4.5,
      contrast({ r: 255, g: 255, b: 255, a: 1 }, strong).toFixed(2) + ':1'
    );
  });

  /* ---- 3. każdy var() ma definicję ---- */
  const allCss = style + wzornikCss;
  const used = new Set(Array.from(allCss.matchAll(/var\((--[\w-]+)/g)).map((m) => m[1]));
  const definedAnywhere = new Set(
    Array.from((style + wzornikCss + themesCss).matchAll(/(--[\w-]+)\s*:/g)).map((m) => m[1])
  );
  const missing = Array.from(used).filter((token) => !definedAnywhere.has(token));
  t.ok('tokeny: każdy var() ma definicję', missing.length === 0, missing.join(', '));

  // tokeny motywowe muszą mieć fallback w :root (strona działa bez themes.css)
  const definedInRoot = new Set(Array.from(style.match(/:root\s*\{([^}]*)\}/)[1].matchAll(/(--[\w-]+)\s*:/g)).map((m) => m[1]));
  const noFallback = REQUIRED_TOKENS.filter((tok) => !definedInRoot.has(tok));
  t.ok('tokeny: motywowe mają fallback w :root', noFallback.length === 0, noFallback.join(', '));

  const notInThemes = ids.map((id) => ({ id, missing: REQUIRED_TOKENS.filter((tok) => !themes[id][tok]) })).filter((x) => x.missing.length);
  t.ok('tokeny: motywy pokrywają wszystkie tokeny motywowe', notInThemes.length === 0, JSON.stringify(notInThemes.slice(0, 2)));

  /* ---- 4. tokeny ruchu = dokumentacja (jedno źródło prawdy) ---- */
  const docs = read('skills/motion-design/references/TOKENY-RUCHU.md');
  const docTokens = {};
  Array.from(docs.matchAll(/^\|\s*`(--[\w-]+)`\s*\|\s*`([^`]+)`\s*\|/gm)).forEach((m) => {
    docTokens[m[1]] = m[2];
  });
  const rootBlock = style.match(/:root\s*\{([^}]*)\}/)[1];
  const cssTokens = {};
  Array.from(rootBlock.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)).forEach((m) => {
    cssTokens[m[1].trim()] = m[2].trim();
  });
  const norm = (v) => v.replace(/\s+/g, '').replace(/(^|[^\d])\.(\d)/g, '$10.$2');
  const docKeys = Object.keys(docTokens);
  t.ok('tokeny ruchu: dokumentacja wymienia 9 tokenów', docKeys.length === 9, docKeys.join(', '));
  t.all(
    'tokeny ruchu: CSS = TOKENY-RUCHU.md',
    docKeys.map((key) => ({ key, doc: docTokens[key], css: cssTokens[key] })),
    (x) => x.css && norm(x.css) === norm(x.doc)
  );

  /* ---- 5. brak nowych tokenów ruchu poza dokumentacją ---- */
  const motionInCss = Object.keys(cssTokens).filter((k) => /^--(ease|dur)-/.test(k));
  t.all('tokeny ruchu: brak nieudokumentowanych', motionInCss, (k) => Boolean(docTokens[k]));

  /* ---- 6. higiena animacji (skille animate / mobile-native) ---- */
  // Hover tylko za bramką urządzenia wskazującego — na dotyku :hover się przykleja.
  const topHover = style.split('\n').filter((line) => /^\S/.test(line) && line.includes(':hover'));
  t.ok('hover: żaden selektor :hover na poziomie top-level', topHover.length === 0, topHover.join(' | '));
  t.ok('hover: bramka (hover:hover) i (pointer:fine) obecna wielokrotnie',
    (style.match(/@media \(hover: hover\) and \(pointer: fine\)/g) || []).length >= 20);
  t.ok('animacje: brak transition: all', !/transition\s*:\s*all\b/.test(style));
  t.ok('press: feedback :active obecny', style.includes(':active'));
};
