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

## Strona klubu (`site/`) — stan 0.2

Statyczny one-page + wzornik szaty graficznej, zero zależności w kodzie
(bez frameworków; z zewnątrz tylko Google Fonts), wszystkie treści renderowane
z jednego pliku danych.

```
site/
├── index.html              # 8 sekcji + nawigacja, drawer, lightbox, formularz, Studio wyglądu
├── wzornik.html            # wzornik szaty graficznej (noindex, roboczy)
├── css/style.css           # struktura: tokeny (m.in. TOKENY RUCHU) + komponenty + RWD
├── css/themes.css          # 6 motywów: paleta + tło (bez zmian układu)
├── css/wzornik.css         # style wzornika
├── js/data/club-data.js    # JEDNO źródło treści + konfiguracja wyglądu
├── js/main.js              # renderowanie, interakcje, motyw/logo
├── js/wzornik.js           # renderowanie wzornika
└── assets/
    ├── favicon.svg         # tymczasowy monogram „R"
    ├── logo/               # 5 konceptów logo + wersje mono (SVG)
    └── tla/                # 7 teł pod rolki 9:16 (SVG, 1080×1920)
```

Sekcje: Hero → O klubie → Dyscypliny → Dlaczego REKSIO → Trenerzy → Grafik
(Skarszewy / Starogard Gdański) → Galeria → Turnieje i media → Zapisy i kontakt
→ Stopka.

### Szata graficzna (motywy + logo)

Strona ma wbudowane **Studio wyglądu** (prawy dolny róg): 6 motywów i 5 konceptów
logo, wybór zapisywany w `localStorage`. Motyw nadpisuje **tylko paletę i tło** —
układ, typografia i tokeny ruchu zostają wspólne.

| Motyw | Klimat | Kiedy używać |
| --- | --- | --- |
| `ring` | czerń + czerwień, siatka ringu | domyślny: strona, plakaty |
| `tatami` | ciepły grafit, splot maty | trening, nabór, materiały o sali |
| `spotlight` | scena, snop światła | zapowiedzi walk, plakaty galowe |
| `reels` | gradient + poświata, gradientowy tytuł | rolki 9:16, Stories, okładki |
| `ropes` | chłodny grafit, liny ringu | zestawienia, wyniki, „vs" |
| `paper` | jasny „plakat" (logo na ciemnej płytce) | druk A4/A3, czytanie w słońcu |

Logo — **koncepty, nie oficjalny znak** (oficjalny nadal czeka na wgranie):
`01-tarcza`, `02-monogram`, `03-stempel`, `04-blok` (wordmark), `05-pion` (rolki 9:16).
Każdy koncept ma wersje **mono white / mono black** (druk jednokolorowy, haft, grawer).
Wzornik z podglądami i zasadami: [`site/wzornik.html`](site/wzornik.html) oraz
[`site/assets/logo/README.md`](site/assets/logo/README.md).

Tła pod rolki 9:16 (1080×1920, bez tekstu): `ring`, `tatami`, `reflektor`,
`rolki`, `liny`, `plakat` + overlay siatki bezpieczeństwa —
[`site/assets/tla/`](site/assets/tla/README.md). Górne i dolne 220 px zostają
wolne pod interfejs Instagrama.

Nowy motyw = jeden blok `[data-theme="nazwa"]` w `css/themes.css` z pełnym
zestawem tokenów; test pilnuje kompletności i kontrastu WCAG AA.

### Animacje i dopracowanie wizualne (2026-12-24)

Strona trzyma jeden zestaw tokenów ruchu (`skills/motion-design/references/TOKENY-RUCHU.md`,
9 tokenów incl. `--dur-hero`) i jest świadomie **bez GSAP/Lenis** — fade, wejścia
i gesty robi najtańsze narzędzie, które działa: CSS + vanilla JS.

- **Hero** (`choreograph` + `animate`): eyebrow → linie tytułu spod maski
  (`.hero__line-inner`, `--dur-hero`) → lead → CTA → fakty; kroki malejące
  90→60ms, dystans maleje z rolą (lead najdalej, dekoracja najmniej). Za treścią
  napis-duch `REKSIO` (kontur, tylko fade). CTA klikalne od pierwszej klatki.
- **Reveal sekcji**: animacja (nie transition) + sprzątanie do `.is-revealed`
  po końcu — hover kart działa od razu po wejściu (wcześniej transition reveal
  kradła transition karty i hover unosił tylko kreskę). Kaskada niemonotoniczna:
  0/45/80/115ms; bez JS sekcje są widoczne (klasa `js` na `<html>`).
