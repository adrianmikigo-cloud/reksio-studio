# AGENTS.md — Reksio (repo tylko dla REKSIO Fight Team)

To repo służy wyłącznie projektom **REKSIO Fight Team Skarszewy**
(strona klubu, treści, social, grafik zajęć). Nie jest workiem na skille
z innych projektów — kanoniczne repo wszystkich projektów www to `adrianmikigo-cloud/01`.

## Zasada nr 1: najpierw skill projektowy

Przy każdym zadaniu o Reksia **najpierw ładuj `skills/reksio-fight-team/SKILL.md`**
oraz jego `references/FAKTY.md`. Fakty spoza FAKTY.md (grafik, ceny, adresy,
wyniki) oznaczaj „do potwierdzenia” — nigdy nie zgaduj.

## Mapa skilli w tym repo

| Paczka | Gdzie | Rola przy Reksiu |
| --- | --- | --- |
| Własne (Kowalski Skills, tylko Reksio) | `skills/` | budowa strony, ruch, testy, audyt, deploy, treści z internetu — katalog: `skills/README.md` |
| Emil Kowalski (podzbiór webowy) | `.agents/skills/` + `skills-lock.json` | design engineering i animacje, jak w `www02`: `emil-design-eng`, `animate`, `choreograph`, `animation-performance`, `mobile-native`, `gestures` — instalacja/aktualizacja: `README.md` |
| Linki dla Claude Code / agentów | `.claude/skills/<pakiet>` → `../../.agents/skills/<pakiet>` (tworzy `npx skills`) | jedno źródło prawdy, bez duplikacji — własne skille zostają w `skills/` i nie są kopiowane |

Mapa repo (co gdzie leży, instalacja, czego nie wgrywamy): `README.md`.
Układ katalogów (`media/`, `site/`, `projects/`): `STRUKTURA.md`.

Skilli spoza Reksia (growe, edukacyjne, książkowe, natywne) **nie instalujemy** —
lista odrzuconych z uzasadnieniem: `README.md` (sekcja „Czego nie wgrywamy”).

## Konwencje

- Język treści użytkownika: polski. Kod/komentarze: PL lub EN — spójnie z plikiem.
- Nowy skill: `skills/<nazwa>/SKILL.md`, `name` = nazwa katalogu `[a-z0-9-]`,
  `description` PL+EN ze słowami kluczowymi, < 500 linii; detale w `references/`.
- Instalowane skille zewnętrzne: tylko przez `npx skills add …` (lock w
  `skills-lock.json`); ręcznie nie edytuj plików z `.claude/skills/` od Emila.
- Zero duplikacji danych na stronie Reksia: jedno centralne źródło
  (wzorzec `club-data.js` z `www31`), zero inline CSS.
- Zdjęcia tylko autentyczne klubowe; grafik/ceny/wyniki tylko zweryfikowane.
- Szata graficzna: motywy tylko w `site/css/themes.css` (paleta + tło), logo
  w `site/assets/logo/` — koncepty do zatwierdzenia, nie znak oficjalny.
- Przed oddaniem zmian w `site/`: `npm install && npm test` (DOM, kontrast WCAG,
  tokeny ruchu vs `TOKENY-RUCHU.md`, linki i assety).
- Struktura katalogów (strona/projekty/media) — `STRUKTURA.md`: źródła w `media/`,
  kopie deploy w `site/assets/` / `projects/<slug>/eksport/`, oryginały poza gitem;
  każda paczka medialna/projektowa ma `OPIS.md` (źródła, zgody, licencje, QA).

## Źródła historyczne

Repo `adrianmikigo-cloud/01`: `www01` (bazowa), `www02` (Emil Kowalski),
`www03` (prawdziwe media FB/IG), `www31` (redesign 8×7 — kanoniczna).
