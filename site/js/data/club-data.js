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
      updated: '2026-12-24',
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
        'Kickboxing PZKb, boks, fitness & kettlebell oraz grupy dziecięce — ' +
        'w dwóch oddziałach: w Skarszewach i w Starogardzie Gdańskim. ' +
        'Zapisy i aktualne informacje u trenerów oraz na profilu klubu.',
      primaryCta: { label: 'Zobacz grafik', href: '#grafik' },
      secondaryCta: { label: 'Napisz do nas', href: '#kontakt' },
    },

    about: {
      lead:
        'Licencjonowany klub PZKb z oddziałami w Skarszewach i w Starogardzie Gdańskim.',
      text:
        'Trenujemy kickboxing w formule PZKb, boks, fitness & kettlebell oraz grupy ' +
        'dziecięce. Zajęcia prowadzą Przemysław „Reksio" Rekowski i Marina Marzena ' +
        'Soczek. Informacje o naborze, grafiku i zapisach przekazujemy na bieżąco ' +
        'na Facebooku i Instagramie klubu.',
      note:
        'Adresy sal, godziny zajęć i ceny są w trakcie potwierdzania — ' +
        'publikujemy je dopiero po weryfikacji z klubem.',
    },

    disciplines: [
      {
        id: 'kickboxing',
        name: 'Kickboxing PZKb',
        lead: 'Formuła klubowa',
        text:
          'Technika uderzeń rękami i nogami, praca nóg, dystans i kondycja. ' +
          'Zajęcia w klubie licencjonowanym przez Polski Związek Kickboxingu.',
      },
      {
        id: 'boks',
        name: 'Boks',
        lead: 'Technika i praca na tarczach',
        text:
          'Ciosy proste i kombinacje, balans, praca nóg oraz praca na tarczach ' +
          'i worku — od podstaw techniki.',
      },
      {
        id: 'fitness',
        name: 'Fitness & Kettlebell',
        lead: 'Siła i kondycja',
        text:
          'Trening siłowo-kondycyjny z kettlebellami: obwody, mobilność ' +
          'i wytrzymałość — uzupełnienie treningu startowego i zajęć dla dorosłych.',
      },
      {
        id: 'dzieci',
        name: 'Grupy dziecięce',
        lead: 'Dla najmłodszych',
        text:
          'Zajęcia dla dzieci prowadzone z naciskiem na technikę, koordynację ' +
          'i współpracę w grupie.',
      },
    ],

    whyUs: [
      {
        title: 'Dwa oddziały',
        text: 'Trenujemy w Skarszewach i w Starogardzie Gdańskim — wybierasz salę bliżej siebie.',
      },
      {
        title: 'Klub z licencją PZKb',
        text: 'REKSIO Fight Team działa jako klub licencjonowany przez Polski Związek Kickboxingu.',
      },
      {
        title: 'Cztery rodzaje zajęć',
        text: 'Kickboxing, boks, fitness & kettlebell oraz grupy dziecięce — dla dorosłych i dla dzieci.',
      },
      {
        title: 'Znani trenerzy',
        text: 'Zajęcia prowadzą Przemysław „Reksio" Rekowski i Marina Marzena Soczek.',
      },
    ],

    coaches: [
      {
        name: 'Przemysław „Reksio" Rekowski',
        role: 'Trener',
        // Sylwetka, kwalifikacje i osiągnięcia: do potwierdzenia (brak w FAKTY.md).
        bio: null,
        bioStatus: 'tbc',
      },
      {
        name: 'Marina Marzena Soczek',
        role: 'Trenerka',
        bio: null,
        bioStatus: 'tbc',
      },
    ],

    schedule: {
      status: 'tbc',
      note:
        'Godziny i dni zajęć potwierdzamy z klubem — nie publikujemy grafiku ' +
        'z pamięci. Aktualny grafik znajdziesz na profilu Facebook i Instagram klubu.',
      cities: [
        {
          id: 'skarszewy',
          name: 'Skarszewy',
          venue: 'Skarszewskie Centrum Sportu',
          venueStatus: 'tbc', // nazwa z materiałów klubu; adres i godziny do potwierdzenia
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
          venue: null, // sala: do potwierdzenia
          venueStatus: 'tbc',
          note: 'Grafik zajęć w Starogardzie Gdańskim: do potwierdzenia.',
          entries: [],
        },
      ],
    },

    gallery: {
      status: 'tbc',
      note:
        'Zdjęcia klubowe są w przygotowaniu. Do strony trafiają wyłącznie ' +
        'autentyczne fotografie klubu — z zgodą osób na publikację.',
      emptyHint:
        'Materiał (15 oryginalnych zdjęć z projektu www03) wgrywamy do ' +
        'media/foto/ i kopiujemy w webp do site/assets/foto/ — patrz STRUKTURA.md.',
      items: [
        // { src: 'assets/foto/trening-01.webp', alt: 'Trening kickboxingu w sali klubu', caption: 'Trening' }
      ],
    },

    media: {
      social: [
        {
          id: 'facebook',
          label: 'Facebook',
          handle: 'REKSIO Fight Team',
          url: 'https://www.facebook.com/profile.php?id=100095186708608',
        },
        {
          id: 'instagram',
          label: 'Instagram',
          handle: '@reksio_fight_team',
          url: 'https://www.instagram.com/reksio_fight_team/',
        },
      ],
      tournaments: [
        { name: 'DFN' },
        { name: 'MP PZKb' },
        { name: 'Fight Mode 2' },
        { name: 'GROMDA' },
      ],
      note:
        'Turnieje wymieniane w materiałach klubu. Wyniki, daty i składy ' +
        'startów publikujemy dopiero po potwierdzeniu — bez wymyślonych miejsc i medali.',
    },

    contact: {
      heading: 'Zapisy i kontakt',
      lead:
        'Najszybciej: wiadomość na Facebooku lub Instagramie klubu. ' +
        'Dane kontaktowe sal i telefon są w trakcie potwierdzania.',
      venues: [
        {
          city: 'Skarszewy',
          name: 'Skarszewskie Centrum Sportu',
          nameStatus: 'tbc',
          address: null, // do potwierdzenia
          mapUrl: null, // OSM embed po potwierdzeniu adresu
        },
        {
          city: 'Starogard Gdański',
          name: null, // do potwierdzenia
          nameStatus: 'tbc',
          address: null,
          mapUrl: null,
        },
      ],
      phone: null, // do potwierdzenia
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

    // Szata graficzna: motywy (css/themes.css) i koncepty logo (assets/logo/).
    // Kolejność = kolejność w Studio wyglądu i we wzorniku.
    appearance: {
      defaultTheme: 'ring',
      defaultLogo: '01-tarcza',
      themes: [
        { id: 'ring', name: 'Ring', chips: ['#0a0a0b', '#15151a', '#e63946'] },
        { id: 'tatami', name: 'Tatami', chips: ['#12100e', '#1d1915', '#e63946'] },
        { id: 'spotlight', name: 'Reflektor', chips: ['#050507', '#101015', '#ff2d3d'] },
        { id: 'reels', name: 'Rolki', chips: ['#07060a', '#120f18', '#ff2b4e'] },
        { id: 'ropes', name: 'Liny', chips: ['#0b0f12', '#141b20', '#e63946'] },
        { id: 'paper', name: 'Plakat', chips: ['#f4f0e8', '#fbf8f2', '#c1121f'] },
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
      logos: [
        {
          id: '01-tarcza',
          name: 'Tarcza',
          src: 'assets/logo/logo-01-tarcza.svg',
          use: 'znak główny, plakaty, koszulki',
        },
        {
          id: '02-monogram',
          name: 'Monogram',
          src: 'assets/logo/logo-02-monogram.svg',
          use: 'favicon, avatar, ikona',
        },
        {
          id: '03-stempel',
          name: 'Stempel',
          src: 'assets/logo/logo-03-stempel.svg',
          use: 'avatar FB/IG (kadr okrągły)',
        },
        {
          id: '04-blok',
          name: 'Blok',
          src: 'assets/logo/logo-04-blok.svg',
          use: 'nagłówki rolek, stopki plakatów',
        },
        {
          id: '05-pion',
          name: 'Pion',
          src: 'assets/logo/logo-05-pion.svg',
          use: 'rolki 9:16, Stories, okładki',
        },
      ],
    },

    footer: {
      note: 'Strona klubu REKSIO Fight Team Skarszewy.',
      // Logo klubu: plik do wgrania do media/grafika/logo/zatwierdzone/ (FAKTY.md).
      logoStatus: 'tbc',
    },
  };

  // Eksport: global (klasyczny <script>) + CommonJS (testy/node).
  global.CLUB_DATA = clubData;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = clubData;
  }
})(typeof window !== 'undefined' ? window : globalThis);
