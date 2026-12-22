const QUIZ = {
  tittel: "Hvilket år? Runde 2",
  // Antall bilder settes inn foran teksten
  intro: "bilder fra Kristiansand, resten av Norge og Europa. Gjett hvilket år hvert bilde er tatt.",

  // Skalaen spillerne velger årstall på
  fraAar: 1955,
  tilAar: 2026,
  startAar: 1990,

  // Poeng etter hvor mange år unna man er. Mer enn siste grense gir 0 poeng.
  poeng: [
    { innenfor: 0, gir: 5 },
    { innenfor: 2, gir: 3 },
    { innenfor: 5, gir: 2 },
    { innenfor: 10, gir: 1 }
  ],

  // Rekkefølgen her er rekkefølgen i quizen. Filene ligger i mappen "bilder".
  bilder: [
    { fil: "01.jpg", aar: 1973, tekst: "Hotel Caledonien i Kristiansand" },
    { fil: "02.jpg", aar: 1987, tekst: "Pyramiden ved Louvre i Paris under bygging" },
    { fil: "03.jpg", aar: 1977, tekst: "Buss i Puławska-gaten i Warszawa" },
    { fil: "04.jpg", aar: 1996, tekst: "Oslo Flaggfabrikk i Stortingsgata, Oslo" },
    { fil: "05.jpg", aar: 1979, tekst: "Familie på tur med en Polski Fiat 125p, Polen" },
    { fil: "06.jpg", aar: 1966, tekst: "Torvdag i Kristiansand" },
    { fil: "07.jpg", aar: 1992, tekst: "Kristiansand stasjon" },
    { fil: "08.jpg", aar: 1970, tekst: "De ansatte på diskotekene Mia og City Club i Stockholm" },
    { fil: "09.jpg", aar: 1995, tekst: "Szeroka-gaten i Gdańsk, med en Polski Fiat 126p foran" },
    { fil: "10.jpg", aar: 1979, tekst: "Togovergang i Budapest" },
    { fil: "11.jpg", aar: 2001, tekst: "Aprilsnarr i København" }
  ]
};