- **Press feedback** (`emil-design-eng`): `:active { scale(.97) }` na przyciskach,
  zakładkach, kafelkach Studia, burgerze i lightboksie; hover unosi, press wciska.
- **Popover Studia wyglądu**: rośnie z przycisku (`transform-origin` prawy dolny róg,
  `scale(.95)` + fade), nie ze środka. **Modal lightboxa** odwrotnie — środek jest
  właściwy (wyjątek dla modali), wejście/wyjście symetryczne.
- **Gesty** (`gestures`): drawer mobilny i lightbox domykają się pociągnięciem
  (TRACK 1:1 bez transition, RELEASE po odległości **albo** prędkości,
  rubber-band przy złej stronie, przyciski/link nie rozpoczynają gestu).
  Strzałki ←/→ w lightboksie zmieniają zdjęcie **bez** animacji (powtarzalna akcja).
- **Mobile** (`mobile-native`, `animation-performance`): wszystkie `:hover` za
  `@media (hover:hover) and (pointer:fine)` (koniec z przyklejonym hoverem po tapie),
  `touch-action: manipulation`, brak tap-highlight, inputy 16px (bez zoomu iOS),
  safe-area (notch), ticker pauzuje na hover. Animowane tylko `transform`/`opacity`
  — hover drawera nie robi już `padding-left` (layout co klatkę).
- **Grafik**: panel miasta restartuje wejście przy każdej zmianie (wcześniej
  animacja odpalała się raz, przy ładowaniu) — ale bez staggera wierszy:
  zakładki to akcja powtarzalna, wiersze jadą razem z panelem.
- **Karty dyscyplin**: duży numer-duch w konturze (`data-index` z JS) i kreska
  akcentu na hover; kreska pod tytułami sekcji rośnie po reveal.

Który skill za co odpowiada — tabela w sekcji „Skille do poprawy wizualnej” niżej.

### Testy

```bash
npm install   # tylko jsdom (devDependency)
npm test      # pełny zestaw: DOM, motywy, kontrast, tokeny, assety
```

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

### Skille do poprawy wizualnej i animacji — mapa na `site/`

Własne (`skills/`, z opisami w [`skills/README.md`](skills/README.md)):

| Skill | Rola przy wyglądzie strony |
| --- | --- |
| `reksio-fight-team` | fakty i struktura www31 — wygląd nigdy nie dopisuje danych (grafik/ceny = „do potwierdzenia") |
| `strony-www` | szkielet one-page, design tokeny, RWD, checklisty interakcji w vanilla JS |
| `motion-design` | router ruchu + kanoniczne tokeny (`TOKENY-RUCHU.md`); mówi, który skill włączyć i kiedy **nie** dokładać biblioteki |
| `reksio-grafika-reklamowa` | motywy, koncepty logo SVG, typografia PL, efekty plakatowe (duchy napisów, numery) |
| `reksio-animacje-2d` | keyframe CSS/SVG pod logo sting i napisy kinetyczne (głównie rolki, na stronie oszczędnie) |
| `web-quality` | audyt a11y/SEO/wydajności przed publikacją (kontrast AA pilnuje też `npm test`) |
| `browser-visual-testing` | testy w przeglądarce: viewporty, screenshoty, reduced-motion, regresja wizualna |

Zewnętrzne Emila (zainstalowane wyżej; jak realnie użyte w `site/` — patrz sekcja
„Animacje i dopracowanie wizualne”): `emil-design-eng` (press, origin popovera,
niewidoczne detale), `animate` (czy animować, cel, krzywa/czas, wyjście),
`choreograph` (hero lead/support/decoration, stagger, jedno wejście na kontener),
`animation-performance` (tylko transform/opacity, zero layoutu w animacji),
`mobile-native` (hover-gating, tap, safe-area, 16px inputy), `gestures`
(drag-to-dismiss drawera i lightboxa).

**Dostępne, ale NIE zainstalowane** (router w `skills/motion-design/SKILL.md`;
doinstalowanie przez `npx skills add`, nigdy ręcznie): `frontend-design` i
`web-design-guidelines` (kierunek wizualny/audyt UX od zera), `gsap-scrolltrigger`
(pin/scrub/parallax przy scrollu — `www31` miało GSAP+Lenis; obecne `site/` celowo
bez zależności, więc tylko gdy scroll ma „grać”), `kinetic-typography`,
`svg-animations`, `lottie-animations`, `physics-spring-choreography` (dokładne
springi), `find-animation-opportunities` / `improve-animations` /
`review-animations` / `remove-animations` (sam audyt/plan, bez kodu),
`apple-design`, `interrupt-ui`.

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
