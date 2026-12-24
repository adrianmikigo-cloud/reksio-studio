# reksio-studio — REKSIO Fight Team Skarszewy

Repozytorium projektowe **Stowarzyszenia REKSIO Fight Team Skarszewy**: pakiet
skilli dla agentów (Agent Skills / `SKILL.md`), konwencje pracy i miejsce na
stronę klubu oraz materiały medialne.

Nie jest workiem na skille z innych projektów — kanoniczne repo wszystkich
projektów www to `adrianmikigo-cloud/01`. Zasady współpracy: [`AGENTS.md`](AGENTS.md).

## Co jest w repo

| Ścieżka | Rola |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Zasady repo: najpierw skill projektowy, konwencje treści i danych, źródła historyczne |
| [`skills/`](skills/README.md) | 12 skilli w formacie [Agent Skills](https://agentskills.io/specification) — katalog i zasady w [`skills/README.md`](skills/README.md) |
| [`STRUKTURA.md`](STRUKTURA.md) | Docelowy układ katalogów: `media/`, `site/`, `projects/`, zasady kopii i `OPIS.md` |
| `.agents/skills/` + [`skills-lock.json`](skills-lock.json) | Podzbiór skilli Emila Kowalskiego (6) — instalowany przez `npx skills`, nigdy ręcznie |
| [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Deploy strony klubu (`site/`) na GitHub Pages z gałęzi `main` |

Stan na dziś: **`site/` istnieje (wersja 0.1 strony)**, katalogi `media/`
(źródła) i `projects/` (realizacje) jeszcze nie — powstają przy pierwszym
zadaniu produkcyjnym według [`STRUKTURA.md`](STRUKTURA.md).

## Strona klubu (`site/`) — stan 0.1

Statyczny one-page, zero zależności (bez frameworków i CDN poza Google Fonts),
wszystkie treści renderowane z jednego pliku danych.

```
site/
├── index.html              # 8 sekcji + nawigacja, drawer, lightbox, formularz
├── css/style.css           # tokeny (kolory, typografia, TOKENY RUCHU) + komponenty + RWD
├── js/data/club-data.js    # JEDNO źródło treści — fakty z FAKTY.md
├── js/main.js              # renderowanie + interakcje (vanilla JS)
└── assets/favicon.svg      # tymczasowy monogram „R" (do podmiany na logo klubu)
```

Sekcje: Hero → O klubie → Dyscypliny → Dlaczego REKSIO → Trenerzy → Grafik
(Skarszewy / Starogard Gdański) → Galeria → Turnieje i media → Zapisy i kontakt
→ Stopka.

**Co jest prawdziwe, a co czeka na klub:**

| Element | Stan |
| --- | --- |
| Nazwa, status PZKb, oddziały | z `FAKTY.md` |
| Trenerzy (Rekowski, Soczek) | z `FAKTY.md`; sylwetki oznaczone „do potwierdzenia" |
| Dyscypliny (4) | z `FAKTY.md` |
| Grafik, godziny, ceny | **do potwierdzenia** — sekcja pokazuje to wprost, filtr miast działa na danych |
| Adresy, telefony, e-mail | **do potwierdzenia** — pola `null` w `club-data.js` |
| Galeria | **do potwierdzenia** — 15 zdjęć z `www03` do wgrania do `media/foto/` |
| Turnieje (DFN, MP PZKb, Fight Mode 2, GROMDA) | wymieniane w materiałach klubu, bez wyników i dat |
| Formularz zapisów | **demo** — walidacja działa, nic nie wysyła (brak backendu, zgodnie z czerwonymi liniami) |

Uzupełnianie danych: edytuj **tylko** `site/js/data/club-data.js`, potem dopisz
fakt + źródło + datę do `FAKTY.md`. Nowy token ruchu — dopiero po sprawdzeniu
`skills/motion-design/references/TOKENY-RUCHU.md`.

## Skille — szybki start

```bash
# cały pakiet (z dowolnego projektu)
npx skills add adrianmikigo-cloud/reksio-studio

# tylko wybrane skille
npx skills add adrianmikigo-cloud/reksio-studio --skill reksio-fight-team --skill strony-www

# globalnie
npx skills add adrianmikigo-cloud/reksio-studio -g

npx skills list    # lista zainstalowanych
npx skills update  # aktualizacja do najnowszej wersji z GitHuba
```

Pełna lista z opisami, dodawanie nowego skilla i wymagania formatu:
[`skills/README.md`](skills/README.md).

Skille obowiązkowe przy każdym zadaniu o Reksiu:

1. [`skills/reksio-fight-team/SKILL.md`](skills/reksio-fight-team/SKILL.md) — skill projektowy klubu;
2. [`skills/reksio-fight-team/references/FAKTY.md`](skills/reksio-fight-team/references/FAKTY.md) — jedyne źródło faktów (grafik, ceny, adresy, wyniki).

## Skille Emila Kowalskiego (podzbiór webowy)

Design engineering i animacje wg pakietu `emilkowalski/skills` — ten sam
podzbiór, co w `www02` z repo `01`. **Zainstalowane** (`.agents/skills/`,
wersje w `skills-lock.json`):

| Skill | Do czego przy Reksiu |
| --- | --- |
| `emil-design-eng` | zasady design engineering: typografia, odstępy, hierarchia, detale |
| `animate` | dobór i wykonanie animacji wejścia/zmiany stanu |
| `choreograph` | sekwencje i koordynacja wielu elementów w czasie |
| `animation-performance` | wydajność animacji (transform/opacity, 60 fps, brak layout thrash) |
| `mobile-native` | zachowania „jak w aplikacji”: arkusze, momentum, safe-area |
| `gestures` | gesty: drag, swipe, pull-to-dismiss (Lightbox, `#mobileDrawer`) |

```bash
# kolejne skille z tego pakietu (lista: npx skills find --owner emilkowalski)
npx skills add emilkowalski/skills --skill interrupt-ui --skill improve-animations -y --agent '*'

npx skills update   # aktualizacja do wersji z locka/upstreamu
npx skills remove   # odinstalowanie
```

Zasady: instalujemy **tylko przez `npx skills add`** (lock w `skills-lock.json`),
plików w `.agents/skills/` i `.claude/skills/` **nie edytujemy ręcznie** — zmiany
wpisujemy w `skills-lock.json` przez CLI albo nadpisujemy własnym skillem w
`skills/`. `.claude/skills/<pakiet>` to symlinki do `.agents/skills/<pakiet>`
(jedno źródło prawdy, bez duplikacji). Skille natywne (`write-swift`,
`animate-expo`, `apple-design`) nie są instalowane — patrz „Czego nie wgrywamy”.

## Czego nie wgrywamy

- skilli spoza Reksia: **growe, edukacyjne, książkowe, natywne** (mobile/desktop) —
  zostają w repo `adrianmikigo-cloud/01`;
- `program-nauczania`, `oficjalne-wydania` — poza zakresem klubu sportowego;
- skilli z opisami po chińsku (`video-edit-master`, `photo-retouch-master`,
  `podcast-audio-master`) — nie dopasowują się do zadań po polsku; jeśli
  potrzebne, włączamy je z nazwy (uzasadnienie: `AUDYT-SKILLI.md` w repo `01`);
- zdjęć i grafik AI udających autentyczne media klubu;
- danych niepotwierdzonych (grafik, ceny, adresy, wyniki) — patrz „Do potwierdzenia”
  w `FAKTY.md`;
- oryginałów mediów w gicie (patrz [`STRUKTURA.md`](STRUKTURA.md)).

## Deploy

GitHub Pages publikuje **tylko katalog `site/`** i tylko z `main`
(`.github/workflows/pages.yml`, triggery: zmiany w `site/**` i w samym workflow).
Pages jest włączone (*Source: GitHub Actions*), adres:
https://adrianmikigo-cloud.github.io/reksio-studio/
Procedura i diagnostyka: skill [`web-deploy`](skills/web-deploy/SKILL.md).

## Licencja

MIT — patrz frontmatter skilli (`license: MIT`).
