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
| [`.github/workflows/pages.yml`](.github/workflows/pages.yml) | Deploy strony klubu (`site/`) na GitHub Pages z gałęzi `main` |

Stan na dziś: **repo zawiera wyłącznie skille i dokumentację** — katalogi
`site/` (strona), `media/` (źródła) i `projects/` (realizacje) jeszcze nie
istnieją; powstają przy pierwszym zadaniu produkcyjnym według
[`STRUKTURA.md`](STRUKTURA.md).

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
podzbiór, co w `www02` z repo `01` (`emil-design-eng`, `animate`, `choreograph`,
`animation-performance`, `mobile-native`, `gestures`).

**Stan: jeszcze nie zainstalowane w tym repo.** Docelowo: instalacja przez
`npx skills add` (nie ręcznie), lock w `skills-lock.json`, a agenci czytają je
przez linki `.claude/skills/<skill>` → `../../skills/<skill>` oraz
`.agents/skills/*` — jedno źródło prawdy, bez duplikacji plików.
Plików z `.claude/skills/` od Emila nie edytujemy ręcznie.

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
(`.github/workflows/pages.yml`). Dopóki nie ma `site/index.html`, job kończy się
komunikatem i nic nie publikuje. W ustawieniach repo: *Settings → Pages → Source:
GitHub Actions*. Procedura i diagnostyka: skill [`web-deploy`](skills/web-deploy/SKILL.md).

## Licencja

MIT — patrz frontmatter skilli (`license: MIT`).
