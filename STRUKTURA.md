# STRUKTURA.md — układ katalogów w reksio-studio

Konwencja katalogów dla strony i materiałów REKSIO Fight Team Skarszewy.
Uzupełnienie [`AGENTS.md`](AGENTS.md).

> **Stan obecny:** `skills/` + dokumentacja + **`site/` w wersji 0.1** (strona
> one-page: `index.html`, `css/style.css`, `js/main.js`, `js/data/club-data.js`,
> `assets/favicon.svg`). Katalogi `media/` i `projects/` jeszcze nie istnieją —
> zakładamy je przy pierwszym zadaniu produkcyjnym (sesja zdjęciowa, rolka).
> Ten plik opisuje układ docelowy, żeby nie wymyślać go od zera przy każdym
> projekcie.

## Układ docelowy

```
reksio-studio/
├── AGENTS.md            # zasady repo (start dla agenta)
├── README.md            # mapa repo, instalacja skilli, „czego nie wgrywamy”
├── STRUKTURA.md         # ten plik
├── skills/              # 12 własnych skilli (Agent Skills), katalog: skills/README.md
├── .agents/skills/      # skille zewnętrzne (Emil Kowalski) — tylko przez npx skills
├── .claude/skills/      # symlinki → ../../.agents/skills/<pakiet> (tworzy npx skills)
├── skills-lock.json     # lock wersji skilli zewnętrznych
├── .github/workflows/   # pages.yml — deploy site/ na GitHub Pages
├── media/               # ŹRÓDŁA: zdjęcia, logo, wideo klubu
│   ├── foto/<rok>-<wydarzenie>/
│   ├── grafika/logo/zatwierdzone/
│   └── wideo/
├── site/                # strona klubu = to, co idzie na Pages (istnieje, v0.1)
│   ├── index.html
│   ├── css/style.css          # jedyny arkusz: tokeny + komponenty + RWD
│   ├── js/data/club-data.js   # JEDNO źródło danych strony (wzorzec www31)
│   ├── js/main.js             # renderowanie sekcji + interakcje
│   └── assets/                # KOPIE deploy z media/ (webp/jpg) + favicon
└── projects/            # realizacje jednorazowe (rolki, plakaty, relacje)
    └── <slug>/
        ├── OPIS.md      # wymagany: źródła, zgody, licencje, QA
        ├── źródła/
        └── eksport/     # gotowe pliki do publikacji
```

## Zasady

1. **Źródło vs kopia deploy.** Oryginały i źródła trzymamy w `media/` (albo
   w `projects/<slug>/źródła/`). Do publikacji idą **kopie** w `site/assets/`
   i `projects/<slug>/eksport/` — w `.webp` (+ `.jpg/.png` fallback), nie
   podmieniamy oryginałów.
2. **Oryginały poza gitem.** Duże pliki źródłowe (RAW, oryginalne wideo,
   `00_originaly/`) leżą poza repozytorium; w gicie jest tylko to, co potrzebne
   do publikacji i odtworzenia paczki. Patrz `.gitignore`.
3. **Każda paczka medialna/projektowa ma `OPIS.md`** — źródło i data materiału,
   zgody osób na publikację (w tym zgody rodziców dla grup dziecięcych),
   licencje/atrybucja (skill `tresci-z-internetu`), wykonane QA.
4. **Nazewnictwo:** katalogi i pliki `[a-z0-9-]`, bez polskich znaków i spacji;
   data w nazwie `RRRR-MM-DD`; wydarzenie po myślniku
   (`2026-05-16-fight-mode-2/`).
5. **Jedno źródło danych strony:** treści (grafik, dyscypliny, trenerzy, kontakt)
   tylko w `site/js/data/club-data.js`; sekcje renderują z niego. Zero duplikacji
   treści w HTML/CSS/JS, zero inline CSS (wzorzec `www31`).
6. **Fakty tylko z `FAKTY.md`.** Brak wpisu = „do potwierdzenia”, nie zgadujemy.
7. **Logo:** znak dostarczony przez klub trafia do
   `media/grafika/logo/zatwierdzone/` i stamtąd jest kopiowany do `site/assets/`.
   Warianty motywów strony to nie brandbook.

## Deploy

Publikujemy **wyłącznie `site/`**, wyłącznie z `main`
(`.github/workflows/pages.yml`). `media/`, `projects/` i `skills/` nie trafiają
na Pages.
