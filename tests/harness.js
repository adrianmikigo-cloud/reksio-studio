/**
 * Mini-harness testów — bez frameworka, tylko licznik asercji.
 * Każdy plik testowy eksportuje funkcję (t) => void.
 */
'use strict';

function createHarness() {
  const results = [];

  const t = {
    /** Sprawdzenie warunku. */
    ok(name, condition, detail) {
      results.push({ name, ok: Boolean(condition), detail });
    },
    /** Równość (===). */
    eq(name, actual, expected) {
      results.push({
        name,
        ok: actual === expected,
        detail: `oczekiwano ${JSON.stringify(expected)}, jest ${JSON.stringify(actual)}`,
      });
    },
    /** Warunek z listy — pokazuje nieudane elementy. */
    all(name, items, predicate) {
      const failures = items.filter((item) => !predicate(item));
      results.push({
        name,
        ok: failures.length === 0,
        detail: failures.length ? `nie przeszło ${failures.length}/${items.length}: ${JSON.stringify(failures.slice(0, 4))}` : '',
      });
    },
    /** Wyjątek nie rzucony. */
    noThrow(name, fn) {
      try {
        fn();
        results.push({ name, ok: true });
        return null;
      } catch (error) {
        results.push({ name, ok: false, detail: error.message });
        return error;
      }
    },
  };

  return { t, results };
}

function printResults(title, results) {
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${title}`);
  results.forEach((r) => {
    const mark = r.ok ? '  OK  ' : ' BŁĄD ';
    console.log(`${mark} ${r.name}${r.ok || !r.detail ? '' : '\n        → ' + r.detail}`);
  });
  console.log(`  ${results.length - failed.length}/${results.length} OK`);
  return failed.length;
}

module.exports = { createHarness, printResults };
