const QUIZ = {
  tittel: "Hvilket år? Runde 1",
  // Antall bilder settes inn foran teksten
  intro: "bilder fra Kristiansand, resten av Norge og Europa. Gjett hvilket år hvert bilde er tatt.",

  // Mappenavnet til neste runde. Gir en knapp på slutten. Fjern linjen hvis det ikke er flere runder.
  neste: "runde2",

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
    { fil: "01.jpg", aar: 1961, tekst: "Kristiansand jernbanestasjon" },
    { fil: "02.jpg", aar: 2014, tekst: "Nørreport t-banestasjon i København" },
    { fil: "03.jpg", aar: 1964, tekst: "George Harrison og Ringo Starr på Beatles-konsert i Belfast" },
    { fil: "04.jpg", aar: 1991, tekst: "Trikk ved sentralstasjonen i Warszawa" },
    { fil: "05.jpg", aar: 2008, tekst: "Kardemomme by i Dyreparken" },
    { fil: "06.jpg", aar: 1967, tekst: "Bilferja «Black Prince» på fergekaia i Kristiansand" },
    { fil: "07.jpg", aar: 1989, tekst: "Berlinmuren fjernes ved Brandenburger Tor" },
    { fil: "08.jpg", aar: 2025, tekst: "Gateparade i Markens gate, Kristiansand Jazzfestival" },
    { fil: "09.jpg", aar: 1961, tekst: "Karl Johans gate i Oslo" },
    { fil: "10.jpg", aar: 1983, tekst: "Buss på Arendal rutebilstasjon" },
    { fil: "11.jpg", aar: 2004, tekst: "The Black Eyed Peas på Quartfestivalen" },
    { fil: "12.jpg", aar: 1964, tekst: "Torvet og domkirken i Kristiansand" },
    { fil: "13.jpg", aar: 2010, tekst: "Vulkanen Eyjafjallajökull på Island, som stanset flytrafikken i Europa" }
  ]
};
