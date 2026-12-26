/**
 * REKSIO Fight Team — JEDNO źródło danych strony (wzorzec `js/data/club-data.js` z www31).
 *
 * ZASADY (patrz skills/reksio-fight-team/SKILL.md):
 *  - każda treść na stronie pochodzi z tego pliku — zero duplikacji w HTML/CSS/JS;
 *  - fakty wyłącznie ze `skills/reksio-fight-team/references/FAKTY.md`;
 *  - brak potwierdzenia => status 'tbc' i pole `null`. NIGDY nie zgadujemy
 *    godzin, cen, adresów, telefonów, wyników ani dat.
 *  - po potwierdzeniu danej: uzupełnij wartość, zmień `tbc` na `confirmed`
 *    i dopisz fakt + źródło + datę do FAKTY.md.
 */
(function (global) {
  'use strict';

  const clubData = {
    meta: {
      // Data ostatniej edycji danych (nie mylić z datą weryfikacji faktów).
      updated: '2026-12-26',
      factsSource: 'skills/reksio-fight-team/references/FAKTY.md',
    },

    club: {
      name: 'REKSIO Fight Team',
      fullName: 'Stowarzyszenie REKSIO Fight Team Skarszewy',
      legalStatus: 'Licencjonowany klub PZKb',
      tagline: 'Kickboxing PZKb · Boks · Fitness & Kettlebell · Grupy dziecięce',
      branches: ['Skarszewy', 'Starogard Gdański'],
    },

    hero: {
      eyebrow: 'Klub PZKb · Skarszewy + Starogard Gdański',
      title: 'Trenuj kickboxing i boks\nw REKSIO Fight Team',
      lead:
        'Stowarzyszenie REKSIO Fight Team Skarszewy — licencjonowany klub ' +
        'Polskiego Związku Kickboxingu. Trener Przemysław „Reksio” Rekowski to ' +
        'brązowy medalista Mistrzostw Świata WAKO 2005 i zwycięzca turnieju GROMDA 9.',
      primaryCta: { label: 'Zapisz się na zajęcia', href: '#kontakt' },
      secondaryCta: { label: 'Poznaj trenerów', href: '#trenerzy' },
    },

    about: {
      lead:
        'Licencjonowany klub PZKb z oddziałami w Skarszewach i w Starogardzie Gdańskim.',
      text:
        'Trenujemy kickboxing w formule PZKb, boks, fitness & kettlebell oraz grupy ' +
        'dziecięce. Zajęcia prowadzą Przemysław „Reksio" Rekowski i Marina Marzena ' +
        'Soczek. Siedziba klubu mieści się w Kokoszkowych, a zajęcia odbywają się ' +
        'w Skarszewach i Starogardzie Gdańskim. W 2023 r. klub współorganizował ' +
        'Puchar DFN w Skarszewach.',
      note:
        'Grafik zajęć i ceny są w trakcie potwierdzania — publikujemy je dopiero ' +
        'po weryfikacji z klubem. Adresy sal znajdziesz w sekcji Zapisy i kontakt.',
    },

    disciplines: [
      {
        id: 'kickboxing',
        name: 'Kickboxing PZKb',
        lead: 'Formuła klubowa',
        photo: 'assets/zdjecia/druzyna-worki.jpg',
        photoAlt: 'Trening kickboxingu przy workach',
        text:
          'Technika uderzeń rękami i nogami, praca nóg, dystans i kondycja. ' +
          'Zajęcia w klubie licencjonowanym przez Polski Związek Kickboxingu.',
      },
      {
        id: 'boks',
        name: 'Boks',
        lead: 'Technika i praca na tarczach',
        photo: 'assets/zdjecia/reksio-akcja-ring.jpg',
        photoAlt: 'Akcja zawodnika klubu w ringu',
        text:
          'Ciosy proste i kombinacje, balans, praca nóg oraz praca na tarczach ' +
          'i worku — od podstaw techniki.',
      },
      {
        id: 'fitness',
        name: 'Fitness & Kettlebell',
        lead: 'Siła i kondycja',
        photo: 'assets/zdjecia/galeria-druzyna.jpg',
        photoAlt: 'Drużyna klubu podczas treningu',
        text:
          'Trening siłowo-kondycyjny z kettlebellami: obwody, mobilność ' +
          'i wytrzymałość — uzupełnienie treningu startowego i zajęć dla dorosłych.',
      },
      {
        id: 'dzieci',
        name: 'Grupy dziecięce',
        lead: 'Dla najmłodszych',
        photo: 'assets/zdjecia/galeria-dzieci.jpg',
        photoAlt: 'Zajęcia grupy dziecięcej klubu',
        text:
          'Zajęcia dla dzieci prowadzone z naciskiem na technikę, koordynację ' +
          'i współpracę w grupie.',
      },
    ],

    whyUs: [
      {
        title: 'Licencja PZKb',
        text: 'Klub w strukturach związku, starty ogólnopolskie.',
      },
      {
        title: 'Medalista MŚ',
        text: 'Trener z brązem Mistrzostw Świata WAKO 2005 (Szeged, light contact −57 kg).',
      },
      {
        title: 'Dwa miasta',
        text: 'Skarszewy i Starogard Gdański — wybierasz salę bliżej siebie.',
      },
      {
        title: 'Dla każdego wieku',
        text: 'Dzieci, młodzież i dorośli trenują w czterech formach zajęć.',
      },
      {
        title: 'Trening kobiet',
        text: 'Fitness & kettlebell prowadzi trenerka klubu.',
      },
      {
        title: 'Organizator turniejów',
        text: 'Współorganizator Pucharu DFN w Skarszewach (2023).',
      },
    ],

    coaches: [
      {
        name: 'Przemysław „Reksio" Rekowski',
        role: 'Trener',
        bio:
          'Brązowy medalista MŚ WAKO 2005 · ponad 150 walk w kickboxingu · ' +
          'zwycięzca turnieju GROMDA 9 (bilans 5–2) · wygrana walka na Fight Mode 2 (2026).',
        bioStatus: 'confirmed',
        photo: 'assets/zdjecia/reksio-profil.png',
        photoAlt: 'Portret trenera Przemysława Rekowskiego',
      },
      {
        name: 'Marina Marzena Soczek',
        role: 'Trenerka',
        bio:
          'Prowadzi fitness kobiet oraz zajęcia dzieci i młodzieży; ' +
          'współprowadziła treningi w Starogardzie Gdańskim (2024).',
        bioStatus: 'confirmed',
        photo: 'assets/zdjecia/trenerzy-reksio-marina.jpg',
        photoAlt: 'Trenerzy Rekowski i Soczek na sali klubu',
      },
    ],

    career: {
      heading: 'Kariera',
      lead: 'Od maty WAKO do heksagonu Fight Mode',
      timeline: [
        {
          date: '2005 · Szeged',
          text: 'Brąz Mistrzostw Świata WAKO, light contact kat. 57 kg.',
        },
        {
          date: '10.06.2022 · GROMDA 9',
          text: 'Zwycięstwo w turnieju na gołe pięści — finał z Amirem Amirjanem.',
        },
        {
          date: '2023 · GROMDA 12 i 14',
          text: 'Wygrana superwalka na GROMDA 12, następnie walka na GROMDA 14.',
        },
        {
          date: '03.10.2026 · Fight Mode 2',
          text: 'Wygrana walka z Erykiem Wosiem w Arenie Legionowo.',
        },
      ],
      latest: {
        title: 'Najnowsza walka',
        rows: [
          ['Data', '03.10.2026'],
          ['Miejsce', 'Arena Legionowo'],
          ['Przeciwnik', 'Eryk Woś'],
          ['Wynik', 'wygrana przed czasem · runda 2'],
          ['Kategoria', '110 kg'],
        ],
      },
      fights: [
        { date: '17.09.2021', event: 'GROMDA 6', opponent: 'Kalinowski / Wijas', result: 'wygrana / porażka' },
        { date: '10.06.2022', event: 'GROMDA 9', opponent: 'Morgan · Łapuć · Amirjan', result: 'wygrany turniej' },
        { date: '03.03.2023', event: 'GROMDA 12', opponent: 'Randayn', result: 'wygrana (superwalka)' },
        { date: '08.09.2023', event: 'GROMDA 14', opponent: 'Halych', result: 'porażka' },
      ],
      note:
        'Źródła: wyniki WAKO i PZKb oraz relacje organizatorów gal ' +
        '(GROMDA, Fight Mode) — research 24.12.2026, patrz FAKTY.md.',
    },

    sponsors: {
      heading: 'Sponsorzy',
      lead:
        'Firmy i osoby wspierające REKSIO Fight Team \u2014 dziękujemy ' +
        'partnerom za wsparcie klubu i zawodników.',
      note:
        'Chcesz zostać sponsorem klubu? Napisz na Facebooku lub Instagramie ' +
        'albo złap trenera na sali \u2014 formy wsparcia ustalamy indywidualnie.',
      cta: { label: 'Zostań sponsorem \u2014 napisz do klubu', href: '#kontakt' },
      // Loga sponsorów (materiały od właściciela, 27.12.2026) —
      // oryginalne grafiki JPG na białych kartach (assets/sponsorzy/).
      items: [
        { src: 'assets/sponsorzy/iq-recycling.jpg', name: 'IQ Recycling' },
        { src: 'assets/sponsorzy/rekos.jpg', name: 'Rekos \u2014 Patryk Rekowski, renowacja drewna' },
        { src: 'assets/sponsorzy/baca.jpg', name: 'Baca' },
        { src: 'assets/sponsorzy/sar-pol.jpg', name: 'Sar Pol \u2014 usługi BHP i podwykonawcze' },
      ],
    },

    schedule: {
      status: 'tbc',
      note:
        'Godziny i dni zajęć potwierdzamy z klubem — nie publikujemy grafiku ' +
        'z pamięci. Aktualny grafik znajdziesz na profilu Facebook i Instagram klubu.',
      cities: [
        {
          id: 'skarszewy',
          name: 'Skarszewy',
          venue: 'Skarszewskie Centrum Sportu, ul. Kościerska 11D',
          venueStatus: 'confirmed', // sale i adresy potwierdził research 2026-12-24 (FAKTY.md); godziny nadal TBC
          note: 'Grafik zajęć w Skarszewach: do potwierdzenia.',
          entries: [
            // WZÓR wpisu — odkomentuj i uzupełnij PO potwierdzeniu z klubem:
            // {
            //   day: 'Poniedziałek',
            //   time: '18:00–19:30',
            //   activity: 'kickboxing',  // id z `disciplines`
            //   group: 'Dorośli',
            //   coach: 'Przemysław „Reksio" Rekowski',
            //   status: 'confirmed',
            // },
          ],
        },
        {
          id: 'starogard',
          name: 'Starogard Gdański',
          venue: 'CPP „Więź”, ul. Wodna 4',
          venueStatus: 'confirmed', // Centrum Więź, ul. Wodna 4 (centrumwiez.pl, I 2024)
          note: 'Grafik zajęć w Starogardzie Gdańskim: do potwierdzenia.',
          entries: [],
        },
      ],
    },

    gallery: {
      status: 'confirmed',
      note:
        'Autentyczne zdjęcia klubu z sali i turniejów. Kliknij zdjęcie, żeby ' +
        'powiększyć; slider i pasek przewijany grają zdjęcia automatycznie.',
      emptyHint: '',
      items: [
        { src: 'assets/zdjecia/hero-team.jpg', alt: 'Drużyna REKSIO Fight Team na sali treningowej', caption: 'Drużyna REKSIO Fight Team' },
        { src: 'assets/zdjecia/druzyna-worki.jpg', alt: 'Trening przy workach w sali klubu', caption: 'Trening przy workach' },
        { src: 'assets/zdjecia/reksio-akcja-ring.jpg', alt: 'Akcja zawodnika klubu w ringu', caption: 'Akcja w ringu' },
        { src: 'assets/zdjecia/galeria-puchary-dfn.jpg', alt: 'Puchary klubu z turnieju DFN', caption: 'Puchary z turnieju DFN' },
        { src: 'assets/zdjecia/galeria-dzieci.jpg', alt: 'Zajęcia grupy dziecięcej klubu', caption: 'Grupa dziecięca' },
        { src: 'assets/zdjecia/galeria-druzyna.jpg', alt: 'Drużyna klubu podczas treningu', caption: 'Trening drużyny' },
        { src: 'assets/zdjecia/reksio-profil.png', alt: 'Portret trenera Przemysława Rekowskiego', caption: 'Trener Przemysław Rekowski' },
        { src: 'assets/zdjecia/trenerzy-reksio-marina.jpg', alt: 'Trenerzy Rekowski i Soczek na sali klubu', caption: 'Trenerzy klubu' },
        { src: 'assets/zdjecia/reksio-puchar-gromda.jpg', alt: 'Przemysław Rekowski z pucharem po wygranej na GROMDA 9', caption: 'Puchar GROMDA 9' },
      ],
    },

    media: {
      social: [
        {
          id: 'facebook',
          label: 'Facebook',
          handle: 'REKSIO Fight Team',
          url: 'https://www.facebook.com/profile.php?id=100095186708608',
          banner: 'assets/social/banner-facebook.png',
        },
        {
          id: 'instagram',
          label: 'Instagram',
          handle: '@reksio_fight_team',
          url: 'https://www.instagram.com/reksio_fight_team/',
          banner: 'assets/social/banner-instagram.png',
        },
      ],
      tournaments: [
        { name: 'DFN' },
        { name: 'MP PZKb' },
        { name: 'Fight Mode 2' },
        { name: 'GROMDA' },
      ],
      results: [
        {
          date: '4–5.12.2026 · Luzino',
          title: 'Puchar Polski Juniorów LC',
          text:
            'Oliwier Murmiło — 1. miejsce i najlepszy zawodnik turnieju. ' +
            'Arkadiusz Cwajda — 2. miejsce, kat. -74 kg (light contact).',
        },
        {
          date: '4–5.12.2026 · Luzino',
          title: 'Puchar DFN',
          text:
            'Daniel Bonk — 1. miejsce (senior -94 kg, kick light). Medale dla klubu ' +
            'zdobyli też: Ząbek, Papka, Miszkier i Szufler.',
        },
        {
          date: 'skanuj / kliknij',
          title: 'Profile klubu',
          text: 'Facebook i Instagram REKSIO — rolki, relacje i aktualności z sali.',
        },
      ],
      note:
        'Wyniki z ostatnich startów poniżej (Puchar DFN i Puchar Polski Juniorów, ' +
        'Luzino 4–5.12.2026). Pełne protokoły zawodów publikuje PZKb.',
    },

    contact: {
      heading: 'Zapisy i kontakt',
      lead:
        'Najszybciej: wiadomość na Facebooku lub Instagramie klubu albo telefon ' +
        'do siedziby klubu. Grafik zajęć i e-mail: do potwierdzenia.',
      venues: [
        {
          city: 'Kokoszkowy',
          name: 'Siedziba klubu',
          nameStatus: 'confirmed',
          address: 'ul. Druha Grzybka 2, 83-207 Kokoszkowy',
          mapUrl: null, // mapa OSM do dodania po decyzji klubu
        },
        {
          city: 'Skarszewy',
          name: 'Skarszewskie Centrum Sportu',
          nameStatus: 'confirmed',
          address: 'ul. Kościerska 11D, 83-250 Skarszewy',
          mapUrl: null,
        },
        {
          city: 'Starogard Gdański',
          name: 'CPP „Więź”',
          nameStatus: 'confirmed',
          address: 'ul. Wodna 4, 83-200 Starogard Gdański',
          mapUrl: null,
        },
      ],
      phone: '507 730 970', // telefon z rejestru klubów PZKb (FAKTY.md)
      email: null, // do potwierdzenia
      form: {
        status: 'demo',
        note:
          'Formularz w wersji demonstracyjnej — nie wysyła danych i nie udaje ' +
          'zaplecza. Zapisy przyjmujemy przez Facebook/Instagram klubu. ' +
          'Regulamin zapisów i klauzula RODO: do potwierdzenia.',
        fields: {
          name: 'Imię i nazwisko',
          contact: 'E-mail lub telefon',
          activity: 'Wybierz zajęcia',
          message: 'Wiadomość',
        },
        submitLabel: 'Wyślij (demo)',
        demoNotice:
          'To wersja demonstracyjna — wiadomość nie została nigdzie wysłana. ' +
          'Napisz do klubu na Facebooku lub Instagramie.',
      },
    },

    // Akcje wsparcia klubu (stopka + sekcja Sponsorzy). \u201ePostaw nam kawę\u201d
    // prowadzi na razie do zweryfikowanej Zrzutki klubu \u2014 profilu BuyCoffee
    // klubu nie znaleziono w sieci; po założeniu podmienić URL tutaj.
    supportLinks: [
      { label: 'Zrzutka klubu', url: 'https://zrzutka.pl/zrzutkarft' },
      { label: 'Postaw nam kawę', url: 'https://zrzutka.pl/zrzutkarft' },
    ],

    // Szata graficzna: motywy (css/themes.css) i oficjalne logo klubu (assets/logo/).
    // Kolejność = kolejność w Studio wyglądu i we wzorniku.
    appearance: {
      defaultTheme: 'ring',
      defaultLogo: '06-oficjalne',
      defaultFont: 'oswald',
      defaultLayout: 'photo', // decyzja właściciela: start w układzie „Zdjęcie hero na górze”
      themes: [
        { id: 'ring', name: 'Ring', chips: ['#0a0a0b', '#15151a', '#e63946'] },
        { id: 'tatami', name: 'Tatami', chips: ['#12100e', '#1d1915', '#e63946'] },
        { id: 'spotlight', name: 'Reflektor', chips: ['#050507', '#101015', '#ff2d3d'] },
        { id: 'reels', name: 'Rolki', chips: ['#07060a', '#120f18', '#ff2b4e'] },
        { id: 'ropes', name: 'Liny', chips: ['#0b0f12', '#141b20', '#e63946'] },
        { id: 'paper', name: 'Plakat', chips: ['#f4f0e8', '#fbf8f2', '#c1121f'] },
        { id: 'klatka', name: 'Klatka', chips: ['#0a0e12', '#121a21', '#ff5a1f'] },
        { id: 'beton', name: 'Beton', chips: ['#d8d5cf', '#e4e1da', '#b91c1c'] },
        { id: 'zloto', name: 'Złota gala', chips: ['#0a0906', '#171410', '#d4af37'] },
        { id: 'neon', name: 'Neon', chips: ['#0b0614', '#1a0f2b', '#ff2e88'] },
      ],
      // Tła pod rolki 9:16 (1080×1920) — gotowe do wrzucenia pod napisy w Reels.
      reelBackgrounds: [
        { id: '01-ring', name: 'Ring', src: 'assets/tla/tlo-01-ring.svg', use: 'trening, zapowiedź zajęć' },
        { id: '02-tatami', name: 'Tatami', src: 'assets/tla/tlo-02-tatami.svg', use: 'materiały o sali' },
        { id: '03-reflektor', name: 'Reflektor', src: 'assets/tla/tlo-03-reflektor.svg', use: 'zapowiedź walki, plakat galowy' },
        { id: '04-rolki', name: 'Rolki', src: 'assets/tla/tlo-04-rolki.svg', use: 'rolka zapowiadająca, Stories' },
        { id: '05-liny', name: 'Liny', src: 'assets/tla/tlo-05-liny.svg', use: 'wyniki, zestawienia, „vs”' },
        { id: '06-plakat', name: 'Plakat', src: 'assets/tla/tlo-06-plakat.svg', use: 'druk, jasna rolka informacyjna' },
        { id: '00-siatka', name: 'Siatka bezpieczna', src: 'assets/tla/tlo-00-siatka-bezpieczna.svg', use: 'overlay do edycji (strefy UI IG)' },
      ],
      fonts: [
        { id: 'oswald', name: 'Oswald — cieńsza' },
        { id: 'anton', name: 'Anton — gruba' },
        { id: 'bebas', name: 'Bebas Neue' },
        { id: 'archivo', name: 'Archivo Black' },
      ],
      layouts: [
        { id: 'classic', name: 'Klasyczny' },
        { id: 'wide', name: 'Szeroki' },
        { id: 'photo', name: 'Zdjęcie hero na górze' },
        { id: 'compact', name: 'Kompaktowy' },
      ],
      logos: [
        {
          id: '06-oficjalne',
          name: 'Oficjalne',
          src: 'assets/logo/logo-06-oficjalne.png',
          use: 'jedyny znak klubu (przezroczyste tło)',
        },
      ],
    },

    footer: {
      note: 'Strona klubu REKSIO Fight Team Skarszewy.',
      // Logo klubu: plik do wgrania do media/grafika/logo/zatwierdzone/ (FAKTY.md).
      logoStatus: 'confirmed', // oficjalny znak klubu wgrany 26.12.2026 (FAKTY.md)
    },
  };

  // Eksport: global (klasyczny <script>) + CommonJS (testy/node).
  global.CLUB_DATA = clubData;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = clubData;
  }
})(typeof window !== 'undefined' ? window : globalThis);
