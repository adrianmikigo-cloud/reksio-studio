# Motywy i tła — research 27.12.2026

Krótka decyzja projektowa pod prośbę właściciela: „dodaj kilka motywów
z ciekawymi tłami pasującymi do klimatu klubu” + „poszukaj więcej teł
do wyboru”. Wdrożone jako motywy 07–10 w `site/css/themes.css`
(każdy: pełny zestaw 30 tokenów, własne tło `.bg-layer`, kontrast
WCAG pilnowany przez `tests/styles.test.js`).

## Źródła i wnioski

1. **MMA/Boks — motywy WP (SWP MMA Pro, Youko, Knockout, Ring, Kickpro).**
   Dominuje ciemna, „high-impact” stylistyka: głęboki grafit/czerń +
   jeden ostry akcent (lime, czerwony brush-underline), zdjęcia
   z klatki, odważna typografia. Dla sal boksu/MMA/kickboxingu
   rekomendowane wyspecjalizowane, bojowe motywy (Youko, Knockout).
   Źródła:
   - https://scintillawpthemes.com/product/mma-wordpress-theme/ (SWP MMA Pro: „deep charcoal palette with a sharp lime accent and a red brush underline”)
   - https://www.thememasters.club/the-best-wordpress-boxing-martial-arts-school-themes-high-conversion-management-solutions-for-combat-sports-gyms/ (Youko/Jackie/Knockout/Ring/Kickpro)
   - https://techblog.sdstudio.top/en/19-best-wordpress-themes-for-martial-arts-2026 (19 motywów sztuk walki 2026)
   - https://plugintheme.net/product/boxernia-boxing-school-and-martial-arts-gutenverse-fse-wordpress-theme (Boxernia: bold dark theme, energetic colors)

2. **Wystrój sal MMA (RDX Sports).** Estetyka industrialna: odsłonięta
   cegła, stalowe belki, beton, graffiti; oświetlenie punktowe
   (spotlighting) w klatkach/ringach; spójna paleta 2–3 mocnych kolorów
   zgodna z logo.
   Źródło: https://wholesale.rdxsports.com/blog/boxing-mma-gym-design-layouts-examples/

## Wybrane kierunki (wdrożone)

| Motyw |_id_| Tło | Klimat |
| --- | --- | --- | --- |
| Klatka | `klatka` | diamentowa siatka klatki MMA (dwa repeating-gradienty 45°/−45°) + żarząca poświata | stal + ogień |
| Beton | `beton` | jasny beton: płyty ze spoinami co 220 px, drobne ziarno, ślady | surowa sala/podłoga industrialna |
| Złota gala | `zloto` | wachlarz snopów reflektorów (repeating-conic) + złota poświata | gala, pasy mistrzowskie |
| Neon | `neon` | nocny gradient: neonowy róż u góry, cyjan i fiolet po bokach, poświata tytułu | nocny klub / miasto |

Razem ze starymi (Ring, Tatami, Reflektor, Rolki, Liny, Plakat) strona
ma **10 motywów** do wyboru w panelu Studio i we wzorniku.

## Uwagi

- Palety projektowane pod testy kontrastu (tekst/tło ≥ 7, akcent,
  ostrzeżenia, biały na `--accent-strong` ≥ 4.5) — „Beton” jest jasny,
  więc tekst jest ciemny, a akcent ciemnoczerwony.
- Motyw nie zmienia układu ani typografii (tylko paleta + tło) —
  zasada z `themes.css` zachowana.
