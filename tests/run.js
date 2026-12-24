#!/usr/bin/env node
/**
 * Uruchamia wszystkie zestawy testów: `npm test` (albo `node tests/run.js`).
 * Każdy zestaw to funkcja (t) => void z harnessu.
 */
'use strict';

const { createHarness, printResults } = require('./harness');

const SUITES = [
  ['DOM: strona + wzornik', './dom.test'],
  ['Style: motywy, kontrast, tokeny ruchu', './styles.test'],
  ['Assety: SVG, linki, HTML, dane', './assets.test'],
];

let failed = 0;
let total = 0;

SUITES.forEach(([title, file]) => {
  const { t, results } = createHarness();
  try {
    require(file)(t);
  } catch (error) {
    results.push({ name: `ZESTAW PRZERWANY: ${title}`, ok: false, detail: error.stack });
  }
  total += results.length;
  failed += printResults(title, results);
});

console.log(`\n${'='.repeat(60)}`);
console.log(failed === 0 ? `WSZYSTKIE TESTY OK (${total})` : `BŁĘDY: ${failed} z ${total} testów`);
console.log('='.repeat(60));
process.exit(failed === 0 ? 0 : 1);
